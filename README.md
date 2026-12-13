# Nora's Personal Website

Personal website of **Nora** ([nora1018.com](https://nora1018.com)), built with Next.js 16 (Static Export), React 19, Tailwind CSS v4, Motion, and Material Design 3 purple-and-white aesthetics.

## Local Development

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build & Verify

```bash
pnpm typecheck
pnpm build
```

`pnpm build` exports the static site into `out/` (ready for Cloudflare Pages).

## Cloudflare Pages Deployment

- **Build command**: `pnpm build`
- **Build output directory**: `out`
- **Node.js version**: `22` (pinned via `.node-version`)

## Content & Rights

- Source code in `src/` is open for reference.
- Personal photographs (`public/avatar.jpg`, `public/gallery/`, `public/cooking/`) and original articles (`src/data/articles.ts`) belong to Nora and are not licensed for third-party redistribution.
- Project icons and previews under `public/projects/` belong to their respective open-source repositories ([Project-Lycoris/lycoris-map](https://github.com/Project-Lycoris/lycoris-map) and [Roboparty/human-humanoid-tools](https://github.com/Roboparty/human-humanoid-tools)).
