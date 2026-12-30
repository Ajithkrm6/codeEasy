const q = JSON.stringify;

export default [
  {
    id: 'call-stack', title: 'Call stack', min: 16,
    line: 'The call stack is how JavaScript remembers where to go back to.',
    like: ['A pile of plates', 'You can only add or remove from the top. The plate at the bottom has to wait until everything above it is cleared.'],
    flow: {
      inputs: { n: ['n', 3, 1, 5] },
      code: i => `function fact(n) {
  if (n === 1) return 1;
  return n * fact(n - 1);
}
console.log(fact(${i.n}));`,
      nodes: { stack: 'Call stack (top is active)', ret: 'Value coming back' }, stack: ['stack'],
      steps: i => {
        const s = [], st = ['main program'];
        for (let k = i.n; k >= 1; k--) {
          st.push(`fact(${k})`);
          s.push({ l: k === i.n ? 5 : 3, t: k === i.n ? `fact(${k}) is called and placed on top of the main program.` : `fact(${k + 1}) needs fact(${k}) before it can multiply. It pauses, and the new call goes on top.`, m: ['code', 'stack', `fact(${k})`], s: { stack: [...st] } });
        }
        let v = 1;
        st.pop();
        s.push({ l: 2, t: 'n is 1. This is the base case, so it answers straight away with no further call.', m: ['stack', 'ret', 1], s: { stack: [...st], ret: 1 }, ask: ['We reached the base case. What happens to the pile now?', 'It empties from the top down', 'It empties from the bottom up', 'It keeps growing'] });
        for (let k = 2; k <= i.n; k++) {
          st.pop(); const p = v; v *= k;
          s.push({ l: 3, t: `fact(${k}) wakes up with the answer: ${k} × ${p} = ${v}. It returns and leaves the stack.`, m: [['ret', 'stack', p], ['stack', 'ret', v]], s: { stack: [...st], ret: v } });
        }
        s.push({ l: 5, t: 'The pile is back to the main program, which prints the answer.', m: ['ret', 'console', v], o: `${v}` });
        return s;
      },
    },
    daily: {
      uses: [['Debugging', 'Browser dev tools show the stack when you pause at a breakpoint.'], ['Folders and comments', 'Nested data is a natural fit for recursion: handle this one, then do the same for each child.'], ['Slow pages', 'Browser tools can show which function stayed on the pile the longest.']],
      code: `function countReplies(comment) {
  let count = 0;
  for (const reply of comment.replies) {
    count += 1 + countReplies(reply);
  }
  return count;
}`,
    },
    why: 'When something breaks, the error message shows you this pile. If you can read it, you find the right line in a minute and don’t have to guess.',
    traps: [['No base case, or one that is never reached', 'Make sure each call moves closer to the stop.'], ['Very deep recursion on large data', 'Use a loop with your own array as the stack.']],
    practice: {
      task: "Write `flatten(list)` with recursion. It turns nested arrays into one flat array: `[1, [2, [3]]]` becomes `[1, 2, 3]`. Do not use `.flat()`.",
      starter: `function flatten(list) {
  const result = [];

  return result;
}

console.log(flatten([1, [2, [3, 4]], 5]));`,
      hint: 'For each item: if Array.isArray(item), push ...flatten(item). Otherwise push the item.',
      solution: `function flatten(list) {
  const result = [];
  for (const item of list) {
    if (Array.isArray(item)) result.push(...flatten(item));
    else result.push(item);
  }
  return result;
}

console.log(flatten([1, [2, [3, 4]], 5]));`,
      tests: [['Two levels', 'eq(flatten([1,[2,3]]), [1,2,3])'], ['Many levels', 'eq(flatten([1,[2,[3,[4,[5]]]]]), [1,2,3,4,5])'], ['Already flat', 'eq(flatten([1,2]), [1,2])'], ['Empty arrays inside', 'eq(flatten([[],[[]]]), [])']],
    },
  },
  {
    id: 'event-loop', title: 'Event loop', min: 20,
    line: 'The event loop decides which waiting code runs next.',
    like: ['One doctor in a clinic', 'The patient in the room is never interrupted. When the room is empty, emergencies (promises) go in first, all of them. Then one person from the regular line (a timer).'],
    flow: {
      inputs: { ms: ['Timer delay', '0', ['0', '50']] },
      code: i => `console.log("start");
setTimeout(() => console.log("timer"), ${i.ms});
Promise.resolve().then(() => console.log("promise"));
console.log("end");`,
      nodes: { stack: 'Call stack', web: 'Browser timers', micro: 'Microtasks (promises)', task: 'Tasks (timers, clicks)' },
      steps: i => [
        { l: 1, t: 'The main script is on the stack. Its first line runs.', m: ['stack', 'console', 'start'], s: { stack: 'main script', micro: [], task: [] }, o: 'start' },
        { l: 2, t: `The timer goes to the browser with a delay of ${i.ms} ms. JavaScript does not wait.`, m: ['stack', 'web', 'ƒ timer'], s: { web: `ƒ timer, ${i.ms} ms` } },
        { l: 3, t: 'This promise is already fulfilled, so its callback goes straight into the microtask queue. It still has to wait for the stack to be empty.', m: ['stack', 'micro', 'ƒ promise'], s: { micro: ['ƒ promise'] } },
        { l: 2, t: i.ms === '0' ? 'The delay is over and the timer callback joins the task queue. 0 ms means “as soon as you are free”, not “now”.' : 'The browser keeps counting in the background. The script is not affected.', ...(i.ms === '0' ? { m: ['web', 'task', 'ƒ timer'], s: { web: null, task: ['ƒ timer'] } } : { s: { web: 'ƒ timer, counting' } }) },
        { l: 4, t: 'The main script still has the stack, so its last line runs before anything in a queue.', m: ['stack', 'console', 'end'], o: 'end', ask: ['Callbacks are already waiting. What prints after start?', 'end', 'timer', 'promise'] },
        { l: 4, t: 'The script is finished and the stack is empty. Now the event loop looks at the queues.', s: { stack: 'empty' } },
        { l: 3, t: 'Microtasks first. The promise callback moves to the stack and runs.', m: [['micro', 'stack', 'ƒ promise'], ['stack', 'console', 'promise']], s: { micro: [], stack: 'ƒ promise' }, o: 'promise' },
        ...(i.ms === '0' ? [] : [{ l: 2, t: '50 ms have passed. The timer callback joins the task queue.', m: ['web', 'task', 'ƒ timer'], s: { stack: 'empty', web: null, task: ['ƒ timer'] } }]),
        { l: 2, t: 'No microtasks are left, so one task is taken. The timer finally runs.', m: [['task', 'stack', 'ƒ timer'], ['stack', 'console', 'timer']], s: { task: [], stack: 'ƒ timer' }, o: 'timer' },
        { l: 4, t: 'Everything is done. The loop keeps watching for the next click, timer or response.', s: { stack: 'empty' } },
      ],
    },
    daily: {
      uses: [['Smooth pages', 'Aim to keep each piece of work under about 50 ms, so clicks feel instant.'], ['Showing a spinner', 'The spinner only appears if you let the browser paint before the heavy work begins.'], ['Fixing odd order', 'When logs print in a surprising order, sort them into sync, microtask and task.']],
      code: `async function processAll(items) {
  for (let i = 0; i < items.length; i++) {
    process(items[i]);
    if (i % 100 === 0) {
      // let the browser paint and handle clicks
      await new Promise(r => setTimeout(r));
    }
  }
}`,
    },
    why: 'It explains why pages freeze and why messages sometimes appear in a surprising order. It is also a favourite topic in job interviews.',
    traps: [['Treating setTimeout as an exact clock', 'The delay is a minimum. A busy stack makes it later.'], ['Believing async makes heavy code non-blocking', 'A long calculation blocks the page even in an `async` function.']],
    practice: {
      task: "Without changing the four messages, make the output order `A`, `B`, `C`, `D`. Use a promise for `C` and a timer for `D`.",
      starter: `const log = [];

log.push("D");
log.push("C");
log.push("A");
log.push("B");

setTimeout(() => console.log(log.join(" ")), 50);`,
      hint: 'Keep the four lines where they are. Wrap D in setTimeout(..., 0) and C in Promise.resolve().then(...).',
      solution: `const log = [];

setTimeout(() => log.push("D"), 0);
Promise.resolve().then(() => log.push("C"));
log.push("A");
log.push("B");

setTimeout(() => console.log(log.join(" ")), 50);`,
      tests: [['The order is A B C D', '(async () => { await new Promise(r => setTimeout(r, 80)); return eq(log, ["A","B","C","D"]) })()'], ['C uses a promise', '/then|await/.test(source)'], ['D uses a timer', '(source.match(/setTimeout/g) || []).length >= 2']],
    },
  },
  {
    id: 'prototypes', title: 'Prototypes and classes', min: 18,
    line: 'Objects borrow what they lack from a parent object.',
    like: ['Asking in a family', 'You need a ladder. You don’t have one, so you ask your parents. They don’t either, so they ask the grandparents. The first one found is used. If nobody has one, the answer is no.'],
    flow: {
      inputs: { name: ['Dog name', 'Tommy'] },
      code: i => `class Animal {
  constructor(name) { this.name = name; }
  eat() { return this.name + " eats"; }
}
class Dog extends Animal {
  bark() { return this.name + " says woof"; }
}
const pet = new Dog(${q(i.name)});
console.log(pet.bark());
console.log(pet.eat());
console.log(pet.fly);`,
      nodes: { pet: 'pet', dog: 'Dog.prototype', animal: 'Animal.prototype', obj: 'Object.prototype' },
      steps: i => [
        { l: 1, t: 'The Animal class stores eat on its prototype.', m: ['code', 'animal', 'eat'], s: { animal: 'eat: ƒ', obj: 'toString: ƒ …' } },
        { l: 5, t: 'Dog has bark, and extends links Dog’s prototype to Animal’s.', m: ['code', 'dog', 'bark'], s: { dog: 'bark: ƒ' } },
        { l: 8, t: 'new makes an empty object, links it to Dog.prototype, and runs the constructor. Only name is stored on pet itself.', m: ['code', 'pet', i.name], s: { pet: `name: ${i.name}` } },
        { l: 9, t: 'bark is not on pet. One link up, Dog.prototype has it.', m: ['pet', 'dog', 'bark?'], o: `${i.name} says woof` },
        { l: 10, t: 'eat is not on pet and not on Dog.prototype. Two links up, Animal.prototype has it. this is still pet.', m: [['pet', 'dog', 'eat?'], ['dog', 'animal', 'eat?']], o: `${i.name} eats`, ask: ['pet has no eat of its own. How is it found?', 'By following the prototype links', 'It was copied into pet by new', 'It is not found'] },
        { l: 11, t: 'fly is nowhere. After Object.prototype the chain ends at null, so the answer is undefined.', m: [['pet', 'dog', 'fly?'], ['dog', 'animal', 'fly?'], ['animal', 'obj', 'fly?']], o: 'undefined' },
      ],
    },
    daily: {
      uses: [['Array methods', '`[1,2].map` is found on `Array.prototype`.'], ['Custom errors', '`class ApiError extends Error` keeps the stack trace and adds a status.'], ['Ready-made tools', 'Many tools that you add to a project give you a class: `new Player()`, `new Map()`.']],
      code: `class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

const err = new ApiError("Not found", 404);
console.log(err instanceof Error); // true`,
    },
    why: 'Now you know where a function comes from when you cannot see it in the object itself. That helps when you read other people’s code or a confusing error.',
    traps: [['Adding methods to Array.prototype or Object.prototype', 'It affects every script on the page and can clash with future features. Write a normal function.'], ['Forgetting super() in a child constructor', 'You get a ReferenceError as soon as you use `this`.']],
    practice: {
      task: "Write `class Account` with a private balance starting at 0, a `deposit(n)` method and a `balance` getter. Then write `class Savings extends Account` with `addInterest(percent)`, which deposits that percentage of the balance.",
      starter: `class Account {

}

class Savings extends Account {

}

const s = new Savings();
s.deposit(1000);
s.addInterest(5);
console.log(s.balance);`,
      hint: 'Use #balance = 0 and get balance() { return this.#balance; }. Savings cannot read #balance, but it can use this.balance and this.deposit.',
      solution: `class Account {
  #balance = 0;
  deposit(n) { this.#balance += n; }
  get balance() { return this.#balance; }
}

class Savings extends Account {
  addInterest(percent) {
    this.deposit(this.balance * percent / 100);
  }
}

const s = new Savings();
s.deposit(1000);
s.addInterest(5);
console.log(s.balance);`,
      tests: [['Deposits add up', '(() => { const a=new Account(); a.deposit(50); a.deposit(25); return a.balance===75 })()'], ['5% on 1000 makes 1050', '(() => { const a=new Savings(); a.deposit(1000); a.addInterest(5); return a.balance===1050 })()'], ['Savings is an Account', 'new Savings() instanceof Account'], ['The balance cannot be overwritten', '(() => { const a=new Account(); a.deposit(10); try { a.balance = 999 } catch {} return a.balance===10 })()']],
    },
  },
  {
    id: 'generators', title: 'Iterators and generators', min: 16,
    line: 'A generator is a function that can pause and give values one at a time.',
    like: ['A token machine at the bank', 'It does not print a million tokens in the morning. Press the button and it prints the next one, remembering the last number.'],
    flow: {
      inputs: { start: ['First id', 1, 1, 100], n: ['Requests', 2, 1, 4] },
      code: i => `function* ids(start) {
  let id = start;
  while (true) {
    yield id;
    id = id + 1;
  }
}
const gen = ids(${i.start});
${Array(i.n).fill('console.log(gen.next().value);').join('\n')}`,
      nodes: { gen: 'gen (generator)', id: 'id', out: 'next( ) result' },
      steps: i => {
        const s = [{ l: 8, t: 'Calling a generator function runs none of its body. You get a generator object, paused at the top.', m: ['code', 'gen', 'paused'], s: { gen: 'paused at the start' }, ask: ['ids(…) was just called. Has line 2 run yet?', 'No, the body waits for next()', 'Yes, id is set', 'Yes, and it loops forever'] }];
        for (let k = 0; k < i.n; k++) {
          const v = i.start + k;
          s.push(k === 0
            ? { l: 2, t: 'next() wakes it for the first time. id is created.', m: ['gen', 'id', v], s: { gen: 'running', id: v } }
            : { l: 5, t: `next() wakes it exactly where it stopped. id becomes ${v}, and the loop goes round.`, m: ['gen', 'id', '+1'], s: { gen: 'running', id: v } });
          s.push({ l: 4, t: `yield hands out ${v} and pauses. The variable id is kept safe.`, m: ['id', 'out', v], s: { gen: 'paused at line 4', out: `{ value: ${v}, done: false }` } });
          s.push({ l: 9 + k, t: k === i.n - 1 ? 'An endless while (true), yet nothing froze. It only works when asked.' : 'The value is printed. The generator does nothing until the next request.', m: ['out', 'console', v], o: `${v}` });
        }
        return s;
      },
    },
    daily: {
      uses: [['Long lists', 'Load page 2 of the results only if someone scrolls that far.'], ['Unique ids', 'The token machine you just watched.'], ['Large files', 'Handle one line at a time instead of loading everything.']],
      code: `async function* allOrders() {
  let page = 1;
  while (true) {
    const res = await fetch("/api/orders?page=" + page++);
    const orders = await res.json();
    if (orders.length === 0) return;
    yield* orders;
  }
}

for await (const order of allOrders()) {
  console.log(order.id);
}`,
    },
    why: 'If you make values only when they are needed, the program uses less memory and starts faster. It also shows you how a `for…of` loop works inside.',
    traps: [['Spreading an endless generator', '`[...ids(1)]` never finishes. Take a limited number with a loop and `break`.'], ['Using a generator twice', 'Once it is finished, it is empty. Call the function again for a fresh one.']],
    practice: {
      task: "Write a generator `range(from, to, step = 1)` that yields the numbers from `from` up to and including `to`.",
      starter: `function* range(from, to, step = 1) {

}

console.log([...range(1, 5)]);`,
      hint: 'A normal for loop with yield inside is all you need.',
      solution: `function* range(from, to, step = 1) {
  for (let n = from; n <= to; n += step) {
    yield n;
  }
}

console.log([...range(1, 5)]);`,
      tests: [['1 to 5', 'eq([...range(1,5)], [1,2,3,4,5])'], ['Steps of 5', 'eq([...range(0,20,5)], [0,5,10,15,20])'], ['Nothing when from is past to', 'eq([...range(5,1)], [])'], ['It is lazy, so a huge range is fine', '(() => { const g=range(1,1e12); g.next(); return g.next().value===2 })()']],
    },
  },
  {
    id: 'debounce', title: 'Debounce and throttle', min: 17,
    line: 'Control how often a function is allowed to run.',
    like: ['Lift doors', 'Each time someone walks in, the door timer starts again. The lift leaves only when nobody has entered for a few seconds. That is debounce.'],
    flow: {
      inputs: { word: ['Person types', 'java', ['java', 'react', 'node']] },
      code: i => `function debounce(fn, ms) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}
const search = debounce(q => console.log("search: " + q), 300);
search("${i.word.slice(0, 1)}");
search("${i.word.slice(0, 2)}");
search("${i.word}");`,
      nodes: { search: 'search', timer: 'timer (in the closure)', bin: 'Cancelled' },
      steps: i => {
        const W = [i.word.slice(0, 1), i.word.slice(0, 2), i.word];
        const s = [{ l: 8, t: 'debounce returns a wrapped function. The variable timer lives in its closure.', m: ['code', 'search', 'ƒ'], s: { search: 'ƒ', timer: 'none', bin: [] } }];
        W.forEach((w, k) => {
          if (k) s.push({ l: 4, t: `Another keystroke before 300 ms. The timer for “${W[k - 1]}” is cancelled.`, m: ['timer', 'bin', W[k - 1]], s: { timer: 'none', bin: W.slice(0, k) } });
          s.push({ l: 5, t: k ? `A new 300 ms timer starts for “${w}”.` : `The first keystroke. There is nothing to cancel, so a 300 ms timer starts for “${w}”.`, m: ['search', 'timer', w], s: { timer: `“${w}” in 300 ms` } });
        });
        s.push({ l: 5, t: 'The person stops typing. This time 300 ms pass with no new call, so the timer fires.', m: ['timer', 'console', i.word], s: { timer: 'fired' }, o: `search: ${i.word}`, ask: ['search was called 3 times. How many searches are sent?', '1', '3', '0'] });
        return s;
      },
    },
    daily: {
      uses: [['Search as you type', 'One request per pause, not one per letter.'], ['Auto-save', 'Save a draft a second after the last change.'], ['Scroll position', 'Throttle it, so the page stays smooth.']],
      code: `function throttle(fn, ms) {
  let last = 0;
  return (...args) => {
    const now = Date.now();
    if (now - last >= ms) {
      last = now;
      fn(...args);
    }
  };
}

window.addEventListener("scroll", throttle(updateBar, 200));`,
    },
    why: 'A few lines can cut server requests by a large amount and make an app feel calm. Writing debounce by hand is also a classic interview task.',
    traps: [['Passing fn() where fn is needed', 'That runs it at once and hands over its result.'], ['Slow answers arriving late', 'Debounce reduces requests but cannot order the replies. Cancel old ones with `AbortController`.']],
    practice: {
      task: "Write `once(fn)`. It returns a function that calls `fn` the first time only. Later calls do nothing and return the first result. This is what protects a Pay button.",
      starter: `function once(fn) {

}

const pay = once((amount) => "Paid " + amount);
console.log(pay(100));
console.log(pay(999));`,
      hint: 'Remember two things in the closure: whether it was called, and the result.',
      solution: `function once(fn) {
  let called = false;
  let result;
  return (...args) => {
    if (!called) {
      called = true;
      result = fn(...args);
    }
    return result;
  };
}

const pay = once((amount) => "Paid " + amount);
console.log(pay(100));
console.log(pay(999));`,
      tests: [['fn runs only once', '(() => { let n=0; const f=once(() => { n++ }); f(); f(); f(); return n===1 })()'], ['Later calls give the first result', '(() => { const f=once(x => x*2); return f(5)===10 && f(9)===10 })()'], ['It passes all arguments', 'once((a,b) => a+b)(2,3) === 5'], ['Works when fn returns undefined', '(() => { let n=0; const f=once(() => { n++; return undefined }); f(); f(); return n===1 })()']],
    },
  },
  {
    id: 'memoization', title: 'Memoization', min: 15,
    line: 'Remember an answer, so you never work it out twice.',
    like: ['Writing a sum on a sticky note', 'Someone asks for 48 × 37. You work it out and note it down. When the next person asks the same thing, you read the note.'],
    flow: {
      inputs: { a: ['First input', 4, 1, 12], b: ['Second input', 4, 1, 12] },
      code: i => `function memo(fn) {
  const cache = new Map();
  return (n) => {
    if (cache.has(n)) return cache.get(n);
    const result = fn(n);
    cache.set(n, result);
    return result;
  };
}
const square = memo(n => { console.log("working"); return n * n; });
console.log(square(${i.a}));
console.log(square(${i.b}));`,
      nodes: { square: 'square( )', cache: 'cache', slow: 'Slow function' },
      steps: i => {
        const s = [{ l: 10, t: 'memo wraps the slow function and gives it an empty cache.', m: ['code', 'square', 'ƒ'], s: { square: 'ƒ', cache: [], slow: 'idle' } }];
        const c = [];
        [i.a, i.b].forEach((n, k) => {
          const hit = k && i.a === i.b;
          s.push({ l: 4, t: `square(${n}) checks the cache first. ${hit ? 'It is there.' : 'Not found.'}`, m: ['square', 'cache', `${n}?`], s: { square: `n: ${n}` }, ...(k ? { ask: ['Will “working” print again?', hit ? 'No, the answer is in the cache' : 'Yes, this input is new', hit ? 'Yes, every call does the work' : 'No, the cache has an answer', 'Only on the third call'] } : {}) });
          if (!hit) {
            s.push({ l: 5, t: 'A cache miss, so the slow function does the real work.', m: ['square', 'slow', n], s: { slow: `${n} × ${n}` }, o: 'working' });
            c.push(`${n} → ${n * n}`);
            s.push({ l: 6, t: 'The answer is saved before it is returned.', m: ['slow', 'cache', n * n], s: { cache: [...c], slow: 'idle' } });
          }
          s.push({ l: 11 + k, t: hit ? 'A cache hit. The slow function was never called.' : 'The answer is printed.', m: [hit ? 'cache' : 'square', 'console', n * n], o: `${n * n}` });
        });
        return s;
      },
    },
    daily: {
      uses: [['React', '`useMemo` and `memo` skip work when the inputs have not changed.'], ['API caching', 'Don’t load the same user five times on one page.'], ['Recursion', 'Memoized Fibonacci goes from billions of calls to a few dozen.']],
      code: `const cache = new Map();

function fib(n) {
  if (n < 2) return n;
  if (cache.has(n)) return cache.get(n);
  const value = fib(n - 1) + fib(n - 2);
  cache.set(n, value);
  return value;
}

console.log(fib(80)); // instant`,
    },
    why: 'Caching is one of the strongest performance tools at every level, from one function to whole servers. The skill is knowing when it is safe and when to clear it.',
    traps: [['Caching everything', 'Checking the cache has a cost. For quick functions it can be slower than doing the work.'], ['Changing a cached object', 'Everyone who gets it from the cache sees your edit. Return copies or do not mutate.']],
    practice: {
      task: "Write `memoize(fn)` that works for functions with **any number** of arguments. The arguments will be numbers or text.",
      starter: `function memoize(fn) {

}

const add = memoize((a, b) => {
  console.log("working");
  return a + b;
});
console.log(add(1, 2));
console.log(add(1, 2));`,
      hint: 'Make one key from all the arguments with JSON.stringify(args). Do not use join, or (1, 23) and (12, 3) may look the same.',
      solution: `function memoize(fn) {
  const cache = new Map();
  return (...args) => {
    const key = JSON.stringify(args);
    if (cache.has(key)) return cache.get(key);
    const result = fn(...args);
    cache.set(key, result);
    return result;
  };
}

const add = memoize((a, b) => {
  console.log("working");
  return a + b;
});
console.log(add(1, 2));
console.log(add(1, 2));`,
      tests: [['The same call works once', '(() => { let n=0; const f=memoize((a,b) => { n++; return a+b }); f(1,2); f(1,2); return n===1 && f(1,2)===3 })()'], ['Argument order matters', '(() => { const f=memoize((a,b) => a-b); return f(5,3)===2 && f(3,5)===-2 })()'], ['1 and "1" are different', '(() => { const f=memoize(x => typeof x); return f(1)==="number" && f("1")==="string" })()'], ['A result of 0 is cached too', '(() => { let n=0; const f=memoize(() => { n++; return 0 }); f(1); f(1); return n===1 })()']],
    },
  },
  {
    id: 'proxies', title: 'Proxies and reactivity', min: 16,
    line: 'A proxy stands in front of an object and sees every read and write.',
    like: ['An office receptionist', 'Every letter in or out passes the front desk. The receptionist can log it, refuse it, or alert someone. The people inside work as usual.'],
    flow: {
      inputs: { v: ['Set count to', 5, 0, 50] },
      code: i => `const state = new Proxy({ count: 0 }, {
  set(target, key, value) {
    target[key] = value;
    console.log("redraw: " + key + " is " + value);
    return true;
  },
});
state.count = ${i.v};
state.count = state.count + 1;`,
      nodes: { proxy: 'state (proxy)', trap: 'set trap', target: 'Real object', screen: 'Screen' },
      steps: i => [
        { l: 1, t: 'The real object is stored behind the proxy. Your code only holds the proxy.', m: [['code', 'target', '{ }'], ['code', 'proxy', 'proxy']], s: { target: 'count: 0', proxy: 'watching', trap: 'ready', screen: '0' } },
        { l: 8, t: `You write ${i.v} as usual. The proxy stops the write and hands it to the set trap.`, m: ['proxy', 'trap', i.v], s: { trap: `count ← ${i.v}` }, ask: ['Who receives the new value first?', 'The set trap', 'The real object', 'The screen'] },
        { l: 3, t: 'The trap decides to let it through to the real object.', m: ['trap', 'target', i.v], s: { target: `count: ${i.v}` } },
        { l: 4, t: 'Then it does something extra: it announces the change, and the screen updates.', m: ['trap', 'screen', i.v], s: { screen: `${i.v}`, trap: 'ready' }, o: `redraw: count is ${i.v}` },
        { l: 9, t: `Reading has no trap here, so it passes straight to the object and gives ${i.v}.`, m: ['target', 'proxy', i.v] },
        { l: 9, t: `${i.v + 1} is written, and the same path runs again. You never called a redraw yourself.`, m: [['proxy', 'trap', i.v + 1], ['trap', 'target', i.v + 1], ['trap', 'screen', i.v + 1]], s: { target: `count: ${i.v + 1}`, screen: `${i.v + 1}` }, o: `redraw: count is ${i.v + 1}` },
      ],
    },
    daily: {
      uses: [['Vue 3', '`reactive()` is built on Proxy.'], ['Validation', 'Refuse a negative price at the moment it is written.'], ['Immer', 'Write “changing” code on a draft, and get a new immutable object back.']],
      code: `const product = new Proxy({ price: 100 }, {
  set(target, key, value) {
    if (key === "price" && value < 0) {
      throw new RangeError("Price cannot be negative");
    }
    return Reflect.set(target, key, value);
  },
});

product.price = 80; // fine
product.price = -5; // RangeError`,
    },
    why: 'Some tools update the screen as if by magic. Now you know the trick: they watch for changes. When an update does not show, you know where to look.',
    traps: [['Changing the original object directly', 'The proxy only sees what goes through it.'], ['Using proxies in very hot code', 'Every access has a small cost. Avoid them in tight loops over large data.']],
    practice: {
      task: "Write `withDefault(obj, fallback)`. It returns a proxy where reading a missing key gives `fallback` instead of `undefined`. Existing keys work as usual, even if their value is `0`.",
      starter: `function withDefault(obj, fallback) {

}

const stock = withDefault({ apples: 3, pears: 0 }, "none");
console.log(stock.apples);
console.log(stock.mangoes);`,
      hint: 'Use a get(target, key) trap, and test with key in target.',
      solution: `function withDefault(obj, fallback) {
  return new Proxy(obj, {
    get(target, key) {
      return key in target ? target[key] : fallback;
    },
  });
}

const stock = withDefault({ apples: 3, pears: 0 }, "none");
console.log(stock.apples);
console.log(stock.mangoes);`,
      tests: [['Existing keys work', 'withDefault({a:3},"x").a === 3'], ['Missing keys give the fallback', 'withDefault({a:3},"x").b === "x"'], ['A value of 0 is kept', 'withDefault({a:0},"x").a === 0'], ['Writing still works', '(() => { const p=withDefault({},"x"); p.k=1; return p.k===1 })()']],
    },
  },
  {
    id: 'memory', title: 'Memory and leaks', min: 16,
    line: 'JavaScript frees an object when nothing can reach it any more.',
    like: ['Balloons on strings', 'As long as one hand holds a string, the balloon stays. When the last hand lets go, it floats away. A leak is a hand that forgot it was holding one.'],
    flow: {
      inputs: { name: ['User', 'Asha'] },
      code: i => `let user = { name: ${q(i.name)} };
const list = [user];
const notes = new WeakMap();
notes.set(user, "VIP");
user = null;
console.log(list.length);
list.pop();
console.log(list.length);`,
      nodes: { user: 'user', list: 'list', obj: 'Object in memory', notes: 'notes (WeakMap)' },
      steps: i => [
        { l: 1, t: 'The object is created. user holds the first string.', m: [['code', 'obj', i.name], ['obj', 'user', '#A1']], s: { obj: [`name: ${i.name}`, 'held by 1'], user: '→ #A1' } },
        { l: 2, t: 'The array holds a second string to the same object.', m: ['obj', 'list', '#A1'], s: { list: ['→ #A1'], obj: [`name: ${i.name}`, 'held by 2'] } },
        { l: 4, t: 'A WeakMap attaches a note to the object, but its link is weak. It does not count as holding.', m: ['code', 'notes', 'VIP'], s: { notes: '#A1 ⇢ VIP' } },
        { l: 5, t: 'user lets go. The object stays, because list still holds it. In a real app this is what a leak looks like.', m: ['user', 'obj', 'let go'], s: { user: 'null', obj: [`name: ${i.name}`, 'held by 1'] }, ask: ['user is null now. Can the object be removed?', 'No, list still reaches it', 'Yes, its variable is gone', 'Yes, WeakMap releases it'] },
        { l: 6, t: 'The array still has one item.', m: ['list', 'console', 1], o: '1' },
        { l: 7, t: 'pop removes the last strong link. Nothing can reach the object any more.', m: ['list', 'obj', 'let go'], s: { list: [], obj: [`name: ${i.name}`, 'held by 0'] } },
        { l: 7, t: 'Some time later the garbage collector removes it, and the WeakMap entry goes as well. You cannot choose the moment.', s: { obj: null, notes: null } },
        { l: 8, t: 'The list is empty and the memory is free.', m: ['list', 'console', 0], o: '0' },
      ],
    },
    daily: {
      uses: [['Chat apps', 'When a chat is closed, stop its timer and stop listening for new messages.'], ['Pages that stay open all day', 'Email and music pages are open for hours, so small leaks add up.'], ['Node servers', 'A leak per request ends in a crash at the busiest time.']],
      code: `function openChat() {
  const id = setInterval(loadMessages, 5000);
  window.addEventListener("focus", loadMessages);

  return function closeChat() {
    clearInterval(id); // stop the timer
    window.removeEventListener("focus", loadMessages);
  };
}`,
    },
    why: 'Leaks don’t show in a quick demo. They show after three hours on a cheap phone, or at peak time on a server. Knowing who holds the string is what separates code that works from code that lasts.',
    traps: [['Removing a listener with a different function', "`removeEventListener(\"click\", () => save())` removes nothing. You need the same function you added."], ['Keeping whole objects in a cache', 'Store only the fields you need, and set a limit.']],
    practice: {
      task: "Write `createBus()`, a small event system. `on(fn)` adds a listener and **returns a function that removes it**. `emit(value)` calls every listener. `size()` tells how many there are.",
      starter: `function createBus() {

}

const bus = createBus();
const off = bus.on(v => console.log("got " + v));
bus.emit("hello");
off();
bus.emit("nobody hears this");
console.log(bus.size());`,
      hint: 'Keep listeners in a Set. on adds fn and returns () => { listeners.delete(fn); }.',
      solution: `function createBus() {
  const listeners = new Set();
  return {
    on(fn) {
      listeners.add(fn);
      return () => { listeners.delete(fn); };
    },
    emit(value) { listeners.forEach(fn => fn(value)); },
    size: () => listeners.size,
  };
}

const bus = createBus();
const off = bus.on(v => console.log("got " + v));
bus.emit("hello");
off();
bus.emit("nobody hears this");
console.log(bus.size());`,
      tests: [['emit reaches every listener', '(() => { const b=createBus(); let n=0; b.on(v => { n+=v }); b.on(v => { n+=v }); b.emit(2); return n===4 })()'], ['The returned function removes the listener', '(() => { const b=createBus(); let n=0; const off=b.on(() => { n++ }); off(); b.emit(1); return n===0 && b.size()===0 })()'], ['Removing one leaves the others', '(() => { const b=createBus(); let n=0; const off=b.on(() => {}); b.on(() => { n++ }); off(); b.emit(1); return n===1 && b.size()===1 })()']],
    },
  },
];
