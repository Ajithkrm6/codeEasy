import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { highlight, shuffled } from '../lib/text.jsx';
import { cn } from '../lib/cn.js';
import { useProgress } from '../stores/progress.js';
import { Button, Icon, inputClass } from './ui/index.jsx';

const asMoves = m => (!m ? [] : Array.isArray(m[0]) ? m : [m]);
const list = v => (Array.isArray(v) ? v : [v]);

const LABEL = 'flex items-center gap-2 text-sm text-mute';

function useInputs(spec) {
  const [vals, setVals] = useState(() => Object.fromEntries(Object.entries(spec).map(([k, d]) => [k, d[1]])));
  return [vals, (k, v) => setVals(o => ({ ...o, [k]: v }))];
}

function Input({ id, spec, value, onChange }) {
  const [label, def, a, b] = spec;
  const [text, setText] = useState(String(value));
  if (Array.isArray(a)) return <label htmlFor={id} className={LABEL}>{label}<select id={id} className={inputClass} value={value} onChange={e => onChange(e.target.value)}>{a.map(o => <option key={o}>{o}</option>)}</select></label>;
  const num = typeof def === 'number';
  return (
    <label htmlFor={id} className={LABEL}>{label}
      <input id={id} className={cn(inputClass, num ? 'w-20' : 'w-32')} type={num ? 'number' : 'text'} min={a} max={b} maxLength={14} value={text}
        onChange={e => {
          setText(e.target.value);
          if (num) { const n = Math.round(Number(e.target.value)); if (e.target.value !== '' && n >= a && n <= b) onChange(n); }
          else if (e.target.value.trim()) onChange(e.target.value.trim());
        }}
        onBlur={() => setText(String(value))} />
    </label>
  );
}

