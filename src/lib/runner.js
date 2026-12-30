import runtime from 'virtual:react-runtime';
import { REACT_NAMES, compile, findMistake } from './jsx.js';
import { prepare, setupFor } from './tasks.js';

// Runs learner code in a throwaway Web Worker, so an endless loop or a crash can never hurt the page.
const LIMIT = 5000;
// Shared by both runners: a console that reports to the page, and a deep comparison.
const BASE = `
const __post = self.postMessage.bind(self);
let __mute = false;
const logs = [];
const __fmt = v => {
  if (typeof v === 'string') return v;
  if (v && v.$$typeof) return '<' + (v.type?.name || v.type || 'element') + ' />';
  if (typeof v === 'function') return 'ƒ ' + (v.name || 'anonymous');
  if (v instanceof Error) return v.name + ': ' + v.message;
  if (v instanceof Promise) return 'Promise';
  if (v && typeof v === 'object') { try { return JSON.stringify(v, (k, x) => x === undefined ? 'undefined' : typeof x === 'function' ? 'ƒ' : x); } catch { return String(v); } }
  return Object.is(v, -0) ? '-0' : String(v);
};
const __say = (...a) => {
  if (__mute) return;
  if (typeof a[0] === 'string' && /%[sdo]/.test(a[0])) { let i = 1; a = [a[0].replace(/%[sdo]/g, () => __fmt(a[i++] ?? '')).split('See https')[0].trim()]; }
  const line = a.map(__fmt).join(' ');
  logs.push(line);
  __post({ t: 'log', v: line });
};
self.console = Object.assign(Object.create(self.console), { log: __say, info: __say, warn: __say, error: __say, debug: __say, table: __say });
self.addEventListener('unhandledrejection', e => { e.preventDefault(); if (!__mute) __post({ t: 'error', v: __fmt(e.reason) }); });
const eq = (a, b) => {
  if (Object.is(a, b)) return true;
  if (!a || !b || typeof a !== 'object' || typeof b !== 'object' || Array.isArray(a) !== Array.isArray(b)) return false;
  const k = Object.keys(a);
  return k.length === Object.keys(b).length && k.every(x => eq(a[x], b[x]));
};
`;

const harness = (code, tests, body, env) => `${BASE}
${setupFor(env)}
const source = ${JSON.stringify(code)};
(async () => {
  try {
${body}
;
    await new Promise(r => setTimeout(r, 300));
    __mute = true;
${tests.map(([, expr], i) => `    try { __post({ t: 'test', i: ${i}, ok: (await (${expr})) === true }); } catch (e) { __post({ t: 'test', i: ${i}, ok: false, v: __fmt(e) }); }`).join('\n')}
  } catch (e) { __post({ t: 'error', v: __fmt(e) }); }
  __post({ t: 'end' });
})();`;

/** kind: js, files, json or text. env 'web' adds a pretend server and storage. */
export function runCode(code, tests = [], { kind = 'js', env } = {}) {
  return new Promise(resolve => {
    const out = { logs: [], error: null, results: tests.map(([label]) => ({ label, ok: false })) };
    let body, worker, timer;
    try { body = prepare(kind, code); } catch (e) { out.error = e.message.replace(/^Error transforming [^:]*: /, ''); return resolve({ ...out, passed: false }); }
    const url = URL.createObjectURL(new Blob([harness(code, tests, body, env)], { type: 'text/javascript' }));
    const finish = () => { clearTimeout(timer); worker?.terminate(); URL.revokeObjectURL(url); resolve({ ...out, passed: !out.error && out.results.every(r => r.ok) }); };
    try { worker = new Worker(url); } catch { out.error = 'This browser blocked the code runner.'; return finish(); }
    timer = setTimeout(() => { out.error = 'Stopped after 5 seconds. Look for a loop that never ends, or a promise that never settles.'; finish(); }, LIMIT);
    worker.onmessage = ({ data }) => {
      if (data.t === 'log' && out.logs.length < 200) out.logs.push(data.v);
      if (data.t === 'error') out.error ??= data.v;
      if (data.t === 'test') { out.results[data.i].ok = data.ok; out.results[data.i].note = data.v; }
      if (data.t === 'end') finish();
    };
    worker.onerror = e => { e.preventDefault(); out.error = (e.message || 'The code could not start. Check for a missing bracket or quote.').replace(/^Uncaught /, ''); finish(); };
  });
}

/* ---------- React ---------- */

