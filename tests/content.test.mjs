// Runs every animation, line-by-line example, practice task and exam for real, and compares it with what the course says.
import { lessons, runnerOf, tracks } from '../src/content/index.js';
import { compile, findMistake, REACT_NAMES } from '../src/lib/jsx.js';
import { prepare, setupFor } from '../src/lib/tasks.js';
import { createScreen, React, render, useMutation, useQuery, useQueryClient, wait, withQuery } from '../src/runtime/react-runtime.js';
import { z } from 'zod';

globalThis.self = globalThis;
process.on('unhandledRejection', () => {}); // unfinished starter code may leave rejected promises behind
let bad = 0, runs = 0;
const fail = (...a) => { bad++; console.log('FAIL', ...a); };
const AF = Object.getPrototypeOf(async () => {}).constructor;
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const list = v => (v == null ? [] : Array.isArray(v) ? v : [v]);
const eq = (a, b) => { if (Object.is(a, b)) return true; if (!a || !b || typeof a !== 'object' || typeof b !== 'object') return false; const k = Object.keys(a); return k.length === Object.keys(b).length && k.every(x => eq(a[x], b[x])); };

const variants = inputs => {
  const ks = Object.entries(inputs); const base = Object.fromEntries(ks.map(([k, d]) => [k, d[1]])); const v = [base];
  for (const [k, d] of ks) for (const x of Array.isArray(d[2]) ? d[2] : typeof d[1] === 'number' ? [d[2], d[3], Math.round((d[2] + d[3]) / 2)] : ['Zoya', '42', 'a "b" \\c']) v.push({ ...base, [k]: x });
  return v;
};
// Objects are shown the way the browser console shows them.
const show = v => (typeof v === 'string' ? `'${v}'` : v && typeof v === 'object' && !Array.isArray(v) ? `{${Object.entries(v).map(([k, x]) => `${k}: ${show(x)}`).join(', ')}}` : String(v));
const js = async (code, ms, { kind = 'js', env, plain = String } = {}) => {
  const out = [];
  await new AF('console', 'z', 'source', setupFor(env) + prepare(kind, code.replace(/^import .*zod.*$/m, '')))({ log: (...a) => out.push(a.map(x => (typeof x === 'string' ? x : plain(x))).join(' ')), error() {} }, z, code);
  await wait(ms); return out;
};

