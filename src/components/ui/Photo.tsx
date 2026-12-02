import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import { Placeholder } from "./Placeholder";

type PhotoProps = {
  src: string;
  alt: string;
  sizes: string;
  placeholder: string;
  className?: string;
  imgClassName?: string;
  preload?: boolean;
  fetchPriority?: "high" | "low" | "auto";
  tone?: "bege" | "cinza" | "creme";
  align?: "center" | "bottom-left" | "bottom-right";
};

/**
 * Imagem com fallback: se o arquivo não existir em /public, mostra um
 * Placeholder em vez de quebrar o build. O elemento pai precisa ser `relative`
 * e ter altura/proporção definidas.
 */
export function Photo({
  src,
  alt,
  sizes,
  placeholder,
  className = "",
  imgClassName = "",
  preload = false,
  fetchPriority,
  tone,
  align,
}: PhotoProps) {
  if (!imageExists(src)) {
    return <Placeholder label={placeholder} className={className} tone={tone} align={align} />;
  }
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      preload={preload}
      fetchPriority={fetchPriority}
      className={`object-cover ${imgClassName} ${className}`}
    />
  );
}

export function imageExists(src: string) {
  return fs.existsSync(path.join(process.cwd(), "public", src));
}
