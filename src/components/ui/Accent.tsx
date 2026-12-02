import type { ReactNode } from "react";
import { FONTE_TITULO } from "@/config/site";

/**
 * Palavra (ou duas) em Corinthia dourada no FIM de um título. No máximo uma por título,
 * só em h1/h2. Tamanho relativo ao título, por fonte (FONTES[...].acento em site.ts).
 * inline-block + line-height 0 + vertical-align baseline: a palavra senta na linha de
 * base do título e não muda a altura da linha (medido: h1 com e sem destaque iguais).
 * `depois` recebe a pontuação colada (ex.: "."); whitespace-nowrap mantém tudo junto.
 * `h1`: usa a escala do h1 da hero (FONTES[...].acentoH1).
 * `espaco`: margem extra à esquerda, para maiúsculas com floreio (ex.: o "L" de Lorena).
 */
export function Accent({
  children,
  depois,
  h1 = false,
  espaco = "",
}: {
  children: ReactNode;
  depois?: string;
  h1?: boolean;
  espaco?: string;
}) {
  return (
    <span className="whitespace-nowrap">
      <span
        className={`mx-[0.04em] ${espaco} inline-block align-baseline font-accent ${h1 ? FONTE_TITULO.acentoH1 : FONTE_TITULO.acento} leading-[0] font-normal text-dourado-destaque not-italic`}
      >
        {children}
      </span>
      {depois}
    </span>
  );
}
