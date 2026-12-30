import { useEffect, useRef, useState } from 'react';
import { SECTIONS, lessonsOf, runnerOf } from '../content/index.js';
import Flow from '../components/Flow.jsx';
import WhatItIs from '../components/WhatItIs.jsx';
import Tables from '../components/Tables.jsx';
import Workbench from '../components/Workbench.jsx';
import { Button, Card, Icon } from '../components/ui/index.jsx';
import { accent } from '../layout/Shell.jsx';
import { cn } from '../lib/cn.js';
import { clock, isLessonDone, lessonDone } from '../lib/progress.js';
import { Code, Rich } from '../lib/text.jsx';
import { useProgress } from '../stores/progress.js';

const H2 = 'text-xl font-semibold';

export default function Lesson({ lesson }) {
  const s = useProgress();
  const { markDone, setLast } = s;
  const [sec, setSec] = useState(() => (s.last?.lesson === lesson.id && s.last.section) || (SECTIONS.find(([k]) => !s.done[`${lesson.id}:${k}`]) ?? SECTIONS[0])[0]);
  const top = useRef(null);
  const i = SECTIONS.findIndex(([k]) => k === sec);
  const m = lesson.module;
  const after = lessonsOf(lesson.module.track)[lessonsOf(lesson.module.track).indexOf(lesson) + 1];
  const nextInModule = after?.module === m ? after : null;
  const spec = { ...lesson.practice, env: lesson.env, steps: lesson.steps };
  const isDone = k => !!s.done[`${lesson.id}:${k}`];
  const complete = isLessonDone(s, lesson.id);
  useEffect(() => setLast(lesson.id, sec), [lesson.id, sec]);

  const open = k => { setSec(k); requestAnimationFrame(() => top.current?.scrollIntoView({ block: 'start' })); };
  const cont = () => {
    if (sec !== 'flow' && sec !== 'practice') markDone(lesson.id, sec);
    open(SECTIONS[i + 1][0]);
  };

  return (
    <article style={accent(m)}>
      <header>
        <p className="mb-2 flex items-center gap-2 text-sm font-medium"><i className="size-2.5 rounded-full bg-acc" />{m.track.title}, {m.title}</p>
        <h1 className="text-4xl/[1.05] font-semibold sm:text-5xl/[1.05]">{lesson.title}</h1>
        {sec !== 'idea' && <p className="mt-3 max-w-2xl text-xl/snug text-mute">{lesson.line}</p>}
        <p className="mt-3 flex flex-wrap gap-x-5 text-sm text-mute tabular-nums"><span>{clock(s.time[lesson.id] ?? 0)} spent, about {lesson.min} min in all</span><span>{lessonDone(s, lesson.id)} of {SECTIONS.length} sections done</span></p>
      </header>

      <div ref={top} role="tablist" aria-label="Sections" className="mt-6 mb-6 grid scroll-mt-20 grid-cols-5 gap-1 rounded-xl bg-raised p-1">
        {SECTIONS.map(([k, label]) => <button key={k} type="button" role="tab" id={`tab-${k}`} aria-selected={k === sec} onClick={() => setSec(k)} className="flex min-h-11 items-center justify-center gap-2 rounded-lg px-1 text-center text-[13px]/tight font-medium text-mute transition hover:text-ink aria-selected:bg-surface aria-selected:text-ink aria-selected:shadow-sm sm:text-[15px]/tight">{isDone(k) && <Icon name="check" className="hidden size-4 text-ok sm:block" />}<span className={cn(isDone(k) && 'underline decoration-ok decoration-2 underline-offset-4 sm:no-underline')}>{label}</span><span className="sr-only">{isDone(k) ? ', done' : ''}</span></button>)}
      </div>

      <section role="tabpanel" aria-labelledby={`tab-${sec}`} key={sec}>
        {sec === 'idea' && <WhatItIs lesson={lesson} />}

        {sec === 'flow' && <Flow lesson={lesson} onFinished={() => markDone(lesson.id, 'flow')} />}

        {sec === 'deep' && <><Card as="dl" className="divide-y divide-line px-5 sm:px-7">{lesson.deep.map(([h, t]) => <div key={h} className="grid gap-x-8 gap-y-1 py-5 min-[660px]:grid-cols-[minmax(0,1fr)_minmax(0,1.9fr)]"><dt className="text-lg/snug font-semibold"><Rich>{h}</Rich></dt><dd className="max-w-2xl text-[17px]/relaxed"><Rich>{t}</Rich></dd></div>)}</Card>{lesson.tables && <Tables tables={lesson.tables} />}</>}

        {sec === 'daily' && <div className="space-y-8">
          <div className="grid gap-8 min-[660px]:grid-cols-2">
            <div className="min-w-0"><h2 className={H2}>Where you meet it</h2><ul className="mt-4 space-y-4">{lesson.daily.uses.map(([h, t]) => <li key={h}><strong className="block font-semibold">{h}</strong><Rich>{t}</Rich></li>)}</ul></div>
            <div className="min-w-0"><h2 className={cn(H2, 'mb-4')}>In real code</h2><Code>{lesson.daily.code}</Code></div>
          </div>
          <aside className="rounded-2xl bg-brand-soft p-6 sm:p-8"><h2 className={H2}>Why it matters</h2><p className="mt-2 max-w-3xl text-lg/relaxed"><Rich>{lesson.why}</Rich></p></aside>
          <div><h2 className={H2}>Mistakes people make</h2><dl className="mt-4 grid gap-x-8 gap-y-5 min-[660px]:grid-cols-2">{lesson.traps.map(([h, t]) => <div key={h}><dt className="flex gap-2.5 font-semibold"><Icon name="close" className="mt-0.5 text-bad" /><span className="min-w-0"><Rich>{h}</Rich></span></dt><dd className="mt-1 ml-7.5 text-mute"><Rich>{t}</Rich></dd></div>)}</dl></div>
        </div>}

        {sec === 'practice' && <>
          <Workbench runner={runnerOf(m.track, lesson.practice, lesson)} id={lesson.id} spec={spec} onResult={r => r.passed && markDone(lesson.id, 'practice')} />
          {isDone('practice') && <div data-finish className="mt-7 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-ok-soft p-5 sm:px-7">
            <h2 className={cn(H2, 'flex items-center gap-3 text-ok')}><Icon name="award" className="size-7" />{complete ? `${lesson.title} is complete` : 'Practice passed'}</h2>
            {complete ? <Button href={nextInModule ? `#${nextInModule.id}` : `#exam-${m.id}`}>{nextInModule ? `Next: ${nextInModule.title}` : `Take the ${m.title} assessment`}<Icon name="right" className="size-4" /></Button>
              : <Button onClick={() => open(SECTIONS.find(([k]) => !isDone(k))[0])}>Finish the remaining sections</Button>}
          </div>}
        </>}
      </section>

      <footer className="mt-8 flex flex-wrap items-center justify-between gap-3">
        {i > 0 ? <Button variant="outline" onClick={() => open(SECTIONS[i - 1][0])}><Icon name="left" className="size-4" />{SECTIONS[i - 1][1]}</Button> : <span />}
        {i < SECTIONS.length - 1 && <div className="flex flex-wrap items-center gap-x-4 gap-y-2">{sec === 'flow' && !isDone('flow') && <small className="text-sm text-mute">Reach the last step to complete this section</small>}<Button data-next onClick={cont}>{SECTIONS[i + 1][1]}<Icon name="right" className="size-4" /></Button></div>}
      </footer>
    </article>
  );
}
