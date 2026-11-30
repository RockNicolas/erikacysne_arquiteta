export interface Testimonial {
  quote: string;
  author: string;
  context: string;
}

export const testimonialsSection = {
  label: "Depoimentos de clientes",
  kicker: "Clientes do coração",
  title: "O que dizem",
  highlight: "nossos clientes.",
  closing:
    "“Agradeço a Deus todos os dias o carinho e o retorno positivo que recebo dos meus clientes — trabalho feito com muito amor e dedicação.”",
  closingAuthor: "Erika Cysne",
};

export const testimonials: Testimonial[] = [
  { quote: "Todo mundo achou e eu concordo: temos a loja mais linda do shopping. Trabalho impecável, meus parabéns!", author: "Thales", context: "Fígaro Barbearia · comercial" },
  { quote: "A melhor arquiteta da vida! Nossa escada ficou uma obra de arte. Do zero, como muitos nunca viram.", author: "Imperial Pallace Buffet", context: "Projeto comercial" },
  { quote: "Ficou lindo! Você tem uma percepção projetual muito diferente do que eu vejo.", author: "Cliente", context: "Projeto de interiores" },
  { quote: "Olá, minha arquiteta favorita! Onde encontramos aquelas banquetas maravilhosas que você colocou no projeto da cozinha?", author: "Cliente", context: "Projeto de cozinha" },
  { quote: "Bom dia, Érika! A loja inaugurou ontem e foi um sucesso!", author: "Thales", context: "Fígaro Barbearia · inauguração" },
];
