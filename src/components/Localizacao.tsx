import {
  ENDERECO,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  MAPA_EMBED,
  MAPA_LINK,
  whatsappLink,
} from "@/config/site";
import { Button } from "./ui/Button";
import { InstagramIcon, PinIcon, WhatsAppIcon } from "./ui/Icons";
import { Reveal } from "./ui/Reveal";
import { Section, SectionTitle } from "./ui/Section";
import { Accent } from "./ui/Accent";
import { Botanical } from "./ornaments";

export function Localizacao() {
  return (
    <Section
      id="localizacao"
      labelledBy="localizacao-titulo"
      ornamentos={
        <Botanical
          espelhar
          className="-right-8 -bottom-10 hidden aspect-[140/320] w-32 rotate-[14deg] text-dourado opacity-[0.2] lg:block xl:w-36"
        />
      }
    >
      <div className="grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-16">
        <div className="lg:col-span-5">
          <Reveal>
            <SectionTitle id="localizacao-titulo">
              Onde nos <Accent>encontrar</Accent>
            </SectionTitle>
          </Reveal>
          <Reveal delay={0.1}>
            <address className="mt-10 flex gap-4 not-italic">
              <PinIcon size={22} className="mt-1 shrink-0 text-dourado-escuro" />
              <span className="text-[1.05rem] leading-relaxed text-taupe">
                {ENDERECO.rua}
                <br />
                {ENDERECO.complemento}
                <br />
                {ENDERECO.cidade} ({ENDERECO.uf})
              </span>
            </address>
            <p className="mt-6 text-sm leading-relaxed text-taupe-claro">
              Atendimento com hora marcada.{" "}
              <span className="italic text-dourado-escuro">[PLACEHOLDER: dias e horários de atendimento]</span>
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button href={MAPA_LINK} external variant="solid" icon={<PinIcon />}>
                Como chegar
              </Button>
              <Button href={whatsappLink()} external variant="outline" icon={<WhatsAppIcon />}>
                Agendar pelo WhatsApp
              </Button>
            </div>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-sm text-taupe-claro underline decoration-dourado/50 underline-offset-4 transition-colors duration-500 hover:text-taupe"
            >
              <InstagramIcon /> {INSTAGRAM_HANDLE}
              <span className="sr-only">(abre em nova aba)</span>
            </a>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="lg:col-span-7">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2px] border border-dourado/50 bg-cinza lg:aspect-[5/4]">
            <iframe
              title={`Mapa: ${ENDERECO.rua}, ${ENDERECO.cidade} (${ENDERECO.uf})`}
              src={MAPA_EMBED}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full grayscale-[35%] sepia-[12%]"
              allowFullScreen
            />
          </div>
        </Reveal>
      </div>

    </Section>
  );
}
