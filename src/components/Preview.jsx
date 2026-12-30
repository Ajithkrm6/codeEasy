import { createElement, useEffect, useRef } from 'react';

// Only harmless tags are drawn. Anything else becomes a div.
const TAGS = new Set('div span p h1 h2 h3 h4 h5 h6 ul ol li dl dt dd button input textarea select option label form fieldset legend strong b em i small code pre section article header footer main nav aside table thead tbody tr th td hr br a progress'.split(' '));
const EMPTY = new Set(['input', 'br', 'hr']);

function Field({ node, props, send }) {
  const el = useRef(null);
  const box = ['checkbox', 'radio'].includes(node.p.type);
  // The worker decides what the field shows. Written only when it differs, so the cursor does not jump.
  useEffect(() => { if (box) el.current.checked = node.p.checked; else if (el.current.value !== node.p.value) el.current.value = node.p.value; });
  useEffect(() => { if (node.f) el.current.focus({ preventScroll: true }); }, [node.f]);
  const { value, checked, ...rest } = props;
  const change = e => send(node.i, 'onChange', box ? { checked: e.target.checked } : { value: e.target.value });
  return createElement(node.t, { ...rest, ref: el, ...(box ? { defaultChecked: checked } : { defaultValue: value }), onChange: change }, node.t === 'select' ? node.c.map((c, i) => <Node key={c?.i ?? i} node={c} send={send} />) : undefined);
}

function Node({ node, send }) {
  if (node == null) return null;
  if (typeof node === 'string') return node;
  const tag = TAGS.has(node.t) ? node.t : 'div';
  const props = { ...node.p };
  if (props.type === 'file' || props.type === 'submit') delete props.type;
  if (props.id) props.id = `preview-${props.id}`;
  if (props.htmlFor) props.htmlFor = `preview-${props.htmlFor}`;
  if (tag === 'button') props.type = 'button';
  if (tag === 'form') props.onSubmit = e => e.preventDefault();
  const has = n => node.h.includes(n);
  if (tag === 'button' || has('onClick')) props.onClick = e => { e.stopPropagation(); send(node.i, 'onClick'); };
  if (has('onKeyDown')) props.onKeyDown = e => send(node.i, 'onKeyDown', { key: e.key });
  if (has('onBlur')) props.onBlur = () => send(node.i, 'onBlur');
  if (has('onFocus')) props.onFocus = () => send(node.i, 'onFocus');
  if (has('onMouseEnter')) props.onMouseEnter = () => send(node.i, 'onMouseEnter');
  if (has('onMouseLeave')) props.onMouseLeave = () => send(node.i, 'onMouseLeave');
  if (['input', 'textarea', 'select'].includes(tag)) {
    // Enter in a field sends the form, as on a real page
    if (tag === 'input') { const old = props.onKeyDown; props.onKeyDown = e => { old?.(e); if (e.key === 'Enter') { const f = e.target.closest('form'); const b = f?.querySelector('button[data-send]:not(:disabled)'); if (b) b.click(); } }; }
    return <Field node={node} props={props} send={send} />;
  }
  if (tag === 'button' && node.p.type !== 'button' && node.p.type !== 'reset') props['data-send'] = '';
  return createElement(tag, props, ...(EMPTY.has(tag) ? [] : node.c.map((c, i) => <Node key={c?.i ?? i} node={c} send={send} />)));
}

/** Shows what the learner's React code draws, and passes clicks and typing back to it. */
export default function Preview({ tree, send }) {
  return (
    <div data-preview className="preview min-h-28 p-4">
      {tree?.some(Boolean) ? tree.map((n, i) => <Node key={n?.i ?? i} node={n} send={send} />) : <p className="text-mute">{tree === null ? 'Nothing to show, because of an error.' : tree ? 'Your component shows nothing yet.' : 'Run your code to see your page here. Then you can click and type in it.'}</p>}
    </div>
  );
}
