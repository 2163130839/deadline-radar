(function () {
  'use strict';

  const Logic = window.DeadlineLogic;
  const STORAGE_KEY = 'deadline-radar-records-v1';
  const LANGUAGE_KEY = 'deadline-radar-language-v1';
  const ACK_KEY = 'deadline-radar-reminder-acks-v1';
  const REMINDERS = Logic.REMINDER_OFFSETS;
  const CATEGORIES = Logic.CATEGORIES;

  const en = {
    skip: 'Skip to deadlines', closeMenu: 'Close menu', workspaceNav: 'Workspace navigation', views: 'Views', home: 'Deadline Radar home', myWorkspace: 'My workspace', personalSpace: 'PERSONAL', radar: 'Radar', list: 'All deadlines', listShort: 'List', calendar: 'Calendar', categories: 'CATEGORIES', categoryFilter: 'Filter by category', smallSteps: 'Small steps. Big things.', smallStepsBody: 'You don’t have to do it all today. Just know what’s next.', export: 'Export JSON', import: 'Import JSON', reset: 'Reset sample data', guidance: 'A little guidance', savedLocally: 'Saved on this device', openMenu: 'Open menu', freshPerspective: 'A fresh perspective on what’s next', localExplanation: 'Local-first mode. Your data stays in this browser.', localMode: 'Local-first mode', switchToChinese: 'Switch to Chinese', switchToEnglish: 'Switch to English', missionControl: 'LESS LAST-MINUTE. MORE MOMENTUM.', headlineFirst: 'Big plans.', headlineSecond: 'Clear deadlines.', subtitle: 'A little clarity for everything you’re working toward.', newDeadline: 'New deadline', overview: 'Deadline overview', headsUp: 'Heads up', quickAdd: 'Quick add', quickPlaceholder: 'What’s on the horizon? Add a title, date, and category…', quickHint: 'Try “AWS Amplify submission 2027-01-15 competition” · date and category are optional', quickHintPreview: ' → due {date} · {category}', search: 'Search deadlines', searchPlaceholder: 'Find a deadline…', allCategories: 'All categories', openDeadlines: 'Open deadlines', allStatuses: 'All statuses', statusFilter: 'Filter by status', sort: 'Sort deadlines', sortSoonest: 'Due soonest', sortLatest: 'Due latest', sortPriority: 'Priority first', clearFilters: 'Clear filters', chooseView: 'Choose a view', yourRadar: 'Your radar', count: '{count}', cat_competition: 'Competition', cat_internship: 'Internship', cat_exam: 'Exam', cat_thesis: 'Thesis', cat_personal: 'Personal', priority_high: 'High', priority_medium: 'Medium', priority_low: 'Low', status_todo: 'To do', status_doing: 'In progress', status_done: 'Completed', statWeek: 'Due this week', statWeekNote: '{count} open this week', statOverdue: 'Overdue', statOverdueNone: 'Looking good', statOverdueSome: 'Worth a closer look', statCompletion: 'Completion', statCompleteOf: '{done} of {total} completed', statStartJourney: 'A fresh start', statNext: 'Next up', statNextNone: 'All caught up', statNextNoneHint: 'No upcoming deadlines', statNothingDue: 'No upcoming dates', overdue: 'Overdue', today: 'Today', thisWeek: 'This week', week: 'week', later: 'Later', emptyLane: 'Room to breathe', emptyAll: 'You’re all caught up.', emptyAllBody: 'Everything you need to work toward will find a home here.', emptyFiltered: 'Nothing on this page.', emptyFilteredBody: 'Try another search or soften the filters to see more of your deadlines.', startRadar: 'Add a deadline', statusDone: 'Mark complete', statusUndo: 'Reopen deadline', priority: 'Priority', viewMilestones: '{done} of {total} steps complete', statusChange: 'Change status', editDeadline: 'Edit deadline', delete: 'Delete', edit: 'Edit', reminderBadge7: '7d reminder', reminderBadge3: '3d reminder', reminderBadge1: '1d reminder', reminderBadge0: 'Day-of reminder', reminder7: '7 days before', reminder3: '3 days before', reminder1: '1 day before', reminder0: 'On the day', conflictWeek: 'A busy week ahead', conflictDay: 'Dates are bunching up', conflictWeekText: '{count} open deadlines fall in the week of {date}. A little breathing room can go a long way.', conflictDayText: '{count} open deadlines land on {date}. Take a look and decide what can move.', seeThatWeek: 'See week', seeThatDay: 'See that day', reminderHeading: 'Friendly nudge:', reminderBodyMany: '{count} deadlines are inside their reminder window.', reminderItem: '“{title}” is due {when}', todayAt: 'today at {time}', nextIn: 'in {countdown}', nextOverdue: 'past due', dueIn: 'in {countdown}', dueToday: 'today, {time}', dueAt: '{date} at {time}', countdownNow: 'now', countdownOverdue: 'past due', countdownDays: '{days}d {hours}h', countdownHours: '{hours}h {minutes}m', countdownMinutes: '{minutes}m', makeItHappen: 'MAKE ROOM FOR WHAT’S NEXT', titleLabel: 'What are you working toward?', titlePlaceholder: 'Give your next big thing a name', category: 'Category', dueDate: 'Due date', dueTime: 'Time', status: 'Status', notes: 'Notes', optional: 'optional', notesPlaceholder: 'Links, requirements, or a note to future you…', milestones: 'Milestones', oneStep: 'ONE STEP AT A TIME', newMilestone: 'New milestone', milestonePlaceholder: 'Break it into a smaller step…', add: 'Add', remindMe: 'Keep it on my radar', reminderHint: 'In-app reminders, whenever you check in. No noisy notifications.', createDeadline: 'Create deadline', saveChanges: 'Save changes', cancel: 'Cancel', close: 'Close', timezone: 'Times follow your local timezone ({timezone}).', titleRequired: 'Give this deadline a name first.', dateRequired: 'Choose a valid date and time.', dateTooFar: 'Deadlines must fall before the year 9999.', categoryRequired: 'Choose a category.', priorityRequired: 'Choose a priority.', statusRequired: 'Choose a status.', reminderDatePassed: 'This deadline has already passed. Please choose a future date or save it as completed.', duplicateMilestone: 'A milestone with that name is already here.', quickEmpty: 'Add a title to your quick note first.', quickInvalidDate: 'That date or time is not valid. Try YYYY-MM-DD.', quickMissingTitle: 'Add a few words so there’s something to look forward to.', quickTitleLong: 'Keep your title to 160 characters.', addSuccess: 'A new thing is on your radar.', updateSuccess: 'Saved. Your plans are up to date.', deleteTitle: 'Remove this deadline?', deleteBody: '“{title}” will be removed permanently. This can’t be undone.', deleteConfirm: 'Delete deadline', deleteSuccess: 'Deadline removed.', resetTitle: 'Start with a fresh set of samples?', resetBody: 'Your current deadlines will be permanently replaced by four generic examples.', resetConfirm: 'Reset samples', resetSuccess: 'Sample deadlines are back on your radar.', resetFailure: 'The sample deadlines could not be saved. Your existing plans are safe.', importTitle: 'Replace current deadlines?', importBody: 'This JSON file contains {count} deadlines. Replacing your current list cannot be undone.', importConfirm: 'Replace deadlines', importSuccess: 'Your deadlines are back on your radar.', importWrong: 'That file could not be read.', importInvalid: 'This JSON file does not match the Deadline Radar format.', exportSuccess: 'Your backup is ready.', exportFailure: 'Your browser couldn’t start the download.', noStorage: 'Browser storage is unavailable or full. Changes will not survive closing this tab.', footerNote: 'A calmer way to move things forward.', footerPrivacy: 'Your plans. Your pace. Your data.', todayLabel: 'Today', taskLabel: 'Deadline', noneScheduled: 'Nothing penciled in.', addForDay: 'Add to this day', thisDay: 'YOUR DAY', agendaCount: '{count} deadlines', returnToToday: 'Today', completedHeading: 'In your rearview', completedNote: '{count} completed · {label}', completedSingular: 'deadline', completedPlural: 'deadlines', showAllCompleted: 'Show {count} more', hideCompleted: 'Show fewer', removeMilestone: 'Remove milestone', milestoneDone: 'Mark milestone complete', milestoneUndo: 'Mark milestone incomplete', noMilestones: 'No milestones yet.', listDue: 'Due date', listCategory: 'Category', listPriority: 'Priority', listStatus: 'Status', listActions: 'Actions', ariaCalendar: 'Calendar month view', helpTitle: 'Meet your radar.', helpShortcuts: 'Thoughtful little shortcuts', helpAdd: 'Quick add', helpAddBody: 'Write a title first. Add an optional date such as 2027-01-15 and category word such as competition, internship, exam, thesis, or personal. A missing time uses 5:00 PM local time.', helpViews: 'Three ways to get perspective', helpViewsBody: 'Radar groups open work by urgency. List brings search, filters, and sorting together. Calendar shows your month; select a date for its agenda.', helpPrivacy: 'Local first, for real', helpPrivacyBody: 'Deadlines stay in this browser. Nothing is sent to AWS; sign-in is not required. Export a JSON backup before switching devices.', shortcutNew: 'Create a deadline', shortcutSearch: 'Jump to search', shortcutHelp: 'Open this guidance', nothingHere: 'Nothing is scheduled that day.', previousMonth: 'Previous month', nextMonth: 'Next month', completedTitle: 'In your rearview', statusDoneToast: 'Nicely done. That one’s off your plate.', statusReopenedToast: 'Back on your radar.', quickAddedToast: 'One less thing to hold in your head.', reminderDismiss: 'Dismiss reminders for now', reminderDismissed: 'Reminders dismissed for this visit.', month0: 'January', month1: 'February', month2: 'March', month3: 'April', month4: 'May', month5: 'June', month6: 'July', month7: 'August', month8: 'September', month9: 'October', month10: 'November', month11: 'December', weekday0: 'Monday', weekday1: 'Tuesday', weekday2: 'Wednesday', weekday3: 'Thursday', weekday4: 'Friday', weekday5: 'Saturday', weekday6: 'Sunday', sampleHackathon: 'AWS Amplify Your Ideas submission', sampleApplication: 'Summer internship application closes', sampleThesis: 'Thesis proposal defense', sampleExam: 'Statistics final exam', sampleMilestoneOne: 'Outline the application answers', sampleMilestoneTwo: 'Ask a mentor for feedback', sampleMilestoneThree: 'Submit the final application', sampleThesisMilestone: 'Confirm committee availability', sampleThesisSecond: 'Prepare proposal slides', selectedDate: 'Selected day'
  };

  const zh = {
    skip: '跳至截止事项', closeMenu: '关闭菜单', workspaceNav: '工作区导航', views: '视图', home: 'Deadline Radar 首页', myWorkspace: '我的工作区', personalSpace: '个人空间', radar: '雷达', list: '所有截止事项', listShort: '列表', calendar: '日历', categories: '类别', categoryFilter: '按类别筛选', smallSteps: '步步踏实，成就大事。', smallStepsBody: '不必今天完成一切，先看清下一步。', export: '导出 JSON', import: '导入 JSON', reset: '重置示例数据', guidance: '使用指南', savedLocally: '已保存在此设备', openMenu: '打开菜单', freshPerspective: '清晰安排接下来的每一步', localExplanation: '本地优先模式。你的数据只保存在此浏览器中。', localMode: '本地优先', switchToChinese: '切换到中文', switchToEnglish: '切换到英文', missionControl: '少些临时抱佛脚，多些稳步向前。', headlineFirst: '计划不小。', headlineSecond: '期限清晰。', subtitle: '让每一个目标，都有清晰的下一步。', newDeadline: '添加截止事项', overview: '截止事项概览', headsUp: '提前关注', quickAdd: '快速添加', quickPlaceholder: '接下来有什么安排？填写标题、日期和类别……', quickHint: '试试“AWS Amplify 提交 2027-01-15 比赛” · 日期和类别都可以不填', quickHintPreview: ' → 截止 {date} · {category}', search: '搜索截止事项', searchPlaceholder: '查找截止事项……', allCategories: '所有类别', openDeadlines: '未完成事项', allStatuses: '所有状态', statusFilter: '按状态筛选', sort: '排序', sortSoonest: '最早截止', sortLatest: '最晚截止', sortPriority: '优先级靠前', clearFilters: '清除筛选', chooseView: '选择视图', yourRadar: '截止事项雷达', count: '{count}', cat_competition: '比赛', cat_internship: '实习', cat_exam: '考试', cat_thesis: '论文', cat_personal: '个人', priority_high: '高', priority_medium: '中', priority_low: '低', status_todo: '待开始', status_doing: '进行中', status_done: '已完成', statWeek: '本周截止', statWeekNote: '本周有 {count} 项待办', statOverdue: '已过期', statOverdueNone: '目前安排得不错', statOverdueSome: '看看能否重新安排', statCompletion: '完成进度', statCompleteOf: '已完成 {done}/{total} 项', statStartJourney: '新的开始', statNext: '下一个事项', statNextNone: '目前没有待办', statNextNoneHint: '没有即将到期的事项', statNothingDue: '没有临近日期', overdue: '已过期', today: '今天', thisWeek: '本周', week: '周', later: '以后', emptyLane: '稍作喘息', emptyAll: '安排得井井有条。', emptyAllBody: '想完成的每件大事，都可以从这里开始。', emptyFiltered: '这里暂时没有内容。', emptyFilteredBody: '试试更换搜索词，或调整筛选条件，查看更多安排。', startRadar: '添加截止事项', statusDone: '标记为已完成', statusUndo: '重新打开此事项', priority: '优先级', viewMilestones: '已完成 {done}/{total} 个步骤', statusChange: '更改状态', editDeadline: '编辑截止事项', delete: '删除', edit: '编辑', reminderBadge7: '提前 7 天提醒', reminderBadge3: '提前 3 天提醒', reminderBadge1: '提前 1 天提醒', reminderBadge0: '当天提醒', reminder7: '提前 7 天', reminder3: '提前 3 天', reminder1: '提前 1 天', reminder0: '截止当天', conflictWeek: '这周的安排比较紧', conflictDay: '同一天的安排有些集中', conflictWeekText: '从 {date} 开始的这一周有 {count} 项未完成事项。不妨提前留出一点缓冲。', conflictDayText: '{date} 有 {count} 项未完成事项。看看有没有可以提前或调整的安排。', seeThatWeek: '查看本周', seeThatDay: '查看当天', reminderHeading: '温馨提醒：', reminderBodyMany: '{count} 项事项已进入你设置的提醒时段。', reminderItem: '“{title}”{when}截止', todayAt: '今天 {time}', nextIn: '{countdown}后', nextOverdue: '已经逾期', dueIn: '{countdown}后', dueToday: '今天 {time}', dueAt: '{date} {time}', countdownNow: '现在', countdownOverdue: '已经逾期', countdownDays: '{days}天 {hours}小时', countdownHours: '{hours}小时 {minutes}分', countdownMinutes: '{minutes}分', makeItHappen: '为下一步腾出空间', titleLabel: '你正在为什么努力？', titlePlaceholder: '给下一件重要的事起个名字', category: '类别', dueDate: '截止日期', dueTime: '时间', status: '状态', notes: '备注', optional: '选填', notesPlaceholder: '链接、要求，或留给未来自己的几句话……', milestones: '里程碑', oneStep: '一步一步来', newMilestone: '新里程碑', milestonePlaceholder: '将任务拆分成更小的步骤……', add: '添加', remindMe: '把它留在我的雷达上', reminderHint: '打开应用时查看提醒，不会打扰你。', createDeadline: '创建事项', saveChanges: '保存修改', cancel: '取消', close: '关闭', timezone: '截止时间使用本地时区（{timezone}）。', titleRequired: '请先为这个事项起个名字。', dateRequired: '请选择有效的日期和时间。', dateTooFar: '截止日期必须早于公元 9999 年。', categoryRequired: '请选择类别。', priorityRequired: '请选择优先级。', statusRequired: '请选择状态。', reminderDatePassed: '这个截止日期已经过去。请选择未来的时间，或将状态改为已完成。', duplicateMilestone: '已存在同名的里程碑。', quickEmpty: '请先输入快速添加的事项名称。', quickInvalidDate: '日期或时间无效，请使用 YYYY-MM-DD 格式。', quickMissingTitle: '请再写几个字，为下一步定个目标。', quickTitleLong: '标题请控制在 160 个字符以内。', addSuccess: '新目标已经加入雷达。', updateSuccess: '已保存，安排已更新。', deleteTitle: '删除这项截止事项？', deleteBody: '“{title}”将被永久删除，且无法撤销。', deleteConfirm: '删除事项', deleteSuccess: '事项已删除。', resetTitle: '要重新载入示例安排吗？', resetBody: '当前所有事项将被四个通用示例取代。', resetConfirm: '重置示例', resetSuccess: '示例安排已重新载入。', resetFailure: '无法保存示例安排，原有数据仍然安全。', importTitle: '替换当前截止事项？', importBody: '此 JSON 文件中有 {count} 项截止事项。替换当前列表后无法撤销。', importConfirm: '替换事项', importSuccess: '截止事项已导入。', importWrong: '无法读取这个文件。', importInvalid: '此 JSON 文件不符合 Deadline Radar 格式。', exportSuccess: '备份文件已准备好。', exportFailure: '浏览器无法开始下载。', noStorage: '浏览器存储不可用或空间已满，关闭标签页后更改可能无法保留。', footerNote: '让每一步都走得更踏实。', footerPrivacy: '你的计划、你的节奏、你的数据。', todayLabel: '今天', taskLabel: '截止事项', noneScheduled: '这一天暂时没有安排。', addForDay: '添加到这一天', thisDay: '这一天的安排', agendaCount: '共 {count} 项', returnToToday: '今天', completedHeading: '已经完成', completedNote: '已完成 {count} 项{label}', completedSingular: '截止事项', completedPlural: '截止事项', showAllCompleted: '再显示 {count} 项', hideCompleted: '收起', removeMilestone: '删除里程碑', milestoneDone: '标记里程碑已完成', milestoneUndo: '标记里程碑未完成', noMilestones: '还没有里程碑。', listDue: '截止时间', listCategory: '类别', listPriority: '优先级', listStatus: '状态', listActions: '操作', ariaCalendar: '月历', helpTitle: '认识你的雷达。', helpShortcuts: '方便的小快捷键', helpAdd: '快速添加', helpAddBody: '先输入事项名称，可选填日期（例如 2027-01-15）和类别（比赛、实习、考试、论文或个人）。未填写时间时使用本地时间下午 5 点。', helpViews: '三种视角', helpViewsBody: '雷达按紧迫程度分类。列表提供搜索、筛选和排序。日历展示每月安排，选择日期即可查看当天事项。', helpPrivacy: '数据优先保存在本地', helpPrivacyBody: '截止日期保存在此浏览器中，不会发送到 AWS，也无需登录。更换设备前，请导出 JSON 备份。', shortcutNew: '创建新的截止事项', shortcutSearch: '跳到搜索框', shortcutHelp: '打开使用指南', nothingHere: '这一天暂时没有安排。', previousMonth: '上个月', nextMonth: '下个月', statusDoneToast: '太棒了，这件事可以放下了。', statusReopenedToast: '已重新加入你的雷达。', quickAddedToast: '少了一件要惦记的事。', reminderDismiss: '暂时关闭提醒', reminderDismissed: '本次提醒已关闭。', month0: '一月', month1: '二月', month2: '三月', month3: '四月', month4: '五月', month5: '六月', month6: '七月', month7: '八月', month8: '九月', month9: '十月', month10: '十一月', month11: '十二月', weekday0: '周一', weekday1: '周二', weekday2: '周三', weekday3: '周四', weekday4: '周五', weekday5: '周六', weekday6: '周日', sampleHackathon: 'AWS Amplify Your Ideas 投稿截止', sampleApplication: '暑期实习申请截止', sampleThesis: '论文开题答辩', sampleExam: '统计学期末考试', sampleMilestoneOne: '完成申请问题提纲', sampleMilestoneTwo: '请导师帮忙反馈', sampleMilestoneThree: '提交最终申请', sampleThesisMilestone: '确认委员会时间', sampleThesisSecond: '准备开题演示文稿', selectedDate: '所选日期'
  };

  Object.assign(en, { items: 'deadlines', milestoneTooLong: 'Keep each milestone under 200 characters.', sampleHackathon: 'Hackathon submission', nudge: 'Friendly nudge:', completedTitle: 'Completed deadlines' });
  Object.assign(zh, { items: '项截止事项', milestoneTooLong: '每项里程碑请控制在 200 个字符以内。', sampleHackathon: '黑客松项目投稿截止', nudge: '温馨提醒：', completedTitle: '已完成事项' });
  const T = { en, zh };
  const E = (id) => document.getElementById(id);
  const ui = {
    sidebar: E('sidebar'), overlay: E('sidebar-overlay'), menu: E('menu-toggle'), today: E('today-label'), language: E('language-toggle'), languageLabel: E('language-label'), stats: E('stats'), alerts: E('alerts'), quickForm: E('quick-add-form'), quickInput: E('quick-add-input'), quickHint: E('quick-add-hint'), viewHeading: E('view-heading'), resultCount: E('result-count'), viewContent: E('view-content'), categoryNav: E('category-nav'), categoryFilter: E('category-filter'), statusFilter: E('status-filter'), sort: E('sort-select'), search: E('search-input'), filterSummary: E('filter-summary'), filterSummaryText: E('filter-summary-text'), dialog: E('deadline-dialog'), form: E('deadline-form'), editorTitle: E('editor-title'), title: E('deadline-title'), category: E('deadline-category'), priority: E('deadline-priority'), date: E('deadline-date'), time: E('deadline-time'), status: E('deadline-status'), notes: E('deadline-notes'), timezone: E('timezone-hint'), milestoneList: E('milestone-list'), milestoneInput: E('milestone-input'), editorError: E('editor-error'), delete: E('delete-deadline'), save: E('save-deadline'), confirm: E('confirm-dialog'), confirmTitle: E('confirm-title'), confirmBody: E('confirm-body'), confirmAccept: E('confirm-accept'), help: E('help-dialog'), helpContent: E('help-content'), import: E('import-file'), storage: E('storage-warning'), toast: E('toast-region'), saveStatus: E('save-status')
  };

  let language = 'en';
  let storageHealthy = true;
  try { language = localStorage.getItem(LANGUAGE_KEY) === 'zh' ? 'zh' : 'en'; } catch (_) { storageHealthy = false; }

  const translate = (key, values = {}) => {
    let result = (T[language] && T[language][key]) || en[key] || key;
    return result.replace(/\{(\w+)\}/g, (match, name) => values[name] === undefined ? match : String(values[name]));
  };

  const escapeHtml = (value) => String(value == null ? '' : value).replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
  const icons = (name) => `<svg class="icon" aria-hidden="true"><use href="#icon-${name}"></use></svg>`;
  const dateKey = (value) => Logic.dateKey(value);
  const localDate = (value, dateOnly = false) => {
    const date = Logic.asDate(value);
    if (!date) return '—';
    return new Intl.DateTimeFormat(language === 'zh' ? 'zh-CN' : 'en', dateOnly ? { day: 'numeric', month: 'short', year: 'numeric' } : { day: 'numeric', month: 'short', year: 'numeric' }).format(date);
  };
  const localTime = (value) => {
    const date = Logic.asDate(value);
    return date ? new Intl.DateTimeFormat(language === 'zh' ? 'zh-CN' : 'en', { hour: 'numeric', minute: '2-digit' }).format(date) : '';
  };
  const countdownText = (value) => {
    const countdown = Logic.getCountdown(value);
    if (countdown.direction === 'invalid') return '';
    if (countdown.direction === 'overdue') return translate('countdownOverdue');
    if (countdown.direction === 'now') return translate('countdownNow');
    if (countdown.days) return translate('countdownDays', countdown);
    if (countdown.hours) return translate('countdownHours', countdown);
    return translate('countdownMinutes', countdown);
  };
  const zonename = () => Intl.DateTimeFormat().resolvedOptions().timeZone || 'local time';
  const makeId = (prefix) => `${prefix || 'deadline'}-${window.crypto && crypto.randomUUID ? crypto.randomUUID() : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`}`;

  function makeSamples(now = new Date()) {
    const dueAfter = (days, hours, minutes = 0) => {
      const date = Logic.addDays(now, days);
      date.setHours(hours, minutes, 0, 0);
      return date.toISOString();
    };
    const stamp = now.toISOString();
    return [
      { id: 'sample-hackathon', title: translate('sampleHackathon'), category: 'competition', dueAt: dueAfter(2, 17), priority: 'high', status: 'doing', notes: 'Bring the story, screenshots, and product demo together.', milestones: [{ id: 'sample-hackathon-story', text: 'Draft a clear submission story', done: false }, { id: 'sample-hackathon-demo', text: 'Polish the live product demo', done: true }], reminderOffsets: [...REMINDERS], createdAt: stamp, updatedAt: stamp },
      { id: 'sample-internship', title: translate('sampleApplication'), category: 'internship', dueAt: dueAfter(6, 23, 59), priority: 'high', status: 'doing', notes: '', milestones: [{ id: 'sample-app-answers', text: translate('sampleMilestoneOne'), done: true }, { id: 'sample-app-feedback', text: translate('sampleMilestoneTwo'), done: false }, { id: 'sample-app-submit', text: translate('sampleMilestoneThree'), done: false }], reminderOffsets: [...REMINDERS], createdAt: stamp, updatedAt: stamp },
      { id: 'sample-thesis', title: translate('sampleThesis'), category: 'thesis', dueAt: dueAfter(10, 10), priority: 'medium', status: 'todo', notes: '', milestones: [{ id: 'sample-thesis-committee', text: translate('sampleThesisMilestone'), done: false }, { id: 'sample-thesis-slides', text: translate('sampleThesisSecond'), done: false }], reminderOffsets: [7, 3, 1], createdAt: stamp, updatedAt: stamp },
      { id: 'sample-exam', title: translate('sampleExam'), category: 'exam', dueAt: dueAfter(16, 9), priority: 'medium', status: 'todo', notes: '', milestones: [], reminderOffsets: [...REMINDERS], createdAt: stamp, updatedAt: stamp }
    ];
  }

  function loadRecords() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw !== null) return Logic.validateImport(JSON.parse(raw));
    } catch (_) {
      storageHealthy = false;
    }
    const samples = makeSamples();
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(samples)); } catch (_) { storageHealthy = false; }
    return samples;
  }

  let deadlines = loadRecords();
  let currentView = 'radar';
  let selectedCategory = 'all';
  let filterStatus = 'open';
  let sortOrder = 'due-asc';
  let searchText = '';
  let editingId = null;
  let editorMilestones = [];
  let selectedDay = dateKey(new Date());
  let currentMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
  let showAllCompleted = false;
  let mobileMenuOpen = false;
  let confirmationResolve = null;
  let toastTimer = null;

  function setStorageWarning() {
    ui.storage.hidden = storageHealthy;
    ui.storage.textContent = storageHealthy ? '' : translate('noStorage');
    ui.saveStatus.classList.toggle('unsaved', !storageHealthy);
    const label = ui.saveStatus.querySelector('[data-i18n]');
    if (label) label.textContent = storageHealthy ? translate('savedLocally') : translate('noStorage');
  }

  function persist(next) {
    deadlines = next;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(deadlines));
      storageHealthy = true;
    } catch (_) {
      storageHealthy = false;
    }
    setStorageWarning();
    return true;
  }

  function updateStaticCopy() {
    document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en';
    document.body.lang = document.documentElement.lang;
    document.title = `Deadline Radar — ${translate('headlineSecond')}`;
    document.querySelectorAll('[data-i18n]').forEach((node) => { node.textContent = translate(node.dataset.i18n); });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((node) => { node.placeholder = translate(node.dataset.i18nPlaceholder); });
    document.querySelectorAll('[data-i18n-title]').forEach((node) => { node.title = translate(node.dataset.i18nTitle); });
    document.querySelectorAll('[data-i18n-aria]').forEach((node) => { node.setAttribute('aria-label', translate(node.dataset.i18nAria)); });
    ui.language.setAttribute('aria-label', translate(language === 'en' ? 'switchToChinese' : 'switchToEnglish'));
    ui.languageLabel.textContent = language === 'en' ? '中文' : 'EN';
    ui.today.textContent = localDate(new Date());
    ui.quickHint.textContent = translate('quickHint');
    ui.timezone.textContent = translate('timezone', { timezone: zonename() });
    setStorageWarning();
  }

  function renderCategories() {
    const countOpen = (category) => deadlines.filter((item) => item.status !== 'done' && (category === 'all' || item.category === category)).length;
    const navItem = (category, label) => `<button type="button" class="category-item${selectedCategory === category ? ' active' : ''}" data-category="${category}" aria-pressed="${selectedCategory === category}"><span class="category-dot${category === 'all' ? '' : ` category-${category}`}"></span><span>${escapeHtml(label)}</span><span class="category-count">${countOpen(category)}</span></button>`;
    ui.categoryNav.innerHTML = [navItem('all', translate('allCategories')), ...CATEGORIES.map((category) => navItem(category, translate(`cat_${category}`)))].join('');
  }

  function filteredRecords() {
    return Logic.filterDeadlines(deadlines, { search: searchText, category: selectedCategory, status: filterStatus, sort: sortOrder });
  }

  function renderStats() {
    const stats = Logic.getStats(deadlines);
    const next = stats.nextDeadline;
    ui.stats.innerHTML = `<article class="stat-card stat-week"><div class="stat-top"><span class="stat-label">${escapeHtml(translate('statWeek'))}</span>${icons('calendar')}</div><div class="stat-value-row"><strong class="stat-value">${stats.dueThisWeek}</strong></div><p class="stat-footnote">${escapeHtml(translate('statWeekNote', { count: stats.dueThisWeek }))}</p></article>
      <article class="stat-card stat-overdue"><div class="stat-top"><span class="stat-label">${escapeHtml(translate('statOverdue'))}</span>${icons('alert')}</div><div class="stat-value-row"><strong class="stat-value">${stats.overdue}</strong></div><p class="stat-footnote">${escapeHtml(translate(stats.overdue ? 'statOverdueSome' : 'statOverdueNone'))}</p></article>
      <article class="stat-card stat-completion"><div class="stat-top"><span class="stat-label">${escapeHtml(translate('statCompletion'))}</span><span class="stat-progress" aria-hidden="true"><span style="width:${stats.completionRate}%"></span></span>${icons('check')}</div><div class="stat-value-row"><strong class="stat-value">${stats.completionRate}<small>%</small></strong></div><p class="stat-footnote">${escapeHtml(stats.total ? translate('statCompleteOf', { done: stats.completed, total: stats.total }) : translate('statStartJourney'))}</p></article>
      <article class="stat-card stat-next"><div class="stat-top"><span class="stat-label">${escapeHtml(translate('statNext'))}</span>${icons('clock')}</div><div class="stat-value-row"><strong class="stat-value">${escapeHtml(next ? translate('nextIn', { countdown: countdownText(next.dueAt) }) : translate('statNextNone'))}</strong></div><p class="stat-footnote" title="${next ? escapeHtml(next.title) : ''}">${next ? escapeHtml(next.title) + ` · ${escapeHtml(localDate(next.dueAt, true))}` : escapeHtml(translate('statNextNoneHint'))}</p></article>`;
    E('nav-open-count').textContent = stats.open;
  }

  function activeReminders() {
    let acknowledged = [];
    try { acknowledged = JSON.parse(localStorage.getItem(ACK_KEY) || '[]'); } catch (_) { acknowledged = []; }
    if (!Array.isArray(acknowledged)) acknowledged = [];
    return Logic.getActiveReminders(deadlines).filter((item) => !acknowledged.includes(item.key));
  }

  function renderAlerts() {
    const parts = Logic.findConflicts(deadlines).map((item) => {
      const anchor = item.key;
      const asDate = Logic.asDate(`${anchor}T12:00:00`);
      const date = localDate(asDate);
      const week = item.type === 'week';
      return `<div class="conflict-banner">${icons('alert')}<div class="conflict-copy"><div class="conflict-title">${escapeHtml(translate(week ? 'conflictWeek' : 'conflictDay'))}</div><p class="conflict-detail">${escapeHtml(translate(week ? 'conflictWeekText' : 'conflictDayText', { count: item.count, date }))}</p></div><button type="button" class="text-button" data-conflict-type="${item.type}" data-conflict-date="${anchor}" aria-label="${escapeHtml(`${translate(week ? 'seeThatWeek' : 'seeThatDay')}: ${date}`)}">${escapeHtml(translate(week ? 'seeThatWeek' : 'seeThatDay'))} ${icons('arrow')}</button></div>`;
    });
    const items = activeReminders();
    if (items.length) {
      const details = items.map((item) => {
        const when = item.offset === 0 ? translate('todayAt', { time: localTime(item.dueAt) }) : translate('dueIn', { countdown: countdownText(item.dueAt) });
        return `<span>${escapeHtml(translate('reminderItem', { title: item.title, when }))}</span>`;
      });
      parts.push(`<div class="reminder-banner" data-reminder-keys="${escapeHtml(items.map((item) => item.key).join('|'))}">${icons('bell')}<span class="reminder-copy"><strong>${escapeHtml(translate('reminderHeading'))}</strong> ${details.join(' · ')}</span><button type="button" class="icon-button dismiss-reminders" aria-label="${escapeHtml(translate('reminderDismiss'))}">${icons('close')}</button></div>`);
    }
    ui.alerts.innerHTML = parts.join('');
  }

  function renderReminderBadges(deadline) {
    const offsets = (deadline.reminderOffsets || []).filter((offset) => REMINDERS.includes(offset));
    return offsets.length ? `<div class="reminder-tags" aria-label="${escapeHtml(offsets.map((offset) => translate(`reminderBadge${offset}`)).join(', '))}">${offsets.map((offset) => `<span class="reminder-tag" title="${escapeHtml(translate(`reminderBadge${offset}`))}">${offset}d</span>`).join('')}</div>` : '';
  }

  function renderCard(deadline) {
    const urgency = Logic.getUrgency(deadline);
    const done = deadline.status === 'done';
    const milestones = deadline.milestones || [];
    const completedSteps = milestones.filter((item) => item.done).length;
    const checklist = milestones.length ? `<div class="card-milestones"><div class="milestone-progress-label"><span>${escapeHtml(translate('milestones'))}</span><span>${escapeHtml(translate('viewMilestones', { done: completedSteps, total: milestones.length }))}</span></div><div class="milestone-progress" role="progressbar" aria-label="${escapeHtml(translate('milestones'))}" aria-valuemin="0" aria-valuemax="${milestones.length}" aria-valuenow="${completedSteps}"><span style="width:${Math.round(completedSteps / milestones.length * 100)}%"></span></div><div class="card-checklist">${milestones.slice(0, 3).map((milestone) => `<button type="button" class="card-step${milestone.done ? ' is-checked' : ''}" data-milestone-toggle="${escapeHtml(deadline.id)}:${escapeHtml(milestone.id)}" aria-pressed="${milestone.done}" aria-label="${escapeHtml(`${translate(milestone.done ? 'milestoneUndo' : 'milestoneDone')}: ${milestone.text}`)}"><span class="mini-checkbox">${milestone.done ? icons('check') : ''}</span><span class="card-step-text">${escapeHtml(milestone.text)}</span></button>`).join('')}</div></div>` : '';
    const dueCopy = done ? translate('status_done') : urgency === 'overdue' ? translate('countdownOverdue') : urgency === 'today' ? translate('dueToday', { time: localTime(deadline.dueAt) }) : translate('dueIn', { countdown: countdownText(deadline.dueAt) });
    const dateCopy = translate('dueAt', { date: localDate(deadline.dueAt, true), time: localTime(deadline.dueAt) });
    return `<article class="deadline-card${done ? ' is-done' : ''}${urgency === 'overdue' ? ' is-overdue' : ''}" data-id="${escapeHtml(deadline.id)}"><div class="card-topline"><span class="category-badge category-${deadline.category}"><span class="category-dot"></span>${escapeHtml(translate(`cat_${deadline.category}`))}</span>${renderReminderBadges(deadline)}<button type="button" class="icon-button" data-edit="${escapeHtml(deadline.id)}" aria-label="${escapeHtml(`${translate('editDeadline')}: ${deadline.title}`)}">${icons('edit')}</button></div><button type="button" class="card-title" data-edit="${escapeHtml(deadline.id)}">${escapeHtml(deadline.title)}</button><div class="card-countdown">${icons('clock')}<span>${escapeHtml(dueCopy)}</span></div><div class="card-date">${escapeHtml(dateCopy)}</div>${deadline.notes ? `<p class="card-notes" title="${escapeHtml(deadline.notes)}">${escapeHtml(deadline.notes)}</p>` : ''}${checklist}<div class="card-bottom"><button type="button" class="status-button status-${deadline.status}" data-cycle-status="${escapeHtml(deadline.id)}"><span class="status-dot"></span>${escapeHtml(translate(`status_${deadline.status}`))}</button><span class="priority-indicator priority-${deadline.priority}" title="${escapeHtml(`${translate('priority')}: ${translate(`priority_${deadline.priority}`)}`)}">${icons('flag')}${escapeHtml(translate(`priority_${deadline.priority}`))}</span><button type="button" class="done-button${done ? ' completed' : ''}" data-toggle-done="${escapeHtml(deadline.id)}" aria-label="${escapeHtml(translate(done ? 'statusUndo' : 'statusDone'))}" aria-pressed="${done}">${icons('check')}</button></div></article>`;
  }

  function renderEmpty(filtered) {
    const heading = filtered ? 'emptyFiltered' : 'emptyAll';
    const body = filtered ? 'emptyFilteredBody' : 'emptyAllBody';
    ui.viewContent.innerHTML = `<div class="empty-state"><div class="empty-art">${icons(filtered ? 'search' : 'radar')}</div><h3>${escapeHtml(translate(heading))}</h3><p>${escapeHtml(translate(body))}</p><button type="button" class="button button-primary" data-create-from-empty>${icons('plus')}${escapeHtml(translate('startRadar'))}</button></div>`;
  }

  function renderRadar(records) {
    if (!records.length) {
      renderEmpty(searchText.length > 0 || selectedCategory !== 'all' || filterStatus !== 'open');
      return;
    }
    const lanes = { overdue: [], today: [], week: [], later: [] };
    for (const item of records.filter((deadline) => deadline.status !== 'done')) lanes[Logic.getUrgency(item)].push(item);
    ui.viewContent.innerHTML = `<div class="radar-grid">${['overdue', 'today', 'week', 'later'].map((lane) => {
      const cards = lanes[lane].length ? lanes[lane].map(renderCard).join('') : `<div class="lane-empty">${icons(lane === 'overdue' ? 'spark' : 'check')}<span>${escapeHtml(translate('emptyLane'))}</span></div>`;
      return `<section class="radar-lane lane-${lane}" aria-label="${escapeHtml(translate(lane === 'week' ? 'thisWeek' : lane))} · ${lanes[lane].length}"><div class="lane-heading"><span class="lane-label"><span class="lane-dot"></span>${escapeHtml(translate(lane === 'week' ? 'thisWeek' : lane))}</span><span class="lane-count">${lanes[lane].length}</span></div><div class="lane-cards">${cards}</div><button type="button" class="lane-add" data-add-from-lane="${lane}">${icons('plus')}${escapeHtml(translate('newDeadline'))}</button></section>`;
    }).join('')}</div>${renderCompleted(records)}`;
  }

  function renderCompleted(records) {
    const completed = records.filter((item) => item.status === 'done').sort((first, second) => Logic.asDate(second.updatedAt) - Logic.asDate(first.updatedAt));
    if (!completed.length) return '';
    const shown = showAllCompleted ? completed : completed.slice(0, 4);
    const toggle = completed.length > 4 ? `<button type="button" data-toggle-completed>${escapeHtml(showAllCompleted ? translate('hideCompleted') : translate('showAllCompleted', { count: completed.length - 4 }))}</button>` : '';
    return `<section class="completed-section"><h3 class="completed-heading">${icons('check')}${escapeHtml(translate('completedHeading'))}<span class="lane-count">${completed.length}</span></h3><div class="completed-grid">${shown.map(renderCard).join('')}</div>${toggle ? `<div class="completed-summary">${icons('spark')}${escapeHtml(translate('completedNote', { count: completed.length, label: completed.length === 1 ? translate('completedSingular') : translate('completedPlural') }))} ${toggle}</div>` : ''}</section>`;
  }

  function renderList(records) {
    if (!records.length) return renderEmpty(searchText.length > 0 || selectedCategory !== 'all' || filterStatus !== 'open');
    ui.viewContent.innerHTML = `<div class="list-container"><table class="deadline-table"><thead><tr><th>${escapeHtml(translate('taskLabel'))}</th><th>${escapeHtml(translate('listDue'))}</th><th>${escapeHtml(translate('listCategory'))}</th><th>${escapeHtml(translate('listPriority'))}</th><th>${escapeHtml(translate('listStatus'))}</th><th><span class="sr-only">${escapeHtml(translate('listActions'))}</span></th></tr></thead><tbody>${records.map((item) => `<tr class="${item.status === 'done' ? 'is-done ' : ''}${Logic.getUrgency(item) === 'overdue' ? 'is-overdue' : ''}"><td class="title-cell" data-label="${escapeHtml(translate('taskLabel'))}"><button type="button" class="card-title" data-edit="${escapeHtml(item.id)}">${escapeHtml(item.title)}</button>${item.notes ? `<div class="list-notes">${escapeHtml(item.notes)}</div>` : ''}</td><td data-label="${escapeHtml(translate('listDue'))}"><div class="due-cell">${escapeHtml(localDate(item.dueAt, true))}<small>${escapeHtml(localTime(item.dueAt))} · ${escapeHtml(item.status === 'done' ? translate('status_done') : countdownText(item.dueAt))}</small></div></td><td data-label="${escapeHtml(translate('listCategory'))}"><span class="category-badge category-${item.category}"><span class="category-dot"></span>${escapeHtml(translate(`cat_${item.category}`))}</span></td><td data-label="${escapeHtml(translate('listPriority'))}"><span class="priority-indicator priority-${item.priority}">${icons('flag')}${escapeHtml(translate(`priority_${item.priority}`))}</span></td><td data-label="${escapeHtml(translate('listStatus'))}"><button type="button" class="status-button status-${item.status}" data-cycle-status="${escapeHtml(item.id)}"><span class="status-dot"></span>${escapeHtml(translate(`status_${item.status}`))}</button></td><td class="actions-cell" data-label="${escapeHtml(translate('listActions'))}"><div class="row-actions"><button type="button" class="done-button${item.status === 'done' ? ' completed' : ''}" data-toggle-done="${escapeHtml(item.id)}" aria-label="${escapeHtml(translate(item.status === 'done' ? 'statusUndo' : 'statusDone'))}">${icons('check')}</button><button type="button" class="icon-button" data-edit="${escapeHtml(item.id)}" aria-label="${escapeHtml(`${translate('editDeadline')}: ${item.title}`)}">${icons('edit')}</button></div></td></tr>`).join('')}</tbody></table></div>`;
  }

  function renderCalendar() {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const first = new Date(year, month, 1, 12);
    const last = new Date(year, month + 1, 0, 12);
    const offset = (first.getDay() + 6) % 7;
    const cellCount = Math.ceil((offset + last.getDate()) / 7) * 7;
    const today = dateKey(new Date());
    let cells = '';
    for (let index = 0; index < cellCount; index += 1) {
      const day = new Date(year, month, 1 - offset + index, 12);
      const key = dateKey(day);
      const items = deadlines.filter((item) => dateKey(item.dueAt) === key);
      const dots = items.slice(0, 3).map((item) => `<span class="category-dot category-${item.category}" aria-hidden="true"></span>`).join('');
      const flags = ['calendar-day', day.getMonth() !== month ? 'outside-month' : '', key === today ? 'is-today' : '', key === selectedDay ? 'selected' : ''].filter(Boolean).join(' ');
      cells += `<button type="button" class="${flags}" data-calendar-day="${key}" aria-pressed="${key === selectedDay}" aria-label="${escapeHtml(`${localDate(day)}${items.length ? ` · ${items.length} ${translate('items')}` : ''}`)}"><span class="day-number">${day.getDate()}</span><span class="day-dots">${dots}${items.length > 3 ? `<span class="day-more">+${items.length - 3}</span>` : ''}</span></button>`;
    }
    const date = Logic.asDate(`${selectedDay}T12:00:00`) || new Date();
    const agenda = deadlines.filter((item) => dateKey(item.dueAt) === selectedDay).sort((firstItem, secondItem) => Logic.asDate(firstItem.dueAt) - Logic.asDate(secondItem.dueAt));
    const weekdays = Array.from({ length: 7 }, (_, index) => `<span>${escapeHtml(translate(`weekday${index}`))}</span>`).join('');
    const agendaItems = agenda.length ? agenda.map((item) => `<article class="agenda-item"><span class="category-badge category-${item.category}"><span class="category-dot"></span>${escapeHtml(translate(`cat_${item.category}`))}</span><button type="button" class="card-title" data-edit="${escapeHtml(item.id)}">${escapeHtml(item.title)}</button><div class="agenda-time"><span>${icons('clock')} ${escapeHtml(localTime(item.dueAt))}</span><button type="button" class="done-button${item.status === 'done' ? ' completed' : ''}" data-toggle-done="${escapeHtml(item.id)}" aria-label="${escapeHtml(translate(item.status === 'done' ? 'statusUndo' : 'statusDone'))}">${icons('check')}</button></div></article>`).join('') : `<div class="agenda-empty">${escapeHtml(translate('nothingHere'))}</div>`;
    ui.viewContent.innerHTML = `<div class="calendar-container"><section class="calendar-panel" aria-label="${escapeHtml(translate('ariaCalendar'))}"><div class="calendar-toolbar"><h3>${escapeHtml(translate(`month${month}`))} ${year}</h3><div class="calendar-controls"><button type="button" class="button button-secondary" data-calendar-today>${escapeHtml(translate('returnToToday'))}</button><button type="button" class="icon-button previous-month" data-calendar-month="-1" aria-label="${escapeHtml(translate('previousMonth'))}">${icons('chevron')}</button><button type="button" class="icon-button" data-calendar-month="1" aria-label="${escapeHtml(translate('nextMonth'))}">${icons('chevron')}</button></div></div><div class="calendar-weekdays">${weekdays}</div><div class="calendar-grid">${cells}</div></section><aside class="day-agenda" aria-label="${escapeHtml(`${translate('selectedDate')}: ${localDate(date)}`)}"><p class="agenda-eyebrow">${escapeHtml(translate('thisDay'))}</p><h3>${escapeHtml(selectedDay === today ? translate('today') : localDate(date))}</h3><p class="agenda-count">${escapeHtml(translate('agendaCount', { count: agenda.length }))}</p>${agendaItems}<button type="button" class="button button-secondary agenda-add" data-add-day="${selectedDay}">${icons('plus')}${escapeHtml(translate('addForDay'))}</button></aside></div>`;
  }

  function render() {
    updateStaticCopy();
    renderCategories();
    renderStats();
    renderAlerts();
    const records = filteredRecords();
    ui.viewHeading.textContent = translate(currentView === 'radar' ? 'yourRadar' : currentView);
    ui.resultCount.textContent = String(records.length);
    ui.viewContent.replaceChildren();
    if (!deadlines.length) renderEmpty(false);
    else if (currentView === 'radar') renderRadar(filterStatus === 'open' ? Logic.filterDeadlines(deadlines, { search: searchText, category: selectedCategory, status: 'all', sort: sortOrder }) : records);
    else if (currentView === 'list') renderList(records);
    else renderCalendar();
    const filters = Boolean(searchText || selectedCategory !== 'all' || filterStatus !== 'open' || sortOrder !== 'due-asc');
    ui.filterSummary.hidden = !filters;
    if (filters) ui.filterSummaryText.textContent = `${records.length} · ${[searchText, selectedCategory === 'all' ? '' : translate(`cat_${selectedCategory}`), filterStatus === 'open' ? '' : translate(filterStatus === 'all' ? 'allStatuses' : `status_${filterStatus}`), sortOrder === 'due-asc' ? '' : translate(sortOrder === 'due-desc' ? 'sortLatest' : 'sortPriority')].filter(Boolean).join(' · ')}`;
  }

  function setView(view) {
    if (!['radar', 'list', 'calendar'].includes(view)) return;
    currentView = view;
    document.querySelectorAll('[data-view]').forEach((node) => {
      const selected = node.dataset.view === view;
      node.classList.toggle('active', node.classList.contains('nav-item') && selected);
      node.classList.toggle('selected', Boolean(node.closest('.view-switcher')) && selected);
      if (node.hasAttribute('aria-pressed')) node.setAttribute('aria-pressed', String(selected));
      if (node.classList.contains('nav-item')) {
        if (selected) node.setAttribute('aria-current', 'page');
        else node.removeAttribute('aria-current');
      }
    });
    render();
    if (mobileMenuOpen) setMobileMenu(false);
  }

  function localInput(value, part) {
    const date = Logic.asDate(value);
    if (!date) return '';
    if (part === 'time') return `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  }

  function renderMilestones() {
    ui.milestoneList.innerHTML = editorMilestones.length ? editorMilestones.map((item) => `<label class="milestone-edit-row${item.done ? ' is-checked' : ''}"><input type="checkbox" data-editor-milestone-check="${escapeHtml(item.id)}" ${item.done ? 'checked' : ''} aria-label="${escapeHtml(translate(item.done ? 'milestoneUndo' : 'milestoneDone'))}"><input type="text" data-editor-milestone-text="${escapeHtml(item.id)}" value="${escapeHtml(item.text)}" maxlength="200" aria-label="${escapeHtml(translate('newMilestone'))}"><button type="button" class="icon-button" data-remove-milestone="${escapeHtml(item.id)}" aria-label="${escapeHtml(translate('removeMilestone'))}">${icons('trash')}</button></label>`).join('') : `<p class="field-hint">${escapeHtml(translate('noMilestones'))}</p>`;
  }

  function openEditor(item = null, day = '') {
    editingId = item ? item.id : null;
    editorMilestones = item ? item.milestones.map((milestone) => ({ ...milestone })) : [];
    ui.form.reset();
    ui.editorError.hidden = true;
    ui.delete.hidden = !item;
    if (item) {
      ui.title.value = item.title;
      ui.category.value = item.category;
      ui.priority.value = item.priority;
      ui.date.value = localInput(item.dueAt, 'date');
      ui.time.value = localInput(item.dueAt, 'time');
      ui.status.value = item.status;
      ui.notes.value = item.notes || '';
    } else {
      const date = day ? new Date(`${day}T12:00:00`) : Logic.addDays(new Date(), 1);
      date.setHours(day ? 17 : 17, 0, 0, 0);
      ui.date.value = localInput(date, 'date');
      ui.time.value = localInput(date, 'time');
      ui.category.value = selectedCategory === 'all' ? 'competition' : selectedCategory;
      ui.priority.value = 'medium';
      ui.status.value = 'todo';
    }
    for (const input of ui.form.querySelectorAll('[name="reminders"]')) input.checked = item ? (item.reminderOffsets || []).includes(Number(input.value)) : true;
    updateEditorText();
    renderMilestones();
    if (!ui.dialog.open) ui.dialog.showModal();
    window.setTimeout(() => ui.title.focus(), 0);
  }

  function updateEditorText() {
    ui.editorTitle.textContent = translate(editingId ? 'editDeadline' : 'newDeadline');
    ui.save.textContent = translate(editingId ? 'saveChanges' : 'createDeadline');
  }

  function reportFormError(message) {
    ui.editorError.hidden = false;
    ui.editorError.textContent = translate(message);
  }

  function readLocalDeadline() {
    const parts = ui.date.value.split('-').map(Number);
    const time = ui.time.value.split(':').map(Number);
    if (parts.length !== 3 || parts.some((number) => !Number.isInteger(number)) || time.length !== 2 || time.some((number) => !Number.isInteger(number))) return null;
    const [year, month, day] = parts;
    const [hours, minutes] = time;
    if (year < 1 || year > 9998 || month < 1 || month > 12 || hours < 0 || hours > 23 || minutes < 0 || minutes > 59) return null;
    const value = new Date(year, month - 1, day, hours, minutes, 0, 0);
    return value.getFullYear() === year && value.getMonth() === month - 1 && value.getDate() === day && value.getHours() === hours && value.getMinutes() === minutes ? value : null;
  }

  function handleSave(event) {
    event.preventDefault();
    const title = ui.title.value.trim();
    const dueAt = readLocalDeadline();
    const previous = editingId ? deadlines.find((item) => item.id === editingId) : null;
    if (!title) return reportFormError('titleRequired');
    if (title.length > 160) return reportFormError('quickTitleLong');
    if (!dueAt) return reportFormError('dateRequired');
    const status = ui.status.value;
    if (dueAt < new Date() && status !== 'done' && (!previous || previous.status !== 'done')) return reportFormError('reminderDatePassed');
    const stamp = new Date().toISOString();
    const record = {
      id: previous ? previous.id : makeId('deadline'), title, category: ui.category.value,
      dueAt: dueAt.toISOString(), priority: ui.priority.value, status,
      notes: ui.notes.value.trim(), milestones: editorMilestones.map((item) => ({ ...item, text: item.text.trim() })).filter((item) => item.text),
      reminderOffsets: REMINDERS.filter((offset) => ui.form.querySelector(`[name="reminders"][value="${offset}"]`).checked),
      createdAt: previous ? previous.createdAt : stamp, updatedAt: stamp
    };
    deadlines = previous ? deadlines.map((item) => item.id === previous.id ? record : item) : [...deadlines, record];
    persist(deadlines);
    render();
    ui.dialog.close();
    editingId = null;
    showToast(translate(previous ? 'updateSuccess' : 'addSuccess'));
  }

  function showToast(message, error = false) {
    clearTimeout(toastTimer);
    ui.toast.innerHTML = `<div class="toast${error ? ' error' : ''}"><span class="toast-icon">${icons(error ? 'alert' : 'check')}</span><span>${escapeHtml(message)}</span></div>`;
    toastTimer = setTimeout(() => ui.toast.replaceChildren(), 3400);
  }

  function askConfirmation(kind, values = {}) {
    return new Promise((resolve) => {
      if (confirmationResolve) confirmationResolve(false);
      confirmationResolve = resolve;
      ui.confirmTitle.textContent = translate(`${kind}Title`);
      ui.confirmBody.textContent = translate(`${kind}Body`, values);
      ui.confirmAccept.textContent = translate(`${kind}Confirm`);
      ui.confirm.showModal();
      ui.confirmAccept.focus();
    });
  }

  function closeConfirmation(accepted) {
    if (!confirmationResolve) return;
    if (ui.confirm.open) ui.confirm.close();
    const resolve = confirmationResolve;
    confirmationResolve = null;
    resolve(Boolean(accepted));
  }

  function markDone(id) {
    const item = deadlines.find((deadline) => deadline.id === id);
    if (!item) return;
    const done = item.status !== 'done';
    deadlines = deadlines.map((deadline) => deadline.id === id ? { ...deadline, status: done ? 'done' : 'todo', updatedAt: new Date().toISOString() } : deadline);
    persist(deadlines);
    render();
    showToast(translate(done ? 'statusDoneToast' : 'statusReopenedToast'));
  }

  function cycleStatus(id) {
    const item = deadlines.find((deadline) => deadline.id === id);
    if (!item) return;
    const status = item.status === 'todo' ? 'doing' : item.status === 'doing' ? 'done' : 'todo';
    deadlines = deadlines.map((deadline) => deadline.id === id ? { ...deadline, status, updatedAt: new Date().toISOString() } : deadline);
    persist(deadlines);
    render();
    if (status === 'done') showToast(translate('statusDoneToast'));
  }

  async function deleteDeadline(id) {
    const item = deadlines.find((deadline) => deadline.id === id);
    if (!item) return;
    if (ui.dialog.open) ui.dialog.close();
    if (!await askConfirmation('delete', { title: item.title })) return;
    persist(deadlines.filter((deadline) => deadline.id !== id));
    render();
    showToast(translate('deleteSuccess'));
    editingId = null;
  }

  function toggleMilestone(deadlineId, milestoneId) {
    const stamp = new Date().toISOString();
    deadlines = deadlines.map((item) => item.id !== deadlineId ? item : { ...item, updatedAt: stamp, milestones: item.milestones.map((step) => step.id === milestoneId ? { ...step, done: !step.done } : step) });
    persist(deadlines);
    render();
  }

  function addMilestone() {
    const value = ui.milestoneInput.value.trim();
    if (!value) return ui.milestoneInput.focus();
    if (value.length > 200) return showToast(translate('milestoneTooLong'), true);
    if (editorMilestones.some((item) => item.text.toLowerCase() === value.toLowerCase())) return showToast(translate('duplicateMilestone'), true);
    editorMilestones.push({ id: makeId('milestone'), text: value, done: false });
    ui.milestoneInput.value = '';
    renderMilestones();
    ui.milestoneInput.focus();
  }

  function submitQuickAdd(event) {
    event.preventDefault();
    if (!ui.quickInput.value.trim()) {
      ui.quickHint.className = 'quick-add-hint error';
      ui.quickHint.textContent = translate('quickEmpty');
      ui.quickInput.focus();
      return;
    }
    const parsed = Logic.parseQuickAdd(ui.quickInput.value);
    const message = { empty: 'quickEmpty', invalid_date: 'quickInvalidDate', missing_title: 'quickMissingTitle', title_long: 'quickTitleLong' };
    if (parsed.error) {
      ui.quickHint.className = 'quick-add-hint error';
      ui.quickHint.textContent = translate(message[parsed.error] || 'quickHint');
      ui.quickInput.focus();
      return;
    }
    const stamp = new Date().toISOString();
    const record = { ...parsed, id: makeId('deadline'), priority: 'medium', status: 'todo', notes: '', milestones: [], reminderOffsets: [...REMINDERS], createdAt: stamp, updatedAt: stamp };
    persist([...deadlines, record]);
    render();
    ui.quickForm.reset();
    ui.quickHint.className = 'quick-add-hint';
    ui.quickHint.textContent = translate('quickHint');
    ui.quickInput.focus();
    showToast(translate('quickAddedToast'));
  }

  function previewQuickAdd() {
    const value = ui.quickInput.value.trim();
    if (!value) {
      ui.quickHint.className = 'quick-add-hint';
      ui.quickHint.textContent = translate('quickHint');
      return;
    }
    const parsed = Logic.parseQuickAdd(value);
    if (parsed.error) {
      ui.quickHint.className = 'quick-add-hint error';
      ui.quickHint.textContent = parsed.error === 'invalid_date' ? translate('quickInvalidDate') : translate('quickHint');
      return;
    }
    ui.quickHint.className = 'quick-add-hint preview';
    ui.quickHint.innerHTML = `${escapeHtml(parsed.title)}<strong>${escapeHtml(translate('quickHintPreview', { date: localDate(parsed.dueAt, true), category: translate(`cat_${parsed.category}`) }))}</strong>`;
  }

  async function deleteAllSamples() {
    if (!await askConfirmation('reset')) return;
    persist(makeSamples());
    selectedCategory = 'all';
    searchText = '';
    filterStatus = 'open';
    sortOrder = 'due-asc';
    ui.search.value = '';
    ui.categoryFilter.value = 'all';
    ui.statusFilter.value = 'open';
    ui.sort.value = 'due-asc';
    render();
    showToast(translate('resetSuccess'));
  }

  function exportBackup() {
    try {
      const data = JSON.stringify({ version: 1, product: 'Deadline Radar', exportedAt: new Date().toISOString(), deadlines }, null, 2);
      const url = URL.createObjectURL(new Blob([data], { type: 'application/json;charset=utf-8' }));
      const anchor = document.createElement('a');
      const today = new Date();
      anchor.href = url;
      anchor.download = `deadline-radar-${today.getFullYear()}${String(today.getMonth() + 1).padStart(2, '0')}${String(today.getDate()).padStart(2, '0')}.json`;
      document.body.append(anchor);
      anchor.click();
      anchor.remove();
      setTimeout(() => URL.revokeObjectURL(url), 2000);
      showToast(translate('exportSuccess'));
    } catch (_) { showToast(translate('exportFailure'), true); }
  }

  async function importBackup(file) {
    if (!file) return;
    try {
      if (file.size > 2 * 1024 * 1024) throw new SyntaxError('large');
      const imported = Logic.validateImport(JSON.parse(await file.text()));
      if (!await askConfirmation('import', { count: imported.length })) return;
      persist(imported);
      render();
      showToast(translate('importSuccess'));
    } catch (error) { showToast(translate(error instanceof SyntaxError ? 'importWrong' : 'importInvalid'), true); }
    finally { ui.import.value = ''; }
  }

  function goToConflict(type, value) {
    currentView = 'calendar';
    selectedDay = value;
    const date = Logic.asDate(`${value}T12:00:00`);
    if (date) currentMonth = new Date(date.getFullYear(), date.getMonth(), 1);
    setView('calendar');
  }

  function setMobileMenu(open) {
    mobileMenuOpen = open;
    ui.sidebar.classList.toggle('is-open', open);
    ui.overlay.hidden = !open;
    ui.menu.setAttribute('aria-expanded', String(open));
    if (open) ui.sidebar.querySelector('.nav-item').focus();
  }

  function showHelp() {
    ui.helpContent.innerHTML = `<section class="help-block"><h3>${escapeHtml(translate('helpAdd'))}</h3><p>${escapeHtml(translate('helpAddBody'))}</p></section><section class="help-block"><h3>${escapeHtml(translate('helpViews'))}</h3><p>${escapeHtml(translate('helpViewsBody'))}</p></section><section class="help-block"><h3>${escapeHtml(translate('helpPrivacy'))}</h3><p>${escapeHtml(translate('helpPrivacyBody'))}</p></section><section class="help-block"><h3>${escapeHtml(translate('helpShortcuts'))}</h3><div class="help-shortcuts"><kbd>N</kbd><span>${escapeHtml(translate('shortcutNew'))}</span><kbd>/</kbd><span>${escapeHtml(translate('shortcutSearch'))}</span><kbd>?</kbd><span>${escapeHtml(translate('shortcutHelp'))}</span></div></section>`;
    ui.help.showModal();
    E('help-close').focus();
  }

  document.addEventListener('click', (event) => {
    const target = event.target instanceof Element ? event.target.closest('button, a') : null;
    if (!target) return;
    if (target.matches('[data-view]')) return setView(target.dataset.view);
    if (target.matches('[data-category]')) {
      selectedCategory = target.dataset.category;
      ui.categoryFilter.value = selectedCategory;
      filterStatus = 'open';
      ui.statusFilter.value = 'open';
      return setView('list');
    }
    if (target.matches('[data-edit]')) {
      const item = deadlines.find((deadline) => deadline.id === target.dataset.edit);
      if (item) openEditor(item);
      return;
    }
    if (target.matches('[data-toggle-done]')) return markDone(target.dataset.toggleDone);
    if (target.matches('[data-cycle-status]')) return cycleStatus(target.dataset.cycleStatus);
    if (target.matches('[data-milestone-toggle]')) {
      const [deadlineId, ...milestoneParts] = target.dataset.milestoneToggle.split(':');
      return toggleMilestone(deadlineId, milestoneParts.join(':'));
    }
    if (target.matches('[data-create-from-empty], [data-add-from-lane]')) return openEditor();
    if (target.matches('[data-add-day]')) return openEditor(null, target.dataset.addDay);
    if (target.matches('[data-conflict-date]')) return goToConflict(target.dataset.conflictType, target.dataset.conflictDate);
    if (target.matches('[data-calendar-day]')) { selectedDay = target.dataset.calendarDay; return renderCalendar(); }
    if (target.matches('[data-calendar-month]')) {
      currentMonth.setMonth(currentMonth.getMonth() + Number(target.dataset.calendarMonth));
      currentMonth.setDate(1);
      return renderCalendar();
    }
    if (target.matches('[data-calendar-today]')) {
      const today = new Date();
      selectedDay = dateKey(today);
      currentMonth = new Date(today.getFullYear(), today.getMonth(), 1);
      return renderCalendar();
    }
    if (target.matches('[data-toggle-completed]')) { showAllCompleted = !showAllCompleted; return render(); }
    if (target.matches('[data-remove-milestone]')) {
      editorMilestones = editorMilestones.filter((item) => item.id !== target.dataset.removeMilestone);
      return renderMilestones();
    }
    if (target.matches('.dismiss-reminders')) {
      const parent = target.closest('[data-reminder-keys]');
      let acknowledgements = [];
      try { acknowledgements = JSON.parse(localStorage.getItem(ACK_KEY) || '[]'); } catch (_) { acknowledgements = []; }
      if (!Array.isArray(acknowledgements)) acknowledgements = [];
      acknowledgements.push(...parent.dataset.reminderKeys.split('|'));
      try { localStorage.setItem(ACK_KEY, JSON.stringify([...new Set(acknowledgements)])); } catch (_) { storageHealthy = false; }
      renderAlerts();
      return showToast(translate('reminderDismissed'));
    }
    if (target.matches('#new-deadline-button')) return openEditor();
    if (target.matches('#editor-close, #editor-cancel')) { editingId = null; return ui.dialog.close(); }
    if (target.matches('#help-button')) return showHelp();
    if (target.matches('#help-close')) return ui.help.close();
    if (target.matches('#export-button')) return exportBackup();
    if (target.matches('#import-button')) return ui.import.click();
    if (target.matches('#reset-button')) return deleteAllSamples();
    if (target.matches('#add-milestone')) return addMilestone();
    if (target.matches('#delete-deadline')) return deleteDeadline(editingId);
    if (target.matches('#language-toggle')) {
      language = language === 'en' ? 'zh' : 'en';
      try { localStorage.setItem(LANGUAGE_KEY, language); } catch (_) { storageHealthy = false; }
      render();
      if (ui.dialog.open) { updateEditorText(); renderMilestones(); }
      return;
    }
    if (target.matches('#brand-link')) {
      event.preventDefault();
      selectedCategory = 'all';
      searchText = '';
      filterStatus = 'open';
      ui.search.value = '';
      ui.categoryFilter.value = 'all';
      ui.statusFilter.value = 'open';
      return setView('radar');
    }
    if (target.matches('#confirm-accept')) return closeConfirmation(true);
    if (target.matches('#confirm-cancel')) return closeConfirmation(false);
    if (target.matches('#clear-filters')) {
      selectedCategory = 'all';
      searchText = '';
      filterStatus = 'open';
      sortOrder = 'due-asc';
      ui.search.value = '';
      ui.categoryFilter.value = 'all';
      ui.statusFilter.value = 'open';
      ui.sort.value = 'due-asc';
      return render();
    }
    if (target.matches('#menu-toggle')) return setMobileMenu(!mobileMenuOpen);
    if (target.matches('#sidebar-overlay')) return setMobileMenu(false);
  });

  document.addEventListener('change', (event) => {
    const target = event.target;
    if (target.matches('#category-filter')) { selectedCategory = target.value; return render(); }
    if (target.matches('#status-filter')) { filterStatus = target.value; return render(); }
    if (target.matches('#sort-select')) { sortOrder = target.value; return render(); }
    if (target.matches('#import-file')) return importBackup(target.files && target.files[0]);
    if (target.matches('[data-editor-milestone-check]')) {
      const step = editorMilestones.find((item) => item.id === target.dataset.editorMilestoneCheck);
      if (step) step.done = target.checked;
      return renderMilestones();
    }
  });

  document.addEventListener('input', (event) => {
    const target = event.target;
    if (target.matches('#search-input')) {
      const start = target.selectionStart;
      const end = target.selectionEnd;
      searchText = target.value;
      render();
      ui.search.focus();
      ui.search.setSelectionRange(start, end);
    }
    if (target.matches('#quick-add-input')) previewQuickAdd();
    if (target.matches('[data-editor-milestone-text]')) {
      const milestone = editorMilestones.find((item) => item.id === target.dataset.editorMilestoneText);
      if (milestone) milestone.text = target.value;
    }
  });

  ui.form.addEventListener('submit', handleSave);
  ui.quickForm.addEventListener('submit', submitQuickAdd);
  ui.milestoneInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') { event.preventDefault(); addMilestone(); }
  });

  document.addEventListener('keydown', (event) => {
    if (event.isComposing || event.altKey || event.ctrlKey || event.metaKey) return;
    const target = event.target;
    if (event.key === 'Escape' && mobileMenuOpen) { setMobileMenu(false); ui.menu.focus(); return; }
    if (target instanceof HTMLElement && (target.matches('input, textarea, select') || target.isContentEditable)) return;
    if (ui.dialog.open || ui.confirm.open || ui.help.open) return;
    if (event.key.toLowerCase() === 'n') { event.preventDefault(); openEditor(); }
    else if (event.key === '/') { event.preventDefault(); setView('list'); ui.search.focus(); }
    else if (event.key === '?') { event.preventDefault(); showHelp(); }
  });

  ui.dialog.addEventListener('click', (event) => { if (event.target === ui.dialog) { editingId = null; ui.dialog.close(); } });
  ui.help.addEventListener('click', (event) => { if (event.target === ui.help) ui.help.close(); });
  ui.confirm.addEventListener('click', (event) => { if (event.target === ui.confirm) closeConfirmation(false); });
  ui.confirm.addEventListener('cancel', (event) => { event.preventDefault(); closeConfirmation(false); });
  ui.confirm.addEventListener('close', () => { if (confirmationResolve) closeConfirmation(false); });
  window.addEventListener('resize', () => { if (window.innerWidth > 860 && mobileMenuOpen) setMobileMenu(false); });
  window.addEventListener('storage', (event) => {
    if (event.key === STORAGE_KEY && event.newValue) {
      try { deadlines = Logic.validateImport(JSON.parse(event.newValue)); render(); } catch (_) { storageHealthy = false; setStorageWarning(); }
    }
  });
  window.setInterval(() => {
    renderStats();
    renderAlerts();
    if (currentView === 'calendar') renderCalendar();
  }, 60000);

  render();
})();
