// Lesson shape is documented in README.md. Flow step keys:
// l = code line, t = narration, m = moves [from, to, value], s = new node values, o = console output, ask = [question, correct, ...wrong]
const q = JSON.stringify;

export default [
  {
    id: 'variables', title: 'Variables', min: 12,
    line: 'A variable is a named box that holds one value.',
    like: ['Labelled jars in a kitchen', "The label says “sugar”. You don't care which shelf it is on, you just ask for sugar. Refill a `let` jar any time. A `const` jar is sealed after the first fill."],
    flow: {
      inputs: { price: ['Price', 100, 1, 500], qty: ['Quantity', 3, 1, 9] },
      code: i => `let price = ${i.price};
const qty = ${i.qty};
let total = price * qty;
price = price + 20;
console.log(total);
console.log(price);`,
      nodes: { price: 'price (let)', qty: 'qty (const)', total: 'total (let)' },
      steps: i => {
        const t = i.price * i.qty;
        return [
          { l: 1, t: `JavaScript makes a box called price and puts ${i.price} in it.`, m: ['code', 'price', i.price], s: { price: i.price } },
          { l: 2, t: `A second box, qty, gets ${i.qty}. It is a const, so nobody can put something else in it later.`, m: ['code', 'qty', i.qty], s: { qty: i.qty } },
          { l: 3, t: `The right side runs first. Copies of both values travel out, get multiplied, and the answer ${t} lands in total.`, m: [['price', 'total', i.price], ['qty', 'total', i.qty]], s: { total: t } },
          { l: 4, t: `price is read, 20 is added, and the result replaces the old content. Notice that total did not move.`, m: ['code', 'price', i.price + 20], s: { price: i.price + 20 } },
          { l: 5, t: `total still holds ${t}. It stored the answer, not the formula.`, m: ['total', 'console', t], o: `${t}`, ask: ['price just changed. What will total print?', `${t}`, `${(i.price + 20) * i.qty}`, 'An error'] },
          { l: 6, t: `price prints its newest value.`, m: ['price', 'console', i.price + 20], o: `${i.price + 20}` },
        ];
      },
    },
    daily: {
      uses: [['Shopping cart', 'The running total changes with every item, so it is a `let`.'], ['Settings', 'A tax rate never changes while the page is open, so it is a `const`.'], ['Login state', 'The name of the signed-in user is stored once and shown in many places.']],
      code: `const TAX = 0.18;
let cartTotal = 0;

cartTotal = cartTotal + 499;
cartTotal = cartTotal + 150;

const toPay = cartTotal + cartTotal * TAX;`,
    },
    why: "Every other idea in JavaScript is about moving values between variables. If you can say which box holds which value at each line, you can find almost any mistake.",
    traps: [['Expecting total to update when price changes', 'A variable stores a result. Recalculate it when the inputs change.'], ['Using a variable before its line has run', "JavaScript stops with an error. Create the variable first, then use it."]],
    practice: {
      task: "Swap two values. After your code runs, `a` must hold what `b` had, and `b` must hold what `a` had. Do not type the numbers again.",
      starter: `let a = 10;
let b = 25;

// swap them here
`,
      hint: 'If you write a = b first, the old a is lost. Keep it safe in a third box before you overwrite it.',
      solution: `let a = 10;
let b = 25;

const keep = a;
a = b;
b = keep;`,
      tests: [['a is now 25', 'a === 25'], ['b is now 10', 'b === 10']],
    },
  },
  {
    id: 'types', title: 'Types', min: 14,
    line: 'Every value has a type, and the type decides what it can do.',
    like: ['Money and a photo of money', 'Both show ₹500. Only one can buy lunch. Text that looks like a number has to be converted before you can calculate with it.'],
    flow: {
      inputs: { n: ['User types', 5, 0, 99] },
      code: i => `const typed = "${i.n}";
const glued = typed + 1;
const added = Number(typed) + 1;
console.log(glued);
console.log(added);
console.log(typeof glued, typeof added);`,
      nodes: { typed: 'typed', glued: 'glued', num: 'Number( )', added: 'added' },
      steps: i => [
        { l: 1, t: 'Whatever a person types in a form arrives as text. The quotes tell you it is a string.', m: ['code', 'typed', `"${i.n}"`], s: { typed: `"${i.n}"` } },
        { l: 2, t: 'One side of + is text, so JavaScript turns the 1 into text as well and joins the two.', m: [['typed', 'glued', `"${i.n}"`], ['code', 'glued', '"1"']], s: { glued: `"${i.n}1"` }, ask: [`What does "${i.n}" + 1 give?`, `"${i.n}1"`, `${i.n + 1}`, 'NaN'] },
        { l: 3, t: 'This time the text goes through Number( ) first and comes out as a real number.', m: ['typed', 'num', `"${i.n}"`], s: { num: i.n } },
        { l: 3, t: 'Number plus number is ordinary addition.', m: ['num', 'added', i.n], s: { added: i.n + 1 } },
        { l: 4, t: 'The joined text prints.', m: ['glued', 'console', `${i.n}1`], o: `${i.n}1` },
        { l: 5, t: 'The real sum prints.', m: ['added', 'console', i.n + 1], o: `${i.n + 1}` },
        { l: 6, t: 'typeof tells you the type of any value. Use it when a result looks strange.', o: 'string number' },
      ],
    },
    daily: {
      uses: [['Form fields', 'Age, quantity and amount all arrive as strings.'], ['Prices from a server', 'A price can come as the text `"499.00"`. Convert it before you add it up.'], ['Empty checks', '`if (name)` is a quick way to test that a text field is not empty.']],
      code: `const input = "42";
const age = Number(input);

if (Number.isNaN(age)) {
  console.log("Please enter a number");
} else {
  console.log("Next year: " + (age + 1));
}`,
    },
    why: 'Type mix-ups cause quiet bugs. A cart that shows ₹10050 where ₹150 was expected has usually joined text instead of adding numbers.',
    traps: [['Comparing with ==', "`==` converts types before comparing, so `0 == \"\"` is true. Use `===`, which compares without converting."], ['Expecting typeof null to be "null"', "It returns `\"object\"`, a very old bug that was kept so that existing sites don't break. Check with `value === null`."]],
    practice: {
      task: "Finish `addPrices(a, b)`. Both arrive as text, such as `\"100\"` and `\"50\"`. Return their sum as a number. If either one is not a number, return `0`.",
      starter: `function addPrices(a, b) {
  return a + b;
}

console.log(addPrices("100", "50"));`,
      hint: 'Convert both with Number( ), then test the sum with Number.isNaN( ). A sum that includes NaN is also NaN.',
      solution: `function addPrices(a, b) {
  const sum = Number(a) + Number(b);
  if (Number.isNaN(sum)) return 0;
  return sum;
}

console.log(addPrices("100", "50"));`,
      tests: [['"100" and "50" give 150', 'addPrices("100","50") === 150'], ['Decimals work: "1.5" and "2" give 3.5', 'addPrices("1.5","2") === 3.5'], ['"abc" gives 0', 'addPrices("abc","2") === 0']],
    },
  },
  {
    id: 'conditions', title: 'Conditions', min: 13,
    line: 'Conditions let your program choose which path to take.',
    like: ['A security guard at a gate', 'The guard asks one question at a time. As soon as your answer matches a rule, you are sent through that door and the remaining questions are never asked.'],
    flow: {
      inputs: { age: ['Age', 16, 5, 60], ticket: ['Has ticket', 'true', ['true', 'false']] },
      code: i => `const age = ${i.age};
const hasTicket = ${i.ticket};
if (age >= 18 && hasTicket) {
  console.log("Welcome in");
} else if (hasTicket) {
  console.log("Come with an adult");
} else {
  console.log("Buy a ticket first");
}`,
      nodes: { age: 'age', ticket: 'hasTicket', q1: 'Adult and ticket?', q2: 'Ticket?' },
      steps: i => {
        const has = i.ticket === 'true', a = i.age >= 18 && has;
        const out = a ? 'Welcome in' : has ? 'Come with an adult' : 'Buy a ticket first';
        const s = [
          { l: 1, t: `age holds ${i.age}.`, m: ['code', 'age', i.age], s: { age: i.age } },
          { l: 2, t: `hasTicket holds ${i.ticket}. A value that is only true or false is a boolean.`, m: ['code', 'ticket', i.ticket], s: { ticket: i.ticket } },
          { l: 3, t: `Both values go to the first question. && needs yes on both sides. ${i.age} >= 18 is ${i.age >= 18}, so the whole answer is ${a}.`, m: [['age', 'q1', i.age], ['ticket', 'q1', i.ticket]], s: { q1: `${a}` }, ask: ['Which message will print?', out, ...['Welcome in', 'Come with an adult', 'Buy a ticket first'].filter(x => x !== out)] },
        ];
        if (a) s.push({ l: 4, t: 'The answer was yes, so this door opens. Every other branch is skipped.', o: out });
        else {
          s.push({ l: 5, t: `First door closed, so the next question is asked: is there a ticket? ${has}.`, m: ['ticket', 'q2', i.ticket], s: { q2: `${has}` } });
          s.push({ l: has ? 6 : 8, t: has ? 'Yes. This branch runs and the else is skipped.' : 'No question said yes, so else catches it.', o: out });
        }
        return s;
      },
    },
    daily: {
      uses: [['Login', 'Show the dashboard if signed in, otherwise the sign-in page.'], ['Payments', 'Block the order when the balance is too low.'], ['Theme', 'Dark colours if the person chose dark mode.']],
      code: `function deliveryFee(total, isMember) {
  if (isMember) return 0;
  if (total >= 500) return 0;
  return 40;
}`,
    },
    why: 'Business rules are conditions. Reading and writing them clearly is a large part of real development work.',
    traps: [['Writing = where you meant ===', "`if (role = \"admin\")` stores a value and is always true. Use `===` to compare."], ['Writing age > 18 for “18 and above”', 'Check the edge value itself. 18 needs `>=`.']],
    practice: {
      task: "Write `grade(marks)`. Return `\"A\"` for 80 and above, `\"B\"` for 60 to 79, `\"C\"` for 40 to 59, and `\"Fail\"` below 40.",
      starter: `function grade(marks) {
  // your conditions
}

console.log(grade(85));`,
      hint: 'Start from the highest band. Once 80 and above has returned, the next check only needs marks >= 60.',
      solution: `function grade(marks) {
  if (marks >= 80) return "A";
  if (marks >= 60) return "B";
  if (marks >= 40) return "C";
  return "Fail";
}

console.log(grade(85));`,
      tests: [['80 is an A', 'grade(80) === "A"'], ['79 is a B', 'grade(79) === "B"'], ['40 is a C', 'grade(40) === "C"'], ['39 is a Fail', 'grade(39) === "Fail"']],
    },
  },
  {
    id: 'loops', title: 'Loops', min: 14,
    line: 'A loop repeats the same steps until you tell it to stop.',
    like: ['Running laps on a track', 'You start at lap 1. Before each lap you check whether you still have laps to run. After each lap you add one to your count.'],
    flow: {
      inputs: { n: ['Count up to', 3, 1, 5] },
      code: i => `let sum = 0;
for (let i = 1; i <= ${i.n}; i++) {
  sum = sum + i;
}
console.log(sum);`,
      nodes: { i: 'i (lap counter)', check: `Keep going?`, sum: 'sum' },
      steps: x => {
        const s = [{ l: 1, t: 'sum starts at 0. It lives outside the loop so it survives between laps.', m: ['code', 'sum', 0], s: { sum: 0 } }, { l: 2, t: 'The counter i starts at 1. This part happens only once.', m: ['code', 'i', 1], s: { i: 1 } }];
        let sum = 0; const total = x.n * (x.n + 1) / 2;
        for (let i = 1; i <= x.n; i++) {
          s.push({ l: 2, t: `Is ${i} <= ${x.n}? Yes, so go in.`, m: ['i', 'check', i], s: { check: 'yes' } });
          s.push({ l: 3, t: `Lap ${i}: ${sum} + ${i} = ${sum + i}. Then i++ moves the counter to ${i + 1}.`, m: ['i', 'sum', `+${i}`], s: { sum: sum + i, i: i + 1 } });
          sum += i;
        }
        s.push({ l: 2, t: `Is ${x.n + 1} <= ${x.n}? No. The loop ends and the counter i disappears.`, m: ['i', 'check', x.n + 1], s: { check: 'no', i: null } });
        s.push({ l: 5, t: 'The program continues after the loop with the final sum.', m: ['sum', 'console', total], o: `${total}`, ask: ['What is the final sum?', `${total}`, `${total + x.n + 1}`, `${total + 100}`] });
        return s;
      },
    },
    daily: {
      uses: [['Product lists', 'Draw one card for every product the server returned.'], ['Search', 'Look through items and `break` when you find the match.'], ['Reports', 'Add up every sale of the month.']],
      code: `const orders = [250, 999, 120];
let total = 0;

for (const amount of orders) {
  total += amount;
}
console.log(total); // 1369`,
    },
    why: 'With a loop, a few lines of code can handle ten items or ten million. It is easy to do one round too many or too few, so it pays to know the order of the steps.',
    traps: [['A loop that never ends', 'If the counter never changes, the check stays true and the page freezes. Make sure each lap moves toward the exit.'], ['Going one too far in an array', 'The last index is `length - 1`, so the check is `i < arr.length`, not `<=`.']],
    practice: {
      task: "Write `countEven(numbers)`. It receives an array and returns how many of the numbers are even. Use a loop.",
      starter: `function countEven(numbers) {
  let count = 0;
  // loop over numbers

  return count;
}

console.log(countEven([1, 2, 3, 4]));`,
      hint: 'A number is even when n % 2 === 0. The % operator gives the remainder.',
      solution: `function countEven(numbers) {
  let count = 0;
  for (const n of numbers) {
    if (n % 2 === 0) count++;
  }
  return count;
}

console.log(countEven([1, 2, 3, 4]));`,
      tests: [['[1, 2, 3, 4] has 2', 'countEven([1,2,3,4]) === 2'], ['[1, 3] has 0', 'countEven([1,3]) === 0'], ['0 counts as even', 'countEven([0,8,10]) === 3'], ['An empty array gives 0', 'countEven([]) === 0']],
    },
  },
  {
    id: 'functions', title: 'Functions', min: 15,
    line: 'A function is a reusable machine: values go in, a result comes out.',
    like: ['A juice machine', 'You put in oranges, press the button, and juice comes out. You can use it a hundred times with different fruit, and you never need to open the machine.'],
    flow: {
      inputs: { bill: ['Bill', 500, 100, 2000], pct: ['Tip %', 10, 0, 50] },
      code: i => `function addTip(bill, percent) {
  const tip = bill * percent / 100;
  return bill + tip;
}
const total = addTip(${i.bill}, ${i.pct});
console.log(total);`,
      nodes: { fn: 'addTip (stored)', par: 'bill, percent', tip: 'tip', total: 'total' },
      steps: i => {
        const tip = i.bill * i.pct / 100;
        return [
          { l: 1, t: 'JavaScript stores the machine under the name addTip. Nothing inside it runs yet.', m: ['code', 'fn', 'ƒ'], s: { fn: 'ƒ ready' } },
          { l: 5, t: `The parentheses are the start button. ${i.bill} and ${i.pct} travel in and fill the parameters in order.`, m: [['code', 'par', i.bill], ['code', 'par', i.pct]], s: { fn: 'ƒ running', par: [`bill ${i.bill}`, `percent ${i.pct}`] }, ask: ['Line 1 is finished. Which line runs next?', 'Line 5, the call', 'Line 2, inside the function', 'Line 6, the log'] },
          { l: 2, t: `Inside, tip is calculated: ${i.bill} × ${i.pct} / 100 = ${tip}.`, m: ['par', 'tip', tip], s: { tip } },
          { l: 3, t: `return sends ${i.bill + tip} back to the place of the call. The inside variables are cleared away.`, m: [['par', 'total', i.bill], ['tip', 'total', tip]], s: { par: null, tip: null, fn: 'ƒ ready', total: i.bill + tip } },
          { l: 6, t: 'The result can now be used like any other value.', m: ['total', 'console', i.bill + tip], o: `${i.bill + tip}` },
        ];
      },
    },
    daily: {
      uses: [['Formatting', 'One `formatPrice` function keeps prices looking the same on every page.'], ['Validation', '`isValidEmail(text)` is used by sign-up, login and profile forms.'], ['Button clicks', 'The code that runs on a click is a function you hand to the browser.']],
      code: `const formatPrice = (amount) => "₹" + amount.toFixed(2);

console.log(formatPrice(99));     // ₹99.00
console.log(formatPrice(1499.5)); // ₹1499.50`,
    },
    why: 'Large apps are possible because of functions. Each one hides a detail behind a clear name, so you can think about one small piece at a time.',
    traps: [['Printing instead of returning', '`console.log` only shows a value to you. The rest of the program gets it only through `return`.'], ['Functions that do five jobs', 'If the name needs an “and”, split it into two functions.']],
    practice: {
      task: "Write `finalPrice(price, discount)`. `discount` is a percentage. If no discount is given, use 0. The result must never go below 0.",
      starter: `function finalPrice(price, discount) {

}

console.log(finalPrice(200, 25));`,
      hint: 'Give discount a default value in the brackets. Math.max(0, x) stops a number going below 0.',
      solution: `function finalPrice(price, discount = 0) {
  const result = price - price * discount / 100;
  return Math.max(0, result);
}

console.log(finalPrice(200, 25));`,
      tests: [['200 with 25% off is 150', 'finalPrice(200,25) === 150'], ['No discount returns the price', 'finalPrice(80) === 80'], ['A 150% discount gives 0', 'finalPrice(100,150) === 0']],
    },
  },
  {
    id: 'arrays', title: 'Arrays', min: 14,
    line: 'An array keeps many values in order under one name.',
    like: ['Coaches of a train', 'The train is one thing with many coaches in a fixed order. You can attach a coach at the back, or detach the one at the front. Coach numbers here start at 0.'],
    flow: {
      inputs: { item: ['Add item', 'eggs'] },
      code: i => `const cart = ["milk", "bread"];
cart.push(${q(i.item)});
const first = cart[0];
const removed = cart.shift();
console.log(cart.length);
console.log(cart[0]);`,
      nodes: { cart: 'cart', first: 'first', removed: 'removed' },
      steps: i => [
        { l: 1, t: 'One name, two values. milk is at index 0 and bread at index 1.', m: [['code', 'cart', 'milk'], ['code', 'cart', 'bread']], s: { cart: ['0: milk', '1: bread'] } },
        { l: 2, t: `push attaches ${i.item} at the end. It takes the next free index, 2.`, m: ['code', 'cart', i.item], s: { cart: ['0: milk', '1: bread', `2: ${i.item}`] } },
        { l: 3, t: 'Reading index 0 copies the value out. The array itself does not change.', m: ['cart', 'first', 'milk'], s: { first: 'milk' } },
        { l: 4, t: 'shift takes the first item out. Everyone behind it moves up one place, so the indexes change.', m: ['cart', 'removed', 'milk'], s: { cart: ['0: bread', `1: ${i.item}`], removed: 'milk' } },
        { l: 5, t: 'Two items are left.', m: ['cart', 'console', 2], o: '2' },
        { l: 6, t: 'Index 0 now belongs to bread.', m: ['cart', 'console', 'bread'], o: 'bread', ask: ['milk is gone. What is at cart[0] now?', 'bread', 'undefined', 'milk'] },
      ],
    },
    daily: {
      uses: [['Playlists', 'Songs in order, with next and previous moving the index.'], ['Chat', 'Each new message is pushed to the end of the list.'], ['Recent searches', 'Add at the front, and remove the oldest from the end.']],
      code: `const recent = ["shoes", "watch", "bag"];

recent.unshift("phone"); // newest first
recent.pop();            // drop the oldest

console.log(recent);     // ["phone", "shoes", "watch"]`,
    },
    why: 'Products, messages and search results almost always arrive as a list. Working with lists is something you will do every day when you build websites.',
    traps: [['Using sort on numbers without a rule', '`[10, 9, 1].sort()` gives `[1, 10, 9]`, because it compares text. Use `sort((a, b) => a - b)`.'], ['Comparing arrays with ===', 'Two arrays with the same items are still two different arrays, so the answer is false.']],
    practice: {
      task: "Write `addRecent(list, item)` for a “recently viewed” row. Return a **new** array with `item` at the front, no duplicate of it, and at most 3 items. Do not change `list`.",
      starter: `function addRecent(list, item) {

}

console.log(addRecent(["a", "b", "c"], "b"));`,
      hint: 'First filter the item out of the list. Then build [item, ...rest] and slice it to 3.',
      solution: `function addRecent(list, item) {
  const rest = list.filter(x => x !== item);
  return [item, ...rest].slice(0, 3);
}

console.log(addRecent(["a", "b", "c"], "b"));`,
      tests: [['A new item goes to the front', 'eq(addRecent(["a"],"b"), ["b","a"])'], ['A repeat moves to the front once', 'eq(addRecent(["a","b","c"],"b"), ["b","a","c"])'], ['Never more than 3', 'addRecent(["a","b","c"],"d").length === 3'], ['The original list is untouched', '(() => { const l=["a","b"]; const r=addRecent(l,"c"); return Array.isArray(r) && eq(l,["a","b"]) })()']],
    },
  },
  {
    id: 'objects', title: 'Objects', min: 14,
    line: 'An object groups related facts under names.',
    like: ['A contact card in your phone', 'One card, many labelled fields. You look up “phone” or “email” by label, never by position.'],
    flow: {
      inputs: { name: ['Name', 'Asha'], city: ['Moves to', 'Delhi'] },
      code: i => `const user = { name: ${q(i.name)}, city: "Pune" };
user.city = ${q(i.city)};
user.age = 24;
const key = "name";
console.log(user[key]);
console.log(user.email);`,
      nodes: { user: 'user', key: 'key' },
      steps: i => {
        const u = (c, a) => [`name: ${i.name}`, `city: ${c}`, ...(a ? ['age: 24'] : [])];
        return [
          { l: 1, t: 'One object is created with two labelled fields.', m: ['code', 'user', '{ }'], s: { user: u('Pune') } },
          { l: 2, t: 'JavaScript finds the field labelled city and replaces its value. The object is a const, but its contents can still change.', m: ['code', 'user', i.city], s: { user: u(i.city) } },
          { l: 3, t: 'There is no field called age, so JavaScript adds one.', m: ['code', 'user', 24], s: { user: u(i.city, 1) } },
          { l: 4, t: 'key is a normal variable. It holds the text "name".', m: ['code', 'key', '"name"'], s: { key: '"name"' } },
          { l: 5, t: 'The brackets read the variable first and then look up that label.', m: [['key', 'user', '"name"'], ['user', 'console', i.name]], o: i.name },
          { l: 6, t: 'No such label exists. You get undefined, not an error.', m: ['user', 'console', 'undefined'], o: 'undefined', ask: ['user has no email field. What prints?', 'undefined', 'An error', 'null'] },
        ];
      },
    },
    daily: {
      uses: [['User profile', 'Everything about one person in one place.'], ['Information from a server', 'A weather app gets the city, the temperature and the wind as one object.'], ['Counting', 'An object of `{ word: count }` tallies anything quickly.']],
      code: `const product = {
  title: "Headphones",
  price: 1999,
  seller: { name: "SoundHub", rating: 4.6 },
};

const { title, price } = product;
console.log(title, price);
console.log(product.seller?.rating);`,
    },
    why: 'Objects are how JavaScript models the real world. A product, an order or a customer is an object, often with lists inside.',
    traps: [['Writing user.key when you meant user[key]', 'The dot looks for a field literally called “key”.'], ['Trusting data to be complete', 'Servers leave fields out. Use `?.` and a fallback: `user.city ?? "Unknown"`.']],
    practice: {
      task: "Write `countVotes(votes)`. Given `[\"red\", \"blue\", \"red\"]`, return an object with the tally: `{ red: 2, blue: 1 }`.",
      starter: `function countVotes(votes) {
  const tally = {};

  return tally;
}

console.log(countVotes(["red", "blue", "red"]));`,
      hint: 'For each vote v: tally[v] is undefined the first time, so use (tally[v] ?? 0) + 1.',
      solution: `function countVotes(votes) {
  const tally = {};
  for (const v of votes) {
    tally[v] = (tally[v] ?? 0) + 1;
  }
  return tally;
}

console.log(countVotes(["red", "blue", "red"]));`,
      tests: [['red has 2 votes', 'countVotes(["red","blue","red"]).red === 2'], ['blue has 1 vote', 'countVotes(["red","blue","red"]).blue === 1'], ['No votes gives an empty object', 'eq(countVotes([]), {})']],
    },
  },
  {
    id: 'events', title: 'Events and the DOM', min: 15,
    line: 'The page tells your code what happened, and your code updates the page.',
    like: ['A doorbell', 'You don’t stand at the door all day. You install a bell and carry on. When someone presses it, you respond.'],
    flow: {
      inputs: { n: ['Clicks', 2, 1, 4] }, dom: true,
      code: () => `const button = document.querySelector("#like");
let likes = 0;
button.addEventListener("click", () => {
  likes = likes + 1;
  button.textContent = "Likes: " + likes;
});`,
      nodes: { dom: 'Button on the page', bell: 'Listeners', likes: 'likes' },
      steps: i => {
        const s = [
          { l: 1, t: 'querySelector searches the page tree and hands you the button object.', m: ['dom', 'code', 'button'], s: { dom: 'Like' } },
          { l: 2, t: 'A normal variable keeps the count.', m: ['code', 'likes', 0], s: { likes: 0 } },
          { l: 3, t: 'You give the browser a function to keep. It does not run now. The script finishes and the page waits.', m: ['code', 'bell', 'ƒ'], s: { bell: 'click → ƒ' }, ask: ['The script has finished. What is likes right now?', '0', '1', 'undefined'] },
        ];
        for (let k = 1; k <= i.n; k++) {
          s.push({ l: 3, t: `Click ${k}. The browser sees the click and wakes the function waiting for it.`, m: ['dom', 'bell', 'click!'], s: { bell: 'running ƒ' } });
          s.push({ l: 4, t: `likes goes from ${k - 1} to ${k}.`, m: ['bell', 'likes', '+1'], s: { likes: k } });
          s.push({ l: 5, t: 'Writing to textContent changes the DOM, and the screen follows at once.', m: ['likes', 'dom', k], s: { dom: `Likes: ${k}`, bell: 'click → ƒ' } });
        }
        return s;
      },
    },
    daily: {
      uses: [['Like buttons', 'Click, count, repaint. It is the loop you just watched.'], ['Live search', 'Listen for `input` and filter as the person types.'], ['Shortcuts', 'Listen for `keydown` on the page and check `event.key`.']],
      code: `form.addEventListener("submit", (event) => {
  event.preventDefault();
  const email = form.elements.email.value;
  message.textContent = "Thanks, " + email;
});`,
    },
    why: 'Every app you use follows this cycle: something happens, the data changes, the screen updates. Popular tools such as React follow it too, so you will learn them faster when you know it.',
    traps: [['Calling the function while registering it', "`addEventListener(\"click\", save())` runs `save` immediately. Pass `save` without the parentheses."], ['The element is null', 'The script ran before the HTML was read. Put the script at the end of the body or add `defer`.']],
    practice: {
      task: "Build a toggle. Each click on `button` must switch its `textContent` between `\"Follow\"` and `\"Following\"`. A small stand-in button is provided, since this editor has no web page.",
      starter: `const button = {
  textContent: "Follow",
  handlers: [],
  addEventListener(type, fn) { this.handlers.push(fn); },
  click() { this.handlers.forEach(fn => fn({ target: this })); },
};

// add your listener here


button.click();
console.log(button.textContent);`,
      hint: 'Inside the listener, look at button.textContent and pick the other label with a ternary.',
      solution: `const button = {
  textContent: "Follow",
  handlers: [],
  addEventListener(type, fn) { this.handlers.push(fn); },
  click() { this.handlers.forEach(fn => fn({ target: this })); },
};

button.addEventListener("click", () => {
  button.textContent =
    button.textContent === "Follow" ? "Following" : "Follow";
});

button.click();
console.log(button.textContent);`,
      tests: [['A listener is registered', 'button.handlers.length === 1'], ['One click shows Following', '(() => { button.textContent="Follow"; button.click(); return button.textContent === "Following" })()'], ['Two clicks return to Follow', '(() => { button.textContent="Follow"; button.click(); button.click(); return button.handlers.length > 0 && button.textContent === "Follow" })()']],
    },
  },
];
