# MASTER PROMPT — Portfolio Overhaul (kunjgupta.com)

Paste this whole thing into Antigravity IDE as one task. The codebase is Next.js (App Router). Do not scaffold a new project — work inside the existing repo structure. Read the current `app/`, `components/`, and `public/` directories first before making changes so you match existing conventions (component patterns, Tailwind config, fonts).

---

## 0. CONTEXT — read before doing anything

Current site sections: Hero, Projects (Echo, AceATS, Obsidian, Tripix), Skills, Contact.
Stack visible on site: React/Next.js, TypeScript, Tailwind CSS, Node.js, MongoDB, Socket.io, WebRTC, JWT, Vercel.

Do a full audit of the existing codebase structure first (component tree, styling approach, existing animation libraries if any, current routing) and tell me what you find before making sweeping structural changes. Do not blow away working code — refactor incrementally, verify each section builds and renders correctly before moving to the next.

---

## 1. ADD NEW PROJECT — "Atelier"

Add a new project card titled **Atelier** to the Projects section, positioned first (most recent/most impressive work).

- **Description**: Full-stack custom apparel e-commerce platform with a live design editor — customers design their own T-shirts and place custom orders end-to-end.
- **Tech stack tags**: Next.js, TypeScript, Prisma, Supabase, Clerk, Konva.js, Razorpay, Cloudinary
- **Links**: GitHub — `https://github.com/KunjGupta2006/theme-store` | Live — (use the deployed Vercel URL; ask me if you don't have it, don't fabricate one)
- Keep the exact same card component/structure as the other four projects — reuse the existing `ProjectCard` component, just pass new props. Do not create a one-off custom card for this project.

---

## 2. FIX MOUSE POINTER SENSITIVITY

There's a custom cursor/pointer effect on the site that's currently too sensitive/jittery. Locate the custom cursor implementation (likely a `Cursor.tsx` or similar component using `mousemove` listeners, possibly with a spring/lerp animation via Framer Motion).

