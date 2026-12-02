"use client";

import { m, useReducedMotion } from "framer-motion";
import { EASE } from "./Reveal";

type GoldLineProps = {
  className?: string;
  vertical?: boolean;
  origin?: "start" | "center";
};

/** Linha fina dourada (1px) que se desenha ao entrar na tela. */
export function GoldLine({ className = "", vertical = false, origin = "start" }: GoldLineProps) {
  const reduce = useReducedMotion();
  const axis = vertical ? "scaleY" : "scaleX";
  const originClass = vertical
    ? origin === "center" ? "origin-center" : "origin-top"
    : origin === "center" ? "origin-center" : "origin-left";
  return (
    <m.span
      aria-hidden
      className={`block bg-dourado ${vertical ? "w-px" : "h-px"} ${originClass} ${className}`}
      initial={reduce ? false : { [axis]: 0 }}
      whileInView={{ [axis]: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.9, ease: EASE }}
    />
  );
}