export default function Flow({ lesson, onFinished }) {
  const { flow } = lesson;
  const setGuess = useProgress(s => s.setGuess);
  const [vals, setVal] = useInputs(flow.inputs);
  const steps = useMemo(() => flow.steps(vals), [flow, vals]);
  const code = useMemo(() => flow.code(vals), [flow, vals]);
  const [at, setAt] = useState(-1);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState('1');
  const [answered, setAnswered] = useState({});
  const [paths, setPaths] = useState([]);
  const stage = useRef(null);
  const dir = useRef(1);

  const step = steps[at];
  const next = steps[at + 1];
  const question = next?.ask && answered[at + 1] == null ? next.ask : null;
  const last = at === steps.length - 1;

  const go = n => { dir.current = n > at ? 1 : -1; setAt(Math.max(-1, Math.min(steps.length - 1, n))); };
  const forward = () => { if (!question && !last) go(at + 1); };
  const change = (k, v) => { setVal(k, v); setAt(-1); setAnswered({}); setPlaying(false); };

  // Everything on the stage is the sum of the steps so far.
  const { boxes, before, output } = useMemo(() => {
    const boxes = {}, output = []; let before = {};
    for (let i = 0; i <= at; i++) { before = { ...boxes }; Object.assign(boxes, steps[i]?.s); if (steps[i]?.o != null) output.push(steps[i].o); }
    return { boxes, before, output };
  }, [steps, at]);

  useEffect(() => { if (last) { setPlaying(false); onFinished(); } }, [last]);
  useEffect(() => {
    if (!playing || question || last) return;
    const wait = at < 0 ? 300 : (1500 + step.t.length * 38) / Number(speed);
    const t = setTimeout(() => go(at + 1), wait);
    return () => clearTimeout(t);
  }, [playing, at, question, speed, steps]);

  // Measure where the packets fly from and to. Works for any layout because it reads the real page.
  useLayoutEffect(() => {
    const root = stage.current;
    const measure = () => {
      if (!step) return setPaths([]);
      let moves = asMoves(step.m);
      if (!moves.length && step.o != null) moves = [['code', 'console', step.o]];
      const base = root.getBoundingClientRect();
      const box = name => {
        const el = root.querySelector(name === 'code' ? '[data-on]' : `[data-node="${name}"]`);
        const r = el.getBoundingClientRect();
        if (name !== 'code') return { x: r.left - base.left + r.width / 2, y: r.top - base.top + r.height / 2, w: r.width / 2, h: r.height / 2 };
        const p = root.querySelector('[data-code]').getBoundingClientRect();
        const text = el.querySelector('[data-src]').getBoundingClientRect();
        return { x: Math.min(text.right, p.right - 24) - base.left, y: r.top - base.top + r.height / 2, w: 0, h: 0 };
      };
      setPaths(moves.map(([a, b, v]) => {
        const p = box(a), q = box(b);
        const dx = q.x - p.x, dy = q.y - p.y;
        const edge = c => (c.w ? Math.min(c.w / (Math.abs(dx) || 1), c.h / (Math.abs(dy) || 1), .45) : 0);
        const s = edge(p), e = edge(q);
        const x1 = p.x + dx * s, y1 = p.y + dy * s, x2 = q.x - dx * e, y2 = q.y - dy * e;
        const len = Math.hypot(dx, dy) || 1, bend = Math.min(36, len / 6);
        return { d: `M ${x1} ${y1} Q ${(x1 + x2) / 2 + dy / len * bend} ${(y1 + y2) / 2 - dx / len * bend} ${x2} ${y2}`, v };
      }));
    };
    const on = root.querySelector('[data-on]'), pre = root.querySelector('[data-code]');
    if (on && pre) pre.scrollTop = Math.max(0, on.offsetTop - pre.clientHeight / 2);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(root);
    return () => ro.disconnect();
  }, [at, steps]);

  const answer = opt => {
    const right = opt === next.ask[1];
    setAnswered(a => ({ ...a, [at + 1]: { opt, right } }));
    setGuess(lesson.id, right);
    go(at + 1);
  };
  const keys = e => {
    if (e.target.closest('input,select')) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); forward(); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); setPlaying(false); go(at - 1); }
  };
  const verdict = step?.ask && answered[at];
  const targets = new Set(asMoves(step?.m).map(m => m[1]));

  const btnLabel = last ? 'Play again' : playing ? 'Pause' : 'Play';
  return (
    <div className="@container" onKeyDown={keys}>
      <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-card">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-line px-4 py-3">
          <p className="mr-auto text-[15px] font-medium">{Object.keys(flow.inputs).length ? 'Change the data, and the flow changes with it' : lesson.head ?? 'Watch the data move, one step at a time'}</p>
          {Object.entries(flow.inputs).map(([k, d]) => <Input key={k} id={`in-${lesson.id}-${k}`} spec={d} value={vals[k]} onChange={v => change(k, v)} />)}
        </div>

        <div ref={stage} className="relative grid bg-[radial-gradient(var(--line)_1.2px,transparent_1.2px)] bg-size-[18px_18px] @2xl:grid-cols-[1.05fr_1fr]">
          <pre data-code tabIndex={0} aria-label="Code being run" className="relative max-h-56 overflow-auto bg-night py-4 font-mono text-[13px]/[1.85] text-[#e6e6f2] @2xl:row-span-2 @2xl:max-h-none">
            {code.split('\n').map((ln, i) => {
              const on = step?.l === i + 1;
              return <div key={i} data-on={on ? '' : undefined} className={cn('flex w-max min-w-full border-l-3 border-transparent pr-5 transition-colors', on && 'border-[#7dd3fc] bg-[#4f46e5]/45')}><i className="mr-4 w-9 flex-none text-right text-[#77778f] not-italic">{i + 1}</i><span data-src>{ln ? highlight(ln) : ' '}</span></div>;
            })}
          </pre>
          <div className={cn('grid grid-cols-2 content-start gap-x-6 gap-y-6 p-4 @2xl:p-6', Object.keys(flow.nodes).length === 2 && 'grid-cols-1')}>
            {Object.entries(flow.nodes).map(([k, label], idx, all) => {
              const v = boxes[k], was = before[k] == null ? [] : list(before[k]).map(String), live = step?.s && k in step.s, gone = v === null;
              const pile = flow.stack?.includes(k), hot = live || targets.has(k);
              const wide = (all.length === 3 && idx === 0) || (all.length === 5 && idx === 4);
              return (
                <div key={k} data-node={k} className={cn('rounded-xl border border-line bg-surface px-3 pt-2 pb-3 shadow-sm transition', wide && 'col-span-full', (v === undefined || gone) && 'border-dashed bg-surface/60 text-mute shadow-none', hot && 'border-brand ring-3 ring-brand/20')}>
                  <b className="mb-1.5 block text-[13px] font-medium text-mute">{label}</b>
                  <div key={live ? `${at}` : 'same'} className={cn('flex min-h-7 flex-wrap gap-1.5', pile && 'flex-col-reverse flex-nowrap justify-start @2xl:min-h-48')}>
                    {v === undefined ? <span className="text-sm">not yet</span> : gone ? <span className="text-sm">removed</span> : list(v).length === 0 ? <span className="text-sm text-mute">empty</span>
                      : list(v).map((x, i) => <span key={i} className={cn('rounded-md bg-brand-soft px-2 py-1 font-mono text-[13px]/snug font-medium break-words', pile && 'last:bg-brand-solid last:text-white', live && dir.current > 0 && was[i] !== String(x) && 'animate-pop')}>{String(x)}</span>)}
                  </div>
                </div>
              );
            })}
          </div>
          <div data-node="console" className="mx-4 mb-4 self-end rounded-xl bg-night px-3.5 pt-2 pb-3 text-[#e6e6f2] @2xl:mx-6 @2xl:mb-6">
            <b className="text-[13px] font-medium text-[#a2a2b8]">{flow.terminal ? 'Terminal' : 'Console'}</b>
            <div className="mt-1 max-h-32 min-h-12 overflow-auto font-mono text-[13.5px]/relaxed break-words whitespace-pre-wrap">
              {output.length ? output.map((o, i) => <p key={i} className={cn(i === output.length - 1 && step?.o != null && dir.current > 0 && 'animate-pop')}><span className="mr-2 text-[#7dd3fc]">›</span>{o}</p>) : <p className="text-[#a2a2b8]">Nothing printed yet</p>}
            </div>
          </div>
          <svg className="pointer-events-none absolute inset-0 size-full overflow-visible" aria-hidden="true">{paths.map((p, i) => <path key={`${at}-${i}`} d={p.d} fill="none" stroke="#38bdf8" strokeWidth="2.5" strokeDasharray="2 9" strokeLinecap="round" className="animate-dash" />)}</svg>
          {dir.current > 0 && paths.map((p, i) => <span key={`${at}-${i}-${p.v}`} data-packet aria-hidden="true" style={{ offsetPath: `path("${p.d}")`, animationDelay: `${i * .18}s` }} className="pointer-events-none absolute top-0 left-0 max-w-48 animate-fly truncate rounded-full bg-[#7dd3fc] px-3 py-1.5 font-mono text-[13px]/tight font-semibold text-night opacity-0 shadow-lg shadow-sky-500/40 [offset-rotate:0deg]">{String(p.v)}</span>)}
        </div>

        <div aria-live="polite" className="flex min-h-28 items-center border-t border-line px-4 py-4 text-lg/snug @2xl:px-6">
          {question ? (
            <div className="w-full">
              <p><strong className="font-semibold text-brand">Your guess first.</strong> {question[0]}</p>
              <div data-ask className="mt-3 flex flex-wrap gap-2">{shuffled(question.slice(1), lesson.id).map(o => <button key={o} type="button" onClick={() => answer(o)} className="min-h-11 rounded-lg border border-brand/40 bg-brand-soft px-4 py-2 text-left font-mono text-sm font-medium transition hover:border-brand hover:bg-brand-solid hover:text-white">{o}</button>)}</div>
            </div>
          ) : (
            <p>
              {verdict && <strong className={cn('font-semibold', verdict.right ? 'text-ok' : 'text-bad')}>{verdict.right ? 'Correct. ' : `Not quite, it is “${step.ask[1]}”. `}</strong>}
              {step ? step.t : 'Press Play to watch the data move, or go one step at a time.'}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2 border-t border-line px-4 py-3">
          <Button disabled={!!question} onClick={() => { if (last) { setAnswered({}); setAt(-1); dir.current = 1; setPlaying(true); } else setPlaying(!playing); }}><Icon name={last ? 'again' : playing ? 'pause' : 'play'} className="size-4" />{btnLabel}</Button>
          <Button variant="outline" onClick={() => { setPlaying(false); go(at - 1); }} disabled={at < 0}>Back</Button>
          <Button variant="outline" onClick={() => { setPlaying(false); forward(); }} disabled={last || !!question}>Next step</Button>
          <div className="flex min-w-24 flex-1 gap-1 px-2" role="progressbar" aria-label="Animation progress" aria-valuenow={at + 1} aria-valuemin={0} aria-valuemax={steps.length}>{steps.map((_, i) => <i key={i} className={cn('h-1.5 min-w-0 flex-1 rounded-full bg-line transition-colors', i <= at && 'bg-brand')} />)}</div>
          <span className="text-sm text-mute tabular-nums">{at + 1} / {steps.length}</span>
          <label htmlFor="flow-speed" className={LABEL}>Speed<select id="flow-speed" value={speed} onChange={e => setSpeed(e.target.value)} className={inputClass}><option value="0.5">0.5×</option><option value="1">1×</option><option value="1.5">1.5×</option><option value="2">2×</option></select></label>
        </div>
      </div>
    </div>
  );
}
