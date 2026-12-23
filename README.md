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
- `shared/styles/select.css`: the arrow of select fields
- `shared/styles/glow.css`: the animated gradient of the page headers
- `features/home/styles/design-art.css`: dotted canvas and selection handles
- `features/work/styles/stepped-frame.css`: pictures cut with the logo's stepped corner
- `features/products/styles/uptime.css`: uptime bars

## Server and client components

Everything is a server component except these, which need the browser:

- `shared/components/site-nav.tsx`: mobile menu and current page
- `shared/components/form.tsx`: form submission message
- `features/careers/components/role-filter.tsx`: filter roles by team
- `features/careers/components/chosen-role.tsx`: "Apply for this role" fills in the form
- `features/contact/components/topic-select.tsx`: "Ask for a demo" fills in the form

## Before launch

1. Forms: set the addresses in `src/shared/config/forms.ts`. Until then the forms
   say that nothing was sent.
2. Replace the sample content in `features/work/data`, `features/products/data`,
   `features/careers/data` and `features/home/components/how-we-work.tsx`.
