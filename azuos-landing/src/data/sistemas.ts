export type Sistema = {
  nome: string;
  descricao: string;
  tags: string[];
  imagem: string;
  link: string;
};

export const sistemas: Sistema[] = [
  {
    nome: "Azuos PDV",
    descricao: "Caixa para depósitos de material de construção — vende até sem internet",
    tags: ["Desktop", "Mobile App"],
    imagem: "/sistemas/azuos-pdv.png",
    link: "https://pdv.azuosdev.com.br/",
  },
  {
    nome: "Ucatálogo",
    descricao: "Catálogo digital para empresas divulgarem seus produtos",
    tags: ["Web App"],
    imagem: "/sistemas/ucatalogo.png",
    link: "https://ucatalogo.vercel.app/",
  },
  {
    nome: "Trimbook",
    descricao: "App de gestão para barbearias — agendamentos e clientes",
    tags: ["Mobile App"],
    imagem: "/sistemas/trimbook.png",
    link: "https://trimbook-barbershop.vercel.app/landing",
  },
  {
    nome: "MeuGasto",
    descricao: "Controle de gastos, orçamentos e metas financeiras",
    tags: ["Web App", "Finanças"],
    imagem: "/sistemas/meugasto.png",
    link: "https://meugasto.vercel.app/landing",
  },
];
