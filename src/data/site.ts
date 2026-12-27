export const site = {
  name: "CIRCUIT.OS",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"),
};

export const navigation = [
  { href: "/", key: "overview" },
  { href: "/about", key: "about" },
  { href: "/technologies", key: "technologies" },
  { href: "/projects", key: "projects" },
  { href: "/lab", key: "lab" },
  { href: "/education", key: "education" },
  { href: "/contact", key: "contact" },
] as const;
