# Designocracy Next.js migration

The homepage is a server-rendered Next.js page built from reusable React components in `components/home` and `components/site`. Its title, metadata, schema, sections, interactive data attributes, CSS, and animation assets track the live site. Tailwind CSS 4 is configured with a `tw:` prefix and without Preflight so new utilities cannot override the existing visual system while the rest of the site is ported.

## Current structure

- `app/page.tsx`: homepage, metadata, schema, and browser animation scripts.
- `components/site`: reusable navigation, footer, mobile menu, dock, and other site pieces.
- `components/home`: twelve homepage sections and React rendered featured blog cards.
- `content/home-featured.json`: the current published article snapshot used by the homepage until the database backed blog is ported.
- `app/form/submit.php/route.ts`: Next.js form endpoint that keeps the existing client request URL and response shape.
- `app/[...slug]/route.ts`: temporary compatibility adapter for 115 inner HTML pages; these pages still need to be ported to React.
- `content/redirects.json`: 160 legacy redirects.
- `public`: existing visual assets and scripts. The private PHP files are excluded.

## Run locally

Install dependencies with `pnpm install`, then run `pnpm dev`. Build with `pnpm build`. Set `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`, `SMTP_FROM`, `SMTP_FROM_NAME`, and `SMTP_TO` in a private `.env.local` for form delivery. The local `.env.local` is ignored by Git.

## Before production replacement

The blog, article pages, analytics, admin portal, and remaining inner pages still depend on the compatibility layer or have not been ported. The homepage featured articles are a snapshot. The browser scripts powering animations are preserved from the original bundle and should be split into maintained modules as those interactions are refactored. The form rate limit currently lives in process memory; use a shared store for a multi-instance deployment. Configure SMTP for each deployed environment before testing real submissions. This is a QA preview, not a production replacement.
