import { useMemo, useState } from 'react';
import { PASS, SECTIONS, lessonById, lessonsOf, tracks } from '../content/index.js';
import MiniFlow from '../components/MiniFlow.jsx';
import { Bar, Button, Card, Icon, Ring } from '../components/ui/index.jsx';
import { TrackTabs, accent } from '../layout/Shell.jsx';
import { cn } from '../lib/cn.js';
import { isLessonDone, lessonDone, mins, today, trackStats } from '../lib/progress.js';
import { useProgress } from '../stores/progress.js';

const show = v => (Array.isArray(v) ? v.at(-1) : v);
/** The last filled boxes of the next lesson's real animation. */
function stopsOf(lesson) {
  const { flow } = lesson;
  const seen = {};
  for (const s of flow.steps(Object.fromEntries(Object.entries(flow.inputs).map(([k, d]) => [k, d[1]])))) for (const k in s.s) if (s.s[k] != null && show(s.s[k]) != null) seen[k] = String(show(s.s[k]));
  return Object.entries(seen).slice(0, 3).map(([k, v]) => [flow.nodes[k].replace(/ \(.*\)$/, ''), v]);
}

export default function Dashboard({ track }) {
  const lessons = lessonsOf(track);
  const s = useProgress();
  const t = trackStats(s, track);
  const [asking, setAsking] = useState(false);
  const last = lessonById[s.last?.lesson]?.module.track === track ? lessonById[s.last.lesson] : null;
  const started = last || lessons.some(l => lessonDone(s, l.id));
  const other = tracks.find(x => x !== track && lessonsOf(x).some(l => !isLessonDone(s, l.id)));
  const next = (last && !isLessonDone(s, last.id) && last) || lessons.find(l => !isLessonDone(s, l.id));
  const due = track.modules.find((m, i) => t.ms[i].ready && !t.ms[i].passed);
  const stops = useMemo(() => stopsOf(next ?? lessons[0]), [next?.id]);

  const week = Array.from({ length: 7 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - 6 + i); return { d, sec: s.days[today(d)] ?? 0 }; });
  const top = Math.max(600, ...week.map(w => w.sec));
  let streak = 0;
  for (let i = (s.days[today()] ?? 0) >= 60 ? 0 : 1; ; i++) { const d = new Date(); d.setDate(d.getDate() - i); if ((s.days[today(d)] ?? 0) < 60) break; streak++; }
  const weak = [...new Set(track.modules.flatMap(m => s.exams[m.id]?.tries.at(-1)?.wrong ?? []))];
  const guesses = lessons.filter(l => l.id in s.guess).map(l => s.guess[l.id]);

  return (
    <div className="space-y-6">
      <TrackTabs track={track} className="max-w-sm lg:hidden" />
      <section className="relative isolate overflow-hidden rounded-3xl bg-[#1b1850] text-white">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(90%_120%_at_100%_0%,#4f46e5_0%,transparent_60%),radial-gradient(60%_90%_at_60%_120%,#0284c7_0%,transparent_60%)]" />
        <div className="grid items-center gap-8 p-6 sm:p-9 min-[660px]:grid-cols-[1.25fr_1fr]">
          <div>
            <h1 className="text-4xl/[1.05] font-semibold sm:text-5xl/[1.05]">{due ? `${due.title} is ready to be tested` : next ? (started ? next.title : track.intro) : `You finished ${track.title}`}</h1>
            <p className="mt-3 max-w-md text-lg/snug text-white/80">{due ? `All ${due.lessons.length} concepts are complete. Take the assessment to finish the module.` : next ? (started ? next.line : `${lessons.length} concepts in ${track.modules.length === 4 ? 'four' : 'three'} parts. Watch the data move, then write the code yourself.`) : 'Every concept and assessment is complete.'}</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
              {(due || next) && <Button variant="white" className="px-5" href={due ? `#exam-${due.id}` : `#${next.id}`}>{due ? 'Take the assessment' : started ? 'Continue learning' : `Start with ${next.title}`}<Icon name="right" className="size-4" /></Button>}
              {!due && !next && other && <Button variant="white" className="px-5" href={`#${other.id}`}>Go on with {other.title}<Icon name="right" className="size-4" /></Button>}
              {!due && next && started && <span className="text-[15px] text-white/80">{lessonDone(s, next.id)} of {SECTIONS.length} sections done</span>}
            </div>
          </div>
          <MiniFlow stops={stops} />
        </div>
      </section>

      <Card as="dl" className="grid grid-cols-2 min-[660px]:grid-cols-4">
        {[[`${track.title} done`, `${t.pct}%`], ['Concepts done', `${t.finished} / ${lessons.length}`], ['Time spent', mins(t.spent)], ['Time left, about', mins(t.left * 60)]].map(([k, v], i) =>
          <div key={k} className={cn('border-line p-4 sm:p-5', i % 2 && 'border-l', i > 1 && 'border-t min-[660px]:border-t-0', i === 2 && 'min-[660px]:border-l')}><dt className="text-sm text-mute">{k}</dt><dd className="mt-1 text-2xl/tight font-semibold tracking-tight tabular-nums sm:text-[28px]/tight">{v}</dd></div>)}
      </Card>

      <section className={cn('grid gap-5 min-[660px]:grid-cols-2', track.modules.length === 3 && 'min-[1180px]:grid-cols-3')}>
        {track.modules.map((m, k) => {
          const x = t.ms[k];
          return (
            <Card as="article" key={m.id} style={accent(m)} className="flex flex-col p-5 min-[660px]:max-[1179px]:odd:last:col-span-2">
              <header className="flex items-baseline justify-between"><h2 className="text-xl font-semibold">{m.title}</h2><strong className="text-3xl font-semibold tracking-tight text-acc tabular-nums">{x.pct}%</strong></header>
              <Bar value={x.pct} label={`${m.title} progress`} className="my-3" fill="bg-acc" />
              <p className="text-[15px]/snug text-mute">{m.about}</p>
              <p className="mt-2 flex flex-wrap justify-between gap-x-4 text-sm text-mute"><span>{x.finished} of {m.lessons.length} concepts</span><span>{mins(x.spent)} of about {mins(x.est * 60)}</span></p>
              <ul className={cn('-mx-2.5 mt-3 mb-4', k === 2 && track.modules.length === 3 && 'min-[660px]:max-[1179px]:columns-2')}>{m.lessons.map(l => <li key={l.id}><a href={`#${l.id}`} className="flex min-h-11 items-center gap-3 rounded-lg px-2.5 transition hover:bg-raised"><Ring n={lessonDone(s, l.id)} className="text-acc" /><span className="min-w-0 flex-1 leading-tight">{l.title}</span><span className="text-sm text-mute tabular-nums">{s.time[l.id] >= 60 ? `${Math.floor(s.time[l.id] / 60)} / ${l.min} min` : `${l.min} min`}</span></a></li>)}</ul>
              <a href={`#exam-${m.id}`} className={cn('mt-auto flex min-h-13 items-center gap-3 rounded-xl bg-raised px-3.5 py-2 transition hover:brightness-97', x.passed && 'bg-ok-soft text-ok')}><Icon name={x.passed ? 'award' : x.ready ? 'right' : 'lock'} /><span className="font-medium">Assessment</span><span className={cn('ml-auto text-right text-sm text-mute', x.passed && 'text-ok')}>{x.best == null ? (x.ready ? 'Ready to take' : 'After all concepts') : x.passed ? `Passed, ${x.best}%` : `Best ${x.best}%, needs ${PASS}%`}</span></a>
              {m.project && <a href={`#project-${m.id}`} className="mt-2 flex min-h-13 items-center gap-3 rounded-xl bg-raised px-3.5 py-2 transition hover:brightness-97"><Icon name="flag" /><span className="font-medium">Project: {m.project[0]}</span><span className="ml-auto text-sm text-mute tabular-nums">{m.project[2].filter((_, i) => s.done[`project-${m.id}:${i}`]).length} / {m.project[2].length}</span></a>}
            </Card>);
        })}
      </section>

      <section className="grid gap-5 min-[660px]:grid-cols-[1.3fr_1fr]">
        <Card className="p-5">
          <h2 className="text-lg font-semibold">Learning time this week</h2>
          <div className="mt-4 flex h-44 gap-3" role="img" aria-label={week.map(w => `${w.d.toLocaleDateString(undefined, { weekday: 'long' })}: ${mins(w.sec)}`).join(', ')}>
            {week.map((w, i) => <div key={i} className="flex min-w-0 flex-1 flex-col items-center gap-1.5 text-sm text-mute"><div className="flex w-full flex-1 flex-col items-center justify-end rounded-lg bg-raised"><span className="mb-1 text-[13px] text-ink">{w.sec >= 60 ? `${Math.floor(w.sec / 60)}m` : ''}</span><i className="block w-full rounded-lg bg-brand" style={{ height: `${w.sec ? Math.max(5, 78 * w.sec / top) : 0}%` }} /></div><span className={cn(i === 6 && 'font-semibold text-ink')}>{w.d.toLocaleDateString(undefined, { weekday: 'short' })}</span></div>)}
          </div>
          <p className="mt-4 text-[15px] text-mute">{streak > 0 ? `${streak} ${streak === 1 ? 'day' : 'days'} in a row with at least a minute of learning.` : 'Learn for at least a minute today to begin a streak.'}</p>
        </Card>
        <Card className="space-y-6 p-5">
          <div><h2 className="text-lg font-semibold">What to revisit</h2>
            {weak.length ? <><p className="mt-1 text-[15px] text-mute">You missed these in your latest assessments.</p><ul className="mt-3 flex flex-wrap gap-2">{weak.map(id => <li key={id}><Button variant="outline" href={`#${id}`}>{lessonById[id].title}</Button></li>)}</ul></> : <p className="mt-1 text-[15px] text-mute">Concepts you miss in an assessment will be listed here.</p>}</div>
          <div><h2 className="text-lg font-semibold">First guesses</h2><p className="mt-1 text-[15px] text-mute">{guesses.length ? `You predicted ${guesses.filter(Boolean).length} of ${guesses.length} animations correctly on the first try.` : 'Each animation asks you to predict a step. Your record will show here.'}</p></div>
        </Card>
      </section>

      <footer className="text-sm text-mute">{asking
        ? <div className="flex flex-wrap items-center gap-2"><p className="mr-2">Erase all progress, time, scores and saved code? This cannot be undone.</p><Button variant="danger" onClick={() => { s.resetAll(); setAsking(false); }}>Erase everything</Button><Button variant="outline" onClick={() => setAsking(false)}>Keep it</Button></div>
        : <Button variant="ghost" className="-ml-4 text-sm" onClick={() => setAsking(true)}>Reset progress</Button>}</footer>
    </div>
  );
}
