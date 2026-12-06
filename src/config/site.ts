/** Central site configuration — feeds metadata, sitemap, robots, and JSON-LD. */
const deploymentHost = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;

export const siteConfig = {
  name: "Huurbaken",
  title: "Huurbaken — A clear path to selling your rented property",
  description:
    "Sell your rented home directly to Huurbaken. A clear, personal process that respects your tenants.",
  url: (
    process.env.APP_URL ?? (deploymentHost ? `https://${deploymentHost}` : "http://localhost:3000")
  ).replace(/\/$/, ""),
  locale: "en_GB",
  keywords: ["sell rented property", "direct property buyer", "rented homes", "Huurbaken"],
  creator: "Huurbaken",
  links: {
    github: "",
  },
} as const;
