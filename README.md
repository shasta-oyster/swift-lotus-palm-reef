# Big Booty Donuts

Static [Astro](https://astro.build) site rebuilt from a flat dump of the Shopify theme (HTML, CSS, photos, and brand fonts). Pages, copy, and images are the shop’s own. Checkout, accounts, and the live Toast menu are not reimplemented — ordering hands off to Toast, the delivery apps, or email.

## Develop

```bash
npm install
npm run dev
```

## Deploy

```bash
npm run build
```

The build writes a static site to `dist/`. Point any static host at that folder.

- **Vercel:** this repo includes `vercel.json` (`outputDirectory: dist`). Import the repo and deploy.
- **Netlify / Cloudflare Pages:** build command `npm run build`, publish directory `dist`.

No database and no server secrets. Contact, catering, careers, and wholesale forms open the visitor’s mail app (`orders@`, `jobs@`, `shipping@`, `info@`).
