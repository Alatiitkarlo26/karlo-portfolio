# Personal Portfolio — Jian Karlo Huertas Alatiit

A student credentials portfolio built with **React 19, Vite 6, Tailwind CSS v4, Motion, and Supabase**, showcasing full-stack web apps, systems projects, technical skills, and built-in accessibility controls.

## Highlights

- **Selected Works (`#works`)**: Live desktop & mobile captures for **Project SEENta** (`seenta.vercel.app`), **Solevaults**, and **IM-CODE**, plus an interactive **C# Console Replay** modeled on `Alatiit_OrderAndOrderStatus` (`Program.cs`, `Products.json`, `EmailService.cs`) and 3D click-to-flip architecture cards.
- **Technical Skills (`#skills`)**: Master-detail skill explorer with category filters, live inspector, and stack cross-filtering against projects.
- **Wire the System Studio (`#studio`)**: Interactive full-stack architecture canvas wiring React + Vite, Node.js API, Supabase, and Vercel & Render with animated SVG signal traces.
- **Hidden Developer Terminal**: Press `` ` `` (or click **Terminal** in the footer / `Ctrl+K`) to run `whoami`, `ls projects`, `open gadget`, `skills sql`, `honors`, `theme light`, and more.
- **Code Typing Sprint (`#arcade`)**: Timed typing challenge using real snippets from Karlo's stack with live WPM, accuracy, and saved personal best.
- **Settings & Accessibility (`#accessibility`)**: Persistent Light/Dark/System theme, 4 text scales, Reduced Motion, High Contrast, Atkinson Hyperlegible font toggle, quick presets, and a live specimen preview.
- **Supabase Contact Inbox (`#contact`)**: Direct Gmail, phone, GitHub, Facebook, and Instagram channels plus a Supabase-backed contact form (`supabase/schema.sql`).

## Tech Stack

- **Frontend:** JavaScript (ES Modules), React 19, Vite 6, Tailwind CSS v4, Motion (`motion/react`), Lucide React
- **Database:** Supabase (PostgreSQL with Row-Level Security)
- **Hosting:** Vercel (Frontend), GitHub (Source), Render (Backend services)

## Local Development

```bash
npm install
cp .env.example .env
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Supabase Contact Form Setup

1. Open your Supabase project's **SQL Editor**.
2. Run the SQL in [`supabase/schema.sql`](supabase/schema.sql) to create `public.contact_messages` with insert-only public RLS.
3. Add your project credentials to `.env` locally (and to Vercel Environment Variables in production):

```env
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-public-key
```

## Deploying to Vercel

1. Import this GitHub repository in Vercel (**Framework Preset:** `Vite`, **Build Command:** `npm run build`, **Output Directory:** `dist`).
2. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` under **Settings → Environment Variables**.
3. Deploy — `vercel.json` is preconfigured with security headers and asset caching.
