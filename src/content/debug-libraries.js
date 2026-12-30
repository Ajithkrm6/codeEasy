// Debugging course, part 3: silent bugs, npm and Vite, libraries and prevention.
import { T } from './table.js';

export default [
{ id: 'dbg-silent', title: 'Bugs without a message', head: 'Two searches at once: the slow answer wins',
  def: 'Some bugs give no error message. The program runs, but the screen is old, a number is wrong, or something happens twice. You find them by comparing what you want with what you get.',
  simple: ['No message means: JavaScript could do everything you wrote. But you wrote something other than you meant.', 'In React, most of these bugs come from three things: a changed old object, an old value inside a function, and answers that arrive in the wrong order.', 'Say aloud what should happen in each step. Then check each step with a tool.'],
  like: ['A recipe with salt instead of sugar', 'You follow every step, and nobody complains. The cake looks fine. Only when you taste it do you notice the mistake.'],
  example: [['const cart = ["Tea"];', 'The cart in the state.'], ['const same = cart;', 'Not a copy, only a second name.'], ['same.push("Cup");', 'The old list is changed.'], ['console.log(same === cart);', 'true: React thinks that nothing is new and does not draw.'], ['const next = [...cart, "Pen"];', 'A new list with everything in it.'], ['console.log(next === cart);', 'false: something is new, so React draws.']],
  out: ['true', 'false'],
  words: [['stale', 'Old: a value from an earlier run.'], ['race', 'Two answers come, and the wrong one is last.'], ['mutate', 'To change the old object.'], ['side effect', 'Something outside of the component is changed.'], ['dependency', 'A value in the list at the end of an effect.']],
  remember: 'No message does not mean no mistake.',
  deep: [['How do I find a race?', 'Make the internet slow in the Network tab, and click or type quickly. Then the order changes and you can see the bug.'], ['Do libraries help?', 'Yes. TanStack Query always shows the answer for the current question. This is one good reason to use it.'], ['Why does it happen only for some people?', 'They have slower internet, other data, an older browser, or a different time zone.']],
  need: 'There is no red text, no file and no line. Such a bug can stay in an app for months, until a customer writes to you.',
  why: 'These bugs cost the most time in daily work. But they follow a few patterns. If you know the patterns, you know where to look.',
  daily: { uses: [['The screen stays old', 'Was the old list changed, instead of making a new one?'], ['The wrong result appears', 'Did a slow answer arrive last?'], ['An order is saved twice', 'Can people click the button two times?']] },
  flow: { inputs: {}, nodes: { page: 'On the screen', te: 'Request for “te”', tea: 'Request for “tea”' },
    code: () => `async function search(text) {
  const res = await fetch("/api/search?q=" + text);
  const list = await res.json();
  setResult(list);
}

search("te");
search("tea");`,
    steps: () => [
      { l: 7, t: 'Someone types “te”. The first request goes out. This time, the server is slow.', m: ['code', 'te', 'te'], s: { te: 'on its way' } },
      { l: 8, t: 'They go on typing: “tea”. The second request goes out as well.', m: ['code', 'tea', 'tea'], s: { tea: 'on its way' } },
      { l: 4, t: 'The second answer is faster. The screen shows the list for “tea”. That is right.', m: ['tea', 'page', 'tea list'], s: { tea: 'arrived', page: 'list for “tea”' } },
      { l: 4, t: 'Now the slow answer arrives. It replaces the right list with an old one.', m: ['te', 'page', 'te list'], s: { te: 'arrived late', page: 'list for “te”' }, ask: ['The answer for “te” arrives last. What is on the screen?', 'The list for “te”', 'The list for “tea”', 'Both lists'] },
      { l: 4, t: 'The field says “tea”, but the list is for “te”. There is no error message anywhere.', s: { page: ['field: tea', 'list for “te”'] } },
      { l: 2, t: 'The solution: when a new search begins, stop the old one. Its answer never arrives.', s: { te: 'stopped', page: 'list for “tea”' } },
    ] },
  traps: [['“It works on my computer”', 'Your internet is fast, and you know where to click. Test with 3G, with a phone, and with an empty account.'], ['Waiting with setTimeout', 'A pause of 500 ms hides a wrong order only on your computer. Correct the order itself.']],
  practice: { task: 'One click should add 3, but it adds only 1. There is no message. Find out why, and correct it.',
    starter: `import { useState } from "react";

export default function App() {
  const [n, setN] = useState(0);
  function addThree() {
    setN(n + 1);
    setN(n + 1);
    setN(n + 1);
  }
  return <button onClick={addThree}>{n}</button>;
}`, hint: 'n is the same old value in all three lines. Ask React for the newest value: setN(old => …).',
    solution: `import { useState } from "react";

export default function App() {
  const [n, setN] = useState(0);
  function addThree() {
    setN(old => old + 1);
    setN(old => old + 1);
    setN(old => old + 1);
  }
  return <button onClick={addThree}>{n}</button>;
}`, tests: [['One click shows 3', '(async () => { const s = await render(<App />); await s.click(s.all("button")[0]); return s.text === "3"; })()'], ['Two clicks show 6', '(async () => { const s = await render(<App />); await s.click(s.all("button")[0]); await s.click(s.all("button")[0]); return s.text === "6"; })()']] },
  steps: ['Print n in addThree: it is 0 three times.', 'So React hears “1” three times.', 'Hand over a function: old => old + 1.', 'Test one click and two clicks.'],
  more: [
    T('The screen does not change', ['Check', 'Reason', 'What to do'], [4.3, 4.3, 3.73], [['Is it a normal variable?', 'React does not notice it.', 'useState'], ['Is the old list changed?', 'push, sort and splice change it.', 'setList([...list, x])'], ['Is an old object changed?', 'user.name = "Ravi"', 'setUser({ ...user, name })'], ['Is the prop copied into state?', 'useState(price) reads it only once.', 'Use the prop itself'], ['Do you print it too early?', 'The new value comes in the next run.', 'Print above return'], ['Is it a ref?', 'A ref does not draw.', 'useState'], ['Is the answer stored anywhere?', 'The list is not loaded again after saving.', 'invalidateQueries']], 'sort is the sneaky one: it returns the list, so the code looks right, but it also changes the old one. Use toSorted or [...list].sort().', []),
    T('Effects that surprise you', ['You see', 'Reason', 'What to do'], [4.3, 4.3, 3.73], [['It runs for ever', 'No list at the end, or it changes its own value.', 'Correct the list'], ['It runs twice at the start', 'StrictMode, only in development.', 'Write a cleanup'], ['It uses an old value', 'The value is missing in the list.', 'Add it to the list'], ['It runs at every key press', 'A new object or function in the list.', 'Use a simple value: user.id'], ['A timer becomes faster and faster', 'The old timer was never stopped.', 'return () => clearInterval(t)'], ['It does not run', 'The list has not changed.', 'Which value should start it?']], 'Before you correct an effect, ask whether you need it. What you can calculate while drawing does not need an effect.', []),
    T('Twice, or not at all', ['You see', 'Reason', 'What to do'], [4.3, 4.3, 3.73], [['An order is saved twice', 'Two fast clicks.', 'disabled={isSaving}'], ['The page reloads when you send a form', 'This is what forms do.', 'e.preventDefault()'], ['A click also opens the card behind it', 'The click goes up to the parent.', 'e.stopPropagation()'], ['A click deletes the wrong row', 'The index is the key.', 'key={item.id}'], ['Enter does nothing', 'The button is not in a form.', 'form with onSubmit'], ['Everything is gone after a reload', 'State lives only in memory.', 'Server or localStorage']], '', []),
    T('Wrong text, numbers and dates', ['You see', 'Reason', 'What to do'], [4.3, 4.3, 3.73], [['0 stands on the page', 'items.length && <List />', 'items.length > 0 && <List />'], ['NaN', 'You calculate with text or undefined.', 'Number(x), and check the props'], ['[object Object]', 'An object was joined with text.', 'Show one field: user.name'], ['The date is one day off', 'The server uses UTC, and India is 5:30 ahead.', 'Store UTC, show local time'], ['true does not appear', 'React shows nothing for true and false.', 'String(done) or a text'], ['10 stands before 9', 'Sorted as text.', 'sort((a, b) => a - b)']], 'Dates: new Date("2027-01-01") is midnight in UTC. In India, this is 5:30 in the morning of the same day. In New York, it is still the evening before.', []),
  ] },
{ id: 'dbg-build', title: 'npm and Vite errors', head: 'Failed to resolve import: a package is missing',
  def: 'npm and Vite prepare your project before it runs. If a package is missing, a file has another name or the code cannot be read, they stop and write a message in the terminal or on a red screen.',
  simple: ['Scroll up to the first line with the word error. The lines below it are often only results.', 'Vite shows the file, the line and a small piece of your code. Correct this place and save. The page comes back by itself.', 'npm writes a code such as `ERESOLVE` or `E404`. The code tells you the kind of problem.'],
  like: ['Before the plane takes off', 'The crew checks the plane. If one door is open, nobody flies. It is annoying, but better than noticing it in the air.'],
  example: [['Failed to resolve import "axios"', 'What: Vite cannot find axios.'], ['from "src/App.jsx".', 'Where: in this file.'], ['Does the file exist?', 'A hint: maybe it is missing.'], ['npm install axios', 'The solution: install the package.'], ['npm run dev', 'Start again if the page does not come back.']],
  exLabel: 'From the message to the solution',
  words: [['resolve', 'Find the file for an import.'], ['build', 'Make the finished app in the folder dist.'], ['port', 'The number behind the address, such as 5173.'], ['.env', 'A file with settings for your app.'], ['ERESOLVE', 'Two packages want different versions.']],
  remember: 'Read the first error, not the last one.',
  deep: [['Which red text can I ignore?', 'Lines with “warn” do not stop anything. Read them later. Lines with “error” stop the work.'], ['Should I use --force when npm says so?', 'Not as the first step. It installs versions that may not fit together. First read which two packages do not fit.'], ['Why does it help to restart Vite?', 'Vite watches your files. But it reads .env and new packages mainly at the start.']],
  need: 'The page is red or does not start at all. New developers then often delete the whole project, although only one word is wrong.',
  why: 'You meet these errors on the first day of every project, when you change branches, and before you publish. There are only about ten kinds.',
  daily: { uses: [['After git pull', 'A colleague has added a package. Run npm install.'], ['A new computer', 'The version of Node.js is too old.'], ['Before publishing', 'npm run build finds what npm run dev does not see.']] },
  flow: { inputs: {}, terminal: true, nodes: { page: 'In the browser', vite: 'Vite looks for', pkg: 'package.json', nm: 'node_modules' },
    code: () => `// App.jsx
import axios from "axios";

// Terminal
npm run dev
npm install axios
npm run dev`,
    steps: () => [
      { l: 5, t: 'You got the newest code from a colleague and start the project.', s: { pkg: 'react', nm: 'react' }, o: 'http://localhost:5173/' },
      { l: 2, t: 'Vite reads App.jsx. It needs axios and looks in node_modules.', m: [['code', 'vite', 'axios'], ['vite', 'nm', 'axios?']], s: { vite: 'axios' } },
      { l: 2, t: 'There is no axios. Vite shows a red screen, with the file and the line.', m: ['vite', 'page', 'error'], s: { vite: 'axios: not found', page: ['Failed to', 'resolve import', '"axios"'] }, ask: ['axios is not in node_modules. What do you do?', 'npm install axios', 'Delete the import', 'Install React again'] },
      { l: 6, t: 'npm install axios writes it into package.json and puts it in node_modules.', m: [['code', 'pkg', 'axios'], ['pkg', 'nm', 'axios']], s: { pkg: ['react', 'axios'], nm: ['react', 'axios'] } },
      { l: 7, t: 'Start again. Now Vite finds everything, and the page appears.', m: [['nm', 'vite', 'axios'], ['vite', 'page', 'app']], s: { vite: 'axios: found', page: 'your app' } },
      { l: 7, t: 'If axios was already in package.json, the short form npm install is enough. It loads everything on the list.', s: {} },
    ] },
  traps: [['Putting secret keys in .env', 'Everything that begins with `VITE_` ends up in the finished app, and everybody can read it. Secret keys belong on the server.'], ['Publishing without npm run build', 'npm run dev forgives some mistakes. Before you publish, run `npm run build`, and then look at the result with `npm run preview`.']],
  practice: { regex: true, task: 'The browser says “process is not defined”. In Vite, settings begin with VITE_, and you read them with import.meta.env. Correct both files.',
    starter: `// .env
API_URL=https://api.example.com

// api.js
const url = process.env.API_URL;
export const getUsers = () => fetch(url + "/users");`, hint: 'Change the name in .env, and change process.env to import.meta.env. Then start npm run dev again.',
    solution: `// .env
VITE_API_URL=https://api.example.com

// api.js
const url = import.meta.env.VITE_API_URL;
export const getUsers = () => fetch(url + "/users");`, tests: [['The name in .env begins with VITE_', '/^VITE_API_URL=/m.test(source)'], ['The code uses import.meta.env.VITE_API_URL', '/import\\.meta\\.env\\.VITE_API_URL/.test(source)'], ['process is gone', '!/process/.test(source)']] },
  steps: ['Rename API_URL to VITE_API_URL in .env.', 'Write import.meta.env, not process.env.', 'Use the new name there too.', 'Stop npm run dev and start it again.'],
  more: [
    T('Messages from npm', ['Message', 'Usual reason', 'What to do'], [4.5, 4.0, 3.83], [['Missing script: "strat"', 'Misspelled, or not in scripts.', 'npm run shows all names'], ['ENOENT … package.json', 'You are in the wrong folder.', 'cd into your project'], ['E404 Not Found', 'No package has this name.', 'Check the spelling on npmjs.com'], ['ERESOLVE unable to resolve …', 'Two packages want different versions.', 'See “ERESOLVE” below'], ['EACCES permission denied', 'You may not write there.', 'Install without sudo, in the project'], ['EBADENGINE', 'Your Node.js is too old or too new.', 'Install the right version'], ['EJSONPARSE', 'package.json has a mistake.', 'A quote or a comma'], ['command not found: npm', 'Node.js is not installed.', 'nodejs.org, then a new terminal']], 'E404 can also be dangerous: a misspelled name may belong to a stranger’s package. Copy the name from the official guide.', [0]),
    T('Messages from Vite', ['Message', 'Usual reason', 'What to do'], [5.1, 3.7, 3.53], [['Failed to resolve import "axios"', 'The package is not installed.', 'npm install axios'], ['Failed to resolve import "./Card"', 'Wrong path or wrong name.', 'Check folder, capital letters'], ['Adjacent JSX elements must be wrapped …', 'Two tags without a parent.', 'Put <> … </> around them'], ['Expected corresponding JSX closing tag for \'p\'', 'A tag is not closed.', 'Add </p>'], ['"default" is not exported by "src/Card.jsx"', 'There is no export default.', 'Add it, or use { Card }'], ['Port 5173 is already in use', 'Another project is running.', 'Stop it with Ctrl+C'], ['process is not defined', 'Vite uses a different name.', 'import.meta.env.VITE_…']], 'Without --strictPort, Vite simply takes the next free port, for example 5174. Look at the address in the terminal, or you will look at the wrong project.', [0]),
    T('ERESOLVE: two packages don’t fit', ['Step', 'What you do'], [1.0, 11.33], [['1', 'Read “Found”: this is the version you have, for example react@19.3.1.'], ['2', 'Read “Could not resolve dependency”: this package wants another version, for example react@"^18".'], ['3', 'Is there a newer version of this package? Try npm install name@latest.'], ['4', 'No newer version? Then the package is no longer looked after. Search for another one.'], ['5', 'Only if you must: npm install --legacy-peer-deps. npm then ignores the conflict. Test your app very well.']], 'A real example: react-beautiful-dnd does not accept React 19. Its followers, such as @hello-pangea/dnd, do the same job.', []),
    T('When nothing helps', ['Step', 'What you do', 'Why'], [1.0, 6.6, 4.73], [['1', 'Save all files. Stop npm run dev with Ctrl+C, and start again.', 'Vite reads .env only at the start.'], ['2', 'Reload the page with Ctrl+Shift+R.', 'The browser had old files.'], ['3', 'Run npm install.', 'Someone has added a package.'], ['4', 'Compare node -v with your colleague.', 'Different versions behave differently.'], ['5', 'Delete node_modules, and run npm install.', 'Files in it were damaged.'], ['6', 'Run git status and git stash.', 'Is it one of your changes?'], ['7', 'Get the project into a new folder.', 'It works there? Compare both.']], 'Try the steps in this order. The first three solve most cases.\n\nDon’t delete package-lock.json. This would change many versions at once.', []),
    T('It works here, but not online', ['You see', 'Reason', 'What to do'], [4.0, 4.4, 3.93], [['Import not found, only online', 'card.jsx and Card.jsx. Linux sees a difference.', 'Use the exact name'], ['import.meta.env.VITE_… is undefined', 'The settings are missing online.', 'Set them, and build again'], ['404 when you reload /cart', 'The server looks for a file named cart.', 'Send all addresses to index.html'], ['White page, 404 for .js files', 'The app lies in a sub-folder.', 'Set base in vite.config.js'], ['CORS only online', 'The server allows only localhost.', 'Allow the new address'], ['Data does not load', 'The address still says localhost.', 'Use a VITE_ setting'], ['Short names and numbers in errors', 'The code was made small.', 'Open the link in the message']], 'Before you publish: npm run build, then npm run preview. This shows the finished app on your computer.', []),
    T('Settings with .env', ['You write', 'What it means'], [5.0, 7.33], [['VITE_API_URL=https://…', 'A setting for your app. No quotes and no spaces are needed.'], ['import.meta.env.VITE_API_URL', 'Read it in your code. The value is always text.'], ['.env.local', 'Only for your computer. Vite’s .gitignore leaves it out of Git.'], ['.env.production', 'Used only by npm run build.'], ['import.meta.env.DEV', 'true while you develop, false in the finished app.'], ['SECRET=…', 'Without VITE_, your page cannot read it. That is good.']], 'After a change in .env, start npm run dev again if the page does not show the new value.', [0]),
  ] },
{ id: 'dbg-libraries', title: 'Libraries', head: 'Write it yourself, or use a library?', outLabel: 'It prints:',
  def: 'A library is ready-made code that you add to your project. Other people wrote it, test it and correct it. You call its functions, so you don’t have to write everything yourself.',
  simple: ['Use a library when the problem is difficult, when many people have it, and when it is already solved well. Examples: dates, forms, and loading data.', 'Write it yourself when a few lines are enough. Each library makes the app bigger, needs updates and can have bugs.', 'Before you install one, check: is it looked after, is the guide good, how big is it, and does it fit your React?'],
  like: ['Bread from the baker', 'You could grow wheat and bake your own bread. But the baker does it every day, and better. For a slice of toast, though, you don’t buy a bakery.'],
  example: [['import { z } from "zod";', 'Get the library.'], ['const User = z.object({', 'Describe how a user must look.'], ['  age: z.number().min(18),', 'age is a number, and at least 18.'], ['});', 'End of the description.'], ['const result = User.safeParse({ age: 15 });', 'Check some data.'], ['console.log(result.success);', 'Not accepted.'], ['console.log(result.error.issues[0].message);', 'The library also explains why.']],
  out: ['false', 'Too small: expected number to be >=18'],
  words: [['library', 'Code that you call.'], ['framework', 'A frame that calls your code, such as Next.js.'], ['dependency', 'A package that your project needs.'], ['bundle', 'All code that the browser must load.'], ['licence', 'What you may do with the code.']],
  remember: 'First understand the problem. Then choose the library.',
  deep: [['Is React a library or a framework?', 'A library. It draws the screen. You choose the rest yourself: pages, data and forms. Next.js is a framework, because it decides these things for you.'], ['Should beginners use libraries?', 'First do it once by hand: a form with useState, and loading with useEffect. Then you know what the library does for you, and you can find mistakes.'], ['Many downloads, so it is good?', 'It is a good sign, but not enough. Old packages have many downloads too. Look at the date of the last version.']],
  need: 'If you write everything yourself, you spend weeks on problems that others have solved, and you forget special cases. If you install everything, your app becomes slow and hard to update.',
  why: 'Every React project uses libraries, and in interviews people ask why you chose one. You need reasons, and not only a name.',
  daily: { uses: [['Dates', 'Time zones and leap years are difficult. Use date-fns.'], ['Copy a list', 'One line is enough: [...list]. No library.'], ['Loading data', 'Storing, repeating, refreshing: TanStack Query.']] },
  flow: { inputs: {}, lib: true, nodes: { need: 'We need', own: 'Our own code', lib: 'Library', pick: 'Decision' },
    code: () => `const isEmpty = text => text.trim() === "";
console.log(isEmpty("  "));

const isEmail = text => text.includes("@");
console.log(isEmail("a@"));

const Email = z.email();
console.log(Email.safeParse("a@").success);`,
    steps: () => [
      { l: 1, t: 'We need a check: is this field empty? One line of our own is enough.', m: ['code', 'own', '1 line'], s: { need: 'empty field?', own: '1 line' } },
      { l: 2, t: 'It works for every case. A library would be too much here.', m: ['own', 'pick', 'own'], s: { pick: 'write it' }, o: 'true' },
      { l: 4, t: 'Now we need more: is this a real email address? We look for an @.', m: ['code', 'own', '@'], s: { need: 'real email?', own: 'has an @', pick: 'open' } },
      { l: 5, t: 'Our check says yes to “a@”. This is wrong. There are many special cases like this.', m: ['own', 'console', 'true'], s: { own: 'too simple' }, o: 'true', ask: ['Our check looks only for an @. What does it say to “a@”?', 'true, but this is wrong', 'false', 'An error'] },
      { l: 7, t: 'The library zod has an email check. Thousands of projects have tested it.', m: ['code', 'lib', 'z.email'], s: { lib: 'z.email()' } },
      { l: 8, t: 'zod says no. That is right.', m: ['lib', 'console', 'false'], s: {}, o: 'false' },
      { l: 7, t: 'So: the easy check we write ourselves, and for the difficult one we use the library.', m: ['lib', 'pick', 'zod'], s: { pick: 'use zod' } },
    ] },
  traps: [['Two libraries for the same job', 'Moment and date-fns, or two stores for state. Choose one, and remove the other.'], ['Copying without reading', 'An answer from 2019 may use an old version. Read the guide for the version in your package.json.']],
  practice: { regex: true, task: 'Two files use axios directly, and each one repeats the address. Put the address in one file, api.js, and use it in both. Then you can exchange the library later in one place.',
    starter: `// users.js
import axios from "axios";
export const getUsers = () =>
  axios.get("https://api.example.com/users");

// orders.js
import axios from "axios";
export const getOrders = () =>
  axios.get("https://api.example.com/orders");`, hint: 'axios.create({ baseURL: "…" }) gives you an axios that already knows the address.',
    solution: `// api.js
import axios from "axios";
export const api = axios.create({
  baseURL: "https://api.example.com",
});

// users.js
import { api } from "./api.js";
export const getUsers = () => api.get("/users");

// orders.js
import { api } from "./api.js";
export const getOrders = () => api.get("/orders");`, tests: [['The address stands only once', '(source.match(/https:/g) || []).length === 1'], ['axios is imported only once', '(source.match(/from "axios"/g) || []).length === 1'], ['Both files use api', '/api\\.get\\("\\/users"\\)/.test(source) && /api\\.get\\("\\/orders"\\)/.test(source)']] },
  steps: ['Make api.js and import axios there.', 'Write axios.create with the baseURL.', 'Import api in the other files.', 'Use only the end of the address: /users.'],
  more: [
    T('Why we use libraries, and what they cost', ['What you gain', 'What you pay'], [6.165, 6.165], [['You save days or weeks of work.', 'You must learn how it works.'], ['Special cases are already solved.', 'You can’t change everything.'], ['Many people test it every day.', 'Its bugs become your bugs.'], ['There is a guide, and there are examples.', 'The guide may be for another version.'], ['New colleagues may know it already.', 'You must update it for years.'], ['People with disabilities are often considered.', 'The browser has to load more code.']], '', []),
    T('Check it before you install it', ['Check', 'Where', 'Good sign'], [3.4, 4.6, 4.33], [['Is it looked after?', 'npmjs.com: last version', 'Something new this year'], ['Do many people use it?', 'npmjs.com: weekly downloads', 'Many, and not falling'], ['Is the guide good?', 'The website', 'You understand the first example'], ['Does it fit React 19?', 'npm view name peerDependencies', '19 is in the list'], ['How big is it?', 'bundlephobia.com', 'It fits the size of your problem'], ['Are there many open problems?', 'GitHub: Issues', 'People get answers'], ['May you use it at work?', 'npm view name license', 'MIT, ISC or Apache-2.0'], ['Is it safe?', 'npm audit, and the exact name', 'No warnings']], 'Try it: choose one library and fill in this table. Then decide, yes or no.', []),
    T('Write it yourself, or not?', ['Job', 'Better', 'Why'], [4.4, 3.4, 4.53], [['Copy a list, find an item', 'Yourself', 'JavaScript can do it'], ['Write a price: ₹1,200.00', 'Yourself', 'Intl.NumberFormat is in the browser'], ['Open and close a menu', 'Yourself', 'useState is enough'], ['A form with two fields', 'Yourself', 'useState is enough'], ['A form with twelve fields', 'React Hook Form, Zod', 'Many rules and messages'], ['Dates and time zones', 'date-fns', 'Many special cases'], ['Load, store and refresh data', 'TanStack Query', 'Difficult to do right'], ['Charts', 'Recharts', 'Weeks of work'], ['Sign-in and payment', 'A known service', 'Mistakes are dangerous']], 'Test yourself: cover the middle column and decide for each job.', []),
    T('Add a library step by step', ['Step', 'What you do'], [1.0, 11.33], [['1', 'Write down your problem in one sentence.'], ['2', 'Compare two or three libraries with the check list. Choose one.'], ['3', 'Read the first page of the guide, called Quick start or Getting started.'], ['4', 'Save in Git. Then npm install name.'], ['5', 'Build the smallest example from the guide in your project, and see it work.'], ['6', 'Put it in one place, such as api.js. The rest of your code uses this file.'], ['7', 'Save package.json and package-lock.json together in Git.']], 'Step 5 is important. If the small example works, and your own code does not, the mistake is in your code.', []),
    T('The library does not do what you want', ['Step', 'What you do', 'Why'], [1.0, 6.8, 4.53], [['1', 'Print what you hand over to it.', 'Mostly, this value is wrong.'], ['2', 'npm ls name: which version do you have?', 'The guide may be for another one.'], ['3', 'Compare with the example in the guide, word by word.', 'One option may be missing.'], ['4', 'Read the notes of the new version, called Changelog.', 'Names may have changed.'], ['5', 'Search in GitHub, under Issues.', 'You are often not the first.'], ['6', 'Build a small example with only this library.', 'It shows whose mistake it is.'], ['7', 'Write an issue, with this example.', 'Only now is it their bug.']], 'In most cases, step 1 already shows the mistake. It is almost always our own code, and not the library.', []),
    T('Words that people mix up', ['Word', 'What it is', 'Example'], [2.6, 6.0, 3.73], [['Library', 'You call it when you need it.', 'React, Axios, Zod'], ['Framework', 'It gives the frame and calls your code.', 'Next.js, Angular'], ['Tool', 'It helps you while you develop. It is not in the app.', 'Vite, ESLint, Prettier'], ['Component library', 'Ready-made buttons, menus and dialogs.', 'MUI, Radix, shadcn/ui'], ['Package', 'The box in which all of them arrive.', 'Everything on npm'], ['API', 'The list of functions or addresses you may use.', 'axios.get, /api/users']], '', []),
  ] },
{ id: 'dbg-stack', title: 'Libraries in a React project', head: 'One form, five libraries: from typing to saving', outLabel: 'On the screen:',
  def: 'React only draws the screen. For the other jobs, projects add a few well-known libraries. Each one has a clear job: loading data, forms, pages, shared state, looks or tests.',
  simple: ['Think of the job first: what is missing? Then take the library for this job.', 'Data from the server belongs in TanStack Query. Data that only the page knows belongs in useState, or in Zustand if many components need it.', 'If something breaks, ask which library had the value last. Look there first.'],
  like: ['A kitchen with several cooks', 'One washes, one cuts, one cooks. If the soup has sand in it, you go to the person who washes, and not to everybody.'],
  example: [['const { data, isPending, error } = useQuery({', 'TanStack Query keeps track of loading and errors.'], ['  queryKey: ["users"],', 'The name under which the answer is stored.'], ['  queryFn: () => axios.get("/api/users").then(r => r.data),', 'Axios loads the data.'], ['});', 'No useEffect, and no own state.'], ['if (isPending) return <p>Loading</p>;', 'The first picture.'], ['if (error) return <p>{error.message}</p>;', 'If it fails.'], ['return <p>{data.length} users</p>;', 'The answer is there.']],
  out: ['Loading', '2 users'],
  words: [['query', 'Load data and keep it.'], ['mutation', 'Change data on the server.'], ['cache', 'A place for answers, so they are not loaded again.'], ['store', 'State outside of the components.'], ['schema', 'The description of how data must look.']],
  remember: 'One job, one library, one place in your code.',
  deep: [['Do I need all of them?', 'No. A small page needs only React. Add a library when you feel the problem that it solves.'], ['Redux or Zustand?', 'Both keep shared state. Zustand is smaller and easier to begin with. You will meet Redux in many older and larger projects.'], ['fetch or Axios?', 'fetch is already in the browser. Axios adds comfort: it throws for bad status numbers, and it can add your sign-in key to each request.']],
  need: 'New developers open a real project and see thirty packages. Without knowing the job of each one, they don’t know where to look for a mistake.',
  why: 'Almost every company uses a similar set. If you know which library does what, you can read a new project in one day.',
  daily: { uses: [['The list is old', 'TanStack Query: was it told to load again?'], ['An error under a field', 'Zod: which rule was broken?'], ['The page address', 'React Router: which component belongs to it?']] },
  flow: { inputs: {}, nodes: { rhf: 'React Hook Form', zod: 'Zod', ax: 'Axios', tq: 'TanStack Query', zu: 'Zustand' },
    code: () => `const form = useForm({ resolver: zodResolver(User) });
const close = useDialog(state => state.close);

const save = useMutation({
  mutationFn: user => axios.post("/api/users", user),
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ["users"] });
    close();
  },
});

const onSubmit = form.handleSubmit(user => save.mutate(user));`,
    steps: () => [
      { l: 1, t: 'You fill in a form. React Hook Form keeps the typed values.', m: ['code', 'rhf', 'Asha'], s: { rhf: 'name: "Asha"' } },
      { l: 1, t: 'You click Save. Zod checks the values with your rules.', m: ['rhf', 'zod', 'Asha'], s: { zod: 'all rules ok' }, ask: ['Who checks whether the name is allowed?', 'Zod', 'Axios', 'Zustand'] },
      { l: 5, t: 'Everything is right. Axios sends the user to the server.', m: ['zod', 'ax', 'Asha'], s: { ax: ['POST /api/users', '201'] } },
      { l: 7, t: 'TanStack Query hears: the list of users is old. It loads the list again.', m: ['ax', 'tq', 'saved'], s: { tq: 'users: loading again' }, ask: ['The user is saved. Why does the list on the page change?', 'Query loads it again', 'The page reloads', 'Axios draws it'] },
      { l: 8, t: 'Zustand holds the state of the dialog. It is closed now.', m: ['code', 'zu', 'close'], s: { zu: 'dialog: closed' } },
      { l: 7, t: 'The new list arrives. Asha is on the screen, and nobody had to reload the page.', s: { tq: 'users: 3, with Asha' } },
      { l: 12, t: 'Is something wrong? Go along the same way: form, rules, request, list, dialog. You will find the place quickly.', s: {} },
    ] },
  traps: [['Copying server data into a store', 'Then you have it twice, and one copy gets old. Leave it in TanStack Query.'], ['Installing a library to avoid learning', 'If you don’t understand useEffect, TanStack Query will not make it clearer. First learn the idea, then use the library.']],
  practice: { task: 'You click “Next user”, but the page always shows user 1. There is no error. Look at `queryKey`: TanStack Query thinks that it is always the same question. Correct one line.',
    lib: true,
    starter: `import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getUser } from "./api";

export default function App() {
  const [id, setId] = useState(1);
  const { data } = useQuery({
    queryKey: ["user"],
    queryFn: () => getUser(id),
  });
  return (
    <button onClick={() => setId(id + 1)}>
      Next user: {data?.name}
    </button>
  );
}`, hint: 'Everything that queryFn uses must also be in queryKey.',
    solution: `import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getUser } from "./api";

export default function App() {
  const [id, setId] = useState(1);
  const { data } = useQuery({
    queryKey: ["user", id],
    queryFn: () => getUser(id),
  });
  return (
    <button onClick={() => setId(id + 1)}>
      Next user: {data?.name}
    </button>
  );
}`, tests: [['First, you see Asha', '(async () => { const s = await render(<App />); await wait(80); return s.has("Asha"); })()'], ['After a click, you see Ravi', '(async () => { const s = await render(<App />); await wait(80); await s.click(s.all("button")[0]); await wait(120); return s.has("Ravi"); })()']] },
  steps: ['Click the button: the name does not change.', 'So Query uses its stored answer.', 'Put id into queryKey.', 'Click again: now you see the next user.'],
  more: [
    T('Data, pages and state', ['Library', 'What it does', 'Use it when'], [2.9, 5.1, 4.33], [['Axios', 'Sends requests and reads the answers.', 'Many requests with the same address or key'], ['TanStack Query', 'Loads, stores, repeats and refreshes data.', 'Data comes from a server'], ['React Router', 'Shows a component for each address.', 'The app has several pages'], ['Zustand', 'Keeps state that many components need.', 'Cart, theme, open dialog'], ['Redux Toolkit', 'The same, with stricter rules.', 'Large teams, older projects'], ['Next.js', 'A framework: pages, server and React.', 'The page must be found by Google']], 'Next.js replaces Vite and React Router. You choose it at the beginning of a project, not later.', []),
    T('Forms, text and dates', ['Library', 'What it does', 'Use it when'], [2.9, 5.1, 4.33], [['React Hook Form', 'Keeps the values and errors of a form.', 'More than three or four fields'], ['Zod', 'Checks data with rules that you write.', 'Forms, and answers from a server'], ['date-fns', 'Calculates with dates and writes them.', '“3 days ago”, time zones'], ['Intl', 'Already in the browser. Prices and dates.', '₹1,200.00, 4 January'], ['react-i18next', 'The app in several languages.', 'English and Hindi'], ['lodash', 'Many small helpers.', 'Seldom. JavaScript can do most of it']], 'Moment is still in many old projects. Its own team says: don’t use it for new projects.', []),
    T('Looks', ['Library', 'What it does', 'Use it when'], [2.9, 5.1, 4.33], [['Tailwind CSS', 'Small classes for each style, in your JSX.', 'You design it yourself'], ['clsx', 'Joins classes, with conditions.', 'A button has several forms'], ['tailwind-merge', 'Removes classes that contradict each other.', 'Your component accepts className'], ['Radix, shadcn/ui', 'Menus and dialogs that work with the keyboard.', 'You need difficult parts'], ['MUI', 'A complete set with a finished look.', 'Pages for inside a company'], ['lucide-react', 'Icons as components.', 'You need icons'], ['Recharts', 'Charts as components.', 'Lines, bars, circles'], ['Motion', 'Smooth movement.', 'Things appear and disappear']], '', []),
    T('Quality', ['Tool', 'What it does', 'Use it when'], [2.9, 5.1, 4.33], [['ESLint, Oxlint', 'Finds mistakes while you type.', 'Always'], ['Prettier', 'Formats your code when you save.', 'Always'], ['TypeScript', 'Checks names and types before it runs.', 'More than a few files'], ['Vitest', 'Runs your tests.', 'Calculations and rules'], ['Testing Library', 'Clicks and types in tests, like a person.', 'Important components'], ['Playwright', 'Tests the whole app in a real browser.', 'Sign-in, buying'], ['MSW', 'Pretends to be the server.', 'The real one is not ready'], ['Sentry', 'Reports errors from the finished app.', 'After publishing']], 'These are devDependencies, except Sentry. It is part of the app.', []),
    T('Where does this state belong?', ['The value', 'Where it belongs', 'Example'], [4.6, 3.6, 4.13], [['Only one component needs it', 'useState', 'Is the menu open?'], ['Parent and child need it', 'State in the parent, props', 'Quantity and total'], ['Many components need it, seldom changed', 'Context', 'Language, theme'], ['Many components need it, often changed', 'Zustand', 'Cart'], ['It comes from the server', 'TanStack Query', 'Products, users'], ['It should be in the link', 'The address: ?page=2', 'Search, filter, page'], ['It is typed in a form', 'React Hook Form', 'Address, email']], 'This table answers one of the most common questions in real projects. If the value is in the wrong place, you get bugs without a message.', []),
    T('Common mistakes', ['You see', 'Reason', 'What to do'], [4.6, 4.0, 3.73], [['No QueryClient set', 'The provider is missing.', 'QueryClientProvider in main.jsx'], ['Old data for a new id', 'The id is not in queryKey.', '["user", id]'], ['The list is old after saving', 'Nobody told Query.', 'invalidateQueries'], ['data.map is not a function', 'Axios puts the answer in data.', 'res.data'], ['A field stays empty in the form', 'register is missing.', '{...register("name")}'], ['Age is refused, although it is 20', 'Fields give text, not numbers.', 'z.coerce.number()'], ['Everything runs at each change', 'useStore() without a choice.', 'useStore(s => s.cart)'], ['An error appears only after seconds', 'Query tries three more times.', 'retry: false in tests']], '', []),
  ] },
{ id: 'dbg-prevent', title: 'Preventing bugs', head: 'Who finds the mistake first: a tool, a test or the customer?', outLabel: 'In the terminal:',
  def: 'The best bug is one that never reaches people. Tools check your code while you type, tests check it before you publish, and reports tell you what happens afterwards.',
  simple: ['The earlier you find a mistake, the cheaper it is. In the editor, it costs a second. After publishing, it costs a day and an angry customer.', 'Use several nets behind each other. Each net finds something different.', 'When you correct a bug, write a test for it. Then the same bug cannot come back.'],
  like: ['Several goalkeepers', 'One goalkeeper cannot stop every ball. But if there are four, one behind the other, very few balls get through.'],
  example: [['import { test, expect } from "vitest";', 'The tool that runs the tests.'], ['import { total } from "./cart.js";', 'The function we want to check.'], ['test("adds the prices", () => {', 'The name says what should happen.'], ['  const cart = [{ price: 100 }, { price: 50 }];', 'Example data.'], ['  expect(total(cart)).toBe(150);', 'What we want to get.'], ['});', 'End of the first test.'], ['test("an empty cart costs 0", () => {', 'Special cases are the most important ones.'], ['  expect(total([])).toBe(0);', 'Nothing in it, so 0.'], ['});', 'Run it with npx vitest.']],
  out: ['2 passed'],
  words: [['lint', 'Check code without running it.'], ['test', 'Code that checks other code.'], ['expect', 'I want this result.'], ['error boundary', 'Keeps one broken part from breaking the page.'], ['monitoring', 'Watching the finished app.']],
  remember: 'Every corrected bug deserves a test.',
  deep: [['Must I test everything?', 'No. Test calculations, rules and the ways that earn money. A page with only text needs no test.'], ['Do I need TypeScript?', 'Not for learning React. For a project with several people, it is worth it, because it finds wrong names and missing props at once.'], ['Can an AI assistant find bugs?', 'Often, yes. It is good at explaining messages and suggesting tests. But it cannot see your running app and sometimes invents things. Check everything it says.']],
  need: 'Without checks, your customers find the bugs. Most of them don’t write to you. They simply leave.',
  why: 'In a team, many people change the same code. Tests and checks make sure that a change in one place does not quietly break another.',
  daily: { uses: [['While typing', 'The editor underlines a hook in the wrong place.'], ['Before saving in Git', 'npm run lint and the tests.'], ['After publishing', 'A report says: 12 people had this error.']] },
  flow: { inputs: {}, terminal: true, test: true, nodes: { lint: 'Net 1: linter', types: 'Net 2: TypeScript', test: 'Net 3: test', people: 'Your customers' },
    code: () => `function total(items) {
  return items.reduce((sum, item) => sum + item.prise, 0);
}

test("adds the prices", () => {
  const cart = [{ price: 100 }, { price: 50 }];
  expect(total(cart)).toBe(150);
});`,
    steps: () => [
      { l: 2, t: 'There is a mistake in line 2: prise instead of price. Who will notice it?', m: ['code', 'lint', 'prise'], s: { lint: 'checks …' } },
      { l: 2, t: 'The linter knows the names of variables, but not what is inside an item. The mistake slips through.', m: ['lint', 'types', 'prise'], s: { lint: 'sees nothing', types: 'checks …' } },
      { l: 2, t: 'TypeScript would find it, but this project does not use it. The mistake slips through again.', m: ['types', 'test', 'prise'], s: { types: 'not used here', test: 'is running …' } },
      { l: 7, t: 'The test calculates with real numbers. It wants 150 and gets NaN.', m: ['code', 'test', 'NaN'], s: { test: 'stop!' }, o: 'expected NaN to be 150', ask: ['item.prise is undefined. What does the total become?', 'NaN', '150', '0'] },
      { l: 2, t: 'You correct one letter. It has cost you one minute.', s: { test: 'all right' }, o: '1 passed' },
      { l: 7, t: 'Without the test, the first customer would have seen NaN as the price.', s: { people: 'see 150' } },
    ] },
  traps: [['Tests that always pass', 'Break your code on purpose. If the test is still green, it does not check anything.'], ['Testing only the good case', 'Bugs live at the edges: an empty list, 0, a very long name, no internet.']],
  practice: { task: 'average works for [2, 4], but for an empty list it gives NaN. Correct it, so that an empty list gives 0. Also make sure that text such as "4" is counted as a number.',
    starter: `function average(numbers) {
  const sum = numbers.reduce((a, n) => a + n, 0);
  return sum / numbers.length;
}
console.log(average([2, 4]));
console.log(average([]));`, hint: 'Check the length first and return early. For text, use Number( ).',
    solution: `function average(numbers) {
  if (numbers.length === 0) return 0;
  const sum = numbers.reduce((a, n) => a + Number(n), 0);
  return sum / numbers.length;
}
console.log(average([2, 4]));
console.log(average([]));`, tests: [['[2, 4] gives 3', 'average([2, 4]) === 3'], ['An empty list gives 0', 'average([]) === 0'], ['["2", "4"] gives 3', 'average(["2", "4"]) === 3']] },
  steps: ['Think of special cases: empty, one item, text.', 'If the list is empty, return 0 at once.', 'Put Number( ) around n.', 'Test all cases again.'],
  more: [
    T('Which net finds what', ['Net', 'What it finds', 'When it runs'], [3.2, 5.6, 3.53], [['Editor and linter', 'Hooks in the wrong place, and names that do not exist.', 'While you type'], ['Prettier', 'Missing brackets: it cannot format the file.', 'When you save'], ['TypeScript', 'Wrong names in objects, missing props.', 'While you type'], ['Tests', 'Wrong calculations and rules.', 'Before saving in Git'], ['npm run build', 'Missing files and exports.', 'Before publishing'], ['A colleague', 'Code that is hard to understand.', 'In the pull request'], ['Error boundary', 'Keeps the rest of the page alive.', 'In the finished app'], ['Sentry or a log', 'Errors on other people’s computers.', 'In the finished app']], 'In a new project from Vite, the command npm run lint is already there. It finds hooks in the wrong place. To find names that do not exist too, switch on the rule no-undef.', []),
    T('What to test', ['Test this', 'Example'], [4.6, 7.73], [['Calculations', 'Total, tax, discount'], ['Rules', 'Who may delete? Which age is allowed?'], ['Empty', 'An empty list, no name, no internet'], ['Limits', '0, 1, -1, and the highest allowed number'], ['Strange input', 'A very long name, emojis, spaces, text instead of a number'], ['Each bug you corrected', 'So that it does not come back'], ['The most important way', 'Sign in, choose, pay']], 'You don’t have to test that React works. Its team does that.', []),
    T('Code that has fewer bugs', ['Habit', 'Why it helps'], [6.2, 6.13], [['Small functions and small components', 'You see the whole thing at once.'], ['Clear names: isOpen, not flag2', 'You read what it means.'], ['Return early: if (!user) return null;', 'Fewer nested conditions.'], ['Calculate instead of storing twice', 'Two copies can become different.'], ['Check data at the entrance with Zod', 'Wrong data does not get far.'], ['Never change old objects', 'React sees each change.'], ['Show loading, error and empty', 'Three cases that people forget.'], ['Save small steps in Git', 'You find quickly what broke it.']], '', []),
    T('Before you publish', ['Step', 'Check', 'How'], [1.0, 6.6, 4.73], [['1', 'Is the console empty?', 'No red and no yellow'], ['2', 'Does it work with slow internet?', 'Network: 3G'], ['3', 'Does it work without data?', 'A new account'], ['4', 'Does it work on a phone?', 'The device button'], ['5', 'Can you use it with the keyboard only?', 'Tab and Enter'], ['6', 'Are all logs and debugger lines gone?', 'Search in all files'], ['7', 'Do lint, tests and build pass?', 'npm run lint, npx vitest, npm run build'], ['8', 'Does the finished app work?', 'npm run preview']], 'Go through this list each time before you publish.', []),
  ] },
];
