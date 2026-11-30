import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Vinicius Machioni | AI Engineer",
    short_name: "Machioni",
    description:
      "Portfólio de Vinicius Machioni, AI Engineer: front-end, back-end e IA, com foco em acessibilidade WCAG 2.1 e performance.",
    start_url: "/",
    display: "standalone",
    background_color: "#0a0a0b",
    theme_color: "#0a0a0b",
    lang: "pt-BR",
    icons: [
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
