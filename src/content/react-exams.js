export default {
  basic: {
    min: 20,
    questions: [
      ['react-intro', 'What do you do in React when the data changes and the screen must follow?', null, ['Describe the screen for the new data, and React updates the page', 'Find each element and change its text by hand', 'Reload the whole page'], 'You only describe the result. React works out what has to change.'],
      ['react-jsx', 'What appears on the screen?', `const n = 4;\nreturn <p>{n * 2} cups</p>;`, ['8 cups', '{n * 2} cups', 'n * 2 cups'], 'The braces are replaced by the result of the JavaScript inside.'],
      ['react-components', 'Why does nothing useful appear?', `function card() { return <p>Hi</p>; }\nfunction App() { return <card />; }`, ['The name must begin with a capital letter', 'A component must be a class', 'App may not contain other components'], 'With a small letter, React thinks that it is a normal tag called card.'],
      ['react-props', 'What appears on the screen?', `function Sum({ a, b = 5 }) { return <p>{a + b}</p>; }\n\n<Sum a={2} />`, ['7', '25', 'undefined'], 'b is not handed over, so its default value 5 is used.'],
      ['react-state', 'The count is 0. What is it after one click?', `function add() {\n  setCount(count + 1);\n  setCount(count + 1);\n}`, ['1', '2', '0'], 'count is 0 during the whole function, so both lines set it to 1. With setCount(c => c + 1) it would be 2.'],
      ['react-events', 'Which one runs save only when the button is clicked?', null, ['<button onClick={save}>', '<button onClick={save()}>', '<button onclick="save">'], 'You hand over the function. With brackets, it would run while the screen is being drawn.'],
      ['react-conditions', 'items is an empty list. What appears?', `{items.length && <p>You have items</p>}`, ['0', 'Nothing', 'You have items'], 'The length is 0, and React shows numbers, also 0. Write items.length > 0 && …'],
      ['react-lists', 'You sort and delete rows. Which key is best?', null, ['key={item.id}', 'key={index}', 'key={Math.random()}'], 'The id always belongs to the same item. The position changes, and a random number is new each time.'],
    ],
    task: {
      title: 'A small shopping list',
      task: "Build a list. The input has the placeholder `Item`, and the button is called `Add`. `Add` puts the text at the end of the list as an `li` and empties the field. Empty text is not added. Above the list, show `3 items` with the real number, or `Nothing yet` when the list is empty.",
      starter: `import { useState } from "react";

export default function App() {
  return (
    <div>
      <input placeholder="Item" />
      <button>Add</button>
      <p>Nothing yet</p>
      <ul></ul>
    </div>
  );
}`,
      solution: `import { useState } from "react";

export default function App() {
  const [text, setText] = useState("");
  const [items, setItems] = useState([]);

  function add() {
    if (text.trim() === "") return;
    setItems([...items, { id: Date.now() + items.length, text }]);
    setText("");
  }

  return (
    <div>
      <input placeholder="Item" value={text}
        onChange={e => setText(e.target.value)} />
      <button onClick={add}>Add</button>
      <p>{items.length > 0 ? items.length + " items" : "Nothing yet"}</p>
      <ul>
        {items.map(i => <li key={i.id}>{i.text}</li>)}
      </ul>
    </div>
  );
}`,
      tests: [['Items are added in order, and the field is emptied', '(async () => { const s = await render(<App />); for (const w of ["Milk", "Eggs"]) { await s.type("Item", w); await s.click("Add") } return eq(s.all("li").map(n => n.textContent), ["Milk", "Eggs"]) && s.find("Item").value === "" })()'], ['The number is right', '(async () => { const s = await render(<App />); const none = s.has("Nothing yet"); for (const w of ["a", "b", "c"]) { await s.type("Item", w); await s.click("Add") } return none && s.has("3 items") && !s.has("Nothing yet") })()'], ['Empty text is not added', '(async () => { const s = await render(<App />); await s.type("Item", "x"); await s.click("Add"); await s.click("Add"); return s.all("li").length === 1 })()']],
    },
  },
  intermediate: {
    min: 25,
    questions: [
      ['react-forms', 'Why can’t the person type anything?', `const [name, setName] = useState("");\nreturn <input value={name} />;`, ['onChange is missing', 'The state must begin with null', 'An input needs a form around it'], 'React always shows the state. Without onChange, the state never changes.'],
      ['react-sharing', 'Two components next to each other need the same number. Where should it be kept?', null, ['In their closest shared parent', 'In both, and keep them equal', 'In the one that was written first'], 'One place, handed down as props. Then both always show the same.'],
      ['react-updating', 'Why does the screen not change?', `function add() {\n  list.push("new");\n  setList(list);\n}`, ['It is still the same list for React', 'push does not work in React', 'setList needs two values'], 'The address is the same, so React sees no change. Write setList([...list, "new"]).'],
      ['react-effects', 'When does this effect run?', `useEffect(() => { save(name); }, [name]);`, ['After the first drawing, and when name changes', 'After every drawing', 'Only once'], 'The list contains name, so only changes of name start it again.'],
      ['react-cleanup', 'room changes from A to B. In which order do things happen?', `useEffect(() => {\n  join(room);\n  return () => leave(room);\n}, [room]);`, ['leave A, then join B', 'join B, then leave A', 'leave B, then join B'], 'React cleans up the old effect first. The function still remembers the old room.'],
      ['react-refs', 'You change a ref in a click function. What happens on the screen?', null, ['Nothing', 'The component is drawn again', 'The ref is reset'], 'A ref remembers quietly. Only state makes React draw again.'],
      ['react-fetching', 'What is wrong with this?', `useEffect(() => {\n  fetch("/api").then(r => r.json()).then(setData);\n});`, ['The list is missing, so it asks again and again', 'fetch cannot be used in an effect', 'setData must be called first'], 'Each answer changes the state, the component draws again, and the effect runs again.'],
      ['react-custom-hooks', 'Two components both call useCounter(). What do they share?', null, ['The logic, but not the number', 'The logic and the number', 'Nothing at all'], 'Each call has its own state. The hook only shares how it works.'],
    ],
    task: {
      title: 'A search that loads',
      task: "Write `App`. When it appears, load the names with `getNames()`. Until then, show `Loading`. Then show an input with the placeholder `Search` and all names as `li`. The list shows only the names that contain the typed text. Small and capital letters count as the same. If no name fits, show `No match`.",
      starter: `import { useState, useEffect } from "react";

const getNames = () => new Promise(done =>
  setTimeout(() => done(["Asha", "Ravi", "Zoya", "Ayaan"]), 80));

export default function App() {
  return <p>Loading</p>;
}`,
      solution: `import { useState, useEffect } from "react";

const getNames = () => new Promise(done =>
  setTimeout(() => done(["Asha", "Ravi", "Zoya", "Ayaan"]), 80));

export default function App() {
  const [names, setNames] = useState(null);
  const [text, setText] = useState("");

  useEffect(() => {
    let active = true;
    getNames().then(n => { if (active) setNames(n); });
    return () => { active = false; };
  }, []);

  if (!names) return <p>Loading</p>;

  const found = names.filter(n =>
    n.toLowerCase().includes(text.toLowerCase())
  );
  return (
    <div>
      <input placeholder="Search" value={text}
        onChange={e => setText(e.target.value)} />
      {found.length === 0
        ? <p>No match</p>
        : <ul>{found.map(n => <li key={n}>{n}</li>)}</ul>}
    </div>
  );
}`,
      tests: [['It shows Loading, then all names', '(async () => { const s = await render(<App />); const first = s.text; await wait(150); return first === "Loading" && s.all("li").length === 4 })()'], ['Typing filters the list', '(async () => { const s = await render(<App />); await wait(150); await s.type("Search", "AY"); return eq(s.all("li").map(n => n.textContent), ["Ayaan"]) })()'], ['No match is shown', '(async () => { const s = await render(<App />); await wait(150); await s.type("Search", "xx"); return s.has("No match") && s.all("li").length === 0 })()']],
    },
  },
  advanced: {
    min: 25,
    questions: [
      ['react-rendering', 'A parent runs again. Its child gets the same props. What does React do by default?', null, ['It runs the child too, but changes nothing on the page', 'It skips the child', 'It creates the child again on the page'], 'Running is the default. The page is touched only where the result is different.'],
      ['react-memo', 'Row is wrapped in memo. Why does it still run each time?', `<Row onClick={() => open(id)} />`, ['The function is new in every run', 'memo works only once', 'Row has too few props'], 'A new function has a new address, so the props are never the same. useCallback keeps the old one.'],
      ['react-context', 'What is context mainly for?', null, ['Values that many components far below need', 'Making components faster', 'Saving data in the browser'], 'It saves you from handing a value down through every level.'],
      ['react-reducer', 'What is wrong with this reducer?', `function reducer(state, action) {\n  if (action.type === "add") {\n    state.count++;\n    return state;\n  }\n  return state;\n}`, ['It changes the old state', 'It must use switch', 'The action needs a number'], 'The address stays the same, so React sees no change. Return { ...state, count: state.count + 1 }.'],
      ['react-errors', 'Which error does an error boundary not catch?', null, ['An error in a click function', 'An error while a child is drawing', 'An error in an effect of a child'], 'A click function runs later. Use try and catch there.'],
      ['react-suspense', 'What is the fallback of Suspense?', null, ['What is shown until the part is ready', 'What is shown when an error happens', 'A second copy of the component'], 'It fills the gap during the wait. For errors, you need an error boundary.'],
      ['react-transitions', 'Which update should be a transition?', null, ['Drawing a long list of results', 'Showing the letters in a text field', 'Closing a pop-up after a click'], 'The list may follow a moment later. Direct reactions to the person are urgent.'],
      ['react-optimistic', 'Where should you not use an optimistic update?', null, ['Showing that a payment worked', 'Liking a photo', 'Ticking a task'], 'If a payment fails after you said that it worked, people lose trust. Wait for the answer.'],
    ],
    task: {
      title: 'A theme and a cart, together',
      task: "Write the `reducer` for a cart: a list of `{ name, qty }`. `{ type: \"add\", name }` adds an item with `qty` 1, or raises `qty` if it is already there. `{ type: \"remove\", name }` deletes it. Then make `CartProvider` share `{ cart, dispatch }` through `CartContext`, so that `Products` and `Summary` work without props.",
      starter: `import { createContext, useContext, useReducer } from "react";

export const CartContext = createContext(null);

export function reducer(cart, action) {
  return cart;
}

export function CartProvider({ children }) {
  return children;
}

function Products() {
  const { dispatch } = useContext(CartContext);
  return (
    <div>
      <button onClick={() => dispatch({ type: "add", name: "Pen" })}>Add pen</button>
      <button onClick={() => dispatch({ type: "remove", name: "Pen" })}>Remove pen</button>
    </div>
  );
}
function Summary() {
  const { cart } = useContext(CartContext);
  return <p>{cart.map(i => i.name + " x" + i.qty).join(", ") || "Empty"}</p>;
}

export default function App() {
  return (
    <CartProvider>
      <Products />
      <Summary />
    </CartProvider>
  );
}`,
      solution: `import { createContext, useContext, useReducer } from "react";

export const CartContext = createContext(null);

export function reducer(cart, action) {
  switch (action.type) {
    case "add":
      return cart.some(i => i.name === action.name)
        ? cart.map(i =>
            i.name === action.name ? { ...i, qty: i.qty + 1 } : i)
        : [...cart, { name: action.name, qty: 1 }];
    case "remove":
      return cart.filter(i => i.name !== action.name);
    default:
      return cart;
  }
}

export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(reducer, []);
  return (
    <CartContext value={{ cart, dispatch }}>
      {children}
    </CartContext>
  );
}

function Products() {
  const { dispatch } = useContext(CartContext);
  return (
    <div>
      <button onClick={() => dispatch({ type: "add", name: "Pen" })}>Add pen</button>
      <button onClick={() => dispatch({ type: "remove", name: "Pen" })}>Remove pen</button>
    </div>
  );
}
function Summary() {
  const { cart } = useContext(CartContext);
  return <p>{cart.map(i => i.name + " x" + i.qty).join(", ") || "Empty"}</p>;
}

export default function App() {
  return (
    <CartProvider>
      <Products />
      <Summary />
    </CartProvider>
  );
}`,
      tests: [['Adding twice raises the quantity', 'eq(reducer(reducer([], { type: "add", name: "Pen" }), { type: "add", name: "Pen" }), [{ name: "Pen", qty: 2 }])'], ['The old cart is not changed', '(() => { const old = [Object.freeze({ name: "Pen", qty: 1 })]; Object.freeze(old); const next = reducer(old, { type: "add", name: "Pen" }); return next !== old && old[0].qty === 1 && next[0].qty === 2 })()'], ['The buttons and the summary work together', '(async () => { const s = await render(<App />); const none = s.has("Empty"); await s.click("Add pen"); await s.click("Add pen"); const two = s.has("Pen x2"); await s.click("Remove pen"); return none && two && s.has("Empty") })()']],
    },
  },
};
