# Shubham Bhorade — Developer Portfolio & Blog

A server first portfolio and journal built with the Next.js App Router. Content is authored in typed TypeScript modules, validated with Zod, and rendered without a database.

The portfolio features Shubham Bhorade, a BCA student and frontend developer in Pune. The featured projects link to his GitHub repositories. The blog entries are example notes prepared for this portfolio and can be edited in `src/content/posts.ts`.

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Bio, skills, selected projects, recent writing, contact link |
| `/projects` | Project index |
| `/projects/[slug]` | Static project detail pages |
| `/blog` | Searchable post index (`?q=`) |
| `/blog/[slug]` | Static article pages rendered from Markdown |

Project and post detail routes use `generateStaticParams`, so known slugs are prerendered at build time. Unknown slugs use the route group's custom `not-found.tsx`.

## Client Component boundaries

- `src/components/site-controls.tsx` contains the active navigation links, localStorage theme toggle, and GET search form. These need browser pathname, storage, and interaction APIs; keeping them together gives the site one shared interactive boundary.
- `src/app/(site)/blog/error.tsx` is the required error boundary and uses Next's retry callback. Next requires error boundaries to be Client Components.

Everything else is a Server Component. In particular, `src/lib/content.ts` imports `server-only`; filesystem and content validation code cannot enter the browser bundle. `react-markdown` renders post Markdown as React elements without enabling raw HTML.

## Content

- Add projects in `src/content/projects.ts`.
- Add posts in `src/content/posts.ts` using Markdown in the `body` field.
- `src/lib/content.ts` validates both collections with Zod when loaded and exports typed lookup helpers. Search input is trimmed and limited to 100 characters before filtering.

## Run locally

Requires Node.js 20.9 or newer.

```bash
pnpm install
pnpm dev
```

Then open `http://localhost:3000`.

## Checks

```bash
pnpm test
pnpm typecheck
pnpm lint
pnpm build
```

Vitest covers slug lookup, case insensitive search, and valid/invalid Zod content. The build prerenders all project and blog detail paths.

## Manual checklist

- [x] Load `/blog?q=JavaScript` directly; confirm the URL search filters posts.
- [x] Inspect `pnpm build` output for static project and blog detail routes.
- [ ] Toggle the theme, navigate between Work and Writing, and confirm the theme remains selected.
- [ ] Open `/projects/not-a-project` and `/blog/not-a-post`; confirm the custom 404 appears.
- [ ] Submit a search with surrounding spaces and verify it is trimmed.
- [ ] Confirm the blog loading skeleton and retry UI can be demonstrated under a delayed or failed request.

## Screenshots

Captures are included in `screenshots/`: `build-output.png`, `home.png`, `project.png`, and `blog-search.png`. The blog capture was taken from the direct `?q=JavaScript` URL.

![Build output](./screenshots/build-output.png)

![Home page](./screenshots/home.png)

![Project detail](./screenshots/project.png)

![Filtered blog](./screenshots/blog-search.png)

## Submission details

- **Project title:** Shubham Bhorade — Developer Portfolio & Blog
- **Description:** A server first Next.js portfolio and blog with typed, validated local content, prerendered detail routes, URL based search, and a persisted theme toggle.
- **GitHub repository:** [dev-portfolio-blog](https://github.com/shubhambhorade1/dev-portfolio-blog)
- **Live demo:** optional; deploy with Vercel or another Next.js host.
- **Demo video:** optional.
