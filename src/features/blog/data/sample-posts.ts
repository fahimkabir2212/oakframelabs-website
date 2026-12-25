import type { BodyNode } from "./post-body";

const text = (value: string): BodyNode => ({ type: "text", text: value });
const p = (value: string): BodyNode => ({ type: "paragraph", content: [text(value)] });
const h2 = (value: string): BodyNode => ({
  type: "heading",
  attrs: { level: 2 },
  content: [text(value)],
});
const list = (items: string[]): BodyNode => ({
  type: "bulletList",
  content: items.map((item) => ({ type: "listItem", content: [p(item)] })),
});
const doc = (...content: BodyNode[]): BodyNode => ({ type: "doc", content });

const notice = p(
  "This is a sample post that shows how the blog looks. Change it or delete it in the admin panel.",
);

// Sample posts. npm run db:seed copies them to the database: on this computer they show on
// the blog, in any other database they are drafts, so that no sample ends up in search results.
export const samplePosts = [
  {
    slug: "sample-software-project-brief",
    title: "Sample post: What to put in a software project brief",
    summary:
      "Four things that help a development team understand your project from the first call.",
    topic: "Planning",
    body: doc(
      notice,
      h2("Start with the problem"),
      p(
        "Describe what is hard today and for whom. A list of features tells a team what to build, but not why, and the why is what helps them suggest something simpler.",
      ),
      h2("Say who will use it"),
      p(
        "Name the groups of people who will use the software and what each of them needs to get done. An office team at large screens and drivers on their phones need different products.",
      ),
      h2("List what has to connect"),
      p("Most projects depend on systems that are there already. Write down the ones you know of:"),
      list([
        "Where your data lives now",
        "Payment, email and login services",
        "Tools that other teams rely on",
      ]),
      h2("Be open about limits"),
      p(
        "Share the budget range, any fixed dates and who makes decisions. With these a team can tell you early what fits and what should wait for a later version.",
      ),
    ),
  },
  {
    slug: "sample-first-version",
    title: "Sample post: How to choose what goes into a first version",
    summary: "A simple way to cut a long list of features down to a product people can use.",
    topic: "Product",
    body: doc(
      notice,
      h2("Pick one task"),
      p(
        "A first version should let one group of people finish one important task from start to end. Everything that isn’t needed for that can wait.",
      ),
      h2("Sort the list"),
      p("Go through the features and put each into one of three groups:"),
      list([
        "Without it the task can’t be finished",
        "Someone can do it by hand for now",
        "Nice to have",
      ]),
      h2("Decide what you want to learn"),
      p(
        "Agree before the launch which question the first version should answer, and how you will see the answer. It makes the next decision much easier.",
      ),
    ),
  },
  {
    slug: "sample-web-or-mobile-app",
    title: "Sample post: Web app or mobile app?",
    summary: "The questions we would ask before choosing between a web platform and an app.",
    topic: "Planning",
    body: doc(
      notice,
      h2("When a web app is enough"),
      p(
        "A web app opens on any device from a link, needs no app store and is updated for everyone at once. It suits tools that people use at a desk or only now and then.",
      ),
      h2("When a mobile app is worth it"),
      list([
        "People use it many times a day",
        "It has to work without a connection",
        "It depends on the camera, location or notifications",
      ]),
      h2("When you are not sure"),
      p(
        "Start with a web app that works well on phones. What people do with it will show whether an app would pay off.",
      ),
    ),
  },
];
