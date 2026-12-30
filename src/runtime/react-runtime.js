// A tiny place for React to draw into, without a browser page. It runs inside the practice worker and in npm test.
import * as React from 'react';
import Reconciler from 'react-reconciler';
import { QueryClient, QueryClientProvider, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { DefaultEventPriority, DiscreteEventPriority, NoEventPriority } from 'react-reconciler/constants.js';

let priority = NoEventPriority;
let nextId = 1;
const noop = () => {};
const no = () => false;
const yes = () => true;

const place = (parent, child, before) => {
  const old = parent.children.indexOf(child);
  if (old >= 0) parent.children.splice(old, 1);
  const at = before ? parent.children.indexOf(before) : -1;
  if (at >= 0) parent.children.splice(at, 0, child); else parent.children.push(child);
  child.parent = parent;
};
const drop = (parent, child) => { const i = parent.children.indexOf(child); if (i >= 0) parent.children.splice(i, 1); child.parent = null; };

const textOf = n => (n.hidden ? '' : n.text != null ? n.text : n.children.map(textOf).join(''));

/** What a ref gives you: enough of a page element for lessons. */
class Element {
  constructor(tag, props, root) { this.id_ = nextId++; this.tag = tag; this.props = props; this.children = []; this.parent = null; this.root = root; this.style = {}; this.own = props.defaultValue ?? ''; this.ownChecked = Boolean(props.defaultChecked); }
  get tagName() { return this.tag.toUpperCase(); }
  get id() { return this.props.id ?? ''; }
  get name() { return this.props.name ?? ''; }
  get type() { return this.props.type ?? (this.tag === 'button' ? 'submit' : 'text'); }
  get textContent() { return textOf(this); }
  get value() { return this.live ?? (this.props.value !== undefined ? String(this.props.value ?? '') : String(this.own)); }
  set value(v) { this.own = v; this.root.changed(); }
  get checked() { return this.liveChecked ?? (this.props.checked !== undefined ? Boolean(this.props.checked) : this.ownChecked); }
  focus() { this.root.focused = this; this.root.changed(); }
  blur() { this.root.focused = null; this.root.changed(); }
  select() {}
  scrollIntoView() {}
  reset() {}
}

const host = {
  rendererPackageName: 'codeeasy', rendererVersion: React.version, extraDevToolsConfig: null,
  isPrimaryRenderer: true, warnsIfNotActing: false, supportsMutation: true, supportsPersistence: false, supportsHydration: false, supportsMicrotasks: true,
  getPublicInstance: i => i, getRootHostContext: () => ({}), getChildHostContext: c => c, prepareForCommit: () => null,
  resetAfterCommit: root => root.changed(),
  createInstance: (type, props, root) => new Element(type, props, root),
  createTextInstance: text => ({ text, parent: null }),
  appendInitialChild: (p, c) => place(p, c), appendChild: (p, c) => place(p, c), appendChildToContainer: (p, c) => place(p, c),
  insertBefore: place, insertInContainerBefore: place, removeChild: drop, removeChildFromContainer: drop,
  finalizeInitialChildren: (i, type, props) => Boolean(props.autoFocus), commitMount: i => i.focus(),
  commitUpdate: (i, type, old, props) => { i.props = props; }, commitTextUpdate: (i, old, text) => { i.text = text; },
  shouldSetTextContent: no, resetTextContent: noop, clearContainer: root => { root.children = []; },
  hideInstance: i => { i.hidden = true; }, unhideInstance: i => { i.hidden = false; }, hideTextInstance: i => { i.hidden = true; }, unhideTextInstance: i => { i.hidden = false; },
  scheduleTimeout: setTimeout, cancelTimeout: clearTimeout, noTimeout: -1, scheduleMicrotask: queueMicrotask,
  getInstanceFromNode: () => null, beforeActiveInstanceBlur: noop, afterActiveInstanceBlur: noop, preparePortalMount: noop, prepareScopeUpdate: noop, getInstanceFromScope: () => null, detachDeletedInstance: noop,
  setCurrentUpdatePriority: p => { priority = p; }, getCurrentUpdatePriority: () => priority, resolveUpdatePriority: () => priority || DefaultEventPriority,
  trackSchedulerEvent: noop, resolveEventType: () => null, resolveEventTimeStamp: () => -1.1, shouldAttemptEagerTransition: no, requestPostPaintCallback: noop,
  maySuspendCommit: no, maySuspendCommitOnUpdate: no, maySuspendCommitInSyncRender: no, preloadInstance: yes, startSuspendingCommit: () => null, suspendInstance: noop, suspendOnActiveViewTransition: noop, waitForCommitToBeReady: () => null, getSuspendedCommitReason: () => null,
  NotPendingTransition: null, HostTransitionContext: React.createContext(null), resetFormInstance: noop, bindToConsole: (m, args) => console[m].bind(console, ...args),
};
const renderer = Reconciler(host);
const settle = () => new Promise(r => setTimeout(r, 12));
export const wait = ms => new Promise(r => setTimeout(r, ms));

const KEEP = ['type', 'placeholder', 'disabled', 'title', 'role', 'min', 'max', 'step', 'rows', 'alt', 'name', 'htmlFor', 'id', 'readOnly'];
const pack = n => {
  if (n.hidden) return null;
  if (n.text != null) return n.text;
  const p = {};
  for (const k in n.props) if (KEEP.includes(k) || k.startsWith('aria-')) p[k] = typeof n.props[k] === 'boolean' ? n.props[k] : String(n.props[k]);
  const style = { ...n.props.style, ...n.style };
  if (Object.keys(style).length) p.style = JSON.parse(JSON.stringify(style));
  if (['input', 'textarea', 'select'].includes(n.tag)) { if (['checkbox', 'radio'].includes(n.type)) p.checked = n.checked; else p.value = n.value; }
  if (n.tag === 'option' && n.props.value !== undefined) p.value = String(n.props.value);
  return { i: n.id_, t: n.tag, p, h: Object.keys(n.props).filter(k => typeof n.props[k] === 'function' && k.startsWith('on')), f: n.root.focused === n, c: n.children.map(pack) };
};

/** One independent screen. `onChange` gets the whole drawing after each update. */
export function createScreen({ onChange, onError } = {}) {
  let error = null;
  const root = { children: [], focused: null, changed: () => onChange?.(root.children.map(pack)) };
  const caught = e => { error = e; onError?.(e); };
  const container = renderer.createContainer(root, 1, null, false, null, 'p', caught, noop, noop, noop, null);
  const walk = (n = root, out = []) => { for (const c of n.children) if (c.text == null && !c.hidden) { out.push(c); walk(c, out); } return out; };
  const fail = () => { if (error) { const e = error; error = null; throw e; } };

  const find = q => {
    if (typeof q !== 'string') return q;
    const all = walk();
    const same = n => n.textContent.trim() === q;
    return all.find(n => n.tag === 'button' && same(n)) ?? all.find(n => n.props['aria-label'] === q || n.props.placeholder === q || (q[0] === '#' && n.props.id === q.slice(1)))
      ?? all.findLast(same) ?? all.find(n => n.tag === q);
  };
  const need = q => { const n = find(q); if (!n) throw new Error(`Could not find “${q}” on the screen`); return n; };
  const fire = (node, name, extra = {}) => {
    const before = priority;
    const event = { type: name.slice(2).toLowerCase(), target: node, defaultPrevented: false, stopped: false, persist: noop, preventDefault() { this.defaultPrevented = true; }, stopPropagation() { this.stopped = true; }, ...extra };
    priority = DiscreteEventPriority;
    try {
      for (let n = node; n && n !== root && !event.stopped; n = n.parent) {
        event.currentTarget = n;
        if (!(n.props.disabled && name === 'onClick')) n.props[name]?.(event);
        if (['onFocus', 'onBlur', 'onMouseEnter', 'onMouseLeave'].includes(name)) break;
      }
    } finally { priority = before; }
    return event;
  };
  const dispatch = (node, name, data = {}) => {
    if (name === 'onChange') {
      const box = ['checkbox', 'radio'].includes(node.type);
      if (box) { node.liveChecked = data.checked; node.ownChecked = data.checked; } else { node.live = data.value; node.own = data.value; }
      fire(node, 'onInput'); fire(node, 'onChange');
      node.live = undefined; node.liveChecked = undefined;
    } else if (name === 'onClick') {
      if (node.props.disabled) return;
      const e = fire(node, name);
      let b = node; while (b !== root && b && b.tag !== 'button') b = b.parent;
      if (!e.defaultPrevented && b?.tag === 'button' && b.type === 'submit') { let f = b.parent; while (f && f !== root && f.tag !== 'form') f = f.parent; if (f?.tag === 'form') fire(f, 'onSubmit'); }
    } else fire(node, name, data);
  };

  const screen = {
    get text() { return textOf(root).replace(/\s+/g, ' ').trim(); },
    /** Text of every element that has no elements inside it. */
    get leaves() { return walk().filter(n => n.children.every(c => c.text != null)).map(n => n.textContent.trim()).filter(Boolean); },
    has: t => textOf(root).includes(t),
    find, all: tag => walk().filter(n => n.tag === tag),
    async render(el) { renderer.updateContainer(el, container, null, null); await settle(); fail(); return screen; },
    async click(q) { dispatch(need(q), 'onClick'); await settle(); fail(); return screen; },
    async type(q, value) { dispatch(need(q), 'onChange', { value }); await settle(); fail(); return screen; },
    async check(q, checked = true) { dispatch(need(q), 'onChange', { checked }); await settle(); fail(); return screen; },
    async key(q, key) { dispatch(need(q), 'onKeyDown', { key }); await settle(); fail(); return screen; },
    async submit(q = 'form') { dispatch(need(q), 'onSubmit'); await settle(); fail(); return screen; },
    async unmount() { renderer.updateContainer(null, container, null, null); await settle(); },
    get focused() { return root.focused; },
    fromPage(id, name, data) { const n = walk().find(x => x.id_ === id); if (n) { try { dispatch(n, name, data); } catch (e) { caught(e); } } root.changed(); },
  };
  return screen;
}
export const render = el => createScreen().render(el);
/** Lessons about TanStack Query need its provider around the app. */
export const withQuery = el => React.createElement(QueryClientProvider, { client: new QueryClient() }, el);
export { React, useMutation, useQuery, useQueryClient };
