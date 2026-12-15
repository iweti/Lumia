import type { TreatmentSlug } from "@/lib/treatments";

type TreatmentDetail = {
  overview: string[];
  benefits: string[];
  stages: { title: string; description: string }[];
  questions: { question: string; answer: string }[];
  sources: { label: string; href: string }[];
};

export const treatmentDetails: Record<TreatmentSlug, TreatmentDetail> = {
  "estetica-dental": {
    overview: [
      "A estética dental reúne cuidados para quem deseja mudar a cor, o contorno ou as proporções dos dentes. O clareamento atua na cor dos dentes naturais. Já ajustes em resina ou facetas podem ajudar quando a queixa é de formato, pequenas lascas ou espaços entre os dentes.",
      "A avaliação considera a saúde dos dentes e da gengiva, a mordida e o que você deseja mudar. Isso ajuda a escolher uma opção compatível com o seu sorriso e a entender quais intervenções exigem desgaste do esmalte.",
    ],
    benefits: [
      "Clarear dentes naturais quando a causa do escurecimento responde ao tratamento.",
      "Corrigir pequenas lascas e diferenças de contorno em casos selecionados.",
      "Harmonizar proporções e tonalidades respeitando as características do sorriso.",
    ],
    stages: [
      {
        title: "Entender sua queixa",
        description:
          "A conversa começa pelo que você gostaria de mudar e pelo exame do sorriso.",
      },
      {
        title: "Comparar as alternativas",
        description:
          "A escolha leva em conta a indicação, a preservação do esmalte e a manutenção de cada opção.",
      },
      {
        title: "Acompanhar o resultado",
        description:
          "Os retornos permitem avaliar a resposta ao clareamento ou o ajuste das restaurações estéticas.",
      },
    ],
    questions: [
      {
        question: "O clareamento muda a cor de resinas e coroas?",
        answer:
          "O clareamento atua nos dentes naturais. Resinas, coroas e facetas mantêm sua cor, o que precisa ser considerado ao planejar o resultado.",
      },
      {
        question: "O clareamento pode causar sensibilidade?",
        answer:
          "Pode ocorrer sensibilidade temporária. Informe se seus dentes já são sensíveis para que isso seja considerado na escolha da técnica.",
      },
    ],
    sources: [
      {
        label: "ADA sobre clareamento",
        href: "https://www.mouthhealthy.org/all-topics-a-z/teeth-whitening",
      },
      {
        label: "ADA sobre facetas",
        href: "https://www.mouthhealthy.org/all-topics-a-z/veneers",
      },
    ],
  },
  implantes: {
    overview: [
      "O implante dentário é uma estrutura instalada no osso para servir de suporte a uma coroa ou prótese. Pode ser considerado na perda de um ou mais dentes, conforme a saúde da gengiva, a quantidade de osso disponível e as condições gerais de saúde.",
      "O planejamento define a posição do implante e a prótese que será apoiada nele. Em alguns casos, pode ser necessário um enxerto ósseo. A avaliação também ajuda a entender riscos como infecção ou dificuldade de cicatrização.",
    ],
    benefits: [
      "Dar suporte firme à prótese para recuperar a mastigação.",
      "Preencher espaços deixados pelos dentes ausentes e recompor o sorriso.",
      "Oferecer diferentes opções de reabilitação, da coroa individual à prótese sobre implantes.",
    ],
    stages: [
      {
        title: "Avaliação e planejamento",
        description:
          "O exame clínico e as imagens ajudam a avaliar o osso e definir o plano protético.",
      },
      {
        title: "Instalação e cicatrização",
        description:
          "Após a instalação, a região precisa cicatrizar para que o implante se integre ao osso. O prazo varia.",
      },
      {
        title: "Prótese e manutenção",
        description:
          "A prótese é instalada conforme o plano. A higiene ao redor do implante e os retornos fazem parte do cuidado.",
      },
    ],
    questions: [
      {
        question: "A prótese definitiva é instalada no mesmo dia?",
        answer:
          "O momento da instalação depende da estabilidade do implante, da cicatrização e do tipo de prótese. A avaliação define se existe indicação de uma solução provisória durante esse período.",
      },
      {
        question: "Preciso de retornos mesmo depois de colocar a prótese?",
        answer:
          "Sim. Os retornos permitem avaliar a gengiva, a estabilidade da prótese e a limpeza ao redor do implante.",
      },
    ],
    sources: [
      {
        label: "FDA sobre implantes dentários",
        href: "https://www.fda.gov/medical-devices/dental-devices/dental-implants-what-you-should-know",
      },
      {
        label: "Mayo Clinic sobre cirurgia de implante",
        href: "https://www.mayoclinic.org/tests-procedures/dental-implant-surgery/about/pac-20384622",
      },
    ],
  },
  "restauracoes-avancadas": {
    overview: [
      "As restaurações reconstroem partes do dente comprometidas por cárie, fratura ou perda de estrutura. A extensão do dano ajuda a decidir entre uma restauração feita diretamente no dente, uma peça confeccionada sob medida ou uma coroa.",
      "A quantidade de estrutura saudável, a posição do dente e a força que ele recebe na mastigação orientam o formato e o material da restauração.",
    ],
    benefits: [
      "Recuperar a forma do dente e a superfície usada na mastigação.",
      "Preservar a estrutura saudável sempre que o caso permitir.",
      "Proteger áreas enfraquecidas quando houver indicação de cobertura.",
    ],
    stages: [
      {
        title: "Avaliar a estrutura restante",
        description:
          "O exame identifica a extensão da perda e ajuda a determinar quanto do dente pode ser preservado.",
      },
      {
        title: "Escolher o tipo de restauração",
        description:
          "Uma restauração direta pode ser feita na boca. Para uma peça sob medida, pode ser necessário moldar ou escanear o dente.",
      },
      {
        title: "Verificar o encaixe",
        description:
          "Depois da reconstrução, são avaliados os contatos com os dentes vizinhos e o encaixe da mordida.",
      },
    ],
    questions: [
      {
        question: "Quando uma coroa pode ser indicada?",
        answer:
          "Uma coroa pode ser considerada quando há grande perda de estrutura ou quando o dente está enfraquecido e precisa de uma cobertura maior.",
      },
      {
        question: "É possível reparar uma restauração antiga?",
        answer:
          "Depende da extensão do dano e do estado do dente ao redor. Na avaliação, é possível verificar se um reparo localizado é suficiente ou se a troca é indicada.",
      },
    ],
    sources: [
      {
        label: "ADA sobre materiais restauradores",
        href: "https://www.mouthhealthy.org/all-topics-a-z/dental-filling-options",
      },
      {
        label: "ADA sobre coroas",
        href: "https://www.mouthhealthy.org/all-topics-a-z/crowns",
      },
      {
        label: "FDI sobre reparo de restaurações",
        href: "https://www.fdiworlddental.org/repair-restorations",
      },
    ],
  },
  cirurgias: {
    overview: [
      "Uma cirurgia odontológica pode ser indicada, por exemplo, para remover um siso que provoca inflamações recorrentes ou um dente que perdeu a possibilidade de ser restaurado. A decisão considera os sintomas, a posição do dente e as alternativas de tratamento.",
      "Se houver indicação, a consulta ajuda a entender o preparo, a anestesia, os riscos do procedimento e o que esperar nos primeiros dias de recuperação.",
    ],
    benefits: [
      "Tratar a causa do desconforto quando a remoção do dente é indicada.",
      "Reduzir a recorrência de inflamações associadas a um siso problemático.",
      "Planejar a cicatrização e as próximas etapas, quando houver necessidade de reabilitação.",
    ],
    stages: [
      {
        title: "Consulta e exames",
        description:
          "O histórico de saúde, os medicamentos em uso e as imagens da região ajudam a planejar o procedimento.",
      },
      {
        title: "Procedimento",
        description:
          "O tipo de anestesia e a técnica dependem da cirurgia e das condições identificadas na avaliação.",
      },
      {
        title: "Cuidados e retorno",
        description:
          "Você recebe orientações sobre higiene, alimentação e sinais que precisam de acompanhamento.",
      },
    ],
    questions: [
      {
        question: "Todo siso precisa ser retirado?",
        answer:
          "Sisos saudáveis que não estão causando problemas podem ser acompanhados. A indicação de extração depende do exame e, quando necessário, das radiografias.",
      },
      {
        question: "Quanto tempo leva para voltar à rotina?",
        answer:
          "O tempo varia de acordo com o procedimento e com seu trabalho ou atividade. Converse sobre sua rotina na avaliação para planejar a recuperação.",
      },
    ],
    sources: [
      {
        label: "NHS sobre remoção de sisos",
        href: "https://www.nhs.uk/tests-and-treatments/wisdom-tooth-removal/",
      },
    ],
  },
  endodontia: {
    overview: [
      "O tratamento de canal cuida da polpa, tecido que fica dentro do dente e contém nervos e vasos sanguíneos. Cáries profundas, traumas e algumas fraturas podem levar à inflamação ou à infecção desse tecido.",
      "Dor ao mastigar ou sensibilidade que persiste depois do contato com quente ou frio são motivos para avaliação. O exame ajuda a identificar a origem dos sintomas e a verificar se o dente pode ser preservado.",
    ],
    benefits: [
      "Tratar a inflamação ou infecção que se origina no interior do dente.",
      "Contribuir para o alívio da dor quando a polpa é a causa dos sintomas.",
      "Preservar o dente natural e recuperar a mastigação após a restauração.",
    ],
    stages: [
      {
        title: "Avaliar a origem dos sintomas",
        description:
          "O histórico da dor, os testes clínicos e as radiografias ajudam no diagnóstico.",
      },
      {
        title: "Tratar os canais",
        description:
          "Com anestesia local, a polpa comprometida é removida e os canais são limpos e selados.",
      },
      {
        title: "Restaurar o dente",
        description:
          "A restauração definitiva protege o dente tratado. A cobertura necessária depende da estrutura que foi preservada.",
      },
    ],
    questions: [
      {
        question: "Tratamento de canal dói?",
        answer:
          "A anestesia local é usada para controlar a dor durante o procedimento. Pode haver sensibilidade na região nos primeiros dias.",
      },
      {
        question: "Quantas consultas são necessárias?",
        answer:
          "O número depende da anatomia do dente, das condições dos canais e de como evolui o tratamento. A restauração definitiva também pode exigir uma consulta própria.",
      },
    ],
    sources: [
      {
        label: "Associação Americana de Endodontia sobre tratamento de canal",
        href: "https://www.aae.org/patients/root-canal-treatment/what-is-a-root-canal/",
      },
    ],
  },
  "estetica-facial": {
    overview: [
      "O cuidado começa por entender o que você gostaria de mudar e como essa queixa se relaciona com os traços do rosto. A avaliação leva em conta proporções, expressões, histórico de saúde e procedimentos anteriores.",
      "A partir dessa conversa, você pode entender quais ajustes são compatíveis com os seus objetivos e decidir se quer seguir com um procedimento. Os benefícios e riscos variam conforme a técnica considerada.",
    ],
    benefits: [
      "Suavizar a aparência de linhas de expressão quando houver indicação.",
      "Realçar contornos de forma compatível com os traços e as proporções do rosto.",
      "Decidir com clareza sobre recuperação, manutenção e limites de cada opção.",
    ],
    stages: [
      {
        title: "Conversar sobre suas expectativas",
        description:
          "Conte o que gostaria de mudar e informe alergias, medicamentos e procedimentos anteriores.",
      },
      {
        title: "Avaliar opções e riscos",
        description:
          "Antes de decidir, esclareça o efeito esperado, o tempo de recuperação e os riscos da técnica proposta.",
      },
      {
        title: "Planejar o acompanhamento",
        description:
          "Se houver indicação e você decidir prosseguir, combine os cuidados após o procedimento e a necessidade de retorno.",
      },
    ],
    questions: [
      {
        question: "Quanto tempo duram os resultados?",
        answer:
          "O tempo depende da técnica, do produto, quando houver, e da resposta individual. A avaliação é o momento de perguntar sobre duração e manutenção.",
      },
      {
        question: "Devo informar procedimentos faciais anteriores?",
        answer:
          "Sim. Diga quais procedimentos fez, em que áreas e, se souber, os nomes dos produtos usados. Essas informações ajudam a avaliar a segurança de uma nova intervenção.",
      },
    ],
    sources: [
      {
        label: "Anvisa sobre procedimentos estéticos",
        href: "https://www.gov.br/anvisa/pt-br/comunicacao/campanhas/estetica/procedimento-seguro",
      },
    ],
  },
};
