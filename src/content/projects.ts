export const categories = {
  residencial: "Residencial",
  comercial: "Comercial",
  condominio: "Condomínio",
  mostras: "Amostra",
} as const;

export type Category = keyof typeof categories;

/** Ambientes que viram abas em /projetos. Aba sem foto mostra o aviso "em breve". */
export const rooms = {
  residencial: {
    fachadas: "Fachadas",
    estar: "Sala de estar",
    jantar: "Sala de jantar",
    "quarto-casal": "Quarto casal",
    "quarto-infantil": "Quarto infantil",
    "quarto-adolescente-feminino": "Quarto adolescente feminino",
    "quarto-adolescente-masculino": "Quarto adolescente masculino",
    "banheiro-suite-casal": "Banheiro suíte casal",
    cozinha: "Cozinha",
    "cozinha-integrada": "Cozinha integrada",
    "area-de-servico": "Área de serviço",
    closet: "Closet",
    "varanda-gourmet": "Varanda gourmet",
    "deck-piscinas": "Deck e piscinas",
  },
  comercial: { fachada: "Fachada" },
  mostras: { fachada: "Fachada" },
  condominio: {
    fachada: "Fachada",
    lazer: "Lazer",
    convivencia: "Convivência",
    "deck-piscinas": "Deck e piscinas",
  },
} as const;

export type Room = { [C in Category]: keyof (typeof rooms)[C] }[Category];

export interface ProjectImage {
  /** Nome do arquivo em assets/originals, sem extensão. */
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Legenda genérica da foto nas abas; sem ela, vale o nome do primeiro ambiente. */
  caption?: string;
  /** Abas de ambiente em que a imagem aparece. */
  rooms?: Room[];
}

export interface Project {
  slug: string;
  title: string;
  category: Category;
  /** A primeira imagem é a capa. */
  images: [ProjectImage, ...ProjectImage[]];
  /** Apartamento ou residência em destaque: aparece na aba "Apartamentos e residências". */
  highlight?: boolean;
  /** Comentário mostrado na página do projeto, ex.: "Apartamento de 120 m²". */
  description?: string;
}

/*
 * Fotos novas: coloque em assets/originals e rode "npm run images".
 * - Foto avulsa de ambiente: preencha "rooms"; ela entra na aba sem nome de cliente.
 * - Apartamento ou residência completo: highlight: true, título só com iniciais
 *   (ex.: "Cliente E|S") e, se quiser, description.
 */
export const projectsPage = {
  title: "Projetos",
  intro: "16 anos de projetos residenciais, comerciais, condominiais e de amostras. Escolha um tipo de projeto para ver as imagens.",
  filterLabel: "Filtrar projetos",
  roomLabel: "Filtrar por ambiente",
  roomName: "Ambiente",
  emptyRoom: "Fotos em breve.",
  allRooms: "Todos",
  highlights: "Apartamentos e residências",
  tabs: { residencial: "Residenciais", comercial: "Comerciais", condominio: "Condominiais", mostras: "Amostras" },
};

