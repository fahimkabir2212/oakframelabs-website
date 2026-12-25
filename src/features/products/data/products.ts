export type Product = {
  slug: string;
  name: string;
  summary: string;
  description: string;
  features: string[];
  /** Name of a picture drawn in code. */
  picture: string | null;
  /** An uploaded picture. Used instead of the drawn one. */
  imageUrl: string | null;
  imageAlt: string | null;
};

const noImage = { imageUrl: null, imageAlt: null };

// Sample products. npm run db:seed copies them to the database, and the admin panel
// changes them there. These are only shown while the site has no database.
export const sampleProducts: Product[] = [
  {
    slug: "monitor",
    name: "Oakframe Monitor",
    summary: "Uptime and error monitoring for websites and APIs.",
    description:
      "Know when a website, API or background job fails, before your customers do. Alerts go to the right person straight away.",
    features: [
      "Uptime and response checks",
      "Error tracking with full context",
      "Alerts by email, Slack and SMS",
    ],
    picture: "monitor",
    ...noImage,
  },
  {
    slug: "flow",
    name: "Oakframe Flow",
    summary: "Workflow automation that connects the apps you already use.",
    description:
      "Build automations with a visual editor. Connect your CRM, email, payments and database without writing code.",
    features: ["Visual workflow builder", "Ready-made app connections", "Custom steps in JavaScript"],
    picture: "flow",
    ...noImage,
  },
  {
    slug: "billing",
    name: "Oakframe Billing",
    summary: "Subscriptions, invoices and payments for SaaS companies.",
    description:
      "Everything a SaaS company needs to charge customers, from the first trial to the yearly invoice.",
    features: [
      "Plans, seats and usage pricing",
      "Automatic invoices and reminders",
      "Revenue reporting",
    ],
    picture: "billing",
    ...noImage,
  },
];
