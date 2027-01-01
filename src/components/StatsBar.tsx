export default function StatsBar({ stats }: { stats: { value: string; label: string }[] }) {
  return (
    <section className="mx-auto grid max-w-7xl grid-cols-2 gap-3 px-4 pt-5 md:grid-cols-3 xl:grid-cols-6">
      {stats.map((s) => (
        <div key={s.label} className="card">
          <p className="text-2xl font-extrabold text-[#172333]">{s.value}</p>
          <p className="mt-1 text-xs font-semibold tracking-wide text-[#1d2227]/70 uppercase">{s.label}</p>
        </div>
      ))}
    </section>
  );
}
