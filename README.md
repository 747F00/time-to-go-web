This is a [Next.js](https://nextjs.org/) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/basic-features/font-optimization) to automatically optimize and load Inter, a custom Google Font.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your feedback and contributions are welcome!

## Deployment

The site is a static export published to GitHub Pages at <https://time-to-go.seheon.kr/>. The [Pages workflow](.github/workflows/pages.yml) builds and tests every pull request. Pushes to `main`, and manual runs on `main`, also deploy the artifact tested in that run.

To check the export locally, set `NEXT_PUBLIC_API_ENDPOINT` as in `.env.sample`, then run:

```bash
pnpm exec playwright install chromium # first time only
pnpm build:pages
pnpm test:e2e
```

### Repository settings

- **Settings > Pages**: the source is GitHub Actions and the custom domain is `time-to-go.seheon.kr`. Turn on **Enforce HTTPS** for the first release.
- **Settings > Environments > `github-pages`**: only `main` can deploy.
- **Actions secret `NEXT_PUBLIC_API_ENDPOINT`**: the API base URL for `main` builds. It is embedded in the public browser bundle, so it must not contain a credential. Pull requests use a placeholder.

To retry a failed release, run the Pages workflow manually on `main`.

### Known limitation

The site is published without waiting for the API. Place search and departure-time calculation fail until `NEXT_PUBLIC_API_ENDPOINT` points to an API that is public over HTTPS and accepts requests from `https://time-to-go.seheon.kr`.
