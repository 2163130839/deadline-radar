'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const Logic = require('../logic.js');

const fixedNow = new Date(2027, 0, 11, 12, 0, 0);
const localIso = (year, month, day, hours = 12, minutes = 0) => new Date(year, month - 1, day, hours, minutes, 0).toISOString();
const deadline = (id, dueAt, overrides = {}) => ({ id, title: id, category: 'personal', dueAt, priority: 'medium', status: 'todo', notes: '', milestones: [], reminderOffsets: [], ...overrides });

test('urgency lanes distinguish overdue, exact calendar day, ISO-like Monday weeks, later, and completed records', () => {
  assert.equal(Logic.getUrgency(deadline('past', localIso(2027, 1, 11, 11, 59)), fixedNow), 'overdue');
  assert.equal(Logic.getUrgency(deadline('same-day', localIso(2027, 1, 11, 23, 59)), fixedNow), 'today');
  assert.equal(Logic.getUrgency(deadline('sunday', localIso(2027, 1, 17, 23, 59)), fixedNow), 'week');
  assert.equal(Logic.getUrgency(deadline('monday', localIso(2027, 1, 18, 0, 0)), fixedNow), 'later');
  assert.equal(Logic.getUrgency(deadline('completed', localIso(2026, 1, 1), { status: 'done' }), fixedNow), 'done');
  assert.equal(Logic.getUrgency(deadline('bad-date', 'not a date'), fixedNow), 'later');
});

test('countdowns round upward to the next whole minute and report upcoming, now, and overdue', () => {
  assert.deepEqual(Logic.getCountdown(localIso(2027, 1, 13, 16, 0), fixedNow), {
    direction: 'upcoming', days: 2, hours: 4, minutes: 0, totalMinutes: 3120
  });
  assert.deepEqual(Logic.getCountdown(new Date(fixedNow.getTime() + 61000), fixedNow), {
    direction: 'upcoming', days: 0, hours: 0, minutes: 2, totalMinutes: 2
  });
  assert.equal(Logic.getCountdown(fixedNow, fixedNow).direction, 'now');
  assert.equal(Logic.getCountdown(new Date(fixedNow.getTime() - 60000), fixedNow).direction, 'overdue');
  assert.equal(Logic.getCountdown('invalid', fixedNow).direction, 'invalid');
});

test('week conflict needs at least three open items and same-day conflict needs at least two', () => {
  const monday = localIso(2027, 1, 11);
  const tuesday = localIso(2027, 1, 12);
  const thursday = localIso(2027, 1, 14);
  const nextWeek = localIso(2027, 1, 18);
  const conflicts = Logic.findConflicts([
    deadline('one', monday),
    deadline('two', monday, { category: 'exam' }),
    deadline('three', tuesday),
    deadline('four', thursday),
    deadline('done', thursday, { status: 'done' }),
    deadline('invalid', 'invalid')
  ]);
  assert.deepEqual(conflicts.map(conflict => [conflict.type, conflict.key, conflict.count]), [
    ['day', '2027-01-11', 2],
    ['week', '2027-01-11', 4]
  ]);
  assert.deepEqual(Logic.findConflicts([
    deadline('alone-one', monday),
    deadline('alone-two', tuesday),
    deadline('another-week', nextWeek)
  ]), []);
});

test('quick add removes optional dates and known category suffixes regardless of order', () => {
  const parsed = Logic.parseQuickAdd('AWS Amplify submission 2027-01-15 competition', fixedNow);
  assert.equal(parsed.title, 'AWS Amplify submission');
  assert.equal(parsed.category, 'competition');
  assert.equal(parsed.hadDate, true);
  assert.equal(parsed.hadCategory, true);
  assert.equal(parsed.dueAt, localIso(2027, 1, 15, 17));

  const categoryFirst = Logic.parseQuickAdd('internship portfolio 2027-01-20', fixedNow);
  assert.equal(categoryFirst.title, 'internship portfolio');
  assert.equal(categoryFirst.category, 'personal');

  const categorySuffix = Logic.parseQuickAdd('portfolio internship', fixedNow);
  assert.equal(categorySuffix.title, 'portfolio');
  assert.equal(categorySuffix.category, 'internship');

  const defaultDate = Logic.parseQuickAdd('Outline my proposal', fixedNow);
  assert.equal(defaultDate.title, 'Outline my proposal');
  assert.equal(defaultDate.category, 'personal');
  assert.equal(defaultDate.hadDate, false);
  assert.equal(defaultDate.dueAt, localIso(2027, 1, 12, 17));

  const explicitTime = Logic.parseQuickAdd('Office hours 2027-01-12T09:30 exam', fixedNow);
  assert.equal(explicitTime.title, 'Office hours');
  assert.equal(explicitTime.category, 'exam');
  assert.equal(explicitTime.dueAt, localIso(2027, 1, 12, 9, 30));

  const chinese = Logic.parseQuickAdd('论文答辩 2027-01-20 论文', fixedNow);
  assert.equal(chinese.title, '论文答辩');
  assert.equal(chinese.category, 'thesis');
  assert.equal(chinese.dueAt, localIso(2027, 1, 20, 17));
});

