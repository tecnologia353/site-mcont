import type { Metadata } from "next";
import { DM_Serif_Display, Montserrat, Plus_Jakarta_Sans } from "next/font/google";
import { Providers } from "@/components/providers";
import "./globals.css";

// Títulos: DM Serif Display (design system MCont).
const dmSerif = DM_Serif_Display({
  variable: "--font-dm-serif",
  weight: "400",
  subsets: ["latin"],
});

// Texto: Plus Jakarta Sans até a decisão final sobre a Satoshi (Fontshare).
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

export const metadata: Metadata = {
  title: "MCont Assessoria Contábil | Contabilidade em Rio Preto e Jaci",
  description:
    "Escritório de contabilidade e assessoria empresarial em São José do Rio Preto e Jaci. Fiscal, contábil, departamento pessoal, societário, financeiro e MEI.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${dmSerif.variable} ${texto.variable} ${montserrat.variable}`}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
