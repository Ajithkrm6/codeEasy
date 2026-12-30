// Pure calculations on the progress state. No React and no storage in here.
import { PASS, SECTIONS } from '../content/index.js';

const EXAM_UNITS = 5; // an assessment weighs as much as one full concept

export const today = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const lessonDone = (s, id) => SECTIONS.filter(([k]) => s.done[`${id}:${k}`]).length;
export const isLessonDone = (s, id) => lessonDone(s, id) === SECTIONS.length;
export const bestScore = (s, id) => { const t = s.exams[id]?.tries; return t?.length ? Math.max(...t.map(x => x.score)) : null; };

export function moduleStats(s, m) {
  const sections = m.lessons.reduce((a, l) => a + lessonDone(s, l.id), 0);
  const all = m.lessons.length * SECTIONS.length + EXAM_UNITS;
  const best = bestScore(s, m.id);
  const passed = best != null && best >= PASS;
  const units = sections + (passed ? EXAM_UNITS : 0);
  const spent = m.lessons.reduce((a, l) => a + (s.time[l.id] ?? 0), 0) + (s.time[`exam-${m.id}`] ?? 0);
  const est = m.lessons.reduce((a, l) => a + l.min, 0) + m.exam.min;
  const left = m.lessons.reduce((a, l) => a + l.min * (1 - lessonDone(s, l.id) / SECTIONS.length), 0) + (passed ? 0 : m.exam.min);
  const finished = m.lessons.filter(l => isLessonDone(s, l.id)).length;
  return { units, all, pct: Math.floor(100 * units / all), best, passed, spent, est, left, finished, ready: finished === m.lessons.length };
}
export function trackStats(s, track) {
  const ms = track.modules.map(m => moduleStats(s, m));
  const sum = k => ms.reduce((a, m) => a + m[k], 0);
  return { ms, pct: Math.floor(100 * sum('units') / sum('all')), spent: sum('spent'), left: sum('left'), finished: sum('finished'), passed: ms.filter(m => m.passed).length };
}
export const mins = sec => { const m = Math.floor(sec / 60); return m < 60 ? `${m} min` : `${Math.floor(m / 60)} h ${m % 60} min`; };
export const clock = sec => `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;

const maxed = (a, b) => { const r = { ...a }; for (const k in b) r[k] = Math.max(r[k] ?? 0, b[k]); return r; };
const later = (a, b) => { const r = { ...a }; for (const k in b) if (!r[k] || (b[k]?.at ?? 0) > (r[k]?.at ?? 0)) r[k] = b[k]; return r; };
/** Combines progress from two devices without losing any. A newer reset wins. */
export function merge(a, b) {
  if (a.resetAt !== b.resetAt) return a.resetAt > b.resetAt ? a : b;
  const exams = { ...a.exams };
  for (const k in b.exams) {
    const all = [...(exams[k]?.tries ?? []), ...b.exams[k].tries];
    exams[k] = { tries: [...new Map(all.map(t => [t.at, t])).values()].sort((x, y) => x.at - y.at).slice(-20) };
  }
  return {
    done: { ...b.done, ...a.done }, time: maxed(a.time, b.time), days: maxed(a.days, b.days), drafts: later(a.drafts, b.drafts),
    exams, examDraft: { ...b.examDraft, ...a.examDraft }, guess: { ...b.guess, ...a.guess },
    last: (b.last?.at ?? 0) > (a.last?.at ?? 0) ? b.last : a.last, resetAt: a.resetAt,
  };
}
