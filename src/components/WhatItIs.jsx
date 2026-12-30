import { highlight, Rich } from '../lib/text.jsx';
import { Card, Icon } from './ui/index.jsx';

const H2 = 'text-xl font-semibold';

/** First section of a lesson: definition, simple words, line-by-line example, new words. */
export default function WhatItIs({ lesson: l }) {
  return (
    <div className="space-y-9">
      <div className="relative isolate overflow-hidden rounded-2xl bg-[#1b1850] p-6 text-white sm:p-8">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(80%_110%_at_100%_0%,#4f46e5,transparent_70%)]" />
        <h2 className="text-base font-medium text-white/80">Definition</h2>
        <p className="mt-2 max-w-3xl text-2xl/snug font-medium text-pretty">{l.def}</p>
      </div>

      <div className="grid gap-x-10 gap-y-9 min-[660px]:grid-cols-2">
        <div><h2 className={H2}>In simple words</h2><div className="mt-3 space-y-3 text-[17px]/relaxed">{l.simple.map(p => <p key={p}><Rich>{p}</Rich></p>)}</div></div>
        <div className="space-y-7">
          <div><h2 className={H2}>Why do we need it?</h2><p className="mt-3 text-[17px]/relaxed"><Rich>{l.need}</Rich></p></div>
          <div className="rounded-2xl bg-brand-soft p-5"><h2 className="text-lg font-semibold">Like in real life: {l.like[0].charAt(0).toLowerCase() + l.like[0].slice(1)}</h2><p className="mt-2"><Rich>{l.like[1]}</Rich></p></div>
        </div>
      </div>

      <div>
        <h2 className={H2}>A small example, line by line</h2>
        <Card className="mt-4 overflow-hidden">
          <ol>{l.example.map(([code, text], i) => (
            <li key={i} className="group grid min-[660px]:grid-cols-[1.15fr_1fr]">
              <code className="flex items-start bg-night px-4 py-2.5 font-mono text-[13.5px]/[1.6] break-words whitespace-pre-wrap text-[#e6e6f2]"><span aria-hidden="true" className="mr-4 w-4 flex-none text-right text-[#77778f] select-none">{i + 1}</span><span className="min-w-0">{highlight(code)}</span></code>
              <p className="border-line px-4 py-2.5 text-[15px]/snug group-not-last:border-b">{text}</p>
            </li>))}</ol>
          {l.out && <div className="border-t border-line px-4 py-3 text-[15px]"><span className="mr-1 text-mute">{l.outLabel ? `${l.outLabel} ` : l.module.track.runner === 'react' ? 'On the screen: ' : 'What it shows: '}</span>{l.out.map((o, i) => <code key={i} className="mr-2 inline-block rounded-md bg-ok-soft px-2 py-0.5 font-mono text-sm font-medium text-ok">{o}</code>)}</div>}
        </Card>
      </div>

      <div>
        <h2 className={H2}>Words you will meet</h2>
        <dl className="mt-4 grid gap-x-10 min-[660px]:grid-cols-2">{l.words.map(([w, t]) => <div key={w} className="border-t border-line py-3"><dt className="font-mono text-[15px] font-semibold text-brand">{w}</dt><dd className="mt-0.5">{t}</dd></div>)}</dl>
      </div>

      <p className="flex items-start gap-3 rounded-2xl bg-ok-soft p-5 text-lg/snug"><Icon name="bulb" className="mt-0.5 size-6 text-ok" /><span><strong className="font-semibold">Remember: </strong>{l.remember}</span></p>
    </div>
  );
}
