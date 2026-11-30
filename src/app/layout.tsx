import type { Metadata, Viewport } from "next";
import { Archivo, JetBrains_Mono } from "next/font/google";
import { LanguageProvider } from "@/i18n/LanguageContext";
import { translations } from "@/i18n/translations";
import "./globals.css";

// Archivo variável com o eixo de largura (wdth), usado nos títulos condensados.
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  // Sem preload: a mono não aparece no primeiro quadro e disputaria banda com o retrato (LCP).
  preload: false,
  display: "swap",
});

// Metadados estáticos, em português (idioma padrão do site): quem compartilha
// o link — WhatsApp, Twitter, um crawler na primeira visita — nunca carrega
// o localStorage do visitante, então não há "idioma certo" para servir
// dinamicamente aqui.
const seoPt = translations.pt.seo;
const keywords = Array.from(
  new Set([...seoPt.keywords, ...translations.en.seo.keywords]),
);

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  ),
  title: seoPt.title,
  description: seoPt.description,
  keywords,
  authors: [{ name: "Vinicius Machioni" }],
  creator: "Vinicius Machioni",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    alternateLocale: "en_US",
    url: "https://machioni.dev.br",
    title: seoPt.title,
    description: seoPt.description,
    siteName: "Vinicius Machioni Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Vinicius Machioni - Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: seoPt.title,
    description: seoPt.twitterDescription,
    images: ["/og-image.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0b",
  colorScheme: "dark",
};

// Liga as animações só com JS. Se o motion.ts não rodar em 3 s, tira a classe e mostra tudo:
// nada fica preso invisível.
const ligaJs = `document.documentElement.classList.add('js');setTimeout(function(){if(!window.__ok)document.documentElement.classList.remove('js')},3000);`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${archivo.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: ligaJs }} />
      </head>
      <body>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
