import {
  ANO_COPYRIGHT,
  ENDERECO_COMPLETO,
  ESPECIALIDADE,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  NAV_LINKS,
  NOME,
  NOME_CURTO,
  whatsappLink,
} from "@/config/site";
import Image from "next/image";
import { InstagramIcon, PinIcon, WhatsAppIcon } from "./ui/Icons";

export function Footer() {
  return (
    <footer className="border-t border-dourado/40 bg-taupe text-creme">
      <div className="mx-auto max-w-7xl px-6 pt-20 pb-10 md:px-10">
        <div className="grid gap-12 md:grid-cols-12">
          {/* Celular: logo centralizada e sem a navegação; a partir de md, layout em colunas */}
          <div className="text-center md:col-span-4 md:text-left">
            <a
              href="#inicio"
              aria-label={`${NOME_CURTO} | ${ESPECIALIDADE}: voltar ao topo`}
              className="inline-block transition-opacity duration-500 hover:opacity-80"
            >
              <Image
                src="/imagens/logo/lm-logo-dourado.png"
                alt=""
                width={220}
                height={104}
                sizes="220px"
                className="h-auto w-[200px] md:w-[220px]"
              />
            </a>
            <span aria-hidden className="mx-auto mt-8 block h-px w-16 bg-dourado md:mx-0" />
          </div>
          <nav aria-label="Rodapé" className="hidden md:col-span-3 md:block">
            <ul className="space-y-1 text-sm">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="inline-block py-1.5 text-creme/75 transition-colors hover:text-dourado">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="space-y-5 text-sm md:col-span-5">
            <p className="flex gap-3 leading-relaxed text-creme/75">
              <PinIcon className="mt-0.5 shrink-0 text-dourado" />
              {ENDERECO_COMPLETO}
            </p>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 py-1 text-creme/75 transition-colors hover:text-dourado"
            >
              <WhatsAppIcon className="text-dourado" />
              (77) 99832-6641
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 py-1 text-creme/75 transition-colors hover:text-dourado"
            >
              <InstagramIcon className="text-dourado" />
              {INSTAGRAM_HANDLE}
            </a>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-creme/15 pt-8 text-xs text-creme/65 md:flex-row md:items-center md:justify-between">
          <p>
            © {ANO_COPYRIGHT} {NOME}. Todos os direitos reservados.
          </p>
          <p className="flex items-center gap-2">
            Desenvolvido por
            <a
              href="https://agavelab.com.br"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Ágave Lab (abre em nova aba)"
              className="inline-flex transition-opacity duration-500 hover:opacity-80"
            >
              <Image
                src="/imagens/logo-agave.png"
                alt="Ágave Lab"
                width={86}
                height={22}
                className="h-[22px] w-auto"
              />
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
