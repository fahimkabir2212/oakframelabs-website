# Oakframe Labs website

Built with Next.js (App Router), React and TypeScript.

```bash
npm run dev     # work on the site at http://localhost:3000
npm run lint    # check the code
npm run build   # production build
npm run start   # serve the production build
```

## Folders

```
src/
  app/          Routes. Each page.tsx lays out the sections of its page.
  features/     One folder per area: home, work, products, careers, contact.
    <feature>/
      components/   The sections and parts it is made of
      data/         Its text and content
      styles/       Raw CSS, only where Tailwind does not fit
      index.ts      What other features and routes may import
  shared/       Used by several features: header, footer, buttons, forms, styles, images.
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
- `features/work/styles/stepped-frame.css`: pictures cut with the logo's stepped corner
- `features/products/styles/uptime.css`: uptime bars

## Job roles

Each role in `src/features/careers/data/roles.ts` gets its own page at `/careers/<id>`, a line
in the list on the careers page and an entry in the sitemap. The salaries there are made up.
"What we offer" is the same on every role page and comes from `offers` in `content.ts`.

## Search engines and shared links

- `src/shared/config/site.ts` has the live address, `url`. The sitemap, robots.txt, canonical
  links, structured data and share images all use it.
- Every `page.tsx` sets its title and description with `pageMetadata` and has an
  `opengraph-image.tsx` next to it, the picture shown when its link is shared.
- `src/app/sitemap.ts` lists the pages, and `src/app/robots.ts` makes robots.txt.
- The sample projects, products and roles are left out of the structured data
  (`src/shared/seo/structured-data.tsx`). Add them once they are real.

## Motion

- Wrap content in `Reveal` to fade it in on scroll. Cards that arrive together follow
  one after another.
- A new `page.tsx` starts with `PageHero`. Wrap everything below it in `PageTransition`.
- `ease-smooth` and `animate-rise` are tokens in `token.css`.
- Visitors who prefer reduced motion get a still site.

## Server and client components

Everything is a server component except these, which need the browser:

- `shared/components/site-nav.tsx`: mobile menu and current page
- `shared/components/form.tsx`: form submission message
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
2. Forms: set the addresses in `src/shared/config/forms.ts`. Until then the forms
   say that nothing was sent.
3. Replace the sample content in `features/work/data`, `features/products/data`,
   `features/careers/data` and `features/home/components/how-we-work.tsx`.
