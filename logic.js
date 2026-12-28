(function (root, factory) {
  'use strict';
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.DeadlineLogic = api;
})(typeof window !== 'undefined' ? window : null, function () {
  'use strict';

  const DAY_MS = 86400000;
  const CATEGORIES = ['competition', 'internship', 'exam', 'thesis', 'personal'];
  const PRIORITIES = ['high', 'medium', 'low'];
  const STATUSES = ['todo', 'doing', 'done'];
  const REMINDER_OFFSETS = [7, 3, 1, 0];

  function asDate(value) {
    if (value === null || value === undefined || value === '') return null;
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? null : date;
  }

  function dateKey(value) {
    const date = asDate(value);
    if (!date) return null;
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  }

  function startOfDay(value) {
    const date = asDate(value);
    if (!date) return null;
    date.setHours(0, 0, 0, 0);
    return date;
  }

  function addDays(value, amount) {
    const date = asDate(value);
    if (!date) return null;
    date.setDate(date.getDate() + amount);
    return date;
  }

  function startOfWeek(value) {
    const date = startOfDay(value);
    if (!date) return null;
    date.setDate(date.getDate() - (date.getDay() + 6) % 7);
    return date;
  }

  function getUrgency(deadline, now = new Date()) {
    if (deadline.status === 'done') return 'done';
    const due = asDate(deadline.dueAt);
    const current = asDate(now);
    if (!due || !current) return 'later';
    if (due < current) return 'overdue';
    if (dateKey(due) === dateKey(current)) return 'today';
    if (due < addDays(startOfWeek(current), 7)) return 'week';
    return 'later';
  }

  function getCountdown(dueAt, now = new Date()) {
    const due = asDate(dueAt);
    const current = asDate(now);
    if (!due || !current) return { direction: 'invalid', days: 0, hours: 0, minutes: 0, totalMinutes: 0 };
    const difference = due.getTime() - current.getTime();
    const totalMinutes = Math.ceil(Math.abs(difference) / 60000);
    return {
      direction: difference === 0 ? 'now' : difference < 0 ? 'overdue' : 'upcoming',
      days: Math.floor(totalMinutes / 1440),
      hours: Math.floor(totalMinutes % 1440 / 60),
      minutes: totalMinutes % 60,
      totalMinutes
    };
  }

  function findConflicts(deadlines) {
    const days = new Map();
    const weeks = new Map();
    for (const deadline of deadlines) {
      if (deadline.status === 'done' || !asDate(deadline.dueAt)) continue;
      const day = dateKey(deadline.dueAt);
      const week = dateKey(startOfWeek(deadline.dueAt));
      if (!days.has(day)) days.set(day, []);
      if (!weeks.has(week)) weeks.set(week, []);
      days.get(day).push(deadline.id);
      weeks.get(week).push(deadline.id);
    }
    const conflicts = [];
    for (const [key, ids] of weeks) {
      if (ids.length >= 3) conflicts.push({ type: 'week', key, count: ids.length, ids });
    }
    for (const [key, ids] of days) {
      if (ids.length >= 2) conflicts.push({ type: 'day', key, count: ids.length, ids });
    }
    return conflicts.sort((first, second) => first.key.localeCompare(second.key) || first.type.localeCompare(second.type));
  }

  function getStats(deadlines, now = new Date()) {
    const current = asDate(now);
    const weekStart = startOfWeek(current);
    const weekEnd = addDays(weekStart, 7);
    const open = deadlines.filter(deadline => deadline.status !== 'done' && asDate(deadline.dueAt));
    const completed = deadlines.filter(deadline => deadline.status === 'done').length;
    const upcoming = open.filter(deadline => asDate(deadline.dueAt) >= current)
      .sort((first, second) => asDate(first.dueAt) - asDate(second.dueAt));
    return {
      total: deadlines.length,
      completed,
      open: deadlines.length - completed,
      dueThisWeek: open.filter(deadline => asDate(deadline.dueAt) >= weekStart && asDate(deadline.dueAt) < weekEnd).length,
      overdue: open.filter(deadline => asDate(deadline.dueAt) < current).length,
      completionRate: deadlines.length ? Math.round(completed / deadlines.length * 100) : 0,
      nextDeadline: upcoming[0] || null
    };
  }

  function parseQuickAdd(input, now = new Date()) {
    let title = String(input || '').trim().replace(/\s+/g, ' ');
    if (!title) return { error: 'empty' };
    const aliases = {
      competition: 'competition', hackathon: 'competition', 比赛: 'competition', 竞赛: 'competition',
      internship: 'internship', 实习: 'internship', exam: 'exam', 考试: 'exam',
      thesis: 'thesis', 论文: 'thesis', personal: 'personal', 个人: 'personal'
    };
    const lastWord = title.split(' ').pop();
    const category = aliases[lastWord.toLowerCase().replace(/^#/, '')] || 'personal';
    const hadCategory = Boolean(aliases[lastWord.toLowerCase().replace(/^#/, '')]);
    if (hadCategory) title = title.slice(0, title.length - lastWord.length).trim();
    let due = addDays(now, 1);
    due.setHours(17, 0, 0, 0);
    let hadDate = false;
    const dateMatch = title.match(/(?:^|\s)(\d{4}-\d{2}-\d{2})(?:[T ](\d{1,2}):(\d{2}))?(?=\s|$)/);
    if (dateMatch) {
      const [year, month, day] = dateMatch[1].split('-').map(Number);
      const hours = dateMatch[2] === undefined ? 17 : Number(dateMatch[2]);
      const minutes = dateMatch[3] === undefined ? 0 : Number(dateMatch[3]);
      due = new Date(year, month - 1, day, hours, minutes, 0, 0);
      if (due.getFullYear() !== year || due.getMonth() !== month - 1 || due.getDate() !== day || due.getHours() !== hours || due.getMinutes() !== minutes) {
        return { error: 'invalid_date' };
      }
      title = title.replace(dateMatch[0], ' ').trim().replace(/\s+/g, ' ');
      hadDate = true;
    } else {
      const relative = title.match(/(?:^|\s)(today|tomorrow|今天|明天)(?=\s|$)/i);
      if (relative) {
        due = addDays(now, /^(today|今天)$/i.test(relative[1]) ? 0 : 1);
        due.setHours(17, 0, 0, 0);
        title = title.replace(relative[0], ' ').trim().replace(/\s+/g, ' ');
        hadDate = true;
      }
    }
    if (!title) return { error: 'missing_title' };
    if (title.length > 160) return { error: 'title_long' };
    return { title, category, dueAt: due.toISOString(), hadDate, hadCategory };
  }

  function getActiveReminders(deadlines, now = new Date()) {
    const current = asDate(now);
    if (!current) return [];
    const reminders = [];
    for (const deadline of deadlines) {
      const due = asDate(deadline.dueAt);
      if (deadline.status === 'done' || !due || due < current) continue;
      const remaining = due.getTime() - current.getTime();
      const offsets = (deadline.reminderOffsets || []).filter(offset => REMINDER_OFFSETS.includes(offset));
      const matching = offsets.filter(offset => offset === 0
        ? dateKey(due) === dateKey(current)
        : remaining <= offset * DAY_MS && remaining > (offset - 1) * DAY_MS);
      if (matching.length) {
        const offset = Math.min(...matching);
        reminders.push({ id: deadline.id, title: deadline.title, dueAt: deadline.dueAt, offset, key: `${deadline.id}:${deadline.dueAt}:${offset}` });
      }
    }
    return reminders.sort((first, second) => asDate(first.dueAt) - asDate(second.dueAt));
  }

  function filterDeadlines(deadlines, filters = {}) {
    const search = (filters.search || '').trim().toLocaleLowerCase();
    const priorityRank = { high: 0, medium: 1, low: 2 };
    return deadlines.filter(deadline => {
      const text = `${deadline.title} ${deadline.notes || ''} ${(deadline.milestones || []).map(milestone => milestone.text).join(' ')}`.toLocaleLowerCase();
      return (!search || text.includes(search)) &&
        (!filters.category || filters.category === 'all' || deadline.category === filters.category) &&
        (!filters.status || filters.status === 'all' || (filters.status === 'open' ? deadline.status !== 'done' : deadline.status === filters.status));
    }).sort((first, second) => {
      const dueDifference = asDate(first.dueAt) - asDate(second.dueAt);
      if (filters.sort === 'priority') return priorityRank[first.priority] - priorityRank[second.priority] || dueDifference;
      return filters.sort === 'due-desc' ? -dueDifference : dueDifference;
    });
  }

  function validateImport(payload) {
    const records = Array.isArray(payload) ? payload : payload && payload.version === 1 ? payload.deadlines : null;
    if (!Array.isArray(records) || records.length > 10000) throw new Error('invalid_file');
    const ids = new Set();
    return records.map((record, index) => {
      if (!record || typeof record !== 'object' || Array.isArray(record)) throw new Error('invalid_record');
      if (typeof record.title !== 'string' || !record.title.trim() || record.title.trim().length > 160) throw new Error('invalid_title');
      if (!CATEGORIES.includes(record.category) || !PRIORITIES.includes(record.priority) || !STATUSES.includes(record.status)) throw new Error('invalid_record');
      if (typeof record.dueAt !== 'string' || !/^\d{4}-\d{2}-\d{2}T/.test(record.dueAt) || !asDate(record.dueAt)) throw new Error('invalid_date');
      const id = record.id === undefined ? `import-${index + 1}` : record.id;
      if (typeof id !== 'string' || !id || id.length > 100 || ids.has(id)) throw new Error('invalid_id');
      ids.add(id);
      const notes = record.notes === undefined ? '' : record.notes;
      if (typeof notes !== 'string' || notes.length > 10000) throw new Error('invalid_notes');
      const sourceMilestones = record.milestones === undefined ? [] : record.milestones;
      if (!Array.isArray(sourceMilestones) || sourceMilestones.length > 100) throw new Error('invalid_milestones');
      const milestoneIds = new Set();
      const milestones = sourceMilestones.map((milestone, position) => {
        if (!milestone || typeof milestone !== 'object' || typeof milestone.text !== 'string' || !milestone.text.trim() || milestone.text.length > 200 || typeof milestone.done !== 'boolean') throw new Error('invalid_milestones');
        const milestoneId = milestone.id === undefined ? `${id}-step-${position + 1}` : milestone.id;
        if (typeof milestoneId !== 'string' || !milestoneId || milestoneId.length > 150 || milestoneIds.has(milestoneId)) throw new Error('invalid_milestones');
        milestoneIds.add(milestoneId);
        return { id: milestoneId, text: milestone.text.trim(), done: milestone.done };
      });
      const offsets = record.reminderOffsets === undefined ? [] : record.reminderOffsets;
      if (!Array.isArray(offsets) || offsets.some(offset => !REMINDER_OFFSETS.includes(offset))) throw new Error('invalid_reminders');
      return {
        id, title: record.title.trim(), category: record.category, dueAt: asDate(record.dueAt).toISOString(),
        priority: record.priority, status: record.status, notes, milestones,
        reminderOffsets: REMINDER_OFFSETS.filter(offset => offsets.includes(offset)),
        createdAt: asDate(record.createdAt) ? asDate(record.createdAt).toISOString() : asDate(record.dueAt).toISOString(),
        updatedAt: asDate(record.updatedAt) ? asDate(record.updatedAt).toISOString() : asDate(record.dueAt).toISOString()
      };
    });
  }

  return Object.freeze({
    DAY_MS, CATEGORIES, PRIORITIES, STATUSES, REMINDER_OFFSETS,
    asDate, dateKey, startOfDay, addDays, startOfWeek, getUrgency,
    getCountdown, findConflicts, getStats, parseQuickAdd, getActiveReminders,
    filterDeadlines, validateImport
  });
});
