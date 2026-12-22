import { computeOjtChanges, applyOjtChanges } from './ojt-writes.js?v=event-notes-1';

const sources = {
  trainees: 'ojt_trainees',
  instructors: 'ojt_instructors',
  assignments: 'ojt_assignments',
  periods: 'ojt_assignment_periods',
  records: 'ojt_records',
  comments: 'ojt_supervisor_comments',
  events: 'ojt_events',
  shifts: 'ojt_shifts',
  settings: 'ojt_settings'
};

const publicProfile = profile => ({
  id: profile.user_id,
  initials: profile.account,
  role: profile.role,
  name: profile.display_name,
  traineeId: profile.trainee_id || '',
  instructorId: profile.instructor_id || '',
  passwordChanged: !profile.must_change_password
});

export function projectOjtState(rows, defaults = {}) {
  const trainees = new Map(rows.trainees.map(row => [row.id, {
    id: row.id,
    initials: row.initials,
    name: row.name,
    examYear: row.exam_year,
    cohort: row.cohort,
    status: row.status,
    trainingCycles: row.training_cycles || {},
    note: row.notes,
    empId: row.employee_code || '',
    trainingStart: row.training_start || '',
    trainingEnd: row.training_end || '',
    assignments: [],
    exams: Object.create(null),
    counselingRecords: []
  }]));
  const instructors = rows.instructors.map(row => ({
    id: row.id,
    initials: row.initials,
    name: row.name,
    cohort: row.cohort,
    status: row.status,
    note: row.notes,
    empId: row.employee_code || '',
    qualificationDate: row.qualification_date || ''
  }));

  const periods = new Map();
  for (const row of rows.periods) {
    const key = `${row.trainee_id}/${row.instructor_id}`;
    const group = periods.get(key) || [];
    group.push({ id: row.id, startDate: row.starts_on, endDate: row.ends_on });
    periods.set(key, group);
  }
  for (const row of rows.assignments) {
    trainees.get(row.trainee_id)?.assignments.push({
      instructorId: row.instructor_id,
      role: row.role,
      periods: periods.get(`${row.trainee_id}/${row.instructor_id}`) || []
    });
  }

  const comments = new Map(rows.comments.map(row => [row.record_id, row]));
  for (const row of rows.records) {
    const comment = comments.get(row.id);
    trainees.get(row.trainee_id)?.counselingRecords.push({
      ...row.body,
      id: row.id,
      instructorInitials: row.instructor_initials,
      authorId: row.created_by,
      week: row.week,
      dateStart: row.starts_on,
      dateEnd: row.ends_on,
      pdoComment: comment?.pdo_comment || '',
      headComment: comment?.head_comment || '',
      adminComment: comment?.admin_comment || ''
    });
  }
  for (const row of rows.events) {
    const trainee = trainees.get(row.trainee_id);
    if (trainee) {
      trainee.exams[row.event_key] = {
        label: row.label,
        date: row.event_date,
        completed: row.completed,
        note: row.notes || ''
      };
    }
  }

  return {
    trainees: [...trainees.values()],
    instructors,
    users: rows.users.map(publicProfile),
    settings: { ...defaults, ...rows.settings[0]?.body },
    scheduleEntries: rows.shifts.map(row => ({
      date: row.shift_date,
      shiftCode: row.shift_code,
      traineeInitials: row.trainee_initials,
      instructorInitials: row.instructor_initials || ''
    }))
  };
}

function preserveTrainingCycles(before, after) {
  const { roundRevision: ignored, ...incomingCycles } = after || {};
  if (!before?.types) return incomingCycles;
  const types = { ...after?.types };
  for (const [type, previous] of Object.entries(before.types)) {
    const incoming = types[type];
    if (!incoming || Number(incoming.round) < Number(previous.round)
      || (Number(incoming.round) === Number(previous.round) && previous.closed)) {
      types[type] = previous;
    }
  }
  return { ...before, ...incomingCycles, types };
}

