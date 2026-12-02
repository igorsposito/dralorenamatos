type PlaceholderProps = {
  label: string;
  className?: string;
  tone?: "bege" | "cinza" | "creme";
  align?: "center" | "bottom-left" | "bottom-right";
};

const tones = {
  bege: "bg-bege",
  cinza: "bg-cinza",
  creme: "bg-creme",
};

const aligns = {
  center: "items-center justify-center text-center",
  "bottom-left": "items-start justify-end px-7 pb-10 text-left",
  "bottom-right": "items-end justify-end px-7 pb-10 text-right",
};

/** Bloco elegante exibido quando a foto ainda não foi enviada. */
export function Placeholder({ label, className = "", tone = "bege", align = "center" }: PlaceholderProps) {
  return (
    <div
      role="img"
      aria-label={label}
      className={`absolute inset-0 flex flex-col gap-4 overflow-hidden ${tones[tone]} ${aligns[align]} ${className}`}
    >
      <span aria-hidden className="absolute inset-3 border border-dourado/40" />
      <span aria-hidden className="h-px w-12 bg-dourado" />
      <span className={`text-xs italic tracking-wide text-dourado-escuro ${align === "center" ? "max-w-[80%]" : "max-w-[42%]"}`}>
        {label}
      </span>
    </div>
  );
}
