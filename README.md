# CodeEasy

An interactive e-learning web app built with React and Vite. Three courses: JavaScript (30 concepts), React (24) and Debugging (15), with 10 assessments and 5 small projects.

## Run it

```
npm install
npm run dev       # local development
npm run build     # one self-contained dist/index.html
npm run preview   # look at the finished build
npm test          # runs every animation, example and React task for real and compares the results
```

## Put it online

The build is one file, `dist/index.html`. It needs no server and no database, so every host for static websites works. The addresses inside the app use `#`, so you don't need redirect rules.

A finished build is already in the folder `dist`. Pick one way:

| Host | What to do |
| --- | --- |
| Netlify, without an account for code | Open app.netlify.com/drop and drag the folder `dist` onto the page |
| Netlify, from GitHub | Import the project. `netlify.toml` already has the settings |
| Vercel, from GitHub | Import the project. `vercel.json` already has the settings |
| GitHub Pages | Push to the branch `main`, then choose Settings, Pages, Source: GitHub Actions. `.github/workflows/pages.yml` does the rest |
| Your own server or cPanel | Upload `dist/index.html` into the public folder, often `public_html` |

After a change, run `npm test` and `npm run build`, and upload `dist` again.

Good to know before you share it:

- Progress is saved only in the browser of each learner. On another computer, they begin again.
- There is no sign-in yet, so everybody who has the link can use the app.
- The fonts come from Google Fonts. Without internet access to them, the app uses the normal font of the computer.

## How a concept works

Each concept has five tracked sections: What it is, Watch it run, Go deeper, Daily life, Practice. A concept is complete when all five are done. Practice is done only when every automatic check passes. An assessment opens when its module is complete, or through “Test out”. The pass mark is 70%.

Time is counted only while the tab is visible and the learner was active in the last 90 seconds.

## Stack

React, Vite, Tailwind CSS 4, tailwind-merge, Zustand, React Hook Form, Zod, TanStack Query, Axios.

## Structure

| Path | Job |
| --- | --- |
| `src/index.css` | All theme colours. Change `--brand` and `--brand-solid` to re-theme the app |
| `src/content/` | All lessons and assessments, as plain data |
| `src/pages/` | Dashboard, Lesson, Exam, Project and Auth |
| `src/layout/Shell.jsx` | Sidebar, mobile menu and page frame |
| `src/components/` | Animation player, code workbench and `ui/` building blocks |
| `src/stores/` | Zustand stores: `progress.js` (saved) and `auth.js` (in memory) |
| `src/api/` | Axios client, query client, auth and progress hooks |
| `src/lib/` | `cn` helper, progress calculations, code runner, account sync |

The newer lessons are in `js-ready.js`, `debug-tools.js`, `debug-errors.js` and `debug-libraries.js`. Their title line, minutes and “In real code” part are in `more.js`, their lookup tables use the helper in `table.js`, their assessments are in `more-exams.js`, and the projects are in `projects.js`.

A practice task runs in one of five ways, set with `runner` in `more.js`: `js`, `react`, `files` (several files in one editor), `json` (package.json) or `text` (checked, not run). `env: 'web'` adds a pretend server and storage. See `src/lib/tasks.js`.

## Auth pages

Built but not linked from any screen. Open them at `#login`, `#register` and `#forgot-password`. They need a server: copy `.env.example` to `.env` and set `VITE_API_URL`.

| Call | Body | Answer |
| --- | --- | --- |
| `POST /auth/login` | `{ email, password }` | `{ user: { id, name, email }, token }` |
| `POST /auth/register` | `{ name, email, password }` | same as login |
| `POST /auth/forgot-password` | `{ email }` | any 2xx |
| `GET /progress`, `PUT /progress` | the progress object | the progress object |

The two progress hooks in `src/api/progress.js` are not used by a screen yet. Signing in does not protect any page yet either.

## Where progress is saved

In the browser. When the app is hosted as a claude.ai artifact it is also saved to the viewer's account. Scores and answers live in the browser, so mark assessments on a server before using them for certificates.

## Add a concept

Copy a lesson object in `src/content/`, and add its definition, line-by-line example and word list to `src/content/explain.js`. Write for someone who has never coded, and explain each new word in `words`. The `flow` part drives the animation:

```js
flow: {
  inputs: { price: ['Price', 100, 1, 500] },       // label, default, min, max (or a list of options)
  code: i => `const price = ${i.price};`,           // code shown, built from the inputs
  nodes: { price: 'price' },                        // boxes on the stage
  steps: i => [{
    l: 1,                                           // highlighted code line
    t: 'The value lands in the box.',               // narration
    m: ['code', 'price', i.price],                  // packet: from, to, value (or a list of these)
    s: { price: i.price },                          // new box contents (null = removed)
    o: '100',                                       // console output
    ask: ['What prints?', 'correct', 'wrong'],      // optional prediction before this step
  }],
}
```

React lessons are in `react-basic.js`, `react-intermediate.js` and `react-advanced.js`, with all text and code in one object. Their `flow` also has `act`: what a person does on the finished screen, so `npm test` can compare the animation with real React.

## How React practice works

`src/runtime/react-runtime.js` is a small target that React draws into. It runs in a Web Worker together with the learner's code, so an endless loop can never freeze the page. The drawing is sent to `src/components/Preview.jsx`, which shows it and passes clicks and typing back. `src/lib/jsx.js` turns JSX into JavaScript and reports typing mistakes with a line number.

## Add a technology

Add another entry to `tracks` in `src/content/index.js`. The menu, dashboard and routes pick it up. With a fourth one, change `grid-cols-3` in `TrackTabs` (`src/layout/Shell.jsx`). A technology that is neither plain JavaScript nor React also needs its own runner in `src/lib/runner.js`.
