/**
 * Depoimentos. Substitua pelos relatos reais, sempre com autorização da paciente.
 * Ideal: até ~5 linhas no card, sem trechos que prometam resultados.
 */
export type Depoimento = { texto: string; nome: string; detalhe: string };

export const depoimentos: Depoimento[] = [
  {
    texto:
      "[PLACEHOLDER: depoimento real da paciente, com autorização. Ideal entre 2 e 4 linhas, contando como foi o atendimento.]",
    nome: "[PLACEHOLDER: nome]",
    detalhe: "[PLACEHOLDER: procedimento]",
  },
  {
    texto:
      "[PLACEHOLDER: depoimento real da paciente, com autorização. Pode falar sobre a avaliação, o acolhimento e o acompanhamento.]",
    nome: "[PLACEHOLDER: nome]",
    detalhe: "[PLACEHOLDER: procedimento]",
  },
  {
    texto:
      "[PLACEHOLDER: depoimento real da paciente, com autorização. Evite trechos que prometam resultados.]",
    nome: "[PLACEHOLDER: nome]",
    detalhe: "[PLACEHOLDER: procedimento]",
  },
];
