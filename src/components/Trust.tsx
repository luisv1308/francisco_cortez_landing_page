import { site } from "@/content/site";

export function Trust() {
  return (
    <section className="border-t border-white/5 bg-slate-900/50 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center font-serif text-3xl font-semibold text-slate-50 sm:text-4xl">
          {site.trust.heading}
        </h2>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {site.trust.items.map((item, index) => (
            <article
              key={item.title}
              className="group rounded-2xl border border-white/10 bg-slate-950/60 p-6 transition hover:border-amber-500/30 hover:bg-slate-950"
            >
              <span className="font-serif text-3xl font-semibold text-amber-500/40 transition group-hover:text-amber-500/60">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 font-medium text-slate-100">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
