/**
 * Textos dos procedimentos. Para trocar a foto, coloque o arquivo em
 * public/imagens/procedimentos/ com o nome indicado em `imagem`.
 * `ilustrativa: true` sobrepõe a marca d'água "Imagem ilustrativa" (fotos que não
 * são do consultório). Ao trocar por uma foto própria, remova o campo.
 */
export type Procedimento = {
  id: string;
  titulo: string;
  resumo: string;
  imagem: string;
  alt: string;
  placeholder: string;
  ilustrativa?: boolean;
};

export const procedimentos: Procedimento[] = [
  {
    id: "harmonizacao-facial",
    titulo: "Harmonização facial",
    resumo:
      "Um conjunto de técnicas planejadas a partir da análise das proporções do rosto. O objetivo é equilíbrio entre as regiões, respeitando os traços que fazem de você quem você é. Técnicas e produtos são definidos na avaliação.",
    imagem: "/imagens/procedimentos/harmonizacao-facial.webp",
    ilustrativa: true,
    alt: "Imagem ilustrativa de um procedimento de harmonização facial",
    placeholder: "Foto: harmonização facial",
  },
  {
    id: "harmonizacao-corporal",
    titulo: "Harmonização corporal",
    resumo:
      "Procedimentos voltados ao contorno e à qualidade da pele do corpo, indicados conforme a região, o objetivo e as características de cada paciente.",
    imagem: "/imagens/procedimentos/harmonizacao-corporal.webp",
    ilustrativa: true,
    alt: "Imagem ilustrativa de um procedimento de harmonização corporal",
    placeholder: "Foto: harmonização corporal",
  },
  {
    id: "perfiloplastia",
    titulo: "Perfiloplastia",
    resumo:
      "Um olhar para o rosto de perfil: nariz, lábios, queixo e mandíbula avaliados em conjunto, em busca de harmonia na vista lateral.",
    imagem: "/imagens/procedimentos/perfiloplastia.webp",
    ilustrativa: true,
    alt: "Imagem ilustrativa da análise do perfil facial para perfiloplastia",
    placeholder: "Foto: perfiloplastia",
  },
  {
    id: "labios",
    titulo: "Lábios",
    resumo:
      "Contorno, hidratação e volume trabalhados em proporção ao restante do rosto. A quantidade e a técnica são escolhidas com você, sem exageros, a partir do que conversamos na avaliação.",
    imagem: "/imagens/procedimentos/labios.webp",
    ilustrativa: true,
    alt: "Imagem ilustrativa de um preenchimento labial",
    placeholder: "Foto: procedimento lábios",
  },
  {
    id: "ultraformer-mpt",
    titulo: "Ultraformer MPT",
    resumo:
      "Tecnologia de ultrassom microfocado voltada à firmeza e ao contorno, com protocolos para face e corpo. A indicação e o número de sessões dependem da avaliação.",
    imagem: "/imagens/procedimentos/ultraformer-mpt.webp",
    ilustrativa: true,
    alt: "Imagem ilustrativa de uma aplicação de ultrassom microfocado",
    placeholder: "Foto: aplicação do Ultraformer MPT",
  },
];
