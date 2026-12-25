export type Project = {
  slug: string;
  category: string;
  title: string;
  summary: string;
  brief: string;
  solution: string;
  /** Name of a picture drawn in code. */
  picture: string | null;
  /** An uploaded picture. Used instead of the drawn one. */
  imageUrl: string | null;
  imageAlt: string | null;
  /** Also shown on the home page. */
  featured: boolean;
};

const noImage = { imageUrl: null, imageAlt: null };

// Sample projects. npm run db:seed copies them to the database, and the admin panel
// changes them there. These are only shown while the site has no database.
export const sampleProjects: Project[] = [
  {
    slug: "analytics",
    category: "Web platform",
    title: "Analytics platform for a SaaS company",
    summary: "Product, customer and revenue data in one web app.",
    brief:
      "Product, billing and support data lived in separate tools, so every report was put together by hand.",
    solution:
      "A web platform with live dashboards, customer profiles, scheduled reports and role-based access.",
    picture: "analytics",
    featured: true,
    ...noImage,
  },
  {
    slug: "banking",
    category: "Mobile app",
    title: "Mobile banking app for a fintech startup",
    summary: "An iOS and Android app for accounts, cards and payments.",
    brief: "A startup needed its first mobile app, ready for a public launch on both app stores.",
    solution:
      "Native iOS and Android apps with accounts, card controls and instant payments, backed by a secure API.",
    picture: "banking",
    featured: true,
    ...noImage,
  },
  {
    slug: "support",
    category: "AI and automation",
    title: "AI support assistant for an online retailer",
    summary: "A chat assistant connected to orders and delivery data.",
    brief:
      "The support team spent most of its day answering the same questions about orders and returns.",
    solution:
      "An AI assistant that reads live order data, answers customers and hands difficult cases to a person.",
    picture: "support",
    featured: true,
    ...noImage,
  },
];
