import { site } from "@/content/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-slate-950 py-10 theme-light:border-slate-200 theme-light:bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <p className="font-serif text-lg text-slate-100 theme-light:text-slate-900">{site.firm}</p>
          <p className="mt-1 text-sm text-slate-500 theme-light:text-slate-600">
            {site.name} · {site.title}
          </p>
          <p className="mt-2 text-xs text-slate-600 theme-light:text-slate-500">
            © {year} Todos los derechos reservados.
          </p>
        </div>
        <a
          href="#inicio"
          className="text-sm text-amber-500/90 transition hover:text-amber-400 theme-light:text-amber-700 theme-light:hover:text-amber-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
        >
          Volver arriba
        </a>
      </div>
    </footer>
  );
}