/** Runs React code on the small test screen and performs the person's actions. */
async function react(code, act = []) {
  const logs = [], screen = createScreen();
  const say = (...a) => logs.push(a.map(String).join(' '));
  const doc = { title: '', getElementById: () => ({}) };
  const names = ['console', 'document', 'createRoot', 'mount', ...REACT_NAMES, 'React'];
  let done = Promise.resolve();
  const mount = el => (done = screen.render(el));
  await new AF(...names, compile(code) + (/createRoot\(/.test(code) ? '' : '\n;await mount(React.createElement(App));'))({ log: say, error: say, warn: say }, doc, () => ({ render: mount }), mount, ...REACT_NAMES.map(n => React[n]), React);
  await done; await wait(15);
  for (const [what, a, b] of act) {
    if (what === 'wait') await wait(a);
    else await screen[what](typeof a === 'number' ? screen.all('button')[a] : a, b);
  }
  return { logs, screen };
}
const query = { useQuery, useMutation, useQueryClient, getUser: async id => ({ id, name: id === 1 ? 'Asha' : 'Ravi' }) };
/** The solution must pass every check, and the starter must not. */
async function check(id, spec, runner, env) {
  const isReact = runner === 'react';
  if (isReact) for (const k of ['starter', 'solution']) { const m = findMistake(spec[k]); if (m) fail(id, k, m); }
  const run = async code => {
    const logs = [], say = (...a) => logs.push(a.map(String).join(' ')), cons = { log: say, error: say, warn: say, info: say, table: say };
    const last = `return [${spec.tests.map(([, t]) => `async () => (${t})`).join(',')}];`;
    const body = isReact ? compile(`${code}\n;${/function App/.test(code) ? 'await render(<App />).catch(() => {});' : ''}${last}`) : `${setupFor(env)}${prepare(runner, code)}\n;await wait(60);${last}`;
    const names = ['console', 'logs', 'source', 'eq', 'render', 'wait', 'React', ...REACT_NAMES, ...Object.keys(query)];
    const draw = el => render(/react-query/.test(code) ? withQuery(el) : el);
    const old = console.error, warn = console.warn; console.error = say; console.warn = say;
    try {
      const tests = await new AF(...names, body)(cons, logs, code, eq, draw, wait, React, ...REACT_NAMES.map(n => React[n]), ...Object.values(query));
      const res = []; for (const t of tests) { try { res.push((await t()) === true); } catch { res.push(false); } } return res;
    } finally { console.error = old; console.warn = warn; }
  };
  const start = await run(spec.starter).catch(() => [false]);
  if (start.every(x => x === true)) fail(id, 'the starter already passes');
  const good = await run(spec.solution).catch(e => [e.message]);
  if (!good.every(x => x === true)) fail(id, 'solution', good);
}
const quiet = console.error; console.error = (...a) => fail('React warning', String(a[0]).slice(0, 120), a[1]);

for (const l of lessons) {
  const isReact = l.module.track.runner === 'react';
  for (const k of ['line', 'def', 'simple', 'need', 'example', 'words', 'remember', 'like', 'flow', 'deep', 'daily', 'why', 'traps', 'practice']) if (!l[k]) fail(l.id, 'missing', k);
  const example = l.example.map(x => x[0]).join('\n');
  const sim = l.sim ?? [], opt = { env: l.env, plain: l.module.track.id === 'debugging' ? show : String };
  const files = l.runner === 'files' ? { kind: 'files' } : {};
  if (l.runner === 'json') { try { JSON.parse(example[0] === '{' ? example : `{${example}}`); } catch (e) { fail(l.id, 'example', e.message); } }
  else if (sim.includes('example')) { if (!l.out && l.id !== 'dbg-build') fail(l.id, 'no example output'); }
  else if (l.out) {
    try { const out = isReact ? await react(example).then(async r => { await wait(/lazy\(/.test(example) ? 500 : 30); const x = r.screen.leaves; await r.screen.unmount(); return x; }) : await js(example, 150, { ...opt, ...files }); if (!same(out, l.out)) fail(l.id, 'example shows', out, 'not', l.out); } catch (e) { fail(l.id, 'example', e.message); }
  } else if (!l.flow.dom) fail(l.id, 'no example output');
  if (l.tables) for (const t of l.tables) for (const x of t.rows) if (x.length !== t.head.length || x.length !== t.widths.length) fail(l.id, t.title, x);
  if (isReact) { try { compile(l.daily.code); } catch (e) { fail(l.id, 'daily', e.message); } }

  for (const i of variants(l.flow.inputs)) {
    runs++;
    const steps = l.flow.steps(i), code = l.flow.code(i), n = code.split('\n').length;
    for (const s of steps) {
      if (!(s.l >= 1 && s.l <= n)) fail(l.id, 'line', s.l);
      const ms = s.m ? (Array.isArray(s.m[0]) ? s.m : [s.m]) : [];
      for (const [a, b] of ms) for (const x of [a, b]) if (!['code', 'console'].includes(x) && !l.flow.nodes[x]) fail(l.id, 'node', x);
      for (const x of Object.keys(s.s || {})) if (!l.flow.nodes[x]) fail(l.id, 'set', x);
      if (s.ask && new Set(s.ask.slice(1)).size !== s.ask.length - 1) fail(l.id, 'duplicate options', s.ask, i);
    }
    if (l.flow.dom || sim.includes('flow')) continue;
    const shown = steps.filter(s => s.o != null).map(s => s.o);
    try {
      if (isReact) {
        const { logs, screen } = await react(code, l.flow.act(i));
        if (!same(logs, shown)) fail(l.id, i, '\n real ', logs, '\n shown', shown);
        const want = list(steps.reduce((v, s) => (s.s && (l.flow.screen ?? 'screen') in s.s ? s.s[l.flow.screen ?? 'screen'] : v), null));
        if (!same(screen.leaves, want)) fail(l.id, i, '\n real screen ', screen.leaves, '\n shown', want);
        await screen.unmount();
      } else {
        let out, error = null;
        try { out = await js(code, /setTimeout/.test(code) ? 380 : l.env ? 120 : 0, { ...opt, ...files }); } catch (e) { if (!l.flow.throws) throw e; error = e.message; out = []; }
        if (l.flow.throws && error !== l.flow.throws) fail(l.id, 'throws', error);
        if (l.flow.fix) out.push(...await js(code.replace(...l.flow.fix), 0, opt));
        if (!same(out, shown)) fail(l.id, i, '\n real ', out, '\n shown', shown);
      }
    } catch (e) { fail(l.id, i, e.message); }
  }
  await check(l.id, l.practice, runnerOf(l.module.track, l.practice, l), l.env);
}
for (const t of tracks) for (const m of t.modules) {
  await check(`exam ${m.id}`, m.exam.task, runnerOf(t, m.exam.task), m.exam.task.env);
  for (const x of m.exam.questions) if (!m.lessons.some(l => l.id === x[0])) fail('exam', x[0]);
}
console.error = quiet;
console.log(`${lessons.length} lessons, ${runs} runs, ${bad} failures, ${lessons.reduce((a, l) => a + l.min, 0)} minutes`);
process.exit(bad ? 1 : 0);
