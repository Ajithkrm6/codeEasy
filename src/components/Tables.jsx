import { cn } from '../lib/cn.js';
import { Card, Icon } from './ui/index.jsx';

/** Lookup tables of a lesson. The first one is open. On a phone, each row becomes a small block. */
export default function Tables({ tables }) {
  return (
    <div data-tables className="mt-8">
      <h2 className="text-xl font-semibold">Look it up</h2>
      <div className="mt-4 space-y-3">{tables.map((t, n) => (
        <Card as="details" key={t.title} open={n === 0} className="group overflow-hidden">
          <summary className="flex min-h-13 list-none items-center gap-3 px-5 py-3 text-lg/snug font-semibold hover:bg-raised [&::-webkit-details-marker]:hidden">{t.title}<Icon name="down" className="ml-auto size-5 text-mute transition group-open:rotate-180" /></summary>
          <table className="w-full table-fixed border-t border-line text-left text-[15px]/snug max-md:block">
            <colgroup>{t.widths.map((w, i) => <col key={i} style={{ width: `${100 * w / t.widths.reduce((a, b) => a + b)}%` }} />)}</colgroup>
            <thead className="max-md:hidden"><tr className="bg-raised">{t.head.map(h => <th key={h} scope="col" className="px-5 py-2.5 text-sm font-medium text-mute">{h}</th>)}</tr></thead>
            <tbody className="max-md:block">{t.rows.map((r, i) => <tr key={i} className="border-line not-last:border-b max-md:block max-md:px-5 max-md:py-3">{r.map((c, k) => (
              <td key={k} className={cn('align-top break-words max-md:block md:px-5 md:py-3', k === 0 ? 'font-semibold' : 'max-md:mt-1.5', !c && 'max-md:hidden')}>
                {k > 0 && <span className="mr-1.5 text-mute md:hidden">{t.head[k]}:</span>}
                {t.mono.includes(k) && c ? <code className={cn('font-mono text-[13.5px] break-words', k === 0 && 'text-brand')}>{c}</code> : c}
              </td>))}</tr>)}</tbody>
          </table>
          {t.tip && <p className="border-t border-line bg-brand-soft px-5 py-3 text-[15px] whitespace-pre-line">{t.tip}</p>}
        </Card>))}
      </div>
    </div>
  );
}
