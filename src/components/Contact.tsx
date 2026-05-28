import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { getWhatsAppHref, site } from "@/content/site";

const contactItems = [
  {
    key: "whatsapp" as const,
    label: "WhatsApp",
    icon: MessageCircle,
    getHref: (value: string) => getWhatsAppHref(value),
  },
  {
    key: "phone" as const,
    label: "Teléfono",
    icon: Phone,
    getHref: (value: string) => `tel:${value.replace(/\s/g, "")}`,
  },
  {
    key: "email" as const,
    label: "Correo",
    icon: Mail,
    getHref: (value: string) => `mailto:${value}`,
  },
  {
    key: "address" as const,
    label: "Dirección",
    icon: MapPin,
    getHref: undefined,
  },
];

const cardBaseClassName =
  "rounded-2xl border border-white/10 bg-slate-900/80 p-6 theme-light:border-slate-200 theme-light:bg-white theme-light:shadow-sm";

const cardLinkClassName = `${cardBaseClassName} transition hover:border-amber-500/30 hover:bg-slate-900 theme-light:hover:border-amber-500/40 theme-light:hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500`;

export function Contact() {
  const { contact } = site;
  const enabledItems = contactItems.filter(
    (item) => contact[item.key].enabled && contact[item.key].value
  );
  const showWhatsAppCta =
    contact.whatsapp.enabled && contact.whatsapp.value;

  return (
    <section id="contacto" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-3xl font-semibold text-slate-50 theme-light:text-slate-900 sm:text-4xl">
            {contact.heading}
          </h2>
          <p className="mt-4 text-lg text-slate-400 theme-light:text-slate-600">{contact.description}</p>
        </div>

        {enabledItems.length > 0 ? (
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {enabledItems.map((item) => {
              const field = contact[item.key];
              const Icon = item.icon;
              const content = (
                <>
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/15 text-amber-400 theme-light:text-amber-700">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <span className="mt-4 block text-xs font-medium uppercase tracking-wider text-slate-500 theme-light:text-slate-500">
                    {item.label}
                  </span>
                  <span className="mt-1 block text-slate-200 theme-light:text-slate-800">{field.value}</span>
                </>
              );

              const href = item.getHref?.(field.value);

              if (href) {
                return (
                  <a
                    key={item.key}
                    href={href}
                    target={item.key === "whatsapp" ? "_blank" : undefined}
                    rel={item.key === "whatsapp" ? "noopener noreferrer" : undefined}
                    className={cardLinkClassName}
                  >
                    {content}
                  </a>
                );
              }

              return (
                <div key={item.key} className={cardBaseClassName}>
                  {content}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="mx-auto mt-14 max-w-xl rounded-2xl border border-dashed border-white/15 bg-slate-900/50 px-6 py-10 text-center theme-light:border-slate-300 theme-light:bg-white">
            <p className="text-slate-400 theme-light:text-slate-600">{contact.placeholderMessage}</p>
          </div>
        )}

        {showWhatsAppCta && (
          <div className="mt-10 flex justify-center">
            <a
              href={getWhatsAppHref(contact.whatsapp.value)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-8 py-3.5 text-sm font-semibold text-white transition hover:bg-emerald-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500"
            >
              <MessageCircle className="h-5 w-5" aria-hidden />
              Escribir por WhatsApp
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
