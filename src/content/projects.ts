export const categories = {
  interiores: "Interiores",
  residencial: "Residencial",
  condominial: "Condominial",
  comercial: "Comercial",
} as const;

export type Category = keyof typeof categories;

export interface ProjectImage {
  /** Nome do arquivo em assets/originals, sem extensão. */
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Project {
  slug: string;
  title: string;
  category: Category;
  /** A primeira imagem é a capa. */
  images: [ProjectImage, ...ProjectImage[]];
}

export const projectsPage = {
  title: "Projetos",
  intro: "16 anos de projetos residenciais, comerciais e condominiais. Toque em um projeto para ver as imagens.",
  all: "Todos",
  filterLabel: "Filtrar projetos",
};

export const projects: Project[] = [
  {
    slug: "living-jantar-integrados",
    title: "Living & jantar integrados",
    category: "interiores",
    images: [
      { src: "jantar3", alt: "Living integrado à sala de jantar com lustre de esferas", width: 1472, height: 704 },
      { src: "jantar2", alt: "Mesa de jantar integrada à cozinha e ao estar", width: 1600, height: 900 },
    ],
  },
  {
    slug: "residencial-montese",
    title: "Residencial Montese",
    category: "condominial",
    images: [
      { src: "montese", alt: "Fachada noturna do Residencial Montese", width: 1080, height: 506 },
    ],
  },
  {
    slug: "quarto-infantil",
    title: "Quarto infantil",
    category: "interiores",
    images: [
      { src: "quarto1", alt: "Quarto infantil com cama, estantes iluminadas e bancada", width: 1364, height: 768 },
      { src: "quarto2", alt: "Bancada de estudos e armários do quarto infantil", width: 1364, height: 768 },
      { src: "quarto3", alt: "Quarto infantil visto a partir da cama", width: 1364, height: 768 },
      { src: "quarto4", alt: "Home office e marcenaria sob medida do quarto infantil", width: 1002, height: 768 },
    ],
  },
  {
    slug: "cozinha-americana",
    title: "Cozinha americana",
    category: "interiores",
    images: [
      { src: "cozinha2", alt: "Cozinha com bancada em granito preto", width: 1600, height: 900 },
      { src: "cozinha1", alt: "Cozinha americana com banquetas e geladeira inox", width: 1600, height: 1142 },
    ],
  },
  {
    slug: "residencia-de-praia",
    title: "Residência de praia",
    category: "residencial",
    images: [
      { src: "casa", alt: "Residência com varandas e telhado cerâmico", width: 1088, height: 960 },
    ],
  },
  {
    slug: "jantar-bar",
    title: "Jantar & bar",
    category: "interiores",
    images: [
      { src: "jantar1", alt: "Jantar com bar e adega", width: 1600, height: 900 },
    ],
  },
  {
    slug: "area-comum-condominio",
    title: "Área comum · condomínio",
    category: "condominial",
    images: [
      { src: "fachada2", alt: "Área comum de condomínio com cobogós", width: 1570, height: 672 },
    ],
  },
  {
    slug: "barbearia-figaro",
    title: "Barbearia Fígaro",
    category: "comercial",
    images: [
      { src: "barbearia", alt: "Interior da Barbearia Fígaro", width: 527, height: 342 },
    ],
  },
  {
    slug: "estudio-home-office",
    title: "Estúdio & home office",
    category: "interiores",
    images: [
      { src: "estudio", alt: "Home office com piano e estantes", width: 866, height: 563 },
    ],
  },
  {
    slug: "residencia-contemporanea",
    title: "Residência contemporânea",
    category: "residencial",
    images: [
      { src: "fachada3", alt: "Fachada residencial contemporânea", width: 829, height: 490 },
    ],
  },
  {
    slug: "living-jantar-claro",
    title: "Living & jantar claro",
    category: "interiores",
    images: [
      { src: "estar", alt: "Jantar claro com mesa redonda e painel de TV", width: 627, height: 353 },
      { src: "sala", alt: "Sala de estar clara com estante iluminada", width: 614, height: 345 },
    ],
  },
  {
    slug: "lazer-condominial",
    title: "Lazer condominial",
    category: "condominial",
    images: [
      { src: "lazer", alt: "Área de lazer de condomínio com playground", width: 580, height: 326 },
    ],
  },
  {
    slug: "suite-master",
    title: "Suíte master",
    category: "interiores",
    images: [
      { src: "suite", alt: "Suíte de casal em tons claros", width: 815, height: 458 },
    ],
  },
  {
    slug: "espaco-comercial",
    title: "Espaço comercial",
    category: "comercial",
    images: [
      { src: "loja", alt: "Loja com expositores e bancada de atendimento", width: 440, height: 406 },
    ],
  },
  {
    slug: "banho-social",
    title: "Banho social",
    category: "interiores",
    images: [
      { src: "banho", alt: "Banheiro com bancada dupla", width: 823, height: 463 },
    ],
  },
  {
    slug: "condominio-residencial",
    title: "Condomínio residencial",
    category: "condominial",
    images: [
      { src: "condominio", alt: "Entrada de condomínio residencial", width: 580, height: 326 },
    ],
  },
  {
    slug: "quarto-jovem",
    title: "Quarto jovem",
    category: "interiores",
    images: [
      { src: "quartojovem", alt: "Quarto jovem com mesa gamer e painel de madeira", width: 540, height: 342 },
    ],
  },
  {
    slug: "cozinha-planejada",
    title: "Cozinha planejada",
    category: "interiores",
    images: [
      { src: "cozinha3", alt: "Cozinha planejada em tons de cinza", width: 1090, height: 613 },
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
