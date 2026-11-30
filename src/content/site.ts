/** Dados de contato. Para trocar o WhatsApp do site inteiro, edite só aqui. */
export const contact = {
  whatsapp: "5585998054760",
  phoneDisplay: "(85) 99805-4760",
  email: "erikacysne.arquitetura@gmail.com",
  instagramHandle: "@erikacysne_arquiteta",
  instagramUrl: "https://www.instagram.com/erikacysne_arquiteta/",
} as const;

export const site = {
  name: "Erika Cysne",
  monogram: "EC",
  tagline: "Arquitetura · Interiores",
  title: "Erika Cysne · Arquitetura & Interiores",
  description:
    "Projetos residenciais, comerciais e corporativos no Nordeste. Escritório da arquiteta Erika Cysne, em Fortaleza, há 16 anos.",
  city: "Fortaleza · Ceará",
  copyright: "© 2026 Erika Cysne · Arquitetura & Interiores",
} as const;

export const nav = [
  { label: "Sobre", href: "/#sobre" },
  { label: "Projetos", href: "/projetos" },
  { label: "Processo", href: "/#processo" },
  { label: "Contato", href: "/#contato" },
] as const;

/** Mensagem que já chega preenchida na conversa. */
const defaultMessage = "Olá, Erika! Vi o seu site e gostaria de conversar sobre um projeto.";

export function whatsappUrl(message: string = defaultMessage): string {
  return `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(message)}`;
}
