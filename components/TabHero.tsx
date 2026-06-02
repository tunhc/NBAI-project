interface TabHeroProps {
  badge: string
  title: string
  subtitle: string
  gradient: string
  stats?: Array<{ num: string; label: string }>
}

export default function TabHero({ badge, title, subtitle, gradient, stats }: TabHeroProps) {
  return (
    <section className="text-white py-14 px-4" style={{ background: gradient }}>
      <div className="max-w-2xl mx-auto text-center">
        <span className="inline-block bg-white/20 border border-white/30 text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-4">
          {badge}
        </span>
        <h1 className="text-3xl md:text-4xl font-bold mb-3 leading-tight">{title}</h1>
        <p className="text-white/80 text-sm md:text-base leading-relaxed max-w-lg mx-auto">{subtitle}</p>
        {stats && (
          <div className="flex gap-6 justify-center flex-wrap mt-8 pt-8 border-t border-white/20">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-2xl font-bold text-[#FFD93D]">{s.num}</div>
                <div className="text-xs text-white/60 mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
