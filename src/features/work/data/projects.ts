export type ProjectId = "analytics" | "banking" | "support";

export type Project = {
  id: ProjectId;
  category: string;
  title: string;
  summary: string;
  brief: string;
  solution: string;
};

// Sample projects. Replace them with real client work before launch.
export const projects: Record<ProjectId, Project> = {
  analytics: {
    id: "analytics",
    category: "Web platform",
    title: "Analytics platform for a SaaS company",
    summary: "Product, customer and revenue data in one web app.",
    brief:
      "Product, billing and support data lived in separate tools, so every report was put together by hand.",
    solution:
      "A web platform with live dashboards, customer profiles, scheduled reports and role-based access.",
  },
  banking: {
    id: "banking",
    category: "Mobile app",
    title: "Mobile banking app for a fintech startup",
    summary: "An iOS and Android app for accounts, cards and payments.",
    brief: "A startup needed its first mobile app, ready for a public launch on both app stores.",
    solution:
      "Native iOS and Android apps with accounts, card controls and instant payments, backed by a secure API.",
  },
  support: {
    id: "support",
    category: "AI and automation",
    title: "AI support assistant for an online retailer",
    summary: "A chat assistant connected to orders and delivery data.",
    brief:
      "The support team spent most of its day answering the same questions about orders and returns.",
    solution:
      "An AI assistant that reads live order data, answers customers and hands difficult cases to a person.",
  },
};
