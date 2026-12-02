import type { Metadata, Viewport } from "next";
import { Corinthia, Jost, Tenor_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { MotionProvider } from "@/components/ui/MotionProvider";
import { ESPECIALIDADE, FONTE_TITULO, NOME, SITE_URL } from "@/config/site";
import "./globals.css";

const corpo = Jost({
  variable: "--font-corpo",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});

/* Fonte dos títulos (TITLE_FONT, src/config/site.ts) */
const tenor = Tenor_Sans({
  variable: "--font-tenor",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

/*
 * Quesha (opção "quesha", só para uso local): o arquivo não vai para o Git, por falta de
 * licença comercial. Para reativar, ver "Fonte Quesha (uso local)" no README.
 */

/* Manuscrita das palavras em destaque (<Accent>) */
const destaque = Corinthia({
  variable: "--font-corinthia",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const titulo_site = `${NOME} | ${ESPECIALIDADE} em Palmas de Monte Alto (BA)`;
const descricao =
  "Harmonização facial e corporal, perfiloplastia, lábios e Ultraformer MPT com a Dra. Lorena Matos, em Palmas de Monte Alto (BA). Agende sua avaliação pelo WhatsApp.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: titulo_site,
  description: descricao,
  applicationName: NOME,
  authors: [{ name: NOME }],
  keywords: [
    "harmonização facial",
    "harmonização corporal",
    "perfiloplastia",
    "preenchimento labial",
    "Ultraformer MPT",
    "estética avançada",
    "Palmas de Monte Alto",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: NOME,
    title: titulo_site,
    description: descricao,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: `${NOME} | ${ESPECIALIDADE}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: titulo_site,
    description: descricao,
    images: ["/og.jpg"],
  },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#F7F2EA",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${corpo.variable} ${tenor.variable} ${destaque.variable} ${FONTE_TITULO.html} bg-creme`}
      style={{ colorScheme: "light" }}
    >
      <body>
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-taupe focus:px-4 focus:py-2 focus:text-creme"
        >
          Pular para o conteúdo
        </a>
        <MotionProvider>{children}</MotionProvider>
        <Analytics />
      </body>
    </html>
  );
}
