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
      styles/       Its CSS
      index.ts      What other features and routes may import
  shared/       Used by several features: header, footer, buttons, forms, styles, images.
```

Styles are loaded in order from `src/app/globals.css`. The colours are at the top
of `src/shared/styles/base.css`.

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
