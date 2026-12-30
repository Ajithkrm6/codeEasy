import { Parser } from 'acorn';
import jsx from 'acorn-jsx';
import { transform } from 'sucrase';

const parser = Parser.extend(jsx());

/** Finds typing mistakes, such as a wrong closing tag. Returns a readable message, or null. */
export function findMistake(code) {
  try { parser.parse(code, { ecmaVersion: 'latest', sourceType: 'module' }); return null; }
  catch (e) { return e.loc ? `Line ${e.loc.line}: ${e.message.replace(/ \(\d+:\d+\)$/, '')}` : e.message; }
}

/** Everything lessons may use without an import. */
export const REACT_NAMES = ['useState', 'useEffect', 'useRef', 'useMemo', 'useCallback', 'useContext', 'useReducer', 'useTransition', 'useDeferredValue', 'useOptimistic', 'useActionState', 'useId', 'use', 'createContext', 'memo', 'lazy', 'startTransition', 'Suspense', 'Fragment', 'Component', 'StrictMode'];

/** Turns lesson code into plain JavaScript. Imports from React become blank, because the names are already there. */
export function compile(code) {
  const plain = code
    .replace(/^[ \t]*import\s[^;]*?from\s*["'](react|react-dom\/client|@tanstack\/react-query|\.\/api)["'];?/gm, m => m.replace(/[^\n]/g, ''))
    .replace(/^([ \t]*)export\s+(default\s+)?(?=function|class|const|let)/gm, '$1');
  return transform(plain, { transforms: ['jsx'], jsxRuntime: 'classic', production: true }).code;
}
