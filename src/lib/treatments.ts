import {
  Activity,
  Bone,
  CirclePlus,
  Heart,
  HeartPulse,
  Sparkles,
} from "lucide-react";

export const treatments = [
  {
    slug: "estetica-dental",
    icon: Sparkles,
    title: "Estética Dental",
    description:
      "Cuidados voltados à harmonia do sorriso e à aparência dos dentes. As opções adequadas são definidas após avaliação profissional.",
  },
  {
    slug: "implantes",
    icon: Bone,
    title: "Implantes",
    description:
      "Reposição de dentes ausentes com planejamento individualizado. A indicação e as etapas do tratamento são avaliadas em consulta.",
  },
  {
    slug: "restauracoes-avancadas",
    icon: CirclePlus,
    title: "Restaurações Avançadas",
    description:
      "Reconstrução de dentes comprometidos com técnicas e materiais escolhidos conforme a necessidade de cada caso.",
  },
  {
    slug: "cirurgias",
    icon: Activity,
    title: "Cirurgias",
    description:
      "Procedimentos cirúrgicos odontológicos planejados de acordo com a avaliação clínica e as necessidades de cada pessoa.",
  },
  {
    slug: "endodontia",
    icon: HeartPulse,
    title: "Endodontia",
    description:
      "Tratamento da parte interna do dente, conhecido como tratamento de canal, quando há comprometimento da polpa dentária.",
  },
  {
    slug: "estetica-facial",
    icon: Heart,
    title: "Estética Facial",
    description:
      "Cuidados estéticos faciais planejados para cada pessoa, sempre após avaliação e indicação profissional.",
  },
];