export function createOjtBackend(createClient, config) {
  const { url, publicKey } = config;
  const storagePrefix = `ojt-auth-${new URL(url).hostname}`;
  const tabKey = `${storagePrefix}-tab`;
  let storageKey = storagePrefix;
  let storage;
  try {
    const tabStorage = window.sessionStorage;
    const tabId = tabStorage.getItem(tabKey) || crypto.randomUUID();
    tabStorage.setItem(tabKey, tabId);
    // The SDK uses the storage key for cross-tab broadcasts as well.
    storageKey = `${storagePrefix}-${tabId}`;
    if (tabStorage.getItem(`${storageKey}-logout`)) {
      tabStorage.removeItem(storageKey);
      tabStorage.removeItem(`${storageKey}-logout`);
    }
    storage = tabStorage;
  } catch {
    // The client can still sign in with an in-memory session.
  }
  const logoutKey = `${storageKey}-logout`;
  const db = createClient(url, publicKey, {
    auth: { storage, storageKey, persistSession: Boolean(storage), autoRefreshToken: true, detectSessionInUrl: false }
  });

  let raw;
  let baseline;
  const authenticate = async (payload, session) => {
    const headers = { apikey: publicKey, 'Content-Type': 'application/json' };
    if (session) headers.Authorization = `Bearer ${session.access_token}`;
    const response = await fetch(`${url}/functions/v1/ojt-auth`, {
      method: 'POST', credentials: 'omit', headers, body: JSON.stringify(payload)
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || '無法連線至登入服務。');
    return result;
  };

  const rowsFor = async (table, order) => {
    const items = [];
    const pageSize = 500;
    for (let offset = 0; ; offset += pageSize) {
      let request = db.from(table).select('*');
      for (const key of order) request = request.order(key);
      const { data, error } = await request.range(offset, offset + pageSize - 1);
      if (error) throw new Error('無法載入 OJT 資料。');
      items.push(...data);
      if (data.length < pageSize) return items;
    }
  };

  const trainingScopes = { '職前訓練': 1, '強化訓練': 2, '調職訓練': 3, '補救訓練': 4 };
  const hasRoundScope = draft => !draft.recordId && trainingScopes[draft.scopeType] && draft.trainingRound > 1;
  const scopeFor = draft => {
    if (draft.recordId) return draft.recordId;
    const type = trainingScopes[draft.scopeType] || 0;
    if (hasRoundScope(draft)) {
      return `00000000-0000-0000-0001-${draft.trainingRound.toString(16).padStart(8, '0')}000${type}`;
    }
    return `00000000-0000-0000-0000-00000000000${type}`;
  };
  const draftTable = draft => {
    if (hasRoundScope(draft)) return 'ojt_training_round_drafts';
    return !draft.recordId && trainingScopes[draft.scopeType] ? 'ojt_training_record_drafts' : 'ojt_record_drafts';
  };
  const recordDraftQuery = (query, draft) => query.eq('owner_id', draft.ownerId)
    .eq('trainee_id', draft.traineeId).eq('record_scope', scopeFor(draft));

  async function readProfile(userId) {
    const { data: profile, error } = await db.from('ojt_profiles')
      .select('user_id, account, role, display_name, trainee_id, instructor_id, enabled, must_change_password')
      .eq('user_id', userId).single();
    if (error?.code === 'PGRST116' || error?.code === '42501') return null;
    if (error) throw new Error('無法確認 OJT 帳號，請確認連線後再試。');
    return profile?.enabled ? publicProfile(profile) : null;
  }

  async function endSession() {
    raw = undefined;
    baseline = undefined;
    // A reload during logout must not resume a session the user just ended.
    try {
      storage?.setItem(logoutKey, '1');
    } catch {
      storage?.removeItem(storageKey);
    }
    try {
      const { error } = await db.auth.signOut({ scope: 'local' });
      if (error) throw error;
    } finally {
      storage?.removeItem(storageKey);
      storage?.removeItem(logoutKey);
    }
  }

  return {
    hasStoredSession() {
      return Boolean(storage?.getItem(storageKey));
    },

    async restoreSession() {
      const { data, error } = await db.auth.getUser();
      if (error && ![401, 403].includes(error.status) && error.name !== 'AuthSessionMissingError'
          && !['bad_jwt', 'session_not_found', 'refresh_token_not_found', 'refresh_token_already_used', 'user_not_found'].includes(error.code)) {
        throw new Error('無法恢復登入，請確認連線後重新整理或重新登入。');
      }
      const profile = data?.user ? await readProfile(data.user.id) : null;
      if (!profile) await endSession().catch(() => {});
      return profile;
    },

    async readRecordDraft(draft) {
      const query = db.from(draftTable(draft)).select('body,revision');
      const { data, error } = await recordDraftQuery(query, draft).maybeSingle();
      if (error) throw new Error('無法讀取雲端草稿，請重試。');
      return data;
    },

    async writeRecordDraft(draft, body, adoptedType = '') {
      const revision = crypto.randomUUID();
      if (adoptedType) {
        const { error } = await db.rpc('ojt_adopt_training_record_draft', {
          draft_trainee: draft.traineeId, old_revision: draft.revision,
          training_type: adoptedType, new_revision: revision, draft_body: body
        });
        if (error) throw new Error('無法歸類舊草稿，請重新開啟表單。');
        return revision;
      }
      const tableName = draftTable(draft);
      const table = db.from(tableName);
      const row = { trainee_id: draft.traineeId, body, revision };
      if (tableName === 'ojt_record_drafts') row.record_id = draft.recordId || null;
      else row.draft_training_type = draft.scopeType;
      if (tableName === 'ojt_training_round_drafts') row.draft_training_round = draft.trainingRound;
      const query = draft.revision
        ? recordDraftQuery(table.update({ body, revision }), draft).eq('revision', draft.revision)
        : table.insert(row);
      const { data, error } = await query.select('revision').maybeSingle();
      if (error?.code === '23505' || (!error && !data)) {
        throw new Error('草稿已在另一個頁面更新。請重新開啟表單。');
      }
      if (error?.code === 'P0003') throw new Error('此學員的訓練次別已重編，請重新登入後開啟表單。');
      if (error) throw new Error('雲端草稿儲存失敗，請重試。');
      return data.revision;
    },

    async signIn(account, password) {
      const session = await authenticate({ action: 'sign-in', account, password });
      const { data, error } = await db.auth.setSession({
        access_token: session.access_token, refresh_token: session.refresh_token
      });
      if (error || !data.user) throw new Error('無法建立登入工作階段。');

      const profile = await readProfile(data.user.id);
      if (!profile) throw new Error('找不到有效的 OJT 帳號。');
      return profile;
    },

    async changePassword(password, next) {
      const { data, error } = await db.auth.getSession();
      if (error || !data.session) throw new Error('請重新登入。');
      await authenticate({ action: 'change-password', password, next }, data.session);
      await endSession().catch(() => {});
    },

    signOut: endSession,

    async readState(profile, defaults) {
      if (!profile?.passwordChanged) throw new Error('請先完成首次密碼變更。');
      const order = {
        trainees: ['id'], instructors: ['id'], assignments: ['trainee_id', 'instructor_id'],
        periods: ['id'], records: ['week', 'id'], comments: ['record_id'],
        events: ['trainee_id', 'event_key'], shifts: ['shift_date', 'shift_code', 'trainee_initials'],
        settings: ['singleton']
      };
      const tables = Object.entries(sources).map(async ([key, table]) => [key, await rowsFor(table, order[key])]);
      const users = profile.role === '管理者' ? rowsFor('ojt_profiles', ['user_id']) : Promise.resolve([]);
      const [entries, accountRows] = await Promise.all([Promise.all(tables), users]);
      raw = { ...Object.fromEntries(entries), users: accountRows };
      const state = projectOjtState(raw, defaults);
      baseline = structuredClone(state);
      return state;
    },

    async activate(account, code, password) {
      return authenticate({ action: 'redeem-activation', account, code, password });
    },

    async securedAction(action, fields) {
      const { data, error } = await db.auth.getSession();
      if (error || !data.session) throw new Error('請重新登入。');
      return authenticate({ action, ...fields }, data.session);
    },

    async restartTrainingRound(traineeId, type, round, latest, revision) {
      const { data, error } = await db.rpc('ojt_restart_training_round', {
        target: traineeId, training_type: type, removed_round: round,
        expected_latest: latest, expected_revision: revision
      });
      if (!error) return data;
      if (error.code === 'P0001') throw new Error('訓練次別已更新，請重新登入後再試。');
      if (error.code === '42501') throw new Error('請使用管理者帳號；歷史學員請先解鎖。');
      throw new Error('暫時無法重啟訓練，請再試一次。');
    },

    async restoreState(backup, profile) {
      if (!raw || !baseline || profile?.role !== '管理者' || !profile.passwordChanged) {
        throw new Error('請使用管理者帳號登入。');
      }
      const { users, ...expected } = raw;
      let changes;
      try {
        const existingCycles = new Map(baseline.trainees.map(trainee => [trainee.id, trainee.trainingCycles]));
        const restored = { ...backup, trainees: backup.trainees.map(trainee => ({
          ...trainee, trainingCycles: preserveTrainingCycles(existingCycles.get(trainee.id), trainee.trainingCycles)
        })) };
        changes = computeOjtChanges(baseline, restored, raw, profile, { preserveAuthors: true });
      } catch {
        throw new Error('備份內容格式不符或包含重複資料，未進行還原。');
      }
      const { error } = await db.rpc('ojt_restore_backup', { expected, changes });
      if (error?.code === 'P0001') throw new Error('資料已由其他人更新，請重新登入後再試。');
      if (error?.code === 'P0002') throw new Error('備份與已綁定的帳號或待用啟用碼衝突，未進行還原。');
      if (error) throw new Error('無法還原，請確認備份檔及資料庫連線後再試。');
    },

    async writeState(state, profile, draft = null) {
      if (!raw || !baseline || !profile?.passwordChanged) throw new Error('請重新登入後再試。');
      const changes = computeOjtChanges(baseline, state, raw, profile);
      if (draft || changes.length) {
        const { error } = draft
          ? await db.rpc('ojt_publish_record_draft', {
            changes, draft_trainee: draft.traineeId, draft_scope: scopeFor(draft), draft_revision: draft.revision
          })
          : await db.rpc('ojt_write_batch', { changes });
        if (error?.code === 'P0002') throw new Error('雲端草稿已變更，請重新開啟表單再儲存。');
        if (draft && error?.code === '23505') {
          throw new Error('同一次訓練的週數已被其他人使用。草稿已保留，請重新登入並確認週數。');
        }
        if (error?.code === 'P0001') throw new Error('資料已由其他人更新或此次操作未獲許可。請重新載入後再試。');
        if (error) throw new Error('無法儲存 OJT 資料。');
        raw = applyOjtChanges(raw, changes);
      }
      baseline = structuredClone(state);
    }
  };
}
