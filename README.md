# Portfolio Website

A personal portfolio and MDX blog built with Next.js 16, React 19, TypeScript, Tailwind CSS v4, Content Collections, Radix UI, and Motion.

## Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router)
- **UI:** [React 19](https://react.dev/), [Tailwind CSS v4](https://tailwindcss.com/), [Radix UI](https://www.radix-ui.com/), [Lucide Icons](https://lucide.dev/), [Motion](https://motion.dev/)
- **Content:** MDX blog via [Content Collections](https://www.content-collections.dev/) (`content/**/*.mdx`)
- **Syntax Highlighting:** Shiki, `rehype-pretty-code`, `remark-gfm`
- **Language:** TypeScript 5
- **Package Manager:** pnpm

## Prerequisites

- **Node.js** `>= 20.9.0` (Next.js 16 requirement; note that `package.json` currently declares `>= 18.0.0`)
- **pnpm** (install via `corepack enable` or `npm install -g pnpm`)
- **Git**

## Local Setup

### 1. Clone the repository

```bash
git clone https://github.com/haqimhaslee/portfolio_website_nextjs.git
cd portfolio_website_nextjs
```

### 2. Install dependencies

```bash
pnpm install
```

### 3. Run the development server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. Changes hot-reload automatically.

## Available Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Starts the local Next.js development server |
| `pnpm build` | Creates an optimized production build |
| `pnpm start` | Runs the built app locally on a Node.js server |
| `pnpm lint` | Runs ESLint across the project |
| `pnpm lint:fix` | Runs ESLint and automatically fixes issues |

## Production Build Check

Before pushing to GitHub or deploying, verify the app lints and builds cleanly:

```bash
pnpm lint
pnpm build
pnpm start
```

No environment variables are required by default.

## Customization

- **Profile, work, education, projects, skills, and links:** Edit [`src/data/resume.tsx`](./src/data/resume.tsx). Be sure to update `DATA.url` to your deployed domain so metadata and Open Graph image URLs resolve properly.
- **Blog posts:** Add or edit `.mdx` files inside [`content/`](./content/). Required frontmatter (validated in [`content-collections.ts`](./content-collections.ts)):
  - `title`
  - `publishedAt`
  - `summary`
  - Optional: `updatedAt`, `author`, `image`
- **Static assets:** Place images and files inside [`public/`](./public/).

## Push to GitHub

Review your changes, commit them, and push to the `main` branch:

```bash
git status
git add .
git commit -m "Update portfolio and README"
git push origin main
```

## Deploying to Cloudflare

> **Important:** Out of the box, this repository is **not** yet configured for static export (`output: "export"`) or a Cloudflare adapter. It currently includes:
> - `async headers()` in [`next.config.mjs`](./next.config.mjs)
> - Dynamic `searchParams` pagination in [`src/app/blog/page.tsx`](./src/app/blog/page.tsx)
> - Edge runtime Open Graph image generators (`opengraph-image.tsx` under `src/app/`, `src/app/blog/`, and `src/app/blog/[slug]/`)
>
> Choose one of the two deployment approaches below before deploying.

### Option 1: Static Export on Cloudflare Pages

Use this if you want a pure static site hosted on **Cloudflare Pages** with no server runtime.

1. **Update [`next.config.mjs`](./next.config.mjs):**
   - Add `output: "export"` and `images: { unoptimized: true }`.
   - Remove `async headers()` from `next.config.mjs` and move those security headers into a `public/_headers` file:

     ```text
     /*
       X-Content-Type-Options: nosniff
       X-Frame-Options: DENY
       Referrer-Policy: strict-origin-when-cross-origin
       Permissions-Policy: camera=(), microphone=(), geolocation=()
     ```

2. **Make routes static-export compatible:**
   - Refactor [`src/app/blog/page.tsx`](./src/app/blog/page.tsx) so it does not rely on server-side `searchParams` (for example, switch to client-side pagination or static page routes).
   - Remove `export const runtime = "edge"` from the `opengraph-image.tsx` files and either add `export const dynamic = "force-static"` (with local font/image loading) or replace them with static PNG files.

3. **Connect GitHub to Cloudflare Pages:**
   - Go to **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**.
   - Select `haqimhaslee/portfolio_website_nextjs` and branch `main`.
   - Configure the build settings:
     - **Framework preset:** Next.js (Static HTML Export)
     - **Build command:** `pnpm build`
     - **Build output directory:** `out`
   - Add an environment variable:
     - `NODE_VERSION` = `20` (or `22`)
   - Click **Save and Deploy**. Every push to `main` will trigger a new deployment.

### Option 2: OpenNext on Cloudflare Workers (Recommended for Next.js 16)

For full Next.js 16 App Router support (dynamic `searchParams`, Open Graph image routes, and `headers()`), Cloudflare recommends [`@opennextjs/cloudflare`](https://opennext.js.org/cloudflare) instead of the deprecated `@cloudflare/next-on-pages` adapter.

1. **Run the migration CLI** (or install `@opennextjs/cloudflare` and `wrangler` manually):

   ```bash
   pnpm dlx @opennextjs/cloudflare migrate
   ```

2. **Confirm `wrangler.jsonc` includes `nodejs_compat` and points to `.open-next/worker.js` and `.open-next/assets`.**

3. **Preview and deploy:**

   ```bash
   pnpm run preview
   pnpm run deploy
   ```

   You can also connect your GitHub repository in **Cloudflare Dashboard → Workers & Pages** so pushes to `main` deploy automatically.

## Troubleshooting

- **`pnpm` build script warning (`esbuild`, `sharp`, `unrs-resolver`):** Check [`pnpm-workspace.yaml`](./pnpm-workspace.yaml) and allow only the build scripts you trust (for example, run `pnpm approve-builds` locally).
- **Build fails with unsupported Node.js version:** Set `NODE_VERSION=20` or `NODE_VERSION=22` in your Cloudflare build environment variables and use Node.js `>= 20.9.0` locally.
- **Wrong Open Graph image or canonical URLs:** Update `DATA.url` in [`src/data/resume.tsx`](./src/data/resume.tsx) to your production domain (e.g. `https://your-site.pages.dev` or your custom domain).

## License

Licensed under the [MIT License](./LICENSE).
