/** Decorative loop: values travelling through three stops. */
export default function MiniFlow({ stops }) {
  return (
    <div aria-hidden="true" className="relative mx-auto w-full max-w-72">
      {stops.map(([label, value], i) => (
        <div key={label}>
          {i > 0 && <div className="relative mx-auto h-9 w-px bg-white/25"><i className="absolute left-1/2 size-2.5 -translate-x-1/2 animate-travel rounded-full bg-[#7dd3fc] shadow-[0_0_14px_3px_#38bdf8]" style={{ animationDelay: `${i * .9}s` }} /></div>}
          <div className="flex items-center justify-between gap-3 rounded-xl bg-white/10 px-4 py-3 ring-1 ring-white/15"><span className="truncate text-sm text-white/75">{label}</span><code className="truncate font-mono text-sm font-medium text-white">{value}</code></div>
        </div>
      ))}
    </div>
  );
}
