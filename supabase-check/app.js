import { createClient } from './sdk.js';
import { createOjtBackend } from './ojt-data.js?v=tab-login-1';
const projectConfig = await fetch(new URL('./project.json', import.meta.url)).then(response => {
  if (!response.ok) throw new Error('無法讀取 OJT 專案設定。');
  return response.json();
});
const backend = createOjtBackend(createClient, projectConfig);

    'use strict';

    const DEFAULT_APPEARANCE = {
      headerBg: '#3A2C22',
      accentColor: '#7A5438',
      secondaryColor: '#46664E',
      pageBg: '#F6F4EF',
      cardBg: '#FDFCF9',
      textColor: '#2D2620',
      fontScale: 100
    };

    const DEFAULT_PAGE_TITLES = {
      calendarTitle: '訓練期程與檢定考核月曆',
      traineesTitle: '受訓學員名冊',
      instructorsTitle: '指導教官名冊與指派',
      historyTitle: '歷史學員資料（已結訓歸檔）',
      instructorHistoryTitle: '歷史教官資料（調職歸檔）',
      usersTitle: '帳號與權限管理'
    };

    const DEFAULT_SHIFT_HOURS = [
      { code: 'TT1', position: 'CD', hours: 7.0 },
      { code: 'TT2', position: 'CD', hours: 7.0 },
      { code: 'TT3', position: 'GC', hours: 7.0 },
      { code: 'TT4', position: 'GC', hours: 7.0 },
      { code: 'TT5', position: 'LC', hours: 7.0 },
      { code: 'TT6', position: 'LC', hours: 7.0 },
      { code: 'TT7', position: 'LC', hours: 7.5 },
      { code: 'TT8', position: 'LC', hours: 7.5 },
      { code: 'TT9', position: 'LC', hours: 7.5 },
      { code: 'NT1', position: 'CD', hours: 8.0 },
      { code: 'NT2', position: 'CD', hours: 8.0 },
      { code: 'NT3', position: 'GC', hours: 8.0 },
      { code: 'NT4', position: 'GC', hours: 8.0 },
      { code: 'NT5', position: 'LC', hours: 8.0 },
      { code: 'NT6', position: 'LC', hours: 8.0 },
      { code: 'NT7', position: 'LC', hours: 8.5 },
      { code: 'NT8', position: 'LC', hours: 8.5 },
      { code: 'NT9', position: 'LC', hours: 8.5 }
    ];

    const COMPETENCY_SCHEMA = [
      { id: 'c1', titleZh: '1. 情境警覺', titleEn: 'Situational Awareness', defZh: '能理解正在運作的狀況以及預測未來的事件', defEn: 'Comprehend the current operational situation and anticipate future events', behaviors: [
        { id: 'c1_b1', zh: '監控自己負責區域和鄰近空域/席位的航情，以預測後續影響', en: 'Monitors air traffic in own area of responsibility and nearby airspace/sectors to anticipate future impact' },
        { id: 'c1_b2', zh: '監控天氣資訊、航管系統和設備的狀態，以分析實際狀況', en: 'Monitors the meteorological conditions, the status of the ATC systems and equipment to analyses the actual situation' },
        { id: 'c1_b3', zh: '預測未來的運作狀況', en: 'Anticipates the future operational situation' },
        { id: 'c1_b4', zh: '識別潛在的威脅', en: 'Identifies potential threats' },
        { id: 'c1_b5', zh: '確認信息是否正確', en: 'Verifies that information is accurate' }
      ]},
      { id: 'c2', titleZh: '2. 航情和容量管理', titleEn: 'Traffic and Capacity Management', defZh: '確保一個安全、有序和有效率的航行量，並提供環境和潛在危險情況下的必要資訊', defEn: 'Ensure a safe, orderly and efficient traffic flow and provide essential information on environment and potentially hazardous situations', behaviors: [
        { id: 'c2_b1', zh: '使用規定的程序及多樣技能管理航情', en: 'Manages traffic using prescribed procedures and a variety of techniques' },
        { id: 'c2_b2', zh: '考慮航空器性能、地形障礙、空域限制和天氣，頒發適當的許可', en: 'Issues appropriate clearances that take into account aircraft performance, terrain obstacles, airspace constraints and weather' },
        { id: 'c2_b3', zh: '對有可能變得不安全的情況做出適當的反應', en: 'Reacts appropriately to situations that have the potential to become unsafe' },
        { id: 'c2_b4', zh: '及時頒發相關訊息和許可', en: 'Issues related information and clearances in a timely manner' }
      ]},
      { id: 'c3', titleZh: '3. 隔離及衝突緩解', titleEn: 'Separation and Conflict Resolution', defZh: '管理潛在的航情衝突和維持隔離', defEn: 'Manage potential traffic conflicts and maintain separation', behaviors: [
        { id: 'c3_b1', zh: '偵測潛在的衝突', en: 'Detects potential traffic conflicts' },
        { id: 'c3_b2', zh: '選擇適當的隔離方式', en: 'Selects the appropriate separation method' },
        { id: 'c3_b3', zh: '頒發許可以確保隔離並化解衝突', en: 'Issues clearances that ensure separation is maintained and resolve traffic conflicts' },
        { id: 'c3_b4', zh: '必要時調整管制作為以確保隔離', en: 'Adjusts control actions, when necessary, to maintain separation' }
      ]},
      { id: 'c4', titleZh: '4. 溝通', titleEn: 'Communication', defZh: '在所有的情況下能有效溝通', defEn: 'Communicate effectively in all operational situations', behaviors: [
        { id: 'c4_b1', zh: '發話清晰、正確、簡單扼要', en: 'Speaks clearly, accurately and concisely' },
        { id: 'c4_b2', zh: '使用標準無線電程序及術語進行通話', en: 'Uses standard radiotelephony phraseology, when prescribed' },
        { id: 'c4_b3', zh: '確認覆誦之正確性並適時修正', en: 'Verifies accuracy of read backs and corrects as necessary' },
        { id: 'c4_b4', zh: '確認資料的準確性並依需要進行修正', en: 'Verify the accuracy of the information and make corrections as needed' }
      ]},
      { id: 'c5', titleZh: '5. 協調', titleEn: 'Coordination', defZh: '管理席位間與其他相關人員間之協調', defEn: 'Manage coordination between operational positions and with other affected stakeholders', behaviors: [
        { id: 'c5_b1', zh: '判斷是否需要協調', en: 'Determines the need for coordination' },
        { id: 'c5_b2', zh: '根據情況選擇協調方式，包括協調的緊迫性和規定的程序', en: 'Selects coordination method based on circumstances, including urgency of coordination and prescribed procedures' },
        { id: 'c5_b3', zh: '使用清晰簡潔的語言進行口頭協調', en: 'Uses clear and concise terminology for coordination' },
        { id: 'c5_b4', zh: '席位交接時進行有效的說明', en: 'Conducts effective briefings during position handover' }
      ]},
      { id: 'c6', titleZh: '6. 非常規狀況管理', titleEn: 'Management of Non-routine Situations', defZh: '能偵測及回應航空器的緊急與不正常狀況及管理降等模式下之飛航服務作業', defEn: 'Detect and respond to emergency and unusual situations related to aircraft operations and manage degraded modes of ATS operation', behaviors: [
        { id: 'c6_b1', zh: '從可用的訊息中識別發生緊急或異常情況的可能性', en: 'Recognizes, from the information available, the possibility of an emergency or unusual situation developing' },
        { id: 'c6_b2', zh: '確認緊急情況的性質', en: 'Verifies the nature of the emergency' },
        { id: 'c6_b3', zh: '依據緊急程度決定行動之優先順序', en: 'Prioritizes actions based on the urgency of the situation' },
        { id: 'c6_b4', zh: '選擇最適當之協助方式', en: 'Selects the most appropriate types of assistance that can be given' },
        { id: 'c6_b5', zh: '依據規定的程序進行緊急情況的溝通和協調', en: 'Follows prescribed procedures for communication and coordination of urgent situations' }
      ]},
      { id: 'c7', titleZh: '7. 解決問題並做出決策', titleEn: 'Problem solving and Decision-making', defZh: '找出並落實已識別的威脅及非預期狀態之解決方案', defEn: 'Find and implement solutions for identified threats and associated undesired states', behaviors: [
        { id: 'c7_b1', zh: '考量相關規定和作業程序，以判斷解決問題的可能方法', en: 'Takes into account the existing rules and operating procedures when determining possible solutions to a problem' },
        { id: 'c7_b2', zh: '使用適當的工具，以確定問題之可能解決方案', en: 'Uses appropriate tools to interrogate relevant systems as prescribed to assist in determining possible solutions to a problem' },
        { id: 'c7_b3', zh: '建立最具優先等級之情況', en: 'Establishes which situations have the highest priority' },
        { id: 'c7_b4', zh: '對於已識別的威脅採取適當緩解策略', en: 'Applies an appropriate mitigation strategy for the threats identified' }
      ]},
      { id: 'c8', titleZh: '8. 自我管理', titleEn: 'Self-management', defZh: '展現績效提昇及積極學習發展的人格特質', defEn: 'Demonstrate personal attributes that improve and maintain performance and an active involvement in self-learning and self-development', behaviors: [
        { id: 'c8_b1', zh: '偵測並改正自己的錯誤', en: 'Detecting and resolving own errors' },
        { id: 'c8_b2', zh: '在不利的情況下能自我控制', en: 'Maintains self-control in adverse situations' },
        { id: 'c8_b3', zh: '自我評估修正以改善績效', en: 'Improves performance through self-evaluation of the effectiveness of actions' }
      ]},
      { id: 'c9', titleZh: '9. 工作量管理', titleEn: 'Workload Management', defZh: '運用資源以高效率與及時的方式，依序執行工作任務', defEn: 'Use available resources to prioritize and perform tasks in an efficient and timely manner', behaviors: [
        { id: 'c9_b1', zh: '有效管理工作項目以因應工作量', en: 'Manages tasks effectively in response to workload' },
        { id: 'c9_b2', zh: '判斷工作量以決定是否尋求協助', en: 'Determines if and when support is necessary based on workload' },
        { id: 'c9_b3', zh: '依工作量調整工作節奏', en: 'Adjusts the pace of work according to workload' },
        { id: 'c9_b4', zh: '選擇適當裝備提升作業成效', en: 'Selects appropriate tools, equipment and resources to support the efficient achievement of tasks' }
      ]},
      { id: 'c10', titleZh: '10. 團隊合作', titleEn: 'Teamwork', defZh: '展現團隊精神', defEn: 'Operate as a team member', behaviors: [
        { id: 'c10_b1', zh: '提供具建設性正反面回饋', en: 'Provides both positive and negative feedback constructively' },
        { id: 'c10_b2', zh: '客觀地接受正反面回饋', en: 'Accepts both positive and negative feedback objectively' },
        { id: 'c10_b3', zh: '預測並適當回應他人需求', en: 'Anticipates and responds appropriately to the needs of others' }
      ]}
    ];

    function buildDefaultBGradeRatings() {
      const r = {};
      COMPETENCY_SCHEMA.forEach(c => c.behaviors.forEach(b => { r[b.id] = { grade: 'B', comment: '' }; }));
      return r;
    }

    const IN_SERVICE_STATUSES = ['強化訓練', '調職訓練', '補救訓練'];
    const TRAINING_TYPES = ['職前訓練', ...IN_SERVICE_STATUSES];
    const TRAINEE_STATUSES = [...TRAINING_TYPES, '結訓', '退訓'];
    const OJT_FORM_TITLE = '表 7-12 飛航管制員實務在職訓練輔導紀錄表';

    function traineeStatusLabel(status) {
      if (status === '訓練中' || !status) return '職前訓練';
      return status === '已結訓' ? '結訓' : status;
    }

    function isHistoryTraineeStatus(status) {
      return ['結訓', '退訓'].includes(traineeStatusLabel(status));
    }

    function counselingFormVersion(trainee, record) {
      if (record) return record.formVersion === '7-12' ? '7-12' : 'pre-service';
      return newRecordTrainingType(trainee) === '職前訓練' ? 'pre-service' : '7-12';
    }

    const UNCLASSIFIED_TRAINING = '在職訓練待分類';
    const roundHours = hours => Math.round(hours * 10) / 10;

    function trainingTypeForRecord(record) {
      if (TRAINING_TYPES.includes(record.trainingType)) return record.trainingType;
      return record.formVersion === '7-12' ? UNCLASSIFIED_TRAINING : '職前訓練';
    }

    function trainingRound(value) {
      const round = Number(value);
      return Number.isInteger(round) && round >= 1 && round <= 999999 ? round : 1;
    }

    function latestTrainingType(trainee) {
      const stored = trainee.trainingCycles?.lastType;
      if (TRAINING_TYPES.includes(stored)) return stored;
      const latest = [...(trainee.counselingRecords || [])].sort(compareRecordDates)[0];
      return latest ? trainingTypeForRecord(latest) : '';
    }

    function trainingCycle(trainee, type) {
      const saved = trainee.trainingCycles?.types?.[type];
      const lastRecordRound = (trainee.counselingRecords || []).reduce((latest, record) =>
        trainingTypeForRecord(record) === type ? Math.max(latest, trainingRound(record.trainingRound)) : latest, 1);
      const round = Math.max(trainingRound(saved?.round), lastRecordRound);
      const closed = saved ? saved.closed === true && trainingRound(saved.round) === round :
        traineeStatusLabel(trainee.status) === '結訓' && latestTrainingType(trainee) === type;
      return { round, closed };
    }

    function changeTraineeStatus(trainee, status) {
      const current = traineeStatusLabel(trainee.status);
      if (status === current) return true;
      const types = { ...trainee.trainingCycles?.types };
      let lastType = TRAINING_TYPES.includes(current) ? current : latestTrainingType(trainee);
      if (current === '結訓' && TRAINING_TYPES.includes(status) && lastType === UNCLASSIFIED_TRAINING) {
        showToast('請先到歷史紀錄確認上一份表 7-12 的訓練類型，再重新開始訓練。', 'error');
        return false;
      }
      if ((status === '結訓' || current === '結訓') && TRAINING_TYPES.includes(lastType)) {
        types[lastType] = { ...trainingCycle(trainee, lastType), closed: true };
      }
      if (TRAINING_TYPES.includes(status)) {
        const cycle = trainingCycle(trainee, status);
        const completed = cycle.closed || (current === '結訓' && lastType === status);
        types[status] = { round: completed ? cycle.round + 1 : cycle.round, closed: false };
        lastType = status;
      }
      trainee.trainingCycles = { ...trainee.trainingCycles, lastType, types };
      trainee.status = status;
      return true;
    }

    function rememberTrainingCycle(trainee, type) {
      if (!TRAINING_TYPES.includes(type)) return;
      const existing = trainee.trainingCycles || {};
      trainee.trainingCycles = {
        ...existing, lastType: existing.lastType || latestTrainingType(trainee) || type,
        types: { ...existing.types, [type]: trainingCycle(trainee, type) }
      };
    }

    function trainingRoundLabel(type, round) {
      return `${type}・第 ${round} 次`;
    }

    function trainingRoundsShown(trainee, type) {
      const rounds = new Set((trainee.counselingRecords || [])
        .filter(record => trainingTypeForRecord(record) === type)
        .map(record => trainingRound(record.trainingRound)));
      if (type === traineeStatusLabel(trainee.status)) rounds.add(trainingCycle(trainee, type).round);
      return [...rounds].sort((a, b) => a - b);
    }

    function newRecordTrainingType(trainee) {
      const status = traineeStatusLabel(trainee.status);
      if (TRAINING_TYPES.includes(status)) return status;
      return latestTrainingType(trainee) || '職前訓練';
    }

    function compareRecordDates(left, right) {
      return String(right.dateStart || '').localeCompare(String(left.dateStart || ''))
        || trainingRound(right.trainingRound) - trainingRound(left.trainingRound)
        || right.week - left.week;
    }

    function compareTrainingWeeks(left, right) {
      return left.week - right.week || -compareRecordDates(left, right)
        || String(left.id).localeCompare(String(right.id));
    }

    function weeklyTrainingHours(record, previousHours) {
      const raw = record.periodHours;
      const periodHours = raw != null && raw !== '' ? Number(raw) : NaN;
      return Number.isFinite(periodHours) && periodHours >= 0
        ? periodHours
        : Math.max(0, (Number(record.hours) || 0) - previousHours);
    }

    function trainingTotals(trainee, type, round) {
      let hours = 0;
      return (trainee.counselingRecords || [])
        .filter(record => trainingTypeForRecord(record) === type && trainingRound(record.trainingRound) === round)
        .sort(compareTrainingWeeks)
        .map(record => {
          const periodHours = weeklyTrainingHours(record, hours);
          hours = roundHours(hours + periodHours);
          return { record, periodHours, hours };
        });
    }

    function cumulativeForRecord(trainee, record) {
      return trainingTotals(trainee, trainingTypeForRecord(record), trainingRound(record.trainingRound))
        .find(entry => entry.record.id === record.id)?.hours ?? (Number(record.hours) || 0);
    }

    function nextTrainingWeek(trainee, type, round, recordId = '') {
      const weeks = trainingTotals(trainee, type, round).filter(entry => entry.record.id !== recordId);
      return (weeks.at(-1)?.record.week || 0) + 1;
    }

    function targetTrainingHours(tr) {
  const raw=tr.trainingCycles?.targetHours;
  return typeof raw==="number"&&Number.isFinite(raw)&&raw>0?raw:null;
}
function renderTraineeProgress(tr) {
  const type=traineeStatusLabel(tr.status);
  const last=[...(tr.counselingRecords||[])].sort(compareRecordDates)[0];
  const hours=TRAINING_TYPES.includes(type)?trainingTotals(tr,type,trainingCycle(tr,type).round).at(-1)?.hours||0:last?cumulativeForRecord(tr,last):0;
  const total=targetTrainingHours(tr);
  if(total===null) return '<div class="text-[#7B7166]">訓練總時數未設定</div>';
  const percent=Math.round(hours/total*100);
  const width=Math.max(0,Math.min(100,percent));
  return `<div data-training-progress class="space-y-1 pt-1">
    <div class="flex items-center justify-between gap-2"><span>訓練時數</span><span class="font-mono font-semibold text-[#2D2620]">${hours} / ${total} 小時・${percent}%</span></div>
    <div role="progressbar" aria-label="訓練時數進度" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${Math.min(hours,total)}" aria-valuetext="${hours} / ${total} 小時（${percent}%）" class="h-2 rounded-full overflow-hidden" style="background:#E5E0D6"><div class="h-full rounded-full" style="width:${width}%;background:var(--ojt-secondary,#46664E)"></div></div>
  </div>`;
}
function isProgressRound(trainee,type,round){
  if(targetTrainingHours(trainee)===null)return false;
  const activeType=traineeStatusLabel(trainee.status);
  if(TRAINING_TYPES.includes(activeType))return type===activeType&&round===trainingCycle(trainee,activeType).round;
  const last=[...(trainee.counselingRecords||[])].sort(compareRecordDates)[0];
  return Boolean(last&&trainingTypeForRecord(last)===type&&trainingRound(last.trainingRound)===round);
}
function renderTraineeTrainingTotals(trainee) {
      return [...TRAINING_TYPES, UNCLASSIFIED_TRAINING].flatMap(type =>
        trainingRoundsShown(trainee, type).map(round => {
          const entries = trainingTotals(trainee, type, round);
          const hours = entries.at(-1)?.hours || 0;
          return `<div data-training-total="${type}" data-training-round="${round}" class="flex flex-wrap items-baseline justify-between gap-x-2">
            <span>${trainingRoundLabel(type, round)}</span>
            <span>${isProgressRound(trainee,type,round) ? "" : `<strong class="font-mono text-[#2D2620]">${hours}</strong> 小時・`}輔導紀錄表 <strong class="font-mono text-[#2D2620]">${entries.length}</strong> 份</span>
          </div>`;
        })).join('') || '尚無輔導紀錄表';
    }

    function formatTraineeCohortAndExamYear(trainee) {
      const cohort = String(trainee.cohort ?? '').trim();
      const periodCode = cohort.match(/^(?:第\s*)?([0-9０-９]+[A-ZＡ-Ｚ]*)\s*期?$/i);
      const periodLabel = periodCode ? `${periodCode[1].toUpperCase()}期` :
        !cohort || /^\d+\s*年\s*特考$/.test(cohort) ? '期別未填' : cohort;
      const examYear = String(trainee.examYear ?? '').trim();
      return [periodLabel, examYear && `${examYear}年特考`].filter(Boolean).join('・');
    }

    const defaultSettings = {
      appTitle: '飛航管制實務訓練（OJT）管理系統',
      appSubtitle: '臺北機場管制臺',
      pageTitles: DEFAULT_PAGE_TITLES,
      appearance: DEFAULT_APPEARANCE,
      shiftHours: DEFAULT_SHIFT_HOURS
    };
    const emptyState = () => ({
      trainees: [], instructors: [], users: [], scheduleEntries: [],
      settings: structuredClone(defaultSettings)
    });
    let appState = emptyState();
    let committedState = structuredClone(appState);
    let saving = false;
    let authenticating = false;
