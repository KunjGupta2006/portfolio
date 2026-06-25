# Kunj Gupta — Portfolio

Personal portfolio website built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion.

🔗 **Live:** [kunj-gupta.vercel.app](https://kunj-gupta.vercel.app)

---

## Tech Stack

- **Framework** — Next.js 14 (App Router)
- **Language** — TypeScript
- **Styling** — Tailwind CSS + CSS Variables
- **Animations** — Framer Motion
- **Smooth Scroll** — Lenis
- **Font** — Geist (by Vercel)
- **Deployment** — Vercel

---

## Features

- Light / dark theme toggle
- Custom spring-physics cursor
- Scroll-linked progress bar in navbar
- Staggered fade-up animations on scroll
- Project cards with left-border hover reveal
- Skill tags with spring hover
- Contact links with directional slide hover
- Fully responsive
- Zero layout shift on theme switch

---

## Project Structure
portfolio/

├── app/

│   ├── favicon.ico

│   ├── globals.css          # CSS variables, theme tokens, global styles

│   ├── layout.tsx           # Root layout, fonts, providers

│   └── page.tsx             # Main page, section composition

│

├── components/

│   ├── Contact.tsx          # Contact section with animated links

│   ├── Cursor.tsx           # Custom spring-physics cursor + ring

│   ├── Footer.tsx           # Footer with fade-in animation

│   ├── Hero.tsx             # Hero section with staggered entrance

│   ├── Icons.tsx            # SVG icons (GitHub, LinkedIn)

│   ├── LenisProvider.tsx    # Smooth scroll wrapper

│   ├── Navbar.tsx           # Fixed navbar, scroll progress bar, blur

│   ├── Projects.tsx         # Project cards with hover effects

│   ├── Skills.tsx           # Skills grid with staggered animation

│   ├── ThemeProvider.tsx    # next-themes wrapper

│   └── ThemeToggle.tsx      # Animated sun/moon toggle

│

├── lib/

│   └── data.ts              # All content — projects, skills, links

│

├── public/                  # Static assets

│

├── .gitignore

├── next.config.ts

├── package.json

├── postcss.config.mjs

├── tailwind.config.ts

└── tsconfig.json

---

## Getting Started

```bash
# Clone the repo
git clone https://github.com/KunjGupta2006/portfolio.git
cd portfolio

# Install dependencies
npm install

# Run dev server
npm run dev
```

Open [localhost:3000](http://localhost:3000).

---

## Customization

All content lives in one file — `lib/data.ts`. Update your projects, skills, and links there.

```ts
// lib/data.ts
export const projects = [
  {
    name: "Project Name",
    description: "What it does and how.",
    tags: ["React", "Node.js"],
    live: "https://your-live-link.vercel.app",
    github: "https://github.com/KunjGupta2006/project",
  },
]

export const skills = {
  Frontend: ["React.js", "Next.js", "Tailwind CSS"],
  Backend: ["Node.js", "Express.js", "MongoDB"],
}

export const links = {
  github: "https://github.com/KunjGupta2006",
  linkedin: "https://linkedin.com/in/kunj-gupta",
  email: "kunjg536@gmail.com",
}
```

To change theme colors, edit the CSS variables in `app/globals.css`:

```css
:root {
  --bg: #ffffff;
  --text: #09090b;
  --accent: #09090b;
  /* ... */
}

.dark {
  --bg: #0a0a0a;
  --text: #fafafa;
  --accent: #fafafa;
  /* ... */
}
```

---

## Deployment

Deployed on Vercel. To deploy your own fork:

```bash
npm i -g vercel
vercel --prod
```

Or connect your GitHub repo at [vercel.com](https://vercel.com) for automatic deploys on every push to `main`.

---

## License

MIT
