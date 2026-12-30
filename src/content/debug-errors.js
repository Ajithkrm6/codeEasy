// Debugging course, part 2: requests, React Developer Tools and common errors.
import { T } from './table.js';

export default [
{ id: 'dbg-network', title: 'The Network tab', head: 'One request: what was sent, and what came back',
  def: 'The Network tab lists everything the page gets from the internet. For each request, you see the address, what was sent, what came back, and how long it took.',
  simple: ['Open the tab first, and then reload the page or click the button. It writes down requests only while the tools are open.', 'Choose Fetch/XHR to see only the requests for data. Red rows have failed.', 'Click a row. Headers shows the address and the status. Payload shows what you sent. Response shows what came back.'],
  like: ['The order slip in a restaurant', 'The soup is wrong. Look at the slip: did the waiter write down the wrong dish, or did the kitchen cook the wrong one? The Network tab is this slip.'],
  example: [['async function loadUser(id) {', 'A function that asks the server.'], ['  const res = await fetch(`/api/users/${id}`);', 'A new row appears in the Network tab.'], ['  console.log(res.status);', 'The same number as in the Status column.'], ['  const user = await res.json();', 'The same data as in the Response tab.'], ['  console.log(user.name);', 'Use the data.'], ['}', 'End of the function.'], ['loadUser(7);', 'Asks for the user with the number 7.']],
  out: ['200', 'Asha'],
  words: [['request', 'The question that the page sends.'], ['response', 'The answer of the server.'], ['status', 'A number: 200 is good, 400 and above is bad.'], ['payload', 'The data that you send.'], ['headers', 'Extra facts, such as who you are.']],
  remember: 'First ask: was it sent, and was it right? Then ask: what came back?',
  deep: [['The tab is empty. Why?', 'The tools were closed when the request went out, or a filter is on. Reload with the tab open. If it is still empty, your code never sent the request. Then set a breakpoint in front of fetch.'], ['Why do I see a request with the method OPTIONS?', 'The browser first asks the server whether this page is allowed to send the real request. This is normal and belongs to CORS.'], ['Why do I see each request twice?', 'In development, React runs effects twice because of StrictMode. In the finished app, it is only one.']],
  need: 'The page says “Something went wrong”. Was the address wrong, is the server broken, or did your code read the answer wrongly? The page alone does not tell you.',
  why: 'The Network tab shows facts. You can see who has to correct something: the person who writes the page, or the person who writes the server.',
  daily: { uses: [['An empty list', 'Look at Response: did the server send any data?'], ['A form does not save', 'Look at Payload: did you send the right names?'], ['A slow page', 'Sort by Time and look at the longest row.']] },
  flow: { inputs: {}, nodes: { req: 'Headers', pay: 'Payload', srv: 'Server', res: 'Response' },
    code: () => `async function save(name) {
  const res = await fetch("/api/users", {
    method: "POST",
    body: JSON.stringify({ nme: name }),
  });
  console.log(res.status);
  const data = await res.json();
  console.log(data.error);
}

save("Asha");`,
    steps: () => [
      { l: 2, t: 'You click Save. A new row appears in the Network tab. It has no status yet.', m: ['code', 'req', 'POST'], s: { req: ['POST /api/users', 'pending'] } },
      { l: 4, t: 'Payload shows exactly what your page has sent.', m: ['code', 'pay', 'nme'], s: { pay: '{ nme: "Asha" }' } },
      { l: 2, t: 'The server receives it and checks it.', m: ['pay', 'srv', 'nme'], s: { srv: 'checks the name' } },
      { l: 6, t: 'The status is 400, and the row turns red. 400 to 499 mean: the request was not right.', m: ['srv', 'req', '400'], s: { req: ['POST /api/users', '400'] }, o: '400' },
      { l: 8, t: 'Response shows the answer. A good server says what is wrong.', m: ['srv', 'res', 'error'], s: { res: ['error: "name', 'is missing"'] }, o: 'name is missing', ask: ['The status is 400. Who has to correct something?', 'We do, the request is wrong', 'The people of the server', 'Nobody, just wait'] },
      { l: 4, t: 'Compare both: the server wants name, and we sent nme. One letter is missing.', m: ['res', 'pay', 'name?'], s: { pay: ['{ nme: "Asha" }', 'should be name'] }, ask: ['The server says: name is missing. Where do you look now?', 'In Payload', 'In Timing', 'In Elements'] },
      { l: 4, t: 'Correct the spelling and click Save again. The status is 201, which means: created.', s: { pay: '{ name: "Asha" }', req: ['POST /api/users', '201'], res: 'id: 8' } },
    ] },
  traps: [['Opening the tab too late', 'It shows nothing from before. Open it, and then do the click again.'], ['Believing a status of 200', 'Some servers answer 200 and write the error inside. Always read Response as well.']],
  practice: { task: 'The Network tab shows PUT /api/order with the status 404 and the payload { itm: "Tea" }. The guide of the server says: POST /api/orders, with { item }. Correct the request.',
    starter: `async function order(item) {
  const res = await fetch("/api/order", {
    method: "PUT",
    body: JSON.stringify({ itm: item }),
  });
  return res.status;
}
order("Tea").then(status => console.log(status));`, hint: 'Three things are wrong: the address, the method and one name in the body.',
    solution: `async function order(item) {
  const res = await fetch("/api/orders", {
    method: "POST",
    body: JSON.stringify({ item: item }),
  });
  return res.status;
}
order("Tea").then(status => console.log(status));`, tests: [['The status is 201', '(await order("Tea")) === 201'], ['It also works for other items', '(await order("Cup")) === 201']] },
  steps: ['Compare the address with the guide.', 'Compare the method.', 'Compare the names in the body.', 'Send it again and look for 201.'],
  more: [
    T('When to use the Network tab', ['You see', 'Look at', 'Likely reason'], [4.4, 3.5, 4.43], [['No data on the page', 'Is there a row at all?', 'No row: your code did not send it'], ['“Something went wrong”', 'Status', '4xx: the request. 5xx: the server'], ['A form does not save', 'Payload', 'A wrong or missing name'], ['Data is there, but not shown', 'Response', 'Other names than in your code'], ['You are signed out all the time', 'Headers: Authorization', 'The key is missing or too old'], ['Old data after saving', 'Is there a new GET?', 'The list was not loaded again'], ['The page is slow', 'Time and Size', 'A slow answer or a huge picture'], ['Too many requests', 'Initiator', 'An effect that runs for ever']], 'Do NOT use it when the data is right in Response and only the display is wrong. Then go to the Components tab of React.', []),
    T('The list of requests', ['Column', 'What it shows', 'Good to know'], [2.4, 5.0, 4.93], [['Name', 'The last part of the address.', 'Point at it to see the full address'], ['Status', '200, 404, 500, or (failed).', 'Red means: something is wrong'], ['Type', 'fetch, script, stylesheet, png …', 'Use the filter buttons above'], ['Initiator', 'Which file has sent it.', 'Click it to go to the line'], ['Size', 'How much was loaded.', '“disk cache” means: not from the internet'], ['Time', 'How long it took.', 'Click the heading to sort'], ['Waterfall', 'When it began and ended, as a picture.', 'Shows what waits for what']], 'Right-click a heading to add more columns, for example Method.', []),
    T('Inside one request', ['Tab', 'What it shows', 'Your question'], [2.2, 5.9, 4.23], [['Headers', 'Address, method, status and extra facts.', 'Is the address right?'], ['Payload', 'What you sent: the body, and everything after ? in the address.', 'Did I send the right data?'], ['Preview', 'The answer, tidy and easy to open.', 'Is my data in it?'], ['Response', 'The answer as pure text.', 'Is it JSON, or a web page?'], ['Initiator', 'The functions that led to the request.', 'Who has sent this?'], ['Timing', 'Where the time went.', 'Is the server slow?'], ['Cookies', 'Cookies that were sent and received.', 'Am I signed in?']], 'The tab Payload is there only if something was sent.', []),
    T('Status numbers: it worked', ['Status', 'Meaning', 'What to know'], [2.4, 4.6, 5.33], [['200 OK', 'Here is the answer.', 'Still read the answer'], ['201 Created', 'Something new was stored.', 'The answer after a POST'], ['204 No Content', 'Done, and there is no answer.', 'res.json() fails here, because it is empty'], ['301, 302, 307, 308', 'It is at another address.', 'The browser goes there by itself'], ['304 Not Modified', 'Nothing has changed.', 'The browser uses its stored copy'], ['(pending)', 'The answer has not come yet.', 'Never ends? The server is stuck'], ['(canceled)', 'The page stopped it.', 'Often normal, when you leave a page']], 'Remember by the first digit: 2 it worked, 3 it is somewhere else, 4 your mistake, 5 the mistake of the server.', []),
    T('Status numbers: it failed', ['Status', 'Meaning', 'What to do'], [3.1, 4.3, 4.93], [['400 Bad Request', 'The data you sent is wrong.', 'Compare Payload with the guide'], ['401 Unauthorized', 'The server does not know who you are.', 'Sign in, and send the key'], ['403 Forbidden', 'It knows you, but you may not do this.', 'Check your rights'], ['404 Not Found', 'There is nothing at this address.', 'Check the spelling and the number'], ['409, 422', 'The data cannot be accepted.', 'Show the reason next to the field'], ['429 Too Many Requests', 'You ask too often.', 'Wait. Look for an effect without end'], ['500', 'The program on the server broke.', 'Read the terminal of the server'], ['502, 503, 504', 'The server is off or too slow.', 'Try again later'], ['(failed)', 'No answer at all.', 'Read the message in the console']], 'Common mix-up: 401 means “Who are you?”, and 403 means “I know you, but no.”', []),
    T('Useful switches', ['Switch', 'What it does', 'Use it for'], [3.4, 5.2, 3.73], [['Preserve log', 'Keeps the rows when the page changes.', 'Sign-in, redirects'], ['Disable cache', 'Loads everything new, as on a first visit.', 'You see old files'], ['No throttling → 3G', 'Makes the internet slow.', 'Is there a loading text?'], ['Offline', 'Switches the internet off.', 'What do people see then?'], ['Filter: a word', 'Shows only rows with this word.', 'Many requests'], ['Copy as fetch', 'Right-click a row. Paste it in the console.', 'Send it again'], ['Copy as cURL', 'The same for the terminal.', 'Give it to a colleague'], ['Block request', 'Right-click a row. It will fail now.', 'Test your error message']], 'Try it: set 3G and open your own project. You see what is on the screen while the data is loading.\n\nBe careful with Copy as cURL: it contains your sign-in key. Remove it before you send it to anyone.', []),
    T('Why is it slow?', ['In the tab Timing', 'What it means', 'What helps'], [4.0, 4.4, 3.93], [['Queueing or Stalled is long', 'Too many requests at once.', 'Send fewer, or later'], ['Waiting for server response is long', 'The server needs time.', 'Correct the server, or store answers'], ['Content Download is long', 'The answer is very large.', 'Smaller pictures, fewer rows'], ['Each request waits for the one before', 'await stands in front of each.', 'Promise.all([a(), b()])'], ['The same request comes many times', 'Each component loads it again.', 'TanStack Query']], 'The fourth row is very common: three requests one after the other, although none needs the answer of another one. In the Waterfall, it looks like stairs.', []),
    T('The page or the server?', ['Check', 'If yes'], [6.4, 5.93], [['There is no row in the Network tab', 'The page. Your code did not send anything.'], ['The address or the Payload is wrong', 'The page. Correct your request.'], ['The request is right, and the status is 5xx', 'The server. Send them the request and the time.'], ['The request is right, but the Response is wrong', 'The server. Show what the guide says.'], ['The Response is right, but the page is wrong', 'The page. Look at your state and your props.'], ['It works with curl, but not in the browser', 'Mostly CORS. The server must allow your page.']], 'Test yourself: cover the right column and say “page” or “server” for each row.', []),
  ] },
{ id: 'dbg-requests', title: 'When a request fails', head: 'fetch does not stop at status 500',
  def: 'A request can fail in three ways: no answer arrives, the server says no, or the answer has the wrong form. Your code must check all three.',
  simple: ['No answer: `fetch` throws `Failed to fetch`. You are offline, the server is off, the address is wrong, or CORS does not allow it.', 'The server says no, with 404 or 500: `fetch` does not throw. You must check `res.ok` yourself. Axios throws for you.', 'The answer is not JSON: `res.json()` throws. Often the server has sent a web page.'],
  like: ['A phone call', 'Nobody picks up: no answer. Somebody picks up and says no: status 403. Somebody answers in a language you don’t speak: the answer is not JSON.'],
  example: [['async function load() {', 'Loads the cart.'], ['  try {', 'Everything in here may fail.'], ['    const res = await fetch("/api/cart");', 'Throws only if no answer arrives.'], ['    if (!res.ok) throw new Error(`Status ${res.status}`);', 'Check the status yourself.'], ['    console.log(await res.json());', 'Throws if it is not JSON.'], ['  } catch (error) {', 'All three problems end here.'], ['    console.log(error.message);', 'Here the server answered with 500.'], ['  }', 'End of catch.'], ['}', 'End of the function.'], ['load();', 'Start it.']],
  out: ['Status 500'],
  words: [['res.ok', 'true for a status from 200 to 299.'], ['CORS', 'The rule for asking a server at another address.'], ['origin', 'http or https, the name and the port.'], ['timeout', 'The longest time you want to wait.'], ['retry', 'Try the same request again.']],
  remember: 'Did it arrive? Is it ok? Does it have the right form?',
  deep: [['What exactly is CORS?', 'A safety rule of the browser. A page from one address may read data from another address only if that server allows it. The server allows it with the header Access-Control-Allow-Origin. So the correction belongs on the server, not in React.'], ['It works in Postman, but not in the browser. Why?', 'Postman is not a browser and does not follow this rule.'], ['Can I get around it while I develop?', 'Yes, with a proxy in vite.config.js. The browser then talks only to Vite, and Vite passes the request on to the server.']],
  need: 'If you don’t check the answer, the code goes on with an error message in place of the data. It breaks later, at a place that has nothing to do with it.',
  why: 'The internet always fails for someone. A good app says what happened and offers a way to go on. A bad one shows an empty page.',
  daily: { uses: [['In a train', 'The connection is lost: “You are offline. Try again.”'], ['After lunch', 'The sign-in is too old: 401. Send people to the sign-in page.'], ['On a busy day', 'The server is too slow: stop after 8 seconds.']] },
  flow: { inputs: {}, nodes: { srv: 'Server', net: 'Network tab', ok: 'res.ok', cart: 'cart' },
    code: () => `try {
  const res = await fetch("/api/cart");
  console.log(res.ok);
  const cart = await res.json();
  for (const item of cart.items) {
    console.log(item);
  }
} catch (error) {
  console.log(error.message);
}`,
    steps: () => [
      { l: 2, t: 'The page asks for the cart. On the server, something is broken.', m: ['code', 'srv', 'GET'], s: { srv: 'broken' } },
      { l: 2, t: 'The server answers with the status 500. The row in the Network tab is red.', m: ['srv', 'net', '500'], s: { net: ['/api/cart', '500'] } },
      { l: 3, t: 'fetch is happy: an answer has arrived. It only says that res.ok is false.', m: ['net', 'ok', 'false'], s: { ok: 'false' }, o: 'false', ask: ['The status is 500. What does fetch do?', 'It goes on to the next line', 'It jumps to catch', 'It asks again'] },
      { l: 4, t: 'The code goes on and reads the answer. It is an error text, not a cart.', m: ['srv', 'cart', 'error'], s: { cart: '{ error: "…" }' } },
      { l: 5, t: 'cart has no items, so the loop breaks. Only now do we land in catch.', s: { cart: ['{ error: "…" }', 'no items'] } },
      { l: 9, t: 'The message speaks about items. It hides the real reason, which is the status 500.', o: 'cart.items is not iterable' },
      { l: 3, t: 'Better: stop here if res.ok is false. Then the message says “Status 500”, and everybody knows what happened.', s: { ok: ['false', 'stop here'] } },
    ] },
  traps: [['An empty catch', '`catch {}` hides the mistake, and you search for hours. Always show it or print it.'], ['Showing technical text to people', 'Write “We could not load your cart. Try again.” Put the technical text in the console.']],
  practice: { task: 'Write `getJson(url)` so that it is safe. It returns the data. If the status is bad, it throws an error with the text `Status 404`, with the real number.',
    starter: `async function getJson(url) {
  const res = await fetch(url);
  return res.json();
}
getJson("/api/user").then(user => console.log(user.name));`, hint: 'Check res.ok before you read the answer.',
    solution: `async function getJson(url) {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(\`Status \${res.status}\`);
  }
  return res.json();
}
getJson("/api/user").then(user => console.log(user.name));`, tests: [['/api/user gives the user', '(await getJson("/api/user")).name === "Asha"'], ['A wrong address throws “Status 404”', 'await getJson("/none").then(() => false, e => e.message === "Status 404")']] },
  steps: ['After fetch, write if (!res.ok).', 'Throw a new Error with the status in it.', 'Otherwise, return res.json().', 'Try it with an address that does not exist.'],
  more: [
    T('Messages and their reasons', ['Message', 'Reason', 'What to do'], [5.1, 3.9, 3.33], [['Failed to fetch', 'No answer: offline, server off or CORS.', 'Read the red line above it'], ['Network Error', 'The same, but from Axios.', 'As above'], ['… blocked by CORS policy', 'The server does not allow your page.', 'Set the header on the server'], ['Unexpected token \'<\', "<!doctype "… is not valid JSON', 'You got a web page, not data.', 'Check the address'], ['Unexpected end of JSON input', 'The answer is empty.', 'Is the status 204?'], ['Request failed with status code 404', 'Axios: the server said no.', 'Check address and number'], ['net::ERR_CONNECTION_REFUSED', 'No server is running there.', 'Start it, check the port'], ['net::ERR_NAME_NOT_RESOLVED', 'This name does not exist.', 'Check the spelling'], ['Mixed Content', 'A page with https asks for http.', 'Use https for both']], 'The fourth row is very common with Vite: a wrong address such as /api/usres gets the normal page index.html with the status 200. So the status looks good, but the answer is a web page that begins with <.', [0]),
    T('fetch and Axios side by side', ['Situation', 'fetch', 'Axios'], [3.7, 4.4, 4.23], [['Status 404 or 500', 'Goes on. Check res.ok', 'Throws an error'], ['Read the data', 'await res.json()', 'res.data'], ['Send an object', 'JSON.stringify and a header', 'Just hand it over'], ['Status in catch', 'You must add it yourself', 'error.response?.status'], ['Server’s own text', 'await res.json() first', 'error.response?.data'], ['No answer', 'Failed to fetch', 'Network Error'], ['Wait at most 8 seconds', 'AbortSignal.timeout(8000)', '{ timeout: 8000 }']], 'With fetch, sending an object needs the header Content-Type: application/json. If it is missing, many servers see an empty body.', []),
    T('Solve a CORS error', ['Step', 'What you do', 'Why'], [1.0, 6.8, 4.53], [['1', 'Read the full red message in the console.', 'It names both addresses.'], ['2', 'Check that the server runs and the address is right.', 'A broken server also looks like CORS.'], ['3', 'On the server, allow the exact address of your page.', 'http://localhost:5173, with no / at the end'], ['4', 'With cookies: credentials on both sides, and no *.', 'The star is not allowed with cookies.'], ['5', 'While you develop: use the proxy of Vite.', 'Then both have the same address.'], ['6', 'Don’t use mode: "no-cors".', 'You get an answer that you cannot read.']], 'The proxy in vite.config.js:\n\nserver: { proxy: { "/api": "http://localhost:3000" } }\n\nThen call fetch("/api/users") without the server’s address. The proxy works only with npm run dev. In the finished app, the server must allow your page.', []),
    T('What to show people', ['What happened', 'What people see', 'What your code does'], [3.3, 5.2, 3.83], [['Still loading', '“Loading your cart …”', 'Switch the button off'], ['No internet', '“You are offline. Try again.”', 'Keep what they typed'], ['401', 'The sign-in page', 'Come back here afterwards'], ['403', '“You may not open this page.”', 'Don’t try again'], ['404', '“We could not find this product.”', 'Offer a link to the list'], ['409, 422', 'The reason, next to the field', 'Place the cursor there'], ['500 and above', '“It is our mistake. Try again.”', 'Send a report to the team'], ['Empty list', '“You have no orders yet.”', 'This is not an error']], 'The last row is forgotten most often. An empty list is a good answer, and it needs its own text.', []),
    T('Code for difficult moments', ['You want to', 'You write'], [4.2, 8.13], [['Stop after 8 seconds', 'fetch(url, { signal: AbortSignal.timeout(8000) })'], ['Stop an old request', 'controller.abort()'], ['Try again', 'useQuery({ queryKey, queryFn, retry: 2 })'], ['Not save twice', '<button disabled={isSaving}>Save</button>'], ['Load two things at once', 'const [a, b] = await Promise.all([getA(), getB()])'], ['See whether the internet is there', 'navigator.onLine']], 'Try again only for reading (GET). If you repeat an order, the customer may buy it twice.\n\nTanStack Query repeats a failed useQuery three times by default. That is why an error sometimes appears only after a few seconds.', [1]),
  ] },
{ id: 'dbg-react-tools', title: 'React Developer Tools', head: 'Components tab: follow a wrong price to its parent', outLabel: 'On the screen:',
  def: 'React Developer Tools is a free add-on for the browser. It adds two tabs: Components shows props and state, and Profiler shows which components ran and how long they took.',
  simple: ['Install it once from the add-on store of your browser. Then open a React page, press F12 and look for the tab Components.', 'Click a component. At the side you see its props and its state. You can change them there and watch the page.', 'If a prop is wrong, go to the parent. Go up until the value is right. The mistake is between these two.'],
  like: ['An X-ray picture', 'From outside, you see an arm. The X-ray shows the bones inside. Elements shows the tags, and Components shows what is behind them.'],
  example: [['function Price({ amount, qty }) {', 'In the tab: Price, with the props amount and qty.'], ['  return <b>{amount * qty}</b>;', 'The screen shows NaN.'], ['}', 'End of the component.'], ['export default function App() {', 'The parent of Price.'], ['  const [qty] = useState(2);', 'In the tab: hooks, State: 2.'], ['  return <Price amount="ten" qty={qty} />;', 'The tab shows amount: "ten". This is the mistake.'], ['}', 'End of the component.']],
  out: ['NaN'],
  words: [['Components', 'The tree of your components.'], ['Profiler', 'Measures which components ran, and how long.'], ['props', 'What the parent handed over.'], ['hooks', 'The state and refs of this component.'], ['NaN', '“Not a number”: a calculation went wrong.']],
  remember: 'Go up until the value is right. The mistake is just below.',
  deep: [['I don’t see the tab. Why?', 'The page does not use React, or the add-on is switched off. Close the developer tools and open them again. In a private window, you must allow the add-on first.'], ['All names are only one letter long. Why?', 'This is a finished app. Its names were shortened. Use npm run dev for your own project.'], ['Is a change in the tab saved?', 'No. It is only a try, like in the Elements tab.']],
  need: 'The Elements tab shows only tags. You see a wrong text, but not which component made it, or which props it received.',
  why: 'Most React bugs are wrong props or wrong state. Here you see both without a single console.log.',
  daily: { uses: [['A wrong text', 'Which props did the component receive?'], ['A click does nothing', 'Does the state change when you click?'], ['Typing feels slow', 'The Profiler shows which component needs so long.']] },
  flow: { inputs: {}, nodes: { app: 'App', price: 'Price: props', screen: 'On the screen', you: 'What you do' },
    code: () => `function Price({ amount, qty }) {
  return <b>{amount * qty}</b>;
}

function App() {
  const [qty, setQty] = useState(2);
  const item = { price: 50 };
  return <Price amount={item.cost} qty={qty} />;
}`,
    steps: () => [
      { l: 2, t: 'The screen shows NaN, which means “not a number”. A calculation has gone wrong.', m: ['code', 'screen', 'NaN'], s: { screen: 'NaN', you: 'look at the page' } },
      { l: 1, t: 'Open Components and select Price. qty is right, but amount is undefined.', m: ['screen', 'price', 'NaN'], s: { price: ['amount: undefined', 'qty: 2'], you: 'select Price' } },
      { l: 6, t: 'Price only multiplies. So go up to its parent. The state of App is right.', m: ['price', 'app', 'up'], s: { app: 'State: 2', you: 'select App' }, ask: ['amount is undefined. Where do you look next?', 'In the parent, App', 'In the CSS', 'In node_modules'] },
      { l: 8, t: 'Here App hands over item.cost.', m: ['code', 'price', 'item.cost'], s: { you: 'read line 8' } },
      { l: 7, t: 'But the object has only a price, and no cost. This is the cause.', m: ['code', 'app', 'price'], s: { app: ['State: 2', 'item: price 50'] } },
      { l: 8, t: 'Test your idea in the tab: change amount to 50. The screen shows 100 at once.', m: ['price', 'screen', '100'], s: { price: ['amount: 50', 'qty: 2'], screen: '100', you: 'type 50' }, ask: ['You type 50 for amount, and qty is 2. What appears?', '100', 'NaN', '52'] },
      { l: 8, t: 'It works. Now write item.price in your file.', s: { you: 'correct line 8' } },
    ] },
  traps: [['Changing the child first', 'The child often only shows what it received. Check the props before you change it.'], ['Measuring speed with npm run dev', 'Development is slower than the finished app. Compare before and after, and don’t trust the single number.']],
  practice: { task: 'The card shows “: ₹”. The Components tab says that title and price are both undefined. Find out in the parent why, and correct one line.',
    starter: `function Card({ title, price }) {
  return <p>{title}: ₹{price}</p>;
}

export default function App() {
  const book = { name: "Atlas", cost: 300 };
  return <Card title={book.title} price={book.price} />;
}`, hint: 'Compare the names in the object with the names in the last line.',
    solution: `function Card({ title, price }) {
  return <p>{title}: ₹{price}</p>;
}

export default function App() {
  const book = { name: "Atlas", cost: 300 };
  return <Card title={book.name} price={book.cost} />;
}`, tests: [['The card shows “Atlas: ₹300”', '(await render(<App />)).text.includes("Atlas: ₹300")']] },
  steps: ['Select Card: both props are undefined.', 'Go to the parent, App.', 'Read the names inside book.', 'Use book.name and book.cost.'],
  more: [
    T('The Components tab', ['What you do', 'What it is good for'], [5.6, 6.73], [['Click the arrow, then something on the page', 'Finds the component behind it.'], ['Read props', 'What did the parent hand over?'], ['Read hooks', 'The state, refs and context of this component.'], ['Click a value and change it', 'Try something without changing your code.'], ['Read “rendered by”', 'The list of parents above it.'], ['Click the button < >', 'Opens the code of this component.'], ['Click the bug button', 'Prints everything in the console.'], ['Search box at the top', 'Finds a component by its name.']], 'Give your components good names. An arrow function without a name appears as Anonymous, and nobody can find it.', []),
    T('Is it slow? Use the Profiler', ['Step', 'What you do', 'What you see'], [1.0, 6.3, 5.03], [['1', 'Open Profiler and press the round button.', 'It is recording.'], ['2', 'Do the slow thing once, such as typing a letter.', ''], ['3', 'Press the button again.', 'One bar for each time the screen changed.'], ['4', 'Choose the highest bar.', 'All components that ran.'], ['5', 'Look for wide, yellow boxes.', 'They needed the most time.'], ['6', 'Point at a box.', 'Why it ran, if you switched this on.']], 'In the settings of the Profiler, switch on “Record why each component rendered while profiling”.\n\nThe setting “Highlight updates when components render” draws a frame around everything that runs. Type one letter and see how much of the page lights up.', []),
    T('Follow the value', ['Question', 'If no, look here'], [6.4, 5.93], [['Is the data right in the Network tab?', 'The server or your request'], ['Is the state right?', 'The place where you call setState'], ['Are the props of the child right?', 'The line in which the parent hands them over'], ['Is the calculation in the child right?', 'A breakpoint in the child'], ['Is the JSX right?', 'The condition, or map without return'], ['Is the tag there in Elements?', 'The key, or an early return'], ['Can you see it?', 'The styles']], 'This is the way of data through a React app, from the server to the eye. Go through it from the top, or begin in the middle. The first “no” is your place.', []),
    T('Tools of other libraries', ['Library', 'Tool', 'What it shows'], [3.3, 4.7, 4.33], [['TanStack Query', '@tanstack/react-query-devtools', 'All stored answers, and how old they are'], ['Zustand', 'devtools from zustand/middleware', 'Each change of the store'], ['React Hook Form', '@hookform/devtools', 'Fields, errors, touched or not'], ['ESLint', 'Add-on for VS Code', 'Mistakes while you type'], ['Tailwind', 'IntelliSense for VS Code', 'What each class does'], ['Vite', 'The red screen in the browser', 'File and line of the mistake']], 'You see the changes of Zustand in the add-on Redux DevTools. You don’t need Redux for this.', [1]),
  ] },
{ id: 'dbg-js-errors', title: 'Common JavaScript errors', head: '?. and ??: when the data is not there yet',
  def: 'Some errors come back almost every day. If you know what each message means, you can correct it quickly. The best known one is “Cannot read properties of undefined”.',
  simple: ['`Cannot read properties of undefined (reading \'name\')` means: the part before `.name` is empty.', 'There are three usual reasons: the data has not arrived yet, a name is misspelled, or a function has no return.', 'Two signs help. `user?.name` stops quietly if user is empty. `name ?? "Guest"` gives a second choice.'],
  like: ['A house that is not built yet', 'You ask for the colour of the kitchen. The question is fine, but there is no house. First check whether the house is there.'],
  example: [['let user;', 'No value yet.'], ['console.log(user?.name);', 'No error, only undefined.'], ['console.log(user?.name ?? "Guest");', 'A second choice for an empty value.'], ['user = { name: "Asha", tags: null };', 'Now the data has arrived.'], ['console.log(user.tags?.length ?? 0);', 'tags is null, so we get 0.'], ['console.log(user.nme);', 'A misspelled name gives no error, only undefined.']],
  out: ['undefined', 'Guest', '0', 'undefined'],
  words: [['undefined', 'No value was given.'], ['null', 'Someone has said: nothing here.'], ['?.', 'Go on only if there is something.'], ['??', 'Otherwise, take this.'], ['iterable', 'Something you can go through, such as a list.']],
  remember: 'Undefined? Look at the part before the dot.',
  deep: [['What is the difference between ?? and || ?', '|| also replaces 0 and empty text. With 0 || 5 you get 5, but with 0 ?? 5 you get 0. For numbers, use ??.'], ['Should I write ?. everywhere?', 'No. Use it only where a value may really be missing. Otherwise it hides a mistake, and you see an empty place without a message.'], ['Can the editor warn me earlier?', 'Yes. A linter such as ESLint finds names that do not exist. TypeScript also finds wrong names inside objects.']],
  need: 'The message sounds strange, and it often names a line that looks right. Beginners then change the wrong thing.',
  why: 'In React, data almost always comes later. The first time your component runs, it has no data. So you meet this error on your first day.',
  daily: { uses: [['Data from a server', 'user is empty until the answer arrives.'], ['A missing return', 'The function gives undefined.'], ['Searching in a list', 'find gives undefined if nothing fits.']] },
  flow: { inputs: {}, nodes: { user: 'user', safe: 'safe()', show: 'show()' },
    code: () => `let user;
const show = () => user.name;
const safe = () => user?.name ?? "Loading";

console.log(safe());
try { show(); } catch (e) { console.log(e.name); }

user = { name: "Asha" };
console.log(show());`,
    steps: () => [
      { l: 1, t: 'The page has asked for the user, but the answer has not arrived. user is undefined.', m: ['code', 'user', 'undefined'], s: { user: 'undefined' } },
      { l: 5, t: 'safe sees that user is empty. It does not go on to name, and takes the second choice.', m: ['user', 'safe', 'undefined'], s: { safe: '"Loading"' }, o: 'Loading', ask: ['user is undefined. What does safe() give?', '"Loading"', 'An error', 'undefined'] },
      { l: 6, t: 'show has no protection. It asks undefined for a name, and the program breaks.', m: ['user', 'show', 'undefined'], s: { show: 'error' }, o: 'TypeError', ask: ['And what does show() do?', 'It breaks with a TypeError', 'It gives "Loading"', 'It waits for user'] },
      { l: 8, t: 'Now the answer arrives.', m: ['code', 'user', 'Asha'], s: { user: '{ name: "Asha" }' } },
      { l: 9, t: 'The same function now works. So the code was not wrong. It ran too early.', m: ['user', 'show', 'Asha'], s: { show: '"Asha"' }, o: 'Asha' },
    ] },
  traps: [['One = in a condition', '`if (role = "admin")` does not compare. It sets the role, and everyone is an admin. Use `===`.'], ['Forgetting return', '`list.map(x => { x * 2 })` gives only undefined. Write `x => x * 2`, or use `return`.']],
  practice: { task: 'city breaks for orders without a customer or without an address. Change it so that it gives “Unknown” in these cases.',
    starter: `function city(order) {
  return order.customer.address.city;
}
console.log(city({ customer: { address: { city: "Pune" } } }));`, hint: 'Put ?. at each place where something may be missing, and ?? at the end.',
    solution: `function city(order) {
  return order.customer?.address?.city ?? "Unknown";
}
console.log(city({ customer: { address: { city: "Pune" } } }));`, tests: [['With an address: Pune', 'city({ customer: { address: { city: "Pune" } } }) === "Pune"'], ['Without a customer: Unknown', 'city({}) === "Unknown"'], ['Without an address: Unknown', 'city({ customer: {} }) === "Unknown"']] },
  steps: ['Which parts can be missing? customer and address.', 'Write ?. after both.', 'Write ?? "Unknown" at the end.', 'Test all three cases.'],
  more: [
    T('The value is empty or wrong', ['Message', 'Usual reason', 'What to do'], [5.1, 3.9, 3.33], [['Cannot read properties of undefined (reading \'name\')', 'The data is not there yet.', 'user?.name, or show “Loading”'], ['Cannot read properties of null (reading \'addEventListener\')', 'querySelector has found nothing.', 'Check the id. In React, use onClick'], ['Cannot destructure property \'a\' of \'undefined\'', 'A function got no object.', 'Give a default: ({ a } = {})'], ['items.map is not a function', 'It is an object, not a list.', 'Print it. Often data.items is right'], ['undefined is not iterable', 'You copy something empty: [...x].', '[...(x ?? [])]'], ['a.save is not a function', 'Misspelled, or no function.', 'Print a'], ['"5".toFixed is not a function', 'The number is text.', 'Number(x).toFixed(2)']], 'These are the exact messages of Chrome. Firefox and Safari use slightly different words for the same mistakes.', [0]),
    T('Something is wrong with a name', ['Message', 'Usual reason', 'What to do'], [5.1, 3.9, 3.33], [['prise is not defined', 'Misspelled, or not imported.', 'Check spelling and import'], ['Cannot access \'q\' before initialization', 'You use it above the line with let.', 'Move it further down'], ['Assignment to constant variable.', 'You change a const.', 'Use let, or make a new value'], ['Identifier \'a\' has already been declared', 'The same name twice.', 'Rename one of them'], ['process is not defined', 'process exists only in Node.js.', 'import.meta.env.VITE_…'], ['does not provide an export named \'Card\'', 'Braces, or a different name.', 'See the lesson Import and export']], 'Default export: import Card from "./Card". Named export: import { Card } from "./Card".', [0]),
    T('The code is written wrongly', ['Message', 'Usual reason', 'What to do'], [5.1, 3.9, 3.33], [['Unexpected token \')\'', 'One bracket too many, or missing.', 'Look at the line above too'], ['Unexpected end of input', 'A closing } is missing.', 'Let the editor format the file'], ['Invalid or unexpected token', 'A quote is missing, or a curly quote.', 'Use " and not “'], ['Unexpected identifier \'b\'', 'A comma or an operator is missing.', 'Look just before the name'], ['await is only valid in async functions …', 'async is missing.', 'Write async before the function'], ['"undefined" is not valid JSON', 'JSON.parse got nothing.', 'Check the value first'], ['Expected double-quoted property name in JSON', 'An extra comma in JSON.', 'Remove the last comma']], 'Install Prettier in the editor. It formats the file each time you save. If it does not format, there is a mistake in the brackets.', [0]),
    T('Too big, too long, too often', ['Message', 'Usual reason', 'What to do'], [5.1, 3.9, 3.33], [['Maximum call stack size exceeded', 'A function calls itself for ever.', 'Add a condition that ends it'], ['Invalid time value', 'The date is not a real date.', 'Check the text before new Date'], ['Failed to execute \'setItem\' on \'Storage\'', 'The storage is full.', 'Store less, delete old data'], ['The page does not react any more', 'A loop without an end.', 'Close the tab, check the while'], ['Uncaught (in promise)', 'No catch for a promise.', 'Add try and catch']], 'If the page is frozen, open the task manager of Chrome with Shift+Esc and end this tab.', [0]),
    T('Wrong results without a message', ['You write', 'You get', 'Write this instead'], [4.3, 3.2, 4.83], [['"5" + 1', '"51"', 'Number("5") + 1'], ['0.1 + 0.2', '0.30000000000000004', 'Calculate in paise or cents'], ['[10, 9, 1].sort()', '[1, 10, 9]', '[10, 9, 1].sort((a, b) => a - b)'], ['0 || 5', '5', '0 ?? 5'], ['[1, 2].includes("2")', 'false', '[1, 2].includes(2)'], ['{} === {}', 'false', 'Compare the ids'], ['new Date(2027, 1, 1)', '1 February', 'Months begin at 0'], ['NaN === NaN', 'false', 'Number.isNaN(x)'], ['list.forEach(async …)', 'does not wait', 'for … of with await']], 'Test yourself: guess the middle column first. Then type each line in the console.', [0, 1, 2]),
  ] },
{ id: 'dbg-react-errors', title: 'Common React errors', head: 'Too many re-renders: the function runs too early', outLabel: 'On the screen:',
  def: 'React checks how you use it. If you break one of its rules, it writes a message in the console. Red errors can remove the page, and warnings show that something will go wrong later.',
  simple: ['Read the first sentence. React says what is wrong, and often how to correct it.', 'Below it, React names the component. Look there, and at its parent.', 'Correct warnings too. A missing key works today, and tomorrow the wrong row is deleted.'],
  like: ['The lights in a car', 'A yellow light means: you can drive on, but have it checked. A red light means: stop now.'],
  example: [['function List() {', 'A component with a list.'], ['  const tea = { id: 1, name: "Tea" };', 'An object.'], ['  // <p>{tea}</p>', 'Error: Objects are not valid as a React child.'], ['  // <p class="a">', 'Warning: Invalid DOM property class. Use className.'], ['  // <li>{tea.name}</li> without key', 'Warning: Each child in a list should have a unique key.'], ['  return <li key={tea.id}>{tea.name}</li>;', 'Right: a key, and a text from the object.'], ['}', 'End of the component.']],
  out: ['Tea'],
  words: [['re-render', 'React runs the component again.'], ['child', 'Everything between two tags.'], ['hook', 'A function that begins with use.'], ['warning', 'It still works, but it is not right.'], ['StrictMode', 'A helper that finds mistakes while you develop.']],
  remember: 'Hand React a function. Don’t call it yourself.',
  deep: [['The page is white. What happened?', 'A component broke, and nothing caught the error. Then React removes everything. Read the first red message in the console. An error boundary keeps the rest of the page alive.'], ['Why must hooks stand at the top?', 'React remembers them by their order. If one is missing in one run, all the following ones get the wrong value.'], ['Do people see these warnings?', 'No. They exist only while you develop. But people do see the problems behind them.']],
  need: 'React messages are long, and many beginners read only the word “Error”. But most messages contain the solution.',
  why: 'There are only about fifteen messages that you will meet again and again. Whoever knows them saves a lot of time.',
  daily: { uses: [['onClick with brackets', 'The function runs while drawing, and not on the click.'], ['A list without keys', 'After deleting, the wrong row keeps the text.'], ['A hook after a return', 'It works at first, and breaks when the data arrives.']] },
  flow: { inputs: {}, nodes: { n: 'n', run: 'App has run', page: 'On the screen', react: 'React says' },
    code: () => `function App() {
  const [n, setN] = useState(0);
  return (
    <button onClick={setN(n + 1)}>
      {n}
    </button>
  );
}`,
    steps: () => [
      { l: 2, t: 'React runs App for the first time. n is 0.', m: ['code', 'n', '0'], s: { n: '0', run: 'once' } },
      { l: 4, t: 'setN(n + 1) has brackets, so it runs at once. Nobody has clicked.', m: ['code', 'n', '1'], s: { n: '1' }, ask: ['When does setN(n + 1) run here?', 'At once, while App is running', 'When someone clicks', 'Never'] },
      { l: 1, t: 'The state has changed. So React runs App again.', m: ['n', 'run', '1'], s: { run: 'twice' } },
      { l: 4, t: 'It comes to the same line, and the state changes again. This never ends.', m: [['code', 'n', '2'], ['n', 'run', '2']], s: { n: '2, 3, 4 …', run: 'again and again' } },
      { l: 4, t: 'After a while, React stops it and removes the page.', m: ['run', 'react', 'stop'], s: { react: ['Too many', 're-renders'], page: 'white' } },
      { l: 4, t: 'Write onClick={() => setN(n + 1)} instead. Now React gets a function and keeps it for later.', s: { n: '0', run: 'once', react: 'no error', page: '0' }, ask: ['What must onClick receive?', 'A function', 'The new number', 'Nothing'] },
      { l: 4, t: 'Only a click calls the function. App runs once more, and the screen shows 1.', m: ['n', 'page', '1'], s: { n: '1', run: 'twice', page: '1' } },
    ] },
  traps: [['Using the index as key', 'If you delete the first row, all rows get a new number, and texts jump to the wrong row. Use the id from your data.'], ['Switching off a warning', 'A comment such as eslint-disable hides the message, but the bug stays.']],
  practice: { task: 'This list shows a white page. Correct three mistakes: the click runs too early, the object is shown as a whole, and the key is missing.',
    starter: `import { useState } from "react";

export default function App() {
  const [likes, setLikes] = useState(0);
  const items = [{ id: 1, name: "Tea" }, { id: 2, name: "Cup" }];
  return (
    <div>
      <button onClick={setLikes(likes + 1)}>Likes {likes}</button>
      <ul>
        {items.map(item => <li>{item}</li>)}
      </ul>
    </div>
  );
}`, hint: 'Look at the three places with curly braces: onClick, li and the text inside li.',
    solution: `import { useState } from "react";

export default function App() {
  const [likes, setLikes] = useState(0);
  const items = [{ id: 1, name: "Tea" }, { id: 2, name: "Cup" }];
  return (
    <div>
      <button onClick={() => setLikes(likes + 1)}>Likes {likes}</button>
      <ul>
        {items.map(item => <li key={item.id}>{item.name}</li>)}
      </ul>
    </div>
  );
}`, tests: [['The list shows Tea and Cup', '(async () => { const s = await render(<App />); return s.has("Tea") && s.has("Cup"); })()'], ['One click gives Likes 1', '(async () => { const s = await render(<App />); await s.click(s.all("button")[0]); return s.has("Likes 1"); })()'], ['There is no message in the console', 'logs.length === 0']] },
  steps: ['Put () => in front of setLikes.', 'Show item.name, not item.', 'Give each li a key: item.id.', 'Look at the console. It must be empty.'],
  more: [
    T('Red errors: the page breaks', ['Message', 'Usual reason', 'What to do'], [5.1, 3.9, 3.33], [['Too many re-renders.', 'You call setState while drawing.', 'onClick={() => setN(1)}'], ['Objects are not valid as a React child', '{user} shows a whole object.', '{user.name}'], ['Element type is invalid: … got: undefined', 'The import is wrong.', 'Braces or no braces?'], ['Rendered more hooks than during the previous render.', 'A hook stands in an if.', 'Move all hooks to the top'], ['Rendered fewer hooks than expected.', 'A return stands before a hook.', 'Move the return down'], ['The `style` prop expects a mapping …', 'style is a text.', 'style={{ color: "red" }}'], ['No QueryClient set', 'The provider is missing.', 'Wrap App in the provider']], 'In the console, the second message usually says in which component it happened.', [0]),
    T('Messages that you should correct soon', ['Message', 'Usual reason', 'What to do'], [5.1, 3.9, 3.33], [['Each child in a list should have a unique "key" prop.', 'map without a key.', 'key={item.id}'], ['Encountered two children with the same key', 'Two items have the same id.', 'Check the data'], ['Maximum update depth exceeded.', 'An effect changes its own dependency.', 'Correct the list at the end'], ['changing an uncontrolled input to be controlled', 'The state begins as undefined.', 'useState("")'], ['You provided a `value` prop … without an `onChange`', 'You cannot type in this field.', 'Add onChange'], ['Invalid DOM property `class`', 'HTML words in JSX.', 'className, htmlFor'], ['Cannot update a component while rendering a different one', 'A child calls setState while drawing.', 'Put it in a click or an effect']], '“Maximum update depth exceeded” can also make the page freeze. Look at the effect first.', [0]),
    T('More messages of this kind', ['Message', 'Usual reason', 'What to do'], [5.1, 3.9, 3.33], [['Functions are not valid as a React child', '{getName} without brackets.', '{getName()} or <Name />'], ['Expected `onClick` listener to be a function', 'onClick="save()" as text.', 'onClick={save}'], ['The tag <mybutton> is unrecognized', 'A small first letter.', '<MyButton />'], ['… is an async Client Component', 'async stands before a component.', 'Load data in an effect'], ['useEffect must not return anything besides a function', 'useEffect(async () => …)', 'Write async inside the effect'], ['In HTML, <div> cannot be a descendant of <p>', 'Tags are nested wrongly.', 'Use div outside'], ['Hydration failed', 'Next.js: server and browser differ.', 'No Date.now() while drawing']], 'Hydration errors appear only with a server, for example in Next.js. In a normal Vite project, you will not see “Hydration failed”.', [0]),
    T('The page is white', ['Step', 'What you do', 'If you find it'], [1.0, 6.3, 5.03], [['1', 'Open the console and read the first red message.', 'It names a file. Go there.'], ['2', 'No message? Look at the terminal.', 'Vite cannot read a file.'], ['3', 'Open Elements and look for <div id="root">.', 'Empty: App shows nothing.'], ['4', 'Write <h1>Hello</h1> in App and nothing else.', 'It works: the mistake is in a child.'], ['5', 'Put the children back, one after the other.', 'The last one breaks the page.'], ['6', 'Add an error boundary around it.', 'Next time, only this part is missing.']], 'Steps 4 and 5 are the “search in the middle” from the lesson Debugging.', []),
    T('The rules of hooks', ['Rule', 'Wrong', 'Right'], [3.9, 4.4, 4.03], [['Not inside if', 'if (on) useState(0);', 'const [n, setN] = useState(0);'], ['Not after a return', 'if (!user) return null; useState(0);', 'useState first, then return'], ['Not inside a loop', 'items.map(() => useState(0))', 'Make a component for one item'], ['Not inside a click', 'onClick={() => useState(0)}', 'At the top of the component'], ['Only in components and hooks', 'function helper() { useState(0) }', 'function useHelper() { … }']], 'A new project from Vite can check these rules. Run npm run lint, or install the add-on of the linter for your editor.', [1, 2]),
  ] },
];
