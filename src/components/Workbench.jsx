import { useEffect, useRef, useState } from 'react';
import { highlight, Code, Rich } from '../lib/text.jsx';
import { runCode, runReact } from '../lib/runner.js';
import { cn } from '../lib/cn.js';
import { useProgress } from '../stores/progress.js';
import Preview from './Preview.jsx';
import { Button, Icon } from './ui/index.jsx';

const TEXT = 'm-0 border-0 p-4 font-mono text-base/[1.6] tracking-normal whitespace-pre [tab-size:2]';

function Editor({ id, value, onChange, onRun }) {
  const back = useRef(null);
  const leave = useRef(false);
  return (
    <div className="relative overflow-hidden rounded-xl bg-night text-[#e6e6f2] ring-1 ring-white/10 focus-within:ring-2 focus-within:ring-brand">
      <pre ref={back} aria-hidden="true" className={cn(TEXT, 'pointer-events-none absolute inset-0 overflow-hidden')}><code className="font-mono">{highlight(value)}{'\n'}</code></pre>
      <textarea id={id} className={cn(TEXT, 'relative block w-full resize-none overflow-auto bg-transparent text-transparent caret-white outline-none selection:bg-[#4f46e5]/50')} aria-label="Code editor. Press Escape, then Tab, to leave." value={value} wrap="off" spellCheck={false} autoCapitalize="off" autoCorrect="off" rows={Math.max(10, value.split('\n').length + 1)}
        onChange={e => onChange(e.target.value)}
        onScroll={e => { back.current.scrollLeft = e.target.scrollLeft; back.current.scrollTop = e.target.scrollTop; }}
        onKeyDown={e => {
          if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); onRun(); }
          else if (e.key === 'Escape') { leave.current = true; return; }
          else if (e.key === 'Tab' && !e.shiftKey && !leave.current) { e.preventDefault(); document.execCommand('insertText', false, '  '); }
          leave.current = false;
        }} />
    </div>
  );
}

/** Code task with an editor, a console and automatic checks. Used by practice and by assessments. */
export default function Workbench({ id, spec, onResult, help = true, runner = 'js' }) {
  const code = useProgress(s => s.drafts[id]?.code) ?? spec.starter;
  const setDraft = useProgress(s => s.setDraft);
  const [busy, setBusy] = useState(false);
  const [res, setRes] = useState(null);
  const [hint, setHint] = useState(false);
  const [answer, setAnswer] = useState(false);
  const [tree, setTree] = useState();
  const live = useRef(null);
  const round = useRef(0);
  useEffect(() => () => { round.current++; live.current?.stop(); }, []);
  const run = async () => {
    if (busy) return;
    setBusy(true);
    let r;
    if (runner === 'react') {
      live.current?.stop();
      const turn = ++round.current;
      const mine = f => (...a) => { if (turn === round.current) f(...a); };
      r = await runReact(code, spec.tests, {
        onTree: mine(setTree),
        onLog: mine((text, bad) => setRes(o => o && (bad ? { ...o, error: text } : { ...o, logs: [...o.logs, text].slice(-200) }))),
      });
      if (turn !== round.current) { r.stop(); return; }
      live.current = r;
    } else r = await runCode(code, spec.tests, { kind: runner, env: spec.env });
    setRes(r); setBusy(false); onResult?.(r);
  };
  const passed = res?.results.filter(r => r.ok).length;
  return (
    <div>
      <p className="mb-5 max-w-3xl text-lg/relaxed"><Rich>{spec.task}</Rich>{spec.env === 'web' && <span className="mt-2 block text-[15px] text-mute">Here, a small pretend server and a pretend storage answer your code.</span>}</p>
      <div className="grid gap-5 min-[900px]:grid-cols-[1.2fr_1fr]">
        <div className="min-w-0">
          <Editor id={`code-${id}`} value={code} onChange={v => setDraft(id, v)} onRun={run} />
          <div className="mt-3 flex flex-wrap gap-2">
            <Button data-run onClick={run} disabled={busy}><Icon name="play" className="size-4" />{busy ? 'Running' : 'Run and check'}</Button>
            <Button variant="outline" onClick={() => { setDraft(id, spec.starter); setRes(null); setTree(undefined); live.current?.stop(); }}>Start over</Button>
            {help && <Button variant="outline" aria-expanded={hint} onClick={() => setHint(!hint)}><Icon name="bulb" className="size-4" />{hint ? 'Hide hint' : 'Hint'}</Button>}
            {help && res && !res.passed && <Button variant="outline" aria-expanded={answer} onClick={() => setAnswer(!answer)}>{answer ? 'Hide solution' : 'See a solution'}</Button>}
          </div>
          {help && spec.steps && <div className="mt-5"><h3 className="font-semibold">Step by step</h3><ol className="mt-2 list-decimal space-y-1.5 pl-6 text-[15px] marker:font-medium marker:text-brand">{spec.steps.map(t => <li key={t}>{t}</li>)}</ol></div>}
          {hint && <p className="mt-3 rounded-xl bg-brand-soft px-4 py-3"><Rich>{spec.hint}</Rich></p>}
          {answer && <div className="mt-4 space-y-2"><p>Read it, close it, then write your own version.</p><Code>{spec.solution}</Code></div>}
        </div>
        <div data-out aria-live="polite" className="min-w-0 self-start overflow-hidden rounded-xl border border-line bg-surface shadow-card">
          {runner === 'react' && <><p className="border-b border-line bg-raised px-4 py-2 text-[13px] font-medium text-mute">Your page</p><Preview tree={tree} send={(...a) => live.current?.send(...a)} /></>}
          <div className="bg-night px-4 pt-3 pb-4 text-[#e6e6f2]">
            <b className="text-[13px] font-medium text-[#a2a2b8]">Console</b>
            <div data-log className="mt-1 max-h-64 min-h-16 overflow-auto font-mono text-sm/relaxed break-words whitespace-pre-wrap">{res ? <>{res.logs.map((l, i) => <p key={i}>{l}</p>)}{res.error && <p className="text-[#ff8b9c]">{res.error}</p>}{!res.logs.length && !res.error && <p className="text-[#a2a2b8]">Nothing was printed</p>}</> : <p className="text-[#a2a2b8]">Run your code to see output here</p>}</div>
          </div>
          <p className="px-4 pt-3 pb-1 text-[15px] font-semibold">Checks{res && `: ${passed} of ${res.results.length} passed`}</p>
          <ul className="px-4 pb-3">{spec.tests.map(([label], i) => {
            const r = res?.results[i];
            return <li key={label} data-ok={r?.ok} className="flex items-start gap-3 border-t border-line py-2.5 text-[15px] first:border-0">
              <span className={cn('mt-px min-w-12 rounded-md bg-raised px-2 py-0.5 text-center text-[13px] font-medium text-mute', r && (r.ok ? 'bg-ok-soft text-ok' : 'bg-bad-soft text-bad'))}>{r ? (r.ok ? 'Pass' : 'Fail') : 'To do'}</span>
              <div className="min-w-0">{label}{r?.note && <small className="block text-[13px] break-words text-mute">{r.note}</small>}</div></li>;
          })}</ul>
        </div>
      </div>
    </div>
  );
}
