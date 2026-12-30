// Debugging course, part 1: the method and the tools of the browser.
import { T } from './table.js';

export default [
{ id: 'dbg-method', title: 'Debugging', head: 'Search in the middle: find the wrong line in two checks',
  def: 'Debugging means finding out why a program does something wrong, and correcting the cause. You do it in small steps: look, guess, test, correct.',
  simple: ['A bug is a mistake in a program. The place where you see it is often not the place where it began.', 'First, make the bug happen again. Then find the first place where a value is wrong. Check in the middle: if the value is still right there, the mistake comes later.', 'Change one thing at a time, and test after each change.'],
  like: ['A lamp that stays dark', 'You don’t buy a new house. You try another bulb, then another socket, then the fuse. Each test takes away one possible reason.'],
  example: [['const prices = [100, 50];', 'The data. It is right.'], ['const sum = prices.reduce((a, p) => a + p, 0);', 'Add the prices.'], ['console.log("sum", sum);', 'First check: 150. Right, so the mistake comes later.'], ['const tax = sum * 18;', 'Here it is: 18 percent is 0.18, not 18.'], ['console.log("tax", tax);', 'Second check: 2700. This is the first wrong value.'], ['console.log("total", sum + tax);', 'You see the bug here, but it began two lines above.']],
  out: ['sum 150', 'tax 2700', 'total 2850'],
  words: [['bug', 'A mistake in a program.'], ['reproduce', 'Make the bug happen again, whenever you want.'], ['symptom', 'What you see: a wrong total.'], ['cause', 'Why it happens: one wrong line.'], ['fix', 'The change that removes the cause.']],
  remember: 'Find the first wrong value. The mistake is just before it.',
  deep: [['When should I ask someone?', 'When you have had no new idea for about 30 minutes. Write down what you tried. While writing, many people find the answer themselves.'], ['Does it help to restart everything?', 'Try it once: save all files, reload the page, stop npm run dev and start it again. If the bug is gone, it came from something old. If not, search for the cause.'], ['What if I cannot make it happen again?', 'Ask for details: which browser, which account, which data, fast or slow internet? Look for bugs that depend on time, such as two fast clicks.']],
  need: 'Without a method, you change things at random. Sometimes the bug goes away, but you don’t know why, and next week it is back.',
  why: 'Every developer makes mistakes every day. A fixed method keeps you calm, and it works for every bug, even in code that you did not write.',
  daily: { uses: [['A wrong total', 'Follow the number from the data to the screen.'], ['A button does nothing', 'Does the click arrive? Does the state change? Does the screen change?'], ['It worked yesterday', 'Look in Git to see what has changed since then.']] },
  flow: { inputs: {}, fix: ['? 10 : 0', '? sum * 0.1 : 0'], nodes: { want: 'We want', check: 'Value we check', area: 'The bug can be in', cause: 'Cause' },
    code: () => `const prices = [200, 300, 500];
const sum = prices.reduce((a, p) => a + p, 0);
const discount = sum > 500 ? 10 : 0;
const pay = sum - discount;
console.log(pay);`,
    steps: () => [
      { l: 5, t: 'The customer gets 10% off and should pay 900. The program prints 990. That is the symptom.', m: ['code', 'console', '990'], s: { want: '900', area: 'lines 1 to 5' }, o: '990' },
      { l: 2, t: 'Don’t read everything. Check a value in the middle. sum is 1000, and that is right.', m: ['code', 'check', '1000'], s: { check: 'sum: 1000' } },
      { l: 3, t: 'So the mistake comes after line 2. Half of the work is done.', s: { area: 'lines 3 to 5' }, ask: ['sum is right. Where can the mistake be?', 'After line 2', 'In line 1', 'In line 2'] },
      { l: 3, t: 'Check the next value. discount is 10, but 10% of 1000 is 100. This is the first wrong value.', m: ['code', 'check', '10'], s: { check: 'discount: 10', area: 'line 3' } },
      { l: 3, t: 'Now the cause is clear: the line takes off 10 rupees, not 10 percent.', m: ['check', 'cause', '10'], s: { cause: '10 is not 10%' } },
      { l: 3, t: 'Change only this line: write sum * 0.1 where 10 stands. Run it again. Now it prints 900.', s: { check: 'discount: 100' }, o: '900' },
      { l: 3, t: 'Test another case as well, such as a cart of 400. A correction can break something else.', s: { area: 'nothing left' } },
    ] },
  traps: [['Removing the symptom', 'If the total is 10 too high, don’t write `total - 10`. Ask why it is too high, and correct that line.'], ['Changing many things at once', 'If the bug goes away, you don’t know which change helped. If it stays, you may have added new bugs.']],
  practice: { task: 'A cart of 2 cups at 50 should cost 100, and delivery is 40. The answer should be 140, but it is 4000. Check the values one after the other and correct one line.',
    starter: `function toPay(price, qty) {
  const sum = price * qty;
  const delivery = sum < 500 ? 40 : 0;
  const total = sum * delivery;
  return total;
}
console.log(toPay(50, 2));`, hint: 'sum is 100 and delivery is 40. Both are right. Which line comes next?',
    solution: `function toPay(price, qty) {
  const sum = price * qty;
  const delivery = sum < 500 ? 40 : 0;
  const total = sum + delivery;
  return total;
}
console.log(toPay(50, 2));`, tests: [['2 cups cost 140', 'toPay(50, 2) === 140'], ['A cart of 600 has no delivery cost', 'toPay(300, 2) === 600']] },
  steps: ['Say what you want: 140.', 'Print sum. Is it right?', 'Print delivery. Is it right?', 'Correct the first line that is wrong, and test 600 too.'],
  more: [
    T('Seven steps for every bug', ['Step', 'What you do', 'Ask yourself'], [1.0, 6.3, 5.03], [['1', 'Make the bug happen again.', 'What exactly do I click or type?'], ['2', 'Read the message, if there is one.', 'What does it say, and which file?'], ['3', 'Say what you want and what you get.', 'What should be there instead?'], ['4', 'Find the first wrong value. Search in the middle.', 'Is it still right here?'], ['5', 'Make one guess and test it.', 'What must be true if I am right?'], ['6', 'Correct the cause.', 'Why did this happen?'], ['7', 'Test again, also with other data. Remove your logs.', 'Did I break something else?']], 'Every lesson in this course is a tool for one of these steps.', []),
    T('Which tool for which problem', ['You see', 'Open', 'Look for'], [4.4, 3.4, 4.53], [['A red message or a white page', 'Console', 'The first message, and a file from src'], ['A wrong value on the page', 'React: Components', 'Props and state'], ['Data is missing or old', 'Network', 'Status and Response'], ['Wrong colour, size or place', 'Elements', 'Styles with a line through them'], ['You don’t know which way the code goes', 'Sources', 'A breakpoint, then step by step'], ['Signed out, or old settings', 'Application', 'Local storage and cookies'], ['The page is slow', 'Network, React: Profiler', 'The longest row or bar'], ['npm or Vite stops', 'Terminal', 'The first line with the word error']], 'Keep this table open while you work. It tells you where to look first.', []),
    T('Open the tools quickly', ['What you want', 'Windows and Linux', 'Mac'], [5.33, 3.5, 3.5], [['Open the developer tools', 'F12 or Ctrl+Shift+I', 'Cmd+Option+I'], ['Go straight to the console', 'Ctrl+Shift+J', 'Cmd+Option+J'], ['Pick something on the page', 'Ctrl+Shift+C', 'Cmd+Shift+C'], ['Find a file (in the tools)', 'Ctrl+P', 'Cmd+P'], ['Search in all files (in the tools)', 'Ctrl+Shift+F', 'Cmd+Option+F'], ['Run any command (in the tools)', 'Ctrl+Shift+P', 'Cmd+Shift+P'], ['Clear the console', 'Ctrl+L', 'Cmd+K'], ['Reload without old files', 'Ctrl+Shift+R', 'Cmd+Shift+R']], 'These keys are for Chrome. Edge uses almost the same ones. In Safari, first switch on the developer features in the settings.', []),
    T('Good habits', ['Do this', 'Not this'], [6.165, 6.165], [['Read the message to the end', 'Close it and guess'], ['Change one thing, then test', 'Change five things and hope'], ['Check the value', '“I am sure that it is right”'], ['Save in Git when something works', 'Work for a whole day without saving'], ['Make a small example that shows the bug', 'Search in the whole project'], ['Explain the code aloud, line by line', 'Stare at the screen for an hour'], ['Take a short break when you are stuck', 'Stay up until midnight']], 'Explaining the code aloud is called rubber duck debugging. Some people explain it to a toy duck on their desk. It works because you must say what each line really does.', []),
    T('How to ask for help', ['Say this', 'Example'], [4.3, 8.03], [['What you want', 'The cart should show 3 items.'], ['What happens', 'It shows 0, but only after a reload.'], ['The exact message, as text', 'TypeError: cart.map is not a function, App.jsx line 12'], ['The smallest code that shows it', 'Ten lines, not the whole project'], ['What you have tried', 'I printed cart. It is an object, not a list.'], ['Your versions', 'React 19.3, Vite 8, Chrome']], 'A good question gets a fast answer. The same list works for a colleague, a forum and an AI assistant.\n\nIf you use an AI assistant, check its answer: run it, and make sure you can explain it. Never paste passwords or keys.', []),
    T('When it worked before', ['You type', 'What it does'], [4.3, 8.03], [['git status', 'Shows which files you have changed.'], ['git diff', 'Shows the changed lines. Often the bug is one of them.'], ['git log --oneline', 'Shows what was saved, with the newest at the top.'], ['git stash', 'Puts your changes aside. Is the bug still there without them?'], ['git stash pop', 'Brings your changes back.'], ['git bisect start', 'Goes through old versions and finds the one that brought the bug.']], 'git bisect always tests the version in the middle. You mark each one with git bisect good or git bisect bad. At the end, type git bisect reset.'),
  ] },
{ id: 'dbg-errors', title: 'Error messages', head: 'From the red text to the wrong line',
  def: 'An error message tells you what went wrong and where. It has three parts: a type, a sentence, and the stack, which is a list of the functions that were running.',
  simple: ['Read from the top. The first line says what happened.', 'The stack comes below it. Each row has a function, a file and a line number. The top row is where it broke. The rows below show who called it.', 'Look for the first row with a file from your `src` folder and click on it. The browser opens the line.'],
  like: ['A letter that came back', 'The stamp says what is wrong: “No such address”. The list of post offices shows the way it took. You follow the way back to the person who wrote the address.'],
  example: [['function getName(user) {', 'The function where it will break.'], ['  return user.name;', 'user has no value here, so we cannot ask for name.'], ['}', 'End of the function.'], ['try {', 'Try this code. If it breaks, go to catch.'], ['  getName(undefined);', 'We hand over nothing.'], ['} catch (error) {', 'error is an object with all the facts.'], ['  console.log(error.name);', 'The type.'], ['  console.log(error.message);', 'The sentence.'], ['}', 'The program goes on.']],
  out: ['TypeError', 'Cannot read properties of undefined (reading \'name\')'],
  words: [['type', 'The kind of mistake, such as TypeError.'], ['message', 'The sentence that explains it.'], ['stack', 'The list of functions that led to the mistake.'], ['throw', 'Stop here and report an error.'], ['try / catch', 'Try something, and catch the error if it breaks.']],
  remember: 'Type, sentence, place. Read all three before you change anything.',
  deep: [['There are ten red messages. Which one do I read?', 'The first one. The others are often only a result of it. Correct it, reload, and look again.'], ['The stack shows only files from node_modules. What now?', 'Go down until you find a file from src. Usually your code gave the library a wrong value.'], ['What is a “Minified React error”?', 'The finished app has only short messages with a number. Open the address in the message, or start the project with npm run dev. There you see the full sentence.']],
  need: 'Many beginners see red text, close it and start guessing. But in most cases, the answer is written in the message.',
  why: 'A message gives you the file and the line. You don’t have to search a whole project, and you can describe the problem exactly when you ask for help.',
  daily: { uses: [['The console', 'Errors while the page is running.'], ['The red Vite screen', 'A file cannot be read. The file and the line stand at the top.'], ['The terminal', 'npm run build stops and names the file.']] },
  flow: { inputs: {}, throws: 'Cannot read properties of undefined (reading \'name\')', nodes: { type: 'Type', msg: 'Sentence', top: 'Stack: top row', next: 'Stack: next row' },
    code: () => `function getName(user) {
  return user.name;
}

function showProfile() {
  const user = undefined;
  return getName(user);
}

showProfile();`,
    steps: () => [
      { l: 10, t: 'The program starts showProfile.', m: ['code', 'next', 'showProfile'], s: { next: 'showProfile' } },
      { l: 7, t: 'showProfile calls getName and hands over user.', m: ['code', 'top', 'getName'], s: { top: 'getName' } },
      { l: 2, t: 'user has no value, so it has no name either. JavaScript stops here and writes a message.', m: [['code', 'type', 'TypeError'], ['code', 'msg', 'name']], s: { type: 'TypeError', msg: ['Cannot read', 'properties of', 'undefined', '(reading \'name\')'] } },
      { l: 2, t: 'The sentence says: we asked something for its name, but it was undefined. It means user, not name.', m: ['msg', 'type', 'user'], s: { msg: ['user is', 'undefined'] }, ask: ['It says: undefined (reading \'name\'). What is undefined?', 'user, the part before .name', 'name', 'The function getName'] },
      { l: 2, t: 'The top row of the stack: getName, line 2. That is where it broke.', s: { top: ['getName', 'app.js:2'] } },
      { l: 7, t: 'The next row: showProfile, line 7. This line handed over the empty user.', s: { next: ['showProfile', 'app.js:7'] } },
      { l: 6, t: 'Go one step back, and there is the cause: user never got a value.', m: ['code', 'next', 'undefined'], s: { next: ['cause:', 'line 6'] }, ask: ['It broke in line 2. Which line must you correct?', 'Line 6, user has no value', 'Line 2, delete .name', 'Line 10'] },
    ] },
  traps: [['Reading only the last message', 'One mistake can cause many messages. Scroll up to the first one.'], ['Searching for your own file names', 'When you search the internet, leave out your file and variable names. Search for the sentence and the library.']],
  practice: { task: 'The program stops with “prise is not defined”. Read the type and the line, and correct it. Then catch errors in `safeTotal`, so that it returns 0 when something breaks.',
    starter: `function total(items) {
  let sum = 0;
  for (const item of items) {
    const price = item.price;
    sum = sum + prise;
  }
  return sum;
}
function safeTotal(items) {
  return total(items);
}
console.log(total([{ price: 5 }, { price: 7 }]));`, hint: 'ReferenceError means: this name does not exist. Compare the two spellings. For safeTotal, use try and catch.',
    solution: `function total(items) {
  let sum = 0;
  for (const item of items) {
    const price = item.price;
    sum = sum + price;
  }
  return sum;
}
function safeTotal(items) {
  try {
    return total(items);
  } catch (error) {
    console.error(error);
    return 0;
  }
}
console.log(total([{ price: 5 }, { price: 7 }]));`, tests: [['The total is 12', 'total([{ price: 5 }, { price: 7 }]) === 12'], ['safeTotal(undefined) gives 0', 'safeTotal(undefined) === 0']] },
  steps: ['Read the message: which name does not exist?', 'Correct the spelling.', 'Put try around the call in safeTotal.', 'In catch, print the error and return 0.'],
  more: [
    T('The parts of a message', ['Part', 'Example', 'What it tells you'], [2.4, 5.6, 4.33], [['Type', 'TypeError', 'The kind of mistake'], ['Sentence', 'cart.map is not a function', 'What happened, with your names in it'], ['Function', 'at CartList', 'In which function'], ['File and line', 'CartList.jsx:12:18', 'File, line 12, position 18'], ['Rows below', 'at App (App.jsx:30:5)', 'Who called this function'], ['Number in front', '(24)', 'The same message came 24 times']], 'Try it: open the console on any page and find each part in a real message.', [1]),
    T('The types of errors', ['Type', 'In simple words', 'Example'], [2.6, 5.4, 4.33], [['TypeError', 'The value is of the wrong kind.', 'undefined.name'], ['ReferenceError', 'This name does not exist.', 'console.log(prise)'], ['SyntaxError', 'The code is written wrongly. Nothing runs.', 'let a = ;'], ['RangeError', 'A number is too big, or a function calls itself for ever.', 'function f() { f() }'], ['Error', 'Someone wrote throw in their own code.', 'throw new Error("No stock")'], ['Uncaught (in promise)', 'A promise failed, and there was no catch.', 'await fetch(wrongUrl)']], 'A SyntaxError is special: the file does not run at all. So a log in the first line of the same file does not appear either.', [0, 2]),
    T('Where messages appear', ['Place', 'What it means', 'What you do'], [3.4, 5.0, 3.93], [['Console, red', 'Something broke.', 'Correct it now.'], ['Console, yellow', 'A warning. It still works, but not well.', 'Read it. Often a bug begins here.'], ['Vite’s red screen', 'A file cannot be read or found.', 'Open the file and line at the top.'], ['Terminal', 'npm, Vite or the server has a problem.', 'Scroll up to the first error.'], ['A white page', 'A component broke, and React removed all.', 'Open the console.'], ['Red line in the editor', 'The editor sees the mistake already.', 'Point at it with the mouse.']], 'With an error boundary, only one part of the page disappears instead of the whole page. See the React lesson Error boundaries.', []),
    T('How to search for an error', ['Step', 'What you do', 'Why'], [1.0, 6.3, 5.03], [['1', 'Copy the sentence, without your own names.', 'Nobody else has your file names.'], ['2', 'Add the library and its version.', 'Old answers may be wrong today.'], ['3', 'Read the official guide first.', 'It is correct and up to date.'], ['4', 'Look at the date of each answer.', 'React of 2018 was different.'], ['5', 'Understand it before you copy it.', 'Otherwise you add a second bug.'], ['6', 'Test it with your small example.', 'Then you know that it helps.']], 'React messages often contain an address that begins with react.dev/link. Open it first. It explains exactly this mistake.', []),
  ] },
{ id: 'dbg-console', title: 'The console', head: 'console.log: find the text that looks like a number',
  def: 'The console is a tab in the browser’s developer tools. It shows messages from your code and all errors. You can also type JavaScript there and see the answer at once.',
  simple: ['`console.log(value)` prints a value at this moment. Use it for two questions: does this line run, and what is in this variable?', 'Print a name together with the value. `console.log({ price })` shows `{price: 5}`, not only `5`.', 'The console is best for quick questions. When you need many logs, use a breakpoint.'],
  like: ['The window in an oven door', 'You look inside while the cake is baking. You don’t stop the oven, and you see whether the cake is already brown.'],
  example: [['const price = "5";', 'This came from a form, so it is text.'], ['const qty = 2;', 'A real number.'], ['console.log({ price, qty });', 'The quotes around 5 show that it is text.'], ['console.log(typeof price);', 'Ask for the type if you are not sure.'], ['console.log(price + qty);', 'Text and number are joined.'], ['console.log(Number(price) + qty);', 'Change it into a number first.']],
  out: ['{price: \'5\', qty: 2}', 'string', '52', '7'],
  words: [['console.log', 'Print a value.'], ['console.table', 'Show a list as a table.'], ['console.error', 'Print in red, with the stack.'], ['console.count', 'Count how often a line runs.'], ['filter', 'Show only the messages you need.']],
  remember: 'Never print a value alone. Print its name too.',
  deep: [['Why does my log appear twice?', 'While you develop, React runs each component twice to find mistakes. This comes from StrictMode in main.jsx. In the finished app, it runs once.'], ['I printed an object, and it shows newer values. Why?', 'The console keeps a link to the object. When you open the small arrow, you see the object as it is now. To keep a picture of this moment, print a copy: console.log(structuredClone(user)).'], ['Where are the logs from a server?', 'In the terminal in which the server is running, not in the browser.']],
  need: 'You cannot see variables while a program runs. You believe that price is the number 5, but it is really the text "5".',
  why: 'The console is in every browser and needs no preparation. All errors from React and from your own code arrive here first.',
  daily: { uses: [['Does it run?', 'Put a log in the first line of the click function.'], ['What is in it?', 'Print the props at the top of the component.'], ['Try something', 'Type "5" + 2 in the console and press Enter.']] },
  flow: { inputs: {}, nodes: { price: 'price', qty: 'qty', total: 'total', fixed: 'fixed' },
    code: () => `const price = "5";
const qty = 2;
console.log({ price, qty });

const total = price + qty;
console.log({ total });

const fixed = Number(price) + qty;
console.log({ fixed });`,
    steps: () => [
      { l: 1, t: 'The price comes from a form. In the page it looks like a number.', m: ['code', 'price', '"5"'], s: { price: '"5"' } },
      { l: 2, t: 'The quantity is a real number.', m: ['code', 'qty', '2'], s: { qty: '2' } },
      { l: 3, t: 'We print both with their names. The quotes tell us: price is text.', o: '{price: \'5\', qty: 2}' },
      { l: 5, t: 'So + does not add. It writes the 2 behind the 5.', m: [['price', 'total', '"5"'], ['qty', 'total', '2']], s: { total: '"52"' }, ask: ['price is the text "5". What is price + 2?', '"52"', '7', 'An error'] },
      { l: 6, t: 'The log proves it. There is no error message, only a wrong value.', o: '{total: \'52\'}' },
      { l: 8, t: 'Number(price) turns the text into a number. Now + adds.', m: [['price', 'fixed', '5'], ['qty', 'fixed', '2']], s: { fixed: '7' } },
      { l: 9, t: 'No quotes around 7: it is a number. The bug is found and corrected.', o: '{fixed: 7}' },
    ] },
  traps: [['Printing right after a state change', '`setCount(5); console.log(count)` prints the old value. Put the log above `return`, where the component runs again.'], ['Leaving logs in the finished app', 'Everybody can read them, and they may hold private data. Search for `console.log` before you publish.']],
  practice: { task: 'The total of this cart is wrong: it prints 010020. Print each price with its name and its type. Then correct the function, so that the answer is 120.',
    starter: `const cart = [
  { name: "Tea", price: "100" },
  { name: "Cup", price: 20 },
];
function total(items) {
  return items.reduce((sum, item) => sum + item.price, 0);
}
console.log(total(cart));`, hint: 'One price is text. Change every price into a number before you add it.',
    solution: `const cart = [
  { name: "Tea", price: "100" },
  { name: "Cup", price: 20 },
];
for (const item of cart) {
  console.log(item.name, typeof item.price);
}
function total(items) {
  return items.reduce((sum, item) => sum + Number(item.price), 0);
}
console.log(total(cart));`, tests: [['The total is 120', 'total(cart) === 120'], ['You printed the type of each price', 'logs.some(l => l.includes("string")) && logs.some(l => l.includes("number"))']] },
  steps: ['Go through the cart with for … of.', 'Print item.name and typeof item.price.', 'Find the price that is text.', 'Put Number( ) around item.price.'],
  more: [
    T('Commands of the console', ['You write', 'What it does', 'Use it for'], [4.5, 4.4, 3.43], [['console.log({ price })', 'Prints the name and the value.', 'Most questions'], ['console.table(users)', 'Shows a list of objects as a table.', 'Long lists'], ['console.error("No price")', 'Prints in red, with the stack.', 'In a catch'], ['console.warn("Old way")', 'Prints in yellow.', 'Things to correct later'], ['console.count("Cart runs")', 'Counts how often this line ran.', 'Too many runs'], ['console.time("load")', 'Starts a clock. timeEnd("load") stops it.', 'Slow code'], ['console.trace("Who?")', 'Shows who called this function.', 'Surprising calls'], ['console.group("Cart")', 'Moves the next logs together. groupEnd() ends it.', 'Many logs'], ['console.assert(n > 0, "n")', 'Prints only if the condition is false.', 'Rules that must hold']], 'Begin with log, table and count. The others are good to know.'),
    T('When to use the console, and when not', ['Your question', 'Best tool'], [6.6, 5.73], [['Does this line run at all?', 'console.log("save runs")'], ['What is in this variable now?', 'console.log({ user })'], ['How often does my component run?', 'console.count("Cart")'], ['What did the server send?', 'Better: the Network tab'], ['Which props and state does a component have?', 'Better: the Components tab of React'], ['I need five values in the same moment', 'Better: a breakpoint'], ['It goes wrong in round 50 of a loop', 'Better: a breakpoint with a condition'], ['Why is this button grey?', 'Better: the Elements tab']], 'A rule of thumb: if you are about to write your fourth console.log, use a breakpoint instead.', []),
    T('What you can type in the console', ['You type', 'What you get'], [5.2, 7.13], [['"5" + 2', 'The answer at once. Good for testing one line.'], ['$0', 'The element that you selected in the Elements tab.'], ['$_', 'The last answer.'], ['copy(data)', 'Copies the value, so that you can paste it somewhere else.'], ['localStorage.getItem("cart")', 'What the browser has stored under this name.'], ['document.querySelector("h1")', 'The first h1 of the page.'], ['await (await fetch("/api/users")).json()', 'Asks the server, without changing your code.'], ['clear()', 'Empties the console.']], 'Shift + Enter begins a new line. The arrow key up brings back what you typed before.'),
    T('Find the right message', ['Setting or sign', 'What it does'], [4.4, 7.93], [['Filter box', 'Type a word, and only messages with this word stay.'], ['Default levels', 'Choose what you see: errors, warnings, info. “Verbose” shows everything.'], ['Preserve log', 'Keeps the messages when the page reloads. Good for sign-in and redirects.'], ['Name on the right side', 'File and line of the message. Click it to open the code.'], ['Number in a circle', 'The same message came so many times.'], ['Grey text', 'The second run of React in development. You can ignore it.']], 'If a log does not appear, look at the filter box and the levels first. Many people forget a word in the filter box and think that their code does not run.', []),
  ] },
{ id: 'dbg-breakpoints', title: 'Breakpoints', head: 'Pause the code and look inside a loop',
  def: 'A breakpoint is a mark on a line of code. When the program reaches this line, it stops. You can then read all variables and go on one line at a time.',
  simple: ['Open the Sources tab. Find your file with Ctrl+P, and click on a line number. A blue mark appears. Then use your page as usual.', 'When the program reaches the line, everything stops. At the side you see all variables and the functions that led here.', 'Step over runs one line. Resume lets the program go on.'],
  like: ['The pause button in a football match', 'At full speed, you don’t see the foul. You pause, look at each player, and go on picture by picture.'],
  example: [['function addTax(price) {', 'A small function.'], ['  debugger;', 'The program stops here, if the developer tools are open.'], ['  const tax = price * 0.18;', 'Press Step over: now you see tax.'], ['  return price + tax;', 'Press it again, and you see the result.'], ['}', 'End of the function.'], ['console.log(addTax(100));', 'The call that started everything. You find it in the Call Stack.']],
  out: ['118'],
  words: [['Step over', 'Run this line and go to the next.'], ['Step into', 'Go inside the function in this line.'], ['Step out', 'Finish this function and go back.'], ['Scope', 'All variables that exist here.'], ['Call Stack', 'The functions that led to this line.']],
  remember: 'console.log answers one question. A breakpoint answers all questions about one moment.',
  deep: [['I land in the code of React. What do I do?', 'Press Step out until you are back in your own file. You can also right-click a file and add it to the ignore list. Then the debugger jumps over it.'], ['Can I do this in VS Code?', 'Yes. See the table “Breakpoints in VS Code” below.'], ['Do I need the word debugger?', 'No. A click on the line number does the same, and you cannot forget it in your code.']],
  need: 'With console.log, you must know beforehand what you want to see. If it was the wrong thing, you change the code and start again.',
  why: 'You see all values of one moment together. You can follow a loop or a condition line by line, and you don’t change your code.',
  daily: { uses: [['A long loop', 'Stop only in the round that goes wrong.'], ['A click', 'Stop in the click function and see what it received.'], ['Code of other people', 'Follow it step by step to understand it.']] },
  flow: { inputs: {}, nodes: { sum: 'sum', price: 'item.price', key: 'You press', stack: 'Call Stack' },
    code: () => `function total(items) {
  let sum = 0;
  for (const item of items) {
    sum = item.price;
  }
  return sum;
}

console.log(total([{ price: 100 }, { price: 50 }]));`,
    steps: () => [
      { l: 4, t: 'The total should be 150. You click on line number 4 and reload. The program stops before it runs line 4.', s: { sum: '0', price: '100', stack: 'total', key: 'click on 4' } },
      { l: 4, t: 'Step over runs this line. sum is 100. So far, everything is right.', m: ['price', 'sum', '100'], s: { sum: '100', key: 'Step over' } },
      { l: 4, t: 'Resume goes on until the next stop. That is the second round: the price is now 50.', s: { price: '50', key: 'Resume' } },
      { l: 4, t: 'Step over again. sum is 50, but we want 150. This line is wrong.', m: ['price', 'sum', '50'], s: { sum: '50', key: 'Step over' }, ask: ['sum is 100, and the price is 50. What do we want after this line?', '150', '50', '100'] },
      { l: 4, t: 'You can see why: = throws the old value away. += would add to it.', s: { sum: ['50', '100 is lost'] } },
      { l: 9, t: 'Resume lets the program finish. It prints the wrong total, and you know the line.', m: ['sum', 'console', '50'], s: { key: 'Resume' }, o: '50' },
    ] },
  traps: [['Leaving debugger in the code', 'The page stops for everyone who has the developer tools open. Search for the word before you save in Git.'], ['The program does not stop', 'Then the line does not run, or you opened the wrong file. Reload the page with the tools open, and set the mark one function earlier.']],
  practice: { task: 'highest finds the highest number, but for [-5, -2, -9] it gives 0. Set a breakpoint inside the loop, watch `max`, and correct one line.',
    starter: `function highest(numbers) {
  let max = 0;
  for (const n of numbers) {
    if (n > max) max = n;
  }
  return max;
}
console.log(highest([-5, -2, -9]));`, hint: 'What is max before the first round? Is that a number from the list?',
    solution: `function highest(numbers) {
  let max = numbers[0];
  for (const n of numbers) {
    if (n > max) max = n;
  }
  return max;
}
console.log(highest([-5, -2, -9]));`, tests: [['[-5, -2, -9] gives -2', 'highest([-5, -2, -9]) === -2'], ['[3, 8, 1] gives 8', 'highest([3, 8, 1]) === 8']] },
  steps: ['Set the breakpoint on the line with if.', 'Read n and max in each round.', 'See that max is 0 from the beginning.', 'Begin with the first number of the list.'],
  more: [
    T('The buttons', ['Button', 'Key', 'What it does'], [2.6, 2.6, 7.13], [['Resume', 'F8', 'Goes on until the next breakpoint.'], ['Step over', 'F10', 'Runs this line. Functions in it run too, but you don’t go inside.'], ['Step into', 'F11', 'Goes inside the function that is called in this line.'], ['Step out', 'Shift+F11', 'Finishes this function and returns to the caller.'], ['Click on the line', 'Ctrl+B', 'Sets a breakpoint, or removes it.'], ['Deactivate breakpoints', '', 'Switches all marks off without deleting them.']], 'On a Mac, the F keys may need the Fn key. Practise F10 most. It is enough for the first weeks.', [1]),
    T('Kinds of breakpoints', ['Kind', 'How to set it', 'Use it when'], [2.9, 5.5, 3.93], [['Line', 'Click on the line number.', 'You know the line'], ['With a condition', 'Right-click the number, Add conditional breakpoint.', 'Only one round goes wrong'], ['Logpoint', 'Right-click the number, Add logpoint.', 'You want a log without changing code'], ['Exception', 'Tick Pause on uncaught exceptions.', 'You don’t know where it breaks'], ['XHR / fetch', 'Add a part of the address.', 'Who sends this request?'], ['Event listener', 'Tick Mouse, then click.', 'What runs on this click?'], ['DOM', 'Elements: right-click the tag, Break on.', 'Who changes this part of the page?']], 'A condition is normal JavaScript, for example item.price === undefined or i === 50.\n\nPause on uncaught exceptions takes you straight to the line that breaks, with all values.', []),
    T('What you see while it is paused', ['Place', 'What it shows'], [3.2, 9.13], [['Scope', 'All variables with their values. Double-click a value to change it for a test.'], ['Watch', 'Values that you choose yourself, such as items.length.'], ['Call Stack', 'Who called this function. Click a row to see the variables there.'], ['Breakpoints', 'All your marks. Untick one to switch it off for now.'], ['In the code', 'The values stand next to the lines. Point at a name to see more.'], ['Console', 'You can type here and use all variables of this moment.']], 'Typing in the console while the program is paused is very strong. Test your correction there before you write it into the file.', []),
    T('Breakpoints in VS Code', ['Step', 'What you do'], [1.0, 11.33], [['1', 'Start the project as usual with npm run dev.'], ['2', 'Open Run and Debug at the left side, and create a launch.json file. Choose Web App (Chrome).'], ['3', 'In launch.json, set the url to http://localhost:5173, the address from your terminal.'], ['4', 'Click to the left of a line number. A red dot appears.'], ['5', 'Press F5. A new Chrome window opens. Use your page there.'], ['6', 'When it stops, VS Code shows the variables and the same buttons.']], 'Both ways do the same. In VS Code you can correct the line in the same window.', []),
  ] },
{ id: 'dbg-elements', title: 'Elements and storage', head: 'Elements tab: why the button is not blue', outLabel: 'On the screen:',
  def: 'The Elements tab shows the page as it is now, with every tag and every style. The Application tab shows what the browser has stored, such as local storage and cookies.',
  simple: ['Right-click something on the page and choose Inspect. You see the tag, and next to it all its styles.', 'A style with a line through it has lost against another one. The style that won is written without a line.', 'You can change text and styles there to try something. Nothing is saved. A reload brings the old page back.'],
  like: ['Trying on clothes in a shop', 'You try another colour and look in the mirror. If you like it, you still have to buy it. Trying is the Elements tab, and buying is changing your code.'],
  example: [['<button class="btn" id="pay">Pay</button>', 'One button with a class and an id.'], ['button { background: red; }', 'A rule for all buttons. The weakest one.'], ['.btn { background: blue; }', 'A rule for a class is stronger.'], ['#pay { background: grey; }', 'A rule for an id is stronger still. It wins.'], ['.btn { color: white; }', 'Nobody else sets the text colour, so this one counts.']],
  out: ['a grey button with white text'],
  words: [['Inspect', 'Open the Elements tab at this tag.'], ['Styles', 'All rules for the tag. Crossed out means lost.'], ['Computed', 'The final value of each style.'], ['localStorage', 'Text that the browser keeps, even after closing.'], ['cookie', 'Small text that is also sent to the server.']],
  remember: 'Crossed out means: another rule has won.',
  deep: [['Which rule wins?', 'An id is stronger than a class, and a class is stronger than a tag. If both are equally strong, the later one wins. A style directly on the tag is stronger than all three.'], ['The page looks different in Elements than in my JSX. Why?', 'JSX is the plan, and Elements shows the result. Components are gone, and className has become class.'], ['Is local storage safe for passwords?', 'No. Every script on the page can read it.']],
  need: 'Your code says blue, but the button is grey. In a big project, the grey can come from any of twenty files.',
  why: 'The browser shows all rules for this one button, says which one won, and names the file. You don’t need to guess.',
  daily: { uses: [['Layout problems', 'See the real size and the space around a box.'], ['Phones', 'The device button shows the page as on a small screen.'], ['Old data', 'Empty the local storage and reload.']] },
  flow: { inputs: {}, nodes: { tag: 'Selected tag', page: 'On the page', win: 'The rule that wins', lost: 'Crossed out' },
    code: () => `<button class="btn" id="pay">Pay</button>

button { background: red; }

.btn { background: blue; }

#pay { background: grey; }`,
    steps: () => [
      { l: 1, t: 'The button should be blue, but it is grey. Right-click it and choose Inspect.', m: ['code', 'tag', 'button'], s: { tag: 'button.btn#pay', page: 'grey' } },
      { l: 3, t: 'The first rule is for all buttons. It says red.', m: ['code', 'win', 'red'], s: { win: 'button: red' } },
      { l: 5, t: 'The rule for the class is stronger than the rule for the tag. Red gets a line through it.', m: [['code', 'win', 'blue'], ['win', 'lost', 'red']], s: { win: '.btn: blue', lost: 'button: red' } },
      { l: 7, t: 'The rule for the id is the strongest. Now blue is crossed out too.', m: [['code', 'win', 'grey'], ['win', 'lost', 'blue']], s: { win: '#pay: grey', lost: ['button: red', '.btn: blue'] }, ask: ['Two rules are left: .btn is blue, #pay is grey. Which wins?', '#pay, an id is stronger', '.btn, it came first', 'Both are mixed'] },
      { l: 7, t: 'This is the cause. The tab also names the file and the line of this rule.', m: ['win', 'page', 'grey'], s: { page: 'grey' } },
      { l: 7, t: 'Try it: take away the tick in front of the grey rule. The button turns blue at once.', m: ['win', 'page', 'blue'], s: { win: '.btn: blue', lost: 'button: red', page: 'blue' } },
      { l: 7, t: 'It was only a try. Now change your own file. A reload forgets everything you did in the tab.', s: { page: ['blue', 'until reload'] } },
    ] },
  traps: [['Changing it only in the browser', 'After a reload, it is gone. Copy the change into your own file.'], ['Writing !important everywhere', 'It wins today and makes the next problem harder. Find the rule that is too strong and make it weaker.']],
  practice: { task: 'The page does not remember the theme. In the Application tab, you see `[object Object]` under “settings”. Store the settings as JSON text and read them back.',
    starter: `const settings = { theme: "dark", size: 16 };
localStorage.setItem("settings", settings);

const saved = localStorage.getItem("settings");
console.log(saved.theme);`, hint: 'Local storage keeps only text. JSON.stringify makes text out of an object, and JSON.parse makes an object out of text.',
    solution: `const settings = { theme: "dark", size: 16 };
localStorage.setItem("settings", JSON.stringify(settings));

const saved = JSON.parse(localStorage.getItem("settings"));
console.log(saved.theme);`, tests: [['The theme is printed', 'logs[0] === "dark"'], ['The storage holds JSON', 'JSON.parse(localStorage.getItem("settings")).size === 16']] },
  steps: ['Look at the stored text in the Application tab.', 'Put JSON.stringify( ) around settings.', 'Put JSON.parse( ) around getItem.', 'Reload and look at the stored text again.'],
  more: [
    T('Parts of the Elements tab', ['Place', 'What it shows', 'Use it when'], [2.7, 5.3, 4.33], [['Styles', 'All rules, with file and line.', 'A style does not work'], ['Computed', 'The final values, and the box with its space.', 'Something is too big or too small'], ['Layout', 'Lines over flex and grid boxes.', 'Things are not in one row'], [':hov', 'Keeps :hover or :focus switched on.', 'A menu closes when you go there'], ['.cls', 'Add or remove classes.', 'You try Tailwind classes'], ['Event Listeners', 'Which events the tag listens to.', 'A click does nothing'], ['Device button', 'The page as on a phone.', 'It looks wrong on small screens']], 'Try it: change the headline of a news site in the Elements tab. A reload brings the old one back.', []),
    T('Problems with the look', ['You see', 'Usual reason', 'What to do'], [3.5, 4.6, 4.23], [['A style has no effect', 'It is crossed out, or the name is misspelled.', 'Look for the yellow warning sign'], ['A part is missing', 'display: none, height 0, or white on white.', 'Look at Computed'], ['A button cannot be clicked', 'Something invisible lies on top of it.', 'Pick it with Ctrl+Shift+C'], ['The page can move sideways', 'One box is wider than the screen.', 'Delete tags one by one in Elements'], ['z-index has no effect', 'The tag has no position, or a parent is lower.', 'Set position: relative'], ['A Tailwind class does nothing', 'The name was put together: bg-${color}-500.', 'Write the full class name'], ['Fine here, wrong on a phone', 'A fixed width, such as 900px.', 'Use max-width']], 'Tailwind reads your files as plain text. It never sees a class name that is put together while the program runs. So write complete names, for example in an object: { ok: "bg-green-500", bad: "bg-red-500" }.', []),
    T('The Application tab', ['Place', 'What is in it', 'How long it stays'], [3.2, 5.5, 3.63], [['Local storage', 'Text that your code has stored.', 'Until someone deletes it'], ['Session storage', 'The same, but only for this browser tab.', 'Until the tab is closed'], ['Cookies', 'Small texts that go to the server with requests.', 'Until their date'], ['IndexedDB', 'Large amounts of data.', 'Until someone deletes it'], ['Service workers', 'A script that can answer without the internet.', 'Until you unregister it'], ['Storage: Clear site data', 'A button that empties everything.', 'Like a new visitor']], 'If a page shows an old version although you changed it, look at Service workers and press Clear site data.', []),
    T('Problems with stored data', ['You see', 'Reason', 'What to do'], [4.9, 3.9, 3.53], [['[object Object]', 'An object was stored without JSON.', 'JSON.stringify(value)'], ['Unexpected token … is not valid JSON', 'The stored text is not JSON.', 'try, and delete it if it fails'], ['null', 'Nothing is stored under this name.', '?? with a start value'], ['"5" + 1 gives "51"', 'Storage keeps only text.', 'Number(value)'], ['QuotaExceededError', 'The storage is full, at about 5 MB.', 'Store less'], ['It breaks only for old users', 'They still have data in the old form.', 'Use a new name: cart-v2']], 'The last row is important in real life: you change the form of the data, and it works for you because your storage is empty. Test with old data too.', [0]),
  ] },
];
