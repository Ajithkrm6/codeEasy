// Saves progress to the viewer's account when the app is hosted on claude.ai. Does nothing elsewhere.
import { fresh, snapshot, useProgress } from '../stores/progress.js';
import { merge } from './progress.js';

export async function startSync() {
  try {
    if (!window.claude?.use) return;
    const [db, user] = await Promise.all([window.claude.use('db'), window.claude.use('user')]);
    const id = await user?.id?.();
    if (!db || !id) return;
    const ref = db.collection(`data/users/${id}`).doc('progress');
    const mine = () => snapshot(useProgress.getState());
    let ready = false, busy = false, saved = null;
    ref.onSnapshot(snap => {
      if (snap.exists) {
        saved = snap.data().json;
        const merged = merge(mine(), { ...fresh(), ...JSON.parse(saved) });
        if (JSON.stringify(merged) !== JSON.stringify(mine())) useProgress.setState(merged);
      }
      if (!snap.metadata?.fromCache) ready = true;
    }, () => { ready = false; });
    const push = async () => {
      const json = JSON.stringify(mine());
      if (!ready || busy || json === saved) return;
      busy = true;
      try { await ref.set({ json, at: Date.now() }); saved = json; } catch { /* tried again on the next round */ }
      busy = false;
    };
    setInterval(push, 8000);
    document.addEventListener('visibilitychange', () => { if (document.hidden) push(); });
  } catch { /* progress stays in this browser */ }
}
