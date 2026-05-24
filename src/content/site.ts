export type ContactField = {
  value: string;
  enabled: boolean;
  href?: string;
};

export const site = {
  name: "Francisco Rene Cortez Vaquerano",
  shortName: "Francisco Cortez",
  title: "Abogado, Penalista y Notario",
  firm: "Cortez Vaquerano Servicios Legales Y Contables",
  tagline: "Está a tu servicio",
  heroDescription:
    "Asesoría legal y contable integral desde las oficinas de Cortez Vaquerano. Penalista, notario y fundador de un bufete que acompaña tus trámites con claridad y compromiso.",
  about: {
    heading: "Quién soy",
    paragraphs: [
      "Soy Francisco Rene Cortez Vaquerano, abogado penalista y notario, fundador de Cortez Vaquerano Servicios Legales Y Contables.",
      "Desde nuestras oficinas ofrecemos un enfoque integrado: derecho y contabilidad en un mismo lugar, para que tus trámites legales, empresariales y fiscales avancen con orden y confianza.",
      "Estoy a tu servicio para orientarte, elaborar documentos y representarte en los procesos que requieras.",
    ],
  },
  services: {
    legal: {
      title: "Servicios legales",
      items: [
        "Elaboración de escrituras",
        "Juicios civiles, mercantiles, familiares y laborales",
        "Traspasos de vehículos",
        "Trámites legales y administrativos",
        "Constitución de empresas",
      ],
    },
    accounting: {
      title: "Servicios contables",
      items: [
        "Legalización de empresas (contable)",
        "Elaboración de balance (contable)",
        "Elaboración de estados de resultado (contable)",
        "Elaboración de auditorías (contable)",
        "Legalización de libros contables",
      ],
    },
  },
  trust: {
    heading: "Por qué elegirnos",
    items: [
      {
        title: "Legal y contable en un solo lugar",
        description:
          "Evitas coordinar varios proveedores: asesoría jurídica y soporte contable bajo el mismo techo.",
      },
      {
        title: "Atención personalizada",
        description:
          "Cada caso se atiende con dedicación, explicando opciones y pasos antes de avanzar.",
      },
      {
        title: "Trámites claros",
        description:
          "Te orientamos en escrituras, juicios, constitución de empresas y procesos administrativos.",
      },
      {
        title: "Compromiso profesional",
        description:
          "Penalista y notario con experiencia en el ejercicio del derecho y servicios notariales.",
      },
    ],
  },
  nav: [
    { label: "Inicio", href: "#inicio" },
    { label: "Quién soy", href: "#quien-soy" },
    { label: "Servicios", href: "#servicios" },
    { label: "Contacto", href: "#contacto" },
  ],
  contact: {
    heading: "Contacto",
    description:
      "Comunícate con nosotros para agendar una consulta o solicitar información sobre nuestros servicios.",
    placeholderMessage:
      "Los datos de contacto se publicarán próximamente. Mientras tanto, puedes visitarnos en nuestras oficinas de Cortez Vaquerano Servicios Legales Y Contables.",
    whatsapp: { value: "", enabled: false } as ContactField,
    phone: { value: "", enabled: false } as ContactField,
    email: { value: "", enabled: false } as ContactField,
    address: { value: "", enabled: false } as ContactField,
  },
  seo: {
    title: "Francisco Cortez — Abogado Penalista y Notario",
    description:
      "Francisco Rene Cortez Vaquerano. Abogado, penalista y notario. Servicios legales y contables en Cortez Vaquerano Servicios Legales Y Contables.",
  },
} as const;

export function getWhatsAppHref(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  return `https://wa.me/${digits}`;
}
