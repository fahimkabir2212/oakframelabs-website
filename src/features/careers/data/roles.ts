import type { Prisma } from "@/generated/prisma/client";
import { offers } from "./content";

export const teamLabels = { ENGINEERING: "Engineering", DESIGN: "Design", PRODUCT: "Product" };

export const employmentLabels = {
  FULL_TIME: "Full time",
  PART_TIME: "Part time",
  CONTRACT: "Contract",
  INTERNSHIP: "Internship",
};

export const salaryPeriodLabels = { HOUR: "an hour", MONTH: "a month", YEAR: "a year" };

export const teams = Object.values(teamLabels);

export const openApplication = "Open application";

/** A job from the database, in the words that the site shows. */
export type Role = {
  /** The last part of the page's address: /careers/<slug>. */
  slug: string;
  title: string;
  team: string;
  hours: string;
  location: string;
  /** Empty if the salary isn't told. */
  salary: string;
  summary: string;
  duties: string[];
  requirements: string[];
  offers: string[];
};

export const jobFields = {
  slug: true,
  title: true,
  team: true,
  employment: true,
  location: true,
  salaryMin: true,
  salaryMax: true,
  salaryCurrency: true,
  salaryPeriod: true,
  summary: true,
  duties: true,
  requirements: true,
  offers: true,
} satisfies Prisma.JobSelect;

type JobData = Prisma.JobGetPayload<{ select: typeof jobFields }>;

function salaryText({ salaryMin, salaryMax, salaryCurrency, salaryPeriod }: JobData) {
  const amounts = [...new Set([salaryMin, salaryMax])].filter((amount) => amount !== null);
  if (amounts.length === 0) return "";
  const money = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: salaryCurrency,
    maximumFractionDigits: 0,
  });
  return `${amounts.map((amount) => money.format(amount)).join(" – ")} ${salaryPeriodLabels[salaryPeriod]}`;
}

export function toRole(job: JobData): Role {
  const { slug, title, location, summary, duties, requirements } = job;
  return {
    slug,
    title,
    location,
    summary,
    duties,
    requirements,
    offers: job.offers,
    team: teamLabels[job.team],
    hours: employmentLabels[job.employment],
    salary: salaryText(job),
  };
}

const shared = {
  employment: "FULL_TIME",
  location: "Remote or hybrid",
  salaryCurrency: "USD",
  salaryPeriod: "YEAR",
  offers,
} as const;

// Sample jobs with made-up salaries. npm run db:seed copies them to the database, and the
// admin panel changes them there. These are only shown while the site has no database.
export const sampleJobs: JobData[] = [
  {
    ...shared,
    slug: "full-stack-engineer",
    title: "Full-stack engineer",
    team: "ENGINEERING",
    salaryMin: 70000,
    salaryMax: 95000,
    summary:
      "Build web applications for our clients and our own products, from the database and API to the interface.",
    duties: [
      "Design, build and test new features",
      "Review code and improve shared libraries",
      "Plan sprints with designers and clients",
    ],
    requirements: [
      "Experience shipping production software",
      "Strong TypeScript, React and SQL",
      "Clear written communication",
    ],
  },
  {
    ...shared,
    slug: "mobile-app-developer",
    title: "Mobile app developer",
    team: "ENGINEERING",
    salaryMin: 70000,
    salaryMax: 95000,
    summary:
      "Build iOS and Android apps for our clients, from the first prototype to the store release.",
    duties: [
      "Build and test app features",
      "Work with designers on every screen",
      "Prepare and ship store releases",
    ],
    requirements: [
      "Apps you have shipped to a store",
      "Strong Swift or Kotlin",
      "Care for speed and small details",
    ],
  },
  {
    ...shared,
    slug: "product-designer",
    title: "Product designer",
    team: "DESIGN",
    salaryMin: 60000,
    salaryMax: 85000,
    summary:
      "Design web and mobile products with our engineers, from early sketches to finished screens.",
    duties: [
      "Turn briefs into flows and prototypes",
      "Test ideas with real users",
      "Look after shared design components",
    ],
    requirements: [
      "A portfolio of released software",
      "Strong interface and interaction design",
      "Confidence explaining your choices",
    ],
  },
  {
    ...shared,
    slug: "software-product-manager",
    title: "Software product manager",
    team: "PRODUCT",
    salaryMin: 75000,
    salaryMax: 100000,
    summary:
      "Lead client projects and our own products, and keep each team working on what matters most.",
    duties: [
      "Agree goals and scope with clients",
      "Plan and prioritize the work",
      "Share progress clearly and often",
    ],
    requirements: [
      "Experience managing software products",
      "A good understanding of how software is built",
      "Clear, direct communication",
    ],
  },
];
