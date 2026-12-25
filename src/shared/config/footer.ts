import { contactLink, mainLinks, site } from "./site";

export type FooterLink = { label: string; href: string };

export type SocialLink = { network: Network; url: string };

/** What admins can change in the footer. */
export type Footer = {
  heading: string;
  buttonLabel: string;
  buttonHref: string;
  /** Also in the facts for search engines. */
  email: string | null;
  /** The columns of links. */
  groups: { title: string; links: FooterLink[] }[];
  socials: SocialLink[];
};

/** The social networks there are icons for, with the sites that a profile can be on. */
export const networks = {
  linkedin: { name: "LinkedIn", sites: ["linkedin.com"], example: "www.linkedin.com/company/name" },
  x: { name: "X", sites: ["x.com", "twitter.com"], example: "x.com/name" },
  facebook: {
    name: "Facebook",
    sites: ["facebook.com", "fb.com"],
    example: "www.facebook.com/name",
  },
  instagram: { name: "Instagram", sites: ["instagram.com"], example: "www.instagram.com/name" },
  youtube: { name: "YouTube", sites: ["youtube.com"], example: "www.youtube.com/@name" },
  github: { name: "GitHub", sites: ["github.com"], example: "github.com/name" },
  tiktok: { name: "TikTok", sites: ["tiktok.com"], example: "www.tiktok.com/@name" },
  whatsapp: { name: "WhatsApp", sites: ["wa.me", "whatsapp.com"], example: "wa.me/15550100199" },
  dribbble: { name: "Dribbble", sites: ["dribbble.com"], example: "dribbble.com/name" },
  behance: { name: "Behance", sites: ["behance.net"], example: "www.behance.net/name" },
};

export type Network = keyof typeof networks;

/** What the address of a profile looks like, as a regular expression for the whole of it. */
export const profilePattern = (network: Network) =>
  `https?://([a-z0-9\\-]+\\.)*(${networks[network].sites.join("|").replaceAll(".", "\\.")})/\\S+`;

export const profileHint = (network: Network) =>
  `Enter the full ${networks[network].name} address, such as https://${networks[network].example}.`;

/** A page of the site, or a full address. Nothing else, so that no link can run a script. */
export const linkPattern = "/|/[^\\s\\/\\\\]\\S*|https?://\\S+|mailto:\\S+|tel:\\S+";

export const linkHint =
  "Enter a page of this site, such as /work, or a full address, such as https://example.com.";

export const footerLimits = { groups: 4, links: 10, socials: 10 };

/** Pages to link to. */
export const sitePages: FooterLink[] = [
  { label: "Home", href: "/" },
  ...mainLinks,
  contactLink,
  ...site.services.map(({ id, label }) => ({ label, href: `/#${id}` })),
];

/** The footer until an admin saves another one. */
export const defaultFooter: Footer = {
  heading: "Have software to build? Tell us about it.",
  buttonLabel: "Start a project",
  buttonHref: contactLink.href,
  email: "hello@oakframelabs.com",
  groups: [
    {
      title: "Services",
      links: site.services.map(({ id, label }) => ({ label, href: `/#${id}` })),
    },
    { title: "Company", links: [...mainLinks, contactLink] },
  ],
  socials: [],
};
