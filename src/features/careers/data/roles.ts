export type Team = "Engineering" | "Design" | "Product";

export type Role = {
  /** The last part of the page's address: /careers/<id>. Keep it once the role is published. */
  id: string;
  title: string;
  team: Team;
  hours: string;
  location: string;
  salary: string;
  summary: string;
  duties: string[];
  requirements: string[];
};

export const teams: Team[] = ["Engineering", "Design", "Product"];

export const openApplication = "Open application";

// Sample roles with made-up salaries. Replace them with real openings before launch.
export const roles: Role[] = [
  {
    id: "full-stack-engineer",
    title: "Full-stack engineer",
    team: "Engineering",
    hours: "Full time",
    location: "Remote or hybrid",
    salary: "$70,000 – $95,000 a year",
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
    id: "mobile-app-developer",
    title: "Mobile app developer",
    team: "Engineering",
    hours: "Full time",
    location: "Remote or hybrid",
    salary: "$70,000 – $95,000 a year",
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
    id: "product-designer",
    title: "Product designer",
    team: "Design",
    hours: "Full time",
    location: "Remote or hybrid",
    salary: "$60,000 – $85,000 a year",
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
    id: "software-product-manager",
    title: "Software product manager",
    team: "Product",
    hours: "Full time",
    location: "Remote or hybrid",
    salary: "$75,000 – $100,000 a year",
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

export function findRole(id: string) {
  return roles.find((role) => role.id === id);
}
