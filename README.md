# LATENT / Anwesha Baidya

Next.js App Router, strict TypeScript, static rendering, local Space Grotesk and global CSS. Tested with Node 22.20 and npm 10.9 on Windows.

## Local workflow

Run `npm ci`, then `npm run dev`. Use `npm run lint`, `npm run typecheck`, `npm run build` and `npm start` for production checks. With Edge installed and a server on port 3000, run `npm run qa` in another terminal. Set BASE to override the local origin. Review logged statuses, overflow, axe arrays, copy messages and screenshot files. The script simulates clipboard success and failure without changing your clipboard.

## Editing

Update verified facts, links and proposals in src/content/index.ts. Keep diagram text in src/app/diagram.tsx consistent with evidence. Edit introductory copy in src/app/page.tsx. The print layout in src/app/globals.css uses shared content from the same source. Recheck /resume in print preview and inspect extracted text before release. Never place the original resume, phone number or unapproved downloads in this project. Keep CONTENT_TODO.md local. No lab data or verified project repository URLs are available.

Color, typography and spacing tokens live in :root in src/app/globals.css. Signal geometry is illustrative and deterministic. Navigation stays visible across widths. CSS transitions require no motion preference.

## Hosting

After owner authorization, use Vercel's Next.js preset at the workspace root with npm ci and npm run build. Set SITE_URL to the approved HTTPS origin before building for social metadata. A local build otherwise warns about localhost. Add canonical URLs, sitemap and production indexing rules once the domain is confirmed. No runtime secrets required.

## Visual review

Open qa-output/comparison.html locally to compare the original and production captures at 1440, 1280, 768 and 390 pixels. Draft and pass1/pass2 images document intermediate decisions. These captures predate the restoration of the alternating work rows. The homepage and case studies now share animated conceptual diagrams with replay controls. The two original demo captures remain available as assets.

Run node scripts/signal.mjs to regenerate the static signal study. Use node scripts/work-motion.mjs to check case study playback, and node scripts/scroll.mjs to check navigation. Both use BASE. Run node scripts/hero-motion.mjs to check the staggered entrance, canvas motion, keyboard controls and static reduced-motion fallback. The signal pauses outside the viewport and in hidden tabs. Previous Lighthouse reports predate this redesign.

## Navigation

PortfolioLink uses Next.js links with automatic destination scrolling disabled. ScrollManager moves to the requested section or page top on explicit navigation. Wheel and touch remain native. Reduced motion skips interpolation. Run node scripts/scroll.mjs against BASE to verify mobile and desktop destinations.

