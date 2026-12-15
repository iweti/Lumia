export const treatments = [
  {
    slug: "estetica-dental",
    title: "Estética Dental",
    description:
      "Cuidados voltados à harmonia do sorriso e à aparência dos dentes. As opções adequadas são definidas após avaliação profissional.",
  },
  {
    slug: "implantes",
    title: "Implantes",
    description:
      "Reposição de dentes ausentes com planejamento individualizado. A indicação e as etapas do tratamento são avaliadas em consulta.",
  },
  {
    slug: "restauracoes-avancadas",
    title: "Restaurações Avançadas",
    description:
      "Reconstrução de dentes comprometidos com técnicas e materiais escolhidos conforme a necessidade de cada caso.",
  },
  {
    slug: "cirurgias",
    title: "Cirurgias",
    description:
      "Procedimentos cirúrgicos odontológicos planejados de acordo com a avaliação clínica e as necessidades de cada pessoa.",
  },
  {
    slug: "endodontia",
    title: "Endodontia",
    description:
      "Tratamento da parte interna do dente, conhecido como tratamento de canal, quando há comprometimento da polpa dentária.",
  },
  {
    slug: "estetica-facial",
    title: "Estética Facial",
    description:
      "Cuidados estéticos faciais planejados para cada pessoa, sempre após avaliação e indicação profissional.",
  },
] as const;

export type TreatmentSlug = (typeof treatments)[number]["slug"];
