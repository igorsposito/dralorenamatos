import { ComoFunciona } from "@/components/ComoFunciona";
import { CtaFinal } from "@/components/CtaFinal";
import { Depoimentos } from "@/components/Depoimentos";
import { FAQ } from "@/components/FAQ";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Localizacao } from "@/components/Localizacao";
import { Procedimentos } from "@/components/Procedimentos";
import { Resultados } from "@/components/Resultados";
import { Sobre } from "@/components/Sobre";
import { Ultraformer } from "@/components/Ultraformer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { SectionDivider } from "@/components/ui/SectionDivider";
import { ENDERECO, INSTAGRAM_URL, NOME, SITE_URL, WHATSAPP_NUMBER } from "@/config/site";
import { faq } from "@/content/faq";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "HealthAndBeautyBusiness",
      name: NOME,
      url: SITE_URL,
      image: `${SITE_URL}/og.jpg`,
      telephone: `+${WHATSAPP_NUMBER}`,
      sameAs: [INSTAGRAM_URL],
      address: {
        "@type": "PostalAddress",
        streetAddress: `${ENDERECO.rua}, ${ENDERECO.complemento}`,
        addressLocality: ENDERECO.cidade,
        addressRegion: ENDERECO.uf,
        addressCountry: "BR",
      },
      areaServed: ["Palmas de Monte Alto - BA"],
    },
    {
      "@type": "FAQPage",
      mainEntity: faq.map((f) => ({
        "@type": "Question",
        name: f.pergunta,
        acceptedAnswer: { "@type": "Answer", text: f.resposta },
      })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Header />
      <main id="conteudo">
        <Hero />
        <Sobre />
        <SectionDivider de="creme" para="cinza" variante="esquerda" />
        <Procedimentos />
        <SectionDivider de="cinza" para="bege" variante="direita" />
        <Ultraformer />
        <SectionDivider de="bege" para="creme" variante="reta" />
        <Resultados />
        <SectionDivider de="creme" para="bege" variante="esquerda" />
        <ComoFunciona />
        <SectionDivider de="bege" para="cinza" variante="direita" />
        <Depoimentos />
        <SectionDivider de="cinza" para="creme" variante="reta" />
        <Localizacao />
        <SectionDivider de="creme" para="cinza" variante="esquerda" />
        <FAQ />
        <SectionDivider de="cinza" para="bege" variante="direita" />
        <CtaFinal />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
