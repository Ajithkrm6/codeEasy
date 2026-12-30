import { useEffect, useRef } from 'react';
import { tracks } from '../content/index.js';
import { cn } from '../lib/cn.js';
import { lessonDone, moduleStats, trackStats } from '../lib/progress.js';
import { useProgress } from '../stores/progress.js';
import { Bar, Icon, Logo, Ring } from '../components/ui/index.jsx';

export const accent = m => ({ '--acc': `var(--${m.level})` });
const LINK = 'flex min-h-10 items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-[15px] leading-tight text-mute transition hover:bg-raised hover:text-ink aria-[current=page]:bg-brand-soft aria-[current=page]:font-medium aria-[current=page]:text-ink';

export const TrackTabs = ({ track, className }) => (
  <nav aria-label="Technology" className={cn('grid grid-cols-3 gap-1 rounded-xl bg-raised p-1', className)}>
    {tracks.map(t => <a key={t.id} href={`#${t.id}`} aria-current={t === track ? 'true' : undefined} className="flex min-h-11 items-center justify-center rounded-lg px-1 text-sm font-medium text-mute transition hover:text-ink aria-[current=true]:bg-surface aria-[current=true]:text-ink aria-[current=true]:shadow-sm">{t.title}</a>)}
  </nav>
);

function Nav({ at, track }) {
  const s = useProgress();
  const t = trackStats(s, track);
  return (
    <div className="flex h-full flex-col gap-1 overflow-y-auto px-3 pt-5 pb-4">
      <a href="#" className="mb-4 flex min-h-11 items-center px-2"><Logo /></a>
      <TrackTabs track={track} className="mb-3" />
      <a href={`#${track.id}`} aria-current={at === '' ? 'page' : undefined} className={cn(LINK, 'mb-2')}><Icon name="grid" />Dashboard</a>
      <nav aria-label="Modules" className="space-y-1">
        {track.modules.map((m, i) => {
          const active = at === `exam-${m.id}` || at === `project-${m.id}` || m.lessons.some(l => l.id === at);
          return (
            <details key={`${m.id}-${active}`} open={active || (at === '' && i === 0)} style={accent(m)} className="group">
              <summary className="flex min-h-10 list-none items-center gap-2.5 rounded-lg px-2.5 text-[15px] font-medium hover:bg-raised [&::-webkit-details-marker]:hidden"><i className="size-2.5 rounded-full bg-acc" />{m.title}<span className="ml-auto text-sm font-normal text-mute tabular-nums">{moduleStats(s, m).pct}%</span><Icon name="down" className="size-4 text-mute transition group-open:rotate-180" /></summary>
              <ul className="mt-0.5 mb-2 ml-3.5 border-l border-line pl-2">
                {m.lessons.map(l => <li key={l.id}><a href={`#${l.id}`} aria-current={l.id === at ? 'page' : undefined} className={LINK}><Ring n={lessonDone(s, l.id)} size={16} className="text-acc" />{l.title}</a></li>)}
                <li><a href={`#exam-${m.id}`} aria-current={at === `exam-${m.id}` ? 'page' : undefined} className={LINK}><Icon name="award" className="size-4" />Assessment</a></li>
                {m.project && <li><a href={`#project-${m.id}`} aria-current={at === `project-${m.id}` ? 'page' : undefined} className={LINK}><Icon name="flag" className="size-4" />Project: {m.project[0]}</a></li>}
              </ul>
            </details>
          );
        })}
      </nav>
      <div className="mt-auto rounded-xl bg-raised p-3.5 text-sm"><p className="mb-2 flex justify-between"><span>{track.title}</span><b className="font-semibold tabular-nums">{t.pct}%</b></p><Bar value={t.pct} label={`${track.title} progress`} className="bg-line" /></div>
    </div>
  );
}

export default function Shell({ at, track, title, children }) {
  const drawer = useRef(null);
  useEffect(() => { drawer.current?.close(); }, [at, track]);
  return (
    <div className="lg:grid lg:grid-cols-[272px_minmax(0,1fr)]">
      <aside className="sticky top-0 hidden h-screen border-r border-line bg-surface lg:block"><Nav at={at} track={track} /></aside>
      <div className="min-w-0">
        <header className="sticky top-0 z-20 flex items-center gap-3 border-b border-line bg-surface px-4 py-2 lg:hidden">
          <button type="button" aria-label="Open menu" onClick={() => drawer.current.showModal()} className="-ml-2 grid size-11 place-items-center rounded-lg hover:bg-raised"><Icon name="menu" /></button>
          <a href="#" className="flex min-h-11 items-center"><Logo /></a>
          <span className="ml-auto truncate text-sm text-mute">{title}</span>
        </header>
        <dialog ref={drawer} aria-label="Menu" onClick={e => { if (e.target === drawer.current) drawer.current.close(); }} className="m-0 h-full max-h-none w-72 max-w-[85vw] border-r border-line bg-surface text-ink backdrop:bg-night/60">
          <button type="button" aria-label="Close menu" onClick={() => drawer.current.close()} className="absolute top-5 right-3 z-10 grid size-11 place-items-center rounded-lg hover:bg-raised"><Icon name="close" /></button>
          <Nav at={at} track={track} />
        </dialog>
        <main className="mx-auto max-w-[1180px] px-4 py-6 sm:px-7 lg:py-9">{children}</main>
      </div>
    </div>
  );
}