test('quick add validates malformed dates, leap days, empty names, and overly long titles', () => {
  assert.equal(Logic.parseQuickAdd('', fixedNow).error, 'empty');
  assert.equal(Logic.parseQuickAdd('Exam 2027-02-29', fixedNow).error, 'invalid_date');
  assert.equal(Logic.parseQuickAdd('Submission 2028-02-29 competition', fixedNow).title, 'Submission');
  assert.equal(Logic.parseQuickAdd('2027-01-20 competition', fixedNow).error, 'missing_title');
  assert.equal(Logic.parseQuickAdd(`${'a'.repeat(161)} 2027-01-20`, fixedNow).error, 'title_long');
  assert.equal(Logic.parseQuickAdd('Exam 2027-01-20T24:00 competition', fixedNow).error, 'invalid_date');
});

test('stats count open deadlines, due-this-week, overdue, next, and empty progress', () => {
  const records = [
    deadline('overdue', localIso(2027, 1, 11, 11, 59)),
    deadline('today', localIso(2027, 1, 11, 18)),
    deadline('later-this-week', localIso(2027, 1, 15, 9)),
    deadline('next-week', localIso(2027, 1, 20, 9)),
    deadline('finished', localIso(2027, 1, 10), { status: 'done' })
  ];
  assert.deepEqual(Logic.getStats(records, fixedNow), {
    total: 5, completed: 1, open: 4, dueThisWeek: 3, overdue: 1, completionRate: 20, nextDeadline: records[1]
  });
  assert.deepEqual(Logic.getStats([], fixedNow), {
    total: 0, completed: 0, open: 0, dueThisWeek: 0, overdue: 0, completionRate: 0, nextDeadline: null
  });
});

test('reminder windows only include selected offsets, future items, and open records', () => {
  const records = [
    deadline('due-in-12-hours', new Date(fixedNow.getTime() + 12 * 60 * 60 * 1000).toISOString(), { reminderOffsets: [7, 1, 0] }),
    deadline('due-in-two-days', new Date(fixedNow.getTime() + 2.5 * 86400000).toISOString(), { reminderOffsets: [3, 1] }),
    deadline('completed', new Date(fixedNow.getTime() + 6 * 60 * 60 * 1000).toISOString(), { reminderOffsets: [0], status: 'done' }),
    deadline('already-due', localIso(2027, 1, 10), { reminderOffsets: [0] })
  ];
  assert.deepEqual(Logic.getActiveReminders(records, fixedNow).map(reminder => [reminder.id, reminder.offset]), [
    ['due-in-12-hours', 1],
    ['due-in-two-days', 3]
  ]);
});

test('filters search titles, notes, and milestones and sorts by deadline or priority', () => {
  const records = [
    deadline('late', localIso(2027, 1, 16), { priority: 'high', notes: 'Portfolio for internship' }),
    deadline('soon', localIso(2027, 1, 14), { priority: 'low', milestones: [{ id: 'm', text: 'Review proposal', done: false }] }),
    deadline('finished', localIso(2027, 1, 13), { status: 'done', category: 'exam' })
  ];
  assert.deepEqual(Logic.filterDeadlines(records, { search: 'proposal', category: 'all', status: 'open' }).map(record => record.id), ['soon']);
  assert.deepEqual(Logic.filterDeadlines(records, { search: 'INTERNSHIP', category: 'all', status: 'open' }).map(record => record.id), ['late']);
  assert.deepEqual(Logic.filterDeadlines(records, { category: 'exam', status: 'all' }).map(record => record.id), ['finished']);
  assert.deepEqual(Logic.filterDeadlines(records, { category: 'all', status: 'open', sort: 'priority' }).map(record => record.id), ['late', 'soon']);
});

test('imports accept versioned or plain arrays and reject unsafe or malformed deadline records', () => {
  const valid = deadline('sample', localIso(2027, 1, 20), {
    milestones: [{ text: 'Prepare slides', done: false }],
    reminderOffsets: [7, 1]
  });
  const imported = Logic.validateImport({ version: 1, deadlines: [valid] });
  assert.equal(imported.length, 1);
  assert.equal(imported[0].milestones[0].text, 'Prepare slides');
  assert.equal(imported[0].milestones[0].id, 'sample-step-1');
  assert.deepEqual(imported[0].reminderOffsets, [7, 1]);
  assert.throws(() => Logic.validateImport({ version: 2, deadlines: [valid] }), { message: 'invalid_file' });
  assert.throws(() => Logic.validateImport([valid, { ...valid, id: 'invalid-title', title: ' ' }]), /invalid_title/);
  assert.throws(() => Logic.validateImport([{ ...valid, id: 'duplicate' }, { ...valid, id: 'duplicate' }]), /invalid_id/);
  assert.throws(() => Logic.validateImport([{ ...valid, dueAt: 'tomorrow' }]), /invalid_date/);
  assert.throws(() => Logic.validateImport([{ ...valid, reminderOffsets: [8] }]), /invalid_reminders/);
  assert.throws(() => Logic.validateImport([{ ...valid, milestones: [{ id: 'unsafe', text: ' ', done: false }] }]), /invalid_milestones/);
});
