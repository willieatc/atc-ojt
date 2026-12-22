const tables = {
  trainees: ['ojt_trainees', 'id'],
  instructors: ['ojt_instructors', 'id'],
  assignments: ['ojt_assignments', 'trainee_id', 'instructor_id'],
  periods: ['ojt_assignment_periods', 'id'],
  records: ['ojt_records', 'id'],
  comments: ['ojt_supervisor_comments', 'record_id'],
  events: ['ojt_events', 'trainee_id', 'event_key'],
  shifts: ['ojt_shifts', 'shift_date', 'shift_code', 'trainee_initials'],
  settings: ['ojt_settings', 'singleton'],
};

const stable = value => {
  if (value === null || typeof value !== 'object') return JSON.stringify(value);
  if (Array.isArray(value)) return `[${value.map(stable).join(',')}]`;
  return `{${Object.keys(value).sort().map(key => `${JSON.stringify(key)}:${stable(value[key])}`).join(',')}}`;
};
const same = (left, right) => stable(left) === stable(right);
const keyFor = (fields, row) => JSON.stringify(fields.map(field => row[field]));
const periodKey = p => [p.trainee_id, p.instructor_id, p.starts_on, p.ends_on].join('/');

function serialize(state, raw, actor, preserveAuthors) {
  const rows = Object.fromEntries(Object.keys(tables).map(name => [name, []]));
  const knownPeriods = new Map();
  for (const row of raw.periods) {
    const key = periodKey(row);
    const matches = knownPeriods.get(key) || [];
    matches.push(row.id);
    knownPeriods.set(key, matches);
  }
  const traineesByInitials = new Map();
  const originalRecordIds = new Set(raw.records.map(row => row.id));
  const storedCycles = new Map(raw.trainees.map(row => [row.id, row.training_cycles]));

  for (const trainee of state.trainees) {
    const existing = traineesByInitials.get(trainee.initials);
    traineesByInitials.set(trainee.initials, existing === undefined ? trainee.id : null);
    rows.trainees.push({
      id: trainee.id, initials: trainee.initials, name: trainee.name, status: trainee.status,
      exam_year: trainee.examYear, cohort: trainee.cohort, notes: trainee.note || '',
      training_cycles: trainee.trainingCycles ?? storedCycles.get(trainee.id) ?? {},
      employee_code: trainee.empId || null, training_start: trainee.trainingStart || null,
      training_end: trainee.trainingEnd || null
    });
    for (const assignment of trainee.assignments || []) {
      rows.assignments.push({
        trainee_id: trainee.id, instructor_id: assignment.instructorId, role: assignment.role
      });
      for (const period of assignment.periods || []) {
        const row = {
          trainee_id: trainee.id, instructor_id: assignment.instructorId,
          starts_on: period.startDate, ends_on: period.endDate
        };
        const reusable = knownPeriods.get(periodKey(row));
        const id = period.id || reusable?.shift() || crypto.randomUUID();
        if (period.id && reusable) {
          const index = reusable.indexOf(id);
          if (index >= 0) reusable.splice(index, 1);
        }
        rows.periods.push({ id, ...row });
      }
    }

    for (const record of trainee.counselingRecords || []) {
      const {
        id, authorId, instructorInitials, week, dateStart, dateEnd, createdBy,
        pdoComment, headComment, adminComment, ...body
      } = record;
      rows.records.push({
        id, trainee_id: trainee.id, created_by: preserveAuthors || originalRecordIds.has(id) ? (authorId || null) : actor.id,
        instructor_initials: instructorInitials, week, starts_on: dateStart, ends_on: dateEnd, body
      });
      if (pdoComment || headComment || adminComment || raw.comments.some(comment => comment.record_id === id)) {
        rows.comments.push({
          record_id: id, pdo_comment: pdoComment || '', head_comment: headComment || '',
          admin_comment: adminComment || ''
        });
      }
    }
    for (const [key, event] of Object.entries(trainee.exams || {})) {
      rows.events.push({
        trainee_id: trainee.id, event_key: key, label: event.label,
        event_date: event.date, completed: Boolean(event.completed), notes: event.note?.trim() || ''
      });
    }
  }

  rows.instructors = state.instructors.map(instructor => ({
    id: instructor.id, initials: instructor.initials, name: instructor.name, cohort: instructor.cohort,
    status: instructor.status || '在職', notes: instructor.note || '',
    employee_code: instructor.empId || null, qualification_date: instructor.qualificationDate || null
  }));
  rows.shifts = state.scheduleEntries.map(shift => {
    const previous = raw.shifts.find(row =>
      row.shift_date === shift.date && row.shift_code === shift.shiftCode
      && row.trainee_initials === shift.traineeInitials
    );
    return {
      shift_date: shift.date, shift_code: shift.shiftCode, trainee_initials: shift.traineeInitials,
      instructor_initials: shift.instructorInitials || null,
      trainee_id: previous?.trainee_id ?? traineesByInitials.get(shift.traineeInitials) ?? null
    };
  });
  rows.settings = [{ singleton: true, body: state.settings }];
  return rows;
}

export function computeOjtChanges(beforeState, editedState, raw, actor, { preserveAuthors = false } = {}) {
  const initial = serialize(beforeState, raw, actor, preserveAuthors);
  const edited = serialize(editedState, raw, actor, preserveAuthors);
  const addsAndUpdates = [];
  const removals = [];
  for (const [resource, [table, ...keyFields]] of Object.entries(tables)) {
    const key = row => keyFor(keyFields, row);
    const previousRows = new Map(raw[resource].map(row => [key(row), row]));
    const initialRows = new Map(initial[resource].map(row => [key(row), row]));
    const currentRows = new Map(edited[resource].map(row => [key(row), row]));
    if (currentRows.size !== edited[resource].length) {
      throw new Error('偵測到重複資料，請重新載入後再試。');
    }
    for (const [id, proposed] of currentRows) {
      if (!same(initialRows.get(id), proposed)) {
        addsAndUpdates.push({ table, before: previousRows.get(id) || null, after: proposed });
      }
    }
    for (const [id, row] of previousRows) {
      if (initialRows.has(id) && !currentRows.has(id)) removals.push({ table, before: row, after: null });
    }
  }
  return [...addsAndUpdates, ...removals.reverse()];
}

export function applyOjtChanges(raw, changes) {
  const next = { ...raw };
  for (const [resource, [table, ...keyFields]] of Object.entries(tables)) {
    const key = row => keyFor(keyFields, row);
    const rows = new Map(next[resource].map(row => [key(row), row]));
    for (const change of changes) {
      if (change.table !== table) continue;
      if (change.before) rows.delete(key(change.before));
      if (change.after) rows.set(key(change.after), change.after);
    }
    next[resource] = [...rows.values()];
  }
  return next;
}
