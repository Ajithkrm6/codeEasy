import { Button, Card, Icon } from '../components/ui/index.jsx';
import { accent } from '../layout/Shell.jsx';
import { useProgress } from '../stores/progress.js';

/** A small project at the end of a module. You build it on your own computer and tick off the steps. */
export default function Project({ module: m }) {
  const { done, toggleDone } = useProgress();
  const [title, about, steps] = m.project;
  const key = i => `project-${m.id}:${i}`;
  const count = steps.filter((_, i) => done[key(i)]).length;
  return (
    <article style={accent(m)} className="mx-auto max-w-3xl">
      <p className="mb-2 flex items-center gap-2 text-sm font-medium"><i className="size-2.5 rounded-full bg-acc" />{m.track.title}, {m.title}</p>
      <h1 className="text-4xl/[1.05] font-semibold sm:text-5xl/[1.05]">Project: {title}</h1>
      <p className="mt-3 text-xl/snug text-mute">{about} Build it on your own computer, and tick off each step.</p>
      <Card as="ul" className="mt-7 divide-y divide-line">{steps.map((t, i) => (
        <li key={t}><label htmlFor={key(i)} className="flex min-h-14 cursor-pointer items-start gap-4 px-5 py-4 text-lg/snug"><input id={key(i)} type="checkbox" checked={!!done[key(i)]} onChange={() => toggleDone(key(i))} className="mt-1 size-5 flex-none accent-brand-solid" /><span>{t}</span></label></li>))}
      </Card>
      <p className="mt-4 text-mute">{count === steps.length ? 'All steps are done. Well done!' : `${count} of ${steps.length} steps done`}</p>
      <div className="mt-6 flex flex-wrap gap-2"><Button href={`#exam-${m.id}`}>Assessment<Icon name="right" className="size-4" /></Button><Button variant="outline" href={`#${m.track.id}`}>Dashboard</Button></div>
    </article>
  );
}
