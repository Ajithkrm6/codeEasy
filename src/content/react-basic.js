// React lessons keep everything in one object: the plain-language text and the flow, daily and practice parts.
// act = what a person does on the finished screen, so npm test can compare the animation with real React.
const q = JSON.stringify;

export default [
  {
    id: 'react-intro', title: 'What is React?', min: 13,
    line: 'React builds a web page from small pieces and keeps it up to date.',
    def: 'React is a JavaScript library for building the part of a website or app that people see and click. You describe what the screen should look like, and React draws it and keeps it correct.',
    simple: ['In plain JavaScript, you change the page yourself: find this text, replace it, add that row, remove that button. With many parts, it is easy to forget one.', 'With React, you don’t give step-by-step orders. You write what the screen should look like for the information you have right now. When the information changes, React works out what to change on the page.'],
    need: 'Think of an online shop. When you add a product, the cart number, the total and the button all have to change. React updates all of them from the same information, so they can never disagree.',
    like: ['Ordering in a restaurant', 'You tell the waiter which dish you want. You don’t go into the kitchen and explain each step. You describe the result, and the kitchen does the work.'],
    example: [['function App() {', 'A normal JavaScript function called App.'], ['  return <h1>Hello, React</h1>;', 'It gives back a description of the screen: a big heading.'], ['}', 'The end of the function. React calls it and draws the result.']],
    out: ['Hello, React'],
    words: [['library', 'Ready-made code that you can use in your own project.'], ['component', 'One piece of the screen, written as a function. App is a component.'], ['render', 'When React runs your function to find out what the screen should look like.'], ['root', 'The empty place in the page where React puts your app.']],
    remember: 'You describe the screen, React does the drawing.',
    flow: {
      inputs: { name: ['Name', 'Asha'] },
      code: i => `const name = ${q(i.name)};

function App() {
  return <h1>Hello, {name}</h1>;
}

createRoot(document.getElementById("root")).render(<App />);`,
      nodes: { data: 'Your data', react: 'React', desc: 'Description of the screen', screen: 'Screen' }, act: () => [],
      steps: i => [
        { l: 1, t: 'Your information is stored in a normal variable.', m: ['code', 'data', i.name], s: { data: `name: ${i.name}` } },
        { l: 3, t: 'App is only defined here. Nothing is on the screen yet.', m: ['code', 'react', 'App'], s: { react: 'knows App' } },
        { l: 7, t: 'This line starts everything. It gives React an empty place in the page and says: draw App there.', m: ['code', 'react', 'start'], s: { react: 'calls App' }, ask: ['Who will call the function App?', 'React', 'You, by writing App()', 'The person who clicks'] },
        { l: 4, t: 'React runs your function. It puts the name into the heading and gets back a description.', m: ['data', 'desc', i.name], s: { desc: `h1: Hello, ${i.name}` } },
        { l: 4, t: 'React reads the description and creates the real heading on the page. Change the name above and play it again.', m: ['desc', 'screen', 'h1'], s: { screen: `Hello, ${i.name}`, react: 'done, watching' } },
      ],
    },
    deep: [
      ['Is React a new language?', 'No. It is JavaScript. The parts that look like HTML are a short way of writing, called JSX, and you will learn it in the next lesson.'],
      ['Do I have to know JavaScript first?', 'Yes, the basics: variables, functions, arrays, objects, and `map`. If one of them feels weak, go back to the JavaScript course for a day. It will save you a week here.'],
      ['Does React draw the whole page again after each change?', 'No. It runs your function again, compares the new description with the old one, and changes only what is different. That is why it is fast.'],
      ['What do I need to start a real project?', 'Install Node.js and run `npm create vite@latest`. Choose React. You get a project that is ready to run on your computer.'],
      ['Is React only for websites?', 'No. With React Native, you use the same ideas to build phone apps.'],
    ],
    daily: {
      uses: [['Social media', 'When you like a photo, the heart and the number change together.'], ['Online shops', 'The cart, the total and the list always agree.'], ['Dashboards', 'New numbers arrive, and only those numbers change on the page.']],
      code: `// main.jsx, the file that starts a React app
import { createRoot } from "react-dom/client";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(<App />);`,
    },
    why: 'React is one of the most used tools for building websites, and many front-end jobs ask for it. The way of thinking, describing the screen from the data, is also used by other modern tools.',
    traps: [['Changing the page by hand as well', 'If React draws something, let React change it. If you also use `querySelector` to edit it, the two will fight.'], ['Learning React and JavaScript at the same time', 'You won’t know which one is causing the problem. Learn the JavaScript basics first.']],
    practice: {
      task: "Make `App` show a heading (`h1`) with the text `My first app` and a paragraph (`p`) with the text `Built with React`.",
      starter: `export default function App() {
  return (
    <div>
      
    </div>
  );
}`,
      hint: 'Put <h1>…</h1> and <p>…</p> inside the div, one below the other.',
      solution: `export default function App() {
  return (
    <div>
      <h1>My first app</h1>
      <p>Built with React</p>
    </div>
  );
}`,
      tests: [['There is an h1 with “My first app”', '(await render(<App />)).all("h1").some(n => n.textContent === "My first app")'], ['There is a p with “Built with React”', '(await render(<App />)).all("p").some(n => n.textContent === "Built with React")']],
    },
  },
  {
    id: 'react-jsx', title: 'JSX', min: 13,
    line: 'JSX lets you write the screen inside your JavaScript.',
    def: 'JSX is a way of writing that looks like HTML but lives inside JavaScript. Each tag describes one thing that should be on the screen.',
    simple: ['You write `<h1>Hello</h1>` directly in your code, and React understands that you want a heading.', 'When you need a value from JavaScript, you open curly braces `{ }`. Everything between them is normal JavaScript, and its result appears on the screen.'],
    need: 'Without JSX, you would have to build each heading and button with long function calls. JSX looks like the page itself, so you can see the result while you read the code.',
    like: ['A letter with blanks', 'The letter says “Dear ____, your order costs ____”. The text stays the same, and you fill in the blanks for each person. The curly braces are the blanks.'],
    example: [['function App() {', 'A component.'], ['  const city = "Pune";', 'A normal variable.'], ['  return (', 'Give back the description. The brackets let us use more lines.'], ['    <div>', 'One box around everything.'], ['      <h1>Weather in {city}</h1>', 'The braces are replaced by the value of city.'], ['      <p>{20 + 8} degrees</p>', 'JavaScript works out 20 + 8 and shows the answer.'], ['    </div>', 'The end of the box.'], ['  );', 'The end of the description.'], ['}', 'The end of the component.']],
    out: ['Weather in Pune', '28 degrees'],
    words: [['tag', 'A name in pointed brackets, such as <p>. Most have a start and an end: <p>…</p>.'], ['{ }', 'A window into JavaScript. The result of what you write inside is shown.'], ['className', 'The JSX word for class. It connects a tag with your styles.'], ['fragment', 'An empty tag, <>…</>, that groups things without adding a box to the page.']],
    remember: 'Tags describe the screen, and curly braces bring in JavaScript.',
    flow: {
      inputs: { item: ['Item', 'Pen'], price: ['Price', 10, 1, 500] },
      code: i => `function App() {
  const item = ${q(i.item)};
  const price = ${i.price};
  return (
    <p className="item">
      {item} costs ₹{price * 2} for two
    </p>
  );
}`,
      nodes: { data: 'JavaScript values', brace: 'Inside { }', el: 'Description', screen: 'Screen' }, act: () => [],
      steps: i => [
        { l: 2, t: 'item is a normal variable.', m: ['code', 'data', i.item], s: { data: [`item: ${i.item}`] } },
        { l: 3, t: 'price is a number.', m: ['code', 'data', i.price], s: { data: [`item: ${i.item}`, `price: ${i.price}`] } },
        { l: 5, t: 'The tag says that we want a paragraph. className gives it a name for the styles.', m: ['code', 'el', '<p>'], s: { el: 'p: (blank) costs ₹(blank) for two' } },
        { l: 6, t: 'React reaches the first braces and reads the value of item.', m: ['data', 'brace', i.item], s: { brace: i.item } },
        { l: 6, t: `In the second braces there is a small sum. JavaScript works it out: ${i.price} × 2 = ${i.price * 2}.`, m: ['data', 'brace', i.price], s: { brace: [i.item, `${i.price * 2}`] }, ask: ['What will appear in place of {price * 2}?', `${i.price * 2}`, 'price * 2', '{price * 2}'] },
        { l: 6, t: 'Both results fill the blanks in the description.', m: ['brace', 'el', 'values'], s: { el: `p: ${i.item} costs ₹${i.price * 2} for two` } },
        { l: 4, t: 'React draws the finished paragraph. The person never sees the braces.', m: ['el', 'screen', 'p'], s: { screen: `${i.item} costs ₹${i.price * 2} for two` } },
      ],
    },
    deep: [
      ['Is JSX the same as HTML?', 'Almost, but there are small differences. Write `className` and not `class`, and `htmlFor` and not `for`, because `class` and `for` already mean something in JavaScript. Every tag must be closed, so write `<br />` and `<img />`.'],
      ['Why must I return one single tag?', 'A function can give back only one thing. If you have two tags next to each other, put them in a `<div>` or in an empty tag `<>…</>`.'],
      ['What can I write inside the braces?', 'Anything that gives a value: a variable, a sum, a function call. You cannot write `if` or `for` there, because they don’t give a value. You will learn what to use for those soon.'],
      ['Can the browser read JSX?', 'No. A tool turns it into normal JavaScript before it reaches the browser. In a Vite project this happens by itself.'],
      ['Why are there two pairs of braces in style={{ }}?', 'The outer pair opens JavaScript. The inner pair is an object with the styles: `style={{ color: "red" }}`.'],
    ],
    daily: {
      uses: [['Prices', '`₹{price.toFixed(2)}` shows two decimals.'], ['Greetings', '`Good morning, {user.name}`.'], ['Pictures', '`<img src={photo.url} alt={photo.text} />` takes the address from your data.']],
      code: `function Product() {
  const product = { name: "Lamp", price: 799, photo: "/lamp.jpg" };
  return (
    <article className="card">
      <img src={product.photo} alt={product.name} />
      <h2>{product.name}</h2>
      <p>₹{product.price}</p>
    </article>
  );
}`,
    },
    why: 'You will write JSX every day in React. Once you see it as “the page with blanks”, reading other people’s components becomes easy.',
    traps: [['Putting quotes around the braces', '`<img src="{url}" />` uses the text {url} itself. Leave the quotes out: `src={url}`.'], ['Trying to show an object', '`{user}` gives an error, because React cannot draw an object. Show one of its facts: `{user.name}`.']],
    practice: {
      task: "Use the variables to show a paragraph that reads `Ravi is 21 years old` and a second one that reads `Next year: 22`. Use curly braces. Do not type the name or the numbers in the tags.",
      starter: `export default function App() {
  const name = "Ravi";
  const age = 21;

  return (
    <div>
      <p>Your text here</p>
    </div>
  );
}`,
      hint: 'You can calculate inside the braces: {age + 1}.',
      solution: `export default function App() {
  const name = "Ravi";
  const age = 21;

  return (
    <div>
      <p>{name} is {age} years old</p>
      <p>Next year: {age + 1}</p>
    </div>
  );
}`,
      tests: [['The first paragraph is right', '(await render(<App />)).has("Ravi is 21 years old")'], ['The second paragraph is right', '(await render(<App />)).has("Next year: 22")'], ['The values come from the variables', '/\\{\\s*name\\s*\\}/.test(source) && !/>[^<{]*2[12]/.test(source)']],
    },
  },
  {
    id: 'react-components', title: 'Components', min: 14,
    line: 'A component is a piece of the screen you can use again and again.',
    def: 'A component is a JavaScript function that gives back a piece of the screen. You use it like your own tag, as many times as you want.',
    simple: ['Look at any app. You see a menu, a search box, some cards and buttons. Each of these can be its own component.', 'You write the function once, with a name that begins with a capital letter. Then you place it with `<Card />`. React runs the function and puts the result there.'],
    need: 'If all the code for a page is in one place, it becomes long and hard to read. And if the same card appears twenty times, you don’t want to correct a mistake in twenty places.',
    like: ['Building blocks', 'You make one kind of block well. Then you build a house, a car or a bridge from many blocks. A big app is made of small components in the same way.'],
    example: [['function Star() {', 'A small component called Star.'], ['  return <span>*</span>;', 'It shows one star.'], ['}', 'The end of Star.'], ['function App() {', 'A bigger component.'], ['  return (', 'It gives back…'], ['    <div>', '…a box with…'], ['      <Star />', '…one Star…'], ['      <Star />', '…and another Star.'], ['    </div>', 'The end of the box.'], ['  );', 'The end of the description.'], ['}', 'The end of App.']],
    out: ['*', '*'],
    words: [['component', 'A function that gives back a piece of the screen.'], ['<Star />', 'Use the component Star here.'], ['parent', 'The component that contains another one. Here it is App.'], ['child', 'The component inside. Here it is Star.'], ['export / import', 'Share a component from one file and use it in another file.']],
    remember: 'Write a piece once, and use it as a tag everywhere.',
    flow: {
      inputs: { word: ['Badge text', 'New'] },
      code: i => `function Badge() {
  return <span>${i.word.replace(/[<>{}&"\\]/g, '')}</span>;
}
function App() {
  return (
    <div>
      <Badge />
      <Badge />
    </div>
  );
}`,
      nodes: { app: 'App runs', badge: 'Badge (one function)', a: 'First Badge', b: 'Second Badge', screen: 'Screen' }, act: () => [],
      steps: i => {
        const w = i.word.replace(/[<>{}&"\\]/g, '');
        return [
          { l: 1, t: 'Badge is written once. It is a plan for a small piece of the screen.', m: ['code', 'badge', 'ƒ'], s: { badge: 'ƒ Badge' } },
          { l: 4, t: 'React begins with App, the biggest piece.', m: ['code', 'app', 'App'], s: { app: 'reading the tags' } },
          { l: 7, t: 'App asks for a Badge. The capital letter tells React that this is your component and not a normal tag. So React runs the function Badge.', m: [['app', 'badge', 'run'], ['badge', 'a', w]], s: { a: `span: ${w}` } },
          { l: 8, t: 'App asks for a Badge again. The same function runs a second time and gives a separate piece.', m: [['app', 'badge', 'run'], ['badge', 'b', w]], s: { b: `span: ${w}` }, ask: ['Badge is written once. How many badges will be on the screen?', '2', '1', '0'] },
          { l: 6, t: 'Both pieces go into the box, and React draws it. If you change the text in Badge once, both badges change.', m: [['a', 'screen', w], ['b', 'screen', w]], s: { app: 'finished', screen: [w, w] } },
        ];
      },
    },
    deep: [
      ['Why must the name begin with a capital letter?', 'React uses it to tell your components from normal tags. `<button>` is the normal button of the browser. `<Button>` is your own component.'],
      ['How do I know when to make a new component?', 'There are two good signs. You use the same piece more than once, or one component has become so long that you have to scroll to read it.'],
      ['Where do I put them?', 'Usually one component in each file, with the same name: `Card.jsx`. At the end you write `export default Card`, and in the other file `import Card from "./Card.jsx"`.'],
      ['Can I put a component inside another one?', 'Use it inside, yes, as often as you like. But don’t write the function of one component inside the function of another. React would treat it as a brand new component each time and forget everything in it.'],
      ['May a component change things outside itself?', 'Not while it is drawing. It should only read its information and give back the screen. React may run it more than once, so changes made there cause strange results.'],
    ],
    daily: {
      uses: [['Buttons', 'One Button component gives the whole app the same look.'], ['Page frame', 'Header, menu and footer are written once and used on every page.'], ['Cards', 'Films, songs, products: one card for all of them.']],
      code: `function Header() {
  return <header>My Shop</header>;
}

function Footer() {
  return <footer>Open every day, 9 to 6</footer>;
}

export default function App() {
  return (
    <>
      <Header />
      <main>Welcome!</main>
      <Footer />
    </>
  );
}`,
    },
    why: 'In a team, everyone works on their own components at the same time. Small pieces are easier to read, to test and to repair.',
    traps: [['Using a small letter', '`<badge />` is treated as an unknown normal tag, so nothing useful appears. Write `<Badge />`.'], ['Forgetting return', 'The component runs but gives nothing back, so the screen stays empty.']],
    practice: {
      task: "Write a component `Heart` that shows a `span` with the text `love`. Then make `App` show three hearts by using `<Heart />` three times.",
      starter: `// write Heart here


export default function App() {
  return (
    <div>

    </div>
  );
}`,
      hint: 'function Heart() { return <span>love</span>; } and then place <Heart /> three times inside the div.',
      solution: `function Heart() {
  return <span>love</span>;
}

export default function App() {
  return (
    <div>
      <Heart />
      <Heart />
      <Heart />
    </div>
  );
}`,
      tests: [['Heart shows a span with “love”', '(await render(<Heart />)).all("span")[0].textContent === "love"'], ['App shows three hearts', '(await render(<App />)).all("span").length === 3'], ['App uses the component', '(source.match(/<Heart\\s*\\/>/g) || []).length === 3']],
    },
  },
  {
    id: 'react-props', title: 'Props', min: 15,
    line: 'Props are the information you hand to a component.',
    def: 'Props are values that a parent component gives to a child component. The child uses them to decide what to show.',
    simple: ['A card that always shows the same product is not very useful. You want one card that can show any product.', 'You hand over the information where you use the tag: `<Card title="Lamp" />`. Inside the component, you receive it and use it. The child may only read props. It cannot change them.'],
    need: 'With props, one component can do the work of a hundred. The look stays the same, and only the information changes.',
    like: ['A name badge at an event', 'All badges have the same shape and colours. Only the name on them is different. The badge is the component, and the name is the prop.'],
    example: [['function Fruit({ name, color }) {', 'This component expects two pieces of information.'], ['  return <p>{name} is {color}</p>;', 'It uses both in its text.'], ['}', 'The end of Fruit.'], ['function App() {', 'The parent.'], ['  return (', 'It gives back…'], ['    <div>', '…a box with two fruits.'], ['      <Fruit name="Mango" color="yellow" />', 'The first gets Mango and yellow.'], ['      <Fruit name="Apple" color="red" />', 'The second gets Apple and red.'], ['    </div>', 'The end of the box.'], ['  );', 'The end of the description.'], ['}', 'The end of App.']],
    out: ['Mango is yellow', 'Apple is red'],
    words: [['props', 'Short for properties: the information handed to a component.'], ['{ name, color }', 'Takes these two facts out of the props, so you can use them directly.'], ['children', 'Whatever you write between the start and the end tag of a component.'], ['default value', 'What is used when nothing is handed over: { color = "green" }.']],
    remember: 'Props go from parent to child, and the child only reads them.',
    flow: {
      inputs: { a: ['First name', 'Asha'], b: ['Second name', 'Ravi'] },
      code: i => `function Greeting({ name }) {
  return <p>Hello, {name}</p>;
}
function App() {
  return (
    <div>
      <Greeting name=${q(i.a).replace(/\\"|\\\\/g, '')} />
      <Greeting name=${q(i.b).replace(/\\"|\\\\/g, '')} />
    </div>
  );
}`,
      nodes: { app: 'App (parent)', g: 'Greeting (child)', p: 'props right now', screen: 'Screen' }, act: () => [],
      steps: i => {
        const [a, b] = [i.a, i.b].map(x => x.replace(/["\\]/g, ''));
        return [
          { l: 4, t: 'React starts with App, the parent.', m: ['code', 'app', 'App'], s: { app: 'reading the tags', screen: [] } },
          { l: 7, t: `App uses Greeting and hands over the name ${a}. React packs it in an object called props.`, m: ['app', 'p', a], s: { p: `name: ${a}` } },
          { l: 1, t: 'Greeting receives the props and takes name out of them.', m: ['p', 'g', a], s: { g: `name is ${a}` } },
          { l: 2, t: 'The name goes into the text.', m: ['g', 'screen', a], s: { screen: [`Hello, ${a}`] } },
          { l: 8, t: `The same component is used again, this time with ${b}.`, m: ['app', 'p', b], s: { p: `name: ${b}` }, ask: ['Will the first greeting change now?', 'No, each one has its own props', 'Yes, both show the new name', 'Yes, it disappears'] },
          { l: 1, t: 'The function runs again with the new information.', m: ['p', 'g', b], s: { g: `name is ${b}` } },
          { l: 2, t: 'One component, two different results.', m: ['g', 'screen', b], s: { screen: [`Hello, ${a}`, `Hello, ${b}`], app: 'finished' } },
        ];
      },
    },
    deep: [
      ['When do I use quotes and when braces?', 'Use quotes for plain text: `name="Asha"`. Use braces for everything else: `age={24}`, `isNew={true}`, `user={user}`.'],
      ['Why can’t the child change its props?', 'The information belongs to the parent. If each child could change it, you would never know who did it. If the child wants a change, it asks the parent. You will learn how in Sharing state.'],
      ['What are children?', 'Everything between the tags. In `<Card><p>Hi</p></Card>`, the paragraph arrives as `children`, and Card decides where to put it.'],
      ['Can I hand over a function?', 'Yes, and it is very common. `<Button onPress={save} />` gives the button a function that it can run when it is clicked.'],
      ['What if I forget a prop?', 'It is `undefined`, and you see an empty space. Set a value to use in that case: `function Avatar({ size = 40 })`.'],
    ],
    daily: {
      uses: [['Product cards', 'Name, price and picture come in as props.'], ['Buttons', '`<Button color="red">Delete</Button>`.'], ['Messages', 'Text, sender and time for each chat bubble.']],
      code: `function Card({ title, price, isNew = false, children }) {
  return (
    <article>
      <h2>{title}</h2>
      <p>₹{price}</p>
      {isNew && <strong>New</strong>}
      {children}
    </article>
  );
}

<Card title="Lamp" price={799} isNew>
  <p>Free delivery</p>
</Card>`,
    },
    why: 'Props are how the pieces of an app talk to each other. When you read a component, begin with its props. They tell you what it needs.',
    traps: [['Writing numbers in quotes', '`price="10"` is text, so `price + 5` gives 105. Write `price={10}`.'], ['Forgetting the braces around the names', '`function Card(title)` gets the whole props object. Write `function Card({ title })`.']],
    practice: {
      task: "Write a component `Price` that receives `item`, `amount` and `qty`. If `qty` is not given, use `1`. It shows a paragraph such as `Pen: ₹30`, which is the amount multiplied by the quantity.",
      starter: `function Price() {
  return <p></p>;
}

export default function App() {
  return (
    <div>
      <Price item="Pen" amount={10} qty={3} />
      <Price item="Book" amount={120} />
    </div>
  );
}`,
      hint: 'Take the props out like this: function Price({ item, amount, qty = 1 }).',
      solution: `function Price({ item, amount, qty = 1 }) {
  return <p>{item}: ₹{amount * qty}</p>;
}

export default function App() {
  return (
    <div>
      <Price item="Pen" amount={10} qty={3} />
      <Price item="Book" amount={120} />
    </div>
  );
}`,
      tests: [['3 pens cost ₹30', '(await render(<Price item="Pen" amount={10} qty={3} />)).text === "Pen: ₹30"'], ['The quantity is 1 when it is missing', '(await render(<Price item="Book" amount={120} />)).text === "Book: ₹120"'], ['It works for any item', '(await render(<Price item="Cup" amount={7} qty={2} />)).text === "Cup: ₹14"']],
    },
  },
  {
    id: 'react-state', title: 'State', min: 18,
    line: 'State is what a component remembers, and changing it updates the screen.',
    def: 'State is information that a component remembers and that can change over time. When you change it, React draws the component again with the new value.',
    simple: ['A normal variable inside a component is forgotten each time the function runs again. And when you change it, React does not notice.', 'So you ask React to remember the value for you. You write `useState(0)`, where 0 is the first value. React gives you two things: the value right now, and a function to change it.'],
    need: 'Almost everything you can click has to remember something. Is the menu open? How many items are in the cart? What have you typed so far?',
    like: ['A scoreboard', 'The board shows the score. You don’t paint over it by hand. You press a button on the control box, and the board shows the new score. The number is the state, and the control box is the set function.'],
    example: [['function App() {', 'A component.'], ['  const [likes, setLikes] = useState(0);', 'Remember a value called likes. It starts at 0. setLikes changes it.'], ['  return (', 'Give back…'], ['    <button onClick={() => setLikes(likes + 1)}>', '…a button. Each click sets likes to one more.'], ['      {likes} likes', 'Show the value of right now.'], ['    </button>', 'The end of the button.'], ['  );', 'The end of the description.'], ['}', 'The end of the component.']],
    out: ['0 likes'],
    words: [['useState', 'Asks React to remember a value for this component.'], ['setLikes', 'The function that changes the value and updates the screen.'], ['hook', 'A function from React whose name begins with use. It gives a component a special ability.'], ['re-render', 'React runs your function again because something changed.']],
    remember: 'Change state with its set function, and React updates the screen.',
    flow: {
      inputs: { start: ['Start at', 0, 0, 50], n: ['Clicks', 2, 1, 4] },
      code: i => `function App() {
  const [count, setCount] = useState(${i.start});
  console.log("drawing with " + count);
  return (
    <button onClick={() => setCount(count + 1)}>
      Clicked {count} times
    </button>
  );
}`,
      nodes: { state: 'State (kept by React)', run: 'This run of App', screen: 'Screen' }, act: i => Array(i.n).fill(['click', 'button']),
      steps: i => {
        const s = [
          { l: 2, t: `First run. React creates a memory for count and puts ${i.start} in it.`, m: ['code', 'state', i.start], s: { state: `count: ${i.start}` } },
          { l: 2, t: 'This run of App gets the value from that memory.', m: ['state', 'run', i.start], s: { run: `count is ${i.start}` } },
          { l: 3, t: 'We print a message, so we can see each time App runs.', o: `drawing with ${i.start}` },
          { l: 6, t: 'React draws the button with the value.', m: ['run', 'screen', i.start], s: { screen: `Clicked ${i.start} times` } },
        ];
        for (let k = 1; k <= i.n; k++) {
          const v = i.start + k;
          s.push({ l: 5, t: `Click ${k}. setCount gives React the new value, ${v}. The old run of App does not change.`, m: ['screen', 'state', v], s: { state: `count: ${v}` }, ...(k === 1 ? { ask: ['The state has changed. What does React do next?', 'It runs App again', 'Nothing, the screen is old', 'It reloads the page'] } : {}) });
          s.push({ l: 3, t: 'React runs the whole function again. The starting value is ignored now, because React already remembers a newer one.', m: ['state', 'run', v], s: { run: `count is ${v}` }, o: `drawing with ${v}` });
          s.push({ l: 6, t: 'Only the number in the button is different, so React changes only that.', m: ['run', 'screen', v], s: { screen: `Clicked ${v} times` } });
        }
        return s;
      },
    },
    deep: [
      ['Why can’t I write count = count + 1?', 'React would not know about it. The screen would stay the same, and at the next run the old value would be back. Always use the set function.'],
      ['Why do I see the old value right after setCount?', '`setCount` does not change the variable you have. It asks React to run the function again with a new value. In the current run, `count` stays as it was.'],
      ['How do I add twice in one click?', 'Give the set function a small function: `setCount(c => c + 1)`. React hands you the newest value as `c`. If you write that line twice, the count goes up by two.'],
      ['Do two copies of a component share their state?', 'No. Each one has its own memory. Two counters on a page count separately.'],
      ['Where may I write useState?', 'At the top of the component, never inside an `if` or a loop. React recognises each state by its order, so the order must be the same in each run.'],
    ],
    daily: {
      uses: [['Menus', '`const [open, setOpen] = useState(false)`.'], ['Carts', 'A list of products that grows and shrinks.'], ['Dark mode', 'Remember which of the two the person chose.']],
      code: `function Player() {
  const [playing, setPlaying] = useState(false);

  return (
    <button onClick={() => setPlaying(!playing)}>
      {playing ? "Pause" : "Play"}
    </button>
  );
}`,
    },
    why: 'State is the heart of React. Nearly every question about a React app is the question: which state changed, and who uses it?',
    traps: [['Calling the set function while drawing', '`onClick={setCount(1)}` runs immediately, again and again, until React stops with an error. Write `onClick={() => setCount(1)}`.'], ['Remembering things you can calculate', 'If you have `price` and `qty`, don’t store the total as well. Work it out: `const total = price * qty`.']],
    practice: {
      task: "Build a counter for a shopping cart. It shows the quantity in a paragraph, starting at `1`. The button `+` adds one. The button `-` takes one away, but the quantity must never go below `1`.",
      starter: `import { useState } from "react";

export default function App() {
  return (
    <div>
      <button>-</button>
      <p>1</p>
      <button>+</button>
    </div>
  );
}`,
      hint: 'For the minus button, Math.max(1, qty - 1) never gives less than 1.',
      solution: `import { useState } from "react";

export default function App() {
  const [qty, setQty] = useState(1);
  return (
    <div>
      <button onClick={() => setQty(Math.max(1, qty - 1))}>-</button>
      <p>{qty}</p>
      <button onClick={() => setQty(qty + 1)}>+</button>
    </div>
  );
}`,
      tests: [['It starts at 1', '(await render(<App />)).all("p")[0].textContent === "1"'], ['Two clicks on + give 3', '(async () => { const s = await render(<App />); await s.click("+"); await s.click("+"); return s.all("p")[0].textContent === "3" })()'], ['- takes one away', '(async () => { const s = await render(<App />); await s.click("+"); await s.click("+"); await s.click("-"); return s.all("p")[0].textContent === "2" })()'], ['It never goes below 1', '(async () => { const s = await render(<App />); await s.click("+"); await s.click("-"); await s.click("-"); await s.click("-"); await s.click("+"); return s.all("p")[0].textContent === "2" })()']],
    },
  },
  {
    id: 'react-events', title: 'Handling events', min: 13,
    line: 'You give React a function, and it runs when the person does something.',
    def: 'An event handler is a function that you give to an element, so that React can run it when something happens, such as a click or a key press.',
    simple: ['You add it directly to the tag: `<button onClick={save}>`. This means: when somebody clicks here, run the function save.', 'You hand over the function itself. You don’t run it. React keeps it and runs it later, at the right moment.'],
    need: 'State remembers things, but something has to change it. Events are how the person’s actions reach your code.',
    like: ['Leaving your phone number', 'You give the shop your number and say “call me when it is ready”. You don’t call them. They keep the number and use it when the time comes.'],
    example: [['function App() {', 'A component.'], ['  const [mood, setMood] = useState("quiet");', 'Remember a word. It begins with quiet.'], ['  function handleClick() {', 'A function for the click. It does not run yet.'], ['    setMood("happy");', 'Change the word to happy.'], ['  }', 'The end of the function.'], ['  return <button onClick={handleClick}>{mood}</button>;', 'Give the function to the button. No round brackets after its name.'], ['}', 'The end of the component.']],
    out: ['quiet'],
    words: [['onClick', 'Runs your function when the element is clicked.'], ['onChange', 'Runs when the person types or chooses something.'], ['onSubmit', 'Runs when a form is sent.'], ['handler', 'The function that deals with an event. Names often begin with handle.'], ['event object', 'Information about what happened. React hands it to your function.']],
    remember: 'Hand over the function, don’t run it: onClick={save}, not onClick={save()}.',
    flow: {
      inputs: { n: ['Clicks', 2, 1, 4] },
      code: () => `function App() {
  const [light, setLight] = useState("off");
  function handleClick() {
    console.log("clicked");
    setLight(light === "off" ? "on" : "off");
  }
  return <button onClick={handleClick}>Light is {light}</button>;
}`,
      nodes: { screen: 'Button on the screen', fn: 'handleClick', state: 'State' }, act: i => Array(i.n).fill(['click', 'button']),
      steps: i => {
        const s = [
          { l: 2, t: 'React remembers that the light is off.', m: ['code', 'state', 'off'], s: { state: 'light: off' } },
          { l: 3, t: 'The function is created. It waits.', m: ['code', 'fn', 'ƒ'], s: { fn: 'waiting' } },
          { l: 7, t: 'The button is drawn, and React keeps the function together with it.', m: ['fn', 'screen', 'ƒ'], s: { screen: 'Light is off' }, ask: ['The page is ready. Has handleClick run yet?', 'No, it waits for a click', 'Yes, once', 'Yes, and it runs all the time'] },
        ];
        let v = 'off';
        for (let k = 1; k <= i.n; k++) {
          const w = v === 'off' ? 'on' : 'off';
          s.push({ l: 4, t: `Click ${k}. React runs the function you gave it.`, m: ['screen', 'fn', 'click!'], s: { fn: 'running' }, o: 'clicked' });
          s.push({ l: 5, t: `The light is ${v}, so the new value is ${w}.`, m: ['fn', 'state', w], s: { state: `light: ${w}`, fn: 'waiting' } });
          s.push({ l: 7, t: 'The state has changed, so React runs App again and updates the text.', m: ['state', 'screen', w], s: { screen: `Light is ${w}` } });
          v = w;
        }
        return s;
      },
    },
    deep: [
      ['How do I hand a value to the function?', 'Put a small arrow function around it: `onClick={() => remove(item.id)}`. The arrow function is what React keeps. When it runs, it calls remove with the right value.'],
      ['What is the event object good for?', 'Your function gets it as its first value, often named `e`. `e.target.value` is what was typed, and `e.key` is the key that was pressed.'],
      ['Why does my form reload the page?', 'That is what browsers do with forms. Write `e.preventDefault()` in your function to stop it.'],
      ['Why does the click on a button also reach the box around it?', 'An event goes up from the inner element to the outer ones. If you don’t want that, call `e.stopPropagation()`.'],
      ['Is it different from addEventListener?', 'The idea is the same. React adds and removes the listener for you, so you can’t forget it.'],
    ],
    daily: {
      uses: [['Delete buttons', '`onClick={() => remove(id)}` in each row.'], ['Search boxes', '`onChange` on each letter.'], ['Shortcuts', '`onKeyDown` to send a message with Enter.']],
      code: `function MessageBox({ onSend }) {
  const [text, setText] = useState("");

  function handleSubmit(e) {
    e.preventDefault(); // don't reload the page
    onSend(text);
    setText("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <input value={text} onChange={e => setText(e.target.value)} />
      <button>Send</button>
    </form>
  );
}`,
    },
    why: 'Events and state together are the whole cycle of an app: the person acts, the state changes, the screen follows.',
    traps: [['Running the function while drawing', '`onClick={save()}` runs immediately. Leave out the brackets, or write `() => save()`.'], ['Using a button in a form without a type', 'A button inside a form sends the form. If it should only do something else, write `type="button"`.']],
    practice: {
      task: "Show a paragraph with the text `Pick one`. When the person clicks the button `Tea`, the paragraph shows `You picked Tea`. For the button `Coffee` it shows `You picked Coffee`. Use one function for both buttons.",
      starter: `import { useState } from "react";

export default function App() {
  const [message, setMessage] = useState("Pick one");

  function pick(drink) {

  }

  return (
    <div>
      <button>Tea</button>
      <button>Coffee</button>
      <p>{message}</p>
    </div>
  );
}`,
      hint: 'onClick={() => pick("Tea")} hands the word to your function.',
      solution: `import { useState } from "react";

export default function App() {
  const [message, setMessage] = useState("Pick one");

  function pick(drink) {
    setMessage("You picked " + drink);
  }

  return (
    <div>
      <button onClick={() => pick("Tea")}>Tea</button>
      <button onClick={() => pick("Coffee")}>Coffee</button>
      <p>{message}</p>
    </div>
  );
}`,
      tests: [['It begins with “Pick one” and Tea changes it', '(async () => { const s = await render(<App />); const before = s.has("Pick one"); await s.click("Tea"); return before && s.has("You picked Tea") })()'], ['Coffee works', '(async () => { const s = await render(<App />); await s.click("Coffee"); return s.has("You picked Coffee") })()'], ['You can change your mind', '(async () => { const s = await render(<App />); await s.click("Coffee"); await s.click("Tea"); return s.has("You picked Tea") && !s.has("You picked Coffee") })()']],
    },
  },
  {
    id: 'react-conditions', title: 'Conditional rendering', min: 13,
    line: 'Show different things depending on the situation.',
    def: 'Conditional rendering means that a component shows, hides or swaps parts of the screen, depending on a yes-or-no question.',
    simple: ['You already know conditions from JavaScript. Here you use them to choose what appears on the screen.', 'There are three common ways. Use `if` before the return to show something completely different. Use `? :` to choose between two things. Use `&&` to show something or nothing.'],
    need: 'A page must react to its situation. Show “Sign in” or the person’s name. Show a message when the cart is empty. Show an error only when there is one.',
    like: ['The lights in a car', 'The seat belt light is on only when the belt is open. The dashboard does not show all lights all the time. It shows what matters now.'],
    example: [['function App() {', 'A component.'], ['  const items = 0;', 'The cart is empty.'], ['  return (', 'Give back…'], ['    <div>', '…a box with two lines.'], ['      <p>{items > 0 ? "Ready to pay" : "Cart is empty"}</p>', 'Is there something in it? If yes, the first text. If no, the second.'], ['      {items === 0 && <button>Go shopping</button>}', 'Show this button only when the cart is empty.'], ['    </div>', 'The end of the box.'], ['  );', 'The end of the description.'], ['}', 'The end of the component.']],
    out: ['Cart is empty', 'Go shopping'],
    words: [['condition ? A : B', 'If the answer is yes, use A. If it is no, use B.'], ['condition && A', 'If the answer is yes, show A. If not, show nothing.'], ['null', 'Give this back when a component should show nothing.']],
    remember: 'Use ? : for one of two, and && for something or nothing.',
    flow: {
      inputs: { logged: ['Signed in', 'true', ['true', 'false']], n: ['Messages', 3, 0, 9] },
      code: i => `function App() {
  const isLoggedIn = ${i.logged};
  const messages = ${i.n};
  return (
    <div>
      {isLoggedIn ? <h1>Welcome back</h1> : <h1>Please sign in</h1>}
      {isLoggedIn && messages > 0 && <p>{messages} new messages</p>}
    </div>
  );
}`,
      nodes: { data: 'Data', q1: 'Signed in?', q2: 'Signed in and messages?', screen: 'Screen' }, act: () => [],
      steps: i => {
        const yes = i.logged === 'true', both = yes && i.n > 0, h = yes ? 'Welcome back' : 'Please sign in';
        return [
          { l: 2, t: 'We know whether the person is signed in…', m: ['code', 'data', i.logged], s: { data: [`isLoggedIn: ${i.logged}`] } },
          { l: 3, t: '…and how many messages there are.', m: ['code', 'data', i.n], s: { data: [`isLoggedIn: ${i.logged}`, `messages: ${i.n}`] } },
          { l: 6, t: `The first question: signed in? The answer is ${yes ? 'yes, so the part after ? is used' : 'no, so the part after : is used'}.`, m: ['data', 'q1', i.logged], s: { q1: yes ? 'yes' : 'no' }, ask: ['Which heading will appear?', h, yes ? 'Please sign in' : 'Welcome back', 'Both'] },
          { l: 6, t: 'Only one of the two headings is drawn. The other one does not exist on the page.', m: ['q1', 'screen', 'h1'], s: { screen: [h] } },
          { l: 7, t: `The second question needs a yes from both sides. The answer is ${both ? 'yes' : 'no'}.`, m: ['data', 'q2', i.n], s: { q2: both ? 'yes' : 'no' } },
          both ? { l: 7, t: 'So the message line appears.', m: ['q2', 'screen', 'p'], s: { screen: [h, `${i.n} new messages`] } } : { l: 7, t: 'So React draws nothing here. No empty line is left behind.' },
        ];
      },
    },
    deep: [
      ['When should I use a normal if?', 'When the whole component is different. Put it before the main return: `if (loading) return <p>Loading</p>;`. The rest of the code then only deals with the normal case.'],
      ['Why do I see a 0 on my page?', 'You wrote `{items.length && <List />}`. When the length is 0, React shows the 0. Ask a real question: `items.length > 0 && …`.'],
      ['Is the hidden part still there?', 'No. It is removed from the page, and its state is forgotten. If you want to keep it, hide it with a style.'],
      ['Can I put one ? : inside another?', 'You can, but it is hard to read. Use `if`, or make a small component that decides.'],
    ],
    daily: {
      uses: [['Sign in', 'Show the button or the person’s picture.'], ['Empty lists', 'A friendly message where the list would be.'], ['Forms', 'A red text only when something is wrong.']],
      code: `function Orders({ loading, error, orders }) {
  if (loading) return <p>Loading your orders</p>;
  if (error) return <p>Something went wrong. Please try again.</p>;
  if (orders.length === 0) return <p>You have no orders yet.</p>;

  return <OrderList orders={orders} />;
}`,
    },
    why: 'Good apps have an answer for every situation: loading, empty, error and success. Beginners often build only the last one.',
    traps: [['Forgetting the empty case', 'A white screen looks broken. Always say what is happening.'], ['Writing if inside the braces', 'Only things that give a value are allowed there. Use `? :` or `&&`.']],
    practice: {
      task: "Write `Stock({ count })`. If `count` is `0`, show `Sold out`. If it is less than `5`, show `Only 3 left` with the real number. Otherwise show `In stock`. Show the button `Buy` only when `count` is more than `0`.",
      starter: `function Stock({ count }) {
  return (
    <div>
      <p>In stock</p>
      <button>Buy</button>
    </div>
  );
}

export default function App() {
  return (
    <div>
      <Stock count={0} />
      <Stock count={3} />
      <Stock count={20} />
    </div>
  );
}`,
      hint: 'Prepare the text before the return with let and if. For the button, use count > 0 && …',
      solution: `function Stock({ count }) {
  let text = "In stock";
  if (count === 0) text = "Sold out";
  else if (count < 5) text = "Only " + count + " left";

  return (
    <div>
      <p>{text}</p>
      {count > 0 && <button>Buy</button>}
    </div>
  );
}

export default function App() {
  return (
    <div>
      <Stock count={0} />
      <Stock count={3} />
      <Stock count={20} />
    </div>
  );
}`,
      tests: [['0 shows “Sold out” and no button', '(async () => { const s = await render(<Stock count={0} />); return s.text === "Sold out" && s.all("button").length === 0 })()'], ['3 shows “Only 3 left” and a button', '(async () => { const s = await render(<Stock count={3} />); return s.has("Only 3 left") && s.all("button").length === 1 })()'], ['5 shows “In stock”', '(await render(<Stock count={5} />)).has("In stock")']],
    },
  },
  {
    id: 'react-lists', title: 'Lists and keys', min: 15,
    line: 'Turn a list of data into a list on the screen.',
    def: 'To show a list in React, you turn each item of an array into a piece of the screen with map. A key is a unique label that tells React which piece belongs to which item.',
    simple: ['Your data is a list, for example ten products. With `map`, you say what one product looks like, and you get ten pieces of the screen.', 'Each piece needs a `key`. It is like a name tag. When the list changes, React looks at the tags and knows which item is new, which is gone and which only moved.'],
    need: 'Most screens are lists: messages, songs, orders, friends. You don’t know beforehand how many there will be, so you cannot write each one by hand.',
    like: ['Coats in a cloakroom', 'Every coat gets a number. If coats are added or moved, the right coat still goes back to the right person. Without numbers, people would get the wrong coat.'],
    example: [['function App() {', 'A component.'], ['  const pets = [', 'A list with two pets.'], ['    { id: 1, name: "Milo" },', 'The first pet, with its own id.'], ['    { id: 2, name: "Luna" },', 'The second pet.'], ['  ];', 'The end of the list.'], ['  return (', 'Give back…'], ['    <ul>', '…a list on the screen.'], ['      {pets.map(pet => <li key={pet.id}>{pet.name}</li>)}', 'Turn each pet into one line. The id is its key.'], ['    </ul>', 'The end of the list.'], ['  );', 'The end of the description.'], ['}', 'The end of the component.']],
    out: ['Milo', 'Luna'],
    words: [['map', 'Changes each item of a list into something else. Here: data into a line on the screen.'], ['key', 'A unique label for each piece. React uses it, and people don’t see it.'], ['id', 'A number or text that belongs to exactly one item. It makes a good key.'], ['<ul> and <li>', 'The tags for a list and for one line in it.']],
    remember: 'map turns data into pieces, and key tells React which is which.',
    flow: {
      inputs: { item: ['New item', 'Eggs'] },
      code: i => `function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: "Milk" },
    { id: 2, text: "Bread" },
  ]);
  const add = () => setTodos([{ id: 3, text: ${q(i.item)} }, ...todos]);
  return (
    <div>
      <button onClick={add}>Add</button>
      {todos.map(todo => <p key={todo.id}>{todo.text}</p>)}
    </div>
  );
}`,
      nodes: { state: 'State: todos', map: 'map makes', react: 'React compares keys', screen: 'Screen' }, act: () => [['click', 'Add']],
      steps: i => [
        { l: 2, t: 'The list has two items, and each has its own id.', m: ['code', 'state', '2 items'], s: { state: ['1: Milk', '2: Bread'] } },
        { l: 10, t: 'map takes the first item and makes a line from it. The id becomes its key.', m: ['state', 'map', 'Milk'], s: { map: ['key 1: Milk'] } },
        { l: 10, t: 'Then it does the same for the second item.', m: ['state', 'map', 'Bread'], s: { map: ['key 1: Milk', 'key 2: Bread'] } },
        { l: 8, t: 'React draws the button and both lines.', m: ['map', 'screen', '2 lines'], s: { react: '1 and 2 are new', screen: ['Add', 'Milk', 'Bread'] } },
        { l: 6, t: `Somebody clicks Add. A new list is made with ${i.item} at the front.`, m: ['screen', 'state', i.item], s: { state: [`3: ${i.item}`, '1: Milk', '2: Bread'] } },
        { l: 10, t: 'map runs again for the new list.', m: ['state', 'map', '3 items'], s: { map: [`key 3: ${i.item}`, 'key 1: Milk', 'key 2: Bread'] } },
        { l: 10, t: 'React compares the keys. 1 and 2 were there before, so their lines are kept. Only 3 is new.', m: ['map', 'react', 'keys'], s: { react: ['1 same', '2 same', '3 new'] }, ask: ['How many lines does React have to create?', '1', '3', '2'] },
        { l: 8, t: 'One new line is added at the top. The others are not drawn again.', m: ['react', 'screen', i.item], s: { screen: ['Add', i.item, 'Milk', 'Bread'] } },
      ],
    },
    deep: [
      ['What makes a good key?', 'Something that belongs to the item and never changes: an id from your database, an order number, an email address. It only has to be unique within this list.'],
      ['Can I use the position in the list?', 'Only if the list never changes its order. Otherwise the numbers move to other items, and what a person typed in one row can jump to another row.'],
      ['Can I use a random number?', 'No. The key would be different each time, so React would think that all items are new and build everything again.'],
      ['Where does the key go?', 'On the outermost tag inside `map`. If you use your own component, write `<Row key={item.id} item={item} />`.'],
      ['How do I show only some of the items?', 'Use `filter` first and then `map`: `todos.filter(t => !t.done).map(…)`.'],
    ],
    daily: {
      uses: [['Chats', 'One bubble for each message.'], ['Search results', 'Filter the list, then show what is left.'], ['Tables', 'Each row is made from one record.']],
      code: `function SongList({ songs, onPlay }) {
  if (songs.length === 0) return <p>No songs yet</p>;

  return (
    <ul>
      {songs.map(song => (
        <li key={song.id}>
          {song.title}
          <button onClick={() => onPlay(song.id)}>Play</button>
        </li>
      ))}
    </ul>
  );
}`,
    },
    why: 'You will build lists on almost every screen. If you understand keys, you avoid one of the strangest problems in React: rows that mix up their contents.',
    traps: [['Curly braces without return in map', '`map(x => { <li>…</li> })` gives nothing back, so the list is empty. Use round brackets or write `return`.'], ['Ignoring the key warning', 'The page looks fine at first. The trouble begins when you sort or delete.']],
    practice: {
      task: "Show the tasks as `li` elements. Show only the tasks that are not done. Above the list, show a paragraph such as `2 to do`. Give each `li` a key.",
      starter: `const tasks = [
  { id: "a", text: "Read", done: false },
  { id: "b", text: "Run", done: true },
  { id: "c", text: "Cook", done: false },
];

export function Tasks({ tasks }) {
  return (
    <div>
      <p></p>
      <ul></ul>
    </div>
  );
}

export default function App() {
  return <Tasks tasks={tasks} />;
}`,
      hint: 'const open = tasks.filter(t => !t.done); Then use open.length and open.map(…).',
      solution: `const tasks = [
  { id: "a", text: "Read", done: false },
  { id: "b", text: "Run", done: true },
  { id: "c", text: "Cook", done: false },
];

export function Tasks({ tasks }) {
  const open = tasks.filter(t => !t.done);
  return (
    <div>
      <p>{open.length} to do</p>
      <ul>
        {open.map(t => <li key={t.id}>{t.text}</li>)}
      </ul>
    </div>
  );
}

export default function App() {
  return <Tasks tasks={tasks} />;
}`,
      tests: [['Only open tasks are shown', 'eq((await render(<App />)).all("li").map(n => n.textContent), ["Read", "Cook"])'], ['The number is right', '(await render(<App />)).has("2 to do")'], ['It works for other lists', '(async () => { const s = await render(<Tasks tasks={[{ id: 1, text: "X", done: true }]} />); return s.all("li").length === 0 && s.has("0 to do") })()'], ['Each li has a key', '/key=\\{/.test(source)']],
    },
  },
];
