import { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from './api/client.js';
import { lessonById, moduleById, trackById, tracks } from './content/index.js';
import Shell from './layout/Shell.jsx';
import { startSync } from './lib/accountSync.js';
import Auth from './pages/Auth.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Exam from './pages/Exam.jsx';
import Lesson from './pages/Lesson.jsx';
import Project from './pages/Project.jsx';
import { useProgress } from './stores/progress.js';
import './index.css';

const IDLE = 90_000; // stop counting time after 90 seconds without any activity
const AUTH = ['login', 'register', 'forgot-password'];
const route = () => { try { return decodeURIComponent(location.hash.slice(1)); } catch { return ''; } };

function useStudyTimer(key) {
  const tick = useProgress(s => s.tick);
  useEffect(() => {
    if (!key) return;
    let seen = Date.now();
    const alive = () => { seen = Date.now(); };
    const names = ['pointerdown', 'pointermove', 'keydown', 'scroll', 'touchstart'];
    names.forEach(n => addEventListener(n, alive, { passive: true }));
    const t = setInterval(() => { if (!document.hidden && Date.now() - seen < IDLE) tick(key); }, 1000);
    return () => { clearInterval(t); names.forEach(n => removeEventListener(n, alive)); };
  }, [key]);
}

function App() {
  const [at, setAt] = useState(route);
  useEffect(() => {
    const f = () => { setAt(route()); scrollTo(0, 0); };
    addEventListener('hashchange', f);
    return () => removeEventListener('hashchange', f);
  }, []);
  const lesson = Object.hasOwn(lessonById, at) ? lessonById[at] : null;
  const exam = at.startsWith('exam-') && Object.hasOwn(moduleById, at.slice(5)) ? moduleById[at.slice(5)] : null;
  const project = at.startsWith('project-') && moduleById[at.slice(8)]?.project ? moduleById[at.slice(8)] : null;
  const recent = useProgress(s => s.last?.lesson);
  const track = lesson?.module.track ?? exam?.track ?? project?.track ?? (Object.hasOwn(trackById, at) ? trackById[at] : lessonById[recent]?.module.track ?? tracks[0]);
  useStudyTimer(lesson || exam ? at : null);

  if (AUTH.includes(at)) return <Auth key={at} mode={at} />;
  return (
    <Shell at={lesson || exam || project ? at : ''} track={track} title={lesson?.title ?? (exam ? `${exam.title} assessment` : project ? project.project[0] : `${track.title} dashboard`)}>
      {lesson ? <Lesson key={lesson.id} lesson={lesson} /> : exam ? <Exam key={exam.id} module={exam} /> : project ? <Project key={project.id} module={project} /> : <Dashboard key={track.id} track={track} />}
    </Shell>
  );
}

startSync();
createRoot(document.getElementById('root')).render(<QueryClientProvider client={queryClient}><App /></QueryClientProvider>);