Fix by:
- Adding proper interpolation/damping (use `framer-motion`'s `useSpring` with a **stiffness of ~150-300 and damping of ~20-30** instead of directly binding to raw mouse coordinates) so the cursor trails smoothly instead of snapping.
- Throttling the `mousemove` event handler (via `requestAnimationFrame`, not `setTimeout`) so it's not firing/re-rendering on every single pixel of movement.
- Test on both trackpad and mouse input — trackpad tends to send many more events, so make sure it's not overreacting there specifically.
- Ensure the custom cursor is **disabled entirely on touch devices** (check `window.matchMedia('(pointer: coarse)')`) since it makes no sense on mobile/tablet.

---

## 3. PROJECT PREVIEW ON HOVER

When hovering over a project name/title, show a live preview animation — this should feel premium, not gimmicky.

Implementation approach:
- Use **Framer Motion's `AnimatePresence`** to mount/unmount a preview card near the cursor or docked beside the project list.
- Preview should show: a screenshot/mockup image of the project (static image is fine, doesn't need to be a live iframe — live iframes hurt performance), the tech stack pills, and a one-line tagline, animating in with a subtle scale + fade + slight vertical offset (e.g., `initial={{ opacity: 0, y: 10, scale: 0.96 }}` → `animate={{ opacity: 1, y: 0, scale: 1 }}`, spring transition).
- Preview should follow cursor position with a slight lag (same spring damping approach as the cursor fix above) OR be pinned to one side of the project list — pick whichever fits the existing layout better, use your judgment on the audit from Step 0.
- On mobile/tablet (no hover capability), this feature should gracefully not trigger — tapping the project should just navigate to the live link or expand inline instead.
- Preview images go in `/public/projects/` — for each project (Atelier, Echo, AceATS, Obsidian, Tripix) either use an existing screenshot if one exists in the repo, or generate a placeholder-quality screenshot instruction and flag it to me so I can supply real screenshots afterward. Do not skip this — flag missing assets explicitly rather than silently leaving broken image tags.

---

## 4. RESUME PREVIEW + DOWNLOAD

Add a "Resume" button/section (near the Hero or Contact section — your call based on layout).

Requirements:
- Support **both** a locally hosted PDF and a Google Drive fallback:
  - Primary: place resume PDF at `/public/assets/resume.pdf`. Reference it via a `NEXT_PUBLIC_RESUME_PATH` env var or a constant in a config file, not hardcoded inline, so I can swap the file without touching component code.
  - Fallback: if the local file 404s or isn't present, fall back to a Google Drive direct-view link (I'll supply the exact Drive file ID — use a placeholder constant `RESUME_DRIVE_FALLBACK_URL` for now).
- **Preview**: clicking "Preview" opens the PDF in an embedded modal/lightbox using an `<iframe>` or `<embed>` pointing to the PDF (for local) — don't force a full navigation away from the portfolio.
- **Download**: a separate explicit "Download Resume" button that triggers a direct download (use an `<a>` tag with the `download` attribute pointing at the local PDF path — Drive links can't force a download attribute the same way, so if it's the Drive fallback, this button should instead open Drive in a new tab with a small "opens in Google Drive" label).
- Style both buttons consistently with the existing button/CTA components already used for "Get in touch" etc. — reuse existing button variants, don't introduce a new button style.

---

## 5. LAYOUT / VISUAL UPGRADE — professional + creative, with transitions & animations

Goals: still clean and senior-portfolio-appropriate, not flashy/gimmicky. Motion should feel intentional and subtle, never distracting from content.

Specific asks:
- **Scroll-triggered reveal animations**: sections (Projects, Skills, Contact) should fade/slide in as they enter viewport. Use `framer-motion`'s `whileInView` with `viewport={{ once: true, margin: "-100px" }}` so it triggers once, not on every scroll pass.
- **Page transition on load**: a brief, tasteful entrance animation for the Hero section (staggered text reveal for the heading, e.g. word-by-word or line-by-line fade+slide using `staggerChildren`).
- **Micro-interactions**: buttons and links should have subtle hover states (scale 1.02–1.05, or an underline/border animation) — nothing bouncy or cartoonish.
- **Section transitions**: consider adding subtle background gradient shifts or a fixed/parallax-light background element between sections so scrolling doesn't feel like flat stacked divs — but keep this VERY subtle, don't tank performance for it (see Step 6).
- **Typography and spacing pass**: audit current heading hierarchy, line-height, and section padding/margins for consistency. Increase visual breathing room where sections currently feel cramped.
- Do **not** introduce a new component library (no MUI, no Chakra) — stay within Tailwind + Framer Motion + existing setup to avoid bloating the bundle.

---

## 6. LIGHTHOUSE PERFORMANCE

Run a Lighthouse audit (mentally reason through this even if you can't run the literal Chrome tool) and address the standard culprits:

- **Images**: convert all project screenshots/assets to `next/image` component usage with proper `width`/`height` and `priority` only on above-the-fold images. Serve WebP/AVIF where possible.
- **Fonts**: if using Google Fonts, load via `next/font` (not a `<link>` tag) to eliminate render-blocking font requests and layout shift.
- **JS bundle**: audit for any unused imports, especially from Framer Motion (import only what's used: `motion`, `AnimatePresence`, `useSpring` — not the whole library). Lazy-load the resume preview modal and project-hover-preview component using `next/dynamic` with `ssr: false` since they're not needed on initial paint.
- **CLS (Cumulative Layout Shift)**: make sure all images/preview cards reserve their space (explicit width/height or aspect-ratio CSS) so nothing jumps in as it loads.
- **Third-party scripts**: analytics (see Step 8) should load with `next/script`'s `strategy="afterInteractive"` or `"lazyOnload"`, never blocking initial render.
- Target: Performance 90+, Accessibility 95+, Best Practices 95+, SEO 100 on mobile Lighthouse.

---

## 7. RESPONSIVENESS

Full audit across three breakpoints minimum: mobile (375px–428px), tablet (768px–1024px), desktop (1280px+). Use Tailwind's responsive prefixes (`sm:`, `md:`, `lg:`, `xl:`) consistently — don't hardcode pixel breakpoints.

Specifically verify:
- Custom cursor is disabled on touch devices (tie this to the Step 2 fix).
- Project hover-preview degrades to tap-to-expand or tap-to-navigate on mobile/tablet.
- Nav becomes a mobile-friendly hamburger/menu below `md:` if it isn't already.
- Text sizes scale down appropriately (use `clamp()` in Tailwind config or responsive text classes) — no horizontal scroll or overflow on any screen size.
- Touch targets (buttons, links) are minimum 44x44px on mobile per accessibility guidelines.

---

## 8. SEO + ANALYTICS

### SEO
- Add/complete `metadata` export in `app/layout.tsx` (Next.js App Router metadata API): proper `title`, `description`, `keywords`, `openGraph` (with a real OG image at `/public/og-image.png` — 1200x630px, generate instructions for this if the image doesn't exist yet), and `twitter` card metadata.
- Add a `sitemap.xml` (Next.js supports this natively via `app/sitemap.ts`) and `robots.txt` (via `app/robots.ts`).
- Add JSON-LD structured data (`Person` schema) in the layout with your name, job title, sameAs links (GitHub, LinkedIn), for rich search results.
- Ensure semantic HTML: proper heading hierarchy (one `h1`, then `h2`s for section headers, not skipping levels), `alt` text on every image, descriptive link text (not "click here").
- Canonical URL tag pointing to `https://www.kunjgupta.com`.

### Analytics (to know who's viewing)
- Add **Vercel Analytics** (`@vercel/analytics` package — since the site's likely already on Vercel, this is a one-line integration and gives pageview + visitor data in the Vercel dashboard, zero cost on hobby tier).
- Additionally add **Google Analytics 4** via `next/script` for more detailed visitor behavior (traffic sources, geography, session duration) — I'll supply the GA4 Measurement ID, use `NEXT_PUBLIC_GA_ID` env var.
- Optionally mention (but don't implement unless I confirm) **Vercel Speed Insights** (`@vercel/speed-insights`) for real-user performance monitoring alongside Lighthouse's lab data.
- Do NOT add any analytics tool that requires a cookie consent banner complexity beyond what GA4 already needs — keep it lightweight, this is a portfolio not an e-commerce site.

---

## EXECUTION ORDER

Work in this order so each step is independently testable:
1. Audit + report findings (Step 0)
2. New project card (Step 1) — low risk, verify existing patterns work
3. Cursor fix (Step 2) — isolated component
4. Resume feature (Step 4) — isolated addition
5. Hover preview (Step 3) — depends on having project data/assets structured
6. Layout/animation pass (Step 5) — broadest change, do last among visual work
7. Responsiveness audit (Step 7) — verify everything from steps 1-6 together
8. Performance pass (Step 6) — optimize after everything is built, not before
9. SEO + Analytics (Step 8) — final layer, no dependency on visual work

After each numbered step, give me a summary of what changed and flag anything you need from me (missing screenshots, Drive file ID, GA4 ID, live Atelier URL) rather than guessing or fabricating placeholder content that looks final.