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

## Production deployment

Pull requests to `main` and `develop` run lint, tests, type checking, and a production Docker build with the local API endpoint from `.env.sample`. The PR job uses read-only repository access and skips GHCR login and deployment.

Pushes to `main` publish `ghcr.io/747f00/time-to-go-web` using `GITHUB_TOKEN` with `packages: write`. The deploy job passes the immutable image reference to the [v2 deploy action](https://github.com/seheon99/build-and-deploy/tree/v2.0.1), which connects to Fedora through Tailscale and waits for Docker Compose.

Configure these GitHub Actions inputs before merging:

- Secrets `NEXT_PUBLIC_API_ENDPOINT`, `SSH_HOST`, `SSH_USER`, `SSH_PRIVATE_KEY`, and `SSH_KNOWN_HOSTS`. The API endpoint is embedded in the browser bundle. `SSH_HOST` must name the server on the tailnet, and `SSH_KNOWN_HOSTS` must pin its host key.
- Variables `TAILSCALE_CLIENT_ID` and `TAILSCALE_AUDIENCE`. The federated identity needs the repository's `main` branch subject, `tag:ci-deploy`, and the `Auth Keys > Write` scope. The tag needs tailnet access to the Fedora SSH service.

The Fedora target is the `time-to-go-web` service in `/srv/apps/time-to-go/web/compose.yaml`. The service reads its image from `TIME_TO_GO_WEB_IMAGE`. Before first deployment, the adjacent `.env` must declare `TIME_TO_GO_WEB_IMAGE_DIGEST` above `TIME_TO_GO_WEB_IMAGE` and define `TIME_TO_GO_WEB_IMAGE` as `ghcr.io/747f00/time-to-go-web@${TIME_TO_GO_WEB_IMAGE_DIGEST}`. The v2 action updates the digest key before Compose resolves the full image reference. The SSH user needs write access to `.env`, Docker Compose access, and GHCR pull access. Configure a Compose healthcheck for the Web service so deployment waits for application health.

Sync the workflow changes from `main` into `develop` during cutover so both base branches pick up PR validation and retire the legacy workflow.

After authorized rollout and public edge setup, verify HTTP 200 at the production homepage and compare the running container's image digest with the digest published by the workflow. Track that verification in #35 and keep #32 open until production is verified.
