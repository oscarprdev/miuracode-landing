# Miuracode

A small macOS app to work with coding agents on your projects, using the subscription you already have: Claude Code, Codex or Cursor.

- [Download for macOS](https://github.com/oscarprdev/miuracode-landing/releases/latest/download/Miuracode.dmg) (Apple Silicon and Intel, macOS 11 or later)
- [Website and docs](https://miuracode.com/)
- [All releases](https://github.com/oscarprdev/miuracode-landing/releases)
- [Report a problem](https://github.com/oscarprdev/miuracode-landing/issues)

The app is not notarized by Apple, so macOS blocks it the first time. See [how to open it](https://miuracode.com/docs/#install).

This repository holds the website, the docs and the releases. The app's source code is not here.

## Development

The site is built with [Astro](https://astro.build) as static files and served by Cloudflare Workers static assets. It needs the Node version in `.nvmrc`.

```sh
npm install
npm run dev      # local dev server
npm run check    # type check
npm run build    # output in dist/
npm run preview  # build and serve with Wrangler, as in production
```

## Deploy

```sh
npx wrangler login
npm run deploy
```

Canonical and social URLs come from `site` in `astro.config.mjs`. Override it for one build with `SITE_URL=https://example.com npm run deploy`.
