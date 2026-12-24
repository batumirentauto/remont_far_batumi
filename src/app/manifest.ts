import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "ProLight Batumi — Автосвет и ремонт фар в Батуми",
    short_name: "ProLight Batumi",
    description:
      "Профессиональный ремонт фар, устранение запотевания, установка Bi-LED линз и регулировка света под техосмотр в Батуми.",
    start_url: "/ru",
    display: "standalone",
    background_color: "#080a0f",
    theme_color: "#080a0f",
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
