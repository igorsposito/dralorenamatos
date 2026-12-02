import { INSTAGRAM_URL } from "@/config/site";

/** `link`: trecho da resposta que vira link (o texto completo segue em `resposta`). */
export type Pergunta = { pergunta: string; resposta: string; link?: { trecho: string; href: string } };

export const faq: Pergunta[] = [
  {
    pergunta: "Como é a avaliação?",
    resposta:
      "É uma conversa individual, com tempo para você contar o que incomoda e o que espera. A Dra. Lorena analisa face ou corpo, explica as opções possíveis, inclusive quando não há indicação, e só então propõe um plano.",
  },
  {
    pergunta: "Os procedimentos doem?",
    resposta:
      "A sensação varia de pessoa para pessoa e de procedimento para procedimento. Quando indicado, são usados recursos para deixar o atendimento mais confortável, como anestésico tópico. Tudo é explicado antes, para você saber o que esperar.",
  },
  {
    pergunta: "Quanto tempo dura cada procedimento?",
    resposta:
      "Depende da técnica e das regiões tratadas. A duração estimada é informada na avaliação, junto com o plano, para você se programar com tranquilidade.",
  },
  {
    pergunta: "Quais são os cuidados depois do procedimento?",
    resposta:
      "Você recebe orientações por escrito, específicas para o que foi feito, como cuidados com a pele, atividade física e exposição ao sol. Em caso de dúvida, o contato continua aberto pelo WhatsApp.",
  },
  {
    pergunta: "Quando dá para perceber o resultado?",
    resposta:
      "De forma geral, alguns procedimentos mostram mudanças nos primeiros dias e outros evoluem ao longo de semanas, conforme a resposta do organismo. Cada caso é único, e o tempo esperado para o seu é conversado na avaliação.",
  },
  {
    pergunta: "Preciso fazer avaliação antes de qualquer procedimento?",
    resposta:
      "Sim. Nenhum procedimento é realizado sem avaliação prévia. É nela que se define o que é indicado para você, com segurança.",
  },
  {
    pergunta: "Como faço para agendar?",
    resposta:
      "Pelo WhatsApp. Basta tocar em “Agendar avaliação” em qualquer parte do site e enviar a mensagem. A equipe responde com os horários disponíveis.",
  },
  {
    pergunta: "A Dra. Lorena atende em outras cidades?",
    resposta:
      "Eventualmente, sim. Quando houver atendimentos em outras cidades, eles serão divulgados no Instagram.",
    link: { trecho: "Instagram", href: INSTAGRAM_URL },
  },
];
