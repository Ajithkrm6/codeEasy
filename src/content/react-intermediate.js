const q = JSON.stringify;

export default [
  {
    id: 'react-forms', title: 'Forms', min: 16,
    line: 'React keeps what the person types, so you can use it at any time.',
    def: 'A controlled input is a form field whose text is kept in React state. The field shows the state, and each key press updates the state.',
    simple: ['Normally, the browser remembers what is typed in a field, and you have to ask for it.', 'In React, you usually keep the text yourself. You need two things: `value` tells the field what to show, and `onChange` tells you what was typed. Together they keep the field and your state equal all the time.'],
    need: 'When you know the text at each moment, you can check it while the person types, show how many letters are left, or keep the button switched off until everything is filled in.',
    like: ['Writing with a secretary', 'You say a letter, the secretary writes it down and shows you the paper. What you see is always what was written down.'],
    example: [['function App() {', 'A component.'], ['  const [text, setText] = useState("Hi");', 'Remember the text. It starts with Hi.'], ['  return (', 'Give back…'], ['    <form>', '…a form.'], ['      <input value={text}', 'The field shows the state.'], ['        onChange={e => setText(e.target.value)} />', 'When someone types, store the new text.'], ['      <p>{text.length} letters</p>', 'Use the text wherever you want.'], ['    </form>', 'The end of the form.'], ['  );', 'The end of the description.'], ['}', 'The end of the component.']],
    out: ['2 letters'],
    words: [['input', 'A field where a person can type.'], ['value', 'What the field shows.'], ['e.target.value', 'What is in the field after the key press.'], ['controlled', 'React decides what the field shows.'], ['validation', 'Checking whether what was typed is acceptable.']],
    remember: 'value shows the state, and onChange updates it.',
    flow: {
      inputs: { word: ['Person types', 'Asha', ['Asha', 'Ravi', 'Zoya']] },
      code: () => `function App() {
  const [name, setName] = useState("");
  return (
    <form>
      <input value={name} onChange={e => setName(e.target.value)} />
      <p>Hello, {name || "stranger"}</p>
    </form>
  );
}`,
      nodes: { field: 'Input field', handler: 'onChange', state: 'State: name', screen: 'Text below' }, screen: 'screen',
      act: i => [1, 2, 3, 4].map(n => ['type', 'input', i.word.slice(0, n)]),
      steps: i => {
        const s = [
          { l: 2, t: 'The state starts as empty text.', m: ['code', 'state', '""'], s: { state: '""' } },
          { l: 5, t: 'The field shows the state, so it is empty too.', m: ['state', 'field', '""'], s: { field: '(empty)', handler: 'waiting' } },
          { l: 6, t: 'Empty text counts as no, so the word after || is used.', m: ['state', 'screen', 'stranger'], s: { screen: 'Hello, stranger' } },
        ];
        for (let k = 1; k <= 4; k++) {
          const w = i.word.slice(0, k);
          s.push({ l: 5, t: `The person presses ${i.word[k - 1]}. onChange runs with the new text “${w}”.`, m: ['field', 'handler', w], s: { handler: `“${w}”` }, ...(k === 1 ? { ask: ['Where is the typed text kept?', 'In the state', 'Only in the field', 'In the paragraph'] } : {}) });
          s.push({ l: 5, t: 'setName stores it. React runs App again, and the field and the text below both get the new value.', m: [['handler', 'state', w], ['state', 'field', w], ['state', 'screen', w]], s: { state: `“${w}”`, field: w, screen: `Hello, ${w}` } });
        }
        return s;
      },
    },
    deep: [
      ['Why can’t I type in my field?', 'You set `value` but forgot `onChange`. React shows the same state again after each key press, so nothing seems to happen.'],
      ['How do I handle a form with many fields?', 'Keep one object in the state and update one fact at a time: `setForm({ ...form, [e.target.name]: e.target.value })`. Give each field a `name`.'],
      ['What about checkboxes?', 'They have `checked` in place of `value`, and you read `e.target.checked`, which is true or false.'],
      ['How do I send the form?', 'Put `onSubmit` on the form and not `onClick` on the button. Then it also works when the person presses Enter. Call `e.preventDefault()` first.'],
      ['Do I have to do all this by hand in big projects?', 'No. For large forms, teams use helpers such as React Hook Form together with Zod, which checks the values. First learn how it works by hand.'],
    ],
    daily: {
      uses: [['Sign up', 'Tell the person at once when the password is too short.'], ['Search', 'Filter the list with each letter.'], ['Comments', 'Show how many letters are left.']],
      code: `function SignUp() {
  const [form, setForm] = useState({ email: "", password: "" });
  const change = e =>
    setForm({ ...form, [e.target.name]: e.target.value });
  const ready = form.email.includes("@") && form.password.length >= 8;

  return (
    <form onSubmit={e => { e.preventDefault(); send(form); }}>
      <input name="email" value={form.email} onChange={change} />
      <input name="password" type="password"
        value={form.password} onChange={change} />
      <button disabled={!ready}>Sign up</button>
    </form>
  );
}`,
    },
    why: 'Sign in, search, pay, comment: the important moments in an app are forms. If they feel good, people finish them.',
    traps: [['Starting the state with undefined', 'React then thinks the field is not controlled, and complains later. Start with empty text: `useState("")`.'], ['Checking only when the form is sent', 'Show problems next to the field, as soon as the person has finished with it.']],
    practice: {
      task: "Build a small form. The input has the placeholder `Email`. The button `Join` is disabled until the text contains `@`. When the form is sent, show a paragraph `Thanks, a@b.com` with the real email.",
      starter: `import { useState } from "react";

export default function App() {
  return (
    <form>
      <input placeholder="Email" />
      <button>Join</button>
    </form>
  );
}`,
      hint: 'You need two states: the text, and the email that was sent. On the button, write disabled={!email.includes("@")}.',
      solution: `import { useState } from "react";

export default function App() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    setSent(email);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Email" value={email}
        onChange={e => setEmail(e.target.value)} />
      <button disabled={!email.includes("@")}>Join</button>
      {sent && <p>Thanks, {sent}</p>}
    </form>
  );
}`,
      tests: [['The button is off at the start', '(await render(<App />)).find("Join").props.disabled === true'], ['It is on when there is an @', '(async () => { const s = await render(<App />); await s.type("Email", "a@b.com"); return !s.find("Join").props.disabled })()'], ['Sending shows the thank-you text', '(async () => { const s = await render(<App />); await s.type("Email", "a@b.com"); await s.click("Join"); return s.has("Thanks, a@b.com") })()'], ['Nothing is shown before sending', '(async () => { const s = await render(<App />); await s.type("Email", "a@b.com"); return !s.has("Thanks") })()']],
    },
  },
  {
    id: 'react-sharing', title: 'Sharing state', min: 15,
    line: 'When two components need the same information, their parent keeps it.',
    def: 'Lifting state up means moving state from a child to the closest parent, so that several children can use the same value.',
    simple: ['Each component can only see its own state. If two components must show the same thing, neither of them should own it.', 'So the parent keeps the state. It hands the value down to both children as a prop. To the child that needs to change it, it also hands down a function. The child calls the function, the parent changes the state, and both children get the new value.'],
    need: 'If you keep the same information in two places, sooner or later they disagree: the list says 3 items and the cart icon says 2.',
    like: ['A family calendar on the fridge', 'If everyone has their own calendar, the dates soon differ. With one calendar on the fridge, everybody reads the same dates, and a change is seen by all.'],
    example: [['function Show({ n }) { return <p>{n} seats</p>; }', 'One child. It only shows the number.'], ['function Add({ onAdd }) {', 'Another child. It gets a function.'], ['  return <button onClick={onAdd}>Add seat</button>;', 'On a click, it runs the function from its parent.'], ['}', 'The end of Add.'], ['function App() {', 'The parent of both.'], ['  const [seats, setSeats] = useState(2);', 'The number is kept here, in one place.'], ['  return (', 'Give back…'], ['    <div>', '…both children.'], ['      <Show n={seats} />', 'Hand down the value.'], ['      <Add onAdd={() => setSeats(seats + 1)} />', 'Hand down a function that changes it.'], ['    </div>', 'The end of the box.'], ['  );', 'The end of the description.'], ['}', 'The end of App.']],
    out: ['2 seats', 'Add seat'],
    words: [['lift up', 'Move the state from a child to its parent.'], ['one source of truth', 'Each piece of information is kept in only one place.'], ['callback prop', 'A function handed to a child, so that it can tell its parent something. The name often begins with on.'], ['siblings', 'Components with the same parent.']],
    remember: 'Values go down as props, and changes go up through functions.',
    flow: {
      inputs: { t: ['New temperature', 100, 0, 150] },
      code: i => `function Field({ value, onChange }) {
  return <input value={value} onChange={e => onChange(e.target.value)} />;
}
function Message({ value }) {
  return <p>{value >= 100 ? "Water boils" : "Not boiling"}</p>;
}
function App() {
  const [temp, setTemp] = useState(20);
  return (
    <div>
      <Field value={temp} onChange={setTemp} />
      <Message value={temp} />
    </div>
  );
}
// the person types ${i.t}`,
      nodes: { app: 'App keeps temp', field: 'Field (child)', msg: 'Message (child)' }, screen: 'msg', act: i => [['type', 'input', `${i.t}`]],
      steps: i => {
        const m = i.t >= 100 ? 'Water boils' : 'Not boiling';
        return [
          { l: 8, t: 'The parent keeps the temperature. It is the only place where it is stored.', m: ['code', 'app', 20], s: { app: 'temp: 20' } },
          { l: 11, t: 'The value goes down to the first child, together with a function to change it.', m: ['app', 'field', 20], s: { field: '20' } },
          { l: 12, t: 'The same value goes down to the second child.', m: ['app', 'msg', 20], s: { msg: 'Not boiling' } },
          { l: 2, t: `The person types ${i.t} in the field. The child does not store it. It calls the function from its parent.`, m: ['field', 'app', i.t], s: { app: `temp: ${i.t}` }, ask: ['Which component changes its state?', 'App', 'Field', 'Message'] },
          { l: 11, t: 'App has a new value, so it runs again and hands it down. The field shows it.', m: ['app', 'field', i.t], s: { field: `${i.t}` } },
          { l: 5, t: 'The message gets it at the same moment, even though the two children don’t know each other.', m: ['app', 'msg', i.t], s: { msg: m } },
        ];
      },
    },
    deep: [
      ['How do I know where the state should live?', 'Find all components that need the value. Then find the closest component that contains all of them. That is the place.'],
      ['Should I put all state at the top?', 'No. Keep it as low as you can. If only one component needs a value, leave it there. Otherwise, each small change makes the whole app run again.'],
      ['Can a child send something to its parent?', 'Not directly. The parent gives the child a function, and the child calls it with a value: `onChange(newValue)`.'],
      ['What if I have to hand a value down through many levels?', 'That becomes tiring. First try to move the components closer. If many of them need it, use context, which you will learn in the Advanced module.'],
    ],
    daily: {
      uses: [['Filters', 'The search box and the result list share the search text.'], ['Tabs', 'The parent knows which tab is open.'], ['Cart', 'The product page adds, and the header shows the number.']],
      code: `function Shop() {
  const [search, setSearch] = useState("");
  const found = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <SearchBox text={search} onChange={setSearch} />
      <ProductList products={found} />
    </>
  );
}`,
    },
    why: 'Deciding where state lives is one of the most important choices in a React app. If it is right, the components stay simple.',
    traps: [['Copying a prop into state', '`useState(props.value)` takes only the first value. Later changes from the parent are not seen. Use the prop directly.'], ['Keeping the same thing in two places', 'Then you must always change both. One day you will forget one.']],
    practice: {
      task: "Two `Panel` components are on the page, but only one may be open at a time. Move the state to `App`. A panel shows its `children` in a `p` only when it is open. A click on a panel’s button opens that panel and closes the other. The first one is open at the start.",
      starter: `import { useState } from "react";

function Panel({ title, children }) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button onClick={() => setOpen(true)}>{title}</button>
      {open && <p>{children}</p>}
    </div>
  );
}

export default function App() {
  return (
    <div>
      <Panel title="Price">It costs 100</Panel>
      <Panel title="Delivery">Two days</Panel>
    </div>
  );
}`,
      hint: 'App remembers which one is open: const [active, setActive] = useState(0). Give each panel open={active === 0} and a function onOpen.',
      solution: `import { useState } from "react";

function Panel({ title, open, onOpen, children }) {
  return (
    <div>
      <button onClick={onOpen}>{title}</button>
      {open && <p>{children}</p>}
    </div>
  );
}

export default function App() {
  const [active, setActive] = useState(0);
  return (
    <div>
      <Panel title="Price" open={active === 0}
        onOpen={() => setActive(0)}>It costs 100</Panel>
      <Panel title="Delivery" open={active === 1}
        onOpen={() => setActive(1)}>Two days</Panel>
    </div>
  );
}`,
      tests: [['The first panel is open at the start', '(async () => { const s = await render(<App />); return s.has("It costs 100") && !s.has("Two days") })()'], ['Opening the second closes the first', '(async () => { const s = await render(<App />); await s.click("Delivery"); return s.has("Two days") && !s.has("It costs 100") })()'], ['You can go back', '(async () => { const s = await render(<App />); await s.click("Delivery"); await s.click("Price"); return s.has("It costs 100") && s.all("p").length === 1 })()']],
    },
  },
  {
    id: 'react-updating', title: 'Updating objects and lists', min: 16,
    line: 'Don’t edit the old object. Give React a new one.',
    def: 'An immutable update means that you make a changed copy of an object or a list, and leave the original as it was. React needs this to notice the change.',
    simple: ['When you call the set function, React looks: is this a different object from before? It looks at the address, not at the contents.', 'If you edit the old object and hand it back, the address is the same. React thinks that nothing has changed and does nothing.', 'So you make a copy with the change in it, and give React the copy.'],
    need: 'This is the most common reason for “I changed the state, but the screen stays the same”.',
    like: ['A new edition of a map', 'If you secretly draw a new road on the old map, nobody notices. If you print a new edition, everybody sees that there is something new.'],
    example: [['function App() {', 'A component.'], ['  const [list, setList] = useState(["Milk"]);', 'Remember a list with one item.'], ['  const add = () => setList([...list, "Eggs"]);', 'Make a new list: everything from the old one, plus Eggs.'], ['  return (', 'Give back…'], ['    <div>', '…a box.'], ['      <button onClick={add}>Add eggs</button>', 'A click makes the new list.'], ['      <p>{list.join(", ")}</p>', 'Show all items with commas between them.'], ['    </div>', 'The end of the box.'], ['  );', 'The end of the description.'], ['}', 'The end of the component.']],
    out: ['Add eggs', 'Milk'],
    words: [['{ ...user }', 'A new object with all the facts of user. The three dots are called spread.'], ['[...list, x]', 'A new list with everything from list, and x at the end.'], ['immutable', 'Not changed after it was made.'], ['mutate', 'Change the original directly. Don’t do this with state.']],
    remember: 'Copy, change the copy, set the copy.',
    flow: {
      inputs: { city: ['Moves to', 'Delhi'] },
      code: i => `function App() {
  const [user, setUser] = useState({ name: "Asha", city: "Pune" });
  function move() {
    setUser({ ...user, city: ${q(i.city)} });
  }
  return <button onClick={move}>{user.name} lives in {user.city}</button>;
}`,
      nodes: { state: 'State points to', a: 'Object at #A1', b: 'Object at #B2', react: 'React checks', screen: 'Screen' }, screen: 'screen', act: () => [['click', 'button']],
      steps: i => [
        { l: 2, t: 'The first object is made and gets the address #A1. The state keeps this address.', m: [['code', 'a', '{ }'], ['a', 'state', '#A1']], s: { a: ['name: Asha', 'city: Pune'], state: '→ #A1' } },
        { l: 6, t: 'The screen shows the facts from this object.', m: ['a', 'screen', 'facts'], s: { screen: 'Asha lives in Pune' } },
        { l: 4, t: 'A click. The three dots copy all facts into a new object with a new address, #B2.', m: ['a', 'b', 'copy'], s: { b: ['name: Asha', 'city: Pune'] } },
        { l: 4, t: `In the new object, city is replaced by ${i.city}. The old object stays as it was.`, m: ['code', 'b', i.city], s: { b: ['name: Asha', `city: ${i.city}`] } },
        { l: 4, t: 'setUser gives React the new object. React compares the addresses: #A1 and #B2 are different, so something has changed.', m: [['b', 'react', '#B2'], ['a', 'react', '#A1']], s: { react: '#A1 ≠ #B2', state: '→ #B2' }, ask: ['What if we had edited the object at #A1 and set it again?', 'Same address, so no update', 'It would work as well', 'The name would be lost'] },
        { l: 6, t: 'React runs App again and shows the new facts.', m: ['b', 'screen', i.city], s: { screen: `Asha lives in ${i.city}` } },
      ],
    },
    deep: [
      ['How do I change one item in a list?', 'Use `map`. Give back a changed copy for the right item and the same item for all others: `list.map(t => t.id === id ? { ...t, done: true } : t)`.'],
      ['How do I remove an item?', 'Use `filter` and keep all others: `list.filter(t => t.id !== id)`.'],
      ['Which list functions are dangerous?', '`push`, `pop`, `splice`, `sort` and `reverse` edit the original. Copy first: `[...list].sort()`.'],
      ['What about an object inside an object?', 'Copy each level on the way: `{ ...user, address: { ...user.address, city: "Delhi" } }`. If this becomes long, keep your state flatter. There is also a helper called Immer.'],
      ['Isn’t copying slow?', 'Not for normal sizes. Only the outer object or list is copied. The things inside are shared, not copied again.'],
    ],
    daily: {
      uses: [['Tick off a task', '`map` with one changed item.'], ['Remove from the cart', '`filter`.'], ['Edit a profile', 'A copy of the object with one new fact.']],
      code: `const add    = item => setCart([...cart, item]);

const remove = id =>
  setCart(cart.filter(item => item.id !== id));

const setQty = (id, qty) =>
  setCart(cart.map(item =>
    item.id === id ? { ...item, qty } : item
  ));`,
    },
    why: 'These three patterns, add, remove and change one, cover most of the work with lists. Learn them well and you will use them every day.',
    traps: [['Using push on state', '`list.push(x); setList(list)` shows nothing new. Write `setList([...list, x])`.'], ['Forgetting the three dots', '`setUser({ city: "Delhi" })` throws away the name. React replaces the whole object.']],
    practice: {
      task: "Finish the to-do list. `Add` puts a new task with the typed text at the end and empties the field. A click on a task’s button switches `done`. The `Remove` button deletes the task. Never change the old list.",
      starter: `import { useState } from "react";

export default function App() {
  const [text, setText] = useState("");
  const [tasks, setTasks] = useState([
    { id: 1, text: "Read", done: false },
  ]);

  function add() {}
  function toggle(id) {}
  function remove(id) {}

  return (
    <div>
      <input placeholder="New task" value={text}
        onChange={e => setText(e.target.value)} />
      <button onClick={add}>Add</button>
      {tasks.map(t => (
        <div key={t.id}>
          <button onClick={() => toggle(t.id)}>
            {t.text}{t.done ? " (done)" : ""}
          </button>
          <button aria-label={"Remove " + t.text}
            onClick={() => remove(t.id)}>Remove</button>
        </div>
      ))}
    </div>
  );
}`,
      hint: 'add uses [...tasks, { … }], toggle uses map, and remove uses filter. For a new id, Date.now() is good enough here.',
      solution: `import { useState } from "react";

export default function App() {
  const [text, setText] = useState("");
  const [tasks, setTasks] = useState([
    { id: 1, text: "Read", done: false },
  ]);

  function add() {
    setTasks([...tasks, { id: Date.now(), text, done: false }]);
    setText("");
  }
  function toggle(id) {
    setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t));
  }
  function remove(id) {
    setTasks(tasks.filter(t => t.id !== id));
  }

  return (
    <div>
      <input placeholder="New task" value={text}
        onChange={e => setText(e.target.value)} />
      <button onClick={add}>Add</button>
      {tasks.map(t => (
        <div key={t.id}>
          <button onClick={() => toggle(t.id)}>
            {t.text}{t.done ? " (done)" : ""}
          </button>
          <button aria-label={"Remove " + t.text}
            onClick={() => remove(t.id)}>Remove</button>
        </div>
      ))}
    </div>
  );
}`,
      tests: [['Add puts a task at the end and empties the field', '(async () => { const s = await render(<App />); await s.type("New task", "Cook"); await s.click("Add"); return Boolean(s.find("Cook")) && s.find("New task").value === "" })()'], ['A click switches done on and off', '(async () => { const s = await render(<App />); await s.click("Read"); const on = s.has("Read (done)"); await s.click("Read (done)"); return on && !s.has("(done)") })()'], ['Remove deletes only that task', '(async () => { const s = await render(<App />); await s.type("New task", "Cook"); await s.click("Add"); await s.click("Remove Read"); return !s.has("Read") && s.has("Cook") })()'], ['The old list is not changed', '!/tasks\\.(push|splice|pop|shift|unshift|sort|reverse)\\(/.test(source)']],
    },
  },
  {
    id: 'react-effects', title: 'useEffect', min: 18,
    line: 'An effect connects your component to something outside React.',
    def: 'useEffect lets a component run some code after React has updated the screen. You use it to keep something outside React in step with your component.',
    simple: ['A component should only describe the screen. But sometimes it has to do something else as well: change the title of the browser tab, start a timer, or connect to a chat.', 'You put that code in `useEffect`. React first draws the screen and then runs your code.', 'At the end you write a list. It tells React when to run the code again: only when one of the values in the list has changed.'],
    need: 'If you put such code directly in the component, it would run at every drawing, even when nothing important has changed.',
    like: ['Moving to a new flat', 'First you move in. Then you tell the post office your new address. You don’t tell them every day, only when the address changes.'],
    example: [['function App() {', 'A component.'], ['  const [text, setText] = useState("Loading");', 'Remember a text. It begins with Loading.'], ['  useEffect(() => {', 'After the screen has been drawn, do this:'], ['    setText("Ready");', 'Change the text.'], ['  }, []);', 'The list is empty, so this runs only once, after the first drawing.'], ['  return <p>{text}</p>;', 'Show the text.'], ['}', 'The end of the component.']],
    out: ['Ready'],
    words: [['effect', 'Code that does something outside the component, after the drawing.'], ['dependencies', 'The list at the end. When a value in it changes, the effect runs again.'], ['[ ]', 'An empty list: run once, after the first drawing.'], ['side effect', 'Anything a component does besides giving back the screen.']],
    remember: 'Draw first, then run the effect, and run it again only when the list changes.',
    flow: {
      inputs: { n: ['Clicks', 2, 1, 3] },
      code: () => `function App() {
  const [count, setCount] = useState(0);
  console.log("draw " + count);
  useEffect(() => {
    document.title = "Count " + count;
    console.log("effect " + count);
  }, [count]);
  return <button onClick={() => setCount(count + 1)}>{count}</button>;
}`,
      nodes: { state: 'State', screen: 'Screen', eff: 'Effect', title: 'Browser tab' }, act: i => Array(i.n).fill(['click', 'button']),
      steps: i => {
        const s = [];
        for (let k = 0; k <= i.n; k++) {
          s.push(k === 0 ? { l: 3, t: 'App runs for the first time, with count 0.', m: ['code', 'state', 0], s: { state: 'count: 0' }, o: 'draw 0' } : { l: 3, t: `A click sets count to ${k}, and App runs again.`, m: ['screen', 'state', k], s: { state: `count: ${k}` }, o: `draw ${k}` });
          s.push({ l: 8, t: 'React updates the screen first. The effect has to wait.', m: ['state', 'screen', k], s: { screen: `${k}`, eff: 'waiting' }, ...(k === 0 ? { ask: ['What happens first?', 'The screen is drawn', 'The effect runs', 'Both at the same moment'] } : {}) });
          s.push({ l: 7, t: k === 0 ? 'React looks at the list. This is the first time, so the effect has to run.' : `React compares the list. Before it was ${k - 1}, now it is ${k}. It changed, so the effect has to run.`, m: ['state', 'eff', k], s: { eff: k === 0 ? 'first time: run' : `${k - 1} → ${k}: run` } });
          s.push({ l: 5, t: 'The effect runs and changes something outside React: the title of the browser tab.', m: ['eff', 'title', k], s: { title: `Count ${k}`, eff: 'finished' }, o: `effect ${k}` });
        }
        return s;
      },
    },
    deep: [
      ['What are the three kinds of lists?', 'No list: the effect runs after every drawing. Empty list `[]`: only after the first drawing. List with values `[count]`: after the first drawing, and each time one of the values has changed.'],
      ['What must I put in the list?', 'Every value from the component that the effect uses. If you leave one out, the effect works with an old value. The React tools for your editor warn you about this.'],
      ['When should I not use an effect?', 'When you can work something out from what you have. `const total = price * qty` needs no effect. Reactions to a click belong in the click function.'],
      ['Why does my effect run twice during development?', 'In development, React’s strict mode starts each component, stops it and starts it again, to help you find mistakes. In the finished app it runs once.'],
      ['Why does my page go into an endless loop?', 'The effect changes a state, and the same state is in its list. Each change starts the effect again. Check whether you need the effect at all.'],
    ],
    daily: {
      uses: [['Saving', 'Store the cart in the browser each time it changes.'], ['Timers', 'Start a clock when the component appears.'], ['Tab title', 'Show the number of new messages in the browser tab.']],
      code: `function Cart() {
  const [items, setItems] = useState(
    () => JSON.parse(localStorage.getItem("cart") ?? "[]")
  );

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(items));
  }, [items]); // save only when the items change

  return <p>{items.length} items</p>;
}`,
    },
    why: 'Effects are the part of React that causes the most confusion. The question that helps is: which thing outside React do I want to keep in step?',
    traps: [['Forgetting the list', 'Then the effect runs after every drawing. With a request to a server, that can mean hundreds of requests.'], ['Using an effect for calculations', 'It draws the screen twice and makes the code harder to follow. Calculate directly in the component.']],
    practice: {
      task: "Each time `name` changes, the effect must call `save(name)`. It must not run when only `clicks` changes. At the start it runs once.",
      starter: `import { useState, useEffect } from "react";

const saved = [];
const save = (value) => { saved.push(value); console.log("saved " + value); };

export default function App() {
  const [name, setName] = useState("Asha");
  const [clicks, setClicks] = useState(0);

  // write the effect here

  return (
    <div>
      <input placeholder="Name" value={name}
        onChange={e => setName(e.target.value)} />
      <button onClick={() => setClicks(clicks + 1)}>Clicked {clicks}</button>
    </div>
  );
}`,
      hint: 'useEffect(() => { … }, [name]); The list decides when it runs again.',
      solution: `import { useState, useEffect } from "react";

const saved = [];
const save = (value) => { saved.push(value); console.log("saved " + value); };

export default function App() {
  const [name, setName] = useState("Asha");
  const [clicks, setClicks] = useState(0);

  useEffect(() => {
    save(name);
  }, [name]);

  return (
    <div>
      <input placeholder="Name" value={name}
        onChange={e => setName(e.target.value)} />
      <button onClick={() => setClicks(clicks + 1)}>Clicked {clicks}</button>
    </div>
  );
}`,
      tests: [['It saves once at the start', '(async () => { saved.length = 0; await render(<App />); return eq(saved, ["Asha"]) })()'], ['It saves again when the name changes', '(async () => { saved.length = 0; const s = await render(<App />); await s.type("Name", "Ravi"); return eq(saved, ["Asha", "Ravi"]) })()'], ['Clicking does not save', '(async () => { saved.length = 0; const s = await render(<App />); await s.click("button"); await s.click("button"); return s.has("Clicked 2") && eq(saved, ["Asha"]) })()']],
    },
  },
  {
    id: 'react-cleanup', title: 'Cleaning up effects', min: 15,
    line: 'If an effect starts something, it must also stop it.',
    def: 'A cleanup function is a function that you give back from an effect. React runs it before the effect runs again and when the component disappears.',
    simple: ['Some effects start something that keeps going: a timer, a connection, or watching the keyboard. If the component goes away, that thing keeps running in the background.', 'So you also tell React how to stop it. In the effect, you write `return` and a function that ends what you started.'],
    need: 'Without cleaning up, you get two timers, then three, then ten. The page becomes slow, and strange things happen because old code is still running.',
    like: ['Leaving a hotel room', 'When you leave, you switch off the light and give back the key. If nobody did that, soon all lights would be on and all keys gone.'],
    example: [['function Clock() {', 'A component with a timer.'], ['  const [sec, setSec] = useState(0);', 'Remember the seconds.'], ['  useEffect(() => {', 'After the first drawing:'], ['    const id = setInterval(() => setSec(s => s + 1), 1000);', 'Start a timer. Add 1 each second.'], ['    return () => clearInterval(id);', 'Tell React how to stop it.'], ['  }, []);', 'Start only once.'], ['  return <p>{sec} seconds</p>;', 'Show the seconds.'], ['}', 'The end of Clock.'], ['const App = Clock;', 'Use Clock as our app.']],
    out: ['0 seconds'],
    words: [['cleanup', 'The function that stops or removes what the effect started.'], ['setInterval', 'Runs a function again and again, with the same pause between.'], ['clearInterval', 'Stops such a timer.'], ['mount', 'The component appears on the page.'], ['unmount', 'The component is removed from the page.']],
    remember: 'Whatever you start in an effect, stop it in the function you return.',
    flow: {
      inputs: { room: ['Switch to', 'sports'] },
      code: i => `function Chat({ room }) {
  useEffect(() => {
    console.log("join " + room);
    return () => console.log("leave " + room);
  }, [room]);
  return <p>Room: {room}</p>;
}
function App() {
  const [room, setRoom] = useState("music");
  return (
    <div>
      <button onClick={() => setRoom(${q(i.room)})}>Switch</button>
      <Chat room={room} />
    </div>
  );
}`,
      nodes: { state: 'State: room', screen: 'Screen', conn: 'Connection', clean: 'Cleanup kept by React' }, act: () => [['click', 'Switch']],
      steps: i => [
        { l: 9, t: 'We begin in the room music.', m: ['code', 'state', 'music'], s: { state: 'music' } },
        { l: 6, t: 'The screen is drawn first, as always.', m: ['state', 'screen', 'music'], s: { screen: ['Switch', 'Room: music'] } },
        { l: 3, t: 'Then the effect runs and joins the room.', m: ['code', 'conn', 'join'], s: { conn: 'in music' }, o: 'join music' },
        { l: 4, t: 'The effect gives back a function. React does not run it now. It keeps it for later.', m: ['code', 'clean', 'ƒ'], s: { clean: 'ƒ leave music' } },
        { l: 12, t: `A click changes the room to ${i.room}, and the screen is updated.`, m: [['screen', 'state', i.room], ['state', 'screen', i.room]], s: { state: i.room, screen: ['Switch', `Room: ${i.room}`] } },
        { l: 4, t: 'The value in the list has changed. Before the effect runs again, React runs the function it kept. It still knows the old room.', m: ['clean', 'conn', 'leave'], s: { conn: null, clean: null }, o: 'leave music', ask: ['What does React do before it joins the new room?', 'It leaves the old room', 'Nothing', 'It joins the old room again'] },
        { l: 3, t: 'Now the effect runs for the new room.', m: ['code', 'conn', 'join'], s: { conn: `in ${i.room}`, clean: `ƒ leave ${i.room}` }, o: `join ${i.room}` },
      ],
    },
    deep: [
      ['When exactly does the cleanup run?', 'At two moments. Before the effect runs again because a value in the list has changed, and when the component is removed from the page.'],
      ['Which effects need a cleanup?', 'Those that start something lasting: timers, connections, `addEventListener`. Changing the tab title needs none.'],
      ['Why does the cleanup see the old value?', 'The function was made during the old run, and it remembers the values from that time. This is a closure, and here it is exactly what you want: leave the room you joined.'],
      ['How do I stop watching the keyboard?', 'Keep the function in a variable, add it, and remove the same one: `window.removeEventListener("keydown", onKey)`.'],
      ['How do I find a missing cleanup?', 'React’s strict mode does start, stop and start again during development. If you see everything twice, for example two connections, a cleanup is missing.'],
    ],
    daily: {
      uses: [['Clocks', 'Stop the timer when the person leaves the page.'], ['Chats', 'Leave the old room before joining a new one.'], ['Pop-ups', 'Watch the Escape key only while the pop-up is open.']],
      code: `function Popup({ onClose }) {
  useEffect(() => {
    const onKey = e => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return <div role="dialog">Hello</div>;
}`,
    },
    why: 'Missing cleanups don’t show in a short test. They show after an hour of use, as a slow page or doubled messages. Good developers always ask: who stops this?',
    traps: [['Returning the result and not a function', '`return clearInterval(id)` stops the timer immediately. Write `return () => clearInterval(id)`.'], ['Using count in a timer with an empty list', 'The timer always sees the first value. Write `setCount(c => c + 1)`.']],
    practice: {
      task: "Write `Clock`. It counts up by 1 every 100 milliseconds and shows the number in a `p`. When it is hidden, the timer must stop. Use a cleanup.",
      starter: `import { useState, useEffect } from "react";

export function Clock() {
  const [n, setN] = useState(0);

  // start a timer here, and stop it again

  return <p>{n}</p>;
}

export default function App() {
  const [show, setShow] = useState(true);
  return (
    <div>
      <button onClick={() => setShow(!show)}>Show or hide</button>
      {show && <Clock />}
    </div>
  );
}`,
      hint: 'const id = setInterval(() => setN(x => x + 1), 100); and then return () => clearInterval(id);',
      solution: `import { useState, useEffect } from "react";

export function Clock() {
  const [n, setN] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setN(x => x + 1), 100);
    return () => clearInterval(id);
  }, []);

  return <p>{n}</p>;
}

export default function App() {
  const [show, setShow] = useState(true);
  return (
    <div>
      <button onClick={() => setShow(!show)}>Show or hide</button>
      {show && <Clock />}
    </div>
  );
}`,
      tests: [['It counts up', '(async () => { const s = await render(<Clock />); await wait(360); const n = Number(s.text); await s.unmount(); return n >= 2 && n <= 4 })()'], ['The timer stops when it is hidden', '(async () => { const on = new Set(), a = self.setInterval, b = self.clearInterval; self.setInterval = (f, t) => { const id = a(f, t); on.add(id); return id }; self.clearInterval = id => { on.delete(id); b(id) }; const s = await render(<Clock />); const started = on.size; await s.unmount(); const left = on.size; self.setInterval = a; self.clearInterval = b; return started === 1 && left === 0 })()']],
    },
  },
  {
    id: 'react-refs', title: 'useRef', min: 14,
    line: 'A ref remembers something without updating the screen.',
    def: 'A ref is a small box that keeps a value between drawings. When you change it, React does not update the screen. You can also use it to reach a real element on the page.',
    simple: ['State is for things people see. A ref is for things only your code needs, such as the number of a timer.', 'You create it with `useRef(0)` and read or change it through `.current`.', 'The second use: you can give a ref to a tag. Then `.current` is the real element on the page, and you can, for example, put the cursor in a field.'],
    need: 'If you kept such hidden values in state, each change would draw the screen again for nothing. A normal variable does not work either, because it is forgotten at the next drawing.',
    like: ['A note in your pocket', 'The scoreboard is for the audience, that is state. The note in your pocket is only for you. You can change it at any time, and nobody looks up.'],
    example: [['function App() {', 'A component.'], ['  const field = useRef(null);', 'Make an empty box.'], ['  return (', 'Give back…'], ['    <div>', '…a box with a field and a button.'], ['      <input ref={field} />', 'React puts the real field into our box.'], ['      <button onClick={() => field.current.focus()}>', 'On a click, take the field and place the cursor in it.'], ['        Start typing', 'The text of the button.'], ['      </button>', 'The end of the button.'], ['    </div>', 'The end of the box.'], ['  );', 'The end of the description.'], ['}', 'The end of the component.']],
    out: ['Start typing'],
    words: [['useRef', 'Makes a box that React keeps for this component.'], ['.current', 'What is in the box right now.'], ['ref={field}', 'Put the real element of this tag into the box.'], ['focus', 'Place the cursor in a field, so the person can type.']],
    remember: 'State updates the screen. A ref remembers quietly.',
    flow: {
      inputs: { n: ['Clicks on Ref', 2, 1, 4] },
      code: () => `function App() {
  const [count, setCount] = useState(0);
  const clicks = useRef(0);
  function quiet() {
    clicks.current = clicks.current + 1;
    console.log("ref is " + clicks.current);
  }
  return (
    <div>
      <button onClick={quiet}>Ref</button>
      <button onClick={() => setCount(count + 1)}>State</button>
      <p>{count} and {clicks.current}</p>
    </div>
  );
}`,
      nodes: { state: 'State: count', ref: 'Ref: clicks.current', screen: 'Screen' }, act: i => [...Array(i.n).fill(['click', 'Ref']), ['click', 'State']],
      steps: i => {
        const s = [
          { l: 2, t: 'State starts at 0.', m: ['code', 'state', 0], s: { state: '0' } },
          { l: 3, t: 'The ref starts at 0 as well. It is a separate box.', m: ['code', 'ref', 0], s: { ref: '0' } },
          { l: 12, t: 'The screen shows both numbers.', m: [['state', 'screen', 0], ['ref', 'screen', 0]], s: { screen: ['Ref', 'State', '0 and 0'] } },
        ];
        for (let k = 1; k <= i.n; k++) s.push({ l: 6, t: `Click on Ref. The box now holds ${k}, but React does not draw again. The screen still shows 0.`, m: ['screen', 'ref', '+1'], s: { ref: `${k}` }, o: `ref is ${k}`, ...(k === 1 ? { ask: ['The ref changes. What does the screen do?', 'It stays the same', 'It shows the new number', 'It reloads'] } : {}) });
        s.push({ l: 11, t: 'Click on State. This is a change that React watches.', m: ['screen', 'state', '+1'], s: { state: '1' } });
        s.push({ l: 12, t: `App runs again. Only now does the screen show the ref’s value, ${i.n}. It was remembered the whole time.`, m: [['state', 'screen', 1], ['ref', 'screen', i.n]], s: { screen: ['Ref', 'State', `1 and ${i.n}`] } });
        return s;
      },
    },
    deep: [
      ['How do I choose between state and ref?', 'Ask: does the person see this value? If yes, use state. If no, use a ref.'],
      ['Should I show ref.current on the screen?', 'No. We did it in the animation to show the problem: the screen doesn’t follow. Also, don’t change a ref while the component is drawing. Do it in a click function or an effect.'],
      ['When is the element in the box?', 'After React has drawn it. In the first run, `.current` is still `null`. In effects and click functions, it is there.'],
      ['What do people use element refs for?', 'Placing the cursor, scrolling to a message, playing a video, measuring a size. For texts and colours, use state and props.'],
      ['Can I hand a ref to my own component?', 'Yes. Since React 19, `ref` arrives as a normal prop. You pass it on to a tag inside.'],
    ],
    daily: {
      uses: [['Search field', 'Place the cursor there when the page opens.'], ['Chat', 'Scroll to the newest message.'], ['Stopwatch', 'Remember the number of the timer, so you can stop it.']],
      code: `function Stopwatch() {
  const [sec, setSec] = useState(0);
  const timer = useRef(null);

  function start() {
    if (timer.current) return; // already running
    timer.current = setInterval(() => setSec(s => s + 1), 1000);
  }
  function stop() {
    clearInterval(timer.current);
    timer.current = null;
  }

  return (
    <>
      <p>{sec}</p>
      <button onClick={start}>Start</button>
      <button onClick={stop}>Stop</button>
    </>
  );
}`,
    },
    why: 'Refs are a way out of React for special cases. If you know when to use them, your state stays small and clean.',
    traps: [['Forgetting .current', '`clicks + 1` does not work, because clicks is the box and not the number.'], ['Using a ref to avoid drawing again', 'If people should see the value, the screen must update. Then state is right.']],
    practice: {
      task: "When the person clicks `Clear`, empty the field and place the cursor in it again. Use a ref for the cursor.",
      starter: `import { useState, useRef } from "react";

export default function App() {
  const [text, setText] = useState("");

  function clear() {

  }

  return (
    <div>
      <input placeholder="Message" value={text}
        onChange={e => setText(e.target.value)} />
      <button onClick={clear}>Clear</button>
    </div>
  );
}`,
      hint: 'const field = useRef(null), then ref={field} on the input, and field.current.focus() in clear.',
      solution: `import { useState, useRef } from "react";

export default function App() {
  const [text, setText] = useState("");
  const field = useRef(null);

  function clear() {
    setText("");
    field.current.focus();
  }

  return (
    <div>
      <input ref={field} placeholder="Message" value={text}
        onChange={e => setText(e.target.value)} />
      <button onClick={clear}>Clear</button>
    </div>
  );
}`,
      tests: [['Clear empties the field', '(async () => { const s = await render(<App />); await s.type("Message", "hey"); await s.click("Clear"); return s.find("Message").value === "" })()'], ['The cursor is in the field', '(async () => { const s = await render(<App />); await s.click("Clear"); return s.focused === s.find("Message") })()'], ['The cursor is not moved before the click', '(async () => { const s = await render(<App />); const before = s.focused; await s.click("Clear"); return before === null && s.focused !== null })()']],
    },
  },
  {
    id: 'react-fetching', title: 'Loading data', min: 18,
    line: 'Ask a server for data, and show something useful while you wait.',
    def: 'Loading data means asking another computer for information and showing it when it arrives. Until then, the component must also handle waiting and failure.',
    simple: ['The first drawing has no data yet. So you show “Loading”.', 'After the drawing, an effect sends the request. When the answer comes, you store it in the state, and React draws the component again with the real data.', 'If the request fails, you store the error and show a message. So there are three situations: waiting, success and failure.'],
    need: 'Nearly every app gets its content from a server: posts, prices, messages. The internet can be slow or break, and your screen must be ready for that.',
    like: ['Waiting for a parcel', 'You see “on its way”, then “delivered”, or sometimes “could not be delivered”. A good shop shows you all three.'],
    example: [['const getCity = () => Promise.resolve("Pune");', 'Stands for a server. It promises to give a city.'], ['function App() {', 'A component.'], ['  const [city, setCity] = useState(null);', 'Nothing has arrived yet.'], ['  useEffect(() => {', 'After the first drawing:'], ['    getCity().then(c => setCity(c));', 'Ask for the city, and store the answer.'], ['  }, []);', 'Ask only once.'], ['  if (!city) return <p>Loading</p>;', 'No answer yet? Show Loading.'], ['  return <p>You live in {city}</p>;', 'The answer is here. Show it.'], ['}', 'The end of the component.']],
    out: ['You live in Pune'],
    words: [['fetch', 'The browser’s function for sending a request.'], ['server', 'The computer that has the data.'], ['request / response', 'Your question and its answer.'], ['JSON', 'Text in the form of objects and lists. Servers send data this way.'], ['race condition', 'Two answers arrive in the wrong order, and the old one replaces the new one.']],
    remember: 'Always show one of three things: loading, error or data.',
    flow: {
      inputs: { name: ['Server answers', 'Asha'] },
      code: i => `const getUser = () =>
  new Promise(done => setTimeout(() => done(${q(i.name)}), 200));
function App() {
  const [user, setUser] = useState(null);
  useEffect(() => {
    let active = true;
    getUser().then(name => { if (active) setUser(name); });
    return () => { active = false; };
  }, []);
  if (!user) return <p>Loading</p>;
  return <p>Hello, {user}</p>;
}`,
      nodes: { state: 'State: user', server: 'Server', active: 'active', screen: 'Screen' }, act: () => [['wait', 300]],
      steps: i => [
        { l: 4, t: 'We have no user yet, so the state is null.', m: ['code', 'state', 'null'], s: { state: 'null' } },
        { l: 10, t: 'Without a user, the component shows Loading. The person sees immediately that something is happening.', m: ['state', 'screen', 'Loading'], s: { screen: 'Loading' } },
        { l: 6, t: 'The screen is ready, so the effect starts. active means: this component is still interested in the answer.', m: ['code', 'active', 'true'], s: { active: 'true' } },
        { l: 7, t: 'The request goes to the server. Nobody waits. The page can still be used.', m: ['code', 'server', 'who?'], s: { server: 'working…' }, ask: ['What does the person see now?', 'Loading', 'A frozen page', `Hello, ${i.name}`] },
        { l: 7, t: `The answer arrives: ${i.name}. We are still interested, so it goes into the state.`, m: [['server', 'state', i.name], ['active', 'state', 'ok']], s: { server: 'done', state: i.name } },
        { l: 11, t: 'New state, new drawing. Now there is a user, so the greeting appears.', m: ['state', 'screen', i.name], s: { screen: `Hello, ${i.name}` } },
        { l: 8, t: 'If the person had left earlier, the cleanup would have set active to false, and the late answer would have been ignored.' },
      ],
    },
    deep: [
      ['What does active do?', 'Imagine that the person opens user 1 and then quickly user 2. If the answer for user 1 arrives last, it would replace user 2. With `active`, the old effect ignores its answer.'],
      ['How do I handle errors?', 'Add `.catch(e => setError(e))`, and also check `response.ok`. `fetch` does not fail by itself when the server answers “not found”.'],
      ['Can I make the effect function async?', 'No, because an effect may only give back a cleanup function. Write an async function inside the effect and call it.'],
      ['Do teams write this by hand each time?', 'Rarely. They use TanStack Query or the tools of their framework. These also remember answers, try again and refresh. This app has TanStack Query ready for its own server.'],
      ['When should I load the data?', 'If it is needed as soon as the component appears, use an effect or a tool. If it is needed after a click, do it in the click function.'],
    ],
    daily: {
      uses: [['Profile pages', 'Load the person with the id from the address.'], ['Search', 'Send a request after the person has stopped typing.'], ['Weather', 'Ask again every ten minutes.']],
      code: `// the same thing with TanStack Query
import { useQuery } from "@tanstack/react-query";

function Profile({ id }) {
  const { data, isPending, error } = useQuery({
    queryKey: ["user", id],
    queryFn: () => fetch("/api/users/" + id).then(r => r.json()),
  });

  if (isPending) return <p>Loading</p>;
  if (error) return <p>Could not load the profile.</p>;
  return <h1>{data.name}</h1>;
}`,
    },
    why: 'People judge an app by how it behaves when the internet is slow. An app that says what it is doing feels reliable.',
    traps: [['Forgetting the empty list', 'The answer changes the state, the component draws again, and a new request is sent, without end.'], ['Using the data before it is there', '`user.name` gives an error while user is null. First check, then use.']],
    practice: {
      task: "Load the quote with `getQuote()`. Show `Loading` while waiting, then the quote in a `p`. If it fails, show `Could not load`.",
      starter: `import { useState, useEffect } from "react";

let works = true;
const getQuote = () => new Promise((done, fail) =>
  setTimeout(() => works ? done("Practice every day") : fail(new Error("no")), 100));

export default function App() {
  return <p>Loading</p>;
}`,
      hint: 'Use two states: quote and failed. In the effect: getQuote().then(setQuote, () => setFailed(true)).',
      solution: `import { useState, useEffect } from "react";

let works = true;
const getQuote = () => new Promise((done, fail) =>
  setTimeout(() => works ? done("Practice every day") : fail(new Error("no")), 100));

export default function App() {
  const [quote, setQuote] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    getQuote()
      .then(q => { if (active) setQuote(q); })
      .catch(() => { if (active) setFailed(true); });
    return () => { active = false; };
  }, []);

  if (failed) return <p>Could not load</p>;
  if (!quote) return <p>Loading</p>;
  return <p>{quote}</p>;
}`,
      tests: [['It shows Loading first', '(await render(<App />)).text === "Loading"'], ['Then it shows the quote', '(async () => { works = true; const s = await render(<App />); await wait(180); return s.text === "Practice every day" })()'], ['A failure shows a message', '(async () => { works = false; const s = await render(<App />); await wait(180); works = true; return s.text === "Could not load" })()']],
    },
  },
  {
    id: 'react-custom-hooks', title: 'Custom hooks', min: 15,
    line: 'Put logic you use often into your own hook.',
    def: 'A custom hook is a function that you write yourself, whose name begins with use and which uses other hooks inside. With it, several components can use the same logic.',
    simple: ['A component lets you use a piece of the screen again. A custom hook lets you use a piece of thinking again.', 'You take the state and the functions that belong together and move them into a function such as `useToggle`. Each component that calls it gets its own state.'],
    need: 'If three components all open and close something, you would write the same lines three times. With a hook you write them once and give them a good name.',
    like: ['A coffee machine for every office', 'Each office has its own machine with its own coffee. But nobody had to invent the machine again. The hook is the design of the machine.'],
    example: [['function useCounter(start) {', 'Our own hook. It gets a start value.'], ['  const [n, setN] = useState(start);', 'Inside, it uses a normal hook.'], ['  const up = () => setN(n + 1);', 'A function that adds one.'], ['  return { n, up };', 'Give back what the component needs.'], ['}', 'The end of the hook.'], ['function App() {', 'A component.'], ['  const lives = useCounter(3);', 'Use the hook. It starts at 3.'], ['  return <button onClick={lives.up}>{lives.n} lives</button>;', 'Use what it gave back.'], ['}', 'The end of the component.']],
    out: ['3 lives'],
    words: [['hook', 'A function that gives a component a special ability. The name begins with use.'], ['custom hook', 'A hook that you write yourself.'], ['logic', 'The thinking part of the code: what is remembered and how it changes.'], ['rules of hooks', 'Call hooks only at the top of a component or of another hook.']],
    remember: 'Components share the screen, and hooks share the logic.',
    flow: {
      inputs: { a: ['Menu starts', 'false', ['false', 'true']], b: ['Dark starts', 'true', ['true', 'false']] },
      code: i => `function useToggle(start) {
  const [on, setOn] = useState(start);
  const flip = () => setOn(!on);
  return [on, flip];
}
function App() {
  const [menu, flipMenu] = useToggle(${i.a});
  const [dark, flipDark] = useToggle(${i.b});
  return (
    <div>
      <button onClick={flipMenu}>Menu {menu ? "open" : "closed"}</button>
      <button onClick={flipDark}>Dark {dark ? "on" : "off"}</button>
    </div>
  );
}`,
      nodes: { hook: 'useToggle (one function)', s1: 'State of menu', s2: 'State of dark', screen: 'Screen' }, act: () => [['click', 0]],
      steps: i => {
        const a = i.a === 'true', b = i.b === 'true', M = x => `Menu ${x ? 'open' : 'closed'}`, D = `Dark ${b ? 'on' : 'off'}`;
        return [
          { l: 1, t: 'The hook is written once.', m: ['code', 'hook', 'ƒ'], s: { hook: 'ƒ useToggle' } },
          { l: 7, t: 'App calls it for the menu. React creates a state for this call.', m: ['hook', 's1', i.a], s: { s1: i.a } },
          { l: 8, t: 'App calls it again for dark mode. React creates a second, separate state.', m: ['hook', 's2', i.b], s: { s2: i.b }, ask: ['Do menu and dark share their state?', 'No, each call has its own', 'Yes, it is the same hook', 'Only after a click'] },
          { l: 10, t: 'Both values appear on the screen.', m: [['s1', 'screen', i.a], ['s2', 'screen', i.b]], s: { screen: [M(a), D] } },
          { l: 3, t: 'A click on the first button. Only the state of the menu is switched.', m: ['screen', 's1', `${!a}`], s: { s1: `${!a}` } },
          { l: 11, t: 'The menu text changes. Dark mode stays as it was. The thinking is shared, the memory is not.', m: ['s1', 'screen', `${!a}`], s: { screen: [M(!a), D] } },
        ];
      },
    },
    deep: [
      ['Why must the name begin with use?', 'It tells people and tools that the rules of hooks apply. Without it, your editor cannot warn you when you use the hook in the wrong place.'],
      ['What are the rules of hooks?', 'Call them at the top of a component or a hook. Never inside `if`, loops or after an early `return`. React recognises them by their order.'],
      ['Do two components with the same hook share data?', 'No. Each call has its own state. To share data, lift the state up or use context.'],
      ['When should I write one?', 'When you copy state and effects for the second time, or when a component has so much logic that you can no longer see the screen part.'],
      ['What may a hook give back?', 'Whatever is practical: one value, a list like `useState`, or an object with names. An object is easier to read when there are many things.'],
    ],
    daily: {
      uses: [['useLocalStorage', 'State that is still there after a reload.'], ['useDebounce', 'A value that follows only after a short pause.'], ['useOnline', 'Tells you whether there is an internet connection.']],
      code: `function useOnline() {
  const [online, setOnline] = useState(navigator.onLine);

  useEffect(() => {
    const update = () => setOnline(navigator.onLine);
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    return () => {
      window.removeEventListener("online", update);
      window.removeEventListener("offline", update);
    };
  }, []);

  return online;
}

// in a component
const online = useOnline();`,
    },
    why: 'Good hooks make components short and easy to read. Many popular React tools are simply collections of good hooks.',
    traps: [['Calling a hook inside an if', 'The order changes, and React mixes up the states. Call the hook always, and use the `if` afterwards.'], ['Making a hook for a simple function', 'If there is no hook inside, it is a normal function. Give it a normal name.']],
    practice: {
      task: "Write the hook `useList(start)`. It gives back an object with `items`, `add(text)` and `clear()`. The component `App` already uses it.",
      starter: `import { useState } from "react";

function useList(start) {

  return { items: [], add: () => {}, clear: () => {} };
}

export default function App() {
  const shopping = useList(["Milk"]);
  return (
    <div>
      <button onClick={() => shopping.add("Eggs")}>Add eggs</button>
      <button onClick={shopping.clear}>Clear</button>
      <p>{shopping.items.join(", ") || "Nothing"}</p>
    </div>
  );
}`,
      hint: 'Inside: const [items, setItems] = useState(start). Then add uses setItems([...items, text]).',
      solution: `import { useState } from "react";

function useList(start) {
  const [items, setItems] = useState(start);
  const add = (text) => setItems(old => [...old, text]);
  const clear = () => setItems([]);
  return { items, add, clear };
}

export default function App() {
  const shopping = useList(["Milk"]);
  return (
    <div>
      <button onClick={() => shopping.add("Eggs")}>Add eggs</button>
      <button onClick={shopping.clear}>Clear</button>
      <p>{shopping.items.join(", ") || "Nothing"}</p>
    </div>
  );
}`,
      tests: [['It starts with the given list', '(await render(<App />)).has("Milk")'], ['add puts an item at the end', '(async () => { const s = await render(<App />); await s.click("Add eggs"); return s.has("Milk, Eggs") })()'], ['clear empties the list', '(async () => { const s = await render(<App />); await s.click("Add eggs"); await s.click("Clear"); return s.has("Nothing") })()'], ['Two components have separate lists', '(async () => { const A = () => { const l = useList(["x"]); return <button onClick={() => l.add("y")}>{l.items.join("")}</button> }; const s = await render(<div><A /><A /></div>); await s.click(s.all("button")[0]); return eq(s.leaves, ["xy", "x"]) })()']],
    },
  },
];
