export const site = {
  name: "Oakframe Labs",
  /**
   * The address of the live site, without a slash at the end. Change it when the site
   * gets its own domain: the sitemap, robots.txt, canonical links and share images use it.
   */
  url: "https://oakframelabs-website.vercel.app",
  description:
    "Oakframe Labs is a custom software development company. We design and build web platforms, mobile apps, SaaS products and AI tools for our clients.",
  /** Where people can write to. It is in the footer and in the facts for search engines. */
  email: "hello@oakframelabs.com",
  /**
   * What the firm offers. id is the tile on the home page, label the link in the footer
   * and name the full name for search engines.
   */
  services: [
    { id: "product-design", label: "Product design", name: "Product design" },
    { id: "web-applications", label: "Web applications", name: "Web application development" },
    { id: "mobile-apps", label: "Mobile apps", name: "Mobile app development" },
    { id: "saas-products", label: "SaaS products", name: "SaaS product development" },
    { id: "ai-and-automation", label: "AI and automation", name: "AI and automation" },
  ],
};

export const mainLinks = [
  { href: "/work", label: "Work" },
  { href: "/products", label: "Products" },
  { href: "/blog", label: "Blog" },
  { href: "/careers", label: "Careers" },
];

export const contactLink = { href: "/contact", label: "Contact" };
