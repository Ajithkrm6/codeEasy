import basic from './basic.js';
import intermediate from './intermediate.js';
import advanced from './advanced.js';
import exams from './exams.js';
import explain from './explain.js';
import rBasic from './react-basic.js';
import rIntermediate from './react-intermediate.js';
import rAdvanced from './react-advanced.js';
import rExams from './react-exams.js';
import jsReady from './js-ready.js';
import debugTools from './debug-tools.js';
import debugErrors from './debug-errors.js';
import debugLibraries from './debug-libraries.js';
import moreExams from './more-exams.js';
import more from './more.js';
import projects from './projects.js';

const teach = list => list.map(l => ({ ...l, ...explain[l.id] }));
/** Newer lessons keep the short extras (title line, minutes, real code) in more.js. */
const extend = list => list.map(l => {
  const { code, uses, ...x } = more[l.id];
  return { ...l, ...x, daily: { uses: uses ?? l.daily.uses, code }, tables: l.more };
});

// To add a technology, add another entry here with the same shape.
// Module ids are used in saved progress, so never change them. `level` decides the colour.
export const tracks = [
  {
    id: 'javascript', title: 'JavaScript', runner: 'js', intro: 'Learn JavaScript by watching it run',
    modules: [
      { id: 'basic', level: 'basic', title: 'Basic', about: 'Store values, make choices, repeat work and respond to clicks.', lessons: teach(basic), exam: exams.basic },
      { id: 'intermediate', level: 'intermediate', title: 'Intermediate', about: 'How code remembers, shares data and waits for slow things.', lessons: teach(intermediate), exam: exams.intermediate },
      { id: 'advanced', level: 'advanced', title: 'Advanced', about: 'What happens underneath, and how to make code fast.', lessons: teach(advanced), exam: exams.advanced },
      { id: 'js-ready', level: 'ready', title: 'Ready for React', about: 'Short functions, copies, files, package.json and versions. Do this after Intermediate, before you begin with React.', lessons: extend(jsReady), exam: moreExams.jsReady },
    ],
  },
  {
    id: 'react', title: 'React', runner: 'react', intro: 'Learn React by watching the screen react',
    modules: [
      { id: 'react-basic', level: 'basic', title: 'Basic', about: 'Build a screen from small pieces that remember and respond.', lessons: rBasic, exam: rExams.basic },
      { id: 'react-intermediate', level: 'intermediate', title: 'Intermediate', about: 'Forms, shared data, loading from a server and your own hooks.', lessons: rIntermediate, exam: rExams.intermediate },
      { id: 'react-advanced', level: 'advanced', title: 'Advanced', about: 'How React works inside, and how to build fast, safe apps.', lessons: rAdvanced, exam: rExams.advanced },
    ],
  },
  {
    id: 'debugging', title: 'Debugging', runner: 'js', intro: 'Learn debugging by watching bugs being found',
    modules: [
      { id: 'debug-tools', level: 'basic', title: 'Tools', about: 'A fixed method, error messages, the console, breakpoints and the Elements tab.', lessons: extend(debugTools), exam: moreExams.tools },
      { id: 'debug-errors', level: 'intermediate', title: 'Requests and errors', about: 'The Network tab, failed requests, React Developer Tools and the errors of every day.', lessons: extend(debugErrors), exam: moreExams.errors },
      { id: 'debug-libraries', level: 'advanced', title: 'Libraries and safety', about: 'Bugs without a message, npm and Vite errors, choosing libraries and preventing bugs.', lessons: extend(debugLibraries), exam: moreExams.libraries },
    ],
  },
];
for (const t of tracks) for (const m of t.modules) { m.track = t; m.project = projects[m.id]; for (const l of m.lessons) l.module = m; }

export const SECTIONS = [
  ['idea', 'What it is'],
  ['flow', 'Watch it run'],
  ['deep', 'Go deeper'],
  ['daily', 'Daily life'],
  ['practice', 'Practice'],
];

export const PASS = 70;
export const lessonsOf = track => track.modules.flatMap(m => m.lessons);
export const lessons = tracks.flatMap(lessonsOf);
export const lessonById = Object.fromEntries(lessons.map(l => [l.id, l]));
export const moduleById = Object.fromEntries(tracks.flatMap(t => t.modules).map(m => [m.id, m]));
/** How a practice task or exam task is run: js, react, files, json or text. */
export const runnerOf = (track, spec, lesson) => spec.runner ?? lesson?.runner ?? track.runner;
export const trackById = Object.fromEntries(tracks.map(t => [t.id, t]));
