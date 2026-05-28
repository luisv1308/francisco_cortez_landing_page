import { ArrowDown, MessageCircle } from "lucide-react";
import { getWhatsAppHref, site } from "@/content/site";

const showPhoto = false;

export function Hero() {
  const whatsappEnabled = site.contact.whatsapp.enabled && site.contact.whatsapp.value;

  return (
    <section
      id="inicio"
      className="relative min-h-screen overflow-hidden pt-16"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-20%,rgba(245,158,11,0.15),transparent)] light:bg-[radial-gradient(ellipse_80%_60%_at_50%_-20%,rgba(245,158,11,0.12),transparent)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04] light:opacity-[0.08]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)`,
          backgroundSize: "64px 64px",
        }}
        aria-hidden
      />

      <div className="relative mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl flex-col items-center gap-12 px-4 py-20 sm:px-6 lg:flex-row lg:items-center lg:gap-16 lg:px-8 lg:py-28">
        <div className="flex-1 text-center lg:text-left">
          <p className="mb-4 inline-flex items-center rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-1.5 text-sm font-medium text-amber-400 light:text-amber-700">
            {site.title}
          </p>
          <h1 className="font-serif text-4xl font-semibold leading-tight tracking-tight text-slate-50 light:text-slate-900 sm:text-5xl lg:text-6xl">
            {site.name}
          </h1>
          <p className="mt-4 text-xl text-amber-400/90 light:text-amber-700 sm:text-2xl">{site.tagline}</p>
          <p className="mt-2 text-sm font-medium uppercase tracking-widest text-slate-500 light:text-slate-600">
            {site.firm}
          </p>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-slate-400 light:text-slate-600 lg:mx-0">
            {site.heroDescription}
          </p>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row lg:justify-start">
            <a
              href="#servicios"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-amber-500 px-8 py-3.5 text-sm font-semibold text-slate-950 transition hover:bg-amber-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 sm:w-auto"
            >
              Ver servicios
              <ArrowDown className="h-4 w-4" aria-hidden />
            </a>
            {whatsappEnabled ? (
              <a
                href={getWhatsAppHref(site.contact.whatsapp.value)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-8 py-3.5 text-sm font-semibold text-slate-100 transition hover:border-amber-500/40 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 light:border-slate-300 light:bg-white light:text-slate-800 light:hover:border-amber-500/50 light:hover:bg-slate-50 sm:w-auto"
              >
                <MessageCircle className="h-4 w-4" aria-hidden />
                WhatsApp
              </a>
            ) : (
              <a
                href="#contacto"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-8 py-3.5 text-sm font-semibold text-slate-100 transition hover:border-amber-500/40 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 light:border-slate-300 light:bg-white light:text-slate-800 light:hover:border-amber-500/50 light:hover:bg-slate-50 sm:w-auto"
              >
                Contactar
              </a>
            )}
          </div>
        </div>

        <div className="relative w-full max-w-md flex-shrink-0 lg:max-w-sm">
          <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-amber-500/20 to-transparent blur-2xl" aria-hidden />
          <div
            className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/10 bg-slate-900 shadow-2xl light:border-slate-200 light:bg-white light:shadow-xl"
            role="img"
            aria-label={`Retrato profesional de ${site.name}`}
          >
            {showPhoto ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src="/francisco.jpg"
                alt={site.name}
                className="h-full w-full object-cover object-top"
              />
            ) : (
              <div className="flex h-full flex-col items-center justify-center bg-gradient-to-t from-slate-950 via-slate-900 to-slate-800 p-8 text-center light:from-slate-100 light:via-slate-50 light:to-white">
                <span className="font-serif text-6xl font-semibold text-amber-400/40 light:text-amber-500/50">FC</span>
                <p className="mt-6 text-sm text-slate-400 light:text-slate-600">Francisco Rene Cortez Vaquerano</p>
                <p className="mt-2 text-xs text-slate-500 light:text-slate-500">
                  Foto opcional en public/francisco.jpg
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
