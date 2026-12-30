const q = JSON.stringify;

export default [
  {
    id: 'scope', title: 'Scope and hoisting', min: 15,
    line: 'Scope decides which variables a line of code can see.',
    like: ['One-way glass in an office', 'From the inner cabin you can see the whole floor. From the floor, the cabin is just a mirror.'],
    flow: {
      inputs: { item: ['Order', 'Masala chai'] },
      code: i => `const shop = "Corner Cafe";
function order(item) {
  const bill = item + " from " + shop;
  if (true) {
    const coupon = "10% off";
    console.log(bill);
  }
  console.log(typeof coupon);
}
order(${q(i.item)});`,
      nodes: { global: 'Global scope', fn: 'order( ) scope', block: 'if { } scope' },
      steps: i => {
        const bill = `${i.item} from Corner Cafe`;
        return [
          { l: 1, t: 'shop is declared outside everything, so it lives in the global scope.', m: ['code', 'global', 'shop'], s: { global: ['shop: Corner Cafe', 'order: ƒ'] } },
          { l: 10, t: 'Calling order builds a new room for this call. The parameter item is its first resident.', m: ['code', 'fn', i.item], s: { fn: [`item: ${i.item}`] } },
          { l: 3, t: 'shop is not in this room, so JavaScript looks outward and finds it in the global scope.', m: ['global', 'fn', 'shop'], s: { fn: [`item: ${i.item}`, `bill: ${bill}`] } },
          { l: 5, t: 'The if block is another, smaller room. coupon exists only here.', m: ['code', 'block', 'coupon'], s: { block: ['coupon: 10% off'] } },
          { l: 6, t: 'bill is not in the block, so the search goes one room out and finds it.', m: [['fn', 'block', 'bill'], ['block', 'console', 'bill']], o: bill },
          { l: 8, t: 'The block has closed and coupon is gone. From here the name is unknown, so typeof reports undefined.', s: { block: null }, o: 'undefined', ask: ['Line 8 is outside the if block. What does typeof coupon give?', 'undefined', 'string', '10% off'] },
          { l: 10, t: 'The call ends and its room is cleared. Only the global scope is left.', s: { fn: null } },
        ];
      },
    },
    daily: {
      uses: [['Avoiding clashes', 'Two scripts can both use `i` or `data` without touching each other.'], ['Loop variables', 'With `let`, each lap gets its own copy, so delayed code sees the right one.'], ['Modules', 'Each file is its own scope. Only what you `export` can be seen outside.']],
      code: `for (let i = 1; i <= 3; i++) {
  setTimeout(() => console.log(i), 100);
}
// 1 2 3   (with var it would print 4 4 4)`,
    },
    why: 'A large share of “is not defined” and “why is this value wrong” bugs are scope questions. Asking “which room am I in?” solves them quickly.',
    traps: [['Declaring a variable inside if and using it after', 'Declare it before the `if` and assign inside.'], ['Forgetting let or const', 'If you only write `count = 1`, JavaScript may create a variable that every part of the page can change.']],
    practice: {
      task: "This code throws an error because `message` is trapped in the wrong scope. Fix `status(isOnline)` so it returns `\"Online\"` or `\"Offline\"`.",
      starter: `function status(isOnline) {
  if (isOnline) {
    const message = "Online";
  } else {
    const message = "Offline";
  }
  return message;
}

console.log(status(true));`,
      hint: 'Declare message with let before the if, so both branches and the return share the same room.',
      solution: `function status(isOnline) {
  let message;
  if (isOnline) {
    message = "Online";
  } else {
    message = "Offline";
  }
  return message;
}

console.log(status(true));`,
      tests: [['true gives Online', 'status(true) === "Online"'], ['false gives Offline', 'status(false) === "Offline"']],
    },
  },
  {
    id: 'closures', title: 'Closures', min: 18,
    line: 'A closure is a function that remembers the variables from where it was made.',
    like: ['A student with a backpack', 'The student leaves home (the outer function), but takes a backpack with the notebook inside. Home may be locked, yet the notebook is still there. Every time the student writes in it, the writing stays.'],
    flow: {
      inputs: { start: ['Start at', 0, 0, 50], n: ['Calls', 2, 1, 4] },
      code: i => `function makeCounter(start) {
  let count = start;
  return () => {
    count = count + 1;
    return count;
  };
}
const next = makeCounter(${i.start});
${Array(i.n).fill('console.log(next());').join('\n')}`,
      nodes: { outer: 'makeCounter call', bag: 'Backpack (closure)', next: 'next' },
      steps: i => {
        const s = [
          { l: 8, t: `makeCounter is called with ${i.start}. A room opens for this call.`, m: ['code', 'outer', i.start], s: { outer: `start: ${i.start}` } },
          { l: 2, t: 'count is created inside that room.', m: ['code', 'outer', i.start], s: { outer: [`start: ${i.start}`, `count: ${i.start}`] } },
          { l: 3, t: 'An inner function is made. It uses count, so JavaScript packs count into its backpack.', m: ['outer', 'bag', `count: ${i.start}`], s: { bag: `count: ${i.start}` } },
          { l: 8, t: 'The inner function is returned and stored in next. makeCounter is finished and its call is gone. The backpack is not.', m: ['outer', 'next', 'ƒ'], s: { outer: null, next: 'ƒ + backpack' } },
        ];
        for (let k = 1; k <= i.n; k++) {
          const v = i.start + k;
          s.push({ l: 4, t: `Call ${k}. The function opens its backpack, finds count at ${v - 1} and makes it ${v}.`, m: ['next', 'bag', '+1'], s: { bag: `count: ${v}` }, ...(k === 1 ? { ask: ['makeCounter has already finished. What happens to count when next() runs?', `It becomes ${v}`, 'It is undefined', 'It throws an error'] } : {}) });
          s.push({ l: 8 + k, t: k === i.n ? 'The value is returned and printed. The only way to touch count is through next. That is real privacy.' : 'The new value is returned and printed. The change stays in the backpack for next time.', m: ['bag', 'console', v], o: `${v}` });
        }
        return s;
      },
    },
    daily: {
      uses: [['Private data', 'A bank balance that can only change through `deposit` and `withdraw`.'], ['Buttons', 'The function you give to a button remembers which product it belongs to.'], ['Prepared functions', 'Build a logger with a fixed prefix and use it all over the app.']],
      code: `function createWallet() {
  let balance = 0; // nobody outside can touch this
  return {
    add: (amount) => { balance += amount; },
    show: () => balance,
  };
}

const wallet = createWallet();
wallet.add(500);
console.log(wallet.show());  // 500
console.log(wallet.balance); // undefined`,
    },
    why: 'You use closures whenever a function has to remember something: a counter, a saved answer, or which button it belongs to. They are also one of the most common interview questions.',
    traps: [['Expecting two counters to share one number', 'Each time you call the outer function, you get a new, separate variable. If you want to share, use the same counter in both places.'], ['Making the closure inside a loop with var', 'All the functions share one variable. Use `let` so each lap has its own.']],
    practice: {
      task: "Write `createScore()`. It returns an object with `add(points)`, `reset()` and `get()`. The score starts at 0 and must be private: `score.points` or similar should not exist.",
      starter: `function createScore() {

}

const game = createScore();
game.add(10);
game.add(5);
console.log(game.get());`,
      hint: 'Declare let points = 0 inside createScore, then return an object with three arrow functions that use it.',
      solution: `function createScore() {
  let points = 0;
  return {
    add: (n) => { points += n; },
    reset: () => { points = 0; },
    get: () => points,
  };
}

const game = createScore();
game.add(10);
game.add(5);
console.log(game.get());`,
      tests: [['Scores add up', '(() => { const s=createScore(); s.add(3); s.add(4); return s.get()===7 })()'], ['reset goes back to 0', '(() => { const s=createScore(); s.add(3); s.reset(); return s.get()===0 })()'], ['Two games are separate', '(() => { const a=createScore(), b=createScore(); a.add(9); return a.get()===9 && b.get()===0 })()'], ['The score is private', 'Object.values(createScore()).every(v => typeof v === "function")']],
    },
  },
  {
    id: 'array-methods', title: 'map, filter, reduce', min: 17,
    line: 'Three methods that turn one list into exactly what you need.',
    like: ['A mango juice factory', 'First a worker throws out the bad mangoes (filter). The next one peels each mango (map). The last machine turns them all into one bottle (reduce).'],
    flow: {
      inputs: { min: ['Keep prices over', 10, 0, 19] },
      code: i => `const prices = [5, 12, 8, 20];
const big = prices.filter(p => p > ${i.min});
const doubled = big.map(p => p * 2);
const total = doubled.reduce((sum, p) => sum + p, 0);
console.log(total);`,
      nodes: { prices: 'prices', big: 'big', doubled: 'doubled', total: 'sum → total' },
      steps: i => {
        const P = [5, 12, 8, 20], big = [], d = []; let sum = 0;
        const s = [{ l: 1, t: 'Four prices enter the factory.', m: ['code', 'prices', '[4 items]'], s: { prices: P.map(String), big: [], doubled: [] } }];
        for (const p of P) { const ok = p > i.min; if (ok) big.push(p); s.push({ l: 2, t: `filter asks: is ${p} > ${i.min}? ${ok ? 'Yes, it moves on.' : 'No, it is left behind.'}`, ...(ok ? { m: ['prices', 'big', p] } : {}), s: { big: big.map(String) } }); }
        for (const p of big) { d.push(p * 2); s.push({ l: 3, t: `map takes ${p} and gives back ${p * 2}. One in, one out, so the length stays the same.`, m: ['big', 'doubled', p], s: { doubled: d.map(String) } }); }
        s.push({ l: 4, t: 'reduce starts with the value you gave it: 0. This running value is the accumulator.', m: ['code', 'total', 0], s: { total: 0 } });
        for (const p of d) { s.push({ l: 4, t: `${sum} + ${p} = ${sum + p}. The answer becomes the sum for the next item.`, m: ['doubled', 'total', p], s: { total: sum + p } }); sum += p; }
        s.push({ l: 5, t: 'A list went in and one number came out. prices still has all four items.', m: ['total', 'console', sum], o: `${sum}`, ask: ['How many items does prices hold now?', '4', '0', '1'] });
        return s;
      },
    },
    daily: {
      uses: [['Showing a list', '`map` turns each product into a card on the screen.'], ['Search boxes', '`filter` runs again each time the person types.'], ['Cart total', '`reduce` over price times quantity.']],
      code: `const cart = [
  { name: "Pen", price: 10, qty: 3 },
  { name: "Book", price: 120, qty: 1 },
];

const total = cart.reduce(
  (sum, item) => sum + item.price * item.qty, 0
);
console.log(total); // 150`,
    },
    why: 'You will see these three tools in almost every modern JavaScript project. The code says what you want and not how to count, so it is shorter and mistakes are easier to see.',
    traps: [['Forgetting to return inside braces', "`map(x => { x * 2 })` gives a list of `undefined`. Drop the braces or write `return`."], ['Changing items inside map', 'You would be editing the original objects. Return a new one: `{ ...item, seen: true }`.']],
    practice: {
      task: "Write `paidTotal(orders)`. Each order looks like `{ amount: 200, paid: true }`. Return the sum of the paid orders after adding 10% tax to each one.",
      starter: `function paidTotal(orders) {

}

console.log(paidTotal([
  { amount: 100, paid: true },
  { amount: 50, paid: false },
  { amount: 200, paid: true },
]));`,
      hint: 'filter by paid, map to amount + amount / 10, then reduce with a starting value of 0.',
      solution: `function paidTotal(orders) {
  return orders
    .filter(o => o.paid)
    .map(o => o.amount + o.amount / 10)
    .reduce((sum, n) => sum + n, 0);
}

console.log(paidTotal([
  { amount: 100, paid: true },
  { amount: 50, paid: false },
  { amount: 200, paid: true },
]));`,
      tests: [['100 and 200 paid give 330', 'Math.abs(paidTotal([{amount:100,paid:true},{amount:50,paid:false},{amount:200,paid:true}]) - 330) < 0.001'], ['Nothing paid gives 0', 'paidTotal([{amount:50,paid:false}]) === 0'], ['An empty list gives 0', 'paidTotal([]) === 0']],
    },
  },
  {
    id: 'references', title: 'References and copies', min: 16,
    line: 'Variables hold objects by address, so two names can point at one thing.',
    like: ['Sharing a link and downloading a copy', 'Send a friend the link to an online document and you both edit the same file. Send a downloaded copy and their edits never reach yours.'],
    flow: {
      inputs: { marks: ['New marks', 95, 0, 100] },
      code: i => `const original = { name: "Ravi", marks: 70 };
const alias = original;
const copy = { ...original };
alias.marks = ${i.marks};
console.log(original.marks);
console.log(copy.marks);
console.log(original === alias);
console.log(original === copy);`,
      nodes: { original: 'original', alias: 'alias', copy: 'copy', A: 'Memory at #A1', B: 'Memory at #B2' },
      steps: i => [
        { l: 1, t: 'The object is stored in memory at some address, say #A1. The variable gets the address, not the object.', m: [['code', 'A', '{ }'], ['A', 'original', '#A1']], s: { A: ['name: Ravi', 'marks: 70'], original: '→ #A1' } },
        { l: 2, t: 'Assignment copies what is in the variable, and that is the address. Now two names lead to one object.', m: ['original', 'alias', '#A1'], s: { alias: '→ #A1' } },
        { l: 3, t: 'Spread builds a brand new object and copies the fields into it. It gets its own address, #B2.', m: [['A', 'B', 'fields'], ['B', 'copy', '#B2']], s: { B: ['name: Ravi', 'marks: 70'], copy: '→ #B2' } },
        { l: 4, t: 'JavaScript follows the address in alias and edits the object at #A1.', m: ['alias', 'A', i.marks], s: { A: ['name: Ravi', `marks: ${i.marks}`] } },
        { l: 5, t: 'original leads to the same place, so it sees the change.', m: ['A', 'console', i.marks], o: `${i.marks}`, ask: ['Only alias was edited. What does original.marks print?', `${i.marks}`, i.marks === 70 ? '0' : '70', 'undefined'] },
        { l: 6, t: 'The copy has its own object, still at 70.', m: ['B', 'console', 70], o: '70' },
        { l: 7, t: '=== on objects compares addresses. Same address, so true.', m: [['original', 'console', '#A1'], ['alias', 'console', '#A1']], o: 'true' },
        { l: 8, t: 'Different addresses, so false, even if every field matched.', m: [['original', 'console', '#A1'], ['copy', 'console', '#B2']], o: 'false' },
      ],
    },
    daily: {
      uses: [['Updating a screen', 'Tools such as React notice a change when you give them a new list, not when you quietly edit the old one.'], ['Undo', 'Keep old versions safely, because nobody edits them.'], ['Edit forms', 'Work on a copy so that Cancel really cancels.']],
      code: `const state = { user: { name: "Asha", city: "Pune" } };

const nextState = {
  ...state,
  user: { ...state.user, city: "Delhi" },
};

console.log(state.user.city);     // Pune
console.log(nextState.user.city); // Delhi`,
    },
    why: 'When two names share one object by accident, values seem to change by themselves. Once you picture the addresses, you can find the reason quickly.',
    traps: [['Sorting a list that others still use', '`sort` changes the original list. Sort a copy instead: `[...list].sort()`.'], ['Thinking const makes an object read-only', 'It locks the address. `Object.freeze` blocks edits, for the first level.']],
    practice: {
      task: "Write `moveCity(user, city)`. Return a new user whose `address.city` is changed. The original user **and** its address must stay the same.",
      starter: `function moveCity(user, city) {
  user.address.city = city;
  return user;
}

const u = { name: "Asha", address: { city: "Pune", pin: 411001 } };
console.log(moveCity(u, "Delhi"));`,
      hint: 'Spread at both levels: { ...user, address: { ...user.address, city } }.',
      solution: `function moveCity(user, city) {
  return {
    ...user,
    address: { ...user.address, city },
  };
}

const u = { name: "Asha", address: { city: "Pune", pin: 411001 } };
console.log(moveCity(u, "Delhi"));`,
      tests: [['The new user has the new city', 'moveCity({name:"A",address:{city:"X",pin:1}},"Y").address.city === "Y"'], ['Other fields are kept', '(() => { const r=moveCity({name:"A",address:{city:"X",pin:1}},"Y"); return r.name==="A" && r.address.pin===1 })()'], ['The original is not changed', '(() => { const o={name:"A",address:{city:"X"}}; moveCity(o,"Y"); return o.address.city==="X" })()']],
    },
  },
  {
    id: 'this', title: 'The this keyword', min: 15,
    line: 'Inside a function, this means “whoever called me”.',
    like: ['The word “my”', '“My phone” means a different phone depending on who says it. The word stays the same. The speaker gives it meaning.'],
    flow: {
      inputs: { a: ['First name', 'Meera'], b: ['Second name', 'Kabir'] },
      code: i => `const user = {
  name: ${q(i.a)},
  hi() { return "Hi, " + this.name; },
};
console.log(user.hi());
const other = { name: ${q(i.b)}, hi: user.hi };
console.log(other.hi());
const loose = user.hi;
const fixed = loose.bind(user);
console.log(fixed());`,
      nodes: { user: 'user', other: 'other', fn: 'hi( )', thiz: 'this right now', fixed: 'fixed' },
      steps: i => [
        { l: 1, t: 'An object with a name and a method.', m: [['code', 'user', i.a], ['code', 'fn', 'ƒ']], s: { user: [`name: ${i.a}`, 'hi: ƒ'], fn: 'ƒ', thiz: 'not set' } },
        { l: 5, t: 'Look left of the dot: user. So for this call, this is user.', m: ['user', 'thiz', 'user'], s: { thiz: `user (${i.a})` } },
        { l: 5, t: 'this.name is read from user.', m: ['thiz', 'console', i.a], o: `Hi, ${i.a}` },
        { l: 6, t: 'A second object borrows the very same function. It is shared, not copied.', m: ['fn', 'other', 'ƒ'], s: { other: [`name: ${i.b}`, 'hi: same ƒ'] } },
        { l: 7, t: 'Same function, different object before the dot. this is now other.', m: ['other', 'thiz', 'other'], s: { thiz: `other (${i.b})` } },
        { l: 7, t: 'So the greeting changes.', m: ['thiz', 'console', i.b], o: `Hi, ${i.b}`, ask: ['The function was written inside user. Who does other.hi() greet?', i.b, i.a === i.b ? 'undefined' : i.a, 'Nobody, it fails'] },
        { l: 8, t: 'The function is stored without its object. A plain call to loose() would have no object before the dot, so this would not be user.', m: ['fn', 'thiz', '?'], s: { thiz: 'lost' } },
        { l: 9, t: 'bind makes a new function with this tied to user for good.', m: ['user', 'fixed', 'this = user'], s: { fixed: 'ƒ, this = user' } },
        { l: 10, t: 'No dot this time, but the tie holds.', m: ['fixed', 'console', i.a], s: { thiz: `user (${i.a})` }, o: `Hi, ${i.a}` },
      ],
    },
    daily: {
      uses: [['Classes', 'Every method reaches its own data through `this`.'], ['Event listeners', 'In a normal function listener, `this` is the element that has the listener.'], ['Games', 'Every player uses the same `jump` function, and `this` says which player jumps.']],
      code: `const timer = {
  seconds: 0,
  start() {
    // the arrow keeps this === timer
    setInterval(() => { this.seconds++; }, 1000);
  },
};`,
    },
    why: 'The error “Cannot read properties of undefined” often means that `this` was lost. If you know the rule about the dot, you can check it in a few seconds.',
    traps: [['Passing a method as a callback', '`setTimeout(user.hi, 100)` loses the object. Pass `() => user.hi()`.'], ['Writing an object method as an arrow', '`hi: () => this.name` does not look at the object. Use the short form `hi() { }`.']],
    practice: {
      task: "`cart.addAll` fails because `this` is lost inside the callback. Fix it so that every price is added to `cart.total`.",
      starter: `const cart = {
  total: 0,
  addAll(prices) {
    prices.forEach(function (p) {
      this.total += p;
    });
  },
};

cart.addAll([10, 20, 30]);
console.log(cart.total);`,
      hint: 'A normal function gets its own this. An arrow function borrows the one from addAll.',
      solution: `const cart = {
  total: 0,
  addAll(prices) {
    prices.forEach((p) => {
      this.total += p;
    });
  },
};

cart.addAll([10, 20, 30]);
console.log(cart.total);`,
      tests: [['10 + 20 + 30 makes 60', '(() => { cart.total=0; cart.addAll([10,20,30]); return cart.total===60 })()'], ['Adding again keeps counting', '(() => { cart.total=5; cart.addAll([1]); return cart.total===6 })()']],
    },
  },
  {
    id: 'promises', title: 'Promises', min: 18,
    line: 'A promise is a receipt for a value that is not ready yet.',
    like: ['The buzzer at a food court', 'You order and get a buzzer. You sit and chat. When it buzzes, you either collect the food or hear that the kitchen has run out.'],
    flow: {
      inputs: { food: ['Order', 'Pizza'], kitchen: ['Kitchen is', 'open', ['open', 'closed']] },
      code: i => `const order = new Promise((resolve, reject) => {
  setTimeout(() => ${i.kitchen === 'open' ? `resolve(${q(i.food)})` : 'reject("kitchen closed")'}, 300);
});
order
  .then(food => food + " and cola")
  .then(meal => console.log("Got " + meal))
  .catch(why => console.log("Sorry, " + why));
console.log("Set the table");`,
      nodes: { p: 'order (promise)', timer: 'Kitchen (timer)', then: '.then steps', katch: '.catch' },
      steps: i => {
        const ok = i.kitchen === 'open';
        const s = [
          { l: 1, t: 'A promise is created. It has no value yet, so its state is pending.', m: ['code', 'p', 'pending'], s: { p: 'pending' } },
          { l: 2, t: 'The slow work is handed to the browser’s timer. JavaScript does not wait here.', m: ['code', 'timer', '300 ms'], s: { timer: 'cooking…' } },
          { l: 5, t: 'The .then and .catch functions are registered. They are instructions for later.', m: [['code', 'then', 'ƒ'], ['code', 'katch', 'ƒ']], s: { then: 'waiting', katch: 'waiting' } },
          { l: 8, t: 'The last line runs right away, before any food arrives.', o: 'Set the table', ask: ['Which message prints first?', 'Set the table', ok ? `Got ${i.food} and cola` : 'Sorry, kitchen closed', 'Both together'] },
        ];
        if (ok) s.push(
          { l: 2, t: `300 ms later the kitchen resolves the promise with ${i.food}. A settled promise never changes again.`, m: ['timer', 'p', i.food], s: { p: `fulfilled: ${i.food}`, timer: 'done' } },
          { l: 5, t: 'The first .then gets the value and returns a new one. That return value goes to the next .then.', m: ['p', 'then', i.food], s: { then: `${i.food} and cola` } },
          { l: 6, t: 'The second .then prints it. Nothing failed, so .catch is skipped.', m: ['then', 'console', 'meal'], s: { katch: 'skipped' }, o: `Got ${i.food} and cola` });
        else s.push(
          { l: 2, t: '300 ms later the kitchen rejects the promise and gives a reason.', m: ['timer', 'p', 'closed'], s: { p: 'rejected: kitchen closed', timer: 'done' } },
          { l: 5, t: 'A rejection skips every .then in the chain.', s: { then: 'skipped' } },
          { l: 7, t: 'It drops straight to .catch, which handles it.', m: ['p', 'katch', 'closed'], s: { katch: 'kitchen closed' }, o: 'Sorry, kitchen closed' });
        return s;
      },
    },
    daily: {
      uses: [['Loading data', '`fetch` returns a promise.'], ['Several requests at once', 'Load the user, orders and offers together with `Promise.all`.'], ['File uploads', 'Show a spinner while pending, then success or an error.']],
      code: `Promise.all([
  fetch("/api/user").then(r => r.json()),
  fetch("/api/orders").then(r => r.json()),
])
  .then(([user, orders]) => show(user, orders))
  .catch(() => showMessage("Could not load. Try again."))
  .finally(() => hideSpinner());`,
    },
    why: 'Nearly every useful app waits for something. Promises let it wait without freezing the screen, and give one clear place to deal with failure.',
    traps: [['Forgetting to return inside .then', 'The next step gets `undefined`, and the chain does not wait.'], ['Thinking fetch rejects on a 404', 'It rejects only when the request itself fails. Check `response.ok` yourself.']],
    practice: {
      task: "Write `delay(ms, value)`. It returns a promise that is fulfilled with `value` after `ms` milliseconds. If `ms` is negative, reject with `\"bad time\"`.",
      starter: `function delay(ms, value) {

}

delay(50, "ready").then(v => console.log(v));`,
      hint: 'return new Promise((resolve, reject) => { ... }). Check for a negative number first, then call resolve inside setTimeout.',
      solution: `function delay(ms, value) {
  return new Promise((resolve, reject) => {
    if (ms < 0) {
      reject("bad time");
      return;
    }
    setTimeout(() => resolve(value), ms);
  });
}

delay(50, "ready").then(v => console.log(v));`,
      tests: [['It returns a promise', 'delay(1, 1) instanceof Promise'], ['It gives the value', '(await delay(5, "hi")) === "hi"'], ['It really waits', '(async () => { const t=Date.now(); await delay(60); return Date.now()-t >= 50 })()'], ['Negative time rejects', 'delay(-1).then(() => false, e => e === "bad time")']],
    },
  },
  {
    id: 'async-await', title: 'async and await', min: 16,
    line: 'Write code that waits, but read it from top to bottom.',
    like: ['A bookmark', 'You stop reading at a page and leave a bookmark. You go and do other things. When you come back, you continue from that exact line.'],
    flow: {
      inputs: { name: ['User name', 'Asha'] },
      code: i => `const wait = (ms, v) => new Promise(r => setTimeout(() => r(v), ms));
async function load() {
  console.log("loading");
  const user = await wait(200, ${q(i.name)});
  console.log("hello " + user);
  return user.length;
}
load().then(n => console.log("letters: " + n));
console.log("page still works");`,
      nodes: { stack: 'Running now', parked: 'Paused functions', timer: 'Browser timer' },
      steps: i => [
        { l: 8, t: 'load is called and starts at once, like any function.', m: ['code', 'stack', 'load()'], s: { stack: 'load()' } },
        { l: 3, t: 'Everything before the first await runs immediately.', m: ['stack', 'console', 'loading'], o: 'loading' },
        { l: 4, t: 'wait gives a pending promise and the timer starts counting.', m: ['stack', 'timer', '200 ms'], s: { timer: 'counting' } },
        { l: 4, t: 'await puts a bookmark here. load is moved aside, and the main program is free.', m: ['stack', 'parked', 'load() at line 4'], s: { stack: 'main program', parked: 'load() at line 4' } },
        { l: 9, t: 'Nothing is blocked. The next line of the main program runs.', m: ['stack', 'console', 'page still works'], o: 'page still works', ask: ['load is waiting. What prints next?', 'page still works', `hello ${i.name}`, 'Nothing until 200 ms pass'] },
        { l: 4, t: 'The timer finishes and the promise is fulfilled. load comes back to its bookmark with the value.', m: [['timer', 'parked', i.name], ['parked', 'stack', 'load()']], s: { timer: 'done', parked: null, stack: [`load()`, `user: ${i.name}`] } },
        { l: 5, t: 'It carries on as if nothing had happened.', m: ['stack', 'console', i.name], o: `hello ${i.name}` },
        { l: 8, t: 'An async function always returns a promise. Its return value arrives in .then.', m: ['stack', 'console', i.name.length], s: { stack: null }, o: `letters: ${i.name.length}` },
      ],
    },
    daily: {
      uses: [['Page data', 'Load the profile, then load the orders for that profile.'], ['Checkout', 'Create the order, take payment, send the receipt, in that order.'], ['Scripts', 'Read a file, change it, save it, line by line.']],
      code: `async function getUser(id) {
  try {
    const res = await fetch("/api/users/" + id);
    if (!res.ok) throw new Error("Server said " + res.status);
    return await res.json();
  } catch (err) {
    showMessage("Could not load the user");
    return null;
  }
}`,
    },
    why: 'Most professional JavaScript that talks to a server is written this way. Reading it with ease, and spotting waits that could run together, makes apps noticeably faster.',
    traps: [['Forgetting await', 'You get a promise object where you expected data, often shown as `[object Promise]`.'], ['Using await inside forEach', 'Use `for…of`, or `Promise.all(items.map(...))`.']],
    practice: {
      task: "`getPrice(item)` is slow and returns a promise. Write `async function total(items)` that fetches every price **at the same time** and returns the sum.",
      starter: `const getPrice = (item) =>
  new Promise(r => setTimeout(() => r(item.length * 10), 100));

async function total(items) {

}

total(["pen", "book"]).then(t => console.log(t));`,
      hint: 'items.map(getPrice) starts them all and gives an array of promises. await Promise.all(...) turns it into an array of numbers.',
      solution: `const getPrice = (item) =>
  new Promise(r => setTimeout(() => r(item.length * 10), 100));

async function total(items) {
  const prices = await Promise.all(items.map(getPrice));
  return prices.reduce((sum, p) => sum + p, 0);
}

total(["pen", "book"]).then(t => console.log(t));`,
      tests: [['pen and book cost 70', '(await total(["pen","book"])) === 70'], ['An empty list costs 0', '(await total([])) === 0'], ['Prices load together, not in turn', '(async () => { const t=Date.now(); const r=await total(["a","b","c","d","e"]); return r===50 && Date.now()-t < 350 })()']],
    },
  },
  {
    id: 'errors', title: 'Error handling', min: 14,
    line: 'Plan for things going wrong, so one failure does not stop everything.',
    like: ['A safety net under a trapeze', 'The act goes on normally. If the artist falls, the net catches them. Either way, the crew packs up afterwards.'],
    flow: {
      inputs: { text: ['User types', 'abc'] },
      code: i => `function readAge(text) {
  const age = Number(text);
  if (Number.isNaN(age)) throw new Error("not a number");
  return age;
}
try {
  const age = readAge(${q(i.text)});
  console.log("Age is " + age);
} catch (err) {
  console.log("Oops: " + err.message);
} finally {
  console.log("Form is ready again");
}`,
      nodes: { fn: 'readAge( )', tr: 'try', ca: 'catch', fi: 'finally' },
      steps: i => {
        const n = Number(i.text), bad = Number.isNaN(n);
        const s = [
          { l: 7, t: 'We enter try and call the risky function.', m: ['tr', 'fn', `"${i.text}"`], s: { tr: 'watching', fn: `text: "${i.text}"` } },
          { l: 2, t: `Number("${i.text}") gives ${n}.`, s: { fn: `age: ${n}` } },
        ];
        if (bad) s.push(
          { l: 3, t: 'An Error object is thrown. The function stops immediately, so its return never happens.', m: ['fn', 'tr', 'Error'], s: { fn: null, tr: 'stopped' }, ask: ['The error is thrown. Will line 8 run?', 'No, the rest of try is skipped', 'Yes, with NaN', 'Yes, after catch'] },
          { l: 9, t: 'The rest of try is skipped, and the error lands in catch.', m: ['tr', 'ca', 'Error'], s: { ca: 'err: not a number' } },
          { l: 10, t: 'You decide what happens now. Here the person gets a clear message.', m: ['ca', 'console', 'message'], o: 'Oops: not a number' });
        else s.push(
          { l: 4, t: 'All fine, so the value goes back into try.', m: ['fn', 'tr', n], s: { fn: null, tr: `age: ${n}` } },
          { l: 8, t: 'The next line in try runs normally. catch is not needed.', m: ['tr', 'console', n], s: { ca: 'skipped' }, o: `Age is ${n}`, ask: ['Nothing was thrown. Will finally still run?', 'Yes, it always runs', 'No, only after an error', 'Only if you call it'] });
        s.push({ l: 12, t: 'finally runs in both cases. Try typing a number above, then a word, and compare the two paths.', s: { fi: 'ran' }, o: 'Form is ready again' });
        return s;
      },
    },
    daily: {
      uses: [['Reading saved data', '`JSON.parse` throws on broken text, so guard it.'], ['Forms', 'Throw in the validator, show the message in the form.'], ['Server requests', 'Hide the spinner in `finally` whether it worked or not.']],
      code: `function readSettings(text) {
  try {
    return JSON.parse(text);
  } catch {
    return { theme: "light" }; // a safe default
  }
}`,
    },
    why: 'Users forgive a clear “please try again”. They do not forgive a blank screen. Good error handling is one of the easiest ways to tell careful code from a quick draft.',
    traps: [['An empty catch', 'The bug is still there, but now it is silent. At the very least, log it.'], ['Wrapping the whole program in one try', 'You no longer know what failed. Keep `try` close to the risky line.']],
    practice: {
      task: "Write `safeParse(text, fallback)`. Return the parsed JSON. If the text is broken, return `fallback` and never throw.",
      starter: `function safeParse(text, fallback) {
  return JSON.parse(text);
}

console.log(safeParse('{"ok": true}', null));
console.log(safeParse("oops", "default"));`,
      hint: 'Put the JSON.parse line in try and return fallback from catch.',
      solution: `function safeParse(text, fallback) {
  try {
    return JSON.parse(text);
  } catch {
    return fallback;
  }
}

console.log(safeParse('{"ok": true}', null));
console.log(safeParse("oops", "default"));`,
      tests: [['Good JSON is parsed', `eq(safeParse('{"a":1}', 0), {a:1})`], ['Broken text gives the fallback', 'safeParse("oops","x") === "x"'], ['The value 0 is not treated as broken', 'safeParse("0", 9) === 0']],
    },
  },
];
