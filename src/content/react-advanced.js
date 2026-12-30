const q = JSON.stringify;

export default [
  {
    id: 'react-rendering', title: 'How React updates the screen', min: 17,
    line: 'React compares two descriptions and changes only what is different.',
    def: 'An update in React has two parts. First React runs your components to get a new description of the screen. This is called rendering. Then it compares it with the old description and changes only the differences on the page. This is called committing.',
    simple: ['When state changes, React runs that component again, and also the components inside it. This gives a new description of the screen.', 'A description is only a small object, so this is quick. Changing the real page is slower.', 'That is why React first compares old and new, like two versions of a text, and then changes only the places that are different.'],
    need: 'When you know these two parts, you understand why a component runs although nothing in it changed, why that is usually no problem, and where to look when an app is slow.',
    like: ['Correcting a printed form', 'You fill in a new form on paper and lay it over the old one. Only one box is different, so in the big register you change only that box. You don’t write the whole register again.'],
    example: [['function Title() { return <h1>Shop</h1>; }', 'A component that always shows the same.'], ['function App() {', 'The parent.'], ['  const [n, setN] = useState(0);', 'A number that can change.'], ['  return (', 'Give back…'], ['    <div>', '…a box.'], ['      <Title />', 'Runs again when n changes, but the result is the same, so the page is not touched.'], ['      <button onClick={() => setN(n + 1)}>{n}</button>', 'Only this number is changed on the page.'], ['    </div>', 'The end of the box.'], ['  );', 'The end of the description.'], ['}', 'The end of the component.']],
    out: ['Shop', '0'],
    words: [['render', 'React runs your component to get a description.'], ['commit', 'React changes the real page.'], ['virtual DOM', 'A common name for the description of the screen that React keeps in memory.'], ['reconciliation', 'The official word for comparing the old and the new description.']],
    remember: 'Running a component is cheap. React touches the page only where something is different.',
    flow: {
      inputs: { n: ['Clicks', 1, 1, 3] },
      code: () => `function Price({ value }) {
  console.log("Price runs");
  return <b>{value}</b>;
}
function App() {
  const [n, setN] = useState(1);
  console.log("App runs");
  return (
    <div>
      <button onClick={() => setN(n + 1)}>Add</button>
      <h1>Shop</h1>
      <Price value={n * 10} />
    </div>
  );
}`,
      nodes: { old: 'Old description', neu: 'New description', diff: 'Differences', screen: 'Screen' }, act: i => Array(i.n).fill(['click', 'Add']),
      steps: i => {
        const d = v => ['button: Add', 'h1: Shop', `b: ${v}`], sc = v => ['Add', 'Shop', `${v}`];
        const s = [
          { l: 7, t: 'The first time. React runs App…', m: ['code', 'neu', 'App'], s: { old: 'nothing', neu: ['button: Add', 'h1: Shop', 'Price: ?'] }, o: 'App runs' },
          { l: 2, t: '…and then Price, because App uses it. Now the description is complete.', m: ['code', 'neu', 10], s: { neu: d(10) }, o: 'Price runs' },
          { l: 8, t: 'There was nothing before, so everything is new. React creates all of it on the page.', m: [['neu', 'diff', 'all'], ['diff', 'screen', 'all']], s: { diff: 'everything is new', screen: sc(10) } },
        ];
        for (let k = 1; k <= i.n; k++) {
          const v = (k + 1) * 10;
          s.push({ l: 7, t: 'A click changes the state. The last description becomes the old one, and App runs again.', m: ['screen', 'old', 'click'], s: { old: d(v - 10), neu: ['button: Add', 'h1: Shop', 'Price: ?'], diff: '…' }, o: 'App runs' });
          s.push({ l: 2, t: 'Price is inside App, so it runs too.', m: ['code', 'neu', v], s: { neu: d(v) }, o: 'Price runs' });
          s.push({ l: 12, t: 'React compares both descriptions, line by line. The button and the heading are the same.', m: [['old', 'diff', v - 10], ['neu', 'diff', v]], s: { diff: `b: ${v - 10} → ${v}` }, ...(k === 1 ? { ask: ['What will React change on the page?', 'Only the number', 'Everything in the box', 'The heading and the number'] } : {}) });
          s.push({ l: 3, t: 'Only this one text is changed on the real page.', m: ['diff', 'screen', v], s: { screen: sc(v) } });
        }
        return s;
      },
    },
    deep: [
      ['When does a component run again?', 'In three cases: its own state has changed, its parent has run again, or a context it uses has changed. New props alone are not a separate reason. They come because the parent ran.'],
      ['How does React know that something is “the same” component?', 'By its place and its type. If the same component is in the same place, its state is kept. If there is a different component or another `key`, React starts from the beginning.'],
      ['How can I reset a component on purpose?', 'Give it a different `key`. `<Form key={user.id} />` starts with empty fields for each new person.'],
      ['What if I call three set functions in one click?', 'React collects them and draws only once at the end. This is called batching.'],
      ['How do I see what is slow?', 'Install the React Developer Tools for your browser and open the Profiler. It shows which components ran and how long each one took. Measure first, then improve.'],
    ],
    daily: {
      uses: [['Finding slow pages', 'The Profiler shows which component takes the most time.'], ['Switching users', 'A new `key` clears an old form.'], ['Explaining bugs', '“Why does this run twice?” now has a clear answer.']],
      code: `function Chat({ person }) {
  // without the key, the text you typed for Asha
  // would still be there when you switch to Ravi
  return <MessageBox key={person.id} person={person} />;
}`,
    },
    why: 'This is the model behind everything else in React. People who have it in their head find problems quickly. The others try things until it works.',
    traps: [['Being afraid of every extra run', 'Running a component is usually very quick. Improve only what you have measured.'], ['Making a component inside another component', 'It is a new type each time, so React throws the old one away, together with its state.']],
    practice: {
      task: "When the person switches between users, the note field must start empty for each user. Fix it with one small change in `App`.",
      starter: `import { useState } from "react";

function Note({ user }) {
  const [text, setText] = useState("");
  return (
    <div>
      <p>Note for {user}</p>
      <input placeholder="Note" value={text}
        onChange={e => setText(e.target.value)} />
    </div>
  );
}

export default function App() {
  const [user, setUser] = useState("Asha");
  return (
    <div>
      <button onClick={() => setUser("Asha")}>Asha</button>
      <button onClick={() => setUser("Ravi")}>Ravi</button>
      <Note user={user} />
    </div>
  );
}`,
      hint: 'React keeps the state because the same component is in the same place. A different key tells it to start again.',
      solution: `import { useState } from "react";

function Note({ user }) {
  const [text, setText] = useState("");
  return (
    <div>
      <p>Note for {user}</p>
      <input placeholder="Note" value={text}
        onChange={e => setText(e.target.value)} />
    </div>
  );
}

export default function App() {
  const [user, setUser] = useState("Asha");
  return (
    <div>
      <button onClick={() => setUser("Asha")}>Asha</button>
      <button onClick={() => setUser("Ravi")}>Ravi</button>
      <Note key={user} user={user} />
    </div>
  );
}`,
      tests: [['The field is empty after switching', '(async () => { const s = await render(<App />); await s.type("Note", "hello"); await s.click("Ravi"); return s.has("Note for Ravi") && s.find("Note").value === "" })()'], ['Typing still works', '(async () => { const s = await render(<App />); await s.type("Note", "hello"); return s.find("Note").value === "hello" })()'], ['It is solved with a key', '/<Note[^>]*key=/.test(source)']],
    },
  },
  {
    id: 'react-memo', title: 'Skipping work', min: 17,
    line: 'Tell React when it can use the last result again.',
    def: 'Memoization in React means using an earlier result again when nothing has changed. memo does this for a component, useMemo for a calculated value and useCallback for a function.',
    simple: ['Normally, when a parent runs, all components inside it run as well. For most apps that is fine.', 'But if one of them is slow, you can wrap it in `memo`. Then React first looks at its props. If they are the same as before, it uses the last result and does not run the component.', '“The same” means the same address. An object or function that you make new in each run is never the same. That is what `useMemo` and `useCallback` are for: they keep the old one.'],
    need: 'If a list with thousands of rows runs again for each letter you type in a field, typing feels slow. With memo, the list is left alone.',
    like: ['Yesterday’s report', 'Your boss asks for the report again. You look: have the numbers changed? No. So you hand over the same report and don’t write a new one.'],
    example: [['const Big = memo(function Big({ size }) {', 'A component that runs again only when size changes.'], ['  return <p>Big list of {size}</p>;', 'Imagine that this is a lot of work.'], ['});', 'The end of Big.'], ['function App() {', 'The parent.'], ['  const [text, setText] = useState("");', 'Changes with each letter.'], ['  return (', 'Give back…'], ['    <div>', '…a box.'], ['      <input value={text} onChange={e => setText(e.target.value)} />', 'Typing makes App run again.'], ['      <Big size={500} />', 'size stays 500, so Big is skipped.'], ['    </div>', 'The end of the box.'], ['  );', 'The end of the description.'], ['}', 'The end of the component.']],
    out: ['Big list of 500'],
    words: [['memo', 'Wrap a component, so it is skipped when its props are the same.'], ['useMemo', 'Keep the result of a calculation until its inputs change.'], ['useCallback', 'Keep the same function until its inputs change.'], ['React Compiler', 'A tool that adds these for you when it builds your project.']],
    remember: 'Same props, same result: skip it. But measure before you use it.',
    flow: {
      inputs: { mode: ['The list is made', 'outside App', ['outside App', 'inside App']] },
      code: i => i.mode === 'outside App' ? `const List = memo(function List({ items }) {
  console.log("List runs");
  return <p>{items.length} items</p>;
});
const items = ["a", "b"];
function App() {
  const [n, setN] = useState(0);
  console.log("App runs");

  return (
    <div>
      <button onClick={() => setN(n + 1)}>{n}</button>
      <List items={items} />
    </div>
  );
}` : `const List = memo(function List({ items }) {
  console.log("List runs");
  return <p>{items.length} items</p>;
});

function App() {
  const [n, setN] = useState(0);
  console.log("App runs");
  const items = ["a", "b"];
  return (
    <div>
      <button onClick={() => setN(n + 1)}>{n}</button>
      <List items={items} />
    </div>
  );
}`,
      nodes: { state: 'State: n', items: 'items', memo: 'memo compares', screen: 'Screen' }, act: () => [['click', 'button']],
      steps: i => {
        const out = i.mode === 'outside App', L = out ? 5 : 9;
        const s = [
          ...(out ? [{ l: 5, t: 'The list is made once, outside the component. Its address is #A1.', m: ['code', 'items', '#A1'], s: { items: 'at #A1' } }] : []),
          { l: 8, t: 'App runs for the first time.', m: ['code', 'state', 0], s: { state: '0' }, o: 'App runs' },
          ...(out ? [] : [{ l: 9, t: 'Here, the list is made inside App. Its address is #A1.', m: ['code', 'items', '#A1'], s: { items: 'at #A1' } }]),
          { l: 2, t: 'List has never run before, so it has to run. memo remembers which props it got.', m: ['items', 'memo', '#A1'], s: { memo: 'remembers #A1', screen: ['0', '2 items'] }, o: 'List runs' },
          { l: 12, t: 'A click changes n, so App runs again.', m: ['screen', 'state', 1], s: { state: '1' }, o: 'App runs' },
        ];
        if (out) s.push({ l: 13, t: 'memo compares the props. The list still has the address #A1. It is the same.', m: ['items', 'memo', '#A1'], s: { memo: '#A1 = #A1: skip' }, ask: ['Will List run again?', 'No', 'Yes', 'Only after two clicks'] },
          { l: 13, t: 'So List is skipped, and its last result is used. Try “inside App” above and compare.', m: ['state', 'screen', 1], s: { screen: ['1', '2 items'] } });
        else s.push({ l: L, t: 'This line runs again and makes a new list. It looks the same, but it has a new address.', m: ['code', 'items', '#B2'], s: { items: 'at #B2' } },
          { l: 2, t: 'memo compares: #A1 and #B2 are different. So List runs again, although nothing looks different. useMemo would keep the old list.', m: ['items', 'memo', '#B2'], s: { memo: '#A1 ≠ #B2: run', screen: ['1', '2 items'] }, o: 'List runs', ask: ['Will List run again?', 'Yes, the address is new', 'No, the contents are the same', 'No, memo stops it always'] });
        return s;
      },
    },
    deep: [
      ['Should I use memo everywhere?', 'No. Comparing costs a little too, and the code becomes harder to read. Use it for components that are slow and often get the same props.'],
      ['When do I need useCallback?', 'When you hand a function to a component wrapped in `memo`. Otherwise the function is new in each run, and memo is useless.'],
      ['When do I need useMemo?', 'For slow calculations, such as sorting thousands of rows, and for objects or lists that you hand to a component wrapped in `memo`.'],
      ['Is there something better?', 'Often, yes. Move the state down to where it is needed, or hand components over as `children`. Then less has to run in the first place.'],
      ['What does the React Compiler do?', 'It adds this kind of remembering while your project is being built. If your project uses it, you rarely write `memo` yourself. You should still know what it does.'],
    ],
    daily: {
      uses: [['Long tables', 'Rows that have not changed are skipped.'], ['Charts', 'Drawing a chart again is slow, so do it only for new data.'], ['Search', 'Filter a large list only when the text or the list changes.']],
      code: `function Shop({ products }) {
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);

  // runs again only when products or search change
  const found = useMemo(
    () => products.filter(p => p.name.includes(search)),
    [products, search]
  );

  // stays the same function, so memo(ProductList) works
  const add = useCallback(
    p => setCart(c => [...c, p]), []
  );

  return <ProductList products={found} onAdd={add} />;
}`,
    },
    why: 'Speed matters on cheap phones. If you know these tools and also know when not to use them, you can make an app fast without making it complicated.',
    traps: [['Handing a new object to a memo component', '`<List style={{ color: "red" }} />` makes a new object each time, so nothing is skipped.'], ['Leaving something out of the list', '`useMemo` then gives you an old result. Put everything you use into the list.']],
    practice: {
      task: "`Row` is wrapped in `memo`, but both rows still run after each click, because `remove` is a new function every time. Use `useCallback`, so that clicking `Count` does not run the rows again.",
      starter: `import { useState, useCallback, memo } from "react";

const runs = [];
const Row = memo(function Row({ name, onRemove }) {
  runs.push(name);
  return <button onClick={() => onRemove(name)}>{name}</button>;
});

export default function App() {
  const [names, setNames] = useState(["Asha", "Ravi"]);
  const [n, setN] = useState(0);

  const remove = (name) => setNames(names.filter(x => x !== name));

  return (
    <div>
      <button onClick={() => setN(n + 1)}>Count</button>
      <p>{n}</p>
      {names.map(name => <Row key={name} name={name} onRemove={remove} />)}
    </div>
  );
}`,
      hint: 'If you write setNames(old => old.filter(…)), the function needs nothing from outside, and its list can be empty.',
      solution: `import { useState, useCallback, memo } from "react";

const runs = [];
const Row = memo(function Row({ name, onRemove }) {
  runs.push(name);
  return <button onClick={() => onRemove(name)}>{name}</button>;
});

export default function App() {
  const [names, setNames] = useState(["Asha", "Ravi"]);
  const [n, setN] = useState(0);

  const remove = useCallback((name) => {
    setNames(old => old.filter(x => x !== name));
  }, []);

  return (
    <div>
      <button onClick={() => setN(n + 1)}>Count</button>
      <p>{n}</p>
      {names.map(name => <Row key={name} name={name} onRemove={remove} />)}
    </div>
  );
}`,
      tests: [['Clicking Count does not run the rows', '(async () => { const s = await render(<App />); runs.length = 0; await s.click("Count"); await s.click("Count"); return s.has("2") && runs.length === 0 })()'], ['Removing still works', '(async () => { const s = await render(<App />); await s.click("Asha"); return !s.has("Asha") && s.has("Ravi") })()'], ['Removing both works', '(async () => { const s = await render(<App />); await s.click("Asha"); await s.click("Ravi"); return !s.has("Asha") && !s.has("Ravi") })()']],
    },
  },
  {
    id: 'react-context', title: 'Context', min: 15,
    line: 'Hand a value to all components below, without passing it by hand.',
    def: 'Context makes a value available to every component inside a certain part of your app, without handing it down through each level as a prop.',
    simple: ['Props go from parent to child, one level at a time. If the value is needed ten levels below, all components in between have to pass it on, although they don’t need it.', 'With context, you put the value in once at the top. Any component below can ask for it directly.', 'There are three steps: make the context, provide a value, and read it.'],
    need: 'Some things are needed almost everywhere: the language, the colours, who is signed in. Passing them through every component by hand is tiring and easy to forget.',
    like: ['A radio station', 'The station sends once. Every radio in the area can receive it. Nobody carries the news from house to house.'],
    example: [['const Lang = createContext("English");', 'Make a channel. English is used if nobody sends anything.'], ['function Label() {', 'A component somewhere deep in the app.'], ['  const lang = useContext(Lang);', 'Listen to the channel.'], ['  return <p>Language: {lang}</p>;', 'Use the value.'], ['}', 'The end of Label.'], ['function App() {', 'The top of the app.'], ['  return <Lang value="Hindi"><Label /></Lang>;', 'Send Hindi to everything inside.'], ['}', 'The end of App.']],
    out: ['Language: Hindi'],
    words: [['createContext', 'Makes a new channel.'], ['provider', 'The tag that sends the value to everything inside it.'], ['useContext', 'Reads the value from the closest provider above.'], ['prop drilling', 'Handing a prop through many levels that don’t need it.']],
    remember: 'Provide it once at the top, and read it anywhere below.',
    flow: {
      inputs: { c: ['Change to', 'blue'] },
      code: i => `const Theme = createContext("light");
function Label() {
  const theme = useContext(Theme);
  return <p>Label is {theme}</p>;
}
function Toolbar() {
  console.log("Toolbar runs");
  return <Label />;
}
const toolbar = <Toolbar />;
function App() {
  const [theme, setTheme] = useState("dark");
  return (
    <Theme value={theme}>
      <button onClick={() => setTheme(${q(i.c)})}>Change</button>
      {toolbar}
    </Theme>
  );
}`,
      nodes: { app: 'App keeps theme', ctx: 'Theme channel', bar: 'Toolbar (in between)', screen: 'Screen' }, act: () => [['click', 'Change']],
      steps: i => [
        { l: 1, t: 'A channel is made. light would be used if nobody sends anything.', m: ['code', 'ctx', 'light'], s: { ctx: 'default: light' } },
        { l: 14, t: 'App sends its theme, dark, on the channel. Everything inside the tag can receive it.', m: [['code', 'app', 'dark'], ['app', 'ctx', 'dark']], s: { app: 'dark', ctx: 'sending: dark' } },
        { l: 7, t: 'Toolbar is in between. It gets no theme prop, and it doesn’t need one.', m: ['code', 'bar', 'run'], s: { bar: 'knows nothing about it' }, o: 'Toolbar runs' },
        { l: 3, t: 'Label asks for the value directly. React looks upwards and finds the closest provider.', m: ['ctx', 'screen', 'dark'], s: { screen: ['Change', 'Label is dark'] }, ask: ['Who gave the theme to Label?', 'The channel, directly', 'Toolbar, as a prop', 'The browser'] },
        { l: 15, t: `A click. App changes its state to ${i.c} and sends the new value.`, m: [['screen', 'app', i.c], ['app', 'ctx', i.c]], s: { app: i.c, ctx: `sending: ${i.c}` } },
        { l: 4, t: 'React runs each component that reads this channel. Toolbar is skipped here, because its tag was made once outside App.', m: ['ctx', 'screen', i.c], s: { screen: ['Change', `Label is ${i.c}`] } },
      ],
    },
    deep: [
      ['Is context the same as state?', 'No. Context only carries a value. The value itself usually comes from `useState` in the component at the top.'],
      ['How can a component below change the value?', 'Send a function along: `value={{ theme, setTheme }}`. Then any component below can call it.'],
      ['When should I not use it?', 'If only two levels are in between, props are clearer. You can see where a value comes from.'],
      ['Can it make my app slow?', 'Yes, if you put everything into one context. When the value changes, all components that read it run again. Make separate contexts for things that change separately.'],
      ['Is it a replacement for Zustand or Redux?', 'For values that change rarely, such as language or colours, context is enough. For lots of data that changes often, a tool such as Zustand is better, because each component listens only to the part it needs.'],
    ],
    daily: {
      uses: [['Language', 'All texts know which language to use.'], ['Signed-in user', 'The header, the menu and the profile all read it.'], ['Dark mode', 'One switch, the whole app follows.']],
      code: `const UserContext = createContext(null);

export function UserProvider({ children }) {
  const [user, setUser] = useState(null);
  return (
    <UserContext value={{ user, setUser }}>
      {children}
    </UserContext>
  );
}

// a small hook makes it nice to use
export function useUser() {
  const value = useContext(UserContext);
  if (!value) throw new Error("useUser needs a UserProvider");
  return value;
}`,
    },
    why: 'In larger apps, context keeps the code clean. Many React tools you install use it as well. When you see a Provider tag, you now know what it does.',
    traps: [['Reading outside the provider', 'You get the default value and wonder why nothing changes. Check whether the component is really inside the tag.'], ['Using context for everything', 'Components that depend on many contexts are hard to use somewhere else. Try props first.']],
    practice: {
      task: "`Price` needs the currency, but `Shop` and `Card` should not pass it on. Make a `Currency` context, provide the value from `App`, and read it in `Price`. A click on `Switch` changes between `₹` and `$`.",
      starter: `import { useState, createContext, useContext } from "react";

function Price({ amount }) {
  return <p>?{amount}</p>;
}
function Card() {
  return <Price amount={50} />;
}
function Shop() {
  return <Card />;
}

export default function App() {
  const [currency, setCurrency] = useState("₹");
  return (
    <div>
      <button onClick={() => setCurrency(currency === "₹" ? "$" : "₹")}>
        Switch
      </button>
      <Shop />
    </div>
  );
}`,
      hint: 'const Currency = createContext("₹"); Put <Currency value={currency}> around <Shop />, and use useContext(Currency) in Price.',
      solution: `import { useState, createContext, useContext } from "react";

const Currency = createContext("₹");

function Price({ amount }) {
  const currency = useContext(Currency);
  return <p>{currency}{amount}</p>;
}
function Card() {
  return <Price amount={50} />;
}
function Shop() {
  return <Card />;
}

export default function App() {
  const [currency, setCurrency] = useState("₹");
  return (
    <div>
      <button onClick={() => setCurrency(currency === "₹" ? "$" : "₹")}>
        Switch
      </button>
      <Currency value={currency}>
        <Shop />
      </Currency>
    </div>
  );
}`,
      tests: [['It starts with ₹50', '(await render(<App />)).has("₹50")'], ['Switch changes it to $50', '(async () => { const s = await render(<App />); await s.click("Switch"); return s.has("$50") })()'], ['And back again', '(async () => { const s = await render(<App />); await s.click("Switch"); await s.click("Switch"); return s.has("₹50") })()'], ['Shop and Card stay without props', '/function Shop\\(\\)/.test(source) && /function Card\\(\\)/.test(source) && /useContext|use\\(/.test(source)']],
    },
  },
  {
    id: 'react-reducer', title: 'useReducer', min: 16,
    line: 'Keep all the rules for changing state in one place.',
    def: 'A reducer is a function that gets the current state and a description of what happened, and gives back the new state. useReducer connects such a function to your component.',
    simple: ['With `useState`, the rules for changing something are spread over many click functions.', 'With `useReducer`, a button only says what happened: “the person added an item”. This message is called an action. One function, the reducer, knows all the rules and decides what the new state is.'],
    need: 'When state has many parts that belong together, it is easy to forget to change one of them. With all rules in one function, you can read them in one place and test them easily.',
    like: ['A bank clerk', 'You don’t go into the safe yourself. You hand over a slip: “put in 500”. The clerk checks it, follows the rules and writes the new balance. The slip is the action, and the clerk is the reducer.'],
    example: [['function reducer(state, action) {', 'Gets the current state and what happened.'], ['  if (action === "up") return state + 1;', 'Was it “up”? The new state is one more.'], ['  if (action === "reset") return 0;', 'Was it “reset”? The new state is 0.'], ['  return state;', 'Something unknown? Change nothing.'], ['}', 'The end of the rules.'], ['function App() {', 'A component.'], ['  const [n, dispatch] = useReducer(reducer, 5);', 'Connect the rules. Begin with 5.'], ['  return <button onClick={() => dispatch("up")}>{n}</button>;', 'On a click, only say what happened.'], ['}', 'The end of the component.']],
    out: ['5'],
    words: [['reducer', 'The function with all the rules.'], ['action', 'A description of what happened, often an object with a type.'], ['dispatch', 'Sends an action to the reducer.'], ['type', 'The name of the action, such as "add".'], ['payload', 'More information in an action, such as which item.']],
    remember: 'The button says what happened, and the reducer decides what changes.',
    flow: {
      inputs: { n: ['Clicks on Add', 2, 1, 4], price: ['Price', 50, 1, 500] },
      code: i => `function reducer(cart, action) {
  if (action.type === "add")
    return { count: cart.count + 1, total: cart.total + action.price };
  if (action.type === "clear") return { count: 0, total: 0 };
  return cart;
}
function App() {
  const [cart, dispatch] = useReducer(reducer, { count: 0, total: 0 });
  return (
    <div>
      <button onClick={() => dispatch({ type: "add", price: ${i.price} })}>Add</button>
      <button onClick={() => dispatch({ type: "clear" })}>Clear</button>
      <p>{cart.count} items, ₹{cart.total}</p>
    </div>
  );
}`,
      nodes: { state: 'State: cart', action: 'Action', red: 'Reducer', screen: 'Screen' }, act: i => [...Array(i.n).fill(['click', 'Add']), ['click', 'Clear']],
      steps: i => {
        const S = (c, t) => ['Add', 'Clear', `${c} items, ₹${t}`], C = (c, t) => [`count: ${c}`, `total: ${t}`];
        const s = [
          { l: 8, t: 'The cart starts empty. React connects it with our rules.', m: ['code', 'state', 'empty'], s: { state: C(0, 0), red: 'waiting' } },
          { l: 13, t: 'The screen shows the cart.', m: ['state', 'screen', 0], s: { screen: S(0, 0) } },
        ];
        for (let k = 1; k <= i.n; k++) {
          s.push({ l: 11, t: 'A click on Add. The button does not calculate anything. It only sends a message.', m: ['screen', 'action', 'add'], s: { action: ['type: add', `price: ${i.price}`] }, ...(k === 1 ? { ask: ['Who works out the new total?', 'The reducer', 'The button', 'The browser'] } : {}) });
          s.push({ l: 3, t: 'The reducer gets the current cart and the message, and gives back a new cart. Count and total change together.', m: [['state', 'red', 'cart'], ['action', 'red', 'add'], ['red', 'state', 'new cart']], s: { state: C(k, k * i.price), action: 'done' } });
          s.push({ l: 13, t: 'New state, so the screen is updated.', m: ['state', 'screen', k], s: { screen: S(k, k * i.price) } });
        }
        s.push({ l: 12, t: 'A click on Clear sends a different message.', m: ['screen', 'action', 'clear'], s: { action: ['type: clear'] } });
        s.push({ l: 4, t: 'Another rule matches. The whole cart starts again from 0.', m: [['action', 'red', 'clear'], ['red', 'state', 'empty']], s: { state: C(0, 0), action: 'done' } });
        s.push({ l: 13, t: 'The screen follows.', m: ['state', 'screen', 0], s: { screen: S(0, 0) } });
        return s;
      },
    },
    deep: [
      ['When should I use it and not useState?', 'When several values change together, when there are many ways to change the state, or when the next state depends on the last one. For a simple switch, `useState` is better.'],
      ['What must a reducer not do?', 'It must not change the old state, send requests, or use random numbers or the time. The same input must always give the same output. Do the other things in the click function, before you dispatch.'],
      ['Why do people use switch?', 'Many write `switch (action.type)` with one case for each action. It does the same as several `if` lines. Use what you find easier to read.'],
      ['How do I test it?', 'It is a normal function, so you need no screen: call `reducer(oldState, action)` and compare the result.'],
      ['Is this the same as Redux?', 'Redux uses the same idea for the whole app. If you understand reducers, you already know the most important part of it.'],
    ],
    daily: {
      uses: [['Shopping carts', 'Add, remove, change the number, use a coupon.'], ['Games', 'Move, score, game over, restart.'], ['Forms with steps', 'Next, back, save.']],
      code: `function reducer(state, action) {
  switch (action.type) {
    case "loading":
      return { status: "loading", data: null, error: null };
    case "success":
      return { status: "success", data: action.data, error: null };
    case "failed":
      return { status: "failed", data: null, error: action.error };
    default:
      return state;
  }
}
// impossible mixes, such as loading and failed
// at the same time, can no longer happen`,
    },
    why: 'Rules in one place are easy to read, to test and to extend. This is why many large React apps manage their data this way.',
    traps: [['Editing the old state', '`state.count++; return state` gives back the same address, so nothing is drawn. Return a new object.'], ['Forgetting the last return', 'For an unknown action, you would give back `undefined`, and the state would be lost.']],
    practice: {
      task: "Write the reducer for a lamp with the state `{ on, level }`. `toggle` switches `on`. `brighter` adds 1 to `level`, up to 5. `dimmer` takes 1 away, down to 1. Unknown actions change nothing. Do not edit the old state.",
      starter: `import { useReducer } from "react";

export function reducer(lamp, action) {
  return lamp;
}

export default function App() {
  const [lamp, dispatch] = useReducer(reducer, { on: false, level: 3 });
  return (
    <div>
      <button onClick={() => dispatch({ type: "toggle" })}>Switch</button>
      <button onClick={() => dispatch({ type: "brighter" })}>Brighter</button>
      <button onClick={() => dispatch({ type: "dimmer" })}>Dimmer</button>
      <p>{lamp.on ? "On, level " + lamp.level : "Off"}</p>
    </div>
  );
}`,
      hint: 'return { ...lamp, level: Math.min(5, lamp.level + 1) } keeps the other facts and never goes above 5.',
      solution: `import { useReducer } from "react";

export function reducer(lamp, action) {
  switch (action.type) {
    case "toggle":
      return { ...lamp, on: !lamp.on };
    case "brighter":
      return { ...lamp, level: Math.min(5, lamp.level + 1) };
    case "dimmer":
      return { ...lamp, level: Math.max(1, lamp.level - 1) };
    default:
      return lamp;
  }
}

export default function App() {
  const [lamp, dispatch] = useReducer(reducer, { on: false, level: 3 });
  return (
    <div>
      <button onClick={() => dispatch({ type: "toggle" })}>Switch</button>
      <button onClick={() => dispatch({ type: "brighter" })}>Brighter</button>
      <button onClick={() => dispatch({ type: "dimmer" })}>Dimmer</button>
      <p>{lamp.on ? "On, level " + lamp.level : "Off"}</p>
    </div>
  );
}`,
      tests: [['toggle switches the lamp and keeps the level', 'eq(reducer({ on: false, level: 3 }, { type: "toggle" }), { on: true, level: 3 })'], ['The level stays between 1 and 5', 'reducer({ on: true, level: 5 }, { type: "brighter" }).level === 5 && reducer({ on: true, level: 1 }, { type: "dimmer" }).level === 1 && reducer({ on: true, level: 2 }, { type: "brighter" }).level === 3'], ['The old state is not changed', '(() => { const old = Object.freeze({ on: false, level: 3 }); const next = reducer(old, { type: "toggle" }); return next !== old && old.on === false })()'], ['The buttons work', '(async () => { const s = await render(<App />); await s.click("Switch"); await s.click("Brighter"); return s.has("On, level 4") })()']],
    },
  },
  {
    id: 'react-errors', title: 'Error boundaries', min: 14,
    line: 'Keep one broken part from taking the whole page down.',
    def: 'An error boundary is a component that catches errors from the components inside it while they are being drawn, and shows something else in their place.',
    simple: ['If a component breaks while it is drawing, React removes the whole app from the page. The person sees a white screen.', 'An error boundary is like a wall around a part of the app. If something breaks inside, only that part is replaced by a message. The rest keeps working.'],
    need: 'In a large app, something will break one day. A broken chat box should not stop a person from paying.',
    like: ['Fuses in a house', 'If the kettle has a fault, the fuse for the kitchen goes out. The light in the other rooms stays on.'],
    example: [['class Safe extends Component {', 'An error boundary has to be a class.'], ['  state = { broken: false };', 'At first, everything is fine.'], ['  static getDerivedStateFromError() {', 'React calls this when something inside breaks.'], ['    return { broken: true };', 'Remember that it is broken.'], ['  }', 'The end of this part.'], ['  render() {', 'What to show.'], ['    if (this.state.broken) return <p>Not available</p>;', 'Broken? Show a message.'], ['    return this.props.children;', 'Otherwise, show what is inside the tag.'], ['  }', 'The end of render.'], ['}', 'The end of Safe.'], ['function Bad() { throw new Error("Oops"); }', 'A component that always breaks.'], ['function App() {', 'The app.'], ['  return <div><h1>Shop</h1><Safe><Bad /></Safe></div>;', 'The wall is around Bad, so Shop is still shown.'], ['}', 'The end of App.']],
    out: ['Shop', 'Not available'],
    words: [['error boundary', 'The wall that catches errors from the components inside.'], ['fallback', 'What is shown in place of the broken part.'], ['class component', 'The older way to write components. Error boundaries still need it.'], ['children', 'What is between the start and the end tag.']],
    remember: 'Build walls around parts of the app, so that one fault stays small.',
    flow: {
      inputs: { user: ['The user is', 'missing', ['missing', 'found']] },
      code: i => `class Safe extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    if (this.state.failed) return <p>Something went wrong</p>;
    return this.props.children;
  }
}
function Profile({ user }) {
  return <p>{user.name}</p>;
}
function App() {
  return (
    <div>
      <h1>My page</h1>
      <Safe><Profile user={${i.user === 'missing' ? 'null' : '{ name: "Asha" }'}} /></Safe>
    </div>
  );
}`,
      nodes: { app: 'App', safe: 'Safe (the wall)', prof: 'Profile', screen: 'Screen' }, act: () => [],
      steps: i => {
        const s = [
          { l: 14, t: 'React starts with App and finds a heading and the wall.', m: ['code', 'app', 'App'], s: { app: 'drawing' } },
          { l: 8, t: 'Nothing has failed so far, so Safe shows what is inside it.', m: ['app', 'safe', 'draw'], s: { safe: 'failed: false' } },
        ];
        if (i.user === 'missing') s.push(
          { l: 12, t: 'Profile wants to read the name, but there is no user. This throws an error.', m: ['safe', 'prof', 'draw'], s: { prof: 'error!' }, ask: ['What will the person see?', 'The heading and a message', 'A white page', 'Only the message'] },
          { l: 3, t: 'The error goes up from Profile. The first wall on the way is Safe, and it catches the error.', m: ['prof', 'safe', 'error'], s: { prof: null, safe: 'failed: true' } },
          { l: 7, t: 'Safe draws again and now shows the message.', m: ['safe', 'screen', 'message'], s: { screen: ['My page', 'Something went wrong'], app: 'fine' } },
          { l: 17, t: 'The heading was outside the wall. It never noticed the error. Choose “found” above to see the normal way.' });
        else s.push(
          { l: 12, t: 'The user exists, so Profile can read the name.', m: ['safe', 'prof', 'draw'], s: { prof: 'name: Asha' }, ask: ['What does the wall do now?', 'Nothing, it lets everything through', 'It shows the message', 'It hides Profile'] },
          { l: 8, t: 'Everything went well. The wall is there, but nobody sees it.', m: [['prof', 'screen', 'Asha'], ['app', 'screen', 'h1']], s: { screen: ['My page', 'Asha'], app: 'fine' } });
        return s;
      },
    },
    deep: [
      ['Which errors does it catch?', 'Errors that happen while components are drawing, and in effects. It does not catch errors in click functions, in timers or in requests. For those, use `try` and `catch`, or store the error in the state.'],
      ['Where should I put the walls?', 'One around the whole app, so that nobody ever sees a white page. Then one around each larger part that can stand alone: the chat, the chart, the comments.'],
      ['How can the person try again?', 'Put a button in the message that sets the state back to “not broken”. Or give the wall a new `key`.'],
      ['Do I have to write the class myself?', 'No. Most teams install the small package `react-error-boundary`. It gives you a ready component with a “try again” function.'],
      ['How do I find out about errors from real users?', 'Add `componentDidCatch(error, info)` and send the error to a service that collects them.'],
    ],
    daily: {
      uses: [['Charts', 'If the data is strange, show “chart not available”.'], ['Comments', 'The article can still be read.'], ['Whole app', 'A friendly page with a button to reload.']],
      code: `import { ErrorBoundary } from "react-error-boundary";

function Dashboard() {
  return (
    <>
      <Header />
      <ErrorBoundary fallback={<p>The chart is not available.</p>}>
        <SalesChart />
      </ErrorBoundary>
      <OrderList />
    </>
  );
}`,
    },
    why: 'Errors happen in every real app. Good teams don’t only try to avoid them. They also plan what the person sees when one happens.',
    traps: [['Expecting it to catch errors from a click', 'The click function runs after the drawing. Use `try` and `catch` there.'], ['Putting only one wall around everything', 'Then one small fault still replaces the whole page. Add smaller walls.']],
    practice: {
      task: "Finish the class `Safe`. When something inside it breaks, it shows the prop `fallback`. Otherwise it shows its `children`. Then put a separate `Safe` around each `Item` in `App`, with the fallback `<p>Not available</p>`.",
      starter: `import { Component } from "react";

export class Safe extends Component {
  state = { failed: false };

  render() {
    return this.props.children;
  }
}

function Item({ product }) {
  return <p>{product.name}</p>;
}

export default function App() {
  const products = [{ name: "Pen" }, null, { name: "Bag" }];
  return (
    <div>
      {products.map((p, i) => (
        <Item key={i} product={p} />
      ))}
    </div>
  );
}`,
      hint: 'Add static getDerivedStateFromError() { return { failed: true }; }. In App, the key moves to <Safe>, because it is now the outermost tag.',
      solution: `import { Component } from "react";

export class Safe extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (this.state.failed) return this.props.fallback;
    return this.props.children;
  }
}

function Item({ product }) {
  return <p>{product.name}</p>;
}

export default function App() {
  const products = [{ name: "Pen" }, null, { name: "Bag" }];
  return (
    <div>
      {products.map((p, i) => (
        <Safe key={i} fallback={<p>Not available</p>}>
          <Item product={p} />
        </Safe>
      ))}
    </div>
  );
}`,
      tests: [['Safe shows its children when all is well', '(await render(<Safe fallback={<i>no</i>}><b>yes</b></Safe>)).text === "yes"'], ['Safe shows the fallback after an error', '(async () => { const Bad = () => { throw new Error("x") }; return (await render(<Safe fallback={<i>no</i>}><Bad /></Safe>)).text === "no" })()'], ['Only the broken item is replaced', 'eq((await render(<App />)).leaves, ["Pen", "Not available", "Bag"])']],
    },
  },
  {
    id: 'react-suspense', title: 'Suspense and lazy loading', min: 15,
    line: 'Load parts of the app only when they are needed.',
    def: 'Lazy loading means that the code for a part of the app is downloaded only when it is needed. Suspense shows something else, such as “Loading”, until that part is ready.',
    simple: ['Normally, a person downloads the code for the whole app before seeing anything, even for pages they never open.', 'With `lazy`, you tell React: get the code for this component only when it is shown for the first time.', 'That takes a moment. So you put `<Suspense>` around it and say what should be shown in the meantime.'],
    need: 'A big app can be several megabytes. On a slow phone connection, that means many seconds of a white page. With lazy loading, the first page appears quickly.',
    like: ['A restaurant with a buffet and a kitchen', 'The simple things are on the buffet and are there immediately. The special dish is cooked only when someone orders it. While you wait, you get some bread.'],
    example: [['const load = () => Promise.resolve({ default: Map });', 'Stands for getting a file. It gives us the component Map.'], ['function Map() { return <p>Here is the map</p>; }', 'A big component.'], ['const LazyMap = lazy(load);', 'Get it only when it is needed.'], ['function App() {', 'The app.'], ['  return (', 'Give back…'], ['    <Suspense fallback={<p>Loading</p>}>', 'Show Loading until everything inside is ready.'], ['      <LazyMap />', 'Used like any other component.'], ['    </Suspense>', 'The end of the waiting area.'], ['  );', 'The end of the description.'], ['}', 'The end of App.']],
    out: ['Here is the map'],
    words: [['lazy', 'Makes a component whose code is loaded when it is first shown.'], ['import( )', 'Gets another file while the app is running.'], ['Suspense', 'A waiting area for components that are not ready yet.'], ['fallback', 'What people see during the wait.'], ['bundle', 'The file with your app’s code that the browser downloads.']],
    remember: 'lazy gets it later, and Suspense fills the gap.',
    flow: {
      inputs: { name: ['The part is', 'Sales chart'] },
      code: i => `const loadChart = () => new Promise(done =>
  setTimeout(() => done({ default: () => <p>{${q(i.name)}}</p> }), 100));
const Chart = lazy(loadChart);
function App() {
  const [show, setShow] = useState(false);
  return (
    <div>
      <button onClick={() => setShow(true)}>Show</button>
      <Suspense fallback={<p>Loading</p>}>
        {show && <Chart />}
      </Suspense>
    </div>
  );
}`,
      nodes: { file: 'Chart file', sus: 'Suspense', state: 'State: show', screen: 'Screen' }, act: () => [['click', 'Show'], ['wait', 700]],
      steps: i => [
        { l: 3, t: 'lazy only remembers how to get the file. Nothing is downloaded yet.', m: ['code', 'file', 'later'], s: { file: 'not downloaded' } },
        { l: 8, t: 'The app starts quickly, because the big part is missing. The person sees only the button.', m: ['code', 'screen', 'button'], s: { state: 'false', sus: 'nothing to wait for', screen: ['Show'] } },
        { l: 8, t: 'A click. Now Chart should be shown for the first time.', m: ['screen', 'state', 'true'], s: { state: 'true' } },
        { l: 3, t: 'React does not have the code, so it asks for the file.', m: ['state', 'file', 'get it'], s: { file: 'downloading…' }, ask: ['What does the person see during the download?', 'Loading', 'An empty page', 'An error'] },
        { l: 9, t: 'Chart is not ready. The closest Suspense above it notices and shows its fallback. The button stays.', m: ['sus', 'screen', 'Loading'], s: { sus: 'waiting', screen: ['Show', 'Loading'] } },
        { l: 2, t: 'The file has arrived.', m: ['file', 'sus', 'ready'], s: { file: 'here', sus: 'ready' } },
        { l: 10, t: 'Suspense replaces the fallback with the real component. The next time, it is shown immediately.', m: ['sus', 'screen', i.name], s: { screen: ['Show', i.name] } },
      ],
    },
    deep: [
      ['What does it look like in a real project?', '`const Chart = lazy(() => import("./Chart.jsx"))`. The tool that builds your project sees this line and puts Chart into its own file.'],
      ['Which parts should I load later?', 'Whole pages first, because that saves the most. Then large things that not everyone opens: charts, editors, maps, videos.'],
      ['Where do I put Suspense?', 'As close as is sensible. If you put it around the whole app, everything disappears while one small part is loading.'],
      ['Can Suspense wait for data too?', 'Yes, with `use(promise)` and with tools that support it, such as TanStack Query or Next.js. A normal request in an effect does not work with Suspense.'],
      ['What if the download fails?', 'Then an error is thrown. Put an error boundary around Suspense, so that the person sees a message and can try again.'],
    ],
    daily: {
      uses: [['Pages', 'The settings are loaded only when someone opens them.'], ['Editors', 'A big text editor appears after a click on Edit.'], ['Maps', 'Load the map when the person wants to see it.']],
      code: `import { lazy, Suspense } from "react";

const Home = lazy(() => import("./pages/Home.jsx"));
const Settings = lazy(() => import("./pages/Settings.jsx"));

export default function App({ page }) {
  return (
    <Suspense fallback={<p>Loading the page</p>}>
      {page === "settings" ? <Settings /> : <Home />}
    </Suspense>
  );
}`,
    },
    why: 'The first seconds decide whether people stay. Splitting the app into parts is one of the easiest ways to make it start faster.',
    traps: [['Calling lazy inside a component', 'A new lazy component is made in each run, and its state is lost. Write it at the top of the file.'], ['Loading very small parts later', 'Each file needs its own request. For a small button, this makes the app slower, not faster.']],
    practice: {
      task: "Load `Help` lazily with `loadHelp`. While it is loading, show `<p>Opening help</p>`. The help appears only after a click on `Help`. The heading must stay visible the whole time.",
      starter: `import { useState, lazy, Suspense } from "react";

let loads = 0;
const loadHelp = () => new Promise(done => {
  loads++;
  setTimeout(() => done({ default: () => <p>Call us any time</p> }), 100);
});

export default function App() {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <h1>Shop</h1>
      <button onClick={() => setOpen(true)}>Help</button>
    </div>
  );
}`,
      hint: 'At the top of the file: const HelpBox = lazy(loadHelp). In App: {open && <Suspense fallback={…}><HelpBox /></Suspense>}.',
      solution: `import { useState, lazy, Suspense } from "react";

let loads = 0;
const loadHelp = () => new Promise(done => {
  loads++;
  setTimeout(() => done({ default: () => <p>Call us any time</p> }), 100);
});

const HelpBox = lazy(loadHelp);

export default function App() {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <h1>Shop</h1>
      <button onClick={() => setOpen(true)}>Help</button>
      {open && (
        <Suspense fallback={<p>Opening help</p>}>
          <HelpBox />
        </Suspense>
      )}
    </div>
  );
}`,
      tests: [['Nothing is loaded before the click, and then the waiting text appears', '(async () => { const s = await render(<App />); const before = loads; await s.click("Help"); return before === 0 && loads === 1 && s.has("Opening help") && s.has("Shop") })()'], ['The help appears after loading', '(async () => { const s = await render(<App />); await s.click("Help"); await wait(700); return s.has("Call us any time") && !s.has("Opening help") })()']],
    },
  },
  {
    id: 'react-transitions', title: 'Transitions', min: 15,
    line: 'Tell React which update is urgent and which one can wait.',
    def: 'A transition is a state update that you mark as not urgent. React does the urgent updates first, so the page still reacts at once while the slower work is being done.',
    simple: ['When you type, the letter must appear immediately. That is urgent. The list of results below may follow a little later.', 'If both are updated together, and the list is slow, the letter also has to wait. Typing feels sticky.', 'With `startTransition`, you say: this one can wait. React shows the letter first and prepares the list in the background.'],
    need: 'People notice when a field reacts slowly. They hardly mind if a long list needs a moment, as long as the page does not feel stuck.',
    like: ['An ambulance on the road', 'The normal cars move to the side and let the ambulance pass. They still reach their destination, only a little later.'],
    example: [['function App() {', 'A component.'], ['  const [tab, setTab] = useState("Home");', 'Remember which tab is open.'], ['  const [waiting, startTransition] = useTransition();', 'waiting is true during the wait. startTransition marks an update.'], ['  const open = () => startTransition(() => setTab("Photos"));', 'Opening Photos is not urgent.'], ['  return (', 'Give back…'], ['    <div>', '…a box.'], ['      <button onClick={open}>Photos</button>', 'A click starts the transition.'], ['      <p>{waiting ? "One moment" : tab}</p>', 'During the wait, say so.'], ['    </div>', 'The end of the box.'], ['  );', 'The end of the description.'], ['}', 'The end of the component.']],
    out: ['Photos', 'Home'],
    words: [['urgent update', 'Must be seen at once: typing, clicking, dragging.'], ['transition', 'An update that may take a moment.'], ['startTransition', 'Marks the updates inside it as “can wait”.'], ['isPending', 'The usual name for the first value: true while React is still working on it.'], ['useDeferredValue', 'Gives you a copy of a value that follows a little later.']],
    remember: 'Urgent first, the rest when there is time.',
    flow: {
      inputs: { w: ['Person types', 'pen', ['pen', 'bag', 'cup']] },
      code: () => `function App() {
  const [text, setText] = useState("");
  const [query, setQuery] = useState("all");
  const [waiting, startTransition] = useTransition();
  function type(e) {
    const value = e.target.value;
    setText(value);
    startTransition(() => setQuery(value));
  }
  console.log("field: " + text + ", list: " + query);
  return (
    <div>
      <input value={text} onChange={type} />
      <p>Results for {query}</p>
    </div>
  );
}`,
      nodes: { field: 'Field (urgent)', later: 'Waiting work', list: 'List (can wait)' }, screen: 'list', act: i => [['type', 'input', i.w]],
      steps: i => [
        { l: 10, t: 'The first drawing. The field is empty, and the list shows everything.', m: ['code', 'list', 'all'], s: { field: '(empty)', list: 'Results for all', later: 'nothing' }, o: 'field: , list: all' },
        { l: 7, t: `The person types ${i.w}. This update is urgent.`, m: ['code', 'field', i.w], s: { field: `${i.w}` } },
        { l: 8, t: 'The update of the list is marked as “can wait”.', m: ['code', 'later', i.w], s: { later: `list: ${i.w}` }, ask: ['Which one does React draw first?', 'The field', 'The list', 'Both together'] },
        { l: 10, t: 'React draws the urgent part. The field already shows the new text, and the list still shows the old one. Typing feels quick.', m: ['field', 'console', i.w], o: `field: ${i.w}, list: all` },
        { l: 10, t: 'Now there is time for the rest. If the person typed another letter, React would drop this work and begin again with the newer text.', m: ['later', 'list', i.w], s: { later: 'nothing', list: `Results for ${i.w}` }, o: `field: ${i.w}, list: ${i.w}` },
      ],
    },
    deep: [
      ['Does it make slow code faster?', 'No. The work takes just as long. But it no longer blocks the important things. If one single component is very slow, you still have to improve it.'],
      ['How is this different from debounce?', 'Debounce always waits for a fixed time, even on a fast computer. A transition starts immediately and can be interrupted, so on a fast device there is almost no delay.'],
      ['When do I use useDeferredValue?', 'When you only receive the value, for example as a prop, and cannot wrap the set function. `const later = useDeferredValue(text)` gives you a copy that may follow later.'],
      ['Can I use it for the text field itself?', 'No. A field must be updated at once, or letters get lost. Keep two states, as in the animation.'],
      ['Can the function be async?', 'Yes, since React 19. Then waiting stays true until the request is finished. This is often used for saving forms.'],
    ],
    daily: {
      uses: [['Search', 'The field reacts at once, and the results follow.'], ['Tabs', 'The old tab stays visible until the new one is ready.'], ['Filters', 'Moving a slider stays smooth while a chart is drawn again.']],
      code: `function Search({ products }) {
  const [text, setText] = useState("");
  const later = useDeferredValue(text);
  const old = text !== later; // the list is still behind

  return (
    <>
      <input value={text} onChange={e => setText(e.target.value)} />
      <div style={{ opacity: old ? 0.5 : 1 }}>
        <Results products={products} search={later} />
      </div>
    </>
  );
}`,
    },
    why: 'An app does not have to be fast everywhere. It has to feel fast where the person is looking. With transitions you can decide what matters.',
    traps: [['Marking everything as a transition', 'Then nothing is urgent any more. Use it only for updates that are slow.'], ['Not showing that something is happening', 'Use `isPending` to make the old content a little paler, so people know that new content is coming.']],
    practice: {
      task: "Opening a tab should be a transition. While React is waiting, show `<small>Updating</small>`. Use `useTransition`. The button texts and the paragraph `Tab: Home` stay as they are.",
      starter: `import { useState, useTransition } from "react";

const wait100 = () => new Promise(r => setTimeout(r, 100));

export default function App() {
  const [tab, setTab] = useState("Home");

  function open(name) {
    // 1. wait for wait100()   2. then set the tab
  }

  return (
    <div>
      <button onClick={() => open("Home")}>Home</button>
      <button onClick={() => open("Photos")}>Photos</button>
      <p>Tab: {tab}</p>
    </div>
  );
}`,
      hint: 'startTransition(async () => { await wait100(); startTransition(() => setTab(name)); }). After an await, React wants startTransition again.',
      solution: `import { useState, useTransition } from "react";

const wait100 = () => new Promise(r => setTimeout(r, 100));

export default function App() {
  const [tab, setTab] = useState("Home");
  const [isPending, startTransition] = useTransition();

  function open(name) {
    startTransition(async () => {
      await wait100();
      startTransition(() => setTab(name));
    });
  }

  return (
    <div>
      <button onClick={() => open("Home")}>Home</button>
      <button onClick={() => open("Photos")}>Photos</button>
      <p>Tab: {tab}</p>
      {isPending && <small>Updating</small>}
    </div>
  );
}`,
      tests: [['During the wait, the old tab stays and “Updating” appears', '(async () => { const s = await render(<App />); await s.click("Photos"); return s.has("Tab: Home") && s.has("Updating") })()'], ['Then the new tab is shown', '(async () => { const s = await render(<App />); await s.click("Photos"); await wait(220); return s.has("Tab: Photos") && !s.has("Updating") })()'], ['It uses useTransition', '/useTransition\\(\\)/.test(source)']],
    },
  },
  {
    id: 'react-optimistic', title: 'Optimistic updates', min: 16,
    line: 'Show the result at once, and correct it if the server says no.',
    def: 'An optimistic update shows the expected result on the screen before the server has confirmed it. If the server refuses, the screen goes back to the real value.',
    simple: ['When you like a photo, the heart turns red immediately. The app does not wait for the server. It expects that everything will go well.', 'In React 19, `useOptimistic` does this. It shows a temporary value while your request is running. When the request is finished, React shows the real value again.', 'If it worked, the real value is the new one, and nobody notices anything. If it failed, the old value comes back by itself.'],
    need: 'An answer from a server often takes half a second or more. If each click only shows an effect after that, the app feels slow, although nothing is wrong.',
    like: ['Paying by card with a friend', 'Your friend says “I will pay you back tomorrow”, and you already count the money. If the friend can’t pay, you correct your number. Most of the time, everything goes well.'],
    example: [['function App() {', 'A component.'], ['  const [name, setName] = useState("Asha");', 'The real name, as the server knows it.'], ['  const [shown, show] = useOptimistic(name);', 'shown is what we display. Normally it is the same as name.'], ['  return <p>{shown}</p>;', 'Always display shown, not name.'], ['}', 'The end of the component.']],
    out: ['Asha'],
    words: [['optimistic', 'Expecting that it will go well.'], ['useOptimistic', 'Shows a temporary value while a request is running.'], ['confirm', 'The server says that it worked.'], ['roll back', 'Go back to the old value.'], ['action', 'In React 19: a function in a transition that sends something to a server.']],
    remember: 'Show it now, check it later, and go back if it failed.',
    flow: {
      inputs: { likes: ['Likes', 10, 0, 500], server: ['The server', 'accepts', ['accepts', 'refuses']] },
      code: i => `const save = () => new Promise((ok, no) => setTimeout(${i.server === 'accepts' ? 'ok' : 'no'}, 100));
function App() {
  const [likes, setLikes] = useState(${i.likes});
  const [shown, addOne] = useOptimistic(likes, n => n + 1);
  function like() {
    startTransition(async () => {
      addOne();
      try {
        await save();
        startTransition(() => setLikes(likes + 1));
      } catch { console.log("not saved"); }
    });
  }
  return <button onClick={like}>{shown} likes</button>;
}`,
      nodes: { real: 'Real value', temp: 'Temporary value', server: 'Server', screen: 'Screen' }, act: () => [['click', 'button'], ['wait', 250]],
      steps: i => {
        const n = i.likes, ok = i.server === 'accepts';
        return [
          { l: 3, t: `The real number is ${n}. This is what the server knows.`, m: ['code', 'real', n], s: { real: `${n}`, temp: 'none' } },
          { l: 14, t: 'The screen shows shown. Right now, it is the same as the real value.', m: ['real', 'screen', n], s: { screen: `${n} likes` } },
          { l: 7, t: 'A click. addOne makes a temporary value, one higher. The real value is not touched.', m: ['screen', 'temp', '+1'], s: { temp: `${n + 1}` } },
          { l: 14, t: 'The screen shows it immediately. The person does not have to wait.', m: ['temp', 'screen', n + 1], s: { screen: `${n + 1} likes` }, ask: ['Does the server know about it already?', 'No', 'Yes', 'Only if the page is reloaded'] },
          { l: 9, t: 'Meanwhile, the request is on its way.', m: ['code', 'server', 'save'], s: { server: 'thinking…' } },
          ...(ok ? [
            { l: 10, t: 'The server accepts. Now the real value is changed too.', m: ['server', 'real', 'yes'], s: { server: 'saved', real: `${n + 1}` } },
            { l: 14, t: 'The temporary value is dropped, and the real one is shown. They are the same, so nobody notices. Try “refuses” above.', m: ['real', 'screen', n + 1], s: { temp: 'none' } },
          ] : [
            { l: 11, t: 'The server refuses. The real value was never changed.', m: ['server', 'console', 'no'], s: { server: 'refused' }, o: 'not saved' },
            { l: 14, t: `The temporary value is dropped, so the screen goes back to ${n} by itself. Now you should also tell the person what happened.`, m: ['real', 'screen', n], s: { temp: 'none', screen: `${n} likes` } },
          ]),
        ];
      },
    },
    deep: [
      ['When is it a good idea?', 'For small things that almost always work and are easy to undo: likes, ticking a task, sending a message, changing the order of a list.'],
      ['When should I wait for the server?', 'For payments, bookings and deleting. There, a wrong message is worse than a short wait.'],
      ['Why must it be inside startTransition?', 'React has to know how long the temporary value should be shown. It is shown until the function in the transition has finished.'],
      ['What should I do when it fails?', 'The value goes back by itself, but without a word this is confusing. Show a short message such as “Could not save. Try again.”'],
      ['Can I do this without useOptimistic?', 'Yes. Remember the old value, set the new one, and set the old one again in `catch`. TanStack Query has its own way. The idea is always the same.'],
    ],
    daily: {
      uses: [['Likes', 'The heart reacts at once.'], ['Chats', 'Your message appears immediately, marked with “sending”.'], ['To-do lists', 'The tick is there before the server answers.']],
      code: `function Chat({ messages, onSend }) {
  const [shown, addMessage] = useOptimistic(
    messages,
    (list, text) => [...list, { id: "new", text, sending: true }]
  );

  function send(text) {
    startTransition(async () => {
      addMessage(text);
      await onSend(text);
    });
  }

  return shown.map(m => (
    <p key={m.id}>
      {m.text} {m.sending && <small>sending</small>}
    </p>
  ));
}`,
    },
    why: 'This is one of the differences between an app that works and an app that people enjoy. Many popular apps do it for likes and messages.',
    traps: [['Showing the real value by mistake', 'If you write `{likes}` and not `{shown}`, you see nothing until the server has answered.'], ['Forgetting to set the real value', 'After the request, the temporary value is dropped. If you did not set the real one, the old value comes back.']],
    practice: {
      task: "Ticking the task should show `Read (done)` immediately, while `save()` is still running. If the save works, it stays. If it fails, the text goes back to `Read`. Use `useOptimistic`.",
      starter: `import { useState, useOptimistic, startTransition } from "react";

let works = true;
const save = () => new Promise((ok, no) =>
  setTimeout(() => works ? ok() : no(new Error("no")), 100));

export default function App() {
  const [done, setDone] = useState(false);

  async function tick() {
    await save();
    setDone(true);
  }

  return (
    <button onClick={tick}>Read{done ? " (done)" : ""}</button>
  );
}`,
      hint: 'const [shown, show] = useOptimistic(done). In tick: startTransition(async () => { show(true); try { await save(); startTransition(() => setDone(true)); } catch {} }).',
      solution: `import { useState, useOptimistic, startTransition } from "react";

let works = true;
const save = () => new Promise((ok, no) =>
  setTimeout(() => works ? ok() : no(new Error("no")), 100));

export default function App() {
  const [done, setDone] = useState(false);
  const [shown, show] = useOptimistic(done);

  function tick() {
    startTransition(async () => {
      show(true);
      try {
        await save();
        startTransition(() => setDone(true));
      } catch {
        console.log("Could not save");
      }
    });
  }

  return (
    <button onClick={tick}>Read{shown ? " (done)" : ""}</button>
  );
}`,
      tests: [['It changes before the server answers', '(async () => { works = true; const s = await render(<App />); await s.click("button"); return s.text === "Read (done)" })()'], ['It stays when the save works', '(async () => { works = true; const s = await render(<App />); await s.click("button"); await wait(220); return s.text === "Read (done)" })()'], ['It goes back when the save fails', '(async () => { works = false; const s = await render(<App />); await s.click("button"); const at = s.text; await wait(220); works = true; return at === "Read (done)" && s.text === "Read" })()']],
    },
  },
];