// Everything the learner sees as already there. createRoot and document stand in for the real page.
const REACT_BASE = `
const { React, createScreen, wait, withQuery, useQuery, useMutation, useQueryClient } = CodeEasyReact;
const __q = el => (/@tanstack\\/react-query/.test(source) ? withQuery(el) : el);
const render = el => CodeEasyReact.render(__q(el));
const getUser = async id => ({ id, name: id === 1 ? 'Asha' : 'Ravi' });
const { ${REACT_NAMES.join(', ')} } = React;
const __screen = createScreen({ onChange: tree => __post({ t: 'tree', v: tree }), onError: e => { if (!__mute) __post({ t: 'error', v: __fmt(e) }); __post({ t: 'tree', v: null }); } });
const document = { title: '', getElementById: () => ({}) };
const createRoot = () => ({ render: el => { __screen.render(el).catch(() => {}); } });
self.addEventListener('message', ({ data }) => { __screen.fromPage(data.id, data.name, data.data); __post({ t: 'ack' }); });
`;

/**
 * Runs React code. The worker stays alive afterwards, so the learner can click in the preview.
 * onTree gets each new drawing, onLog later console lines. Call result.stop() when finished.
 */
export function runReact(code, tests = [], { onTree, onLog } = {}) {
  return new Promise(resolve => {
    const out = { logs: [], error: null, results: tests.map(([label]) => ({ label, ok: false })) };
    let body;
    try {
      const mistake = findMistake(code);
      if (mistake) throw new Error(mistake);
      body = compile(`${code}
;if (typeof App !== 'undefined' && !/createRoot\\(/.test(source)) await __screen.render(__q(<App />)).catch(() => {});
await wait(300);
__mute = true;
${tests.map(([, t], i) => `try { __post({ t: 'test', i: ${i}, ok: (await (${t})) === true }); } catch (e) { __post({ t: 'test', i: ${i}, ok: false, v: __fmt(e) }); }`).join('\n')}
__mute = false;`);
    } catch (e) {
      out.error = e.message.replace(/^Error transforming [^:]*: /, '');
      onTree?.(null);
      return resolve({ ...out, passed: false, stop() {}, send() {} });
    }
    const url = URL.createObjectURL(new Blob([`${runtime}\n${BASE}\nconst source = ${JSON.stringify(code)};\n${REACT_BASE}\n(async () => {\ntry {\n${body}\n} catch (e) { __post({ t: 'error', v: __fmt(e) }); }\n__mute = false;\n__post({ t: 'end' });\n})();`], { type: 'text/javascript' }));
    let worker, timer, ended = false;
    const stop = () => { clearTimeout(timer); worker?.terminate(); worker = null; URL.revokeObjectURL(url); };
    const watch = text => { clearTimeout(timer); timer = setTimeout(() => { stop(); if (ended) onLog?.(text, true); else { out.error = text; finish(); } }, LIMIT); };
    const send = (id, name, data) => { if (!worker) return; worker.postMessage({ id, name, data }); watch('Stopped, because the code did not answer for 5 seconds. Run it again.'); };
    const finish = () => { ended = true; clearTimeout(timer); resolve({ ...out, passed: !out.error && out.results.every(r => r.ok), stop, send }); };
    try { worker = new Worker(url); } catch { out.error = 'This browser blocked the code runner.'; return finish(); }
    watch('Stopped after 5 seconds. Look for a loop that never ends, or a promise that never settles.');
    worker.onmessage = ({ data }) => {
      if (data.t === 'tree') onTree?.(data.v);
      if (data.t === 'log') { if (ended) onLog?.(data.v); else if (out.logs.length < 200) out.logs.push(data.v); }
      if (data.t === 'error') { if (ended) onLog?.(data.v, true); else out.error ??= data.v; }
      if (data.t === 'test') { out.results[data.i].ok = data.ok; out.results[data.i].note = data.v; }
      if (data.t === 'ack') clearTimeout(timer);
      if (data.t === 'end') finish();
    };
    worker.onerror = e => { e.preventDefault(); out.error = (e.message || 'The code could not start.').replace(/^Uncaught /, ''); finish(); };
  });
}

/** Runs a task once and only reports the result. Used when an assessment is marked. */
export async function runTask(runner, code, tests, env) {
  if (runner !== 'react') return runCode(code, tests, { kind: runner, env });
  const r = await runReact(code, tests);
  r.stop();
  return r;
}
