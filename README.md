# Jurists Law Associates

Single-page React 18, TypeScript, Vite, Tailwind CSS, and Framer Motion portfolio site.

## Development

```sh
npm install
npm run dev
npm run build
```

Edit site copy and contact details in `src/data/siteContent.ts`. Replace `src/assets/portrait-placeholder.svg` with the advocate's approved portrait when available.

Before deployment, replace `https://your-domain.example/` in `public/sitemap.xml` and `public/robots.txt` with the production domain. Deploy the project root to Vercel; `vercel.json` contains the SPA rewrite.