export const projects: Project[] = [
  {
    slug: "living-jantar-integrados",
    title: "Living & jantar integrados",
    category: "residencial",
    images: [
      { src: "jantar3", alt: "Living integrado à sala de jantar com lustre de esferas", width: 1472, height: 704, rooms: ["estar", "jantar"] },
      { src: "jantar2", alt: "Mesa de jantar integrada à cozinha e ao estar", width: 1600, height: 900, rooms: ["jantar", "estar", "cozinha-integrada"] },
    ],
  },
  {
    slug: "residencial-montese",
    title: "Condomínio Residencial Montese",
    category: "condominio",
    images: [
      { src: "montese", alt: "Fachada noturna do Residencial Montese", width: 1080, height: 506, rooms: ["fachada"] },
    ],
  },
  {
    slug: "quarto-infantil",
    title: "Quarto infantil",
    category: "residencial",
    images: [
      { src: "quarto1", alt: "Quarto infantil com cama, estantes iluminadas e bancada", width: 1364, height: 768, rooms: ["quarto-infantil"] },
      { src: "quarto2", alt: "Bancada de estudos e armários do quarto infantil", width: 1364, height: 768, rooms: ["quarto-infantil"] },
      { src: "quarto3", alt: "Quarto infantil visto a partir da cama", width: 1364, height: 768, rooms: ["quarto-infantil"] },
      { src: "quarto4", alt: "Home office e marcenaria sob medida do quarto infantil", width: 1002, height: 768, rooms: ["quarto-infantil"] },
    ],
  },
  {
    slug: "cozinha-americana",
    title: "Cozinha americana",
    category: "residencial",
    images: [
      { src: "cozinha2", alt: "Cozinha com bancada em granito preto", width: 1600, height: 900, rooms: ["cozinha", "cozinha-integrada"] },
      { src: "cozinha1", alt: "Cozinha americana com banquetas e geladeira inox", width: 1600, height: 1142, rooms: ["cozinha", "cozinha-integrada"] },
    ],
  },
  {
    slug: "residencia-de-praia",
    title: "Residência de praia",
    category: "residencial",
    images: [
      { src: "casa", alt: "Residência com varandas e telhado cerâmico", width: 1088, height: 960, rooms: ["fachadas"] },
    ],
  },
  {
    slug: "jantar-bar",
    title: "Jantar & bar",
    category: "residencial",
    images: [
      { src: "jantar1", alt: "Jantar com bar e adega", width: 1600, height: 900, rooms: ["jantar"] },
    ],
  },
  {
    slug: "area-comum-condominio",
    title: "Área comum · condomínio",
    category: "condominio",
    images: [
      { src: "fachada2", alt: "Área comum de condomínio com cobogós", width: 1570, height: 672, rooms: ["convivencia"] },
    ],
  },
  {
    slug: "imperial-pallace-buffet",
    title: "Imperial Pallace Buffet",
    category: "comercial",
    images: [
      { src: "imperial1", alt: "Fachada do Imperial Pallace Buffet vista de frente", width: 1080, height: 569, rooms: ["fachada"] },
      { src: "imperial2", alt: "Entrada do Imperial Pallace Buffet com jardim vertical", width: 1079, height: 604, rooms: ["fachada"] },
      { src: "imperial3", alt: "Escadaria do salão do Imperial Pallace Buffet com lustre e flores", width: 1080, height: 1079 },
      { src: "imperial4", alt: "Debutante diante da escadaria e dos lustres do Imperial Pallace Buffet", width: 1080, height: 1300 },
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
    title: "Quarto adolescente feminino",
    category: "residencial",
    images: [
      { src: "adolescente1", alt: "Quarto com duas camas, cabeceira estofada e painel de TV", width: 1076, height: 602, rooms: ["quarto-adolescente-feminino"] },
      { src: "adolescente2", alt: "Painel de TV com gavetas e nicho no quarto", width: 1076, height: 602, rooms: ["quarto-adolescente-feminino"] },
      { src: "estudio", alt: "Home office com piano e estantes", width: 866, height: 563, rooms: ["quarto-adolescente-feminino"] },
      { src: "adolescente3", alt: "Quarto em verde-claro com cama, armário, prateleiras e bancada de estudos", width: 1080, height: 604, rooms: ["quarto-adolescente-feminino"] },
      { src: "adolescente4", alt: "Quarto com cama, cabeceira estofada, armário em madeira clara e quadros", width: 1080, height: 604, rooms: ["quarto-adolescente-feminino"] },
    ],
  },
  {
    slug: "residencia-contemporanea",
    title: "Residência contemporânea",
    category: "residencial",
    images: [
      { src: "fachada3", alt: "Fachada residencial contemporânea", width: 829, height: 490, rooms: ["fachadas"] },
    ],
  },
  {
    slug: "living-jantar-claro",
    title: "Living & jantar claro",
    category: "residencial",
    images: [
      { src: "estar", alt: "Jantar claro com mesa redonda e painel de TV", width: 627, height: 353, rooms: ["jantar", "cozinha-integrada"] },
      { src: "sala", alt: "Sala de estar clara com estante iluminada", width: 614, height: 345, rooms: ["estar"] },
    ],
  },
  {
    slug: "lazer-condominial",
    title: "Lazer condominial",
    category: "condominio",
    images: [
      { src: "lazer", alt: "Área de lazer de condomínio com playground", width: 580, height: 326, rooms: ["lazer", "deck-piscinas"] },
    ],
  },
  {
    slug: "suite-master",
    title: "Suíte master",
    category: "residencial",
    images: [
      { src: "suite", alt: "Suíte de casal em tons claros", width: 815, height: 458, rooms: ["quarto-casal"] },
    ],
  },
  {
    slug: "banho-social",
    title: "Banheiro suíte casal",
    category: "residencial",
    images: [
      { src: "banheiro-suite1", alt: "Banheiro da suíte com bancada dupla, metais dourados e box de vidro", width: 1076, height: 602, rooms: ["banheiro-suite-casal"] },
      { src: "banho", alt: "Banheiro com bancada dupla", width: 823, height: 463, rooms: ["banheiro-suite-casal"] },
    ],
  },
  {
    slug: "condominio-residencial",
    title: "Condomínio Cacilda Queirós",
    category: "condominio",
    images: [
      { src: "condominio", alt: "Entrada do Condomínio Cacilda Queirós", width: 580, height: 326, rooms: ["fachada"] },
    ],
  },
  {
    slug: "quarto-jovem",
    title: "Quarto adolescente masculino",
    category: "residencial",
    images: [
      { src: "masculino2", alt: "Quarto com cama, mesa gamer, quadros de bandas e painel de madeira", width: 1076, height: 679, rooms: ["quarto-adolescente-masculino"] },
      { src: "masculino1", alt: "Painel de TV e cadeira gamer no quarto", width: 1076, height: 605, rooms: ["quarto-adolescente-masculino"] },
    ],
  },
  {
    slug: "cozinha-planejada",
    title: "Cozinha planejada",
    category: "residencial",
    images: [
      { src: "cozinha3", alt: "Cozinha planejada em tons de cinza", width: 1090, height: 613, rooms: ["cozinha"] },
    ],
  },
  {
    slug: "area-de-lazer-piscina",
    title: "Área de lazer · piscina",
    category: "residencial",
    images: [
      { src: "piscina-lazer2", alt: "Piscina com deck de pedra e mesas junto à mata", width: 1076, height: 605, rooms: ["deck-piscinas"] },
      { src: "piscina-lazer1", alt: "Vista do alto da piscina, escadaria e jardins", width: 1076, height: 603, rooms: ["deck-piscinas"] },
    ],
  },
  {
    slug: "casacor-ceara",
    title: "CASACOR Ceará",
    category: "mostras",
    images: [
      { src: "casacor5", alt: "Ambientes integrados com estar, suíte e bancada de jantar", width: 1080, height: 1077 },
      { src: "casacor6", alt: "Sala de estar com painel de TV preto e mesa de centro oval", width: 1080, height: 1074 },
      { src: "casacor4", alt: "Suíte integrada ao closet e à cozinha", width: 1080, height: 1077 },
      { src: "casacor1", alt: "Cozinha com mesa de jantar posta e armários escuros", width: 1080, height: 1077 },
      { src: "casacor2", alt: "Detalhe da suíte com cabeceira estofada e luminária pendente", width: 1080, height: 1077 },
      { src: "casacor3", alt: "Banheiro acessível com bancada iluminada", width: 1080, height: 1077 },
      { src: "loja", alt: "Loja com expositores e bancada de atendimento", width: 440, height: 406 },
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
