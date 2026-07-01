export const siteConfig = {
  name: "Devnation",
  description:
    "Rede social voltada para desenvolvedores — vagas, comunidades, publicações e networking.",
  url: process.env.NEXTAUTH_URL ?? "http://localhost:3000",
} as const;
