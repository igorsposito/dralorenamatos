import type { ReactNode } from "react";
import { FONTE_TITULO } from "@/config/site";

/**
 * Palavra (ou duas) em Corinthia dourada no FIM de um título. No máximo uma por título,
 * só em h1/h2. Tamanho relativo ao título, por fonte (FONTES[...].acento em site.ts).
 * inline-block + line-height 0 + vertical-align baseline: a palavra senta na linha de
 * base do título e não muda a altura da linha (medido: h1 com e sem destaque iguais).
 * `depois` recebe a pontuação colada (ex.: "."); whitespace-nowrap mantém tudo junto.
 */
export function Accent({ children, depois }: { children: ReactNode; depois?: string }) {
  return (
    <span className="whitespace-nowrap">
      <span
        className={`mx-[0.04em] inline-block align-baseline font-accent ${FONTE_TITULO.acento} leading-[0] font-normal text-dourado-destaque not-italic`}
      >
        {children}
      </span>
      {depois}
    </span>
  );
}
