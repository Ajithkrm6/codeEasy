// Question: [lessonId, question, code or null, [correct, ...wrong], explanation]
export default {
  basic: {
    min: 15,
    questions: [
      ['variables', 'What does this print?', `let a = 5;\nlet b = a;\na = 9;\nconsole.log(b);`, ['5', '9', 'undefined'], 'b received a copy of the value 5. Changing a later does not touch it.'],
      ['types', 'What does this print?', `console.log("8" - 3, "8" + 3);`, ['5 83', '5 11', '83 83'], 'Minus converts text to numbers. Plus joins when either side is text.'],
      ['conditions', 'What does this print?', `const n = 0;\nif (n) console.log("yes");\nelse console.log("no");`, ['no', 'yes', 'Nothing'], '0 is falsy, so the else branch runs.'],
      ['loops', 'How many times is work() called?', `for (let i = 0; i < 4; i++) {\n  if (i === 2) break;\n  work();\n}`, ['2 times', '3 times', '4 times'], 'work runs for i = 0 and i = 1. At i = 2, break leaves before reaching it.'],
      ['functions', 'What does this print?', `function add(a, b) {\n  a + b;\n}\nconsole.log(add(2, 3));`, ['undefined', '5', 'NaN'], 'The sum is worked out but never returned. Without return a function gives undefined.'],
      ['arrays', 'What does this print?', `const list = ["a", "b", "c"];\nlist.shift();\nconsole.log(list[1]);`, ['c', 'b', 'undefined'], 'shift removes "a", so b moves to index 0 and c to index 1.'],
      ['objects', 'Which one reads the field whose name is stored in the variable key?', null, ['user[key]', 'user.key', 'user["key"]'], 'Square brackets without quotes read the variable. The other two look for a field called “key”.'],
      ['events', 'Why does the alert appear before any click?', `button.addEventListener("click", showAlert());`, ['showAlert() runs at once, and only its result is registered', 'The click event starts with the page', 'addEventListener needs a second click'], 'Pass the function itself, showAlert, without the parentheses.'],
    ],
    task: {
      title: 'Build a receipt',
      task: "Write `receipt(items)`. Each item is `{ name, price, qty }`. Return `{ count, total }`, where `count` is the number of pieces and `total` is the amount to pay. If the total is 1000 or more, take 10% off.",
      starter: `function receipt(items) {

}

console.log(receipt([
  { name: "Pen", price: 10, qty: 5 },
  { name: "Bag", price: 950, qty: 1 },
]));`,
      solution: `function receipt(items) {
  let count = 0;
  let total = 0;
  for (const item of items) {
    count += item.qty;
    total += item.price * item.qty;
  }
  if (total >= 1000) total -= total / 10;
  return { count, total };
}`,
      tests: [['Small order', 'eq(receipt([{name:"a",price:10,qty:3}]), {count:3,total:30})'], ['Exactly 1000 gets 10% off', 'receipt([{name:"a",price:500,qty:2}]).total === 900'], ['Empty order', 'eq(receipt([]), {count:0,total:0})']],
    },
  },
  intermediate: {
    min: 20,
    questions: [
      ['scope', 'What happens here?', `console.log(x);\nlet x = 3;`, ['ReferenceError', 'undefined', '3'], 'x is in the temporal dead zone until its line runs. With var it would print undefined.'],
      ['closures', 'What does this print?', `const make = () => { let n = 0; return () => ++n; };\nconst a = make();\nconst b = make();\na(); a();\nconsole.log(b());`, ['1', '3', '2'], 'Each call to make creates its own n. b has never been called before.'],
      ['array-methods', 'What does this print?', `const r = [1, 2, 3].map(n => { n * 2 });\nconsole.log(r);`, ['[undefined, undefined, undefined]', '[2, 4, 6]', '[1, 2, 3]'], 'With braces, an arrow function needs return. Here each call gives undefined.'],
      ['references', 'What does this print?', `const a = { tags: ["x"] };\nconst b = { ...a };\nb.tags.push("y");\nconsole.log(a.tags.length);`, ['2', '1', 'It throws an error'], 'Spread copies one level. Both objects share the same tags array.'],
      ['this', 'Which call keeps this pointing at user?', null, ['setTimeout(() => user.hi(), 100)', 'setTimeout(user.hi, 100)', 'const f = user.hi; f()'], 'Only the first still has the object before the dot at the time of the call.'],
      ['promises', 'What does this print?', `Promise.resolve(1)\n  .then(n => { throw new Error("no"); })\n  .then(n => console.log("A"))\n  .catch(() => console.log("B"))\n  .then(() => console.log("C"));`, ['B then C', 'A then C', 'B only'], 'The error skips A and is caught by B. After a catch, the chain is healthy again, so C runs.'],
      ['async-await', 'Each request takes 1 second. About how long does this take?', `const a = await getA();\nconst b = await getB();`, ['2 seconds', '1 second', '0 seconds, await does not wait'], 'getB starts only after getA has finished. Promise.all would bring it to about 1 second.'],
      ['errors', 'What does this print?', `function f() {\n  try { return "try"; }\n  finally { console.log("clean"); }\n}\nconsole.log(f());`, ['clean, then try', 'try, then clean', 'try only'], 'finally runs before the function hands back its result.'],
    ],
    task: {
      title: 'Load with retries',
      task: "Write `async function retry(fn, times)`. Call the async function `fn`. If it fails, try again, up to `times` attempts in total. Return the first success. If every attempt fails, throw the last error.",
      starter: `async function retry(fn, times) {

}

let tries = 0;
const flaky = async () => {
  tries++;
  if (tries < 3) throw new Error("fail " + tries);
  return "ok after " + tries;
};
retry(flaky, 5).then(r => console.log(r));`,
      solution: `async function retry(fn, times) {
  let last;
  for (let i = 0; i < times; i++) {
    try {
      return await fn();
    } catch (err) {
      last = err;
    }
  }
  throw last;
}`,
      tests: [['Returns the first success', '(async () => { let n=0; const r=await retry(async () => { if (++n<3) throw new Error("x"); return n }, 5); return r===3 && n===3 })()'], ['Throws the last error', '(async () => { let n=0; try { await retry(async () => { throw new Error("e"+(++n)) }, 2) } catch (e) { return e.message==="e2" && n===2 } return false })()'], ['Does not repeat after a success', '(async () => { let n=0; await retry(async () => { n++ }, 4); return n===1 })()']],
    },
  },
  advanced: {
    min: 25,
    questions: [
      ['call-stack', 'What causes “Maximum call stack size exceeded”?', null, ['Calls that never reach a base case', 'Too many variables in one function', 'A promise that is never resolved'], 'Every unfinished call takes a frame. Without a base case, frames pile up to the limit.'],
      ['event-loop', 'What is the order?', `setTimeout(() => console.log(1));\nqueueMicrotask(() => console.log(2));\nconsole.log(3);`, ['3 2 1', '3 1 2', '1 2 3'], 'Synchronous code first, then microtasks, then timer tasks.'],
      ['prototypes', 'Where is the method speak stored?', `class Cat { speak() {} }\nconst a = new Cat();`, ['On Cat.prototype, shared by all cats', 'On a itself', 'On Object.prototype'], 'Class methods are stored once on the prototype and found through the link.'],
      ['generators', 'What does this print?', `function* g() { console.log("hi"); yield 1; }\ng();`, ['Nothing', 'hi', '1'], 'Calling a generator function only creates the generator. The body starts on the first next().'],
      ['debounce', 'A progress bar must move while the user scrolls. What fits best?', null, ['Throttle', 'Trailing debounce', 'once'], 'Debounce would wait until scrolling stops. Throttle gives regular updates on the way.'],
      ['memoization', 'Which function is safe to memoize?', null, ['(a, b) => a ** b', '() => Date.now()', '(id) => deleteUser(id)'], 'It is pure. The others depend on the time or change something outside.'],
      ['proxies', 'state is a proxy with one set trap. Does this trigger it?', `state.user.name = "Asha";`, ['No, only user is read through the proxy', 'Yes, any change below state does', 'Yes, but twice'], 'state.user is a read. The write happens on the inner object, which is not wrapped.'],
      ['memory', 'Two objects link to each other, and nothing else links to them. What happens?', null, ['Both can be collected', 'Neither is ever collected', 'Only the older one is collected'], 'The collector starts from the roots. An island that cannot be reached is removed.'],
    ],
    task: {
      title: 'Limit the crowd',
      task: "Write `async function runLimited(jobs, limit)`. `jobs` is an array of functions that return promises. Run them with **at most `limit` active at a time**, and return the results in the original order.",
      starter: `async function runLimited(jobs, limit) {

}

const job = (name, ms) => () =>
  new Promise(r => setTimeout(() => r(name), ms));

runLimited([job("a", 60), job("b", 20), job("c", 20)], 2)
  .then(r => console.log(r));`,
      solution: `async function runLimited(jobs, limit) {
  const results = [];
  let next = 0;
  async function worker() {
    while (next < jobs.length) {
      const i = next++;
      results[i] = await jobs[i]();
    }
  }
  await Promise.all(Array.from({ length: limit }, worker));
  return results;
}`,
      tests: [['Results keep their order', '(async () => { const j=(v,ms) => () => new Promise(r => setTimeout(() => r(v), ms)); return eq(await runLimited([j(1,40),j(2,5),j(3,5)],2),[1,2,3]) })()'], ['Never more than the limit, and jobs do overlap', '(async () => { let now=0, max=0; const j=() => new Promise(r => { max=Math.max(max,++now); setTimeout(() => { now--; r(1) }, 10) }); const r=await runLimited([j,j,j,j,j,j],3); return r.length===6 && max===3 })()'], ['No jobs gives an empty list', 'eq(await runLimited([], 2), [])']],
    },
  },
};
