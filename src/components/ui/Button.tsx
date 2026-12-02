import type { ComponentPropsWithoutRef, ReactNode } from "react";

type Variant = "solid" | "outline" | "outline-light" | "text";

type ButtonProps = ComponentPropsWithoutRef<"a"> & {
  variant?: Variant;
  icon?: ReactNode;
  external?: boolean;
};

const base =
  "group/btn relative inline-flex items-center justify-center gap-2.5 text-[0.95rem] font-medium tracking-wide transition-[background-color,color,border-color,transform] duration-500 ease-suave focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dourado focus-visible:ring-offset-2 focus-visible:ring-offset-creme active:translate-y-px";

const variants: Record<Variant, string> = {
  solid: "min-h-12 rounded-[2px] bg-taupe px-7 py-3 text-creme hover:bg-[#5E5145]",
  outline:
    "min-h-12 rounded-[2px] border border-taupe/60 px-7 py-3 text-taupe hover:border-dourado hover:bg-taupe hover:text-creme",
  "outline-light":
    "min-h-12 rounded-[2px] border border-creme/50 px-7 py-3 text-creme hover:border-dourado hover:bg-creme hover:text-taupe",
  text: "min-h-12 px-1 py-3 text-taupe",
};

/** Link com aparência de botão. A linha dourada cresce no hover. */
export function Button({
  variant = "solid",
  icon,
  external,
  className = "",
  children,
  ...props
}: ButtonProps) {
  const externalProps = external ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return (
    <a className={`${base} ${variants[variant]} ${className}`} {...externalProps} {...props}>
      {icon}
      <span>{children}</span>
      <span
        aria-hidden
        className={`pointer-events-none absolute bottom-2 left-1/2 h-px -translate-x-1/2 bg-dourado transition-[width] duration-500 ease-suave ${
          variant === "text" ? "bottom-2.5 w-6 group-hover/btn:w-full" : "w-0 group-hover/btn:w-8"
        }`}
      />
    </a>
  );
}
