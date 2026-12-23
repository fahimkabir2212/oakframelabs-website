export type ProductId = "monitor" | "flow" | "billing";

export type Product = {
  id: ProductId;
  name: string;
  summary: string;
  description: string;
  features: string[];
};

// Sample products. Replace them with the real ones before launch.
export const products: Product[] = [
  {
    id: "monitor",
    name: "Oakframe Monitor",
    summary: "Uptime and error monitoring for websites and APIs.",
    description:
      "Know when a website, API or background job fails, before your customers do. Alerts go to the right person straight away.",
    features: [
      "Uptime and response checks",
      "Error tracking with full context",
      "Alerts by email, Slack and SMS",
    ],
  },
  {
    id: "flow",
    name: "Oakframe Flow",
    summary: "Workflow automation that connects the apps you already use.",
    description:
      "Build automations with a visual editor. Connect your CRM, email, payments and database without writing code.",
    features: ["Visual workflow builder", "Ready-made app connections", "Custom steps in JavaScript"],
  },
  {
    id: "billing",
    name: "Oakframe Billing",
    summary: "Subscriptions, invoices and payments for SaaS companies.",
    description:
      "Everything a SaaS company needs to charge customers, from the first trial to the yearly invoice.",
    features: [
      "Plans, seats and usage pricing",
      "Automatic invoices and reminders",
      "Revenue reporting",
    ],
  },
];
