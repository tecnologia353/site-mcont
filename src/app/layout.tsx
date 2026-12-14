import type { Metadata, Viewport } from "next";
import { Montserrat, Plus_Jakarta_Sans } from "next/font/google";
import { Providers } from "@/components/providers";
import { JsonLd } from "@/components/seo/json-ld";
import { OG_IMAGE, SITE_URL } from "@/components/seo/site-url";
import { empresa } from "@/content/site";
import "./globals.css";

// Títulos e texto: Plus Jakarta Sans até a decisão final sobre a Satoshi (Fontshare).
const texto = Plus_Jakarta_Sans({
  variable: "--font-texto",
  subsets: ["latin"],
});

// Logo e números.
const montserrat = Montserrat({
  variable: "--font-montserrat",
  weight: ["700", "800", "900"],
  subsets: ["latin"],
});

const tituloPadrao = "MCont Assessoria Contábil | Contabilidade em São José do Rio Preto e Jaci";
const descricaoPadrao =
  "Escritório de contabilidade e assessoria empresarial em São José do Rio Preto e Jaci. Fiscal, contábil, departamento pessoal, societário, financeiro e MEI.";

export const viewport: Viewport = {
  themeColor: "#0d1b2a",
};

export const metadata: Metadata = {
  // SITE_URL definido em src/components/seo/site-url.ts.
  metadataBase: new URL(SITE_URL),
  title: {
    default: tituloPadrao,
    template: "%s | MCont Assessoria Contábil",
  },
  description: descricaoPadrao,
  keywords: [
    "contabilidade em São José do Rio Preto",
    "escritório de contabilidade em São José do Rio Preto",
    "contador em Jaci",
    "contabilidade em Jaci SP",
    "abrir empresa São José do Rio Preto",
    "trocar de contador São José do Rio Preto",
    "contador MEI caminhoneiro",
    "assessoria contábil e empresarial",
    "departamento pessoal e eSocial",
    "planejamento tributário Simples Nacional",
    "MCONT Assessoria Contábil",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: empresa.nomeFormal,
    title: tituloPadrao,
    description: descricaoPadrao,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: tituloPadrao,
    description: descricaoPadrao,
    images: [OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" data-scroll-behavior="smooth" className={`${texto.variable} ${montserrat.variable}`}>
      <body>
        <JsonLd />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
