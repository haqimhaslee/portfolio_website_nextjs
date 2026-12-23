# Portfolio Website

A personal portfolio and MDX blog built with Next.js 16, React 19, TypeScript, Tailwind CSS v4, Content Collections, Radix UI, and Motion — configured for deployment to **Cloudflare Workers** using [OpenNext](https://opennext.js.org/cloudflare).

## Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router)
- **UI:** [React 19](https://react.dev/), [Tailwind CSS v4](https://tailwindcss.com/), [Radix UI](https://www.radix-ui.com/), [Lucide Icons](https://lucide.dev/), [Motion](https://motion.dev/)
- **Content:** MDX blog via [Content Collections](https://www.content-collections.dev/) (`content/**/*.mdx`)
- **Syntax Highlighting:** Shiki, `rehype-pretty-code`, `remark-gfm`
- **Deployment:** [OpenNext for Cloudflare](https://opennext.js.org/cloudflare) (`@opennextjs/cloudflare` + `wrangler`)
- **Language:** TypeScript 5
- **Package Manager:** pnpm

## Prerequisites

- **Node.js** `>= 20.9.0`
- **pnpm** (install via `corepack enable` or `npm install -g pnpm`)
- **Git**
- A **Cloudflare account** (for deployment)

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
| `pnpm build` | Builds the Next.js production app |
| `pnpm start` | Runs the Next.js production build locally |
| `pnpm lint` | Runs ESLint across the project |
| `pnpm lint:fix` | Runs ESLint and automatically fixes issues |
| `pnpm cf:build` | Builds and adapts the app for Cloudflare Workers (`.open-next/`) |
| `pnpm preview` | Builds with OpenNext and previews locally in the Cloudflare Workers runtime |
| `pnpm deploy` | Builds with OpenNext and deploys to Cloudflare Workers |
| `pnpm upload` | Builds with OpenNext and uploads a version without immediate promotion |
| `pnpm cf-typegen` | Generates Cloudflare environment TypeScript types |

No environment variables are required by default.

## Cloudflare Configuration Files

- [`wrangler.jsonc`](./wrangler.jsonc) — Worker name, entrypoint (`.open-next/worker.js`), `nodejs_compat` & `global_fetch_strictly_public` flags, static assets binding (`.open-next/assets`), and observability
- [`open-next.config.ts`](./open-next.config.ts) — OpenNext Cloudflare adapter configuration
- [`next.config.mjs`](./next.config.mjs) — Initializes `initOpenNextCloudflareForDev()` alongside `withContentCollections`
- [`public/_headers`](./public/_headers) — Security headers for static assets served by Cloudflare
- [`pnpm-workspace.yaml`](./pnpm-workspace.yaml) — Allows required build scripts (`esbuild`, `sharp`, `unrs-resolver`, `workerd`)
- [`.node-version`](./.node-version) — Pins the build-time Node.js version (`22`) for Cloudflare Workers Builds

## Customization

- **Profile, work, education, projects, skills, and links:** Edit [`src/data/resume.tsx`](./src/data/resume.tsx). Update `DATA.url` to your deployed domain (e.g. `https://portfolio-website-nextjs.<your-subdomain>.workers.dev` or your custom domain) so canonical metadata and Open Graph image URLs resolve properly.
- **Blog posts:** Add or edit `.mdx` files inside [`content/`](./content/). Frontmatter schema in [`content-collections.ts`](./content-collections.ts):
  - Required: `title`, `publishedAt`, `summary`
  - Optional: `updatedAt`, `author`, `image`
- **Static assets:** Place images and files inside [`public/`](./public/).

## Push to GitHub

Review your changes, commit them, and push to `main`:

```bash
git status
git add .
git commit -m "Configure OpenNext for Cloudflare deployment"
git push origin main
```

## Deploy to Cloudflare

### Option A: Automatic deploys via GitHub (recommended)

1. Go to **Cloudflare Dashboard → Workers & Pages → Create → Import a repository**.
2. Connect GitHub and select `haqimhaslee/portfolio_website_nextjs` (branch: `main`).
3. Configure the build settings:
   - **Build command:** `pnpm cf:build`
   - **Deploy command:** `npx wrangler deploy`
   - Node.js `22` is picked up automatically from [`.node-version`](./.node-version) (you can override it with a `NODE_VERSION` build variable if needed).
4. Click **Save and Deploy**. Every push to `main` will automatically build and deploy.

### Option B: Deploy from your terminal

1. Authenticate Wrangler once:

   ```bash
   pnpm exec wrangler login
   ```

2. Build and deploy:

   ```bash
   pnpm deploy
   ```

To preview the Cloudflare Workers bundle locally before deploying:

```bash
pnpm preview
```

## Troubleshooting

- **Wrong Open Graph image or canonical URLs:** Update `DATA.url` in [`src/data/resume.tsx`](./src/data/resume.tsx) to your production domain.
- **Node.js version error on Cloudflare:** Set `NODE_VERSION=20` or `NODE_VERSION=22` in your Worker's build settings.
- **Open Graph `edge` runtime warning:** Next.js 16 prints a deprecation warning for `export const runtime = "edge"` in the three `opengraph-image.tsx` files (`src/app/`, `src/app/blog/`, and `src/app/blog/[slug]/`). If you migrate those files to the Node.js runtime later, switch their `fetch(new URL(..., import.meta.url))` font loads to `fs.readFile`.
- **Renaming the Worker:** If you change `"name"` in [`wrangler.jsonc`](./wrangler.jsonc), update `"service"` under `"services"` (`WORKER_SELF_REFERENCE`) to match.

## License

Licensed under the [MIT License](./LICENSE).
