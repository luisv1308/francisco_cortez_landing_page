import { site } from "@/content/site";

export function About() {
  return (
    <section
      id="quien-soy"
      className="border-t border-white/5 bg-slate-900/50 py-20 theme-light:border-slate-200 theme-light:bg-slate-100/80 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-amber-500 theme-light:text-amber-700">
            {site.firm}
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-slate-50 theme-light:text-slate-900 sm:text-4xl">
            {site.about.heading}
          </h2>
          <div className="mt-4 h-1 w-16 rounded-full bg-amber-500 mx-auto" aria-hidden />
        </div>
        <div className="mx-auto mt-12 max-w-3xl space-y-6 text-center text-lg leading-relaxed text-slate-400 theme-light:text-slate-600">
          {site.about.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 40)}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
