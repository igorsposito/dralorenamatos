"use client";

import { m, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";

/** Distância máxima do parallax, em px. Só translateY, sem escala. */
const MAX_Y = 40;

/**
 * Parallax leve: a imagem desce no máximo 40px enquanto a seção sai da tela.
 * A faixa que se abre no topo fica sempre acima da tela (o deslocamento nunca
 * passa do quanto já foi rolado). Desligado com prefers-reduced-motion.
 */
export function Parallax({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, MAX_Y]);
  return (
    <div ref={ref} className={`absolute inset-0 overflow-hidden ${className}`}>
      <m.div
        style={{ y: reduce ? 0 : y }}
        className="absolute inset-0 will-change-transform"
      >
        {children}
      </m.div>
    </div>
  );
}
