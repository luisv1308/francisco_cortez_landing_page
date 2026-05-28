import { site } from "@/content/site";

export function Trust() {
  return (
    <section className="border-t border-white/5 bg-slate-900/50 py-20 theme-light:border-slate-200 theme-light:bg-slate-100/80 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center font-serif text-3xl font-semibold text-slate-50 theme-light:text-slate-900 sm:text-4xl">
          {site.trust.heading}
        </h2>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {site.trust.items.map((item, index) => (
            <article
              key={item.title}
              className="group rounded-2xl border border-white/10 bg-slate-950/60 p-6 transition hover:border-amber-500/30 hover:bg-slate-950 theme-light:border-slate-200 theme-light:bg-white theme-light:shadow-sm theme-light:hover:border-amber-500/40 theme-light:hover:bg-amber-50/30"
            >
              <span className="font-serif text-3xl font-semibold text-amber-500/40 transition group-hover:text-amber-500/60 theme-light:text-amber-600/50 theme-light:group-hover:text-amber-600/80">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 font-medium text-slate-100 theme-light:text-slate-900">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400 theme-light:text-slate-600">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
