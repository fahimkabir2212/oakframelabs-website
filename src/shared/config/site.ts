export const site = {
  name: "Oakframe Labs",
  /**
   * The address of the live site, without a slash at the end. Change it when the site
   * gets its own domain: the sitemap, robots.txt, canonical links and share images use it.
   */
  url: "https://oakframelabs-website.vercel.app",
  description:
    "Oakframe Labs is a custom software development company. We design and build web platforms, mobile apps, SaaS products and AI tools for our clients.",
  /** What the firm offers, for search engines. The same as the tiles on the home page. */
  services: [
    "Product design",
    "Web application development",
    "Mobile app development",
    "SaaS product development",
    "AI and automation",
  ],
};

export const mainLinks = [
  { href: "/work", label: "Work" },
  { href: "/products", label: "Products" },
  { href: "/careers", label: "Careers" },
];

export const contactLink = { href: "/contact", label: "Contact" };
