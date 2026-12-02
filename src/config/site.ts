/**
 * Dados centrais do site. Edite aqui para atualizar contato e endereço
 * em todas as seções de uma só vez.
 */

export const WHATSAPP_NUMBER = "5577998326641";

export const MENSAGEM_PADRAO =
  "Olá, Dra. Lorena! Vim pelo site e gostaria de agendar uma avaliação.";

export const INSTAGRAM_URL = "https://www.instagram.com/dra.lorenamatos_/";
export const INSTAGRAM_HANDLE = "@dra.lorenamatos_";

/**
 * URL pública do site (metadata, sitemap, robots e dados estruturados).
 * Com domínio próprio: cadastre NEXT_PUBLIC_SITE_URL na Vercel (ex.: https://dralorenamatos.com.br).
 * Sem ela, usa a URL de produção da Vercel; fora da Vercel, o localhost.
 */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const NOME = "Dra. Lorena Matos";
export const NOME_CURTO = "Lorena Matos";
export const ESPECIALIDADE = "Estética Avançada";

export const ENDERECO = {
  rua: "R. Dr. Alcebíades Dias Laranjeiras, 0180",
  complemento: "Sala 01, Centro",
  cidade: "Palmas de Monte Alto",
  uf: "BA",
} as const;

export const ENDERECO_COMPLETO = `${ENDERECO.rua}, ${ENDERECO.complemento}, ${ENDERECO.cidade} (${ENDERECO.uf})`;

const consultaMapa = encodeURIComponent(
  `${ENDERECO.rua}, ${ENDERECO.complemento}, ${ENDERECO.cidade} - ${ENDERECO.uf}`,
);

/** Link "Como chegar" (abre o Google Maps com rota até o consultório). */
export const MAPA_LINK = `https://www.google.com/maps/dir/?api=1&destination=${consultaMapa}`;

/** Mapa incorporado (iframe). Confirme a posição do pino com a cliente. */
export const MAPA_EMBED = `https://www.google.com/maps?q=${consultaMapa}&output=embed`;

export function whatsappLink(msg: string = MENSAGEM_PADRAO) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
}

export const NAV_LINKS = [
  { href: "#sobre", label: "Sobre" },
  { href: "#procedimentos", label: "Procedimentos" },
  { href: "#ultraformer", label: "Ultraformer MPT" },
  { href: "#como-funciona", label: "Como funciona" },
  { href: "#localizacao", label: "Localização" },
  { href: "#faq", label: "Dúvidas" },
] as const;

/** Ano exibido no rodapé (fixo para manter a página 100% estática). */
export const ANO_COPYRIGHT = 2026;

/* ------------------------------------------------------------------------- */
/* Fonte dos títulos                                                         */
/* ------------------------------------------------------------------------- */

export type TitleFont = "belleza" | "quesha";

/**
 * Fonte de TODOS os títulos (h1, h2, h3) e do logo em texto. O corpo segue em Jost
 * e as palavras em destaque seguem em Corinthia (ver <Accent>).
 * Troque o valor e rode de novo (npm run dev atualiza na hora).
 * "belleza": Belleza (Google Fonts, OFL), padrão do site publicado.
 * "quesha": só para uso local; o arquivo não vai para o Git (ver README).
 */
export const TITLE_FONT: TitleFont = "belleza";

type FontePreset = {
  /** Classe no <html> que aponta --font-display para a fonte (ver globals.css). */
  html: string;
  /** h1 da hero: tamanho, entrelinha e espaçamento. */
  h1: string;
  /** h2 das seções (SectionTitle). */
  h2: string;
  /** h2 do CTA final, centralizado e um pouco maior. */
  cta: string;
  /** Entrelinha dos h3 (cards, etapas, FAQ); o tamanho fica em cada componente. */
  h3: string;
  /** Logo em texto "Lorena Matos" no header. */
  logo: string;
  /**
   * Tamanho da palavra em destaque (Corinthia) em relação ao título. Calculado para as
   * minúsculas da Corinthia (0,26 do corpo) ficarem da altura das minúsculas da fonte
   * do título; só hastes e letras altas da manuscrita passam do resto.
   */
  acento: string;
  /** Mesmo ajuste, só para o h1 da hero. */
  acentoH1: string;
};

/**
 * Ajuste por fonte: cada uma tem largura, altura de x e peso visual diferentes.
 * A Quesha desenha as letras pequenas dentro do corpo (minúsculas 0,31 e maiúsculas
 * 0,52 do tamanho, contra ~0,5 e ~0,72 numa serifa comum). Por isso a entrelinha
 * dela é bem menor que a das outras: o vão visível entre as linhas fica parecido.
 */
export const FONTES: Record<TitleFont, FontePreset> = {
  quesha: {
    html: "titulo-quesha",
    // 44px no mobile, 80px em 1280px, 104px em 1920px (2rem + 3.75vw)
    h1: "text-[clamp(2.75rem,2rem+3.75vw,6.5rem)] leading-[0.74] tracking-[0.005em]",
    h2: "text-[2.3rem] leading-[0.82] tracking-[0.005em] md:text-[3.05rem] lg:text-[3.5rem]",
    cta: "text-[2.45rem] leading-[0.82] tracking-[0.005em] md:text-[3.7rem]",
    h3: "leading-[0.92]",
    logo: "text-[2.1rem] tracking-[0.03em] md:text-[2.5rem]",
    acento: "text-[1.15em]",
    acentoH1: "text-[1.15em]",
  },
  belleza: {
    html: "titulo-belleza",
    // Minúsculas 0,45 e maiúsculas 0,66 do corpo; mais estreita que a Tenor.
    // 40px no celular, ~66px em 1440px, 72px no máximo (a partir de ~1680px).
    h1: "text-[clamp(2.5rem,1.9rem+2.48vw,4.5rem)] leading-[1] tracking-[-0.02em]",
    // 30px no celular, 38px no tablet, 44px no desktop
    h2: "text-[1.875rem] leading-[1.05] tracking-[-0.015em] md:text-[2.4rem] lg:text-[2.75rem]",
    cta: "text-[2rem] leading-[1.05] tracking-[-0.015em] md:text-[2.875rem]",
    h3: "leading-[1.1] tracking-[-0.01em]",
    // 22px no celular, 28px no desktop; monograma de 36px / 48px (Header.tsx)
    logo: "text-[1.375rem] tracking-[-0.01em] md:text-[1.75rem]",
    // Corinthia com minúsculas 0,26: ~1,6x deixa as minúsculas dela perto das da Belleza
    acento: "text-[1.6em]",
    acentoH1: "text-[1.55em]",
  },
};

export const FONTE_TITULO = FONTES[TITLE_FONT];

