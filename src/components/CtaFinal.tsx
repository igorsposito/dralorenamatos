import { FONTE_TITULO, INSTAGRAM_URL, whatsappLink } from "@/config/site";
import { Accent } from "./ui/Accent";
import { Button } from "./ui/Button";
import { GoldLine } from "./ui/GoldLine";
import { InstagramIcon, WhatsAppIcon } from "./ui/Icons";
import { Photo, imageExists } from "./ui/Photo";
import { Reveal } from "./ui/Reveal";
import { ArcCircle, OrganicCurves } from "./ornaments";

/**
 * Foto da CTA: public/imagens/cta/lorena-cta.jpg (retrato vertical, ~4:5).
 * Enquanto ela não existir, usa o recorte vertical da foto da hero (outra foto,
 * diferente da do Sobre).
 */
const FOTO_CTA = "/imagens/cta/lorena-cta.jpg";
const FOTO_PROVISORIA = "/imagens/hero/hero-mobile.jpg";

export function CtaFinal() {
  const temFoto = imageExists(FOTO_CTA);
  return (
    <section aria-labelledby="cta-titulo" className="relative overflow-hidden bg-bege py-16 md:py-24 lg:py-28">
      <OrganicCurves className="inset-x-0 bottom-0 h-32 text-dourado opacity-[0.2] md:h-48" />
      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-6 md:px-10 lg:grid-cols-12 lg:gap-12">
        {/* Foto com a moldura dourada deslocada (mesmo estilo do Sobre) e o arco por trás */}
        <Reveal className="relative lg:col-span-5">
          <div className="relative mr-4 h-[70vw] max-h-[36rem] sm:mr-6 lg:mr-10 lg:aspect-[4/5] lg:h-auto lg:max-h-none">
            <ArcCircle className="-top-12 -right-14 aspect-square w-48 text-dourado opacity-[0.22] md:-top-16 md:-right-20 md:w-72" />
            <span aria-hidden className="absolute inset-0 translate-x-4 translate-y-4 border border-dourado/70 md:translate-x-8 md:translate-y-8" />
            <div className="absolute inset-0 overflow-hidden rounded-[2px]">
              <Photo
                src={temFoto ? FOTO_CTA : FOTO_PROVISORIA}
                alt="Retrato da Dra. Lorena Matos, de camisa branca"
                imgClassName="object-[50%_18%]"
                sizes="(min-width: 1024px) 38vw, 92vw"
                placeholder="Foto: Dra. Lorena (retrato vertical)"
              />
            </div>
          </div>
        </Reveal>

        <div className="text-center lg:col-span-6 lg:col-start-7 lg:text-left">
          <Reveal>
            <GoldLine className="mx-auto w-24 lg:mx-0" />
            <h2
              id="cta-titulo"
              className={`mt-8 font-display ${FONTE_TITULO.cta} text-taupe text-balance`}
            >
              Vamos conversar sobre o que você <Accent depois="?">deseja</Accent>
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-[1.05rem] leading-relaxed text-taupe-claro lg:mx-0">
              A avaliação é o primeiro passo: um momento para entender suas expectativas e indicar,
              com transparência, o que faz sentido para você.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="mt-10 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
            <Button href={whatsappLink()} external icon={<WhatsAppIcon />}>
              Agendar pelo WhatsApp
            </Button>
            <Button href={INSTAGRAM_URL} external variant="outline" icon={<InstagramIcon />}>
              Ver o Instagram
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
