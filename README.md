# Oakframe Labs website

Built with Next.js (App Router), React and TypeScript.

```bash
npm run dev     # work on the site at http://localhost:3000
npm run lint    # check the code
npm run build   # production build
npm run start   # serve the production build
```

## Database and email

PostgreSQL holds the data, through Prisma. Resend sends the emails. Copy `.env.example` to
`.env.local` and fill it in, then:

```bash
npm run db:setup    # make or update all tables
npm run db:seed     # sample content for empty tables, the blog posts and the first admin
npm run db:seed:posts  # only the blog posts
npm run db:migrate  # after a change in prisma/schema.prisma: write a new migration
npm run db:studio   # look at the data in the browser
npm run admin:create  # make another admin: asks for name, email and password
```

On the live site, emails go through Upstash QStash: the site hands it each email, and it
calls `/api/emails/send` to send it, again later if that fails. It calls the address in
`shared/config/site.ts`. Without `QSTASH_TOKEN` an email goes out directly, once.

All emails share one design, `shared/server/email-template.ts`, which also makes the plain text
version. An email lists its parts (text, code, button, details, message) where it is sent. Its
pictures are in `public/email` and load from the live site, so they show once that is deployed.

## Admin panel

`/admin` is for admins, the first made by `npm run db:seed` from `ADMIN_*` in
`.env.local`, others on its Team page or by `npm run admin:create`. On the Team page they
get a generated password by email, which they have to change when they first sign in.

Admins read what came in through the forms, and change the projects, products, jobs,
blog posts and the footer of the site. A change is on the site at once. Without `DATABASE_URL` the site shows the sample content instead.

