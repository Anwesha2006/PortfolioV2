# LATENT / Anwesha Baidya

Next.js App Router, strict TypeScript, static rendering, local Space Grotesk and global CSS. Tested with Node 22.20 and npm 10.9 on Windows.

## Local workflow

Run `npm ci`, then `npm run dev`. Use `npm run lint`, `npm run typecheck`, `npm run build` and `npm start` for production checks. With Edge installed and a server on port 3000, run `npm run qa` in another terminal. Set BASE to override the local origin. Review logged statuses, overflow, axe arrays, copy messages and screenshot files. The script simulates clipboard success and failure without changing your clipboard.

## Editing

Update verified facts, links and proposals in src/content/index.ts. Keep diagram text in src/app/diagram.tsx consistent with evidence. Edit introductory copy in src/app/page.tsx. The print layout in src/app/globals.css uses shared content from the same source. Recheck /resume in print preview and inspect extracted text before release. Never place the original resume, phone number or unapproved downloads in this project. Keep CONTENT_TODO.md local. No lab data or verified project repository URLs are available.

Color, typography and spacing tokens live in :root in src/app/globals.css. Signal geometry is illustrative and deterministic. Navigation stays visible across widths. CSS transitions require no motion preference.

## Hosting

After owner authorization, use Vercel's Next.js preset at the workspace root with npm ci and npm run build. Set SITE_URL to the approved HTTPS origin before building for social metadata. A local build otherwise warns about localhost. Add canonical URLs, sitemap and production indexing rules once the domain is confirmed. No runtime secrets required.

## Local audit

Headless Edge with Playwright, reduced motion, 320/360/390/768/1024/1440/1920 CSS pixels. All five pages returned 200 and the missing route returned 404. No page overflow flagged. Axe found no violations at 1920 on all routes and at 320 on home. No-JS main text was readable. Tested skip link focus, homepage tab sequence, work anchor, simulated clipboard states and A4 print export. Screenshots in qa-output are 390.png, 390full.png, 1440.png, 1440full.png and proxy.png. The local resume.pdf test export is private. Initial homepage encoded body sizes were 197499 bytes total including 144156 script bytes in the final Playwright load.

GitHub and both demo destinations returned 200. LinkedIn returned 999. Demo functionality, manual assistive technology, browser zoom, native clipboard permissions and field vitals remain unverified.

Lighthouse 12.8.2 mobile on local Edge scored 89 performance and 100 accessibility after moving the seeded illustration to public/signal.svg. Lab LCP 2.53 s, CLS 0, TBT 356 ms, total transfer 214726 bytes. Performance and LCP narrowly missed targets. See qa-output/final.json. Run node scripts/signal.mjs to regenerate contours and samples from the static registration grid. Lint, strict typecheck and production build passed.

## Hero motion

The animated field in src/app/field.tsx renders the curves and particles on a 2D canvas. It pauses offscreen and in hidden tabs. Use the keyboard-accessible Pause signal control to freeze the wave. Reduced motion and no-JS visitors see public/signal.svg. Headline lines, description, actions and metadata enter in sequence with CSS. Run node scripts/motion.mjs against the same BASE as the browser audit to check both motion preferences and keyboard pause/resume at 390 and 1440 pixels. The Lighthouse measurements above predate the animated hero.
