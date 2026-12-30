import { useState } from 'react';
import { PASS, lessonById, runnerOf } from '../content/index.js';
import Workbench from '../components/Workbench.jsx';
import { Bar, Button, Card, Icon } from '../components/ui/index.jsx';
import { cn } from '../lib/cn.js';
import { bestScore, clock, isLessonDone, moduleStats } from '../lib/progress.js';
import { runTask } from '../lib/runner.js';
import { Code, shuffled } from '../lib/text.jsx';
import { useProgress } from '../stores/progress.js';

const TASK_POINTS = 2;
const Verdict = ({ ok, no = 'Wrong' }) => <strong className={cn('mr-2 inline-block rounded-md px-2 py-0.5 text-sm font-medium', ok ? 'bg-ok-soft text-ok' : 'bg-bad-soft text-bad')}>{ok ? 'Correct' : no}</strong>;

export default function Exam({ module: m }) {
  const s = useProgress();
  const { exam } = m;
  const key = `exam-${m.id}`;
  const draft = s.examDraft[m.id];
  const [result, setResult] = useState(null);
  const [busy, setBusy] = useState(false);
  const [warn, setWarn] = useState('');
  const best = bestScore(s, m.id);
  const points = exam.questions.length + TASK_POINTS;
  const start = () => { setResult(null); setWarn(''); s.setExamDraft(m.id, { answers: {}, from: s.time[key] ?? 0, at: Date.now() }); scrollTo(0, 0); };

  const submit = async () => {
    const open = exam.questions.findIndex((_, i) => draft.answers[i] == null);
    if (open >= 0) { setWarn(`Question ${open + 1} has no answer yet.`); document.getElementById(`q-${open}`)?.scrollIntoView({ block: 'center' }); return; }
    setBusy(true);
    const task = await runTask(runnerOf(m.track, exam.task), s.drafts[key]?.code ?? exam.task.starter, exam.task.tests, exam.task.env);
    const wrong = exam.questions.map((x, i) => (draft.answers[i] === x[3][0] ? null : x[0])).filter(Boolean);
    const got = exam.questions.length - wrong.length + (task.passed ? TASK_POINTS : 0);
    const attempt = { at: Date.now(), score: Math.round(100 * got / points), wrong, task: task.passed, sec: (s.time[key] ?? 0) - draft.from };
    setResult({ ...attempt, answers: draft.answers, got });
    s.saveExam(m.id, attempt);
    setBusy(false); scrollTo(0, 0);
  };

  if (result) {
    const pass = result.score >= PASS;
    return (
      <div className="mx-auto max-w-4xl">
        <section className={cn('flex flex-wrap items-center gap-x-10 gap-y-4 rounded-3xl p-6 sm:p-9', pass ? 'bg-ok-soft' : 'bg-bad-soft')}>
          <strong data-score className={cn('text-7xl font-semibold tracking-tighter tabular-nums sm:text-8xl', pass ? 'text-ok' : 'text-bad')}>{result.score}%</strong>
          <div><h1 className="text-3xl font-semibold">{pass ? `You passed ${m.track.title} ${m.title}` : 'Not there yet'}</h1>
            <p className="mt-1 max-w-md">{result.got} of {points} points in {clock(result.sec)}. {pass ? 'Your dashboard is updated.' : `You need ${PASS}%. Go over the concepts below and try again.`}</p>
            <div className="mt-4 flex flex-wrap gap-2"><Button href="#">See dashboard</Button><Button variant="outline" onClick={start}>Try again</Button></div></div>
        </section>
        <h2 className="mt-9 mb-3 text-xl font-semibold">Review</h2>
        <ol className="space-y-4">{exam.questions.map(([id, qn, code, opts, why], i) => {
          const ok = result.answers[i] === opts[0];
          return <Card as="li" key={i} className="space-y-3 p-5"><p className="font-medium"><Verdict ok={ok} />{qn}</p>{code && <Code>{code}</Code>}
            {!ok && <p>You chose “{result.answers[i]}”. The answer is “{opts[0]}”.</p>}<p className="text-mute">{why} {!ok && <a className="font-medium text-brand underline underline-offset-3" href={`#${id}`}>Revisit {lessonById[id].title}</a>}</p></Card>;
        })}
          <Card as="li" className="space-y-3 p-5"><p className="font-medium"><Verdict ok={result.task} no="Not solved" />Coding task: {exam.task.title}</p><p className="text-mute">One way to write it:</p><Code>{exam.task.solution}</Code></Card></ol>
      </div>
    );
  }

  if (!draft) {
    const ready = moduleStats(s, m).ready;
    return (
      <div className="mx-auto max-w-3xl">
        <h1 className="text-4xl/[1.05] font-semibold sm:text-5xl/[1.05]">{m.track.title} {m.title} assessment</h1>
        <p className="mt-3 text-xl/snug text-mute">{exam.questions.length} questions about the concepts, and a coding task. Set aside about {exam.min} minutes.</p>
        <Card as="dl" className="my-7 grid grid-cols-3 divide-x divide-line">{[['To pass', `${PASS}%`], ['Best score', best == null ? 'None' : `${best}%`], ['Attempts', s.exams[m.id]?.tries.length ?? 0]].map(([k, v]) => <div key={k} className="p-4 sm:p-5"><dt className="text-sm text-mute">{k}</dt><dd className="mt-1 text-2xl font-semibold tabular-nums">{v}</dd></div>)}</Card>
        {ready ? <Button data-start onClick={start}>{best == null ? 'Start' : 'Take it again'}<Icon name="right" className="size-4" /></Button> : <>
          <p className="flex gap-2.5"><Icon name="lock" className="mt-0.5" /><span>This opens when every concept in {m.title} is complete. Still to finish:</span></p>
          <ul className="my-4 flex flex-wrap gap-2">{m.lessons.filter(l => !isLessonDone(s, l.id)).map(l => <li key={l.id}><Button variant="outline" href={`#${l.id}`}>{l.title}</Button></li>)}</ul>
          <p>Do you know this already? <button type="button" className="min-h-11 font-medium text-brand underline underline-offset-3" onClick={start}>Test out of the concepts</button></p></>}
      </div>
    );
  }

  const count = Object.keys(draft.answers).length;
  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="text-3xl font-semibold">{m.track.title} {m.title} assessment</h1>
      <div className="sticky top-[61px] z-10 my-5 flex items-center gap-4 rounded-xl border border-line bg-surface px-4 py-3 text-sm shadow-card tabular-nums lg:top-3"><Bar value={Math.round(100 * count / exam.questions.length)} label="Questions answered" className="flex-1" /><span>{count} of {exam.questions.length} answered</span><span className="font-medium">{clock((s.time[key] ?? 0) - draft.from)}</span></div>
      <ol className="space-y-4">{exam.questions.map(([, qn, code, opts], i) => (
        <Card as="li" key={i} id={`q-${i}`} className="scroll-mt-32 p-5"><fieldset className="min-w-0"><legend className="mb-3 text-lg/snug font-semibold">{qn}</legend>{code && <Code>{code}</Code>}
          <div className="mt-3 space-y-2">{shuffled(opts, `${m.id}${i}`).map((o, j) => <label key={o} htmlFor={`q-${m.id}-${i}-${j}`} className="flex min-h-12 items-center gap-3 rounded-xl border border-line px-4 py-2 transition hover:bg-raised has-checked:border-brand has-checked:bg-brand-soft"><input id={`q-${m.id}-${i}-${j}`} type="radio" className="size-4.5 flex-none accent-brand-solid" name={`q-${m.id}-${i}`} checked={draft.answers[i] === o} onChange={() => { setWarn(''); s.setExamDraft(m.id, { ...draft, answers: { ...draft.answers, [i]: o } }); }} /><span className="min-w-0 break-words">{o}</span></label>)}</div>
        </fieldset></Card>))}</ol>
      <h2 className="mt-10 text-2xl font-semibold">Coding task: {exam.task.title}</h2>
      <p className="mt-1 mb-4 text-mute">Worth {TASK_POINTS} of the {points} points. Every check has to pass.</p>
      <Workbench runner={runnerOf(m.track, exam.task)} id={key} spec={exam.task} help={false} />
      <div className="mt-8 flex flex-wrap items-center gap-4"><Button className="px-6" onClick={submit} disabled={busy}>{busy ? 'Marking' : 'Submit answers'}</Button>{warn && <p className="font-medium text-bad" role="alert">{warn}</p>}</div>
    </div>
  );
}