let provisioningRoster = false;
let provisionResults = [];
    let currentUser = null;
    let pendingPasswordUser = null;
    let pendingRestoreData = null;
    let pendingDeleteTarget = null;
    let pendingHistoricalTraineeStatus = null;
    let parsedScheduleBuffer = [];
    let currentViewingRecordCtx = { traineeId: '', recordId: '' };

    function taipeiDateISO(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Taipei", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(date);
  const get = type => parts.find(part => part.type === type).value;
  return get("year") + "-" + get("month") + "-" + get("day");
}
function markCloudRead() {
  document.getElementById("cloud-read-time").textContent = "最後讀取：" + new Intl.DateTimeFormat("zh-TW", {
    timeZone: "Asia/Taipei", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false
  }).format(new Date());
}
function traineeHasFormalRecords(trainee) {
  return Boolean(trainee?.counselingRecords?.length);
}
function resolveShiftPosition(code, previousShifts) {
  const normalized = String(code || "").trim().toUpperCase();
  const previous = previousShifts.find(item => String(item.code || "").trim().toUpperCase() === normalized);
  const defaultEntry = DEFAULT_SHIFT_HOURS.find(item => item.code === normalized);
  return previous?.position || defaultEntry?.position || "LC";
}
const uiState = {
      activeTab: 'trainees',
      userSort: { key: '', direction: 1 },
      calendarYear: Number(taipeiDateISO().slice(0, 4)),
      calendarMonth: Number(taipeiDateISO().slice(5, 7)) - 1,
      calendarCollapsed: false,
  traineeRosterCollapsed: false,
  traineeReceiptCollapsed: false,
      showExamLayer: true,
      showShiftLayer: true,
      calendarTraineeFilter: 'ALL',
      selectedTraineeId: '',
      detailTrainingKey: '',
      selectedInstructorId: '',
      historyUnlocked: false
    };

    const CALENDAR_FIRST_YEAR = 1900;
    const CALENDAR_LAST_YEAR = 2100;

    function calendarShiftGroup(code) {
      const normalized = String(code || "").trim().toUpperCase();
      return /^TT\d+$/.test(normalized) ? 0 : /^NT\d+$/.test(normalized) ? 1 : 2;
    }
    function calendarShiftStyle(code) {
      const group = calendarShiftGroup(code);
      return group === 0
        ? "background-color:#DDEEFF;border-color:#9ABFE5;color:#235481"
        : group === 1
          ? "background-color:#EDE5F7;border-color:#BDA9D9;color:#563D79"
          : "background-color:#EFF4F7;border-color:#CCD7DF;color:#344F63";
    }

    function renderMergedCalendar() {
      const year = uiState.calendarYear;
      const month = uiState.calendarMonth;
      const ymPrefix = `${year}-${String(month + 1).padStart(2, '0')}`;
      document.getElementById('merged-calendar-year').value = year;
      document.getElementById('merged-calendar-month').value = month;
      document.querySelector('[data-cal-month-step="-1"]').disabled = year === CALENDAR_FIRST_YEAR && month === 0;
      document.querySelector('[data-cal-month-step="1"]').disabled = year === CALENDAR_LAST_YEAR && month === 11;

      const filterSel = document.getElementById('pinned-calendar-trainee-filter');
      const prevVal = uiState.calendarTraineeFilter;
      const activeTrainees = appState.trainees.filter(t => !isHistoryTraineeStatus(t.status));
      filterSel.innerHTML = `<option value="ALL">全部學員</option>` + activeTrainees.map(t =>
        `<option value="${escapeHTML(t.initials)}">${escapeHTML(t.initials)} ${escapeHTML(t.name)}</option>`
      ).join('');
      if ([...filterSel.options].some(o => o.value === prevVal)) {
        filterSel.value = prevVal;
      } else {
        uiState.calendarTraineeFilter = 'ALL';
      }

      const monthExams = [];
      appState.trainees.forEach(tr => {
        if (isHistoryTraineeStatus(tr.status) && !canViewTraineeHistory()) return;
        if (uiState.calendarTraineeFilter !== 'ALL' && tr.initials !== uiState.calendarTraineeFilter) return;
        Object.entries(tr.exams || {}).forEach(([k, ex]) => {
          if (ex.date && ex.date.startsWith(ymPrefix)) {
            monthExams.push({ trainee: tr, key: k, ...ex });
          }
        });
      });

      const monthShifts = (appState.scheduleEntries || []).filter(shift => {
        if (!uiState.showShiftLayer || !currentUser || !shift.date?.startsWith(ymPrefix)) return false;
        if (uiState.calendarTraineeFilter !== 'ALL' && shift.traineeInitials !== uiState.calendarTraineeFilter) return false;
        const trainee = appState.trainees.find(item => item.initials === shift.traineeInitials);
        if (currentUser.role === '學員') return canViewTrainee(trainee);
        return !trainee || canViewTrainee(trainee);
      });
      document.getElementById('calendar-month-stats').textContent =
        `本月 ${monthExams.length} 項行程${monthShifts.length ? `・${monthShifts.length} 筆班表` : ''}`;

      const firstDay = (new Date(year, month, 1).getDay() + 6) % 7;
      const daysInMonth = new Date(year, month + 1, 0).getDate();
      const weekdays = ['一', '二', '三', '四', '五', '六', '日'];
      const todayIso = taipeiDateISO();
      const canEdit = isAdminLike();

      let cells = weekdays.map((w, idx) =>
        `<div class="text-center text-[11px] font-semibold ${idx >= 5 ? 'text-[#8C5A3C]' : 'text-[#7B7166]'} py-1">${w}</div>`
      ).join('');

      for (let i = 0; i < firstDay; i++) {
        cells += `<div class="min-h-[5.4rem] rounded-xl bg-[#FAF8F3]/60 border border-transparent"></div>`;
      }

      for (let day = 1; day <= daysInMonth; day++) {
        const dateStr = `${ymPrefix}-${String(day).padStart(2, '0')}`;
        const isToday = dateStr === todayIso;
        const dayExams = uiState.showExamLayer ? monthExams.filter(x => x.date === dateStr) : [];

        const examTags = dayExams.map(ex => {
          const overdue = !ex.completed && ex.date < todayIso;
          const cls = ex.completed
            ? 'bg-[#EEF3EF] text-[#2E5238] border-[#B7CEBD]'
            : overdue
              ? 'bg-[#FCF4F2] text-[#8C372C] border-[#E0B2AA]'
              : 'bg-[#FAF3E8] text-[#7A5438] border-[#E6D2B5]';
          const icon = ex.completed ? '✓' : overdue ? '!' : '★';
          const shortTitle = ex.label.split(' ')[0];
          const statusLabel = ex.completed ? '已完成' : overdue ? '已逾期' : '已排定';
          return `<button type="button" ${canEdit ? `data-cal-edit-exam="${ex.trainee.id}|${ex.key}"` : ''}
            data-cal-exam-tip="${escapeHTML(`${statusLabel}|${ex.date}|${ex.label}|${ex.trainee.initials} ${ex.trainee.name}（${ex.trainee.cohort || ''}）`)}"
            ${ex.note?.trim() ? `data-cal-exam-note="${escapeHTML(ex.note.trim())}"` : ''}
            class="pointer-events-auto w-full text-left px-1.5 py-0.5 rounded border text-[10px] font-medium truncate leading-tight ${cls} ${canEdit ? 'hover:opacity-85 cursor-pointer' : 'cursor-default'}">
            <span>${icon}</span> <span>${escapeHTML(ex.trainee.initials)}·${escapeHTML(shortTitle)}</span>
          </button>`;
        }).join('');

        const shiftTags = monthShifts.filter(shift => shift.date === dateStr)
          .sort((a, b) => calendarShiftGroup(a.shiftCode) - calendarShiftGroup(b.shiftCode)).map(shift => {
          const label = escapeHTML(`${shift.traineeInitials}.${shift.shiftCode}${shift.instructorInitials?.trim() ? "-"+shift.instructorInitials.trim() : ""}`);
          if (isAdminLike()) {
        return `<button type="button" data-cal-shift data-delete-shift-date="${escapeHTML(shift.date)}" data-delete-shift-code="${escapeHTML(shift.shiftCode)}" data-delete-shift-trainee="${escapeHTML(shift.traineeInitials)}" class="pointer-events-auto block w-full text-left truncate rounded border px-1.5 py-0.5 text-[10px] cursor-pointer hover:opacity-80" style="${calendarShiftStyle(shift.shiftCode)}" title="${label}（點擊刪除班務）" aria-label="刪除班務 ${escapeHTML(shift.date)} ${label}">${label}</button>`;
      }
      return `<div data-cal-shift class="pointer-events-auto truncate rounded border px-1.5 py-0.5 text-[10px]" style="${calendarShiftStyle(shift.shiftCode)}" title="${label}">${label}</div>`;
        }).join('');
        const dayBoxCls = isToday
          ? 'bg-[#FAF3E8]/70 border-[#7A5438] ring-1 ring-[#7A5438]/30'
          : 'bg-white border-[#ECE7DD] hover:border-[#D5CCB8]';

        cells += `
          <div class="relative min-h-[5.4rem] rounded-xl border p-1.5 flex flex-col gap-1 transition-colors ${dayBoxCls}">
            ${canEdit ? `<button type="button" data-cal-add-exam="${dateStr}" aria-label="${dateStr} 新增行程" class="absolute inset-0 cursor-pointer rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#7A5438]"></button>` : ''}
            <div class="flex items-center justify-between px-0.5">
              <span class="text-[11px] font-mono font-semibold ${isToday ? 'px-1.5 py-0.2 rounded-md bg-[#7A5438] text-[#FDFCF9]' : 'text-[#5C534A]'}">${day}</span>
              ${isToday ? '<span class="text-[9px] font-semibold text-[#7A5438]">今日</span>' : ''}
            </div>
            <div class="pointer-events-none relative space-y-1 overflow-hidden">${examTags}${shiftTags}</div>
          </div>`;
      }

      document.getElementById('merged-calendar-grid').innerHTML =
        `<div class="grid min-w-[22rem] grid-cols-7 gap-1.5">${cells}</div>`;
    }

    function updateCalendarCollapseUI() {
      const body = document.getElementById('merged-calendar-body');
      const chevron = document.getElementById('cal-title-chevron');
      const toggleBtn = document.getElementById('btn-toggle-calendar-title');
      if (!body) return;
      body.classList.toggle('hidden', uiState.calendarCollapsed);
      document.getElementById('calendar-month-stats').classList.toggle('hidden', !uiState.calendarCollapsed);
      if (chevron) chevron.style.transform = uiState.calendarCollapsed ? 'rotate(-90deg)' : 'rotate(0deg)';
      if (toggleBtn) toggleBtn.setAttribute('aria-expanded', String(!uiState.calendarCollapsed));
    }

    function formatLoginAccount(value) {
      const uppercase = value.trim().toUpperCase();
      return uppercase === 'ADMIN' ? 'admin' : uppercase;
    }

    async function saveState(draft = null) {
      if (saving || !currentUser) return false;
      saving = true;
      try {
        await backend.writeState(appState, currentUser, draft);
        committedState = structuredClone(appState);
        return true;
      } catch (error) {
        appState = structuredClone(committedState);
        showToast(error.message, 'error');
        return false;
      } finally {
        saving = false;
      }
    }

    function escapeHTML(str) {
      return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    }

    function showToast(message, type = 'info') {
      const container = document.getElementById('toast-container');
      const el = document.createElement('div');
      const palette = type === 'success'
        ? 'bg-[#46664E] text-[#FDFCF9] border-[#38533F]'
        : type === 'error'
          ? 'bg-[#8C372C] text-[#FDFCF9] border-[#6E2920]'
          : 'bg-[#3A2C22] text-[#FDFCF9] border-[#291F18]';
      el.className = `pointer-events-auto px-4 py-2.5 rounded-xl border shadow-lg text-xs font-medium leading-relaxed transition-opacity duration-200 ${palette}`;
      el.textContent = message;
      container.appendChild(el);
      setTimeout(() => {
        el.style.opacity = '0';
        setTimeout(() => el.remove(), 220);
      }, 2600);
    }

    function openModal(id) { document.getElementById(id)?.classList.remove('hidden'); }
    function closeModal(id) {
  if(id==="modal-initial-passwords"&&provisioningRoster)return;
      document.getElementById(id)?.classList.add('hidden');
      if (id === 'modal-unlock-history') pendingHistoricalTraineeStatus = null;
      if (id === 'modal-delete-confirm') pendingDeleteTarget = null;
      if (id === 'modal-restore-confirm') pendingRestoreData = null;
      if (id === 'modal-counseling-form' && counselingDraft) {
        clearTimeout(counselingDraft.timer);
        counselingDraft = null;
      }
      if (id === 'modal-first-activation') {
        document.getElementById('form-first-activation').reset();
        const url = new URL(location.href);
        if (url.searchParams.has('activation')) {
          url.searchParams.delete('activation');
          history.replaceState(null, '', url);
        }
      }
      if (id === 'modal-initial-passwords') {
    provisionResults = [];
        const output = document.getElementById('provisioned-accounts');
        output.value = '';
        output.classList.add('hidden');
        const copy = document.getElementById('btn-copy-initial-passwords');
        delete copy.dataset.password;
        copy.classList.add('hidden');
      }
      if (id === 'modal-trainee-detail') {
        uiState.detailTrainingKey = '';
        if (uiState.historyUnlocked && currentUser) {
          backend.securedAction('lock-archive', { traineeId: uiState.selectedTraineeId }).catch(() => {});
        }
        uiState.historyUnlocked = false;
      }
      if (id === 'modal-password') {
        document.getElementById('form-password').reset();
        if (pendingPasswordUser) {
          pendingPasswordUser = null;
          backend.signOut().catch(() => {});
          openModal('login-modal');
          document.getElementById('login-initials').focus();
        }
      }
    }

    function isAdminLike() {
      return currentUser && (currentUser.role === '管理者' || currentUser.role === '台長');
    }

    function isAdministrator() {
      return currentUser?.role === '管理者';
    }

    function isInstructor() {
      return currentUser?.role === '指導教官';
    }

    function canViewAllRosters() {
      return isAdminLike() || ['督導', '主任管制員'].includes(currentUser?.role);
    }

    function canViewTraineeHistory() {
      return canViewAllRosters() || isInstructor();
    }

    function getShiftHoursMap() {
      const map = new Map();
      (appState.settings?.shiftHours || DEFAULT_SHIFT_HOURS).forEach(item => {
        map.set(String(item.code || '').toUpperCase(), {
          code: String(item.code || '').toUpperCase(),
          position: item.position || 'LC',
          hours: Number(item.hours) || 0
        });
      });
      return map;
    }

    function formatNowTimestamp() {
      const d = new Date();
      const pad = n => String(n).padStart(2, '0');
      return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
    }

    function applyAppearance() {
      const ap = { ...DEFAULT_APPEARANCE, ...(appState.settings?.appearance || {}) };
      const pt = { ...DEFAULT_PAGE_TITLES, ...(appState.settings?.pageTitles || {}) };
      document.getElementById('ui-app-title').textContent = appState.settings?.appTitle || '飛航管制實務訓練（OJT）管理系統';
      document.getElementById('ui-app-subtitle').textContent = appState.settings?.appSubtitle || '臺北機場管制臺';
      if (document.getElementById('ui-calendar-title')) document.getElementById('ui-calendar-title').textContent = pt.calendarTitle;
      if (document.getElementById('ui-trainees-title')) document.getElementById('ui-trainees-title').textContent = pt.traineesTitle;
      if (document.getElementById('ui-instructors-title')) document.getElementById('ui-instructors-title').textContent = pt.instructorsTitle;
      if (document.getElementById('ui-history-title')) document.getElementById('ui-history-title').textContent = pt.historyTitle;
      if (document.getElementById('ui-instructor-history-title')) document.getElementById('ui-instructor-history-title').textContent = pt.instructorHistoryTitle;
      if (document.getElementById('ui-users-title')) document.getElementById('ui-users-title').textContent = pt.usersTitle;
      if (document.getElementById('ui-nav-trainees-label')) document.getElementById('ui-nav-trainees-label').textContent = pt.traineesTitle;
      if (document.getElementById('ui-nav-instructors-label')) document.getElementById('ui-nav-instructors-label').textContent = pt.instructorsTitle;
      if (document.getElementById('ui-nav-history-label')) document.getElementById('ui-nav-history-label').textContent = pt.historyTitle;
      if (document.getElementById('ui-nav-instructor-history-label')) document.getElementById('ui-nav-instructor-history-label').textContent = pt.instructorHistoryTitle;
      if (document.getElementById('ui-nav-users-label')) document.getElementById('ui-nav-users-label').textContent = pt.usersTitle;

      let styleEl = document.getElementById('ojt-custom-appearance-style');
      if (!styleEl) {
        styleEl = document.createElement('style');
        styleEl.id = 'ojt-custom-appearance-style';
        document.head.appendChild(styleEl);
      }
      const rules = [];
      if (Number(ap.fontScale) && Number(ap.fontScale) !== 100) {
        rules.push(`html { font-size: ${Number(ap.fontScale)}% !important; }`);
      }
      if (ap.headerBg !== DEFAULT_APPEARANCE.headerBg) {
        rules.push(`.bg-\\[\\#3A2C22\\], .behavior-grade:has(> input:checked) { background-color: ${ap.headerBg} !important; }`);
      }
      if (ap.accentColor !== DEFAULT_APPEARANCE.accentColor) {
        rules.push(`#sidebar-nav [aria-current="page"], .bg-\\[\\#7A5438\\] { background-color: ${ap.accentColor} !important; }`);
        rules.push(`.text-\\[\\#7A5438\\] { color: ${ap.accentColor} !important; }`);
      }
      if (ap.secondaryColor !== DEFAULT_APPEARANCE.secondaryColor) {
        rules.push(`#nav-tab-instructors[aria-current="page"], #nav-tab-instructor-history[aria-current="page"], .bg-\\[\\#46664E\\] { background-color: ${ap.secondaryColor} !important; }`);
      }
      if (ap.pageBg !== DEFAULT_APPEARANCE.pageBg) {
        rules.push(`body, .bg-\\[\\#F6F4EF\\] { background-color: ${ap.pageBg} !important; }`);
      }
      if (ap.cardBg !== DEFAULT_APPEARANCE.cardBg) {
        rules.push(`.bg-\\[\\#FDFCF9\\] { background-color: ${ap.cardBg} !important; }`);
      }
      if (ap.textColor !== DEFAULT_APPEARANCE.textColor) {
        rules.push(`body, .text-\\[\\#2D2620\\] { color: ${ap.textColor} !important; }`);
      }
      styleEl.textContent = rules.join('\n');
    }

    function updateRoleUI() {
      document.getElementById('app-shell').classList.toggle('hidden', !currentUser);
      if (!currentUser) {
        setCompactNavigation(false);
        if (!pendingPasswordUser) openModal('login-modal');
        return;
      }
      closeModal('login-modal');
      document.getElementById('user-badge-role').textContent = currentUser.role;
      const initialsBadge = document.getElementById('user-badge-initials');
      const nameBadge = document.getElementById('user-badge-name');
      initialsBadge.textContent = isAdministrator() ? '' : currentUser.initials;
      initialsBadge.classList.toggle('hidden', isAdministrator());
      nameBadge.textContent = isAdministrator() ? '' : currentUser.name || '';
      nameBadge.classList.toggle('sm:inline', !isAdministrator());

      const admin = isAdminLike();
      document.getElementById('admin-tools-panel').classList.toggle('hidden', !isAdministrator());
      document.getElementById('nav-tab-users').classList.toggle('hidden', !isAdministrator());
      document.getElementById('nav-tab-instructors').classList.toggle('hidden', !canViewAllRosters());
      document.getElementById('nav-tab-instructor-history').classList.toggle('hidden', !canViewAllRosters());
      document.getElementById('nav-tab-history').classList.toggle('hidden', !canViewTraineeHistory());
      document.getElementById('btn-add-trainee').classList.toggle('hidden', !admin);
      document.getElementById('btn-add-instructor').classList.toggle('hidden', !admin);
      document.getElementById('btn-open-schedule-exam').classList.toggle('hidden', !admin);
      document.getElementById('btn-open-schedule-import').classList.toggle('hidden', !admin);

      switchTab(uiState.activeTab);
    }

    function switchTab(tab) {
      if ((tab === 'users' && !isAdministrator()) ||
          (tab === 'history' && !canViewTraineeHistory()) ||
          (['instructors', 'instructor-history'].includes(tab) && !canViewAllRosters())) tab = 'trainees';
      uiState.activeTab = tab;
      ['calendar', 'trainees', 'instructors', 'history', 'instructor-history', 'users'].forEach(t => {
        document.getElementById(`tab-${t}`).classList.toggle('hidden', t !== tab);
        const navBtn = document.getElementById(`nav-tab-${t}`);
        if (navBtn) {
          if (t === tab) navBtn.setAttribute('aria-current', 'page');
          else navBtn.removeAttribute('aria-current');
        }
      });
      if (tab !== 'calendar') document.getElementById('calendar-exam-tooltip').classList.add('hidden');
    }

    function canViewTrainee(trainee) {
      if (!trainee || !currentUser) return false;
      if (isHistoryTraineeStatus(trainee.status)) return canViewTraineeHistory();
      if (currentUser.role !== '學員') return canViewAllRosters() || isInstructor();
      if (currentUser.traineeId) return trainee.id === currentUser.traineeId;
      const matches = appState.trainees.filter(t => t.initials === currentUser.initials);
      return matches.length === 1 && matches[0].id === trainee.id;
    }

    function isTraineeLocked(trainee) {
      return isHistoryTraineeStatus(trainee.status)
        && !(isAdminLike() && uiState.historyUnlocked && uiState.selectedTraineeId === trainee.id);
    }

    function canWriteCounselingRecord(trainee, record = null) {
      if (!trainee || isTraineeLocked(trainee)) return false;
      const type = traineeStatusLabel(trainee.status);
      if (!record && TRAINING_TYPES.includes(type) && trainingCycle(trainee, type).closed) return false;
      if (isAdminLike()) return !record || isAdministrator();
      if (!isInstructor()) return false;
      const instructor = appState.instructors.find(i => i.initials === currentUser.initials && i.status !== '調職');
      if (!instructor || !(trainee.assignments || []).some(a => a.instructorId === instructor.id)) return false;
      return !record || record.authorId === currentUser.id;
    }

    function canExportCounselingWord(trainee, record) {
      return Boolean(record && canViewTrainee(trainee)
        && (isAdministrator() || (isInstructor() && canWriteCounselingRecord(trainee, record))));
    }

    function canExportCounselingPdf(trainee, record) {
      return Boolean(record && canViewTrainee(trainee)
        && (!isInstructor() || canExportCounselingWord(trainee, record)));
    }

    function getTraineeReceiptProgress(trainee) {
  const type=traineeStatusLabel(trainee.status);
  const round=trainingCycle(trainee,type).round;
  const key=JSON.stringify([type,round,trainee.trainingCycles?.roundRevision||""]);
  const maxWeeks=520;
  const raw=trainee.trainingCycles?.receiptWeeksByScope?.[key];
  const checked=new Set((Array.isArray(raw)?raw:[]).filter(w=>Number.isInteger(w)&&w>=1&&w<=maxWeeks));
  const recordsByWeek=new Map(),alertWeeks=new Set();
  let recordWeek=0;
  for(const {record} of trainingTotals(trainee,type,round)){
    const week=Number(record.week);
    if(!Number.isInteger(week)||week<1)continue;
    recordWeek=Math.max(recordWeek,week);
    if(!recordsByWeek.has(week))recordsByWeek.set(week,[]);
    recordsByWeek.get(week).push(record);
    if(Object.values(record.ratings||{}).some(r=>["C","D"].includes(r?.grade)))alertWeeks.add(week);
  }
  const planned=calendarTrainingWeek(trainee.trainingStart,trainee.trainingEnd,trainee.trainingEnd)??0;
  const weeks=Math.min(maxWeeks,Math.max(1,planned,recordWeek,...checked));
  return {key,type,round,checked,weeks,planned,recordsByWeek,alertWeeks,truncated:Math.max(planned,recordWeek)>maxWeeks};
}
function updateTraineeRosterCollapse(){
  const collapsed=Boolean(uiState.traineeRosterCollapsed);
  const button=document.getElementById("trainee-roster-toggle");
  button.setAttribute("aria-expanded",String(!collapsed));
  document.getElementById("trainee-roster-chevron").textContent=collapsed?"▸":"▾";
  document.getElementById("trainees-grid").classList.toggle("hidden",collapsed);
  document.getElementById("trainees-grid").style.display=collapsed?"none":"";
}
function updateTraineeReceiptCollapse(){
  const collapsed=Boolean(uiState.traineeReceiptCollapsed);
  document.getElementById("trainee-receipt-toggle").setAttribute("aria-expanded",String(!collapsed));
  document.getElementById("trainee-receipt-chevron").textContent=collapsed?"▸":"▾";
  const list=document.getElementById("trainee-receipt-list");
  list.classList.toggle("hidden",collapsed);
  list.style.display=collapsed?"none":"";
}
function renderReceiptProgress(trainees){
  const panel=document.getElementById("trainee-receipt-panel");
  const list=document.getElementById("trainee-receipt-list");
  const canEdit=Boolean(isAdminLike());
  panel.classList.toggle("hidden",!currentUser);
  if(!currentUser){list.innerHTML="";return;}
  document.getElementById("trainee-receipt-readonly").classList.toggle("hidden",canEdit);
  updateTraineeReceiptCollapse();
  const scroll=list.scrollLeft;
  if(!trainees.length){list.innerHTML='<p class="p-5 text-xs text-[#7B7166]">目前無符合篩選條件的學員</p>';return;}
  list.innerHTML=trainees.map(tr=>{
    const info=getTraineeReceiptProgress(tr);
    const title=trainingRoundLabel(info.type,info.round);
    const cells=Array.from({length:info.weeks},(_,i)=>{
      const week=i+1,checked=info.checked.has(week),alert=info.alertWeeks.has(week);
      const fill="var(--ojt-secondary,#46664E)",empty="#E5E0D6",red="#A04339";
      const color=alert?red:checked?fill:empty;
      const segment=neighbor=>checked&&info.checked.has(neighbor)?(alert||info.alertWeeks.has(neighbor)?red:fill):empty;
      const left=segment(week-1),right=segment(week+1);
      const description=tr.initials+" "+tr.name+" 第"+week+"週 "+(checked?"已收回":"未收回")+(alert?"，含 C／D 考評":"")+"，預覽紀錄表";
      return `<button type="button" data-receipt-trainee="${escapeHTML(tr.id)}" data-receipt-week="${week}" aria-label="${escapeHTML(description)}" title="${escapeHTML(description)}" class="relative flex flex-col items-center justify-center gap-1 text-[11px] cursor-pointer shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2" style="width:43px;color:${alert?red:checked?fill:"#7B7166"}">
        <span aria-hidden="true" class="absolute pointer-events-none" style="top:8px;left:${i===0?"50%":"0"};right:${i===info.weeks-1?"50%":"0"};height:6px;background:linear-gradient(to right,${left} 0 50%,${right} 50% 100%)"></span>
        <span aria-hidden="true" class="relative shrink-0" style="box-sizing:border-box;width:22px;height:22px;border-radius:50%;border:3px solid ${color};background:${checked?color:"#FDFCF9"}"></span>
        <span class="whitespace-nowrap">第${week}週</span>
      </button>`;
    }).join("");
    return `<div class="flex items-center gap-3 border-b border-[#EFECE5] py-3 px-4" style="min-width:max-content">
      <div class="shrink-0" style="width:172px"><div class="font-semibold text-xs text-[#2D2620]">${escapeHTML(tr.initials+" "+tr.name)}</div><div class="text-[11px] text-[#7B7166]">${escapeHTML(title)}</div><div class="mt-1 text-xs font-mono text-[#46664E]">已收回 ${info.checked.size} / ${info.weeks} 週</div>${!info.planned?'<div class="text-[10px] text-[#7B7166]">未設定期程，依現有週次</div>':""}${info.truncated?'<div class="text-[10px] text-[#7B7166]">僅顯示前520週</div>':""}</div>
      <div class="flex items-center">${cells}</div></div>`;
  }).join("");
  list.scrollLeft=scroll;
}
function prioritizeAssignedTrainees(trainees,user,instructors){
  if(user?.role!=="指導教官")return trainees;
  let instructorId=user.instructorId;
  if(!instructorId){
    const matches=instructors.filter(i=>i.initials===user.initials&&i.status!=="調職");
    if(matches.length===1)instructorId=matches[0].id;
  }
  if(!instructorId)return trainees;
  const assigned=[],others=[];
  for(const trainee of trainees){
    ((trainee.assignments||[]).some(a=>a.instructorId===instructorId)?assigned:others).push(trainee);
  }
  return [...assigned,...others];
}
function renderTraineesGrid() {
      const activeTrainees = appState.trainees.filter(t => canViewTrainee(t) && !isHistoryTraineeStatus(t.status)).sort(compareInstructorCohorts);
      const cohortSel = document.getElementById('filter-trainee-cohort');
      const prevCohort = cohortSel.value || 'ALL';
      const cohorts = [...new Set(activeTrainees.map(t => t.cohort).filter(Boolean))];
      cohortSel.innerHTML = `<option value="ALL">全部期別</option>` + cohorts.map(c => `<option value="${escapeHTML(c)}">${escapeHTML(c)}</option>`).join('');
      cohortSel.value = cohorts.includes(prevCohort) ? prevCohort : 'ALL';

      const filtered = prioritizeAssignedTrainees(activeTrainees.filter(t => cohortSel.value === 'ALL' || t.cohort === cohortSel.value),currentUser,appState.instructors);
      document.getElementById('trainees-count-badge').textContent = `${filtered.length} 位`;
      document.getElementById('count-nav-trainees').textContent = String(activeTrainees.length);

      const grid = document.getElementById('trainees-grid');
    updateTraineeRosterCollapse();
    renderReceiptProgress(filtered);
      if (!filtered.length) {
        grid.innerHTML = `<div class="col-span-full text-center py-10 text-xs text-[#7B7166]">目前無符合篩選條件的受訓學員</div>`;
        return;
      }

      grid.innerHTML = filtered.map(tr => renderTraineeCard(tr)).join('');
    }

    function renderRosterCardNote(value) {
      const note = value?.trim();
      return note ? `<p data-roster-card-note class="break-words text-xs text-[#5C534A] line-clamp-2">${escapeHTML(note)}</p>` : '';
    }

    function renderEventNote(value) {
      const note = value?.trim();
      return note ? `<p data-event-note class="whitespace-pre-wrap break-words text-[11px] text-[#5C534A]">備註：${escapeHTML(note)}</p>` : '';
    }

    function renderTraineeCard(tr, archived = false) {

      const statusColors = !archived ? 'bg-[#EEF3EF] text-[#2E5238]' :
        tr.status === '退訓' ? 'bg-[#FCF4F2] text-[#8C372C]' : 'bg-[#EFECE6] text-[#5C534A]';
      const assignBadges = (tr.assignments || []).map(a => {
        const inst = appState.instructors.find(i => i.id === a.instructorId);
        if (!inst) return '';
        const badgeCls = a.role === '主訓'
          ? 'bg-[#EEF3EF] text-[#2E5238] border-[#C5D6C9]'
          : 'bg-[#FAF3E8] text-[#7A5438] border-[#E6D2B5]';
        return `<span class="px-2 py-0.5 rounded-md border text-[11px] font-medium ${badgeCls}">${escapeHTML(a.role)}：${canViewAllRosters() ? `<button type="button" data-jump-instructor="${escapeHTML(inst.id)}" class="hover:underline focus-visible:underline">${escapeHTML(inst.initials)} ${escapeHTML(inst.name)}</button>` : `${escapeHTML(inst.initials)} ${escapeHTML(inst.name)}`}</span>`;
      }).join('');

      return `
        <div data-open-trainee="${escapeHTML(tr.id)}" class="relative cursor-pointer rounded-2xl border border-[#E5E0D6] bg-white hover:border-[#7A5438] shadow-2xs p-2 sm:p-4 flex flex-col justify-between gap-3.5 transition-all">
          <div class="space-y-2.5">
            <div class="flex items-start justify-between gap-2">
              <div class="flex w-full sm:w-auto flex-wrap sm:flex-nowrap items-center gap-2 sm:gap-3 min-w-0">
                <span class="w-10 h-10 rounded-xl ${archived ? 'bg-[#5C534A]' : 'bg-[#7A5438]'} text-[#FDFCF9] font-mono font-semibold text-sm flex items-center justify-center shrink-0">${escapeHTML(tr.initials)}</span>
                <div class="w-full sm:w-auto min-w-0">
                  <div class="flex flex-wrap items-center gap-1 sm:gap-2">
                    <h3 class="min-w-0 text-sm font-semibold text-[#2D2620]">
                      <button type="button" class="block max-w-full truncate text-left hover:underline focus-visible:underline">${escapeHTML(tr.name)}</button>
                    </h3>
                    ${isAdminLike() ? `
                      <select data-trainee-card-status aria-label="${escapeHTML(tr.name)}的訓練狀態" ${archived ? 'title="變更歷史學員狀態須驗證密碼"' : ''} class="max-w-full min-w-0 cursor-pointer rounded-full ${statusColors} px-2 py-1 text-xs font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#46664E]">
                        ${TRAINEE_STATUSES.map(status => `<option value="${status}" ${traineeStatusLabel(tr.status) === status ? 'selected' : ''}>${status}</option>`).join('')}
                      </select>
                    ` : `<span class="px-2 py-0.5 rounded-full text-[10px] font-semibold ${statusColors}" ${archived ? 'title="歷史資料預設鎖定"' : ''}>${archived ? '<span aria-hidden="true">🔒 </span>' : ''}${escapeHTML(traineeStatusLabel(tr.status))}</span>`}
                  </div>
                  <p class="text-[11px] text-[#7B7166] mt-0.5">${escapeHTML(formatTraineeCohortAndExamYear(tr))}</p>
                </div>
              </div>
              ${isAdminLike() ? `<button type="button" data-delete-trainee="${escapeHTML(tr.id)}" title="移除學員名冊（保留帳號）" class="absolute right-2 top-2 sm:static p-1.5 rounded-lg text-[#9A948B] hover:text-[#8C372C] hover:bg-[#FCF4F2] text-xs">✕</button>` : ''}
            </div>

            <div class="flex flex-wrap gap-1.5 min-h-[1.5rem]">
              ${assignBadges || '<span class="text-[11px] text-[#9A948B]">尚未指派指導教官</span>'}
            </div>

            ${renderRosterCardNote(tr.note)}
          </div>

          <div class="space-y-1 pt-3 border-t border-[#EFECE5] text-[11px] text-[#6B6156]">
            ${renderTraineeTrainingTotals(tr)}
            ${renderTraineeProgress(tr)}
          </div>
        </div>`;
    }

    function renderHistoryGrid() {
      const historyTrainees = appState.trainees.filter(t => canViewTrainee(t) && isHistoryTraineeStatus(t.status));
      document.getElementById('history-count-badge').textContent = `${historyTrainees.length} 位`;
      document.getElementById('count-nav-history').textContent = String(historyTrainees.length);

      const grid = document.getElementById('history-grid');
      if (!historyTrainees.length) {
        grid.innerHTML = `<div class="col-span-full text-center py-10 text-xs text-[#7B7166]">目前無已結訓／退訓歸檔學員資料</div>`;
        return;
      }

      grid.innerHTML = historyTrainees.map(tr => renderTraineeCard(tr, true)).join('');
    }

    function renderInstructorCardStatus(inst) {
      const status = inst.status === '調職' ? '調職' : '在職';
      const colors = status === '調職' ? 'bg-[#DCE9DF] text-[#2E5238]' : 'bg-[#EEF3EF] text-[#2E5238]';
      if (!isAdminLike()) {
        return `<span class="shrink-0 px-2 py-0.5 rounded-full text-[10px] font-semibold ${colors}">${status}</span>`;
      }
      return `<select data-instructor-card-status aria-label="${escapeHTML(inst.name)}的在職狀態" class="max-w-full min-w-0 cursor-pointer rounded-full px-2 py-1 text-xs font-semibold ${colors} focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#46664E]">
        <option value="在職" ${status === '在職' ? 'selected' : ''}>在職</option>
        <option value="調職" ${status === '調職' ? 'selected' : ''}>調職</option>
      </select>`;
    }

    function normalizeInstructorSearch(value) {
      return String(value ?? '').normalize('NFKC').replace(/\s+/g, '').toUpperCase();
    }

    function instructorCohortOrder(value) {
      return normalizeInstructorSearch(value).replace(/^第/, '').replace(/(?:年?特考|期)$/, '');
    }

    function compareInstructorCohorts(left, right) {
      const a = instructorCohortOrder(left.cohort);
      const b = instructorCohortOrder(right.cohort);
      const cohortOrder = Number(!a) - Number(!b)
        || Number(!/^\d/.test(a)) - Number(!/^\d/.test(b))
        || naturalTextCollator.compare(a, b);
      return cohortOrder || naturalTextCollator.compare(left.initials, right.initials);
    }

    function renderInstructorRoster(archived) {
      const navKey = archived ? 'instructor-history' : 'instructors';
      const options = canViewAllRosters() ? appState.instructors.filter(person =>
        (person.status === '調職') === archived) : [];
      const query = normalizeInstructorSearch(document.getElementById(`search-${navKey}`).value);
      const cohortQuery = instructorCohortOrder(query);
      const filtered = options.filter(person => !query
        || normalizeInstructorSearch(person.initials).includes(query)
        || normalizeInstructorSearch(formatInstructorCohort(person.cohort)).includes(query)
        || (cohortQuery && instructorCohortOrder(person.cohort).includes(cohortQuery)))
        .sort(compareInstructorCohorts);

      document.getElementById(`${navKey}-count-badge`).textContent = `${filtered.length} 位`;
      document.getElementById(`count-nav-${navKey}`).textContent = String(options.length);

      const grid = document.getElementById(`${navKey}-grid`);
      const empty = query ? '沒有符合搜尋條件的教官' :
        archived ? '目前無調職歸檔教官資料' : '目前無在職指導教官資料';
      grid.innerHTML = filtered.length ? filtered.map(person => renderInstructorCard(person, archived)).join('') :
        `<div class="col-span-full text-center py-10 text-xs text-[#7B7166]">${empty}</div>`;
    }

    function formatInstructorCohort(cohort) {
      const value = (cohort || '').trim();
      return value && !/(期|特考)$/.test(value) ? `${value}期` : value;
    }

    function renderInstructorCard(inst, archived = false) {
      const assignedTrainees = appState.trainees.filter(tr =>
        (archived || !isHistoryTraineeStatus(tr.status)) &&
        (tr.assignments || []).some(a => a.instructorId === inst.id)
      );
      const badges = assignedTrainees.map(tr => {
        const role = (tr.assignments || []).find(a => a.instructorId === inst.id)?.role || '指導';
        const badgeCls = role === '協訓'
          ? 'bg-[#FAF3E8] text-[#7A5438] border-[#E6D2B5]'
          : 'bg-[#EEF3EF] text-[#2E5238] border-[#C5D6C9]';
        return `<span class="px-2 py-0.5 rounded-md border text-[11px] font-medium ${badgeCls}">${escapeHTML(role)}：${canViewTrainee(tr) ? `<button type="button" data-jump-trainee="${escapeHTML(tr.id)}" class="hover:underline focus-visible:underline">${escapeHTML(tr.initials)} ${escapeHTML(tr.name)}</button>` : `${escapeHTML(tr.initials)} ${escapeHTML(tr.name)}`}</span>`;
      }).join('');

      return `
        <div data-open-instructor="${escapeHTML(inst.id)}" class="relative cursor-pointer rounded-2xl border border-[#E5E0D6] bg-white hover:border-[#46664E] shadow-2xs p-2 sm:p-3 flex flex-col justify-between gap-2.5 transition-all">
          <div class="space-y-2">
            <div class="flex items-start justify-between gap-2">
              <div class="flex w-full sm:w-auto flex-wrap sm:flex-nowrap items-center gap-2 sm:gap-3 min-w-0">
                <span class="w-9 h-9 shrink-0 rounded-xl ${archived ? 'bg-[#38533F]' : 'bg-[#46664E]'} text-[#FDFCF9] font-mono font-semibold text-sm flex items-center justify-center">${escapeHTML(inst.initials)}</span>
                <div class="w-full sm:w-auto min-w-0">
                  <div class="flex flex-wrap items-center gap-1 sm:gap-2">
                    <h3 class="min-w-0 text-sm font-semibold text-[#2D2620]">
                      <button type="button" class="block max-w-full truncate text-left hover:underline focus-visible:underline">${escapeHTML(inst.name)}</button>
                    </h3>
                    ${renderInstructorCardStatus(inst)}
                  </div>
                  <p class="text-[11px] text-[#7B7166] mt-0.5">${escapeHTML(formatInstructorCohort(inst.cohort) || '指導教官')}${inst.qualificationDate ? `・取得教官資格 ${escapeHTML(inst.qualificationDate)}` : ''}</p>
                </div>
              </div>
              ${isAdminLike() ? `<button type="button" data-delete-instructor="${inst.id}" title="移除教官名冊（保留帳號）" class="absolute right-2 top-2 sm:static p-1.5 rounded-lg text-[#9A948B] hover:text-[#8C372C] hover:bg-[#FCF4F2] text-xs">✕</button>` : ''}
            </div>
            <div class="flex flex-wrap gap-1.5 min-h-[1.5rem]">
              ${badges || '<span class="text-[11px] text-[#9A948B]">目前未分配指導學員</span>'}
            </div>
            ${renderRosterCardNote(inst.note)}
          </div>
          <div class="pt-2 border-t border-[#EFECE5] text-[11px] text-[#6B6156]">
            ${archived ? '指派學員' : '指導中'} <span class="font-mono font-semibold text-[#2D2620]">${assignedTrainees.length}</span> 位
          </div>
        </div>`;
    }

    function getRoleBadgeClass(role) {
      switch (role) {
        case '管理者':
          return 'bg-[#3A2C22] text-[#FDFCF9] border-[#291F18]';
        case '台長':
          return 'bg-[#F3EBF5] text-[#5B3266] border-[#D8C1DF]';
        case '主任管制員':
          return 'bg-[#EBF0FA] text-[#28467A] border-[#C2D1EC]';
        case '督導':
          return 'bg-[#FDF4E7] text-[#8A5314] border-[#E8CFA6]';
        case '指導教官':
          return 'bg-[#EEF3EF] text-[#2E5238] border-[#C5D6C9]';
        case '學員':
        default:
          return 'bg-[#FAF3E8] text-[#7A5438] border-[#E6D2B5]';
      }
    }

    const naturalTextCollator = new Intl.Collator('zh-Hant-TW', { numeric: true, sensitivity: 'base' });
    const userPinRank = user => user.initials === 'admin' ? 0 : user.role === '管理者' ? 1 : 2;
    const userLoginTime = user => user.lastLoginAttemptAt || user.lastLoginAt || '';

    function compareUsers(left, right) {
      const pinOrder = userPinRank(left) - userPinRank(right);
      const { key, direction } = uiState.userSort;
      if (pinOrder || !key) return pinOrder;

      if (key === 'login') {
        const leftTime = Date.parse(userLoginTime(left).replace(' ', 'T'));
        const rightTime = Date.parse(userLoginTime(right).replace(' ', 'T'));
        const missingOrder = Number.isNaN(leftTime) - Number.isNaN(rightTime);
        if (missingOrder) return missingOrder;
        if (!Number.isNaN(leftTime) && leftTime !== rightTime) {
          return direction * (leftTime - rightTime);
        }
      } else {
        const order = naturalTextCollator.compare(left[key] || '', right[key] || '');
        if (order) return direction * order;
      }
      return naturalTextCollator.compare(left.initials, right.initials);
    }

    function renderUsersTable() {
      if (!isAdministrator()) {
        document.getElementById('users-table-body').replaceChildren();
        document.getElementById('users-locked-banner').classList.add('hidden');
        document.getElementById('users-locked-summary').textContent = '';
        document.getElementById('users-count-badge').textContent = '';
        document.getElementById('count-nav-users').textContent = '';
        return;
      }
      const roleFilter = document.getElementById('filter-user-role').value || 'ALL';
      const keyword = (document.getElementById('search-users').value || '').trim().toLowerCase();

      const lockedUsers = appState.users.filter(u => u.locked);
      const lockedBanner = document.getElementById('users-locked-banner');
      if (lockedUsers.length > 0) {
        lockedBanner.classList.remove('hidden');
        document.getElementById('users-locked-summary').textContent =
          `目前有 ${lockedUsers.length} 組帳號因密碼連續錯誤遭鎖定（${lockedUsers.map(u => `${u.initials} ${u.name}`).join('、')}）`;
      } else {
        lockedBanner.classList.add('hidden');
      }

      const filtered = appState.users.filter(u => {
        if (roleFilter !== 'ALL' && u.role !== roleFilter) return false;
        if (!keyword) return true;
        return u.initials.toLowerCase().includes(keyword) ||
               (u.name || '').toLowerCase().includes(keyword) ||
               u.role.toLowerCase().includes(keyword);
      }).sort(compareUsers);

      const { key, direction } = uiState.userSort;
      document.querySelectorAll('#users-table-head [data-user-sort]').forEach(button => {
        const active = button.dataset.userSort === key;
        const header = button.closest('th');
        if (active) header.setAttribute('aria-sort', direction === 1 ? 'ascending' : 'descending');
        else header.removeAttribute('aria-sort');
        button.querySelector('[aria-hidden]').textContent = active ? (direction === 1 ? '↑' : '↓') : '↕';
      });

      document.getElementById('users-count-badge').textContent = `${filtered.length} 組`;
      document.getElementById('count-nav-users').textContent = String(appState.users.length);

      const tbody = document.getElementById('users-table-body');
      tbody.innerHTML = filtered.map(u => `
        <tr class="hover:bg-[#FAF8F3]">
          <td class="py-3 px-4 font-mono font-semibold text-[#2D2620]">
            <span>${escapeHTML(u.initials)}</span>
            ${u.locked ? '<span class="ml-1.5 px-1.5 py-0.5 rounded bg-[#FCF4F2] border border-[#E0B2AA] text-[#8C372C] text-[10px]">已鎖定</span>' : ''}
          </td>
          <td class="py-3 px-4 font-medium text-[#2D2620]">${escapeHTML(u.name || '—')}</td>
          <td class="py-3 px-4">
            <span class="inline-block px-2.5 py-0.5 rounded-full border text-[11px] font-semibold ${getRoleBadgeClass(u.role)}">${escapeHTML(u.role)}</span>
          </td>
          <td class="py-3 px-4 font-mono text-[11px] text-[#6B6156]">${escapeHTML(userLoginTime(u) || '尚未登入')}${u.lastLoginResult ? ` <span role="img" aria-label="登入${u.lastLoginResult === 'success' ? '成功' : '失敗'}" title="登入${u.lastLoginResult === 'success' ? '成功' : '失敗'}" class="${u.lastLoginResult === 'success' ? 'text-[#2E5238]' : 'text-[#8C372C]'}">${u.lastLoginResult === 'success' ? '✓' : '✕'}</span>` : ''}</td>
          <td class="py-3 px-4 text-right space-x-1.5">
            <button type="button" data-edit-user="${u.id}" class="px-2.5 py-1 rounded-lg border border-[#D8D1C5] text-[11px]">編輯</button>
            ${u.initials !== 'admin' && u.id !== currentUser.id ? `<button type="button" data-delete-user="${u.id}" class="px-2.5 py-1 rounded-lg border border-[#E0B2AA] text-[#8C372C] text-[11px]">刪除</button>` : ''}
          </td>
        </tr>`).join('');
    }

    function detailTrainingKey(type, round) {
      return `${type}|${round}`;
    }

    function traineeDetailTrainings(trainee) {
      const currentType = traineeStatusLabel(trainee.status);
      const currentKey = TRAINING_TYPES.includes(currentType) ? detailTrainingKey(currentType, trainingCycle(trainee, currentType).round) : '';
      const groups = [...TRAINING_TYPES, UNCLASSIFIED_TRAINING].flatMap(type => {
        const rounds = new Set(trainingRoundsShown(trainee, type));
        const savedCycle = trainee.trainingCycles?.types?.[type];
        if (savedCycle) rounds.add(trainingRound(savedCycle.round));
        return [...rounds].map(round => {
          const entries = trainingTotals(trainee, type, round);
          const starts = entries.map(({ record }) => record.dateStart).filter(Boolean).sort();
          const ends = entries.map(({ record }) => record.dateEnd || record.dateStart).filter(Boolean).sort();
          return {
            key: detailTrainingKey(type, round), type, round, entries,
            hours: entries.at(-1)?.hours || 0, start: starts[0] || '', end: ends.at(-1) || ''
          };
        });
      });
      const current = groups.find(group => group.key === currentKey);
      const history = groups.filter(group => group.key !== currentKey)
        .sort((left, right) => right.end.localeCompare(left.end) || right.round - left.round);
      return { current, history };
    }

    function traineeDetailTrainingButton(group, showDates) {
      const title = trainingRoundLabel(group.type, group.round);
      const period = showDates && group.start && group.end
        ? `<span class="mt-1 block break-words font-mono text-[10px] text-[#6B6156]">${escapeHTML(group.start)} ～ ${escapeHTML(group.end)}</span>`
        : '';
      return `<button type="button" data-detail-training="${group.key}" aria-pressed="false" aria-controls="td-records-list"
        class="w-full rounded-lg border border-[#E5E0D6] bg-white px-2.5 py-2 text-left hover:border-[#AE9984] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#7A5438] aria-pressed:border-[#AD8667] aria-pressed:bg-[#FAF3E8]">
        <span class="block break-words text-xs font-semibold text-[#2D2620]">${title}</span>
        <span class="mt-1 block text-[11px] text-[#5C534A]"><strong class="font-mono">${group.hours}</strong> 小時・<strong class="font-mono">${group.entries.length}</strong> 份</span>
        ${period}
      </button>`;
    }

    function openTraineeDetailModal(traineeId) {
      const tr = appState.trainees.find(t => t.id === traineeId);
      if (!canViewTrainee(tr)) return;
      if (uiState.selectedTraineeId !== traineeId) {
        uiState.historyUnlocked = false;
        uiState.detailTrainingKey = '';
      }
      uiState.selectedTraineeId = traineeId;

      const isHistory = isHistoryTraineeStatus(tr.status);
      const statusColors = !isHistory ? 'bg-[#EEF3EF] text-[#2E5238]' :
        tr.status === '退訓' ? 'bg-[#FCF4F2] text-[#8C372C]' : 'bg-[#EFECE6] text-[#5C534A]';
      document.getElementById('td-avatar').textContent = tr.initials;
      document.getElementById('td-title').textContent = tr.name;
      const status = document.getElementById('td-status');
      status.className = `rounded-full px-2 py-0.5 text-[11px] font-semibold ${statusColors}`;
      status.textContent = traineeStatusLabel(tr.status);

      document.getElementById('td-subtitle').textContent = formatTraineeCohortAndExamYear(tr);
      const periodLabel = document.getElementById('td-training-period');
      const hasPeriod = Boolean(tr.trainingStart && tr.trainingEnd);
      periodLabel.hidden = !hasPeriod;
      periodLabel.textContent = hasPeriod ? `訓練期程 ${tr.trainingStart} ～ ${tr.trainingEnd}` : '';

      const locked = isTraineeLocked(tr);
      document.getElementById('td-unlock-banner').classList.toggle('hidden', !locked || !isAdminLike());
      document.getElementById('btn-edit-trainee-profile').classList.toggle('hidden', !isAdminLike() || locked);
      document.getElementById('btn-new-counseling').classList.toggle('hidden', !canWriteCounselingRecord(tr));

      const assignments = (tr.assignments || []).map(a => {
        const inst = appState.instructors.find(i => i.id === a.instructorId);
        return inst ? `${a.role}：${inst.initials} ${inst.name}` : '';
      }).filter(Boolean);

      const examEntries = Object.entries(tr.exams || {});
      const canManageExams = isAdminLike() && !locked;
      const examsHtml = examEntries.length
        ? examEntries.map(([k, ex]) => `
            <div class="py-1">
              <div class="flex items-start justify-between gap-3 text-xs">
                <div class="flex items-start gap-1.5 min-w-0">
                  ${canManageExams
                    ? `<button type="button" data-toggle-exam-complete="${tr.id}|${k}" title="點擊切換完成／已排定狀態" class="w-4 h-4 rounded border flex items-center justify-center text-[10px] shrink-0 ${ex.completed ? 'bg-[#46664E] border-[#46664E] text-white' : 'bg-white border-[#C8BFB0] text-[#7A5438]'}">${ex.completed ? '✓' : '★'}</button>`
                    : `<span class="shrink-0">${ex.completed ? '✓' : '★'}</span>`}
                  <span class="min-w-0 break-words ${canManageExams ? 'cursor-pointer hover:text-[#7A5438] hover:underline' : ''}" ${canManageExams ? `data-cal-edit-exam="${tr.id}|${k}"` : ''}>${escapeHTML(ex.label)}</span>
                </div>
                <span class="font-mono text-[#6B6156] shrink-0">${escapeHTML(ex.date)}</span>
              </div>
              ${renderEventNote(ex.note)}
            </div>`).join('')
        : '<div class="text-[11px] text-[#9A948B]">尚無檢定排程</div>';

      const trainings = traineeDetailTrainings(tr);
      document.getElementById('td-info-cards').innerHTML = `
        <section data-detail-column="current" class="min-w-0 rounded-xl border border-[#E5E0D6] bg-[#FAF8F3] p-3.5">
          <h4 class="mb-2 text-xs font-semibold text-[#2D2620]">目前訓練</h4>
          ${trainings.current ? traineeDetailTrainingButton(trainings.current, false)
            : '<p class="text-xs text-[#6B6156]">目前無進行中的訓練</p>'}
          <div class="mt-3 space-y-1 border-t border-[#E5E0D6] pt-2.5">
            <div class="text-xs font-semibold text-[#6B6156]">指導教官</div>
            ${assignments.length ? `<ul class="space-y-1 text-xs text-[#2D2620]">${assignments.map(label => `<li class="break-words">${escapeHTML(label)}</li>`).join('')}</ul>` : '<div class="text-xs text-[#6B6156]">尚未指派</div>'}
          </div>
        </section>
        <section data-detail-column="schedule" class="min-w-0 rounded-xl border border-[#E5E0D6] bg-white p-3.5">
          <div class="mb-1.5 flex flex-wrap items-center justify-between gap-2">
            <h4 class="text-xs font-semibold text-[#2D2620]">目前訓練行程</h4>
            ${canManageExams ? '<button type="button" id="btn-td-add-exam" class="text-xs font-semibold text-[#7A5438] hover:underline">+ 安排行程</button>' : ''}
          </div>
          <div class="space-y-0.5">${examsHtml}</div>
        </section>
        <section data-detail-column="history" class="min-w-0 rounded-xl border border-[#E5E0D6] bg-[#FAF8F3] p-3.5">
          <h4 class="mb-2 text-xs font-semibold text-[#2D2620]">歷史訓練</h4>
          <div class="space-y-2">
            ${trainings.history.length ? trainings.history.map(group => traineeDetailTrainingButton(group, true)).join('')
              : '<p class="text-xs text-[#6B6156]">尚無歷史訓練</p>'}
          </div>
        </section>`;

      renderTraineeRecordsList(tr, locked, trainings);
      openModal('modal-trainee-detail');
    }

    function setCompactNavigation(open, restoreFocus = false) {
      const toggle = document.getElementById('btn-toggle-sidebar');
      document.getElementById('app-shell').classList.toggle('nav-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? '收合功能選單' : '展開功能選單');
      if (restoreFocus) toggle.focus();
    }

    function renderTraineeRecordsList(tr, locked, trainings = traineeDetailTrainings(tr)) {
      const { current, history } = trainings;
      const selection = [current, ...history].find(group => group?.key === uiState.detailTrainingKey)
        || current || history[0];
      if (uiState.detailTrainingKey && selection?.key !== uiState.detailTrainingKey) uiState.detailTrainingKey = '';
      document.getElementById('td-records-training').textContent = selection
        ? trainingRoundLabel(selection.type, selection.round) : '';
      document.querySelectorAll('#td-info-cards [data-detail-training]').forEach(button => {
        button.setAttribute('aria-pressed', String(button.dataset.detailTraining === selection?.key));
      });
      const restartButton = document.getElementById('btn-restart-training-round');
      restartButton.hidden = !selection || !TRAINING_TYPES.includes(selection.type) || !isAdministrator() || locked;
      restartButton.dataset.trainingKey = selection?.key || '';
      const listEl = document.getElementById('td-records-list');
      if (!selection?.entries.length) {
        const message = selection ? '這次訓練尚無輔導紀錄表。' : '尚無實務訓練輔導紀錄表。';
        listEl.innerHTML = `<div class="rounded-xl border border-dashed border-[#D8D1C5] p-8 text-center text-xs text-[#7B7166]">${message}</div>`;
        return;
      }

      listEl.innerHTML = [...selection.entries].reverse().sort((left, right) => compareRecordDates(left.record, right.record))
        .map(({ record: rec, hours }) => {
        const canEditRec = canWriteCounselingRecord(tr, rec);
        return `
          <div class="rounded-xl border border-[#E5E0D6] bg-white p-3.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-2.5">
            <div class="min-w-0 basis-56 grow space-y-1.5">
              <div class="flex flex-wrap items-center gap-2">
                <span class="px-2.5 py-0.5 rounded-lg bg-[#7A5438] text-[#FDFCF9] font-mono text-xs font-semibold">第 ${rec.week} 週</span>
                <span class="text-xs font-medium text-[#5C534A]">${trainingRoundLabel(trainingTypeForRecord(rec), trainingRound(rec.trainingRound))}</span>
                <span class="text-xs font-mono text-[#5C534A]">${escapeHTML(rec.dateStart)} ~ ${escapeHTML(rec.dateEnd)}</span>
              </div>
              <div class="flex flex-wrap items-center gap-2">
                <span class="text-[11px] text-[#5C534A]">累計 <strong class="font-mono text-[#2D2620]">${hours}h</strong>・教官：<strong class="font-mono">${escapeHTML(rec.instructorInitials)}</strong></span>
                ${(rec.pdoComment || rec.headComment || rec.adminComment) ? '<span class="px-2 py-0.5 rounded-md bg-[#FCF4F2] border border-[#E0B2AA] text-[#8C372C] text-[10px] font-semibold">主管已批示</span>' : ''}
              </div>
            </div>
            <div class="ml-auto flex items-center gap-1.5 shrink-0">
              <button type="button" data-view-record="${tr.id}|${rec.id}" class="px-3 py-1.5 rounded-xl bg-[#EEF3EF] hover:bg-[#46664E] text-[#2E5238] hover:text-[#FDFCF9] border border-[#C5D6C9] text-xs font-semibold transition-colors">
                檢視
              </button>
              ${canEditRec ? `<button type="button" data-edit-record="${tr.id}|${rec.id}" class="px-2.5 py-1.5 rounded-xl border border-[#D8D1C5] bg-white hover:bg-[#F3EFE7] text-xs text-[#2D2620]">編輯</button>` : ''}
              ${isAdministrator() && !locked ? `<button type="button" data-delete-record="${tr.id}|${rec.id}" class="px-2.5 py-1.5 rounded-xl border border-[#E0B2AA] bg-[#FCF4F2] text-xs text-[#8C372C]">刪除</button>` : ''}
            </div>
          </div>`;
      }).join('');
    }

    function toRocDateLabel(isoStr) {
      if (!isoStr || !/^\d{4}-\d{2}-\d{2}$/.test(isoStr)) return isoStr || '';
      const [y, m, d] = isoStr.split('-');
      return `${Number(y) - 1911} 年 ${m} 月 ${d} 日`;
    }

    function counselingSummary(record) {
      const summary = record.summary || '';
      if (record.summaryIncludesRatings) return summary;
      const lines = summary.split('\n');
      const missing = COMPETENCY_SCHEMA.flatMap(comp => comp.behaviors).flatMap(behavior => {
        const rating = record.ratings?.[behavior.id];
        if (!['C', 'D'].includes(rating?.grade) || !rating.comment?.trim()) return [];
        const prefix = `${behavior.zh}（${rating.grade}）：`;
        return lines.some(line => line.startsWith(prefix)) ? [] : [prefix + rating.comment.trim()];
      });
      return [summary, ...missing].filter(Boolean).join('\n');
    }

    function buildCounselingWordHTML(tr, rec) {
      const form712 = counselingFormVersion(tr, rec) === '7-12';
      const behaviorWidth = form712 ? 36 : 43;
      const definitionWidth = form712 ? 25 : 24;
      const gradeWidth = form712 ? 4.5 : 3;
      const cellFont = form712 ? 10 : 11;
      const cellLineHeight = form712 ? 1.2 : 1.35;
      const facilityName = escapeHTML(appState.settings?.appSubtitle || '臺北機場管制臺');
      const examYear = escapeHTML(rec.examYear || tr.examYear || '114');
      const rocStart = toRocDateLabel(rec.dateStart);
      const rocEnd = toRocDateLabel(rec.dateEnd);
      const trafficHigh = rec.traffic === '高' ? '■高' : '□高';
      const trafficMed = rec.traffic === '中' ? '■中' : '□中';
      const trafficLow = rec.traffic === '低' ? '■低' : '□低';
      const ratings = rec.ratings || {};

      let competencyRows = '';
      COMPETENCY_SCHEMA.forEach(comp => {
        const rowSpan = comp.behaviors.length;
        comp.behaviors.forEach((beh, idx) => {
          const r = ratings[beh.id] || { grade: '', comment: '' };
          const g = r.grade || '';
          competencyRows += `<tr>`;
          if (idx === 0) {
            competencyRows += `
              <td rowspan="${rowSpan}" style="width:21%;border:1pt solid #000;padding:${form712 ? 2 : 5}pt 6pt;vertical-align:top;font-size:${cellFont}pt;line-height:${cellLineHeight};">
                <div style="white-space:nowrap;font-weight:bold;">${escapeHTML(comp.titleZh)}</div>
                <div>${escapeHTML(comp.titleEn)}</div>
              </td>
              <td rowspan="${rowSpan}" style="width:${definitionWidth}%;border:1pt solid #000;padding:${form712 ? 2 : 5}pt 6pt;vertical-align:top;font-size:${cellFont}pt;line-height:${cellLineHeight};">
                <div>${escapeHTML(comp.defZh)}</div>
                <div style="margin-top:2pt;">${escapeHTML(comp.defEn)}</div>
              </td>`;
          }
          competencyRows += `
            <td style="width:${behaviorWidth}%;border:1pt solid #000;padding:${form712 ? 2 : 4}pt 6pt;vertical-align:top;font-size:${cellFont}pt;line-height:${cellLineHeight};">
              <div>${escapeHTML(beh.zh)}</div>
              <div>${escapeHTML(beh.en)}</div>
            </td>
            <td style="width:${gradeWidth}%;border:1pt solid #000;text-align:center;vertical-align:middle;font-size:11pt;">${g === 'A' ? 'V' : ''}</td>
            <td style="width:${gradeWidth}%;border:1pt solid #000;text-align:center;vertical-align:middle;font-size:11pt;">${g === 'B' ? 'V' : ''}</td>
            <td style="width:${gradeWidth}%;border:1pt solid #000;text-align:center;vertical-align:middle;font-size:11pt;">${g === 'C' ? 'V' : ''}</td>
            <td style="width:${gradeWidth}%;border:1pt solid #000;text-align:center;vertical-align:middle;font-size:11pt;">${g === 'D' ? 'V' : ''}</td>
          </tr>`;
        });
      });

      const summaryHtml = escapeHTML(counselingSummary(rec)).replace(/\n/g, '<br/>');
      const courseHtml = escapeHTML(rec.courseContent || '').replace(/\n/g, '<br/>');
      const commentHtml = comment => comment
        ? `<div style="margin-top:4pt;color:#B42318;font-size:11pt;line-height:1.4;overflow-wrap:anywhere;">${escapeHTML(comment).replace(/\n/g, '<br/>')}</div>`
        : '';

      return `
        <div ${form712 ? 'data-report-format="7-12"' : ''} style="font-family:'DFKai-SB','標楷體','Times New Roman',serif;color:#000;width:100%;">
          ${form712 ? `
            <div style="font-size:13pt;line-height:1.4;margin-bottom:12pt;">
              <div>${OJT_FORM_TITLE}</div>
              <div>ATC On-the-Job Training Guidance and Evaluation Report</div>
            </div>` : `
            <div style="text-align:center;font-size:14pt;font-weight:bold;line-height:1.45;margin-bottom:8pt;">
              <div>${examYear} 年公務人員特種考試民航人員考試飛航管制科錄取人員</div>
              <div>實務訓練輔導紀錄表</div>
            </div>`}

          <table style="width:100%;border-collapse:collapse;margin-bottom:4pt;font-size:12pt;line-height:1.35;">
            <tr>
              <td colspan="3" style="padding:2pt 0;vertical-align:top;">單位 Facility: &nbsp;${facilityName}</td>
            </tr>
            <tr>
              <td style="width:30%;padding:2pt 4pt 2pt 0;vertical-align:top;">
                <div style="white-space:nowrap;">姓名 &nbsp;&nbsp;${escapeHTML(tr.name)}</div>
                <div>Name:</div>
              </td>
              <td style="width:42%;padding:2pt 4pt;vertical-align:top;white-space:nowrap;">
                <div>日期: &nbsp;${escapeHTML(rocStart)}~${escapeHTML(rocEnd)}</div>
                <div>Date:</div>
              </td>
              <td style="width:28%;padding:2pt 0 2pt 4pt;vertical-align:top;white-space:nowrap;">
                <div>累計時數 &nbsp;&nbsp;&nbsp;${escapeHTML(String(cumulativeForRecord(tr, rec)))}</div>
                <div>Total Time On :</div>
              </td>
            </tr>
            <tr>
              <td style="padding:2pt 4pt 2pt 0;vertical-align:top;">
                <div>席位 &nbsp;${escapeHTML(rec.position)}</div>
                <div>Position of</div>
              </td>
              <td style="padding:2pt 4pt;vertical-align:top;">
                <div>週數 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;${escapeHTML(String(rec.week))}</div>
                <div>Week No. :</div>
              </td>
              <td style="padding:2pt 0 2pt 4pt;vertical-align:top;white-space:nowrap;">
                <div>航 行 量 ：${trafficHigh} &nbsp;${trafficMed} &nbsp;${trafficLow}</div>
                <div>Traffic Volume</div>
              </td>
            </tr>
          </table>

          <table style="width:100%;border-collapse:collapse;border:1pt solid #000;">
            <tr>
              <td colspan="7" style="border:1pt solid #000;padding:5pt 6pt;font-size:11pt;line-height:1.4;">
                <div>考評 C &amp; D 時需針對該項予以敘述 Performance Grading: (C &amp; D require written comment)</div>
                <div>A- 超越進度 Exceeds average performance</div>
                <div>B- 合乎進度 Performance adequate for time on position</div>
                <div>C- 進度落後 Performance not adequate for time on position</div>
                <div>D- 表現不佳 Unsatisfactory</div>
              </td>
            </tr>
            <tr style="font-size:12pt;font-weight:bold;text-align:center;">
              <th rowspan="2" style="width:21%;border:1pt solid #000;padding:4pt;">勝任能力</th>
              <th rowspan="2" style="width:${definitionWidth}%;border:1pt solid #000;padding:4pt;">定義</th>
              <th rowspan="2" style="width:${behaviorWidth}%;border:1pt solid #000;padding:4pt;">可觀察的行為</th>
              <th colspan="4" style="width:${gradeWidth * 4}%;border:1pt solid #000;padding:3pt;">考評</th>
            </tr>
            <tr style="font-size:12pt;font-weight:bold;text-align:center;">
              <th style="width:${gradeWidth}%;border:1pt solid #000;padding:2pt;">A</th>
              <th style="width:${gradeWidth}%;border:1pt solid #000;padding:2pt;">B</th>
              <th style="width:${gradeWidth}%;border:1pt solid #000;padding:2pt;">C</th>
              <th style="width:${gradeWidth}%;border:1pt solid #000;padding:2pt;">D</th>
            </tr>
            ${competencyRows}
            <tr>
              <td colspan="7" style="border:1pt solid #000;padding:6pt;vertical-align:top;font-size:11pt;line-height:1.45;">
                <div style="font-weight:bold;margin-bottom:4pt;">綜合考評 WRITTEN COMMENTS</div>
                <div style="min-height:70pt;">${summaryHtml}</div>
              </td>
            </tr>
            <tr>
              <td colspan="7" style="border:1pt solid #000;padding:6pt;vertical-align:top;font-size:11pt;line-height:1.45;">
                <div style="font-weight:bold;">授課內容簡介，受訓人員討論綱要</div>
                <div style="font-weight:bold;margin-bottom:4pt;">CLASSROOM INSTRUCTION, BRIEFING MATERIAL AND DISCUSSION OF STUDENT'S PERFORMANCE</div>
                <div style="min-height:60pt;">${courseHtml}</div>
              </td>
            </tr>
            <tr>
              <td colspan="7" style="border:1pt solid #000;padding:6pt;vertical-align:top;font-size:11pt;line-height:1.45;">
                <div style="font-weight:bold;margin-bottom:45pt;">受訓人員意見 STUDENT'S COMMENTS</div>
                <table style="width:100%;border-collapse:collapse;font-size:11pt;">
                  <tr>
                    <td style="width:50%;vertical-align:top;padding-bottom:28pt;">受訓人員簽名 Signature of Student</td>
                    <td style="width:50%;vertical-align:top;padding-bottom:28pt;">教官簽名 Signature of Instructor</td>
                  </tr>
                </table>
              </td>
            </tr>
            ${form712 ? '</table><table style="width:100%;border-collapse:collapse;border:1pt solid #000;">' : ''}
            <tr data-word-approval-row>
              <td colspan="${form712 ? 1 : 7}" style="border:1pt solid #000;padding:6pt;vertical-align:top;font-size:11pt;line-height:1.4;">
                <table data-word-approval style="width:100%;border-collapse:collapse;font-size:11pt;">
                  <tr>
                    <td style="width:62%;vertical-align:top;padding-bottom:22pt;">
                      <div>協訓官</div>
                      <div>PDO</div>
                      ${commentHtml(rec.pdoComment)}
                    </td>
                    <td style="width:38%;vertical-align:top;padding-bottom:22pt;">
                      <div>臺長</div>
                      <div>Tower/Approach Head</div>
                      ${commentHtml(rec.headComment)}
                    </td>
                  </tr>
                  <tr>
                    <td colspan="2" style="vertical-align:top;">
                      <div>一級單位主管</div>
                      <div>Facility Chief</div>
                      ${commentHtml(rec.adminComment) || '<div style="height:28pt;"></div>'}
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>

          <div data-word-instructions style="margin-top:8pt;font-size:11pt;line-height:1.5;">
            <div>填表說明：</div>
            ${form712 ? `
              <div>一、本表不適用於職前訓練。</div>
              <div>二、本表於飛航管制員實務在職訓練（OJT）期間，每週填寫 1 張。</div>
              <div>三、本表請受訓人員之教官詳實紀錄，並檢陳受訓人員直屬主管及單位主管核閱後，由航管作業單位彙整及保管。</div>` : `
              <div>1、本表於考試錄取人員實務訓練期間，每週填寫 1 張。</div>
              <div>2、本表請受訓人員之教官詳實記錄，並檢陳受訓人員直屬主管及單位主管核閱後，由單位主管/協訓官暫予收存，俟受訓人員訓練期滿，作為考評實務訓練成績之重要參考，併同受訓人員實務訓練術科考核成績表彙陳。</div>`}
          </div>
        </div>`;
    }

    const SUPERVISOR_COMMENT_FIELDS = {
      pdoComment: 'cv-pdo-comment',
      headComment: 'cv-head-comment',
      adminComment: 'cv-admin-comment'
    };

    function openReceiptWeek(traineeId,week,recordId=""){
  const tr=appState.trainees.find(t=>t.id===traineeId);
  if(!canViewTrainee(tr)||isHistoryTraineeStatus(tr.status))return;
  const info=getTraineeReceiptProgress(tr);
  if(!Number.isInteger(week)||week<1||week>info.weeks)return;
  const records=info.recordsByWeek.get(week)||[];
  const rec=records.find(r=>r.id===recordId)||records[0];
  if(rec)openCounselingViewModal(traineeId,rec.id,true);
  else{
    currentViewingRecordCtx={traineeId:"",recordId:""};
    const exp=document.getElementById("counseling-export-options");
    exp.open=false;exp.classList.add("hidden");
    const editor=document.getElementById("cv-supervisor-comments");
    editor.disabled=true;editor.classList.add("hidden");
    document.getElementById("cv-title").textContent=tr.initials+" "+tr.name+" — 第 "+week+" 週實務訓練輔導紀錄表";
    document.getElementById("cv-content").innerHTML='<p class="text-center text-sm text-[#7B7166]">本週尚無輔導紀錄表</p>';
    openModal("modal-counseling-view");
  }
  const bar=document.getElementById("cv-receipt-tools");
  bar.dataset.traineeId=traineeId;bar.dataset.week=String(week);bar.dataset.scope=info.key;
  const check=document.getElementById("cv-receipt-check");
  check.checked=info.checked.has(week);check.disabled=!isAdminLike()||saving;
  const select=document.getElementById("cv-receipt-record");
  select.innerHTML=records.map((r,i)=>`<option value="${escapeHTML(r.id)}">${escapeHTML(r.dateStart||r.date||"紀錄 "+(i+1))}</option>`).join("");
  select.value=rec?.id||"";
  select.classList.toggle("hidden",records.length<2);
  document.getElementById("cv-receipt-alert").classList.toggle("hidden",!info.alertWeeks.has(week));
  bar.classList.remove("hidden");
  document.getElementById("cv-scroll-body").scrollTop=0;
}
function openCounselingViewModal(traineeId, recordId, fromReceipt = false) {
  document.getElementById("cv-receipt-tools").classList.add("hidden");
      const tr = appState.trainees.find(t => t.id === traineeId);
      const rec = tr?.counselingRecords?.find(r => r.id === recordId);
      if (!canViewTrainee(tr) || !rec) return;

      currentViewingRecordCtx = { traineeId, recordId, fromReceipt };
      const exportOptions = document.getElementById('counseling-export-options');
      exportOptions.open = false;
      exportOptions.classList.toggle('hidden', fromReceipt || !canExportCounselingPdf(tr, rec));
      document.getElementById('btn-export-counseling-word').classList.toggle('hidden', !canExportCounselingWord(tr, rec));
      document.getElementById('cv-title').textContent = `${tr.initials} ${tr.name} — 第 ${rec.week} 週實務訓練輔導紀錄表`;
      document.getElementById('cv-content').innerHTML = buildCounselingWordHTML(tr, rec);

      const editor = document.getElementById('cv-supervisor-comments');
      const canEdit = fromReceipt && Boolean(isAdminLike());
      editor.disabled = !canEdit;
      editor.classList.toggle('hidden', !canEdit);
      Object.entries(SUPERVISOR_COMMENT_FIELDS).forEach(([key, id]) => {
        document.getElementById(id).value = canEdit ? (rec[key] || '') : '';
      });

      openModal('modal-counseling-view');
    }

    async function buildCounselingDocx(view) {
      const pageWidth = 11906;
      const sideMargin = 790;
      const pageTextWidth = pageWidth - 2 * sideMargin;
      const paragraph = (element, runs, options = {}) => {
        const align = getComputedStyle(element).textAlign;
        const direction = ['center', 'right', 'justify'].includes(align) ? (align === 'justify' ? 'both' : align) : 'left';
        const points = parseFloat(element.style.minHeight || element.style.marginBottom || element.style.paddingBottom || 0);
        const indent = options.hanging ? `<w:ind w:left="${options.hanging}" w:hanging="${options.hanging}"/>` : '';
        return `<w:p><w:pPr>${options.keepWithNext ? '<w:keepNext/>' : ''}<w:spacing w:before="${options.before || 0}" w:after="${options.after ?? Math.round(points * 20)}"${options.line ? ` w:line="${options.line}" w:lineRule="auto"` : ''}/>${indent}<w:jc w:val="${direction}"/></w:pPr>${runs}</w:p>`;
      };
      const run = (node, parent) => {
        const style = getComputedStyle(parent);
        const size = Math.round(parseFloat(style.fontSize) * 1.5) || 22;
        const bold = Number(style.fontWeight) >= 600 ? '<w:b/><w:bCs/>' : '';
        const color = style.color.match(/\d+/g)?.slice(0, 3).map(value => Number(value).toString(16).padStart(2, '0')).join('') || '000000';
        const content = node.nodeName === 'BR' ? '<w:br/>' : `<w:t xml:space="preserve">${escapeHTML(node.textContent)}</w:t>`;
        return `<w:r><w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:eastAsia="DFKai-SB"/>${bold}<w:color w:val="${color}"/><w:sz w:val="${size}"/><w:szCs w:val="${size}"/></w:rPr>${content}</w:r>`;
      };
      function blocks(element, paragraphOptions) {
        if (element.hasAttribute('data-word-instructions')) {
          const form712 = Boolean(element.closest('[data-report-format="7-12"]'));
          return [...element.children].map((item, index) => paragraph(item, run(item, item), {
            before: index === 0 ? 160 : 0, after: 40, line: 300,
            keepWithNext: index === 0, hanging: index ? (form712 ? 440 : 330) : 0
          })).join('');
        }
        let result = '';
        let runs = '';
        const flush = () => {
          if (runs) result += paragraph(element, runs, paragraphOptions);
          runs = '';
        };
        for (const node of element.childNodes) {
          if (node.nodeType === Node.TEXT_NODE) {
            if (node.textContent.trim() || runs && !node.textContent.includes('\n')) runs += run(node, element);
          } else if (node.nodeName === 'TABLE' || node.nodeName === 'DIV' || node.nodeName === 'P') {
            flush();
            if (node.nodeName === 'TABLE') {
              const next = node.nextElementSibling;
              const approval = next?.tagName === 'TABLE' && next.rows.length === 1
                && next.rows[0].hasAttribute('data-word-approval-row')
                ? next.rows[0].querySelector('[data-word-approval]') : null;
              result += table(node, approval);
            } else {
              result += blocks(node, paragraphOptions);
            }
          } else if (node.nodeName === 'BR') {
            runs += run(node, element);
          }
        }
        flush();
        if (!result) result = paragraph(element, '', paragraphOptions);
        return result;
      }
      function table(element, followingApproval = null) {
        const rows = [...element.rows].filter(row => !row.hasAttribute('data-word-approval-row'));
        if (!rows.length) return '';
        const approval = element.querySelector(':scope > tbody > tr[data-word-approval-row] [data-word-approval]')
          || followingApproval;
        const gridRow = rows.find(row => [...row.cells].every(cell => cell.style.width.endsWith('%')));
        const weights = [...(gridRow?.cells || [])].flatMap(cell =>
          Array(cell.colSpan).fill(parseFloat(cell.style.width) / cell.colSpan));
        const weightTotal = weights.reduce((sum, weight) => sum + weight, 0);
        let offset = 0;
        const boundaries = [0, ...weights.map(weight => {
          offset += approval ? weight * pageTextWidth / weightTotal : Math.round(weight * 102);
          return Math.round(offset);
        })];

        // Subdivide the existing grid at the approval split. Every row, including
        // both approval rows, then uses the same physical left and right edges.
        const split = Math.round(pageTextWidth * .62);
        const wordBoundaries = approval
          ? [...new Set([...boundaries, split])].sort((a, b) => a - b) : boundaries;
        const spans = new Map();
        const borderSides = ['top', 'left', 'bottom', 'right', 'insideH', 'insideV'];
        const borders = element.style.borderWidth
          ? '<w:tblBorders>' + borderSides.map(side => `<w:${side} w:val="single" w:sz="6" w:color="000000"/>`).join('') + '</w:tblBorders>' : '';

        function cellXml(from, to, body, merge = '', properties = '') {
          const width = to - from;
          const span = wordBoundaries.indexOf(to) - wordBoundaries.indexOf(from);
          return `<w:tc><w:tcPr>${width ? `<w:tcW w:w="${width}" w:type="dxa"/>` : ''}${span > 1 ? `<w:gridSpan w:val="${span}"/>` : ''}${merge}${properties}<w:vAlign w:val="top"/></w:tcPr>${body}</w:tc>`;
        }

        const bodyRows = rows.map(row => {
          const cells = [...row.cells];
          let column = 0;
          let result = '';
          while (cells.length || spans.has(column)) {
            const span = spans.get(column);
            if (span) {
              if (--span.remaining === 0) spans.delete(column);
              result += cellXml(boundaries[column], boundaries[column + span.width], '<w:p/>', '<w:vMerge/>');
              column += span.width;
              continue;
            }
            const cell = cells.shift();
            if (cell.rowSpan > 1) spans.set(column, { width: cell.colSpan, remaining: cell.rowSpan - 1 });
            let body = blocks(cell);
            if (body.endsWith('</w:tbl>')) body += '<w:p/>';
            result += cellXml(boundaries[column], boundaries[column + cell.colSpan], body,
              cell.rowSpan > 1 ? '<w:vMerge w:val="restart"/>' : '');
            column += cell.colSpan;
          }
          return '<w:tr><w:trPr><w:cantSplit/></w:trPr>' + result + '</w:tr>';
        }).join('');
        const approvalRows = approval ? [...approval.rows].map((row, index) => {
          const edges = index === 0 ? [0, split, pageTextWidth] : [0, pageTextWidth];
          const cells = [...row.cells].map((cell, cellIndex) => {
            const cellBorders = index === 0
              ? (cellIndex === 0 ? '<w:bottom w:val="nil"/><w:right w:val="nil"/>' : '<w:left w:val="nil"/><w:bottom w:val="nil"/>')
              : '<w:top w:val="nil"/>';
            const properties = `<w:tcBorders>${cellBorders}</w:tcBorders><w:tcMar><w:top w:w="120" w:type="dxa"/></w:tcMar>`;
            return cellXml(edges[cellIndex], edges[cellIndex + 1], blocks(cell, { keepWithNext: index === 0 }), '', properties);
          }).join('');
          return '<w:tr><w:trPr><w:cantSplit/><w:trHeight w:val="1050" w:hRule="atLeast"/></w:trPr>' + cells + '</w:tr>';
        }).join('') : '';
        const gridXml = wordBoundaries.slice(1).map((end, index) => `<w:gridCol w:w="${end - wordBoundaries[index]}"/>`).join('');
        const width = approval ? `w:w="${pageTextWidth}" w:type="dxa"` : 'w:w="5000" w:type="pct"';
        return `<w:tbl><w:tblPr><w:tblW ${width}/>${borders}<w:tblLayout w:type="fixed"/><w:tblCellMar><w:top w:w="45" w:type="dxa"/><w:left w:w="85" w:type="dxa"/><w:bottom w:w="45" w:type="dxa"/><w:right w:w="85" w:type="dxa"/></w:tblCellMar></w:tblPr><w:tblGrid>${gridXml}</w:tblGrid>${bodyRows}${approvalRows}</w:tbl>`;
      }
      const zip = new JSZip();
      zip.file('[Content_Types].xml', '<?xml version="1.0" encoding="UTF-8"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>');
      zip.file('_rels/.rels', '<?xml version="1.0" encoding="UTF-8"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>');
      zip.file('word/document.xml', `<?xml version="1.0" encoding="UTF-8"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>${blocks(view)}<w:sectPr><w:pgSz w:w="${pageWidth}" w:h="16838"/><w:pgMar w:top="680" w:right="${sideMargin}" w:bottom="680" w:left="${sideMargin}" w:header="0" w:footer="0" w:gutter="0"/></w:sectPr></w:body></w:document>`);
      return zip.generateAsync({ type:'blob', compression:'DEFLATE', mimeType:'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
    }

    async function exportCounselingToWord() {
      const { traineeId, recordId } = currentViewingRecordCtx;
      const tr = appState.trainees.find(t => t.id === traineeId);
      const rec = tr?.counselingRecords?.find(r => r.id === recordId);
      if (!canExportCounselingWord(tr, rec)) return;
      try {
        const blob = await buildCounselingDocx(document.getElementById('cv-content'));
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `OJT輔導紀錄表_${tr.initials}_${trainingTypeForRecord(rec)}_第${trainingRound(rec.trainingRound)}次_W${rec.week}.docx`;
        document.body.appendChild(link);
        link.click();
        link.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        showToast('已匯出 Word 檔案', 'success');
      } catch {
        showToast('Word 檔案無法匯出，請重新開啟紀錄表後再試。', 'error');
      }
    }

    function renderCounselingFormCompetencies(existingRatings = {}) {
      const container = document.getElementById('cf-competencies-container');
      container.innerHTML = COMPETENCY_SCHEMA.map(comp => {
        const rows = comp.behaviors.map(beh => {
          const cur = existingRatings[beh.id] || { grade: 'B', comment: '' };
          const showNote = cur.grade === 'C' || cur.grade === 'D';
          const summaryLine = showNote && cur.comment?.trim() ? `${beh.zh}（${cur.grade}）：${cur.comment.trim()}` : '';
          const radios = ['A', 'B', 'C', 'D'].map(g => `
            <label class="behavior-grade px-2.5 py-1 rounded-lg border border-[#D8D1C5] bg-white text-xs cursor-pointer select-none transition-colors">
              <input type="radio" name="grade_${beh.id}" value="${g}" ${cur.grade === g ? 'checked' : ''} class="sr-only" />
              <span>${g}</span>
            </label>`).join('');
          return `
            <div class="p-3 rounded-xl bg-white border border-[#ECE7DD] space-y-2" data-behavior-row="${beh.id}">
              <div class="flex flex-wrap items-start justify-between gap-2">
                <div class="text-xs text-[#2D2620] flex-1 min-w-[200px]">
                  <div class="font-medium">${escapeHTML(beh.zh)}</div>
                  <div class="text-[11px] text-[#7B7166]">${escapeHTML(beh.en)}</div>
                </div>
                <div class="flex items-center gap-1 shrink-0">${radios}</div>
              </div>
              <div class="${showNote ? '' : 'hidden'}" data-behavior-comment-wrap="${beh.id}">
                <input type="text" data-behavior-comment="${beh.id}" data-behavior-label="${escapeHTML(beh.zh)}" data-summary-line="${escapeHTML(summaryLine)}" value="${escapeHTML(cur.comment || '')}" placeholder="具體說明（選填）"
                  class="w-full px-3 py-1.5 text-xs rounded-lg border border-[#E0B2AA] bg-[#FCF4F2] text-[#2D2620]" />
              </div>
            </div>`;
        }).join('');

        return `
          <div class="rounded-xl border border-[#E5E0D6] bg-[#FAF8F3] p-3.5 space-y-2.5">
            <div class="-mx-3.5 -mt-3.5 rounded-t-xl border-b border-[#DFD9CE] bg-[#EEE7DB] px-3.5 py-2.5">
              <div class="text-xs font-semibold text-[#2D2620]">${escapeHTML(comp.titleZh)} <span class="font-normal text-[#7B7166]">${escapeHTML(comp.titleEn)}</span></div>
              <div class="text-[11px] text-[#6B6156]">${escapeHTML(comp.defZh)}</div>
            </div>
            <div class="space-y-2">${rows}</div>
          </div>`;
      }).join('');
    }

    function syncCounselingCommentToSummary(input) {
      const grade = input.closest('[data-behavior-row]').querySelector('input[type="radio"]:checked')?.value;
      const comment = input.value.trim();
      const nextLine = (grade === 'C' || grade === 'D') && comment
        ? `${input.dataset.behaviorLabel}（${grade}）：${comment}` : '';
      const previousLine = input.dataset.summaryLine;
      if (nextLine === previousLine) return;

      const summary = document.getElementById('cf-summary');
      const lines = summary.value.split('\n');
      const index = previousLine ? lines.indexOf(previousLine) : -1;
      if (index !== -1) {
        if (nextLine) lines[index] = nextLine;
        else lines.splice(index, 1);
        summary.value = lines.join('\n');
      } else if (nextLine && !lines.includes(nextLine)) {
        summary.value += (summary.value && !summary.value.endsWith('\n') ? '\n' : '') + nextLine;
      }
      input.dataset.summaryLine = nextLine;
    }

    function currentCounselingType() {
      const chooser = document.getElementById('cf-training-type');
      return chooser.disabled ? counselingDraft.trainingType : chooser.value || UNCLASSIFIED_TRAINING;
    }

    function previousTrainingHours(trainee, type, candidate) {
      const earlier = trainingTotals(trainee, type, candidate.trainingRound).filter(({ record }) =>
        record.id !== candidate.id && compareTrainingWeeks(record, candidate) < 0
      );
      return roundHours(earlier.reduce((sum, entry) => sum + entry.periodHours, 0));
    }

    function counselorWeekInputs(draft, type) {
      return {
        id: draft.recordId,
        trainingType: type,
        trainingRound: draft.trainingRound,
        week: Number(document.getElementById('cf-week').value),
        dateStart: document.getElementById('cf-date-start').value,
        dateEnd: document.getElementById('cf-date-end').value
      };
    }

    function updateCounselingHoursPreview(weeklyOverride) {
      const draft = counselingDraft;
      if (!draft) return;
      const trainee = appState.trainees.find(t => t.id === draft.traineeId);
      if (!trainee) return;
      const candidate = counselorWeekInputs(draft, currentCounselingType());
      const prevHours = previousTrainingHours(trainee, candidate.trainingType, candidate);
      const hint = document.getElementById('cf-schedule-hours-hint');
      const hoursField = document.getElementById('cf-hours');
      if (typeof weeklyOverride === 'number') {
        hoursField.value = roundHours(prevHours + weeklyOverride);
        hint.classList.add('hidden');
        return;
      }
      const hoursMap = getShiftHoursMap();
      const dated = candidate.dateStart && candidate.dateEnd && candidate.dateStart <= candidate.dateEnd
        ? (appState.scheduleEntries || []).filter(entry => entry.traineeInitials === trainee.initials
          && entry.date >= candidate.dateStart && entry.date <= candidate.dateEnd) : [];
      const savedRecords = (trainee.counselingRecords || []).filter(record => record.id !== candidate.id);
      const matched = dated.filter(entry => !savedRecords.some(record =>
        record.dateStart && record.dateEnd && entry.date >= record.dateStart && entry.date <= record.dateEnd));
      const periodHours = roundHours(matched.reduce((sum, entry) => sum + (hoursMap.get(entry.shiftCode)?.hours || 0), 0));
      hoursField.value = roundHours(prevHours + periodHours);
      hint.classList.remove('hidden');
      hint.textContent = `${trainingRoundLabel(candidate.trainingType, candidate.trainingRound)}・上週累計 ${prevHours}h ＋ 本週新增 ${periodHours}h（${matched.length} 班）＝ 累計 ${hoursField.value}h`
        + (dated.length === matched.length ? '' : `（已略過其他紀錄日期內的 ${dated.length - matched.length} 班）`);
    }

    function updateCounselingAssignmentWeeks() {
      const draft = counselingDraft;
      const trainee = appState.trainees.find(item => item.id === draft?.traineeId);
      const initials = document.getElementById('cf-instructor-initials').value.trim().toUpperCase();
      const instructor = appState.instructors.find(item => item.initials === initials);
      const assignment = trainee?.assignments?.find(item => item.instructorId === instructor?.id);
      const periods = assignment?.periods?.length ? assignment.periods : assignment ? [assignment] : [];
      const ranges = new Set();
      const day = 86400000;
      for (const { startDate, endDate } of periods) {
        if (!startDate || !endDate || !validTrainingPeriod(startDate, endDate)) continue;
        const end = Date.parse(endDate);
        for (let start = Date.parse(startDate); start <= end;) {
          const first = new Date(start);
          const remainingDays = (7 - first.getUTCDay()) % 7;
          const last = Math.min(start + remainingDays * day, end);
          ranges.add(`${first.toISOString().slice(0, 10)}|${new Date(last).toISOString().slice(0, 10)}`);
          start = last + day;
        }
      }

      const select = document.getElementById('cf-assignment-week');
      const prompt = ranges.size ? '請選擇指派週次' : initials ? '無指派週次，可手動輸入日期' : '輸入教官代字以載入週次';
      const options = [...ranges].sort().map(value => new Option(value.replace('|', ' ～ '), value));
      select.replaceChildren(new Option(prompt, ''), ...options);
      syncCounselingAssignmentWeek();
    }

    // A training week begins on Monday and ends on Sunday. The partial first
// and last weeks count, including when the period starts or ends on Sunday.
function calendarTrainingWeek(start,end,date){
  if(!start||!end||!validTrainingPeriod(start,end)||!date||!validTrainingPeriod(date,date)||date<start||date>end)return null;
  const first=new Date(start);
  const mondayOffset=(first.getUTCDay()+6)%7;
  const elapsedDays=(Date.parse(date)-first.getTime())/86400000;
  return Math.floor((elapsedDays+mondayOffset)/7)+1;
}
function trainingWeekFromPeriod(trainee,type,round,dateStart){
  if(!trainee||type!==traineeStatusLabel(trainee.status)||round!==trainingCycle(trainee,type).round)return null;
  return calendarTrainingWeek(trainee.trainingStart,trainee.trainingEnd,dateStart);
}
function syncCounselingTrainingWeek(preserveHours=false){
  const draft=counselingDraft;
  if(!draft)return false;
  const trainee=appState.trainees.find(t=>t.id===draft.traineeId);
  const type=currentCounselingType(),weekField=document.getElementById("cf-week");
  const week=trainingWeekFromPeriod(trainee,type,draft.trainingRound,document.getElementById("cf-date-start").value);
  if(week===null||Number(weekField.value)===week)return false;
  let weeklyHours;
  if(preserveHours&&trainee){
    const previous=previousTrainingHours(trainee,type,counselorWeekInputs(draft,type));
    const hours=Number(document.getElementById("cf-hours").value);
    if(Number.isFinite(hours))weeklyHours=Math.max(0,hours-previous);
  }
  weekField.value=String(week);
  if(preserveHours)updateCounselingHoursPreview(weeklyHours);
  return true;
}
function syncCounselingAssignmentWeek() {
      const start = document.getElementById('cf-date-start');
      const end = document.getElementById('cf-date-end');
      const select = document.getElementById('cf-assignment-week');
      const value = `${start.value}|${end.value}`;
      select.value = [...select.options].some(option => option.value === value) ? value : '';
      end.setCustomValidity(start.value && end.value && end.value < start.value ? '結束日期不得早於開始日期。' : '');
    }

    function updateCounselingHeaderInstructor() {
      const initials = document.getElementById('cf-instructor-initials').value.trim().toUpperCase();
      const headerInstructor = document.getElementById('cf-header-instructor');
      headerInstructor.textContent = initials ? `指導教官 ${initials}` : '';
      headerInstructor.classList.toggle('hidden', !initials);
    }

    const counselingDraftFields = [
      'exam-year', 'week', 'date-start', 'date-end', 'position', 'hours',
      'traffic', 'instructor-initials', 'summary', 'course-content'
    ];
    let counselingDraft;

    function draftStatus(message, retry = false) {
      document.getElementById('cf-draft-status').textContent = message;
      document.getElementById('cf-draft-retry').classList.toggle('hidden', !retry);
    }

    function showCounselingRoundOptions(draft, trainee, type, preferred) {
      const select = document.getElementById('cf-training-round');
      const available = new Set(trainingRoundsShown(trainee, type));
      available.add(trainingCycle(trainee, type).round);
      const rounds = [...available].sort((a, b) => a - b);
      select.replaceChildren(...rounds.map(round => new Option(`第 ${round} 次`, String(round))));
      select.value = String(available.has(preferred) ? preferred : rounds.at(-1));
      draft.trainingRound = Number(select.value);
    }

    function showCounselingFormVersion(draft, type) {
      const form712 = type !== '職前訓練';
      draft.formVersion = form712 ? '7-12' : 'pre-service';
      const heading = draft.recordId ? '編輯輔導紀錄表' : '新增輔導紀錄表';
      document.getElementById('cf-title').textContent = form712 ? `${heading}（表 7-12）` : heading;
      document.getElementById('cf-header-training-type').textContent = trainingRoundLabel(type, draft.trainingRound);
      document.getElementById('cf-exam-year-group').classList.toggle('hidden', form712);
      document.getElementById('cf-exam-year').required = !form712;
    }

    function snapshotCounselingForm() {
      const type = currentCounselingType();
      const trainee = appState.trainees.find(t => t.id === counselingDraft.traineeId);
      return {
        trainingType: type,
        trainingRound: counselingDraft.trainingRound,
        trainingRevision: counselingDraft.trainingRevision,
        previousHours: previousTrainingHours(trainee, type, counselorWeekInputs(counselingDraft, type)),
        fields: counselingDraftFields.map(key => document.getElementById('cf-' + key).value),
        ratings: Array.from(document.querySelectorAll('#cf-competencies-container [data-behavior-row]'),
          row => [row.querySelector('input:checked')?.value || '',
            row.querySelector('[data-behavior-comment]').value])
      };
    }

    function applyDraft(snapshot) {
      if (!Array.isArray(snapshot?.fields) || snapshot.fields.length !== counselingDraftFields.length
        || !snapshot.fields.every(value => typeof value === 'string') || !Array.isArray(snapshot.ratings)) {
        throw new Error('雲端草稿的格式無法讀取。');
      }
      const draft = counselingDraft;
      const chooser = document.getElementById('cf-training-type');
      if (!chooser.disabled && Array.from(chooser.options).some(option => option.value === snapshot.trainingType)) {
        chooser.value = snapshot.trainingType;
      }
      const type = currentCounselingType();
      if (draft.canReassign && TRAINING_TYPES.includes(type)) {
        const trainee = appState.trainees.find(item => item.id === draft.traineeId);
        showCounselingRoundOptions(draft, trainee, type, trainingRound(snapshot.trainingRound));
      }
      document.getElementById('cf-training-round-group').classList.toggle('hidden', !draft.canReassign || !TRAINING_TYPES.includes(type));
      showCounselingFormVersion(draft, type);
      counselingDraftFields.forEach((key, index) => {
        const field = document.getElementById('cf-' + key);
        if (!field.readOnly) field.value = snapshot.fields[index];
      });
      const hours = document.getElementById('cf-hours').value;
      if (hours && snapshot.trainingType === currentCounselingType()
        && trainingRound(snapshot.trainingRound) === counselingDraft.trainingRound && Number.isFinite(snapshot.previousHours)) {
        const savedWeeklyHours = Math.max(0, Number(hours) - snapshot.previousHours);
        updateCounselingHoursPreview(savedWeeklyHours);
      }
      const behaviors = COMPETENCY_SCHEMA.flatMap(comp => comp.behaviors);
      renderCounselingFormCompetencies(Object.fromEntries(behaviors.map((behavior, index) => {
        const entry = snapshot.ratings[index];
        return [behavior.id, {
          grade: typeof entry?.[0] === 'string' ? entry[0] : '',
          comment: typeof entry?.[1] === 'string' ? entry[1] : ''
        }];
      })));
      document.getElementById('cf-schedule-hours-hint').classList.add('hidden');
      updateCounselingHeaderInstructor();
      updateCounselingAssignmentWeeks();
    }

    async function loadCounselingDraft(draft) {
      const form = document.getElementById('form-counseling');
      form.inert = true;
      draftStatus('正在讀取雲端草稿…');
      try {
        const saved = await backend.readRecordDraft(draft);
        if (counselingDraft !== draft) return;
        if (saved) {
          if (saved.body.base !== draft.base
            && !window.confirm('正式紀錄已有更新。要載入先前的草稿繼續編輯嗎？取消會返回列表並保留草稿。')) {
            closeModal('modal-counseling-form');
            return;
          }
          applyDraft(saved.body);
          draft.revision = saved.revision;
        } else if (!draft.recordId && draft.trainingRound === 1 && TRAINING_TYPES.includes(draft.scopeType)) {
          const legacy = await backend.readRecordDraft({ ...draft, scopeType: '' });
          if (counselingDraft !== draft) return;
          if (legacy && (!legacy.body.trainingType || legacy.body.trainingType === draft.scopeType)
            && window.confirm(`找到一份未標記類型的舊草稿。要歸入「${draft.scopeType}」並載入嗎？`)) {
            applyDraft(legacy.body);
            const trainee = appState.trainees.find(t => t.id === draft.traineeId);
            document.getElementById('cf-week').value = nextTrainingWeek(trainee, draft.scopeType, draft.trainingRound);
            updateCounselingHoursPreview();
            draft.revision = await backend.writeRecordDraft({ ...draft, scopeType: '', revision: legacy.revision },
              { base: '', ...snapshotCounselingForm() }, draft.scopeType);
          }
        }
        draft.loaded = true;
        draft.synced = JSON.stringify(snapshotCounselingForm());
        form.inert = false;
        draftStatus(draft.revision ? '已載入雲端草稿' : '編輯內容會自動儲存為雲端草稿');
        if (!draft.revision && syncCounselingTrainingWeek(true)) scheduleCounselingDraft();
      } catch (error) {
        if (counselingDraft === draft) draftStatus(error.message || '無法讀取雲端草稿', true);
      }
    }

    function scheduleCounselingDraft() {
      const draft = counselingDraft;
      if (!draft?.loaded) return;
      clearTimeout(draft.timer);
      draftStatus('等待同步…');
      draft.timer = setTimeout(() => void syncCounselingDraft(draft), 850);
    }

    async function syncCounselingDraft(draft = counselingDraft, preparePublish = false) {
      if (!draft?.loaded || counselingDraft !== draft) return false;
      clearTimeout(draft.timer);
      if (draft.inFlight) {
        if (!await draft.inFlight) return false;
        return syncCounselingDraft(draft, preparePublish);
      }
      const snapshot = snapshotCounselingForm();
      const signature = JSON.stringify(snapshot);
      if (signature === draft.synced && (!preparePublish || draft.revision)) {
        draftStatus(draft.revision ? '雲端草稿已儲存' : '編輯內容會自動儲存為雲端草稿');
        return true;
      }

      draftStatus('正在儲存雲端草稿…');
      draft.inFlight = (async () => {
        try {
          draft.revision = await backend.writeRecordDraft(draft, { base: draft.base, ...snapshot });
          draft.synced = signature;
          if (counselingDraft === draft) {
            if (JSON.stringify(snapshotCounselingForm()) === signature) draftStatus('雲端草稿已儲存');
            else scheduleCounselingDraft();
          }
          return true;
        } catch (error) {
          if (counselingDraft === draft) draftStatus(error.message || '雲端草稿儲存失敗', true);
          return false;
        } finally {
          draft.inFlight = null;
        }
      })();
      return draft.inFlight;
    }

    async function closeCounselingDraft() {
      const draft = counselingDraft;
      if (!draft?.loaded) return true;
      if (draft.publishing || draft.closing) return false;
      draft.closing = true;
      const form = document.getElementById('form-counseling');
      form.inert = true;
      const synced = await syncCounselingDraft(draft);
      const close = synced || window.confirm('雲端草稿尚未儲存。確定要離開並放棄尚未同步的修改嗎？');
      draft.closing = false;
      if (!close) form.inert = false;
      return close;
    }

    function openCounselingFormModal(traineeId, recordId = '') {
      const tr = appState.trainees.find(t => t.id === traineeId);
      if (!tr) return;
      const existing = recordId ? (tr.counselingRecords || []).find(r => r.id === recordId) : null;
      if ((recordId && !existing) || !canWriteCounselingRecord(tr, existing)) return;

      document.getElementById('cf-instructor-initials').readOnly = !isAdminLike();
      document.getElementById('cf-trainee-id').value = traineeId;
      document.getElementById('cf-record-id').value = recordId;
      const trainingType = existing ? trainingTypeForRecord(existing) : newRecordTrainingType(tr);
      const formVersion = counselingFormVersion(tr, existing);
      const needsClassification = trainingType === UNCLASSIFIED_TRAINING;
      const chooser = document.getElementById('cf-training-type');
      const canReassign = Boolean(existing && isAdministrator());
      const choices = canReassign ? TRAINING_TYPES : IN_SERVICE_STATUSES;
      chooser.replaceChildren(new Option('請選擇訓練類型', ''), ...choices.map(type => new Option(type, type)));
      chooser.value = canReassign && !needsClassification ? trainingType : '';
      chooser.disabled = !needsClassification && !canReassign;
      chooser.required = !chooser.disabled;
      document.getElementById('cf-training-type-group').classList.toggle('hidden', chooser.disabled);
      document.getElementById('cf-training-round-group').classList.toggle('hidden', !canReassign || needsClassification);
      const round = existing ? trainingRound(existing.trainingRound) : trainingCycle(tr, trainingType).round;
      counselingDraft = {
        ownerId: currentUser.id, traineeId, recordId, formVersion, trainingType, trainingRound: round, canReassign,
        scopeType: recordId || needsClassification ? '' : trainingType,
        trainingRevision: tr.trainingCycles?.roundRevision,
        base: '', revision: null, loaded: false
      };
      if (canReassign && !needsClassification) showCounselingRoundOptions(counselingDraft, tr, trainingType, round);
      showCounselingFormVersion(counselingDraft, trainingType);
      document.getElementById('cf-trainee-name').textContent = `${tr.initials} ${tr.name}`;
      document.getElementById('cf-trainee-cohort').textContent = tr.cohort || '';

      if (existing) {
        document.getElementById('cf-exam-year').value = existing.examYear || tr.examYear;
        document.getElementById('cf-week').value = existing.week;
        document.getElementById('cf-date-start').value = existing.dateStart;
        document.getElementById('cf-date-end').value = existing.dateEnd;
        document.getElementById('cf-position').value = existing.position || 'LC/GC/CD';
        document.getElementById('cf-hours').value = cumulativeForRecord(tr, existing);
        document.getElementById('cf-traffic').value = existing.traffic || '中';
        document.getElementById('cf-instructor-initials').value = existing.instructorInitials || (currentUser?.initials || '');
        document.getElementById('cf-summary').value = counselingSummary(existing);
        document.getElementById('cf-course-content').value = existing.courseContent || '';
        document.getElementById('cf-schedule-hours-hint').classList.add('hidden');
        renderCounselingFormCompetencies(existing.ratings || {});
      } else {
        const nextWeek = nextTrainingWeek(tr, trainingType, round);
        const loginInitials = currentUser?.initials?.trim().toUpperCase() || '';
        const hasActiveInstructorProfile = loginInitials && appState.instructors.some(inst =>
          inst.initials?.trim().toUpperCase() === loginInitials && inst.status !== '調職'
        );
        document.getElementById('cf-exam-year').value = tr.examYear || '114';
        document.getElementById('cf-week').value = nextWeek;
        document.getElementById('cf-date-start').value = '';
        document.getElementById('cf-date-end').value = '';
        document.getElementById('cf-position').value = 'LC/GC/CD';
        document.getElementById('cf-traffic').value = '中';
        document.getElementById('cf-instructor-initials').value = isInstructor() || hasActiveInstructorProfile ? loginInitials : '';
        document.getElementById('cf-summary').value = '';
        document.getElementById('cf-course-content').value = '';
        renderCounselingFormCompetencies(buildDefaultBGradeRatings());
        updateCounselingHoursPreview();
      }
      updateCounselingHeaderInstructor();
      updateCounselingAssignmentWeeks();
      openModal('modal-counseling-form');
      if (recordId) counselingDraft.base = JSON.stringify(snapshotCounselingForm());
      void loadCounselingDraft(counselingDraft);
    }

    function renderInstructorAssignmentPeriod(period, editable) {
      const dateInputClass = 'block w-full min-w-0 rounded-lg border border-[#D8D1C5] bg-[#FAF8F3] px-2 py-1.5 text-xs';
      return `
        <div data-assignment-period class="grid grid-cols-1 gap-2 rounded-lg border border-[#E5E0D6] p-2 sm:grid-cols-2">
          <label class="min-w-0 space-y-1 text-xs text-[#5C534A]">
            <span>指派開始日期</span>
            <input type="date" data-assignment-start value="${escapeHTML(period.startDate || '')}" ${editable ? '' : 'disabled'} class="${dateInputClass}" />
          </label>
          <label class="min-w-0 space-y-1 text-xs text-[#5C534A]">
            <span>指派結束日期</span>
            <input type="date" data-assignment-end value="${escapeHTML(period.endDate || '')}" ${editable ? '' : 'disabled'} class="${dateInputClass}" />
          </label>
          ${editable ? '<button type="button" data-remove-assignment-period class="justify-self-end rounded-lg px-2 py-1 text-xs text-[#8C372C] hover:bg-[#FCF4F2] sm:col-span-2">移除期間</button>' : ''}
        </div>`;
    }

    function openInstructorDetailModal(instructorId) {
      if (!canViewAllRosters()) return;
      const inst = appState.instructors.find(i => i.id === instructorId);
      if (!inst) return;
      uiState.selectedInstructorId = instructorId;

      document.getElementById('id-avatar').textContent = inst.initials;
      document.getElementById('id-title').textContent = `${inst.initials} ${inst.name}`;
      document.getElementById('id-subtitle').textContent = `${formatInstructorCohort(inst.cohort)}・狀態：${inst.status || '在職'}`;
      document.getElementById('id-note').textContent = inst.note || '無資格備註';
      const editable = isAdminLike();
      document.getElementById('btn-edit-instructor-profile').classList.toggle('hidden', !editable);

      const activeTrainees = appState.trainees.filter(t => !isHistoryTraineeStatus(t.status));
      const listEl = document.getElementById('id-assignments-list');
      listEl.innerHTML = activeTrainees.map(tr => {
        const existing = (tr.assignments || []).find(a => a.instructorId === inst.id);
        const roleVal = existing?.role || '';
        const periods = existing?.periods?.length
          ? existing.periods
          : [{ startDate: existing?.startDate, endDate: existing?.endDate }];
        return `
          <div data-assignment-row class="space-y-2 rounded-xl border border-[#E5E0D6] bg-white p-2.5">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="text-xs font-medium text-[#2D2620]"><strong class="font-mono">${escapeHTML(tr.initials)}</strong> ${escapeHTML(tr.name)}（${escapeHTML(tr.cohort)}）</span>
              <select data-assign-trainee="${escapeHTML(tr.id)}" aria-label="${escapeHTML(tr.name)}的指派角色" ${editable ? '' : 'disabled'} class="px-2.5 py-1 text-xs rounded-lg border border-[#D8D1C5] bg-[#FAF8F3]">
                <option value="" ${roleVal === '' ? 'selected' : ''}>未指派</option>
                <option value="主訓" ${roleVal === '主訓' ? 'selected' : ''}>主訓教官</option>
                <option value="協訓" ${roleVal === '協訓' ? 'selected' : ''}>協訓教官</option>
              </select>
            </div>
            <div data-assignment-dates class="${roleVal ? '' : 'hidden '}space-y-2">
              <div data-assignment-periods class="space-y-2">${periods.map(period => renderInstructorAssignmentPeriod(period, editable)).join('')}</div>
              ${editable ? '<button type="button" data-add-assignment-period class="rounded-lg border border-[#D8D1C5] bg-white px-2.5 py-1.5 text-xs font-medium text-[#5C534A] hover:bg-[#F3EFE7]">新增指派期間</button>' : ''}
            </div>
          </div>`;
      }).join('');

      document.getElementById('btn-save-instructor-assign').classList.toggle('hidden', !editable);
      openModal('modal-instructor-detail');
    }

    function examTypeKey(key) {
  const type=String(key).split("__")[0];
  return ["practical_stage","written_exam","english_practical","medical_check","practical_check"].includes(type)?type:"custom";
}

function matchingExamKey(exams,type,label,date,exclude="") {
  return Object.keys(exams||{}).find(key=>key!==exclude && examTypeKey(key)===type && exams[key].date===date && (type!=="custom" || exams[key].label.trim()===label.trim()));
}

function newExamKey(type) { return `${type}__${crypto.randomUUID()}`; }

function setExamModalLayout(batch) {
 const panel=document.getElementById("exam-edit-panel");
 panel.classList.toggle("max-w-lg",!batch);
 panel.classList.toggle("max-w-5xl",batch);
 const panels=document.getElementById("exam-batch-panels");
 panels.classList.toggle("hidden",!batch);
 panels.classList.toggle("grid",batch);
 document.getElementById("form-exam-edit").classList.toggle("hidden",batch);
}
function renderExistingExamBatch(preserveSelection=false) {
  const selected = new Set(preserveSelection ? [...document.querySelectorAll("#existing-exam-checklist input:checked")].map(c=>JSON.stringify([c.dataset.existingExam,c.dataset.eventKey])) : []);
  const month=`${uiState.calendarYear}-${String(uiState.calendarMonth+1).padStart(2,"0")}`;
  const allRows=appState.trainees.filter(t=>!isHistoryTraineeStatus(t.status) && (uiState.calendarTraineeFilter==="ALL"||t.initials===uiState.calendarTraineeFilter))
    .flatMap(t=>Object.entries(t.exams||{}).filter(([k,ex])=>ex.date?.startsWith(month)).map(([key,ex])=>({t,key,ex})))
    .sort((a,b)=>a.ex.date.localeCompare(b.ex.date)||a.t.initials.localeCompare(b.t.initials)||a.ex.label.localeCompare(b.ex.label));
  const filter=document.getElementById("existing-exam-filter");
  const previous=filter.value;
  const labels=[...new Set(allRows.map(({ex})=>ex.label))].sort((a,b)=>a.localeCompare(b,"zh-Hant"));
  filter.replaceChildren(new Option("全部行程",""),...labels.map(label=>new Option(label,label)));
  filter.value=labels.includes(previous)?previous:"";
  const rows=allRows.filter(({ex})=>!filter.value||ex.label===filter.value);
  const form=document.getElementById("form-exam-status-batch");
  document.getElementById("existing-exam-month").textContent=filter.value? `${month}｜${rows.length} / ${allRows.length} 筆行程`:`${month}｜${rows.length} 筆行程`;
  document.getElementById("existing-exam-checklist").innerHTML=rows.length?rows.map(({t,key,ex})=>`
    <label class="flex items-start gap-2 rounded-lg border border-[#E5E0D6] bg-white p-2.5 text-xs cursor-pointer">
      <input type="checkbox" data-existing-exam="${escapeHTML(t.id)}" data-event-key="${escapeHTML(key)}" class="mt-0.5 accent-[#7A5438]">
      <span class="flex-1 min-w-0"><span class="font-mono">${escapeHTML(ex.date)}</span>　${escapeHTML(t.initials)} ${escapeHTML(t.name)}<span class="block mt-1">${escapeHTML(ex.label)}</span></span>
      <span class="${ex.completed?"text-[#46664E]":"text-[#7A5438]"} shrink-0">${ex.completed?"已完成":"已排定"}</span>
    </label>`).join(""):'<p class="p-3 text-xs text-[#7B7166]">此月份無已安排行程。</p>';
  form.querySelector('[type="submit"]').disabled=!rows.length;
  document.querySelectorAll("#existing-exam-checklist input").forEach(c=>{c.checked=selected.has(JSON.stringify([c.dataset.existingExam,c.dataset.eventKey]));});
}

let rosterJumpSequence=0;
function jumpToRosterCard(kind,id) {
  let tab,archived;
  if (kind==="instructor") {
    if (!canViewAllRosters()) return;
    const inst=appState.instructors.find(i=>i.id===id);
    if (!inst) return;
    archived=inst.status==="調職";
    tab=archived?"instructor-history":"instructors";
  } else if(kind==="trainee") {
    const tr=appState.trainees.find(t=>t.id===id);
    if (!canViewTrainee(tr)) return;
    archived=isHistoryTraineeStatus(tr.status);
    tab=archived?"history":"trainees";
  } else return;
  switchTab(tab);
  if(uiState.activeTab!==tab)return;
  const grid=document.getElementById(tab+"-grid");
  const selector=`[data-open-${kind}="${CSS.escape(id)}"]`;
  if(!grid)return;
  if(kind==="trainee"&&!archived){
    uiState.traineeRosterCollapsed=false;
    updateTraineeRosterCollapse();
    if(!grid.querySelector(selector)){
      document.getElementById("filter-trainee-cohort").value="ALL";
      renderTraineesGrid();
    }
  }else if(kind==="instructor"&&!grid.querySelector(selector)){
    document.getElementById("search-"+tab).value="";
    renderInstructorRoster(archived);
  }
  const sequence=++rosterJumpSequence;
  requestAnimationFrame(()=>{
    if(sequence!==rosterJumpSequence||uiState.activeTab!==tab)return;
    const card=grid.querySelector(selector);
    if(!card||!card.getClientRects().length)return;
    card.querySelector("h3 button")?.focus({preventScroll:true});
    card.scrollIntoView({block:"center",inline:"nearest",behavior:"instant"});
    if(typeof card.animate==="function"){
      card.animate([{outline:"2px solid var(--ojt-secondary,#46664E)",outlineOffset:"3px"},{outline:"2px solid transparent",outlineOffset:"3px"}],{duration:2400,easing:"ease-out"});
    }
  });
}
function openExamEditModal(traineeId = '', examKey = '', selectedDate = '') {
      if (!isAdminLike()) return;
      document.getElementById('calendar-exam-tooltip').classList.add('hidden');
      const activeTrainees = appState.trainees.filter(t => !isHistoryTraineeStatus(t.status));
      const sel = document.getElementById('ee-trainee-select');
      sel.replaceChildren(new Option('請選擇學員', ''), ...activeTrainees.map(t => new Option(`${t.initials} ${t.name}`, t.id)));

      const tr = traineeId ? appState.trainees.find(t => t.id === traineeId) : null;
      const existingExam = tr && examKey ? tr.exams?.[examKey] : null;

      document.getElementById('ee-note').value = existingExam?.note || '';
  setExamModalLayout(false);
  document.getElementById("ee-orig-key").dataset.traineeId=existingExam?tr.id:"";
  if (existingExam && isTraineeLocked(tr)) return;
      
      if (existingExam) {
        document.getElementById('ee-title').textContent = '編輯行程／檢定項目';
        document.getElementById('ee-mode').value = 'edit';
        document.getElementById('ee-orig-key').value = examKey;
        sel.value = tr.id;
        const presetOpt = [...document.getElementById('ee-exam-preset').options].find(o => o.value.startsWith(`${examTypeKey(examKey)}|`));
        if (presetOpt) {
          document.getElementById('ee-exam-preset').value = presetOpt.value;
          document.getElementById('ee-custom-label-wrap').classList.add('hidden');
        } else {
          document.getElementById('ee-exam-preset').value = 'custom|自訂項目';
          document.getElementById('ee-custom-label-wrap').classList.remove('hidden');
          document.getElementById('ee-custom-label').value = existingExam.label;
        }
        document.getElementById('ee-date').value = existingExam.date || taipeiDateISO();
        setExamStatusPill(Boolean(existingExam.completed));
        document.getElementById('btn-ee-delete').classList.remove('hidden');
      } else {
        document.getElementById('ee-title').textContent = '新增訓練行程';
        document.getElementById('ee-mode').value = 'create';
        document.getElementById('ee-orig-key').value = '';
        if (tr) sel.value = tr.id;
        document.getElementById('ee-exam-preset').selectedIndex = 0;
        document.getElementById('ee-custom-label-wrap').classList.add('hidden');
        document.getElementById('ee-custom-label').value = '';
        document.getElementById('ee-date').value = selectedDate;
        setExamStatusPill(false);
        document.getElementById('btn-ee-delete').classList.add('hidden');
      }
      openModal('modal-exam-edit');
    }

    

    function openBatchExamModal() {
  if (!isAdminLike()) return;
  setExamModalLayout(true);
  document.getElementById("form-exam-status-batch").reset();
  renderExistingExamBatch();
      const form = document.getElementById('form-exam-batch');
      form.reset();
      const activeTrainees = appState.trainees.filter(t => !isHistoryTraineeStatus(t.status));
      document.getElementById('batch-trainees-checklist').innerHTML = activeTrainees.map(t => `
        <label class="inline-flex items-center gap-1.5 text-xs text-[#2D2620] cursor-pointer">
          <input type="checkbox" value="${escapeHTML(t.id)}" class="w-3.5 h-3.5 accent-[#7A5438] rounded" />
          <span>${escapeHTML(t.initials)} ${escapeHTML(t.name)}</span>
        </label>`).join('');
      document.getElementById('ee-title').textContent = '批次安排行程';
      openModal("modal-exam-edit");
    }

    function setExamStatusPill(completed) {
      const pill = document.getElementById('btn-ee-status-pill');
      const txt = document.getElementById('ee-status-text');
      pill.dataset.completed = String(completed);
      pill.className = completed
        ? 'relative inline-flex items-center h-7 w-28 rounded-full bg-[#46664E] text-[#FDFCF9] text-[11px] font-semibold px-2.5 transition-colors'
        : 'relative inline-flex items-center h-7 w-28 rounded-full bg-[#7A5438] text-[#FDFCF9] text-[11px] font-semibold px-2.5 transition-colors';
      txt.textContent = completed ? '已完成' : '已排定';
    }

    function renderSettingsModalFields() {
      const ap = { ...DEFAULT_APPEARANCE, ...(appState.settings?.appearance || {}) };
      const pt = { ...DEFAULT_PAGE_TITLES, ...(appState.settings?.pageTitles || {}) };
      document.getElementById('set-app-title').value = appState.settings?.appTitle || '';
      document.getElementById('set-app-subtitle').value = appState.settings?.appSubtitle || '';
      document.getElementById('set-title-calendar').value = pt.calendarTitle;
      document.getElementById('set-title-trainees').value = pt.traineesTitle;
      document.getElementById('set-title-instructors').value = pt.instructorsTitle;
      document.getElementById('set-title-history').value = pt.historyTitle;
      document.getElementById('set-title-instructor-history').value = pt.instructorHistoryTitle;
      document.getElementById('set-title-users').value = pt.usersTitle;
      document.getElementById('set-font-scale').value = ap.fontScale || 100;
      document.getElementById('set-font-scale-value').textContent = `${ap.fontScale || 100}%`;

      const colorDefs = [
        { key: 'headerBg', label: '頂部標題底色' },
        { key: 'accentColor', label: '主強調色' },
        { key: 'secondaryColor', label: '次強調色' },
        { key: 'pageBg', label: '頁面背景色' },
        { key: 'cardBg', label: '卡片背景色' },
        { key: 'textColor', label: '主要文字色' }
      ];
      document.getElementById('set-color-fields').innerHTML = colorDefs.map(c => `
        <label class="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-xl border border-[#D8D1C5] bg-white text-xs">
          <span>${c.label}</span>
          <input type="color" data-set-color="${c.key}" value="${ap[c.key]}" class="w-6 h-6 rounded cursor-pointer border-0 bg-transparent" />
        </label>`).join('');

      const shifts = appState.settings?.shiftHours || DEFAULT_SHIFT_HOURS;
      document.getElementById('set-shift-hours-list').innerHTML = shifts.map((s, idx) => `
        <div class="grid grid-cols-12 gap-2 items-center" data-shift-row="${idx}">
          <input type="text" data-shift-code value="${escapeHTML(s.code)}" class="col-span-6 px-2.5 py-1 text-xs font-mono uppercase rounded-lg border border-[#D8D1C5] bg-white" />
          <input type="number" step="0.5" min="0" data-shift-hours value="${s.hours}" class="col-span-5 px-2.5 py-1 text-xs font-mono rounded-lg border border-[#D8D1C5] bg-white" />
          <button type="button" data-remove-shift-row="${idx}" class="col-span-1 text-xs text-[#8C372C] hover:underline">✕</button>
        </div>`).join('');
    }

    function validTrainingPeriod(start, end) {
      const validDate = value => /^\d{4}-\d{2}-\d{2}$/.test(value)
        && !Number.isNaN(Date.parse(value)) && new Date(value).toISOString().slice(0, 10) === value;
      return (!start && !end) || (validDate(start) && validDate(end) && start <= end);
    }

    function confirmStatusChange(name, status) {
      return window.confirm(`確定將「${name}」的狀態改為「${status}」？`);
    }

    function rosterColumns(line) {
      const columns = [];
      const delimiter = line.includes('\t') ? '\t' : ',';
      let cell = '';
      let quoted = false;
      for (let index = 0; index < line.length; index++) {
        const character = line[index];
        if (character === '"' && quoted && line[index + 1] === '"') {
          cell += '"';
          index++;
        } else if (character === '"' && (quoted || !cell.trim())) {
          quoted = !quoted;
        } else if (character === delimiter && !quoted) {
          columns.push(cell.trim());
          cell = '';
        } else {
          cell += character;
        }
      }
      columns.push(cell.trim());
      return columns;
    }

    function normalizeRosterDate(value) {
      const normalized = value.normalize('NFKC');
      const match = /^(\d{4})([-/])(\d{1,2})\2(\d{1,2})$/.exec(normalized);
      if (!match) return value;
      const [, year, , month, day] = match;
      return `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
    }

    function parseRosterCsvText(rawText, targetRole) {
      const lines = rawText.split(/\r\n|\n|\r/).filter(line => line.trim());
      const header = rosterColumns(lines[0] || '');
      const hasHeader = ['代字', 'initials'].includes(header[0].toLowerCase());
      return lines.slice(hasHeader ? 1 : 0).flatMap(line => {
        const [rawInitials, name, ...data] = rosterColumns(line);
        const initials = rawInitials.normalize('NFKC').toUpperCase();
        if (!/^[A-Z]{2}$/.test(initials) || !name) return [];
        const legacy = hasHeader ? header[2] === '員工編號' :
          (targetRole === '學員' ? /^\d{0,4}$/.test(data[0] || '') && /^\d{3,4}$/.test(data[1] || '') : data.length > 1);
        if (legacy) data.shift();
        if (targetRole === '指導教官') return [{ initials, name, cohort: data[0] || '105年特考' }];
        const [examYear = '', status = '', cohort = '', trainingStart = '', trainingEnd = ''] = data;
        return [{ initials, name, examYear: examYear || '114', status: traineeStatusLabel(status),
          cohort: cohort || `${examYear || '114'}年特考`, trainingStart: normalizeRosterDate(trainingStart),
          trainingEnd: normalizeRosterDate(trainingEnd) }];
      });
    }

    function parseScheduleText(rawText, ymPrefix) {
      const hoursMap = getShiftHoursMap();
      const rawLines = rawText.split(/\r?\n/);
      const table = rawLines.map(line => line.split('\t').map(cell => cell.trim()));
      const headerIndex = table.findIndex(cells =>
        /^(日期|date)$/i.test(cells[0]) && cells.some(cell => /^(TT|NT)\d+$/i.test(cell))
      );

      if (headerIndex >= 0) {
        const month = /^(\d{4})-(0[1-9]|1[0-2])$/.exec(ymPrefix);
        if (!month) return [];
        const lastDay = new Date(Number(month[1]), Number(month[2]), 0).getDate();
        const shiftColumns = table[headerIndex]
          .map((cell, column) => ({ shiftCode: cell.toUpperCase(), column }))
          .filter(({ shiftCode }) => /^(TT|NT)\d+$/.test(shiftCode) && hoursMap.has(shiftCode));

        return table.slice(headerIndex + 1).flatMap(cells => {
          const day = /^(\d{1,2})(?=\s|日|$)/.exec(cells[0]);
          const dayNumber = Number(day?.[1]);
          if (!dayNumber || dayNumber > lastDay) return [];
          const date = `${ymPrefix}-${day[1].padStart(2, '0')}`;
          return shiftColumns.flatMap(({ shiftCode, column }) => {
            const codes = /^([A-Z]{2})(?:\s+([A-Z]{2}))?$/i.exec(cells[column] || '');
            if (!codes) return [];
            return [{
              date,
              shiftCode,
              traineeInitials: codes[1].toUpperCase(),
              instructorInitials: (codes[2] || '').toUpperCase()
            }];
          });
        });
      }

      const lines = rawLines.map(line => line.trim()).filter(Boolean);
      const entries = [];
      lines.forEach(line => {
        const dateMatch = line.match(/(\d{4}-\d{2}-\d{2})/) || line.match(/^(\d{1,2})[\/\-日\s]/);
        let dateStr = '';
        if (dateMatch && dateMatch[1].length === 10) {
          dateStr = dateMatch[1];
        } else if (dateMatch) {
          dateStr = `${ymPrefix}-${String(dateMatch[1]).padStart(2, '0')}`;
        }
        if (!dateStr) return;

        const parts = line.split(/\t|\|/);
        parts.forEach(part => {
          const shiftMatch = part.match(/\b([TN]T\d)\b/i);
          if (!shiftMatch) return;
          const shiftCode = shiftMatch[1].toUpperCase();
          if (!hoursMap.has(shiftCode)) return;
          const codes = (part.match(/\b[A-Z]{2}\b/g) || []).filter(c => !['SP', 'CC', 'TT', 'NT'].includes(c));
          if (codes.length >= 1) {
            entries.push({
              date: dateStr,
              shiftCode,
              traineeInitials: codes[0],
              instructorInitials: codes[1] || ''
            });
          }
        });
      });
      return entries;
    }

    function refreshAllViews() {
      applyAppearance();
      updateRoleUI();
      renderMergedCalendar();
      renderTraineesGrid();
      renderInstructorRoster(false);
      renderHistoryGrid();
      renderInstructorRoster(true);
      renderUsersTable();
    }

    function bindAllEvents() {
      for (const type of ['click', 'submit', 'change']) {
        document.addEventListener(type, event => {
          if (!saving && !authenticating) return;
          event.preventDefault();
          event.stopImmediatePropagation();
        }, true);
      }
      document.querySelectorAll('[data-close-modal]').forEach(btn => {
        btn.addEventListener('click', async () => {
          if (btn.dataset.closeModal === 'modal-counseling-form' && !await closeCounselingDraft()) return;
          closeModal(btn.dataset.closeModal);
        });
      });

      document.querySelectorAll('[data-dismiss-on-backdrop]').forEach(overlay => {
        let pressedBackdrop = false;
        overlay.addEventListener('pointerdown', event => {
          pressedBackdrop = event.target === overlay && event.button === 0;
        });
        overlay.addEventListener('pointerup', event => {
          if (event.target !== overlay) pressedBackdrop = false;
        });
        overlay.addEventListener('click', async event => {
          const dismiss = pressedBackdrop && event.target === overlay;
          pressedBackdrop = false;
          if (!dismiss) return;
          if (overlay.id === 'modal-counseling-form' && !await closeCounselingDraft()) return;
          closeModal(overlay.id);
        });
      });

      const loginInitials = document.getElementById('login-initials');
      document.querySelectorAll('[data-ascii-code]').forEach(input => {
        const sanitize = value => {
          const normalized = value.normalize('NFKC');
          const letters = normalized.replace(/[^A-Za-z]/g, '');
          const prefix = letters.slice(0, 5).toUpperCase();
          if (input.dataset.asciiCode === 'account' && prefix.length > 2 && 'ADMIN'.startsWith(prefix)) {
            return prefix.toLowerCase();
          }
          return letters.slice(0, 2).toUpperCase();
        };
        const update = event => {
          if (event.isComposing) return;
          const caret = sanitize(input.value.slice(0, input.selectionStart)).length;
          const value = sanitize(input.value);
          if (value !== input.value) {
            input.value = value;
            input.setSelectionRange(caret, caret);
          }
        };
        const selection = () => ({ value: input.value, start: input.selectionStart, end: input.selectionEnd });
        const insert = (text, range = selection()) => {
          const prefix = range.value.slice(0, range.start) + text;
          input.value = sanitize(prefix + range.value.slice(range.end));
          const caret = Math.min(sanitize(prefix).length, input.value.length);
          input.setSelectionRange(caret, caret);
        };
        input.addEventListener('input', update);
        input.addEventListener('paste', event => {
          if (!event.clipboardData) return;
          event.preventDefault();
          insert(event.clipboardData.getData('text/plain'));
        });
        if (!['account', 'activation'].includes(input.dataset.asciiCode)) {
          input.addEventListener('compositionend', update);
          return;
        }

        let composition = null;
        input.addEventListener('compositionstart', () => {
          composition = { range: selection(), usedPhysicalKey: false };
        });
        input.addEventListener('keydown', event => {
          if (event.ctrlKey || event.metaKey || event.altKey) return;
          const physicalLetter = /^Key([A-Z])$/.exec(event.code)?.[1];
          if (!physicalLetter || (!event.isComposing && /^[A-Za-z]$/.test(event.key))) return;
          event.preventDefault();
          insert(physicalLetter, composition?.range);
          if (composition) composition = { range: selection(), usedPhysicalKey: true };
        });
        input.addEventListener('compositionend', event => {
          if (composition?.usedPhysicalKey) {
            const { value, start, end } = composition.range;
            input.value = value;
            input.setSelectionRange(start, end);
          } else {
            update(event);
          }
          composition = null;
        });
      });

      async function completeLogin(user) {
        appState = await backend.readState(user, defaultSettings);
        committedState = structuredClone(appState);
        markCloudRead();
        currentUser = user;
        refreshAllViews();
        showToast(isAdministrator() ? '歡迎回來，管理者' : `歡迎回來，${user.initials} ${user.name}`, 'success');
      }

      async function acceptLogin(user) {
        if (!user.passwordChanged) {
          pendingPasswordUser = user;
          closeModal('login-modal');
          openPasswordForm();
          return;
        }
        await completeLogin(user);
      }

      async function resumeLogin() {
        if (new URLSearchParams(location.search).get('activation') === '1' || !backend.hasStoredSession()) return;
        const submit = document.querySelector('#form-login [type="submit"]');
        const label = submit.textContent;
        const error = document.getElementById('login-error');
        authenticating = true;
        submit.disabled = true;
        submit.textContent = '正在恢復登入…';
        try {
          const user = await backend.restoreSession();
          if (user) await acceptLogin(user);
        } catch (err) {
          error.textContent = err.message;
          error.classList.remove('hidden');
        } finally {
          submit.textContent = label;
          submit.disabled = false;
          authenticating = false;
        }
      }

      function openPasswordForm() {
        const firstLogin = Boolean(pendingPasswordUser);
        document.getElementById('form-password').reset();
        document.getElementById('pw-title').textContent = firstLogin ? '首次登入請修改密碼' : '修改個人登入密碼';
        document.getElementById('pw-first-login-note').classList.toggle('hidden', !firstLogin);
        document.getElementById('pw-old-group').classList.remove('hidden');
        document.getElementById('pw-error').classList.add('hidden');
        document.getElementById('pw-cancel').textContent = firstLogin ? '返回登入' : '取消';
        openModal('modal-password');
        document.getElementById('pw-old').focus();
      }

      const activationForm = document.getElementById('form-first-activation');
      const activationError = document.getElementById('activation-error');
      if (new URLSearchParams(location.search).get('activation') === '1') {
        activationForm.reset();
        activationError.classList.add('hidden');
        document.getElementById('activate-account').value = /^[A-Z]{2}$/.test(loginInitials.value) ? loginInitials.value : '';
        openModal('modal-first-activation');
        requestAnimationFrame(() => document.getElementById('activate-account').focus());
      }
      activationForm.addEventListener('submit', async e => {
        e.preventDefault();
        const account = document.getElementById('activate-account').value;
        const password = document.getElementById('activate-password').value;
        const submit = activationForm.querySelector('[type="submit"]');
        activationError.classList.add('hidden');
        if (password !== document.getElementById('activate-confirm').value) {
          activationError.textContent = '兩次輸入的密碼不一致。';
          activationError.classList.remove('hidden');
          return;
        }
        submit.disabled = true;
        authenticating = true;
        try {
          await backend.activate(account, document.getElementById('activate-code').value, password);
          closeModal('modal-first-activation');
          loginInitials.value = account;
          document.getElementById('login-password').focus();
          showToast('已設定密碼，請登入系統。', 'success');
        } catch (error) {
          activationError.textContent = error.message;
          activationError.classList.remove('hidden');
        } finally {
          submit.disabled = false;
          authenticating = false;
        }
      });

      document.getElementById('form-login').addEventListener('submit', async e => {
        e.preventDefault();
        if (currentUser || pendingPasswordUser || authenticating) return;
        const form = e.currentTarget;
        const errEl = document.getElementById('login-error');
        authenticating = true;
        errEl.classList.add('hidden');
        try {
          const user = await backend.signIn(formatLoginAccount(loginInitials.value), document.getElementById('login-password').value);
          form.reset();
          await acceptLogin(user);
        } catch (error) {
          errEl.textContent = error.message;
          errEl.classList.remove('hidden');
          await backend.signOut().catch(() => {});
        } finally {
          authenticating = false;
        }
      });

      document.getElementById("btn-refresh-cloud").addEventListener("click", async () => {
    if (!currentUser || saving || authenticating) return;
    if (document.querySelector('[role="dialog"]:not(.hidden)') || counselingDraft) {
      showToast("請先儲存或關閉目前表單，再重新整理資料。", "info");
      return;
    }
    authenticating = true;
    const button = document.getElementById("btn-refresh-cloud");
    button.disabled = true;
    try {
      const verified = await backend.restoreSession();
      if (!verified || !verified.passwordChanged || verified.id !== currentUser.id || verified.role !== currentUser.role) {
        location.reload();
        return;
      }
      const latest = await backend.readState(verified, defaultSettings);
      currentUser = verified;
      appState = latest;
      committedState = structuredClone(latest);
      uiState.historyUnlocked = false;
      markCloudRead();
      refreshAllViews();
      showToast("已重新讀取雲端資料。", "success");
    } catch (error) {
      showToast(error.message || "重新整理失敗，請稍後再試。", "error");
    } finally {
      button.disabled = false;
      authenticating = false;
    }
  });
  document.getElementById('btn-logout').addEventListener('click', async () => {
        if (!await closeCounselingDraft()) return;
        currentUser = null;
        document.getElementById("cloud-read-time").textContent = "最後讀取：尚未同步";
        appState = emptyState();
        committedState = structuredClone(appState);
        authenticating = true;
        const logout = backend.signOut().catch(() => {});
        document.querySelectorAll('[role="dialog"]').forEach(dialog => closeModal(dialog.id));
        pendingRestoreData = null;
        pendingDeleteTarget = null;
        parsedScheduleBuffer = [];
        currentViewingRecordCtx = { traineeId: '', recordId: '' };
        document.getElementById('cv-content').replaceChildren();
        document.getElementById('td-records-list').replaceChildren();
        document.getElementById('search-instructors').value = '';
        document.getElementById('search-instructor-history').value = '';
        uiState.selectedTraineeId = '';
        uiState.historyUnlocked = false;
        uiState.userSort = { key: '', direction: 1 };
        switchTab('trainees');
        refreshAllViews();
        await logout;
        authenticating = false;
      });

      document.getElementById('btn-open-password').addEventListener('click', () => {
        if (currentUser) openPasswordForm();
      });

      document.getElementById('form-password').addEventListener('submit', async e => {
        e.preventDefault();
        if ((!pendingPasswordUser && !currentUser) || authenticating) return;
        const error = document.getElementById('pw-error');
        const oldPw = document.getElementById('pw-old').value;
        const next = document.getElementById('pw-new').value;
        const confirmation = document.getElementById('pw-confirm').value;
        if (next !== confirmation) {
          error.textContent = '兩次輸入的新密碼不一致。';
          error.classList.remove('hidden');
          return;
        }
        authenticating = true;
        try {
          await backend.changePassword(oldPw, next);
          pendingPasswordUser = null;
          closeModal('modal-password');
          authenticating = false;
          document.getElementById('btn-logout').click();
          showToast('密碼已更新，請使用新密碼登入。', 'success');
        } catch (err) {
          error.textContent = err.message;
          error.classList.remove('hidden');
        } finally {
          authenticating = false;
        }
      });

      const compactNavigation = matchMedia('(max-width: 1199px), (max-width: 1440px) and (pointer: coarse)');
      const navToggle = document.getElementById('btn-toggle-sidebar');
      navToggle.addEventListener('click', () => setCompactNavigation(navToggle.getAttribute('aria-expanded') !== 'true'));
      document.getElementById('sidebar-backdrop').addEventListener('click', () => setCompactNavigation(false, true));
      compactNavigation.addEventListener('change', () => setCompactNavigation(false));
      document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') setCompactNavigation(false, true);
      });
      document.querySelectorAll('[data-nav-tab]').forEach(btn => {
        btn.addEventListener('click', () => {
          switchTab(btn.dataset.navTab);
          if (compactNavigation.matches) setCompactNavigation(false, true);
        });
      });
      document.getElementById('admin-tools-panel').addEventListener('click', event => {
        if (compactNavigation.matches && event.target.closest('button')) setCompactNavigation(false);
      });

      document.getElementById('btn-toggle-calendar-title').addEventListener('click', () => {
        uiState.calendarCollapsed = !uiState.calendarCollapsed;
        updateCalendarCollapseUI();
      });

      document.getElementById('chk-cal-show-shifts').addEventListener('change', e => {
        uiState.showShiftLayer = e.target.checked;
        renderMergedCalendar();
      });

      document.getElementById('chk-cal-show-exams').addEventListener('change', e => {
        uiState.showExamLayer = e.target.checked;
        renderMergedCalendar();
      });
      document.getElementById('pinned-calendar-trainee-filter').addEventListener('change', e => {
        uiState.calendarTraineeFilter = e.target.value;
        renderMergedCalendar();
      });

      const calendarYearSelect = document.getElementById('merged-calendar-year');
      const calendarMonthSelect = document.getElementById('merged-calendar-month');
      for (let year = CALENDAR_FIRST_YEAR; year <= CALENDAR_LAST_YEAR; year++) {
        calendarYearSelect.add(new Option(`${year} 年`, year));
      }
      for (let month = 0; month < 12; month++) {
        calendarMonthSelect.add(new Option(`${month + 1} 月`, month));
      }
      calendarYearSelect.addEventListener('change', () => {
        uiState.calendarYear = Number(calendarYearSelect.value);
        renderMergedCalendar();
      });
      calendarMonthSelect.addEventListener('change', () => {
        uiState.calendarMonth = Number(calendarMonthSelect.value);
        renderMergedCalendar();
      });

      document.querySelectorAll('[data-cal-month-step]').forEach(btn => {
        btn.addEventListener('click', () => {
          const step = Number(btn.dataset.calMonthStep);
          const d = new Date(uiState.calendarYear, uiState.calendarMonth + step, 1);
          uiState.calendarYear = d.getFullYear();
          uiState.calendarMonth = d.getMonth();
          renderMergedCalendar();
        });
      });

      const calGrid = document.getElementById('merged-calendar-grid');

    // Use an in-app confirmation rather than browser dialogs (which embeds can suppress).
    const shiftDeleteField=id=>document.getElementById(id);
    let shiftBatchRows=[],pendingShiftDeletes=[];
    function shiftDisplayLabel(entry){
      return entry.traineeInitials+"."+entry.shiftCode+(entry.instructorInitials?.trim()?"-"+entry.instructorInitials.trim():"");
    }
    function sortedShiftRows(rows){
      return [...rows].sort((a,b)=>a.date.localeCompare(b.date)||calendarShiftGroup(a.shiftCode)-calendarShiftGroup(b.shiftCode)||a.shiftCode.localeCompare(b.shiftCode,"en",{numeric:true})||a.traineeInitials.localeCompare(b.traineeInitials));
    }
    function renderShiftBatchSelection(){
      const selected=shiftDeleteField("sb-list").querySelectorAll("input:checked").length;
      shiftDeleteField("sb-summary").textContent="共 "+shiftBatchRows.length+" 筆・已勾選 "+selected+" 筆";
      shiftDeleteField("sb-delete").disabled=!selected||saving;
      shiftDeleteField("sb-all").disabled=!shiftBatchRows.length;
      shiftDeleteField("sb-none").disabled=!selected;
    }
    function renderShiftBatchList(){
      const month=shiftDeleteField("sb-month").value,trainee=shiftDeleteField("sb-trainee").value;
      shiftBatchRows=sortedShiftRows((appState.scheduleEntries||[]).filter(row=>month&&row.date.startsWith(month+"-")&&(trainee==="ALL"||row.traineeInitials===trainee)));
      shiftDeleteField("sb-list").innerHTML=shiftBatchRows.map((entry,index)=>
        '<label class="flex items-center gap-2 px-3 py-2 text-xs cursor-pointer"><input type="checkbox" data-sb-index="'+index+'"><span class="font-mono">'+escapeHTML(entry.date)+'</span><span class="truncate rounded border px-1.5 py-0.5" style="'+calendarShiftStyle(entry.shiftCode)+'">'+escapeHTML(shiftDisplayLabel(entry))+'</span></label>'
      ).join("")||'<p class="p-3 text-xs text-[#7B7166]">此篩選條件無已安排班務</p>';
      renderShiftBatchSelection();
    }
    function openShiftDeleteConfirm(rows){
      if(!isAdminLike()||saving||!rows.length)return;
      pendingShiftDeletes=rows.map(row=>({...row}));
      shiftDeleteField("sd-summary").textContent="確定刪除以下 "+rows.length+" 筆班務？";
      shiftDeleteField("sd-list").innerHTML=sortedShiftRows(rows).map(row=>'<div class="px-3 py-2 border-b border-[#EFECE5]">'+escapeHTML(row.date)+" ・ "+escapeHTML(shiftDisplayLabel(row))+'</div>').join("");
      shiftDeleteField("sd-confirm").disabled=false;
      openModal("modal-shift-delete-confirm");
    }
    calGrid.addEventListener("click",event=>{
      const button=event.target.closest("[data-delete-shift-date]");
      if(!button||!isAdminLike()||saving)return;
      const entry=(appState.scheduleEntries||[]).find(row=>row.date===button.dataset.deleteShiftDate&&row.shiftCode===button.dataset.deleteShiftCode&&row.traineeInitials===button.dataset.deleteShiftTrainee);
      if(!entry){showToast("班務已不存在，請重新整理月曆。","error");return;}
      openShiftDeleteConfirm([entry]);
    });
    shiftDeleteField("btn-open-shift-batch-delete").addEventListener("click",()=>{
      if(!isAdminLike()||saving)return;
      const month=shiftDeleteField("si-year-month").value||String(uiState.calendarYear)+"-"+String(uiState.calendarMonth+1).padStart(2,"0");
      shiftDeleteField("sb-month").value=month;
      const initials=[...new Set((appState.scheduleEntries||[]).map(row=>row.traineeInitials))].sort();
      shiftDeleteField("sb-trainee").replaceChildren(new Option("全部學員","ALL"),...initials.map(code=>new Option(code+(appState.trainees.find(t=>t.initials===code)?.name?" "+appState.trainees.find(t=>t.initials===code).name:""),code)));
      renderShiftBatchList();
      openModal("modal-shift-batch-delete");
    });
    for(const id of ["sb-month","sb-trainee"])shiftDeleteField(id).addEventListener("change",renderShiftBatchList);
    shiftDeleteField("sb-list").addEventListener("change",renderShiftBatchSelection);
    for(const [id,checked] of [["sb-all",true],["sb-none",false]])shiftDeleteField(id).addEventListener("click",()=>{
      shiftDeleteField("sb-list").querySelectorAll("input").forEach(input=>{input.checked=checked;});renderShiftBatchSelection();
    });
    shiftDeleteField("sb-delete").addEventListener("click",()=>{
      const rows=[...shiftDeleteField("sb-list").querySelectorAll("input:checked")].map(input=>shiftBatchRows[Number(input.dataset.sbIndex)]).filter(Boolean);
      openShiftDeleteConfirm(rows);
    });
    shiftDeleteField("sd-confirm").addEventListener("click",async()=>{
      if(!isAdminLike()||saving||!pendingShiftDeletes.length)return;
      const selected=new Map(pendingShiftDeletes.map(row=>[manualScheduleKey(row),row]));
      const current=(appState.scheduleEntries||[]);
      const matched=current.filter(row=>selected.has(manualScheduleKey(row)));
      if(matched.length!==selected.size||matched.some(row=>(row.instructorInitials||"")!==(selected.get(manualScheduleKey(row)).instructorInitials||""))){
        closeModal("modal-shift-delete-confirm");pendingShiftDeletes=[];renderShiftBatchList();showToast("班務資料已變更，請重新選擇。","error");return;
      }
      shiftDeleteField("sd-confirm").disabled=true;
      appState.scheduleEntries=current.filter(row=>!selected.has(manualScheduleKey(row)));
      if(!await saveState()){shiftDeleteField("sd-confirm").disabled=false;return;}
      pendingShiftDeletes=[];
      closeModal("modal-shift-delete-confirm");
      refreshAllViews();
      if(!shiftDeleteField("modal-shift-batch-delete").classList.contains("hidden"))renderShiftBatchList();
      showToast("已刪除 "+matched.length+" 筆班務","success");
    });

      const examTooltip = document.getElementById('calendar-exam-tooltip');
      calGrid.addEventListener('click', e => {
        const addButton = e.target.closest('[data-cal-add-exam]');
        if (!addButton || !isAdminLike()) return;
        examTooltip.classList.add('hidden');
        openExamEditModal('', '', addButton.dataset.calAddExam);
      });
      function positionExamTooltip(x, y) {
        const left = Math.min(window.innerWidth - examTooltip.offsetWidth - 8, x + 12);
        const top = Math.min(window.innerHeight - examTooltip.offsetHeight - 8, y + 12);
        examTooltip.style.left = `${Math.max(8, left)}px`;
        examTooltip.style.top = `${Math.max(8, top)}px`;
      }
      function showExamTooltip(target, x, y) {
        const [statusLabel, date, label, traineeInfo] = target.dataset.calExamTip.split('|');
        const badgeCls = statusLabel === '已完成'
          ? 'bg-[#EEF3EF] text-[#2E5238]'
          : statusLabel === '已逾期'
            ? 'bg-[#FCF4F2] text-[#8C372C]'
            : 'bg-[#FAF3E8] text-[#7A5438]';
        examTooltip.innerHTML = `
          <div class="flex items-center justify-between gap-2">
            <span class="px-2 py-0.5 rounded-full text-[10px] font-semibold ${badgeCls}">${escapeHTML(statusLabel)}</span>
            <span class="font-mono text-[11px] text-[#7B7166]">${escapeHTML(date)}</span>
          </div>
          <div class="font-semibold text-[#2D2620]">${escapeHTML(label)}</div>
          <div class="text-[11px] text-[#5C534A]">學員：${escapeHTML(traineeInfo)}</div>
          ${renderEventNote(target.dataset.calExamNote)}`;
        examTooltip.classList.remove('hidden');
        positionExamTooltip(x, y);
      }
      calGrid.addEventListener('mouseover', e => {
        const target = e.target.closest('[data-cal-exam-tip]');
        if (target) showExamTooltip(target, e.clientX, e.clientY);
      });
      calGrid.addEventListener('focusin', e => {
        const target = e.target.closest('[data-cal-exam-tip]');
        if (!target || !target.matches(':focus-visible')) return;
        const rect = target.getBoundingClientRect();
        showExamTooltip(target, rect.left, rect.bottom);
      });
      calGrid.addEventListener('focusout', e => {
        if (e.target.closest('[data-cal-exam-tip]')) examTooltip.classList.add('hidden');
      });
      calGrid.addEventListener('mousemove', e => {
        if (!examTooltip.classList.contains('hidden')) positionExamTooltip(e.clientX, e.clientY);
      });
      calGrid.addEventListener('mouseout', e => {
        if (e.target.closest('[data-cal-exam-tip]')) {
          examTooltip.classList.add('hidden');
        }
      });

      document.getElementById('btn-open-schedule-exam').addEventListener('click', openBatchExamModal);
  document.getElementById("existing-exam-filter").addEventListener("change",()=>renderExistingExamBatch(true));
  for (const [id,checked] of [["btn-existing-exam-all",true],["btn-existing-exam-clear",false]]) {
    document.getElementById(id).addEventListener("click",()=>document.querySelectorAll("#existing-exam-checklist input").forEach(c=>{c.checked=checked;}));
  }
  document.getElementById("form-exam-status-batch").addEventListener("submit",async e=>{
    e.preventDefault();
    if (!isAdminLike()) return;
    const selected=[...document.querySelectorAll("#existing-exam-checklist input:checked")];
    if (!selected.length) { showToast("請勾選需要修改的行程。","error"); return; }
    const completed=document.getElementById("existing-exam-status").value==="true";
    const events=selected.map(c=>{
      const t=appState.trainees.find(t=>t.id===c.dataset.existingExam);
      return t && !isHistoryTraineeStatus(t.status) ? t.exams?.[c.dataset.eventKey] : null;
    });
    if(events.some(ex=>!ex)) { showToast("行程已變更，請重新開啟後再操作。","error"); return; }
    events.forEach(ex=>{ex.completed=completed;});
    if(!await saveState()) return;
    refreshAllViews();
    renderExistingExamBatch();
    showToast("已批次更新 "+events.length+" 筆行程狀態","success");
  });
      document.getElementById('ee-exam-preset').addEventListener('change', e => {
        document.getElementById('ee-custom-label-wrap').classList.toggle('hidden', !e.target.value.startsWith('custom|'));
      });
      document.getElementById('btn-ee-status-pill').addEventListener('click', e => {
        const cur = e.currentTarget.dataset.completed === 'true';
        setExamStatusPill(!cur);
      });
      document.getElementById('form-exam-edit').addEventListener('submit', async e => {
        e.preventDefault();
        if (!isAdminLike()) return;
        const traineeId = document.getElementById('ee-trainee-select').value;
        const tr = appState.trainees.find(t => t.id === traineeId);
        if (!tr) return;
        const presetVal = document.getElementById('ee-exam-preset').value;
        const [rawKey, rawLabel] = presetVal.split('|');
        const label = rawKey === 'custom'
          ? (document.getElementById('ee-custom-label').value.trim() || '自訂行程')
          : rawLabel;
        const origKey = document.getElementById("ee-orig-key").value;
    const origTraineeId = document.getElementById("ee-orig-key").dataset.traineeId;
    const original = origKey ? appState.trainees.find(t=>t.id===origTraineeId) : null;
    if (isTraineeLocked(tr) || (origKey && (!original?.exams?.[origKey] || isTraineeLocked(original)))) return;
    const date = document.getElementById("ee-date").value;
    const duplicate = matchingExamKey(tr.exams,rawKey,label,date,original===tr?origKey:"");
    if (duplicate) { showToast("同一學員於此日期已有相同行程，請編輯原行程。","error"); return; }
    const key = original===tr && examTypeKey(origKey)===rawKey ? origKey : newExamKey(rawKey);
    if (original && (original!==tr || origKey!==key)) delete original.exams[origKey];
    tr.exams = tr.exams || {};
    tr.exams[key] = {
          label,
          date: document.getElementById('ee-date').value,
          note: document.getElementById('ee-note').value.trim(),
          completed: document.getElementById('btn-ee-status-pill').dataset.completed === 'true'
        };
        if (!await saveState()) return;
        closeModal('modal-exam-edit');
        refreshAllViews();
        if (!document.getElementById('modal-trainee-detail').classList.contains('hidden')) {
          openTraineeDetailModal(uiState.selectedTraineeId);
        }
        showToast('行程排程已儲存', 'success');
      });

      document.getElementById('btn-ee-delete').addEventListener('click', async () => {
        if (!isAdminLike()) return;
        const traineeId = document.getElementById("ee-orig-key").dataset.traineeId;
        const origKey = document.getElementById('ee-orig-key').value;
        const tr = appState.trainees.find(t => t.id === traineeId);
        const event = tr?.exams?.[origKey];
        if (event && window.confirm(`確定刪除「${tr.name}」的行程「${event.label}」？`)) {
          delete tr.exams[origKey];
          if (!await saveState()) return;
          closeModal('modal-exam-edit');
          refreshAllViews();
          showToast('已刪除此行程', 'info');
        }
      });

      document.getElementById('btn-batch-select-all').addEventListener('click', () => {
        document.querySelectorAll('#batch-trainees-checklist input[type="checkbox"]').forEach(c => { c.checked = true; });
      });
      document.getElementById('btn-batch-clear-all').addEventListener('click', () => {
        document.querySelectorAll('#batch-trainees-checklist input[type="checkbox"]').forEach(c => { c.checked = false; });
      });
      document.getElementById('form-exam-batch').addEventListener('submit', async e => {
        e.preventDefault();
        if (!isAdminLike()) return;
        const selectedTraineeIds = [...document.querySelectorAll('#batch-trainees-checklist input:checked')].map(c => c.value);
        if (!selectedTraineeIds.length) {
          showToast('請至少勾選一位學員', 'error');
          return;
        }
        const selectedItems = [...e.currentTarget.querySelectorAll('[data-batch-item]:checked')];
        if (!selectedItems.length) {
          showToast('請至少勾選一個行程項目。', 'error');
          return;
        }
        const missingDate = selectedItems.map(item => e.currentTarget.querySelector(`[data-batch-date="${item.dataset.batchItem}"]`))
          .find(input => !input.value);
        if (missingDate) {
          showToast('請為每個勾選的行程指定日期。', 'error');
          missingDate.focus();
          return;
        }
        const batchNote = document.getElementById('batch-event-note').value.trim();
        let appliedCount = 0;
        selectedItems.forEach(chk => {
          const itemKey = chk.dataset.batchItem;
          const dateVal = document.querySelector(`[data-batch-date="${itemKey}"]`)?.value;
          if (!dateVal) return;
          const label = itemKey === 'custom'
            ? (document.getElementById('batch-custom-label').value.trim() || '自訂行程')
            : chk.dataset.batchLabel;
          selectedTraineeIds.forEach(tid=>{
        const tr=appState.trainees.find(t=>t.id===tid);
        if (!tr || isHistoryTraineeStatus(tr.status)) return;
        tr.exams=tr.exams||{};
        const saveKey=matchingExamKey(tr.exams,itemKey,label,dateVal)||newExamKey(itemKey);
            tr.exams[saveKey] = {
              label, date: dateVal,
              note: batchNote || tr.exams[saveKey]?.note || '',
              completed: Boolean(tr.exams[saveKey]?.completed)
            };
            appliedCount++;
          });
        });
        if (!appliedCount) {
          showToast('請勾選行程項目並指定日期', 'error');
          return;
        }
        if (!await saveState()) return;
        refreshAllViews();
    renderExistingExamBatch(true);
        showToast(`已批次套用 ${appliedCount} 筆行程`, 'success');
      });

      const scheduleMonthInput = document.getElementById('si-year-month');
      const scheduleMonthYear = document.getElementById('si-month-year');
      const scheduleMonthSelect = document.getElementById('si-month-number');
      const scheduleMonthSteps = [...document.querySelectorAll('[data-si-month-step]')];
      scheduleMonthYear.replaceChildren(...Array.from(calendarYearSelect.options, option => option.cloneNode(true)));
      scheduleMonthSelect.replaceChildren(...Array.from(calendarMonthSelect.options, option => option.cloneNode(true)));

      function setScheduleMonth(year, month) {
        const value = `${year}-${String(month + 1).padStart(2, '0')}`;
        const changed = scheduleMonthInput.value !== value;
        scheduleMonthInput.value = value;
        scheduleMonthYear.value = year;
        scheduleMonthSelect.value = month;
        scheduleMonthSteps[0].disabled = year === CALENDAR_FIRST_YEAR && month === 0;
        scheduleMonthSteps[1].disabled = year === CALENDAR_LAST_YEAR && month === 11;
        if (changed) scheduleMonthInput.dispatchEvent(new Event('input', { bubbles: true }));
      }

      for (const select of [scheduleMonthYear, scheduleMonthSelect]) {
        select.addEventListener('change', () => {
          setScheduleMonth(Number(scheduleMonthYear.value), Number(scheduleMonthSelect.value));
        });
      }
      scheduleMonthSteps.forEach(button => {
        button.addEventListener('click', () => {
          const date = new Date(Number(scheduleMonthYear.value), Number(scheduleMonthSelect.value) + Number(button.dataset.siMonthStep), 1);
          setScheduleMonth(date.getFullYear(), date.getMonth());
          if (button.disabled) scheduleMonthSelect.focus();
        });
      });

      document.getElementById('btn-open-schedule-import').addEventListener('click', () => {
        if (!isAdminLike()) return;
        setScheduleMonth(uiState.calendarYear, uiState.calendarMonth);
        document.getElementById('si-paste-area').value = '';
        document.getElementById('si-preview-box').classList.add('hidden');
        document.getElementById('btn-apply-schedule').disabled = true;
        parsedScheduleBuffer = [];
        openModal('modal-schedule-import');
      });

      async function extractScheduleTable() {
        const header = [...document.querySelectorAll('table tr')].find(row =>
          row.cells[0]?.innerText.trim() === '日期' &&
          [...row.cells].some(cell => /^(TT|NT)\d+$/.test(cell.innerText.trim()))
        );
        if (!header) {
          console.warn('找不到班表欄首。請先開啟要匯入的月份。');
          return;
        }
        const rows = [...header.closest('table').rows];
        const text = rows.slice(rows.indexOf(header)).map(row =>
          [...row.cells].map(cell => cell.innerText.replace(/\s+/g, ' ').trim()).join('\t')
        ).join('\n');
        const copied = () => console.info('班表已複製，請回到 OJT 系統貼上並解析。');
        try {
          if (typeof copy === 'function') await copy(text);
          else await navigator.clipboard.writeText(text);
          copied();
          return;
        } catch {}

        const dialog = document.createElement('dialog');
        const guide = document.createElement('p');
        guide.textContent = '請複製下列已選取的班表內容，再回到 OJT 系統貼上。';
        const field = document.createElement('textarea');
        field.value = text;
        field.readOnly = true;
        field.rows = 8;
        field.style.width = 'min(70vw, 60rem)';
        field.setAttribute('aria-label', '擷取的班表');
        const dismiss = document.createElement('button');
        dismiss.textContent = '關閉';
        dismiss.addEventListener('click', () => dialog.close());
        dialog.addEventListener('close', () => dialog.remove(), { once: true });
        dialog.append(guide, field, document.createElement('br'), dismiss);
        document.body.append(dialog);
        dialog.showModal();
        field.select();
        try {
          if (document.execCommand('copy')) {
            dialog.close();
            copied();
          }
        } catch {}
      }

      document.getElementById('btn-copy-schedule-extractor').addEventListener('click', async () => {
        const code = `(${extractScheduleTable.toString()})();`;
        try {
          if (!navigator.clipboard) throw new Error('Clipboard unavailable');
          await navigator.clipboard.writeText(code);
          showToast('已複製擷取程式碼', 'success');
        } catch {
          const fallback = window.prompt('請複製下列班表擷取程式碼', code);
          if (fallback === null) return;
        }
      });

      ['si-paste-area', 'si-year-month'].forEach(id => {
        document.getElementById(id).addEventListener('input', () => {
          parsedScheduleBuffer = [];
          document.getElementById('si-preview-box').classList.add('hidden');
          document.getElementById('btn-apply-schedule').disabled = true;
        });
      });

      document.getElementById('btn-parse-schedule').addEventListener('click', () => {
        const ym = document.getElementById('si-year-month').value || taipeiDateISO().slice(0, 7);
        const raw = document.getElementById('si-paste-area').value;
        parsedScheduleBuffer = parseScheduleText(raw, ym);
        const box = document.getElementById('si-preview-box');
        box.classList.remove('hidden');
        document.getElementById('si-preview-summary').textContent = `共解析出 ${parsedScheduleBuffer.length} 筆訓練班務`;
        document.getElementById('si-preview-list').innerHTML = parsedScheduleBuffer.map(e =>
          `<div>${escapeHTML(e.date)} — <span class="font-mono font-semibold">${escapeHTML(e.shiftCode)}</span> 學員：${escapeHTML(e.traineeInitials)}${e.instructorInitials ? ' / 教官：' + escapeHTML(e.instructorInitials) : ''}</div>`
        ).join('') || '<div class="text-[#8C372C]">未偵測到有效班別資料。請保留「日期」與 TT／NT 欄首及空白欄位，並確認目標月份。</div>';
        document.getElementById('btn-apply-schedule').disabled = parsedScheduleBuffer.length === 0;
      });

      document.getElementById('btn-apply-schedule').addEventListener('click', async () => {
        if (!isAdminLike()) return;
        if (!parsedScheduleBuffer.length) return;
        appState.scheduleEntries = appState.scheduleEntries || [];
        parsedScheduleBuffer.forEach(item => {
          const dupIdx = appState.scheduleEntries.findIndex(e =>
            e.date === item.date && e.shiftCode === item.shiftCode && e.traineeInitials === item.traineeInitials
          );
          if (dupIdx >= 0) appState.scheduleEntries[dupIdx] = item;
          else appState.scheduleEntries.push(item);
        });
        if (!await saveState()) return;
        closeModal('modal-schedule-import');
        refreshAllViews();
        const imported = parsedScheduleBuffer.length;
        const [year, month] = document.getElementById('si-year-month').value.split('-').map(Number);
        if (year && month) {
          uiState.calendarYear = year;
          uiState.calendarMonth = month - 1;
        }
        uiState.calendarTraineeFilter = 'ALL';
        uiState.showShiftLayer = true;
        document.getElementById('chk-cal-show-shifts').checked = true;
        uiState.calendarCollapsed = false;
        updateCalendarCollapseUI();
        renderMergedCalendar();
        showToast(`已成功帶入 ${imported} 筆班表`, 'success');
      });



    // Manual shifts use the same schedule entry identity as imported shifts.
    function manualScheduleKey(entry) {
      return JSON.stringify([entry.date,entry.shiftCode,entry.traineeInitials]);
    }
    function manualScheduleDates(start,end) {
      end=end||start;
      if(!start||!validTrainingPeriod(start,end))return [];
      const first=Date.parse(start),last=Date.parse(end),day=86400000;
      if((last-first)/day>=366)return [];
      return Array.from({length:(last-first)/day+1},(_,i)=>new Date(first+i*day).toISOString().slice(0,10));
    }
    let manualScheduleBuffer=[];
    const manualField=id=>document.getElementById(id);
    function renderManualSchedule(){
      const count=manualScheduleBuffer.length;
      manualField('sm-summary').textContent='待新增 '+count+' 筆';
      manualField('btn-sm-save').disabled=!count||saving;
      manualField('btn-sm-clear').disabled=!count||saving;
      manualField('sm-list').innerHTML=manualScheduleBuffer.map((entry,index)=>
        '<div class="flex items-center justify-between gap-2 py-1.5 border-b border-[#EFECE5]"><span>'+
        escapeHTML(entry.date)+' ・ '+escapeHTML(entry.shiftCode)+' ・ '+escapeHTML(entry.traineeInitials)+' / '+escapeHTML(entry.instructorInitials||'—')+
        '</span><button type="button" class="text-[#7B7166] px-2" data-sm-remove="'+index+'" aria-label="移除此筆班務">✕</button></div>'
      ).join('')||'<p class="text-[#7B7166] py-2">尚無待新增班務</p>';
    }
    function manualSchedulePeople(){
      return {
        trainees:appState.trainees.filter(t=>!isHistoryTraineeStatus(t.status)).sort(compareInstructorCohorts),
        instructors:appState.instructors.filter(i=>i.status!=='調職').sort(compareInstructorCohorts)
      };
    }
    function resetManualSchedule(){
      manualScheduleBuffer=[];
      const today=taipeiDateISO(),month=String(uiState.calendarYear)+'-'+String(uiState.calendarMonth+1).padStart(2,'0');
      manualField('sm-date-start').value=today.startsWith(month)?today:month+'-01';
      manualField('sm-date-end').value='';
      const people=manualSchedulePeople();
      const shifts=[...getShiftHoursMap().keys()].filter(Boolean).sort((a,b)=>calendarShiftGroup(a)-calendarShiftGroup(b)||a.localeCompare(b,'en',{numeric:true}));
      manualField('sm-shift').replaceChildren(new Option('請選擇班別',''),...shifts.map(code=>new Option(code,code)));
      manualField('sm-trainee').replaceChildren(new Option('請選擇學員',''),...people.trainees.map(p=>new Option(p.initials+' '+p.name,p.initials)));
      manualField('sm-instructor').replaceChildren(new Option('未指定教官',''),...people.instructors.map(p=>new Option(p.initials+' '+p.name,p.initials)));
      renderManualSchedule();
    }
    manualField('btn-open-schedule-import').addEventListener('click',()=>{if(isAdminLike())resetManualSchedule();});
    manualField('btn-sm-queue').addEventListener('click',()=>{
      if(!isAdminLike()||saving)return;
      const dateStart=manualField('sm-date-start').value,dateEnd=manualField('sm-date-end').value;
      const dates=manualScheduleDates(dateStart,dateEnd);
      const shiftCode=manualField('sm-shift').value,traineeInitials=manualField('sm-trainee').value,instructorInitials=manualField('sm-instructor').value;
      if(!dates.length){showToast('請輸入有效日期（每次最多366天）','error');return;}
      if(!shiftCode||!getShiftHoursMap().has(shiftCode)||!traineeInitials){showToast('請選擇班別及學員','error');return;}
      const existing=new Set([...(appState.scheduleEntries||[]),...manualScheduleBuffer].map(manualScheduleKey));
      let added=0;
      for(const date of dates){
        const entry={date,shiftCode,traineeInitials,instructorInitials};
        const key=manualScheduleKey(entry);
        if(existing.has(key))continue;
        existing.add(key);manualScheduleBuffer.push(entry);added++;
      }
      renderManualSchedule();
      const skipped=dates.length-added;
      showToast('已加入 '+added+' 筆'+(skipped?'；略過重複 '+skipped+' 筆':''),added?'success':'info');
    });
    manualField('sm-list').addEventListener('click',event=>{
      const button=event.target.closest('[data-sm-remove]');
      if(!button||saving)return;
      manualScheduleBuffer.splice(Number(button.dataset.smRemove),1);renderManualSchedule();
    });
    manualField('btn-sm-clear').addEventListener('click',()=>{if(!saving){manualScheduleBuffer=[];renderManualSchedule();}});
    manualField('btn-sm-save').addEventListener('click',async()=>{
      if(!isAdminLike()||saving||!manualScheduleBuffer.length)return;
      const people=manualSchedulePeople(),shifts=getShiftHoursMap();
      if(manualScheduleBuffer.some(entry=>!shifts.has(entry.shiftCode)||
        !people.trainees.some(p=>p.initials===entry.traineeInitials)||
        (entry.instructorInitials&&!people.instructors.some(p=>p.initials===entry.instructorInitials)))){
        showToast('名冊或班別設定已變更，請重新選擇班務','error');return;
      }
      const existing=new Set((appState.scheduleEntries||[]).map(manualScheduleKey));
      const rows=manualScheduleBuffer.filter(entry=>!existing.has(manualScheduleKey(entry)));
      if(!rows.length){showToast('待新增班務均已存在，未修改班表','info');return;}
      appState.scheduleEntries=[...(appState.scheduleEntries||[]),...rows];
      manualField('btn-sm-save').disabled=true;
      const ok=await saveState();
      if(!ok){renderManualSchedule();return;}
      const first=rows.map(row=>row.date).sort()[0];
      const [year,month]=first.split('-').map(Number);
      uiState.calendarYear=year;uiState.calendarMonth=month-1;
      uiState.calendarTraineeFilter='ALL';uiState.showShiftLayer=true;
      manualField('chk-cal-show-shifts').checked=true;
      uiState.calendarCollapsed=false;
      manualScheduleBuffer=[];
      closeModal('modal-schedule-import');
      refreshAllViews();updateCalendarCollapseUI();renderMergedCalendar();
      showToast('已新增 '+rows.length+' 筆班務','success');
    });

      document.getElementById('search-instructors').addEventListener('input', () => renderInstructorRoster(false));
      document.getElementById('search-instructor-history').addEventListener('input', () => renderInstructorRoster(true));
      document.getElementById('filter-trainee-cohort').addEventListener('change', renderTraineesGrid);
    document.getElementById("trainee-roster-header").addEventListener("click",e=>{
  if(e.target.closest("select, input, a, button:not(#trainee-roster-toggle)"))return;
  uiState.traineeRosterCollapsed=!uiState.traineeRosterCollapsed;
  updateTraineeRosterCollapse();
});
    document.getElementById("trainee-receipt-header").addEventListener("click",e=>{
  if(e.target.closest("select, input, a, button:not(#trainee-receipt-toggle)"))return;
  uiState.traineeReceiptCollapsed=!uiState.traineeReceiptCollapsed;
  updateTraineeReceiptCollapse();
});
    document.getElementById("trainee-receipt-list").addEventListener("click",e=>{
  const node=e.target.closest("[data-receipt-trainee][data-receipt-week]");
  if(node)openReceiptWeek(node.dataset.receiptTrainee,Number(node.dataset.receiptWeek));
});
document.getElementById("cv-receipt-record").addEventListener("change",e=>{
  const bar=document.getElementById("cv-receipt-tools");
  openReceiptWeek(bar.dataset.traineeId,Number(bar.dataset.week),e.target.value);
});
document.getElementById("cv-receipt-check").addEventListener("change",async e=>{
  const box=e.target,bar=document.getElementById("cv-receipt-tools");
  if(!isAdminLike()||saving||authenticating||bar.classList.contains("hidden")){box.checked=!box.checked;return;}
  const trainee=appState.trainees.find(t=>t.id===bar.dataset.traineeId&&!isHistoryTraineeStatus(t.status)&&canViewTrainee(t));
  if(!trainee){box.checked=!box.checked;return;}
  const week=Number(bar.dataset.week),info=getTraineeReceiptProgress(trainee);
  if(info.key!==bar.dataset.scope||!Number.isInteger(week)||week<1||week>info.weeks){box.checked=!box.checked;return;}
  if(box.checked)info.checked.add(week);else info.checked.delete(week);
  trainee.trainingCycles={...trainee.trainingCycles,receiptWeeksByScope:{...trainee.trainingCycles?.receiptWeeksByScope,[info.key]:[...info.checked].sort((a,b)=>a-b)}};
  box.disabled=true;
  const ok=await saveState();
  renderTraineesGrid();
  const fresh=appState.trainees.find(t=>t.id===bar.dataset.traineeId);
  if(fresh&&canViewTrainee(fresh)&&bar.dataset.scope===getTraineeReceiptProgress(fresh).key){
    const displayedWeek=Number(bar.dataset.week);
    if(Number.isInteger(displayedWeek))box.checked=getTraineeReceiptProgress(fresh).checked.has(displayedWeek);
  }
  box.disabled=!isAdminLike();
  if(ok)showToast("收回進度已儲存","success");
});
      document.getElementById('trainees-grid').addEventListener('change', async e => {
        const select = e.target.closest('[data-trainee-card-status]');
        if (!select || !isAdminLike()) return;
        const id = select.closest('[data-open-trainee]').dataset.openTrainee;
        const trainee = appState.trainees.find(t => t.id === id);
        if (!trainee || isHistoryTraineeStatus(trainee.status) || !TRAINEE_STATUSES.includes(select.value)) return;
        const status = select.value;
        const previous = traineeStatusLabel(trainee.status);
        select.value = previous;
        if (status === previous || !confirmStatusChange(trainee.name, status)) return;
        if (!changeTraineeStatus(trainee, status)) return;
        if (!await saveState()) return;
        refreshAllViews();
        showToast(`學員狀態已更新為「${traineeStatusLabel(trainee.status)}」`, 'success');
      });
      document.getElementById('history-grid').addEventListener('change', e => {
        const select = e.target.closest('[data-trainee-card-status]');
        if (!select || !isAdminLike()) return;
        const id = select.closest('[data-open-trainee]').dataset.openTrainee;
        const trainee = appState.trainees.find(t => t.id === id);
        if (!trainee || !isHistoryTraineeStatus(trainee.status)) return;
        const status = select.value;
        select.value = traineeStatusLabel(trainee.status);
        if (!TRAINEE_STATUSES.includes(status) || status === select.value) return;

        pendingHistoricalTraineeStatus = { id, status };
        document.getElementById('uh-prompt').textContent =
          `請輸入目前登入的管理者或台長密碼，將「${trainee.name}」的狀態改為「${traineeStatusLabel(status)}」。`;
        const password = document.getElementById('uh-password');
        password.value = '';
        openModal('modal-unlock-history');
        password.focus();
      });
      document.getElementById('btn-add-trainee').addEventListener('click', () => {
        if (!isAdminLike()) return;
        document.getElementById('tf-title').textContent = '新增受訓學員';
        document.getElementById('form-trainee').reset();
        document.getElementById('tf-id').value = '';
        document.getElementById('tf-status').value = '職前訓練';
        openModal('modal-trainee-form');
      });

      document.getElementById('btn-edit-trainee-profile').addEventListener('click', () => {
        if (!isAdminLike()) return;
        const tr = appState.trainees.find(t => t.id === uiState.selectedTraineeId);
        if (!tr) return;
        document.getElementById('tf-title').textContent = '編輯學員基本資料';
        document.getElementById('tf-id').value = tr.id;
        document.getElementById('tf-initials').value = tr.initials;
        document.getElementById('tf-name').value = tr.name;
        document.getElementById('tf-training-start').value = tr.trainingStart || '';
        document.getElementById('tf-training-end').value = tr.trainingEnd || '';
    document.getElementById("tf-target-hours").value = targetTrainingHours(tr) ?? "";
        document.getElementById('tf-exam-year').value = tr.examYear;
        document.getElementById('tf-cohort').value = tr.cohort;
        document.getElementById('tf-status').value = traineeStatusLabel(tr.status);
        document.getElementById('tf-note').value = tr.note || '';
        openModal('modal-trainee-form');
      });

      document.getElementById('form-trainee').addEventListener('submit', async e => {
        e.preventDefault();
        if (!isAdminLike()) return;
        const id = document.getElementById('tf-id').value;
        const initials = document.getElementById('tf-initials').value.trim().toUpperCase();
        const name = document.getElementById('tf-name').value.trim();
        const examYear = document.getElementById('tf-exam-year').value.trim();
        const cohort = document.getElementById('tf-cohort').value.trim();
        const status = document.getElementById('tf-status').value;
        if (!TRAINEE_STATUSES.includes(status)) return;
        const note = document.getElementById('tf-note').value.trim();
        const trainingStart = document.getElementById('tf-training-start').value;
        const trainingEnd = document.getElementById('tf-training-end').value;
    const targetRaw = document.getElementById("tf-target-hours").value;
    const targetHours = targetRaw === "" ? null : Number(targetRaw);
    if(targetHours !== null && (!Number.isFinite(targetHours)||targetHours<0.1||targetHours>100000)){showToast("請輸入有效的訓練總時數。","error");return;}
        if (!validTrainingPeriod(trainingStart, trainingEnd)) {
          showToast('請填寫完整的訓練期程，結束日期須等於或晚於起始日期。', 'error');
          return;
        }

        if (id) {
          const tr = appState.trainees.find(t => t.id === id);
          if (tr) {
            if (status !== traineeStatusLabel(tr.status) &&
                !confirmStatusChange(tr.name, traineeStatusLabel(status))) return;
            if (!changeTraineeStatus(tr, status)) return;
            Object.assign(tr, { initials, name, examYear, cohort, note, trainingStart, trainingEnd });
        if(targetHours!==null || tr.trainingCycles?.targetHours!=null) tr.trainingCycles={...tr.trainingCycles,targetHours};
          }
        } else {
          const newId = crypto.randomUUID();
          appState.trainees.push({
            id: newId,
            initials,
            name,
            examYear,
            cohort,
            status,
            note,
            trainingStart,
            trainingEnd,
        ...(targetHours===null?{}:{trainingCycles:{targetHours}}),
            assignments: [],
            exams: {},
            counselingRecords: []
          });
        }
        if (!await saveState()) return;
        closeModal('modal-trainee-form');
        refreshAllViews();
        if (id && !document.getElementById('modal-trainee-detail').classList.contains('hidden')) {
          openTraineeDetailModal(id);
        }
        showToast('學員資料已儲存', 'success');
      });

      document.getElementById('btn-unlock-history').addEventListener('click', () => {
        if (!isAdminLike()) return;
        pendingHistoricalTraineeStatus = null;
        document.getElementById('uh-prompt').textContent = '請輸入目前登入的管理者或台長密碼以解除鎖定。';
        document.getElementById('uh-password').value = '';
        openModal('modal-unlock-history');
        document.getElementById('uh-password').focus();
      });

      document.getElementById('form-unlock-history').addEventListener('submit', async e => {
        e.preventDefault();
        if (!isAdminLike()) return;
        const field = document.getElementById('uh-password');
        const pending = pendingHistoricalTraineeStatus;
        const traineeId = pending?.id || uiState.selectedTraineeId;
        if (!traineeId) return;
        const password = field.value;
        field.value = '';
        authenticating = true;
        try {
          await backend.securedAction('unlock-archive', { traineeId, password });
          closeModal('modal-unlock-history');
          if (pending) {
            const trainee = appState.trainees.find(t => t.id === traineeId);
            if (!trainee) return;
            if (!changeTraineeStatus(trainee, pending.status)) {
              await backend.securedAction('lock-archive', { traineeId }).catch(() => {});
              return;
            }
            if (!await saveState()) return;
            await backend.securedAction('lock-archive', { traineeId }).catch(() => {});
            refreshAllViews();
            showToast('學員狀態已更新', 'success');
          } else {
            uiState.historyUnlocked = true;
            openTraineeDetailModal(traineeId);
            showToast('歷史學員資料已解鎖五分鐘', 'success');
          }
        } catch (error) {
          showToast(error.message, 'error');
        } finally {
          authenticating = false;
        }
      });

      document.getElementById('btn-restart-training-round').addEventListener('click', async event => {
        const button = event.currentTarget;
        if (button.hidden || saving || !isAdministrator()) return;
        const trainee = appState.trainees.find(item => item.id === uiState.selectedTraineeId);
        if (!trainee || !canViewTrainee(trainee) || isTraineeLocked(trainee)) return;
        const { current, history } = traineeDetailTrainings(trainee);
        const group = [current, ...history].find(item => item?.key === button.dataset.trainingKey);
        if (!group || !TRAINING_TYPES.includes(group.type)) return;

        const label = trainingRoundLabel(group.type, group.round);
        const warning = `確定刪除「${trainee.name}」的${label}，並重啟${group.type}？\n\n`
          + '此操作會永久刪除該次訓練的輔導紀錄、長官批示及雲端草稿。'
          + '同類型後續次別會往前遞補。';
        if (!window.confirm(warning)) return;

        saving = true;
        button.disabled = true;
        try {
          const latest = trainingCycle(trainee, group.type).round;
          const round = await backend.restartTrainingRound(trainee.id, group.type, group.round, latest,
            trainee.trainingCycles?.roundRevision || null);
          try {
            await reloadAccountTable();
            uiState.detailTrainingKey = detailTrainingKey(group.type, Math.min(group.round, round));
            uiState.historyUnlocked = false;
            switchTab('trainees');
            openTraineeDetailModal(trainee.id);
            showToast('已刪除所選次別並重啟同類訓練。', 'success');
          } catch {
            showToast('已重啟訓練，請重新登入以更新畫面。', 'info');
          }
        } catch (error) {
          showToast(error.message, 'error');
        } finally {
          button.disabled = false;
          saving = false;
        }
      });

      document.getElementById('td-info-cards').addEventListener('click', event => {
        const button = event.target.closest('[data-detail-training]');
        if (!button) return;
        const trainee = appState.trainees.find(item => item.id === uiState.selectedTraineeId);
        if (!canViewTrainee(trainee)) return;
        uiState.detailTrainingKey = button.dataset.detailTraining;
        renderTraineeRecordsList(trainee, isTraineeLocked(trainee));
      });

      document.getElementById('btn-new-counseling').addEventListener('click', () => {
        openCounselingFormModal(uiState.selectedTraineeId);
      });

      const counselingForm = document.getElementById('form-counseling');
      for (const type of ['input', 'change']) counselingForm.addEventListener(type, scheduleCounselingDraft);
      document.getElementById('cf-draft-retry').addEventListener('click', () => {
        const draft = counselingDraft;
        if (draft?.loaded) void syncCounselingDraft(draft);
        else if (draft) void loadCounselingDraft(draft);
      });
      window.addEventListener('online', () => {
        const draft = counselingDraft;
        if (draft?.loaded) void syncCounselingDraft(draft);
        else if (draft) void loadCounselingDraft(draft);
      });
      document.addEventListener('visibilitychange', () => {
        if (document.hidden && counselingDraft?.loaded) void syncCounselingDraft();
      });
      window.addEventListener('beforeunload', event => {
        if (counselingDraft?.loaded && counselingDraft.synced !== JSON.stringify(snapshotCounselingForm())) {
          event.preventDefault();
          event.returnValue = '';
        }
      });

      function updateCounselingPlacement(typeChanged) {
        const draft = counselingDraft;
        if (!draft) return;
        const trainee = appState.trainees.find(t => t.id === draft.traineeId);
        const type = currentCounselingType();
        const classified = TRAINING_TYPES.includes(type);
        document.getElementById('cf-training-round-group').classList.toggle('hidden', !draft.canReassign || !classified);
        if (draft.canReassign && classified) {
          if (typeChanged) showCounselingRoundOptions(draft, trainee, type);
          else draft.trainingRound = Number(document.getElementById('cf-training-round').value);
        }
        showCounselingFormVersion(draft, type);
        if (!classified) return;
        const original = (trainee.counselingRecords || []).find(record => record.id === draft.recordId);
        const samePlacement = original && trainingTypeForRecord(original) === type
          && trainingRound(original.trainingRound) === draft.trainingRound;
        document.getElementById('cf-week').value = samePlacement ? original.week : nextTrainingWeek(trainee, type, draft.trainingRound, draft.recordId);
        const priorPeriod = original && trainingTotals(trainee, trainingTypeForRecord(original), trainingRound(original.trainingRound))
          .find(entry => entry.record.id === original.id)?.periodHours;
        syncCounselingTrainingWeek();
        updateCounselingHoursPreview(priorPeriod);
      }
      document.getElementById('cf-training-type').addEventListener('change', () => updateCounselingPlacement(true));
      document.getElementById('cf-training-round').addEventListener('change', () => updateCounselingPlacement(false));
      document.getElementById('cf-week').addEventListener('change', updateCounselingHoursPreview);
      for (const id of ['cf-date-start', 'cf-date-end']) {
        const field = document.getElementById(id);
        field.addEventListener('input', syncCounselingAssignmentWeek);
        field.addEventListener('change', () => {
          syncCounselingAssignmentWeek();
          syncCounselingTrainingWeek();
          updateCounselingHoursPreview();
        });
      }
      document.getElementById('cf-assignment-week').addEventListener('change', event => {
        if (!event.target.value) return;
        const [start, end] = event.target.value.split('|');
        document.getElementById('cf-date-start').value = start;
        document.getElementById('cf-date-end').value = end;
        syncCounselingAssignmentWeek();
        syncCounselingTrainingWeek();
        updateCounselingHoursPreview();
      });
      document.getElementById('btn-cf-recalc-hours').addEventListener('click', () => {
        updateCounselingHoursPreview();
        scheduleCounselingDraft();
      });
      for (const eventType of ['input', 'change']) {
        document.getElementById('cf-instructor-initials').addEventListener(eventType, () => {
          updateCounselingHeaderInstructor();
          updateCounselingAssignmentWeeks();
        });
      }

      document.querySelectorAll('[data-counseling-scroll]').forEach(button => {
        button.addEventListener('click', () => {
          const scrollArea = document.getElementById(button.getAttribute('aria-controls'));
          scrollArea.scrollTo({ top: button.dataset.counselingScroll === 'top' ? 0 : scrollArea.scrollHeight });
        });
      });

      document.getElementById('btn-cf-all-b').addEventListener('click', () => {
        document.querySelectorAll('#cf-competencies-container input[type="radio"][value="B"]').forEach(r => { r.checked = true; });
        document.querySelectorAll('[data-behavior-comment-wrap]').forEach(w => w.classList.add('hidden'));
        document.querySelectorAll('[data-behavior-comment]').forEach(syncCounselingCommentToSummary);
        scheduleCounselingDraft();
      });
      document.getElementById('btn-cf-all-clear').addEventListener('click', () => {
        document.querySelectorAll('#cf-competencies-container input[type="radio"]').forEach(r => { r.checked = false; });
        document.querySelectorAll('[data-behavior-comment-wrap]').forEach(w => w.classList.add('hidden'));
        document.querySelectorAll('[data-behavior-comment]').forEach(syncCounselingCommentToSummary);
        scheduleCounselingDraft();
      });

      document.getElementById('cf-competencies-container').addEventListener('change', e => {
        if (e.target.matches('input[type="radio"]')) {
          const behId = e.target.name.replace('grade_', '');
          const wrap = document.querySelector(`[data-behavior-comment-wrap="${behId}"]`);
          if (wrap) {
            wrap.classList.toggle('hidden', e.target.value !== 'C' && e.target.value !== 'D');
            syncCounselingCommentToSummary(wrap.querySelector('[data-behavior-comment]'));
          }
        } else if (e.target.matches('[data-behavior-comment]')) {
          syncCounselingCommentToSummary(e.target);
        }
      });

      counselingForm.addEventListener('submit', async e => {
        e.preventDefault();
        const draft = counselingDraft;
        if (!draft?.loaded || counselingForm.inert || saving) return;
        const traineeId = document.getElementById('cf-trainee-id').value;
        const recordId = document.getElementById('cf-record-id').value;
        const tr = appState.trainees.find(t => t.id === traineeId);
        const existing = tr?.counselingRecords?.find(r => r.id === recordId);
        if ((recordId && !existing) || !canWriteCounselingRecord(tr, existing)) return;

        const ratings = {};
        COMPETENCY_SCHEMA.forEach(comp => {
          comp.behaviors.forEach(beh => {
            const checked = document.querySelector(`input[name="grade_${beh.id}"]:checked`);
            const grade = checked ? checked.value : '';
            const comment = (document.querySelector(`[data-behavior-comment="${beh.id}"]`)?.value || '').trim();
            ratings[beh.id] = { grade, comment };
          });
        });

        const type = currentCounselingType();
        if (!TRAINING_TYPES.includes(type)) return;
        const candidate = counselorWeekInputs(draft, type);
        const { dateStart, dateEnd, week } = candidate;
        const moved = existing && (trainingTypeForRecord(existing) !== type
          || trainingRound(existing.trainingRound) !== draft.trainingRound);
        const weekChanged = !existing || existing.week !== week || moved;
        if (weekChanged && trainingTotals(tr, type, draft.trainingRound).some(({ record }) => record.week === week && record.id !== recordId)) {
          showToast(`${trainingRoundLabel(type, draft.trainingRound)}的第 ${week} 週已有紀錄表，請確認週數。`, 'error');
          document.getElementById('cf-week').focus();
          return;
        }
        const hours = Number(document.getElementById('cf-hours').value) || 0;
        const previousHours = previousTrainingHours(tr, type, candidate);
        if (hours < previousHours) {
          showToast(`累計時數不得少於${type}前期的 ${previousHours} 小時。`, 'error');
          document.getElementById('cf-hours').focus();
          return;
        }
        const periodHours = roundHours(hours - previousHours);

        const payload = {
          id: recordId || crypto.randomUUID(),
          formVersion: draft.formVersion,
          trainingRound: draft.trainingRound,
          ...(!existing || existing.formVersion === '7-12' || existing.trainingType || weekChanged
            ? { trainingType: type } : {}),
          examYear: document.getElementById('cf-exam-year').value.trim(),
          week,
          dateStart,
          dateEnd,
          position: document.getElementById('cf-position').value.trim() || 'LC/GC/CD',
          periodHours,
          hours,
          traffic: document.getElementById('cf-traffic').value,
          instructorInitials: isAdminLike()
            ? document.getElementById('cf-instructor-initials').value.trim().toUpperCase()
            : (existing?.instructorInitials || currentUser.initials),
          authorId: existing ? existing.authorId : currentUser.id,
          summary: document.getElementById('cf-summary').value.trim(),
          summaryIncludesRatings: true,
          courseContent: document.getElementById('cf-course-content').value.trim(),
          ratings
        };

        draft.publishing = true;
        counselingForm.inert = true;
        if (!await syncCounselingDraft(draft, true)) {
          draft.publishing = false;
          counselingForm.inert = false;
          return;
        }

        tr.counselingRecords = tr.counselingRecords || [];
        if (recordId) {
          if (moved && isAdministrator()) {
            rememberTrainingCycle(tr, trainingTypeForRecord(existing));
            rememberTrainingCycle(tr, type);
          }
          const idx = tr.counselingRecords.findIndex(r => r.id === recordId);
          if (idx >= 0) tr.counselingRecords[idx] = { ...tr.counselingRecords[idx], ...payload };
        } else {
          tr.counselingRecords.push(payload);
        }

        if (!await saveState(draft)) {
          draft.publishing = false;
          counselingForm.inert = false;
          return;
        }
        const recordTrainingKey = detailTrainingKey(type, draft.trainingRound);
        uiState.detailTrainingKey = !recordId || uiState.detailTrainingKey ? recordTrainingKey : '';
        closeModal('modal-counseling-form');
        refreshAllViews();
        openTraineeDetailModal(traineeId);
        showToast('輔導紀錄表已儲存', 'success');
      });

      async function updateSupervisorComments(save) {
        if (!isAdminLike() || !currentViewingRecordCtx.fromReceipt || document.getElementById('cv-supervisor-comments').disabled || (save && saving)) return;
        const { traineeId, recordId } = currentViewingRecordCtx;
        const tr = appState.trainees.find(t => t.id === traineeId);
        const rec = tr?.counselingRecords?.find(r => r.id === recordId);
        if (!rec || !canViewTrainee(tr)) return;

        const comments = Object.fromEntries(Object.entries(SUPERVISOR_COMMENT_FIELDS).map(
          ([key, id]) => [key, document.getElementById(id).value.trim()]
        ));
        document.getElementById('cv-content').innerHTML = buildCounselingWordHTML(tr, { ...rec, ...comments });

        if (save) {
          Object.assign(rec, comments);
          if (!await saveState()) return;
          if (uiState.selectedTraineeId === tr.id) renderTraineeRecordsList(tr, isTraineeLocked(tr));
          showToast('長官批示意見已儲存', 'success');
        }
      }

      document.getElementById('cv-supervisor-comments').addEventListener('input', () => updateSupervisorComments(false));
      document.getElementById('btn-save-supervisor-comments').addEventListener('click', () => updateSupervisorComments(true));

      const exportOptions = document.getElementById('counseling-export-options');
      const exportTrigger = exportOptions.querySelector('summary');
      exportOptions.addEventListener('click', e => {
        if (exportOptions.classList.contains('hidden')) return;
        const action = e.target.closest('button');
        if (!action) return;
        exportOptions.open = false;
        exportTrigger.focus();
        if (action.id === 'btn-export-counseling-word') exportCounselingToWord();
        else if (action.id === 'btn-print-counseling') {
          const { traineeId, recordId } = currentViewingRecordCtx;
          const trainee = appState.trainees.find(t => t.id === traineeId);
          const record = trainee?.counselingRecords?.find(r => r.id === recordId);
          if (canExportCounselingPdf(trainee, record)) window.print();
        }
      });
      exportOptions.addEventListener('keydown', e => {
        if (e.key !== 'Escape' || !exportOptions.open) return;
        e.stopPropagation();
        exportOptions.open = false;
        exportTrigger.focus();
      });
      document.addEventListener('click', e => {
        if (exportOptions.open && !exportOptions.contains(e.target)) exportOptions.open = false;
      });

      document.getElementById('btn-add-instructor').addEventListener('click', () => {
        if (!isAdminLike()) return;
        document.getElementById('if-title').textContent = '新增指導教官';
        document.getElementById('btn-if-submit').textContent = '新增教官';
        document.getElementById('form-instructor').reset();
        document.getElementById('if-id').value = '';
        document.getElementById('if-status').value = '在職';
        openModal('modal-instructor-form');
      });

      document.getElementById('btn-edit-instructor-profile').addEventListener('click', () => {
        if (!isAdminLike()) return;
        const inst = appState.instructors.find(i => i.id === uiState.selectedInstructorId);
        if (!inst) return;
        document.getElementById('if-title').textContent = '編輯指導教官資料';
        document.getElementById('btn-if-submit').textContent = '儲存教官資料';
        document.getElementById('if-id').value = inst.id;
        document.getElementById('if-initials').value = inst.initials;
        document.getElementById('if-name').value = inst.name;
        document.getElementById('if-qualification').value = inst.qualificationDate || '';
        document.getElementById('if-cohort').value = inst.cohort || '';
        document.getElementById('if-status').value = inst.status || '在職';
        document.getElementById('if-note').value = inst.note || '';
        openModal('modal-instructor-form');
      });

      document.getElementById('form-instructor').addEventListener('submit', async e => {
        e.preventDefault();
        if (!isAdminLike()) return;
        const id = document.getElementById('if-id').value;
        const initials = document.getElementById('if-initials').value.trim().toUpperCase();
        const name = document.getElementById('if-name').value.trim();
        const cohort = document.getElementById('if-cohort').value.trim();
        const status = document.getElementById('if-status').value || '在職';
        const note = document.getElementById('if-note').value.trim();
        const qualificationDate = document.getElementById('if-qualification').value;

        if (id) {
          const inst = appState.instructors.find(i => i.id === id);
          if (inst) {
            if (status !== (inst.status || '在職') && !confirmStatusChange(inst.name, status)) return;
            Object.assign(inst, { initials, name, cohort, status, note, qualificationDate });
          }
        } else {
          appState.instructors.push({
            id: crypto.randomUUID(),
            initials,
            name,
            cohort,
            status,
            note,
            qualificationDate
          });
        }
        if (!await saveState()) return;
        closeModal('modal-instructor-form');
        refreshAllViews();
        if (id && !document.getElementById('modal-instructor-detail').classList.contains('hidden')) {
          openInstructorDetailModal(id);
        }
        showToast(id ? '教官資料已更新' : '已新增指導教官', 'success');
      });

      const assignmentList = document.getElementById('id-assignments-list');
      assignmentList.addEventListener('change', e => {
        if (!isAdminLike() || !e.target.matches('[data-assign-trainee]')) return;
        e.target.closest('[data-assignment-row]').querySelector('[data-assignment-dates]')
          .classList.toggle('hidden', !e.target.value);
      });
      assignmentList.addEventListener('click', e => {
        const action = e.target.closest('[data-add-assignment-period], [data-remove-assignment-period]');
        if (!action || !isAdminLike()) return;
        const periods = action.closest('[data-assignment-row]').querySelector('[data-assignment-periods]');
        if (action.hasAttribute('data-add-assignment-period')) {
          periods.insertAdjacentHTML('beforeend', renderInstructorAssignmentPeriod({}, true));
          periods.lastElementChild.querySelector('[data-assignment-start]').focus();
        } else if (periods.children.length > 1) {
          if (window.confirm('確定移除這段教官指派期間？')) action.closest('[data-assignment-period]').remove();
        } else {
          showToast('請至少保留一段指派期間，或將角色選為未指派。', 'error');
        }
      });

      document.getElementById('btn-save-instructor-assign').addEventListener('click', async () => {
        const instId = uiState.selectedInstructorId;
        if (!isAdminLike() || !appState.instructors.some(inst => inst.id === instId)) return;
        const updates = [];
        for (const select of assignmentList.querySelectorAll('[data-assign-trainee]')) {
          const trainee = appState.trainees.find(t => t.id === select.dataset.assignTrainee);
          if (!trainee || isHistoryTraineeStatus(trainee.status)) continue;
          const role = select.value;
          const existing = (trainee.assignments || []).find(a => a.instructorId === instId);
          const row = select.closest('[data-assignment-row]');
          const fields = [...row.querySelectorAll('[data-assignment-period]')];
          const periods = fields.map(period => ({
            startDate: period.querySelector('[data-assignment-start]').value,
            endDate: period.querySelector('[data-assignment-end]').value
          }));
          const unchangedLegacyAssignment = existing && existing.role === role && !existing.periods?.length &&
            !existing.startDate && !existing.endDate && periods.length === 1 && !periods[0].startDate && !periods[0].endDate;
          if (unchangedLegacyAssignment || (!role && !existing)) continue;

          if (role) {
            for (const [index, { startDate, endDate }] of periods.entries()) {
              let error = '';
              if (!startDate || !endDate) error = '請選擇指派開始和結束日期。';
              else {
                const start = fields[index].querySelector('[data-assignment-start]').valueAsNumber;
                const end = fields[index].querySelector('[data-assignment-end]').valueAsNumber;
                if (end < start) error = '指派結束日期不得早於開始日期。';
              }
              if (error) {
                fields[index].querySelector(startDate ? '[data-assignment-end]' : '[data-assignment-start]').focus();
                showToast(`${trainee.initials} ${trainee.name}，${error}`, 'error');
                return;
              }
            }
          }
          updates.push({ trainee, assignment: role ? { ...existing, instructorId: instId, role, periods } : null });
        }
        const removedAssignments = updates.filter(update => !update.assignment);
        if (removedAssignments.length &&
            !window.confirm(`確定移除 ${removedAssignments.length} 筆教官指派？`)) return;
        updates.forEach(({ trainee, assignment }) => {
          trainee.assignments = (trainee.assignments || []).filter(a => a.instructorId !== instId);
          if (assignment) trainee.assignments.push(assignment);
        });
        if (!await saveState()) return;
        closeModal('modal-instructor-detail');
        refreshAllViews();
        showToast('教官指派設定已更新', 'success');
      });

      document.getElementById('filter-user-role').addEventListener('change', renderUsersTable);
      document.getElementById('search-users').addEventListener('input', renderUsersTable);
      document.getElementById('users-table-head').addEventListener('click', event => {
        const button = event.target.closest('[data-user-sort]');
        if (!button || !isAdministrator()) return;
        const key = button.dataset.userSort;
        const previous = uiState.userSort;
        uiState.userSort = { key, direction: key === previous.key ? -previous.direction : 1 };
        renderUsersTable();
      });
      const userRole = document.getElementById('uf-role');
      const userName = document.getElementById('uf-name');
      function syncUserNameField() {
        const needsName = userRole.value !== '管理者';
        document.getElementById('uf-name-group').classList.toggle('hidden', !needsName);
        userName.required = needsName;
        userName.disabled = !needsName;
      }
      userRole.addEventListener('change', syncUserNameField);

      async function reloadAccountTable() {
        appState = await backend.readState(currentUser, defaultSettings);
        committedState = structuredClone(appState);
        markCloudRead();
        refreshAllViews();
      }

      function openUserForm(user) {
        document.getElementById('form-user').reset();
        document.getElementById('uf-title').textContent = user ? '編輯帳號與權限' : '新增帳號與權限';
        document.getElementById('uf-id').value = user?.id || '';
        document.getElementById('uf-initials').value = user?.initials || '';
        userName.value = user?.name || '';
        userRole.value = user?.role || '學員';
        syncUserNameField();
        document.querySelector('#form-user [type="submit"]').textContent = user ? '儲存' : '建立帳號';
        openModal('modal-user-form');
      }

      document.getElementById('btn-add-user').addEventListener('click', () => {
        if (isAdministrator()) openUserForm(null);
      });

      document.getElementById('form-user').addEventListener('submit', async e => {
        e.preventDefault();
        if (!isAdministrator()) return;
        const id = document.getElementById('uf-id').value;
        const account = formatLoginAccount(document.getElementById('uf-initials').value);
        const role = userRole.value;
        const name = role === '管理者' ? '' : userName.value.trim();
        const fields = { id, account, role, name };
        authenticating = true;
        try {
          if (id) {
            await backend.securedAction('edit-account', fields);
            closeModal('modal-user-form');
            await reloadAccountTable();
            showToast('帳號設定已儲存', 'success');
          } else {
            const { results } = await backend.securedAction('provision-account', fields);
            closeModal('modal-user-form');
            updateProvisionPeople();
            showProvisionResults(results);
            openModal('modal-initial-passwords');
            if (results.some(row => row.password)) await reloadAccountTable();
          }
          document.getElementById('form-user').reset();
        } catch (error) {
          showToast(error.message, 'error');
        } finally {
          authenticating = false;
        }
      });

      document.getElementById('users-table-body').addEventListener('click', e => {
        if (!isAdministrator()) return;
        const edit = e.target.closest('[data-edit-user]');
        const remove = e.target.closest('[data-delete-user]');
        const user = appState.users.find(item => item.id === (edit?.dataset.editUser || remove?.dataset.deleteUser));
        if (!user) return;
        if (edit) {
          openUserForm(user);
        } else if (user.initials !== 'admin' && user.id !== currentUser.id) {
          confirmDeletion({ type: 'user', id: user.id }, '確認刪除系統帳號', `確定刪除系統帳號「${user.initials}」？`);
        }
      });

      document.getElementById('btn-open-settings').addEventListener('click', () => {
        if (!isAdministrator()) return;
        renderSettingsModalFields();
        openModal('modal-settings');
      });

      document.getElementById('set-font-scale').addEventListener('input', e => {
        document.getElementById('set-font-scale-value').textContent = `${e.target.value}%`;
      });

      document.getElementById('btn-add-shift-hour').addEventListener('click', () => {
        if (!isAdministrator()) return;
        const list = document.getElementById('set-shift-hours-list');
        const idx = list.children.length;
        const row = document.createElement('div');
        row.className = 'grid grid-cols-12 gap-2 items-center';
        row.dataset.shiftRow = String(idx);
        row.innerHTML = `
          <input type="text" data-shift-code placeholder="TT10" class="col-span-6 px-2.5 py-1 text-xs font-mono uppercase rounded-lg border border-[#D8D1C5] bg-white" />
          <input type="number" step="0.5" min="0" data-shift-hours value="7.0" class="col-span-5 px-2.5 py-1 text-xs font-mono rounded-lg border border-[#D8D1C5] bg-white" />
          <button type="button" data-remove-shift-row="${idx}" class="col-span-1 text-xs text-[#8C372C] hover:underline">✕</button>`;
        list.appendChild(row);
      });

      document.getElementById('set-shift-hours-list').addEventListener('click', e => {
        const btn = e.target.closest('[data-remove-shift-row]');
        if (isAdministrator() && btn && window.confirm('確定移除這筆班別時數設定？')) {
          btn.closest('[data-shift-row]')?.remove();
        }
      });

      document.getElementById('btn-reset-page-titles').addEventListener('click', () => {
        if (!isAdministrator()) return;
        appState.settings.pageTitles = { ...DEFAULT_PAGE_TITLES };
        renderSettingsModalFields();
        applyAppearance();
        showToast('已恢復預設頁面標題', 'info');
      });

      document.getElementById('btn-reset-appearance').addEventListener('click', () => {
        if (!isAdministrator()) return;
        appState.settings.appearance = { ...DEFAULT_APPEARANCE };
        renderSettingsModalFields();
        applyAppearance();
        showToast('已恢復預設外觀設定', 'info');
      });

      document.getElementById('btn-save-settings').addEventListener('click', async () => {
        if (!isAdministrator()) return;
        appState.settings.appTitle = document.getElementById('set-app-title').value.trim() || '飛航管制實務訓練（OJT）管理系統';
        appState.settings.appSubtitle = document.getElementById('set-app-subtitle').value.trim() || '臺北機場管制臺';
        appState.settings.pageTitles = {
          calendarTitle: document.getElementById('set-title-calendar').value.trim() || DEFAULT_PAGE_TITLES.calendarTitle,
          traineesTitle: document.getElementById('set-title-trainees').value.trim() || DEFAULT_PAGE_TITLES.traineesTitle,
          instructorsTitle: document.getElementById('set-title-instructors').value.trim() || DEFAULT_PAGE_TITLES.instructorsTitle,
          historyTitle: document.getElementById('set-title-history').value.trim() || DEFAULT_PAGE_TITLES.historyTitle,
          instructorHistoryTitle: document.getElementById('set-title-instructor-history').value.trim() || DEFAULT_PAGE_TITLES.instructorHistoryTitle,
          usersTitle: document.getElementById('set-title-users').value.trim() || DEFAULT_PAGE_TITLES.usersTitle
        };
        const appearance = {
          ...DEFAULT_APPEARANCE,
          fontScale: Number(document.getElementById('set-font-scale').value) || 100
        };
        document.querySelectorAll('[data-set-color]').forEach(inp => {
          appearance[inp.dataset.setColor] = inp.value;
        });
        appState.settings.appearance = appearance;

        const shiftHours = [];
        document.querySelectorAll('#set-shift-hours-list [data-shift-row]').forEach(row => {
          const code = row.querySelector('[data-shift-code]')?.value.trim().toUpperCase();
          const hours = Number(row.querySelector('[data-shift-hours]')?.value) || 0;
          if (code) shiftHours.push({ code, position: resolveShiftPosition(code, appState.settings.shiftHours || DEFAULT_SHIFT_HOURS), hours });
        });
        if (shiftHours.length) appState.settings.shiftHours = shiftHours;

        if (!await saveState()) return;
        closeModal('modal-settings');
        refreshAllViews();
        showToast('環境設定已儲存', 'success');
      });

      const rosterType = document.getElementById('ri-roster-type');
      const rosterFile = document.getElementById('ri-roster-file');
      const rosterPreview = document.getElementById('ri-roster-preview');
      const rosterUpload = document.getElementById('btn-upload-roster');
      const rosterModal = document.getElementById('modal-roster-import');
      let rosterReadVersion = 0;
      let pendingRoster = null;
      let importingRoster = false;

      function resetRosterUpload() {
        rosterReadVersion++;
        pendingRoster = null;
        rosterFile.value = '';
        rosterPreview.textContent = '';
        rosterUpload.textContent = '上傳 CSV 檔案';
        rosterUpload.disabled = false;
      }

      document.getElementById('btn-open-roster-import').addEventListener('click', () => {
        if (!isAdministrator()) return;
        rosterType.value = '';
        resetRosterUpload();
        openModal('modal-roster-import');
      });
      rosterType.addEventListener('change', resetRosterUpload);

      document.getElementById('btn-dl-instructor-tpl').addEventListener('click', () => {
        if (!isAdministrator()) return;
        const csv = '\ufeff代字,姓名,期別\nEF,張教官,105年特考\n';
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = '指導教官名冊範本.csv';
        a.click();
        URL.revokeObjectURL(url);
      });

      document.getElementById('btn-dl-trainee-tpl').addEventListener('click', () => {
        if (!isAdministrator()) return;
        const csv = '\ufeff代字,姓名,特考年份,訓練狀態,期別,訓練起始日期,訓練結束日期\nAB,示範學員,114,職前訓練,83A期,2026-12-01,2026-12-31\n';
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = '受訓學員名冊範本.csv';
        a.click();
        URL.revokeObjectURL(url);
      });

      const provisionRole = document.getElementById('provision-role');
      const provisionPerson = document.getElementById('provision-person');
      const provisionOutput = document.getElementById('provisioned-accounts');
      const provisionCopy = document.getElementById('btn-copy-initial-passwords');
      const provisionAll=document.getElementById("provision-select-all");
const provisionCount=document.getElementById("provision-count");
const provisionSubmit=document.getElementById("provision-submit");
function selectedProvisionPeople() {
  return [...provisionPerson.querySelectorAll('input[type="checkbox"]:checked')];
}
function updateProvisionSelection() {
  const boxes=[...provisionPerson.querySelectorAll('input[type="checkbox"]')];
  const count=boxes.filter(box=>box.checked).length;
  provisionAll.checked=boxes.length>0&&count===boxes.length;
  provisionAll.indeterminate=count>0&&count<boxes.length;
  provisionAll.disabled=provisioningRoster||!boxes.length;
  provisionSubmit.disabled=provisioningRoster||!count;
  provisionCount.textContent=`已選 ${count} / ${boxes.length} 人`;
}
function updateProvisionPeople() {
  const people=provisionRole.value==="學員"?appState.trainees.filter(person=>!isHistoryTraineeStatus(person.status)):appState.instructors.filter(person=>(person.status||"在職")==="在職");
  provisionPerson.innerHTML=people.map(person=>`<label class="flex items-center gap-2 py-1"><input type="checkbox" value="${escapeHTML(person.id)}" data-person-label="${escapeHTML(person.initials+" "+person.name)}" class="accent-[#7A5438]"><span>${escapeHTML(person.initials+" "+person.name)}</span></label>`).join("")||'<p class="text-[#7B7166]">目前無可選擇的人員</p>';
  updateProvisionSelection();
}
provisionPerson.addEventListener("change",updateProvisionSelection);
provisionAll.addEventListener("change",()=>{for(const box of provisionPerson.querySelectorAll('input[type="checkbox"]')) box.checked=provisionAll.checked;updateProvisionSelection();});
function showProvisionResults(results, append=false) {
    provisionResults=append?[...provisionResults,...results]:results.slice();
    results=provisionResults;
        const explanations = {
          existing: '已有登入帳號', failed: '帳號建立失敗，請再試一次',
          cleanup: '帳號建立未完成，請由 Supabase 管理者核對',
          ambiguous: '現役名冊的代字重複', inactive: '目前不符合啟用條件'
        };
        provisionOutput.value = results.map(row => row.error ||
          [row.account, row.name, row.password || explanations[row.result]].filter(Boolean).join('  ')).join('\n');
        const singlePassword = results.length === 1 ? results[0].password : '';
        if (singlePassword) provisionCopy.dataset.password = singlePassword;
        else delete provisionCopy.dataset.password;
        provisionCopy.textContent = singlePassword ? '複製初始密碼' : '複製';
        provisionOutput.classList.toggle('hidden', !results.length);
        provisionCopy.classList.toggle('hidden', !results.some(row => row.password));
      }
      document.getElementById('btn-manage-initial-passwords').addEventListener('click', () => {
        if (!isAdministrator()) return;
        updateProvisionPeople();
        openModal('modal-initial-passwords');
      });
      provisionRole.addEventListener('change', updateProvisionPeople);
      async function copyProvisionResults(selectOnFailure = false) {
        const password = provisionCopy.dataset.password;
        try {
          await navigator.clipboard.writeText(password || provisionOutput.value);
          showToast(password ? '已複製初始密碼。' : '已複製帳號及處理結果。', 'success');
        } catch {
          if (!selectOnFailure) return;
          const start = password ? provisionOutput.value.lastIndexOf(password) : 0;
          provisionOutput.focus();
          provisionOutput.setSelectionRange(start, password ? start + password.length : provisionOutput.value.length);
          showToast('已選取文字，請使用裝置的複製功能。', 'success');
        }
      }
      provisionCopy.addEventListener('click', () => void copyProvisionResults(true));
      document.getElementById("form-provision-roster-account").addEventListener("submit",async e=>{
  e.preventDefault();
  if(!isAdministrator()||provisioningRoster||authenticating||saving)return;
  const selected=selectedProvisionPeople();
  if(!selected.length)return;
  if(!window.confirm(`要為選取的 ${selected.length} 位人員建立帳號及初始密碼嗎？若已有帳號，會保留原密碼。`))return;
  const role=provisionRole.value;
  provisioningRoster=true;
  authenticating=true;
  provisionRole.disabled=true;
  provisionAll.disabled=true;
  provisionSubmit.disabled=true;
  for(const box of provisionPerson.querySelectorAll('input[type="checkbox"]'))box.disabled=true;
  const closeButton=document.querySelector('[data-close-modal="modal-initial-passwords"]');
  closeButton.disabled=true;
  let created=false;
  try {
    for(let offset=0;offset<selected.length;offset+=15){
      const batch=selected.slice(offset,offset+15);
      provisionSubmit.textContent=`建立中 ${offset+batch.length}/${selected.length}`;
      try{
        const response=await backend.securedAction('provision-roster',{role,ids:batch.map(box=>box.value)});
        if(!Array.isArray(response.results))throw Error("回傳格式不符");
        showProvisionResults(response.results,true);
        created ||= response.results.some(row=>row.password);
      }catch{
        showProvisionResults(batch.map(box=>({error:box.dataset.personLabel+"：處理未確認，請核對帳號後再試。"})),true);
      }
    }
    if(created)await reloadAccountTable();
  }catch(error){showToast(error.message,'error');}
  finally{
    provisioningRoster=false;
    authenticating=false;
    provisionRole.disabled=false;
    closeButton.disabled=false;
    provisionSubmit.textContent='建立帳號';
    for(const box of provisionPerson.querySelectorAll('input[type="checkbox"]'))box.disabled=false;
    updateProvisionSelection();
  }
});

rosterUpload.addEventListener('click', async () => {
        if (!isAdministrator() || importingRoster || saving || authenticating) return;
        if (!rosterType.value) {
          showToast('請先選擇學員或教官名冊。', 'error');
          rosterType.focus();
          return;
        }
        if (!pendingRoster) {
          rosterFile.click();
          return;
        }
        const { role, rows } = pendingRoster;
        importingRoster = true;
        rosterType.disabled = true;
        rosterUpload.disabled = true;
        rosterUpload.textContent = '匯入中…';
        authenticating = true;
        try {
          const ids = role === '學員' ? await importTraineeRoster(rows) : await importInstructorRoster(rows);
          if (!ids) {
            rosterPreview.textContent = '儲存未完成，名冊仍保留於此。請確認連線後再試。';
            return;
          }
          pendingRoster = null;
          const results = [];
          for (let offset = 0; offset < ids.length; offset += 15) {
            const batch = ids.slice(offset, offset + 15);
            try {
              const response = await backend.securedAction('provision-roster', { role, ids: batch });
              results.push(...response.results);
            } catch {
              results.push({ error: '有 ' + batch.length + ' 筆未完成帳號建立。名冊已匯入，可從「初始密碼」為尚無帳號的人員補建。' });
            }
          }
          provisionRole.value = role;
          updateProvisionPeople();
          closeModal('modal-roster-import');
          showProvisionResults(results);
          openModal('modal-initial-passwords');
          if (results.some(row => row.password)) await reloadAccountTable().catch(error => showToast(error.message, 'error'));
        } finally {
          authenticating = false;
          importingRoster = false;
          rosterType.disabled = false;
          rosterUpload.disabled = false;
          rosterUpload.textContent = pendingRoster ? '確認匯入' : '上傳 CSV 檔案';
        }
      });

      rosterFile.addEventListener('change', async () => {
        const file = rosterFile.files[0];
        const role = rosterType.value;
        if (!isAdministrator() || !file || !role) return;

        resetRosterUpload();
        const version = rosterReadVersion;
        rosterUpload.disabled = true;
        try {
          const bytes = await file.arrayBuffer();
          if (version !== rosterReadVersion || rosterModal.classList.contains('hidden') || !isAdministrator()) return;
          const [first, second] = new Uint8Array(bytes, 0, Math.min(2, bytes.byteLength));
          if ((first === 0x50 && second === 0x4b) || (first === 0xd0 && second === 0xcf)) {
            rosterPreview.textContent = '請先將 Excel 活頁簿另存為 CSV，再上傳。';
            return;
          }

          let text;
          if (first === 0xff && second === 0xfe) {
            text = new TextDecoder('utf-16le', { fatal: true }).decode(bytes);
          } else if (first === 0xfe && second === 0xff) {
            text = new TextDecoder('utf-16be', { fatal: true }).decode(bytes);
          } else {
            try {
              text = new TextDecoder('utf-8', { fatal: true }).decode(bytes);
            } catch {
              text = new TextDecoder('big5', { fatal: true }).decode(bytes);
            }
          }

          const heading = rosterColumns(text.trimStart().split(/\r\n|\n|\r/, 1)[0]).join(',');
          const templateRole = heading === ['代字,姓名,期別', '代字,姓名,員工編號,期別'].includes(heading) ? '指導教官' :
            ['代字,姓名,特考年份,訓練狀態,期別', '代字,姓名,特考年份,訓練狀態,期別,訓練起始日期,訓練結束日期',
              '代字,姓名,員工編號,特考年份,訓練狀態,期別',
              '代字,姓名,員工編號,特考年份,訓練狀態,期別,訓練起始日期,訓練結束日期'].includes(heading) ? '學員' : '';
          if (templateRole && templateRole !== role) {
            rosterPreview.textContent = '檔案範本與選擇的名冊類型不符，請重新選擇。';
            return;
          }

          const rows = parseRosterCsvText(text, role);
          const invalidStatus = role === '學員' && rows.find(row => !TRAINEE_STATUSES.includes(row.status));
          if (invalidStatus) {
            rosterPreview.textContent = `${invalidStatus.initials} 的訓練狀態無法辨識。請使用${TRAINEE_STATUSES.join('、')}。`;
            return;
          }
          if (role === '學員' && rows.some(row => !validTrainingPeriod(row.trainingStart, row.trainingEnd))) {
            rosterPreview.textContent = '訓練期程須成對提供，請確認日期有效且起日不晚於迄日。日期可用 YYYY-MM-DD 或 YYYY/M/D。';
            return;
          }
          if (!rows.length) {
            rosterPreview.textContent = '未讀到有效的名冊資料，請重新選擇檔案。';
            return;
          }
          pendingRoster = { role, rows: rows.map(row => ({ ...row, id: crypto.randomUUID() })) };
          rosterPreview.textContent = `已選擇 ${file.name}，共 ${rows.length} 筆。確認後匯入名冊。`;
          rosterUpload.textContent = '確認匯入';
        } catch {
          if (version === rosterReadVersion) rosterPreview.textContent = '無法讀取檔案，請重新選擇。';
        } finally {
          if (version === rosterReadVersion) rosterUpload.disabled = false;
        }
      });

      async function importTraineeRoster(rows) {
        const ids = rows.map(row => {
          appState.trainees.push({
            id: row.id,
            initials: row.initials,
            name: row.name,
            examYear: row.examYear,
            trainingStart: row.trainingStart,
            trainingEnd: row.trainingEnd,
            cohort: row.cohort,
            status: row.status,
            note: '',
            assignments: [],
            exams: {},
            counselingRecords: []
          });
          return row.id;
        });
        if (!await saveState()) return;
        refreshAllViews();
        showToast(`已成功匯入 ${rows.length} 筆學員名冊`, 'success');
        return ids;
      }

      async function importInstructorRoster(rows) {
        const ids = rows.map(row => {
          appState.instructors.push({
            id: row.id,
            initials: row.initials,
            name: row.name,
            cohort: row.cohort,
            status: '在職',
            note: ''
          });
          return row.id;
        });
        if (!await saveState()) return;
        refreshAllViews();
        showToast(`已成功匯入 ${rows.length} 筆教官名冊`, 'success');
        return ids;
      }

      document.getElementById('btn-export-backup').addEventListener('click', () => {
        if (!isAdministrator()) return;
        const { users, ...trainingData } = appState;
        const blob = new Blob([JSON.stringify(trainingData, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `OJT系統備份_${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        URL.revokeObjectURL(url);
        showToast('已下載系統備份檔', 'success');
      });

      const restoreFile = document.getElementById('input-restore-file');
      const restoreError = document.getElementById('rc-error');
      document.getElementById('btn-import-restore').addEventListener('click', () => {
        if (isAdministrator()) restoreFile.click();
      });

      let restoreSelection = 0;
      restoreFile.addEventListener('change', async () => {
        const file = restoreFile.files?.[0];
        restoreFile.value = '';
        if (!isAdministrator() || !file) return;
        const requestedBy = currentUser;
        const selection = ++restoreSelection;
        try {
          const backup = JSON.parse(await file.text());
          if (currentUser !== requestedBy || selection !== restoreSelection) return;
          const isObject = value => value && typeof value === 'object' && !Array.isArray(value);
          if (!isObject(backup) || !isObject(backup.settings)
            || !['trainees', 'instructors', 'scheduleEntries'].every(key =>
              Array.isArray(backup[key]) && backup[key].every(isObject))) {
            throw new Error('備份檔格式不符。');
          }
          pendingRestoreData = {
            trainees: backup.trainees,
            instructors: backup.instructors,
            scheduleEntries: backup.scheduleEntries,
            settings: backup.settings
          };
          document.getElementById('rc-summary').textContent =
            `即將還原學員 ${backup.trainees.length} 位、教官 ${backup.instructors.length} 位、班表 ${backup.scheduleEntries.length} 筆。`;
          document.getElementById('rc-warning').textContent =
            '還原會以備份檔覆蓋目前的訓練資料與環境設定。建議先下載目前的資料備份。';
          restoreError.classList.add('hidden');
          openModal('modal-restore-confirm');
          document.getElementById('btn-confirm-restore').previousElementSibling.focus();
        } catch {
          if (currentUser === requestedBy && selection === restoreSelection) {
            showToast('無法讀取備份，請選擇 OJT 系統匯出的 JSON 備份檔。', 'error');
          }
        }
      });

      const confirmRestore = document.getElementById('btn-confirm-restore');
      confirmRestore.addEventListener('click', async () => {
        if (!isAdministrator() || !pendingRestoreData || saving) return;
        restoreError.classList.add('hidden');
        saving = true;
        confirmRestore.disabled = true;
        try {
          await backend.restoreState(pendingRestoreData, currentUser);
          closeModal('modal-restore-confirm');
          try {
            appState = await backend.readState(currentUser, defaultSettings);
            committedState = structuredClone(appState);
        markCloudRead();
            refreshAllViews();
            showToast('訓練資料已還原。', 'success');
          } catch {
            window.location.reload();
          }
        } catch (error) {
          restoreError.textContent = error.message;
          restoreError.classList.remove('hidden');
        } finally {
          confirmRestore.disabled = false;
          saving = false;
        }
      });

      function confirmDeletion(target, title, summary) {
          if (target.type === "trainee" && traineeHasFormalRecords(appState.trainees.find(t => t.id === target.id))) {
            showToast("已有正式輔導紀錄，不能移除名冊。請使用結訓或退訓歸檔。", "error");
            return;
          }
        pendingDeleteTarget = target;
        const account = target.type === 'user';
        document.getElementById('dc-title').textContent = title;
        document.getElementById('dc-summary').textContent = summary;
        document.getElementById('dc-note').textContent = account
          ? '此操作只會刪除登入帳號，名冊與訓練資料會保留。'
          : '此操作只會移除名冊資料，登入帳號和權限會保留。';
        document.getElementById('btn-confirm-delete-card').textContent = account ? '確認刪除' : '確認移除';
        openModal('modal-delete-confirm');
        document.getElementById('btn-confirm-delete-card').previousElementSibling.focus();
      }

      document.getElementById('btn-confirm-delete-card').addEventListener('click', async () => {
        if (!isAdminLike() || !pendingDeleteTarget) return;
        if (pendingDeleteTarget.type === 'user') {
          if (!isAdministrator()) return;
          authenticating = true;
          try {
            await backend.securedAction('delete-account', { id: pendingDeleteTarget.id });
            closeModal('modal-delete-confirm');
            await reloadAccountTable();
            showToast('已刪除系統帳號', 'success');
          } catch (error) {
            showToast(error.message, 'error');
          } finally {
            authenticating = false;
          }
          return;
        }
        if (pendingDeleteTarget.type === 'trainee') {
          if (traineeHasFormalRecords(appState.trainees.find(t => t.id === pendingDeleteTarget.id))) {
            showToast("已有正式輔導紀錄，不能移除名冊。請使用結訓或退訓歸檔。", "error");
            closeModal("modal-delete-confirm");
            return;
          }
          appState.trainees = appState.trainees.filter(t => t.id !== pendingDeleteTarget.id);

        } else if (pendingDeleteTarget.type === 'instructor') {
          appState.instructors = appState.instructors.filter(i => i.id !== pendingDeleteTarget.id);
          appState.trainees.forEach(tr => {
            tr.assignments = (tr.assignments || []).filter(a => a.instructorId !== pendingDeleteTarget.id);
          });

        }
        pendingDeleteTarget = null;
        if (!await saveState()) return;
        closeModal('modal-delete-confirm');
        refreshAllViews();
        showToast("名冊已移除。", "success");
      });

      document.addEventListener('click', async e => {
        const delTraineeBtn = e.target.closest('[data-delete-trainee]');
        if (delTraineeBtn) {
          if (!isAdminLike()) return;
          e.stopPropagation();
          const tid = delTraineeBtn.dataset.deleteTrainee;
          const tr = appState.trainees.find(t => t.id === tid);
          if (tr) {
            confirmDeletion({ type: 'trainee', id: tid }, '確認移除受訓學員名冊',
              `確定要從名冊中移除學員「${tr.initials} ${tr.name}（${tr.cohort}）」嗎？`);
          }
          return;
        }

        const delInstBtn = e.target.closest('[data-delete-instructor]');
        if (delInstBtn) {
          if (!isAdminLike()) return;
          e.stopPropagation();
          const iid = delInstBtn.dataset.deleteInstructor;
          const inst = appState.instructors.find(i => i.id === iid);
          if (inst) {
            confirmDeletion({ type: 'instructor', id: iid }, '確認移除指導教官名冊',
              `確定要從名冊中移除指導教官「${inst.initials} ${inst.name}」嗎？`);
          }
          return;
        }

        if (e.target.closest('[data-trainee-card-status], [data-instructor-card-status]')) return;
        const jump=e.target.closest("[data-jump-instructor], [data-jump-trainee]");
  if (jump) { jumpToRosterCard(jump.hasAttribute("data-jump-instructor")?"instructor":"trainee",jump.dataset.jumpInstructor||jump.dataset.jumpTrainee); return; }
  const openTraineeBtn = e.target.closest('[data-open-trainee]');
        if (openTraineeBtn) {
          openTraineeDetailModal(openTraineeBtn.dataset.openTrainee);
          return;
        }

        const openInstBtn = e.target.closest('[data-open-instructor]');
        if (openInstBtn) {
          openInstructorDetailModal(openInstBtn.dataset.openInstructor);
          return;
        }

        const toggleExamBtn = e.target.closest('[data-toggle-exam-complete]');
        if (toggleExamBtn) {
          const [tid, ekey] = toggleExamBtn.dataset.toggleExamComplete.split('|');
          const tr = appState.trainees.find(t => t.id === tid);
          if (tr && isAdminLike() && !isTraineeLocked(tr) && tr.exams?.[ekey]) {
            tr.exams[ekey].completed = !tr.exams[ekey].completed;
            if (!await saveState()) return;
            refreshAllViews();
            openTraineeDetailModal(tid);
            showToast(`已更新「${tr.exams[ekey].label}」為${tr.exams[ekey].completed ? '已完成' : '已排定'}`, 'success');
          }
          return;
        }

        const calEditExamBtn = e.target.closest('[data-cal-edit-exam]');
        if (calEditExamBtn) {
          const [tid, ekey] = calEditExamBtn.dataset.calEditExam.split('|');
          openExamEditModal(tid, ekey);
          return;
        }

        if (e.target.closest('#btn-td-add-exam')) {
          openExamEditModal(uiState.selectedTraineeId);
          return;
        }

        const viewRecBtn = e.target.closest('[data-view-record]');
        if (viewRecBtn) {
          const [tid, rid] = viewRecBtn.dataset.viewRecord.split('|');
          openCounselingViewModal(tid, rid);
          return;
        }

        const editRecBtn = e.target.closest('[data-edit-record]');
        if (editRecBtn) {
          const [tid, rid] = editRecBtn.dataset.editRecord.split('|');
          openCounselingFormModal(tid, rid);
          return;
        }

        const delRecBtn = e.target.closest('[data-delete-record]');
        if (delRecBtn) {
          const [tid, rid] = delRecBtn.dataset.deleteRecord.split('|');
          const tr = appState.trainees.find(t => t.id === tid);
          const record = tr?.counselingRecords?.find(item => item.id === rid);
          const type = record && trainingTypeForRecord(record);
          if (record && isAdministrator() && !isTraineeLocked(tr) &&
              window.confirm(`確定刪除「${tr.name}」${trainingRoundLabel(type, trainingRound(record.trainingRound))}第 ${record.week} 週的輔導紀錄表？訓練次別會保留。`)) {
            rememberTrainingCycle(tr, type);
            tr.counselingRecords = (tr.counselingRecords || []).filter(r => r.id !== rid);
            if (!await saveState()) return;
            refreshAllViews();
            openTraineeDetailModal(tid);
            showToast('已刪除該份輔導紀錄表', 'info');
          }
          return;
        }

      });

      document.addEventListener('change', async e => {
        const select = e.target.closest('[data-instructor-card-status]');
        if (!select || !isAdminLike() || !['在職', '調職'].includes(select.value)) return;
        const inst = appState.instructors.find(i => i.id === select.closest('[data-open-instructor]').dataset.openInstructor);
        if (!inst || (inst.status || '在職') === select.value) return;
        const status = select.value;
        select.value = inst.status || '在職';
        if (!confirmStatusChange(inst.name, status)) return;
        inst.status = status;
        if (!await saveState()) return;
        refreshAllViews();
        showToast(`教官狀態已更新為「${inst.status}」`, 'success');
      });
      void resumeLogin();
    }

    bindAllEvents();
    refreshAllViews();
    updateCalendarCollapseUI();
