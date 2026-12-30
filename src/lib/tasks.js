// Turns the text in the editor into something that can run. Used by the worker (runner.js) and by npm test.
import { transform } from 'sucrase';

/** A pretend server and a pretend storage for the debugging lessons. */
const WEB = `
const __store = {};
const localStorage = { getItem: k => __store[k] ?? null, setItem: (k, v) => { __store[k] = String(v); }, removeItem: k => { delete __store[k]; }, clear: () => { for (const k in __store) delete __store[k]; } };
const fetch = async (url, o = {}) => {
  const answer = (status, body) => ({ status, ok: status < 300, json: async () => body, text: async () => JSON.stringify(body) });
  const method = o.method ?? 'GET', sent = o.body ? JSON.parse(o.body) : {};
  await new Promise(r => setTimeout(r, 20));
  if (method === 'GET' && (url === '/api/user' || url === '/api/users/7')) return answer(200, { id: 7, name: 'Asha' });
  if (method === 'GET' && url === '/api/empty') return answer(200, {});
  if (url === '/api/cart') return answer(500, { error: 'The server is broken' });
  if (method === 'POST' && url === '/api/users') return sent.name ? answer(201, { id: 8 }) : answer(400, { error: 'name is missing' });
  if (method === 'POST' && url === '/api/orders') return sent.item ? answer(201, { id: 81 }) : answer(400, { error: 'item is missing' });
  return answer(404, { error: 'Not found' });
};
`;
export const setupFor = env => (env === 'web' ? WEB : '');

/** Splits “// price.js” and “// file: price.js” sections into { name: text }. */
export function splitFiles(code) {
  const files = {}; let name;
  for (const line of code.split('\n')) {
    const m = line.match(/^\/\/ (?:file: )?([\w./-]*\.\w+)\s*$/);
    if (m) files[name = m[1]] = ''; else if (name) files[name] += `${line}\n`;
  }
  return files;
}

/** Several files in one editor. The last .js file is the one that is started. */
function bundle(code) {
  const js = Object.entries(splitFiles(code)).filter(([n]) => /\.[mc]?js$/.test(n));
  if (!js.length) throw new Error('Keep the lines with the file names, such as // app.js');
  const parts = js.map(([n, text]) => {
    try { return `${JSON.stringify(n)}: (exports, require) => {\n${transform(text, { transforms: ['imports'], production: true }).code}\n}`; }
    catch (e) { throw new Error(`${n}: ${e.message.replace(/^Error transforming [^:]*: /, '')}`); }
  });
  return `const __files = {\n${parts.join(',\n')}\n};
const __ready = {};
const __open = from => {
  const name = from.replace(/^\\.\\//, '');
  if (!__files[name]) throw new Error("Cannot find module '" + from + "'. Check the name and the ending.");
  if (!__ready[name]) { __ready[name] = {}; __files[name](__ready[name], __open); }
  return __ready[name];
};
__open(${JSON.stringify(js.at(-1)[0])});`;
}

export function prepare(kind, code) {
  if (kind === 'files') return bundle(code);
  if (kind === 'json') return `let pkg; try { pkg = JSON.parse(source); } catch (e) { throw new Error('npm cannot read this file. ' + e.message); }\nconsole.log('npm can read this file');`;
  if (kind === 'text') return `console.log('These files are only checked here, not started.');`;
  return code;
}
