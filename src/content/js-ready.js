// What you need before React: short functions, copies, files, package.json, versions and "type".
import { T } from './table.js';

export default [
  {
    id: 'js-arrow', title: 'Arrow functions',
    def: 'An arrow function is a shorter way to write a function. The part before the arrow goes in, and the part after the arrow comes out.',
    simple: ['You already know `function double(n) { return n * 2; }`. The arrow version is `const double = n => n * 2`. Both do the same.', 'If there is only one result after the arrow, you don’t write curly braces or `return`. The result is given back by itself.', 'A function is also a value. You can store it in a variable, or hand it to someone else who will run it later.'],
    like: ['A short message', 'You can write a formal letter, or send “Coming at 5”. Both say the same thing. The arrow function is the short message.'],
    example: [['const greet = name => "Hi " + name;', 'One input, one result. No braces, no return.'], ['const add = (a, b) => a + b;', 'Two inputs need round brackets.'], ['const hello = () => "Hello";', 'No input? Then write empty brackets.'], ['console.log(greet("Asha"));', 'Run it like any other function.'], ['console.log(add(2, 3));', 'The result comes back.'], ['console.log(hello());', 'This one needs nothing.']],
    out: ['Hi Asha', '5', 'Hello'],
    words: [['=>', 'The arrow. Read it as “gives back”.'], ['( )', 'Empty brackets mean: no input.'], ['callback', 'A function that you hand over, so someone else can run it later.'], ['return', 'Needed only when you use curly braces.']],
    remember: 'In on the left, out on the right.',
    deep: [['When do I need curly braces?', 'When you have more than one line. Then you also have to write return.'], ['How do I give back an object?', 'Put round brackets around it: n => ({ id: n }). Otherwise JavaScript thinks that the braces begin a block of code.'], ['Do I have to use arrows?', 'No. In React, many people write components with function and small functions with arrows.']],
    flow: { inputs: {}, nodes: { d: 'double', t: 'triple', r: 'run', res: 'Result' },
      code: () => `function double(n) {
  return n * 2;
}
const triple = n => n * 3;
const run = (job, value) => job(value);
console.log(double(5));
console.log(triple(5));
console.log(run(triple, 10));`,
      steps: () => [
        { l: 1, t: 'A function in the long form. It is stored and waits.', m: ['code', 'd', 'ƒ'], s: { d: 'ƒ ready' } },
        { l: 4, t: 'The same kind of machine in the short form. n goes in, n × 3 comes out.', m: ['code', 't', 'ƒ'], s: { t: 'ƒ ready' } },
        { l: 5, t: 'This one expects two things: a function called job, and a value.', m: ['code', 'r', 'ƒ'], s: { r: 'ƒ ready' } },
        { l: 6, t: '5 goes into double, and 10 comes back.', m: ['d', 'res', 10], s: { res: '10' }, o: '10' },
        { l: 7, t: '5 goes into triple. There is no word return, but 15 comes back.', m: ['t', 'res', 15], s: { res: '15' }, o: '15', ask: ['triple has no return. What does triple(5) give?', '15', 'undefined', 'An error'] },
        { l: 8, t: 'Look closely: triple has no brackets here. We hand over the function itself and don’t run it.', m: ['t', 'r', 'triple'], s: { r: ['job: triple', 'value: 10'] } },
        { l: 5, t: 'Now run uses the function it got: job(10). This is how React uses the functions you give to a button.', m: ['r', 'res', 30], s: { res: '30', r: 'ƒ ready' }, o: '30' },
      ] },
    traps: [['Braces without return', '`n => { n * 2 }` gives back undefined. Remove the braces, or write return.'], ['Running it when you want to hand it over', '`run(triple(), 10)` runs triple immediately. Write `run(triple, 10)`.']],
    practice: { task: 'Rewrite both functions as arrow functions. Keep the names `square` and `fullName`. The results must stay the same.',
      starter: `function square(n) {
  return n * n;
}

function fullName(first, last) {
  return first + " " + last;
}

console.log(square(4));
console.log(fullName("Asha", "Rao"));`,
      hint: 'Begin with const square = n => and write only the result after the arrow.',
      solution: `const square = n => n * n;

const fullName = (first, last) => first + " " + last;

console.log(square(4));
console.log(fullName("Asha", "Rao"));`,
      tests: [['square(4) gives 16', 'square(4) === 16'], ['fullName gives “Asha Rao”', 'fullName("Asha", "Rao") === "Asha Rao"'], ['The word function is gone', '!/function/.test(source)']] },
  },
  {
    id: 'js-spread', title: 'Destructuring and spread',
    def: 'Destructuring takes values out of an object or list and puts them into variables in one line. Spread, written with three dots, copies everything from an object or list into a new one.',
    simple: ['Destructuring unpacks. `const { name, city } = user` makes two variables, name and city, from the facts of user.', 'With a list, the position decides: `const [first, second] = list`.', 'Spread packs everything into something new. `{ ...user, city: "Delhi" }` means: all facts of user, but with a different city. The old object stays as it was.'],
    like: ['Moving house', 'Destructuring is unpacking: you take the things out of the box and put each in its place. Spread is packing: everything from the old box goes into a new one, and you can add something.'],
    example: [['const pen = { name: "Pen", price: 10 };', 'An object with two facts.'], ['const { name, price } = pen;', 'Take both facts out into variables.'], ['const sale = { ...pen, price: 8 };', 'A new object: everything from pen, but with a new price.'], ['const [a, b] = ["Milk", "Eggs"];', 'Take values out of a list by position.'], ['console.log(name, price);', 'The variables from the object.'], ['console.log(sale.name, sale.price);', 'The name was copied, the price is new.'], ['console.log(b);', 'The second thing from the list.']],
    out: ['Pen 10', 'Pen 8', 'Eggs'],
    words: [['destructuring', 'Taking values out into variables.'], ['{ name } = user', 'Take the fact called name out of user.'], ['[a, b] = list', 'Take the first and the second value.'], ['...', 'Three dots, called spread: copy everything from here.']],
    remember: 'Braces on the left take out, and three dots copy in.',
    deep: [['Does the name have to match?', 'For objects, yes. The variable has the same name as the fact. For lists, you choose the names, because only the position counts.'], ['What if a fact is missing?', 'You get undefined. You can give a default value: const { city = "Unknown" } = user.'], ['Why does the order matter with spread?', 'The last one wins. { ...user, city: "Delhi" } changes the city. { city: "Delhi", ...user } puts the old city back.']],
    flow: { inputs: {}, nodes: { user: 'user', vars: 'name, city', moved: 'moved', list: 'list', longer: 'longer' },
      code: () => `const user = { name: "Asha", city: "Pune" };
const { name, city } = user;
const moved = { ...user, city: "Delhi" };
const list = ["Milk"];
const longer = [...list, "Eggs"];
console.log(name, city);
console.log(moved.name, moved.city);
console.log(longer.length);`,
      steps: () => [
        { l: 1, t: 'An object with two facts.', m: ['code', 'user', '{ }'], s: { user: ['name: Asha', 'city: Pune'] } },
        { l: 2, t: 'Destructuring takes both facts out and makes two variables. The object does not change.', m: ['user', 'vars', 'facts'], s: { vars: ['name: Asha', 'city: Pune'] } },
        { l: 3, t: 'The three dots copy all facts into a new object. After that, city is replaced.', m: [['user', 'moved', 'copy'], ['code', 'moved', 'Delhi']], s: { moved: ['name: Asha', 'city: Delhi'] } },
        { l: 4, t: 'The same works with lists. This one has one thing in it.', m: ['code', 'list', 'Milk'], s: { list: 'Milk' } },
        { l: 5, t: 'Copy everything from list into a new list, and add Eggs at the end.', m: [['list', 'longer', 'Milk'], ['code', 'longer', 'Eggs']], s: { longer: 'Milk, Eggs' } },
        { l: 6, t: 'The variables hold the values from the first object.', m: ['vars', 'console', 'Asha'], o: 'Asha Pune' },
        { l: 7, t: 'The new object has the new city. The old object still says Pune.', m: ['moved', 'console', 'Delhi'], o: 'Asha Delhi', ask: ['Which city does the old object, user, have now?', 'Pune', 'Delhi', 'None'] },
        { l: 8, t: 'The new list has two things. This is how you will change lists in React.', m: ['longer', 'console', 2], o: '2' },
      ] },
    traps: [['Mixing up the brackets', 'Use { } for objects and [ ] for lists. The wrong one gives an error or undefined.'], ['Putting the dots last', '`{ city: "Delhi", ...user }` puts the old city back. Write the dots first and the change after them.']],
    practice: { task: 'Use destructuring to take `title` and `price` out of `book`. Then make a new object `sale` with everything from `book`, but with the price `200`. At the end, make `cart2` with everything from `cart` and `"Pen"` at the end.',
      starter: `const book = { title: "Stories", price: 300 };
const cart = ["Book"];

// take title and price out of book

const sale = {};
const cart2 = [];`,
      hint: 'const { title, price } = book; then { ...book, price: 200 } and [...cart, "Pen"].',
      solution: `const book = { title: "Stories", price: 300 };
const cart = ["Book"];

const { title, price } = book;

const sale = { ...book, price: 200 };
const cart2 = [...cart, "Pen"];`,
      tests: [['title and price are variables', 'title === "Stories" && price === 300'], ['sale costs 200 and keeps the title', 'sale.price === 200 && sale.title === "Stories"'], ['cart2 has Book and Pen', 'cart2.join() === "Book,Pen"'], ['The old ones are unchanged', 'book.price === 300 && cart.length === 1']] },
  },
  {
    id: 'js-modules', title: 'Import and export', files: true,
    def: 'Export makes something from one file available to other files. Import brings it into the file where you need it.',
    simple: ['A real project has many files. What you write in one file belongs only to that file. Other files cannot see it.', 'If another file should use it, write `export` in front of it. In the other file, write `import`, the name, and where it comes from.', 'There are two kinds. A file can share many things by name, and one main thing with `export default`.'],
    like: ['A shop window', 'A shop has many things in the back room. Only what is in the window can be bought. export puts something in the window, and import is buying it.'],
    example: [['// file: price.js', 'The first file.'], ['export const tax = 5;', 'Share the number tax by its name.'], ['export const addTax = price => price + tax;', 'Share a function too.'], ['// file: App.js', 'The second file.'], ['import { addTax } from "./price.js";', 'Bring in addTax. The dot and slash mean: the same folder.'], ['console.log(addTax(10));', 'Use it as if it were written here.']],
    out: ['15'],
    words: [['export', 'Other files may use this.'], ['import', 'Bring something in from another file.'], ['{ name }', 'Braces: something that was shared by its name.'], ['export default', 'The one main thing of a file. It is imported without braces.'], ['./', 'The same folder.']],
    remember: 'export puts it in the window, and import takes it.',
    deep: [['When do I use braces?', 'For things shared by name: import { useState } from "react". For the default thing, no braces: import App from "./App.jsx".'], ['Why is there no ./ in front of react?', 'Because react is not your file. It is a package that you installed.'], ['Can I change the name?', 'For a default import, you choose the name yourself. For others, write import { addTax as withTax }.']],
    flow: { inputs: {}, nodes: { a: 'price.js (all it has)', w: 'Shared with others', b: 'App.js' },
      code: () => `// file: price.js
const secret = 3;
export const addTax = price => price + 5;

// file: App.js
import { addTax } from "./price.js";
console.log(addTax(100));
console.log(typeof secret);`,
      steps: () => [
        { l: 2, t: 'In the first file there is a variable without export. It belongs only to this file.', m: ['code', 'a', 'secret'], s: { a: ['secret'] } },
        { l: 3, t: 'addTax has export in front of it…', m: ['code', 'a', 'addTax'], s: { a: ['secret', 'addTax'] } },
        { l: 3, t: '…so it is put in the shop window. secret is not.', m: ['a', 'w', 'addTax'], s: { w: ['addTax'] } },
        { l: 6, t: 'The second file asks for addTax by its name and gets it.', m: ['w', 'b', 'addTax'], s: { b: ['addTax'] } },
        { l: 7, t: 'Now the second file can use it: 100 + 5.', m: ['b', 'console', 105], o: '105' },
        { l: 8, t: 'secret was never shared, so this file does not know it.', m: ['b', 'console', '?'], o: 'undefined', ask: ['Can App.js use secret?', 'No, it was not exported', 'Yes, it is in the same project', 'Yes, but only once'] },
      ] },
    traps: [['Forgetting the braces', '`import useState from "react"` looks for the default thing. Write `import { useState } from "react"`.'], ['Forgetting ./ for your own files', '`import App from "App.jsx"` looks for an installed package. Write `"./App.jsx"`.']],
    practice: { task: 'Two files are shown. Share `greet` from `text.js` and use it in `App.js`. Then show the result of `greet("Asha")`.',
      starter: `// file: text.js
const greet = name => "Hello, " + name;

// file: App.js

console.log("...");`,
      hint: 'Write export in front of const greet. In App.js, the braces hold the name: import { greet } from "./text.js".',
      solution: `// file: text.js
export const greet = name => "Hello, " + name;

// file: App.js
import { greet } from "./text.js";
console.log(greet("Asha"));`,
      tests: [['greet is exported', '/export const greet/.test(source)'], ['App.js imports it with braces', '/import\\s*\\{\\s*greet\\s*\\}\\s*from\\s*"\\.\\/text\\.js"/.test(source)'], ['The console shows “Hello, Asha”', 'logs.includes("Hello, Asha")']] },
  },

{ id: 'js-package', title: 'package.json', json: true, head: 'npm install and npm run dev, step by step',
  def: 'package.json is a small text file in the main folder of your project. It holds the project’s name, the packages it needs and the commands you can run.',
  simple: ['Every React project has one. When you run `npm install`, npm reads this file, downloads the packages on the list and puts them in the folder `node_modules`.', 'You share only the list, not the packages. Another person gets your project, runs `npm install`, and has everything they need.', 'The file is written in JSON. It looks like a JavaScript object, but the rules are stricter.'],
  like: ['A recipe card', 'The card has the name of the dish, the ingredients and the steps. You give your friend the card and not a bag of food. The friend goes shopping, and that is npm install.'],
  example: [['{', 'The file is one big object.'], ['  "name": "shop",', 'The name of the project: small letters, no spaces.'], ['  "private": true,', 'npm refuses to put this project online by accident.'], ['  "version": "0.0.0",', 'The version of your own project.'], ['  "type": "module",', 'All .js files may use import and export.'], ['  "scripts": { "dev": "vite", "build": "vite build" },', 'Short names for commands: npm run dev.'], ['  "dependencies": { "react": "^19.3.1", "react-dom": "^19.3.1" },', 'Packages that your app needs to run.'], ['  "devDependencies": { "vite": "^8.4.6" }', 'Tools that you need only while you build the app.'], ['}', 'No comma after the last line.']],
  words: [['npm', 'The program that downloads packages. It comes with Node.js.'], ['package', 'Ready-made code from someone else, such as react.'], ['script', 'A short name for a command.'], ['node_modules', 'The folder with the downloaded packages.'], ['package-lock.json', 'The exact versions that were installed.']],
  remember: 'The list travels with your project. The packages do not.',
  deep: [['Do I write this file myself?', 'No. npm create vite@latest makes a React project with this file in it. In an empty folder, npm init -y makes a simple one. After that, npm install adds the packages for you.'], ['May I delete node_modules?', 'Yes. npm install brings it back. Never share this folder.'], ['May I write comments in it?', 'No. JSON has no comments, and npm stops with an error.']],
  need: 'Without this file, nobody knows which packages a project needs, in which version, or how to start it.',
  why: 'React itself is a package. This file brings it into your project, and its scripts start your app and build it for the internet.',
  daily: { uses: [['A new project', 'npm create vite@latest writes the file for you.'], ['A new team member', 'One npm install, and the project is ready.'], ['Every day', 'npm run dev starts your React app.']] },
  flow: { inputs: {}, terminal: true, nodes: { cmd: 'You type', reg: 'npm’s online store', nm: 'node_modules', lock: 'package-lock.json' },
    code: () => `{
  "scripts": {
    "dev": "vite"
  },
  "dependencies": {
    "react": "^19.3.1"
  },
  "devDependencies": {
    "vite": "^8.4.6"
  }
}`,
    steps: () => [
      { l: 1, t: 'You type npm install. npm opens package.json and reads it.', s: { cmd: 'npm install' } },
      { l: 6, t: 'The list says that you need react. npm asks for it in its online store, called the registry.', m: ['code', 'reg', 'react'], s: { reg: 'react?' } },
      { l: 6, t: 'The store sends react, and npm puts it in the folder node_modules.', m: ['reg', 'nm', 'react'], s: { nm: ['react 19.3.1'] }, ask: ['Where does npm put the package?', 'In node_modules', 'In package.json', 'In your src folder'] },
      { l: 9, t: 'The same happens with vite, the tool that runs your project.', m: [['code', 'reg', 'vite'], ['reg', 'nm', 'vite']], s: { reg: 'vite?', nm: ['react 19.3.1', 'vite 8.4.6'] } },
      { l: 9, t: 'npm writes the exact versions into package-lock.json, so that everybody gets the same ones.', m: ['nm', 'lock', 'exact'], s: { lock: ['react 19.3.1', 'vite 8.4.6'] } },
      { l: 3, t: 'Now you type npm run dev. npm finds dev under scripts. It stands for the command vite.', m: ['code', 'cmd', 'vite'], s: { cmd: ['npm run dev', '= vite'] }, ask: ['Where does npm look for the word dev?', 'Under scripts', 'Under dependencies', 'In node_modules'] },
      { l: 3, t: 'npm starts vite from node_modules. Your app is running, and you can open this address.', m: ['nm', 'console', 'vite'], o: 'http://localhost:5173/' },
    ] },
  traps: [['A comma after the last line', 'npm stops with `EJSONPARSE`. In JSON, there is no comma before a closing brace.'], ['Changing files inside node_modules', 'npm can overwrite them at any time. Change only package.json and your own files.']],
  practice: { task: 'npm cannot read this file. Correct the two mistakes. Then add a script `build` with the command `vite build`, and move `vite` to `devDependencies`.',
    starter: `{
  name: "shop",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
  },
  "dependencies": {
    "react": "^19.3.1",
    "react-dom": "^19.3.1",
    "vite": "^8.4.6"
  }
}`, hint: 'Look at the quotes around name, and at the comma after "vite". A list called devDependencies comes after dependencies.',
    solution: `{
  "name": "shop",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build"
  },
  "dependencies": {
    "react": "^19.3.1",
    "react-dom": "^19.3.1"
  },
  "devDependencies": {
    "vite": "^8.4.6"
  }
}`, tests: [['npm can read the file', 'pkg.name === "shop"'], ['npm run build is possible', 'pkg.scripts.build === "vite build"'], ['vite is only in devDependencies', 'pkg.devDependencies.vite && !pkg.dependencies.vite']] },
  steps: ['Put name in double quotes.', 'Remove the comma after "vite".', 'Add the script build.', 'Move vite to a new list, devDependencies.'],
  more: [
    T('Rules for writing it', ['Rule', 'Right', 'Wrong'], [5.33, 3.5, 3.5], [['Double quotes around every name and every text', '"name": "shop"', 'name: \'shop\''], ['A comma between two lines, but not after the last', '"a": 1, "b": 2', '"a": 1, "b": 2,'], ['true, false and numbers stand without quotes', '"private": true', '"private": "true"'], ['No comments', '', '// my project'], ['The file name has only small letters', 'package.json', 'Package.json'], ['It lies in the main folder of the project', 'shop/package.json', 'shop/src/package.json']], 'If npm shows EJSONPARSE, the message also names the place of the mistake. Look at the commas and quotes there.'),
    T('The fields in every React project', ['Field', 'What it does', 'Good to know'], [2.6, 4.9, 4.83], [['name', 'The name of your project.', 'Small letters, no spaces, at most 214 characters.'], ['version', 'The version of your project.', 'Must be there only if you publish the project.'], ['private', 'true stops npm from publishing it.', 'Keep it for every app.'], ['type', 'How Node.js reads your .js files.', '"module" allows import and export.'], ['scripts', 'Short names for commands.', 'Run them with npm run and the name.'], ['dependencies', 'Packages the app needs to run.', 'react, react-dom, axios'], ['devDependencies', 'Tools for you, the developer.', 'vite, eslint, test tools']], 'The order of the fields does not matter to npm. People put name and version first, because it is easier to read.'),
    T('All lists of packages', ['List', 'What goes in', 'How it gets there'], [3.0, 5.6, 3.73], [['dependencies', 'What the app needs while it runs.', 'npm install axios'], ['devDependencies', 'What only the developer needs.', 'npm install -D vite'], ['peerDependencies', '“I work with your react.” Used by packages for React.', 'You write it yourself.'], ['optionalDependencies', 'Nice to have. If it cannot be installed, npm goes on.', 'npm install -O name'], ['bundleDependencies', 'Packages that are packed into your own package.', 'npm install -B name'], ['overrides', 'Forces a version for a package inside another package.', 'You write it yourself.']], 'For an app, you need the first two. The others matter when you publish a package for other people.\n\nA question that comes often: does a tool in dependencies make the app bigger? No. Vite puts into the finished app only what your code imports. The two lists still help people to understand the project, and a server can skip the tools with npm install --omit=dev.\n\noverrides works only in the package.json of your main project.'),
    T('Scripts', ['You type', 'What happens'], [4.6, 7.73], [['npm run dev', 'npm looks for dev under scripts and runs its command.'], ['npm run', 'Shows all scripts of this project.'], ['npm test  or  npm start', 'These two names work without the word run.'], ['npm run dev -- --port 3000', 'Everything after the two dashes goes to the command itself.'], ['"check": "npm run lint && npm run build"', '&& means: run the second only if the first one worked.'], ['"prebuild"  and  "postbuild"', 'Run by themselves, before and after build.'], ['npx vite', 'Runs a tool from node_modules without a script.']], 'A script can use every tool in node_modules by its short name. That is why "dev": "vite" works, although typing vite in the terminal gives an error.'),
    T('Fields about the project', ['Field', 'What it says', 'Example'], [2.6, 5.0, 4.73], [['description', 'One sentence about the project.', '"A small shop"'], ['keywords', 'Words for the search on npm.', '["shop", "react"]'], ['author', 'The person who made it.', '"Asha Rao"'], ['contributors', 'Other people who helped.', '["Ravi", "Meena"]'], ['license', 'What others may do with the code.', '"MIT"'], ['homepage', 'The website of the project.', '"https://example.com"'], ['repository', 'Where the code is stored.', '"github:asha/shop"'], ['bugs', 'Where people report mistakes.', '"https://example.com/bugs"'], ['funding', 'Where people can give money.', '"https://example.com/help"']], 'None of these changes how your app runs. They are for people and for the npm website.'),
    T('Fields for packages you publish', ['Field', 'What it does'], [2.6, 9.73], [['main', 'The file that opens when someone uses your package. Without it: index.js.'], ['exports', 'The newer way: a list of the files others may use. All other files are closed.'], ['imports', 'Short names for your own files. They begin with #.'], ['browser', 'A different file for the browser.'], ['bin', 'Makes a command that people can type in the terminal.'], ['files', 'Which files are uploaded. package.json, README and LICENSE always are.'], ['man, directories', 'Help pages and folder names. Rarely used.'], ['publishConfig', 'Settings that count only when you publish.']], 'You need these only when you publish a package. If exports and main are both there, new versions of Node.js use exports.'),
    T('Fields for tools and big projects', ['Field', 'What it does', 'Example'], [2.75, 5.5, 4.08], [['engines', 'Which Node.js you need. npm only warns.', '{ "node": ">=22" }'], ['devEngines', 'The same for your team, but npm can stop.', '{ "runtime": { … } }'], ['packageManager', 'Which program installs the packages.', '"pnpm@10.0.0"'], ['os, cpu', 'On which computers it runs.', '["darwin", "linux"]'], ['config', 'Values that your scripts can read.', '{ "port": "8080" }'], ['workspaces', 'Several projects in one folder.', '["apps/*"]'], ['peerDependenciesMeta', 'Marks a peer dependency as optional.', '{ "react": { … } }'], ['Fields of other tools', 'npm does not read them, but other tools do.', '"browserslist"']], 'npm does not use packageManager. A tool called Corepack reads it.\n\nOther names you may meet: types for TypeScript, sideEffects and module for tools like Vite, browserslist for the list of browsers.'),
    T('The files next to it', ['File', 'What is in it', 'Do you edit it?', 'Share it in Git?'], [3.2, 4.93, 2.3, 1.9], [['package.json', 'What you want: names and version rules.', 'Yes', 'Yes'], ['package-lock.json', 'What you got: the exact version of everything.', 'No, npm does', 'Yes'], ['node_modules', 'The packages themselves, often thousands of files.', 'Never', 'No'], ['.gitignore', 'What Git leaves out, such as node_modules.', 'Yes', 'Yes'], ['.npmrc', 'Settings for npm. It can hold secret keys.', 'Rarely', 'Not with keys in it']], 'Try it: delete node_modules, run npm install, and see that the project works again.'),
  ] },
{ id: 'js-versions', title: 'Package versions', json: true, head: 'What ^ allows, and when a version changes',
  def: 'A version is three numbers with dots, such as 19.3.1. They show how big a change is. The sign in front tells npm which newer versions it may install.',
  simple: ['The first number goes up when old code may stop working. The second goes up when something new was added. The third goes up when a mistake was corrected.', '`^19.3.1` means: 19.3.1 or newer, but below 20.0.0. npm writes the sign ^ for you.', '`package-lock.json` keeps the exact version that you got. So your app does not change by itself.'],
  like: ['A school book', 'A new print corrects spelling mistakes: third number. A new chapter is added: second number. A completely new edition, where your old page numbers are wrong: first number.'],
  example: [['"dependencies": {', 'The list of packages.'], ['  "react": "^19.3.1",', '19.3.1 or newer, but below 20.0.0.'], ['  "axios": "~1.23.0",', 'Only corrections: 1.23.0 or newer, but below 1.24.0.'], ['  "zod": "4.6.7",', 'No sign: exactly this version.'], ['  "clsx": "2.x",', 'Any version that begins with 2.'], ['  "zustand": ">=5.0.0 <6.0.0"', 'From 5.0.0 on, but below 6.0.0.'], ['}', 'The end of the list.']],
  words: [['major', 'The first number. Old code may stop working.'], ['minor', 'The second number. Something new, old code still works.'], ['patch', 'The third number. A mistake was corrected.'], ['^', 'New features and corrections are allowed.'], ['~', 'Only corrections are allowed.']],
  remember: '^ takes new features, ~ takes only corrections, and no sign takes exactly one version.',
  deep: [['Which sign should I use?', 'Keep the ^ that npm writes. The lock file already keeps your versions the same.'], ['Can a small update still break my app?', 'Yes. The three numbers are a promise made by people, and people make mistakes. Test after every update.'], ['Why is ^0.4.2 different?', 'A package below 1.0.0 is not finished. There, ^ allows only 0.4.2 up to, but not including, 0.5.0.']],
  need: 'Packages change all the time. If you take every new version, your app can break overnight. If you take none, you miss important corrections.',
  why: 'React, react-dom and your other packages must fit together. The version rules keep them in step, and you decide when a big change comes in.',
  daily: { uses: [['react and react-dom', 'Always keep both at the same version.'], ['A safety warning', 'npm audit tells you which package to update.'], ['A big new React', 'npm install react@latest react-dom@latest']] },
  flow: { inputs: {}, terminal: true, nodes: { rule: 'package.json allows', reg: 'npm’s online store', inst: 'node_modules', lock: 'package-lock.json' },
    code: () => `// in package.json: "react": "^19.3.1"
npm install

// some weeks later
npm install
npm outdated
npm update
npm install react@latest
npm ci`,
    steps: () => [
      { l: 1, t: 'The rule in the file: 19.3.1 or newer, but below 20.0.0.', m: ['code', 'rule', '^19.3.1'], s: { rule: ['^19.3.1', 'below 20'] } },
      { l: 2, t: 'The newest version in the store is 19.3.1. It fits, so npm installs it.', m: ['reg', 'inst', '19.3.1'], s: { reg: '19.3.1', inst: '19.3.1' } },
      { l: 2, t: 'npm writes the exact version into the lock file.', m: ['inst', 'lock', '19.3.1'], s: { lock: '19.3.1' } },
      { l: 4, t: 'Imagine that some weeks have passed. The store now has 19.4.0 and 20.0.0 as well.', s: { reg: ['19.3.1', '19.4.0', '20.0.0'] } },
      { l: 5, t: 'npm looks in the lock file first. 19.3.1 still fits the rule, so nothing changes.', m: ['lock', 'inst', '19.3.1'], s: { inst: '19.3.1' }, ask: ['You run npm install again. Which version do you have now?', 'Still 19.3.1', '19.4.0', '20.0.0'] },
      { l: 6, t: 'npm outdated only shows what is new. wanted fits your rule, and latest is the newest of all.', m: ['reg', 'console', '19.4.0'], o: 'wanted 19.4.0, latest 20.0.0' },
      { l: 7, t: 'npm update takes the newest version that fits the rule. 20.0.0 is not allowed.', m: [['reg', 'inst', '19.4.0'], ['inst', 'lock', '19.4.0']], s: { inst: '19.4.0', lock: '19.4.0' }, ask: ['The rule is ^19.3.1. What does npm update install?', '19.4.0', '20.0.0', '19.3.1'] },
      { l: 8, t: 'The big step comes only when you ask for it. npm also changes the rule in package.json.', m: [['reg', 'inst', '20.0.0'], ['inst', 'lock', '20.0.0'], ['inst', 'rule', '^20.0.0']], s: { inst: '20.0.0', lock: '20.0.0', rule: ['^20.0.0', 'below 21'] } },
      { l: 9, t: 'On a server, use npm ci. It deletes node_modules and installs exactly what the lock file says.', m: ['lock', 'inst', '20.0.0'], s: { inst: '20.0.0' } },
    ] },
  traps: [['Deleting the lock file to solve a problem', 'You can get many new versions at once, and other people get different ones. Keep the file and share it in Git.'], ['Updating everything in one go', 'If something breaks, you don’t know why. Do one big update, test the app, and save it in Git. Then do the next.']],
  practice: { task: 'Change the signs. `react` may get new features. `axios` may get only corrections. `zod` must stay at exactly this version.',
    starter: `{
  "dependencies": {
    "react": "19.3.1",
    "axios": "1.23.0",
    "zod": "^4.6.7"
  }
}`, hint: '^ allows new features, ~ allows only corrections, and no sign means exactly this version.',
    solution: `{
  "dependencies": {
    "react": "^19.3.1",
    "axios": "~1.23.0",
    "zod": "4.6.7"
  }
}`, tests: [['react begins with ^', 'pkg.dependencies.react === "^19.3.1"'], ['axios begins with ~', 'pkg.dependencies.axios === "~1.23.0"'], ['zod has no sign', 'pkg.dependencies.zod === "4.6.7"']] },
  steps: ['Say what each package is allowed to do.', 'Put ^ in front of the react version.', 'Put ~ in front of the axios version.', 'Remove the sign from zod.'],
  more: [
    T('The three numbers', ['Number', 'Name', 'It goes up when', 'After 19.3.1 comes', 'Your work'], [1.5, 1.6, 4.33, 2.4, 2.5], [['19', 'major', 'old code may stop working', '20.0.0', 'Read the notes, then test'], ['3', 'minor', 'something new was added', '19.4.0', 'Test for a moment'], ['1', 'patch', 'a mistake was corrected', '19.3.2', 'Usually none']], 'When a number goes up, all numbers to its right start again at 0. The system is called semantic versioning, or semver.'),
    T('All signs', ['You write', 'npm may install', 'In words'], [2.9, 4.6, 4.83], [['^19.3.1', '19.3.1 up to, not including, 20.0.0', 'New features and corrections'], ['~19.3.1', '19.3.1 up to, not including, 19.4.0', 'Only corrections'], ['19.3.1', 'only 19.3.1', 'Exactly this one'], ['19.x  or  19', '19.0.0 up to, not including, 20.0.0', 'Any version 19'], ['>=18', '18.0.0 and everything after it', 'No upper limit, so be careful'], ['18 || 19', 'any version 18 or 19', '|| means or'], ['1.2.0 - 1.4.0', '1.2.0 up to and including 1.4.0', 'From, to'], ['*', 'every version', 'Avoid it']], 'Test yourself: cover the middle column and say which versions are allowed.'),
    T('Special cases', ['You write', 'What it means'], [3.9, 8.43], [['^0.4.2', 'Below 1.0.0, ^ is stricter: 0.4.2 up to, not including, 0.5.0.'], ['^0.0.3', 'Only 0.0.3.'], ['2.0.0-beta.1', 'A test version before 2.0.0. You get it only if you ask for it.'], ['react@latest', 'latest is a label for the newest finished version.'], ['react@next', 'next is a label that some projects use for test versions.'], ['file:../my-package', 'A package from a folder on your computer.'], ['github:user/project', 'A package straight from GitHub.']], 'npm view react dist-tags shows all labels of a package.'),
    T('Commands for versions', ['You type', 'What happens'], [4.6, 7.73], [['npm install axios', 'Adds the newest version, with ^ in front.'], ['npm install axios@1.23.0', 'Adds version 1.23.0. npm still writes ^ in front.'], ['npm install -E axios', 'Adds the exact version, without a sign.'], ['npm outdated', 'Shows which packages have newer versions.'], ['npm update', 'Installs the newest versions that your rules allow.'], ['npm install axios@latest', 'Takes the newest version, even over a big step.'], ['npm ls react', 'Shows which version you have.'], ['npm view react versions', 'Shows all versions in the store.'], ['npm uninstall axios', 'Removes the package and its line in package.json.']], 'npm update changes the lock file. It does not change the rule in package.json, unless you add --save.'),
    T('Update safely, step by step', ['Step', 'What you do', 'Why'], [1.0, 6.0, 5.33], [['1', 'Save your work in Git.', 'You can always go back.'], ['2', 'npm outdated', 'See what is new.'], ['3', 'npm update, then test the app.', 'Small steps first.'], ['4', 'Read the notes of one big new version.', 'They say what you must change.'], ['5', 'npm install name@latest, then test again.', 'One big step at a time.'], ['6', 'Save package.json and package-lock.json together.', 'Everybody gets the same versions.']], 'If an update breaks the app, get both files back from Git and run npm ci.'),
    T('The version of your own project', ['You type', 'Before', 'After', 'Use it when you'], [4.6, 1.8, 1.8, 4.13], [['npm version patch', '1.0.0', '1.0.1', 'corrected a mistake'], ['npm version minor', '1.0.0', '1.1.0', 'added something new'], ['npm version major', '1.0.0', '2.0.0', 'changed something that breaks old code']], 'In a Git project, this command also saves a commit and a tag. It works only if all your changes are saved in Git. For a private app, many teams leave the version at 0.0.0.'),
  ] },
{ id: 'js-module-type', title: '"type": "module"', short: 'type: module', head: 'import in .js files, without .mjs',
  def: '"type": "module" is a line in package.json. It tells Node.js to read every .js file as a modern module, so you can use import and export without the file ending .mjs.',
  simple: ['There are two ways to share code. The modern way is `import` and `export`. The old way is `require`.', 'Node.js must know which way a file uses. The ending `.mjs` says modern, and `.cjs` says old. The ending `.js` says nothing.', 'So Node.js looks into the nearest package.json. The line `"type": "module"` answers for all .js files at once. You don’t need .mjs any more.'],
  like: ['A sign at the entrance', 'In a school, every person could wear a badge: “I speak English”. That is .mjs on every file. Or you put one sign at the entrance: “We speak English here”. That is "type": "module".'],
  example: [['// package.json', 'The first file.'], ['{ "type": "module" }', 'The sign at the entrance.'], ['// price.js', 'An ordinary ending, not .mjs.'], ['export const addTax = price => price + 5;', 'export works.'], ['// app.js', 'The file you start with node app.js.'], ['import { addTax } from "./price.js";', 'import works. Node.js needs the ending .js here.'], ['console.log(addTax(100));', 'Use the function.']],
  out: ['105'],
  words: [['.js', 'Ordinary ending. package.json decides.'], ['.mjs', 'Always the modern way.'], ['.cjs', 'Always the old way.'], ['ES module', 'The name of the modern way: import and export.'], ['CommonJS', 'The name of the old way: require and module.exports.']],
  remember: 'One line in package.json replaces .mjs in every file name.',
  deep: [['What happens without the line?', 'Node.js reads a .js file the old way first. If it finds import or export, newer versions (20.19, 22.7 and later) try again the modern way. That costs time, and Node.js shows a warning in some cases. So always write the line.'], ['Do my React components need it?', 'Files in src are read by Vite, and Vite always understands import. The line is important for files that Node.js reads itself, such as vite.config.js.'], ['Does it count for packages in node_modules?', 'No. Every package has its own package.json, and Node.js uses the nearest one.']],
  need: 'Without the line, Node.js has to guess how to read a .js file. Or you have to give every single file the ending .mjs.',
  why: 'Vite writes this line into every new React project. Then vite.config.js and your own scripts can use import, just like your components.',
  daily: { uses: [['vite.config.js', 'import react from "@vitejs/plugin-react"'], ['Your own scripts', 'node seed.js can use import.'], ['Old files', 'Name them .cjs, and require still works.']] },
  flow: { inputs: {}, terminal: true, nodes: { file: 'Node.js opens', type: 'package.json says', mode: 'The file is read as' },
    code: () => `// package.json
{ "type": "module" }

// app.js
import { addTax } from "./price.js";
console.log(addTax(100));

// old.cjs
const path = require("path");
console.log(typeof path.join);`,
    steps: () => [
      { l: 4, t: 'You run node app.js. The ending .js does not say how to read the file.', m: ['code', 'file', 'app.js'], s: { file: 'app.js  →  modern or old?' } },
      { l: 2, t: 'So Node.js looks into the nearest package.json and finds the type.', m: ['code', 'type', 'module'], s: { type: 'module' } },
      { l: 2, t: 'module means: read every .js file here the modern way.', m: ['type', 'mode', 'module'], s: { mode: ['ES module', 'import works'] } },
      { l: 5, t: 'import works, although the file is not called .mjs. price.js is read in the same way.', m: ['code', 'file', 'price.js'], s: { file: 'app.js, price.js' }, ask: ['The files end in .js, not in .mjs. Does import work?', 'Yes, because of the type', 'No, it needs .mjs', 'Only in app.js'] },
      { l: 6, t: 'The program prints 100 + 5.', m: ['code', 'console', '105'], o: '105' },
      { l: 8, t: 'Now you run node old.cjs. This ending gives the answer itself, so the type is not used.', m: [['code', 'file', 'old.cjs'], ['file', 'mode', 'old']], s: { file: 'old.cjs', type: 'not used', mode: ['CommonJS', 'require works'] }, ask: ['old.cjs uses require. Does it still work?', 'Yes, .cjs is always the old way', 'No, the type is module', 'Only without package.json'] },
      { l: 10, t: 'The old way still works next to the modern one.', m: ['code', 'console', 'function'], o: 'function' },
    ] },
  traps: [['Leaving out the file ending', '`from "./price"` gives an error in Node.js. Write `from "./price.js"`. In React files, Vite finds it without the ending.'], ['Using require after the change', 'In a .js file, `require` is now an error. Use `import`, or give the file the ending .cjs.']],
  practice: { task: 'This project uses the ending .mjs. Change it so that all files end in .js and `import` still works.',
    starter: `// package.json
{
  "name": "shop"
}

// price.mjs
export const addTax = price => price + 5;

// app.mjs
import { addTax } from "./price.mjs";
console.log(addTax(100));`, hint: 'Three things change: a new line in package.json, two file names, and the name inside the import.',
    solution: `// package.json
{
  "name": "shop",
  "type": "module"
}

// price.js
export const addTax = price => price + 5;

// app.js
import { addTax } from "./price.js";
console.log(addTax(100));`, tests: [['package.json has "type": "module"', '/"type": "module"/.test(source)'], ['No file name has .mjs', '!/mjs/.test(source)'], ['node app.js prints 105', 'logs[0] === "105"']] },
  steps: ['Put a comma after "shop".', 'Add the line "type": "module".', 'Rename both files from .mjs to .js.', 'Change the name in the import too.'],
  more: [
    T('Which ending means what', ['Ending', 'type is "module"', 'type is "commonjs"', 'No type line'], [1.6, 2.9, 3.1, 4.73], [['.js', 'Modern', 'Old', 'Old first. New Node.js versions then try modern.'], ['.mjs', 'Modern', 'Modern', 'Modern'], ['.cjs', 'Old', 'Old', 'Old'], ['.jsx', 'Vite reads it', 'Vite reads it', 'Vite reads it. Node.js cannot run it.']], 'Modern means import and export (ES modules). Old means require and module.exports (CommonJS).\n\nThe nearest package.json counts. A folder with its own package.json can have a different type.\n\nNew Node.js versions means 20.19, 22.7 and later.'),
    T('The old way and the modern way', ['You want to', 'Old: CommonJS', 'Modern: ES module'], [2.73, 4.6, 5.0], [['share by name', 'exports.tax = 5;', 'export const tax = 5;'], ['share one thing', 'module.exports = App;', 'export default App;'], ['get by name', 'const { tax } = require("./a");', 'import { tax } from "./a.js";'], ['get one thing', 'const App = require("./App");', 'import App from "./App.js";'], ['know the folder', '__dirname', 'import.meta.dirname'], ['wait for a result', 'only inside an async function', 'await also works at the top']], 'You will see the old way in older projects and in answers on the internet. You need to recognise it, not write it.'),
    T('From .mjs to .js', ['Step', 'What you do', 'How'], [1.0, 5.6, 5.73], [['1', 'Add the type to package.json.', 'npm pkg set type=module'], ['2', 'Rename the files.', 'price.mjs → price.js'], ['3', 'Change the name in every import.', 'from "./price.js"'], ['4', 'Rename files that use require.', 'old.js → old.cjs'], ['5', 'Start the project and test it.', 'npm run dev']], 'Do step 4 before you start the project. Files with require are what usually breaks.'),
    T('Errors and what to do', ['Node.js says', 'Why', 'What to do'], [5.2, 3.5, 3.63], [['Cannot use import statement outside a module', 'The file is read the old way.', 'Add "type": "module".'], ['require is not defined in ES module scope', 'The file is read the modern way.', 'Use import, or name it .cjs.'], ['Cannot find module … (ERR_MODULE_NOT_FOUND)', 'The ending is missing, or the name is wrong.', 'Write "./price.js".'], ['__dirname is not defined in ES module scope', '__dirname is from the old way.', 'Use import.meta.dirname.'], ['Unknown file extension ".jsx"', 'Node.js cannot run JSX.', 'Start it with npm run dev.']], 'Try it: make each of these errors on purpose. You remember an error that you have seen once.'),
  ] },
];
