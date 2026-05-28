import { Briefcase, Calculator, Check } from "lucide-react";
import { site } from "@/content/site";

function ServiceGroup({
  title,
  items,
  icon: Icon,
}: {
  title: string;
  items: readonly string[];
  icon: typeof Briefcase;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-6 theme-light:border-slate-200 theme-light:bg-white theme-light:shadow-sm sm:p-8">
      <div className="mb-6 flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/15 text-amber-400 theme-light:text-amber-700">
          <Icon className="h-5 w-5" aria-hidden />
        </span>
        <h3 className="font-serif text-xl font-semibold text-slate-50 theme-light:text-slate-900 sm:text-2xl">
          {title}
        </h3>
      </div>
      <ul className="grid gap-3 sm:grid-cols-1">
        {items.map((item) => (
          <li
            key={item}
            className="flex items-start gap-3 rounded-lg border border-white/5 bg-slate-950/50 px-4 py-3 text-slate-300 transition hover:border-amber-500/20 hover:bg-slate-950 theme-light:border-slate-200 theme-light:bg-slate-50 theme-light:text-slate-700 theme-light:hover:border-amber-500/30 theme-light:hover:bg-amber-50/50"
          >
            <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-amber-500" aria-hidden />
            <span className="text-sm leading-relaxed sm:text-base">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Services() {
  return (
    <section id="servicios" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-3xl font-semibold text-slate-50 theme-light:text-slate-900 sm:text-4xl">
            Servicios
          </h2>
          <p className="mt-4 text-lg text-slate-400 theme-light:text-slate-600">
            Desde las oficinas de {site.firm} ponemos a tu disposición asesoría
            legal y contable.
          </p>
        </div>
        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          <ServiceGroup
            title={site.services.legal.title}
            items={site.services.legal.items}
            icon={Briefcase}
          />
          <ServiceGroup
            title={site.services.accounting.title}
            items={site.services.accounting.items}
            icon={Calculator}
          />
        </div>
      </div>
    </section>
  );
}
