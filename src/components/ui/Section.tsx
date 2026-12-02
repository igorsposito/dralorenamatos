import type { ReactNode } from "react";
import { FONTE_TITULO } from "@/config/site";

const tones = {
  creme: "bg-creme",
  bege: "bg-bege",
  cinza: "bg-cinza",
};

type SectionProps = {
  id?: string;
  tone?: keyof typeof tones;
  className?: string;
  containerClassName?: string;
  labelledBy?: string;
  /** Ornamentos de fundo (absolutos), atrás do conteúdo. */
  ornamentos?: ReactNode;
  children: ReactNode;
};

export function Section({
  id,
  tone = "creme",
  className = "",
  containerClassName = "",
  labelledBy,
  ornamentos,
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`relative overflow-hidden py-16 md:py-24 lg:py-28 ${tones[tone]} ${className}`}
    >
      {ornamentos}
      <div className={`relative z-10 mx-auto w-full max-w-7xl px-6 md:px-10 ${containerClassName}`}>
        {children}
      </div>
    </section>
  );
}

/** Título de seção na fonte de display. */
export function SectionTitle({
  id,
  children,
  className = "",
}: {
  id?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <h2
      id={id}
      className={`font-display ${FONTE_TITULO.h2} text-taupe text-balance ${className}`}
    >
      {children}
    </h2>
  );
}