The panel is built with [shadcn/ui](https://ui.shadcn.com), and is a root layout of its own:
its styles are in `src/app/admin/admin.css`, apart from those of the website. The components
are in `src/shared/ui`. Add another with `npx shadcn@latest add <name>`, which follows
`components.json`. A table keeps its search, filter, order and page in the address
(`features/admin/table-view.ts`), and `features/admin/components/data-table.tsx` draws it.

The size and shape of pictures are in `shared/config/picture-shapes.ts`: for the boxes on the
site, the hints under the fields and the checks before an upload.

## APIs

Each takes a form or JSON. Mistakes come back as `{ error, code?, fields? }`.

| Address | Fields |
| --- | --- |
| `POST /api/contact` | name, email, phone, company?, topic, message |
| `POST /api/demo` | name, email, phone, company?, product, message |
| `POST /api/applications` | name, email, role, link?, why, resume (file) |
| `POST /api/auth/login` | email, password |
| `POST /api/auth/refresh` | none: swaps the refresh token for new tokens |
| `POST /api/auth/logout` | none |
| `GET /api/auth/me` | none: who is signed in |
| `POST /api/auth/resend-code` | email: sends a code to confirm the address |
| `POST /api/auth/verify-email` | email, code |
| `POST /api/auth/forgot-password` | email: sends a code for a new password |
| `POST /api/auth/change-password` | email, password (the generated one), newPassword |
| `POST /api/auth/reset-password` | email, code, password |
| `POST /api/admin/content/<kind>` | adds a project, product, job or blog post (`projects`, `products`, `jobs`, `posts`) |
| `PUT, DELETE /api/admin/content/<kind>/<id>` | replaces all its fields, or deletes it |
| `PATCH, DELETE /api/admin/entries/<kind>/<id>` | status, notes (`messages`, `demos`, `applications`) |
| `POST /api/emails/send` | only for QStash: an email from the queue |
| `POST /api/admin/team` | name, email: adds an admin and emails a generated password |
| `DELETE /api/admin/team/<id>` | none: removes an admin |
| `POST /api/admin/team/<id>/invitation` | none: emails a new generated password |
| `GET /api/admin/resumes/<id>` | none: opens the resume of an application |
| `PUT /api/admin/footer` | replaces the footer: heading, buttonLabel, buttonHref, email?, groups, socials |
| `POST /api/admin/images` | use (`posts`, `projects`, `products` or `text`), image (file) |

The tokens are in cookies that scripts on the page can't read. The access token works for
15 minutes, a sign-in for 30 days. An API for admins is wrapped in `adminRoute`.
`src/proxy.ts` sends signed-out visitors of `/admin` to the sign-in page before anything loads.

## Folders

```
src/
  app/          Routes. Each page.tsx lays out the sections of its page.
  features/     One folder per area: home, work, products, blog, careers, contact.
    <feature>/
      components/   The sections and parts it is made of
      data/         Its text and content
      server/       What its APIs do: checks, database, emails
      styles/       Raw CSS, only where Tailwind does not fit
      index.ts      What other features and routes may import
  scripts/      Commands to run by hand.
  shared/       Used by several features: header, footer, buttons, forms, styles, images.
    ui/           Components of shadcn/ui, only for the admin panel.
```

## Styling

Tailwind is the default. Global colours, text sizes, fonts, spacing and screen sizes
are tokens in `src/shared/styles/token.css`. Each token becomes Tailwind classes:
`--color-ink` gives `bg-ink` and `text-ink`, `--text-h1` gives `text-h1`.

Raw CSS is kept for these parts only:

- `shared/styles/base.css`: defaults for headings, paragraphs and focus outlines
- `shared/styles/select.css`: the dropdown of select fields
- `shared/styles/glow.css`: the animated gradient of the page headers
- `shared/styles/page-transition.css`: the transition between pages
- `shared/styles/scrollbar.css`: the thin scrollbar
- `features/home/styles/design-art.css`: dotted canvas and selection handles
- `features/home/styles/art-motion.css`: the animations inside the service tiles
- `features/home/styles/step-stack.css`: the cards of "How we work" that stack up
- `features/work/styles/stepped-frame.css`: pictures cut with the logo's stepped corner
- `features/products/styles/uptime.css`: uptime bars

## Job roles

Each role in `src/features/careers/data/roles.ts` gets its own page at `/careers/<id>`, a line
in the list on the careers page and an entry in the sitemap. The salaries there are made up.
"What we offer" is the same on every role page and comes from `offers` in `content.ts`.

## Blog

Posts are written on the "Blog posts" page of the admin panel, and show at `/blog` and
`/blog/<slug>` once they are published. A draft has a preview for admins at
`/admin/preview/<id>`. The three newest are on the home page too.

The text comes from a [Tiptap](https://tiptap.dev) editor and is kept as data, not as HTML.
`features/blog/data/post-body.ts` lists the parts it can have, `server/body-schema.ts` checks
them and `components/post-body.tsx` draws them. For a new part, change these three and
`features/admin/components/rich-text-field.tsx`.

The first posts are Markdown files in `src/scripts/posts`. `npm run db:seed:posts` adds those that
are not in the database yet, as drafts without a cover. Posts that are there stay as they are.

If the address of a published post changes, the old one leads to the new one. Pictures that
are taken out of a text stay on Cloudinary.

## Footer

Its texts, columns of links and social profiles are changed on the "Footer" page of the admin
panel. Until it is saved there, the site shows `defaultFooter` in `shared/config/footer.ts`.
The pages keep it like their own content: they stay static, and show a change at once after
it is saved. For another social network, add it to `networks` in that file and draw its icon
in `shared/components/social-icon.tsx`.

## Search engines and shared links

- `src/shared/config/site.ts` has the live address, `url`. The sitemap, robots.txt, canonical
  links, structured data and share images all use it.
- Every `page.tsx` sets its title and description with `pageMetadata` and has an
  `opengraph-image.tsx` next to it, the picture shown when its link is shared.
- `src/app/sitemap.ts` lists the pages, and `src/app/robots.ts` makes robots.txt.
- Each post has `BlogPosting` data, its own share image, and a place in the sitemap and in the
  RSS feed at `/blog/rss.xml`. Its search title and description can be set in the panel.
- The sample projects, products and roles are left out of the structured data
  (`src/shared/seo/structured-data.tsx`). Add them once they are real.

## Motion

- Wrap content in `Reveal` to fade it in on scroll. Cards that arrive together follow
  one after another.
- A new `page.tsx` starts with `PageHero`. Wrap everything below it in `PageTransition`.
- `ease-smooth` and `animate-rise` are tokens in `token.css`.
- Visitors who prefer reduced motion get a still site.

## Server and client components

On the website everything is a server component except these, which need the browser:

- `shared/components/site-nav.tsx`: mobile menu and current page
- `shared/components/form.tsx`: sends a form, and says so in a toast
- `shared/components/checked-form.tsx` and `fields.tsx`: check the fields, and show what is
  wrong under them. `field-problem.ts` has the rules
- `shared/components/submit-button.tsx`: says when a form is being sent
- `shared/components/toasts.tsx`: messages in the corner, with Sonner: `showToast("Saved.")`
- `shared/components/file-field.tsx`: the chosen file, and checks of its type and size
- `shared/components/modal.tsx`: a button and the modal it opens, such as the application and demo forms
- `shared/components/smooth-scroll.tsx`: smooth wheel scrolling, with Lenis
- `shared/components/scrollbar.tsx`: the thin scrollbar over the page
- `shared/components/reveal.tsx`: fades content in as it scrolls into view
- `shared/components/animated-gradient.tsx`: keeps the gradient running between pages
- `features/home/components/services/tile-stage.tsx`: plays the picture of a service tile
- `features/careers/components/role-filter.tsx`: filter roles by team

## Before launch

1. Address: change `url` in `src/shared/config/site.ts` when the site gets its own domain.
2. Server: give the site a hosted database and the settings in `.env.example`.
   Without them the forms say that something went wrong.
3. Replace the sample content in `features/work/data`, `features/products/data`,
   `features/careers/data` and `features/home/components/process/how-we-work.tsx`. Projects,
   products and jobs are changed in the admin panel once there is a database.
