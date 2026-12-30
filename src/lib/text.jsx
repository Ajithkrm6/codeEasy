import { Fragment } from 'react';

/** `code` and **bold** inside lesson prose. */
export const Rich = ({ children }) => String(children).split(/(`[^`]+`|\*\*[^*]+\*\*)/).map((p, i) =>
  p[0] === '`' && p.length > 1 ? <code key={i} className="rounded-md bg-current/8 px-1.5 py-0.5 font-mono text-[.86em] break-words">{p.slice(1, -1)}</code> : p.startsWith('**') ? <strong key={i}>{p.slice(2, -2)}</strong> : <Fragment key={i}>{p}</Fragment>);

const TOKENS = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?|`(?:\\.|[^`\\])*`?)|\b(async|await|break|case|catch|class|const|continue|default|do|else|extends|finally|for|export|from|function|import|get|if|in|instanceof|let|new|of|return|set|static|super|switch|this|throw|try|typeof|var|while|yield)\b|(<\/?[A-Za-z][\w.]*|<\/?>)|\b(true|false|null|undefined|NaN|\d[\d_]*(?:\.\d+)?)\b/g;
const NAMES = [null, 'c', 's', 'k', 'g', 'n'];
export function highlight(src) {
  const out = []; let at = 0;
  for (const m of src.matchAll(TOKENS)) {
    if (m.index > at) out.push(src.slice(at, m.index));
    const g = m.slice(1).findIndex(Boolean) + 1;
    out.push(<span key={m.index} className={`t-${NAMES[g]}`}>{m[0]}</span>);
    at = m.index + m[0].length;
  }
  out.push(src.slice(at));
  return out;
}
export const Code = ({ children }) => <pre className="overflow-x-auto rounded-xl bg-night p-4 font-mono text-[13.5px]/[1.65] text-[#e6e6f2] ring-1 ring-white/10" tabIndex={0}><code>{highlight(children)}</code></pre>;

const hash = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
/** Same order on every render, but the right answer is not always first. */
export const shuffled = (list, seed) => [...list].sort((a, b) => hash(a + seed) - hash(b + seed));
