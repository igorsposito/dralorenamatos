import type { ReactNode } from "react";

/** Texto provisório, marcado de forma visível para substituição. */
export function Ph({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <span className={`font-normal italic text-dourado-escuro ${className}`}>{children}</span>;
}

/** Renderiza `[PLACEHOLDER: ...]` com o estilo de placeholder; outro texto fica normal. */
export function MaybePh({ text, className = "" }: { text: string; className?: string }) {
  if (text.startsWith("[PLACEHOLDER")) return <Ph className={className}>{text}</Ph>;
  return <>{text}</>;
}
