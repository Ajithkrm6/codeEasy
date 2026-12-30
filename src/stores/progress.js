import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { today } from '../lib/progress.js';

export const fresh = (resetAt = 0) => ({ done: {}, time: {}, days: {}, drafts: {}, exams: {}, examDraft: {}, guess: {}, last: null, resetAt });
const KEYS = Object.keys(fresh());
/** Only the data, without the actions. */
export const snapshot = s => Object.fromEntries(KEYS.map(k => [k, s[k]]));

// Saved as plain data, the format the first version of the app used, so existing progress still loads.
const storage = {
  getItem: name => { try { const raw = localStorage.getItem(name); return raw ? { state: JSON.parse(raw), version: 0 } : null; } catch { return null; } },
  setItem: (name, value) => { try { localStorage.setItem(name, JSON.stringify(value.state)); } catch { /* storage may be blocked */ } },
  removeItem: name => { try { localStorage.removeItem(name); } catch { /* same */ } },
};

export const useProgress = create(persist((set, get) => ({
  ...fresh(),
  markDone: (lesson, section) => { const k = `${lesson}:${section}`; if (!get().done[k]) set(s => ({ done: { ...s.done, [k]: Date.now() } })); },
  toggleDone: k => set(s => { const done = { ...s.done }; if (done[k]) delete done[k]; else done[k] = Date.now(); return { done }; }),
  setLast: (lesson, section) => set({ last: { lesson, section, at: Date.now() } }),
  setDraft: (id, code) => set(s => ({ drafts: { ...s.drafts, [id]: { code, at: Date.now() } } })),
  setGuess: (id, right) => { if (!(id in get().guess)) set(s => ({ guess: { ...s.guess, [id]: right } })); },
  setExamDraft: (id, draft) => set(s => ({ examDraft: { ...s.examDraft, [id]: draft } })),
  saveExam: (id, attempt) => set(s => ({
    exams: { ...s.exams, [id]: { tries: [...(s.exams[id]?.tries ?? []), attempt].slice(-20) } },
    examDraft: { ...s.examDraft, [id]: null },
  })),
  tick: key => set(s => { const d = today(); return { time: { ...s.time, [key]: (s.time[key] ?? 0) + 1 }, days: { ...s.days, [d]: (s.days[d] ?? 0) + 1 } }; }),
  resetAll: () => set(fresh(Date.now())),
// The key keeps the app's first name on purpose: a new key would lose every learner's saved progress.
}), { name: 'pravah:v1', storage, partialize: snapshot }));
