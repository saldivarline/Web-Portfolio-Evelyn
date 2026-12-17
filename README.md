# Evelyn N. Saldivar — Personal Web Portfolio (`EvelynOS`)

A retro Y2K desktop-OS inspired personal portfolio built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, and **Framer Motion**, styled with a coral/peach and deep plum/lavender palette.

---

## 1. Local Development Setup

### Prerequisites
- Node.js 20+ and npm 10+

### Exact Commands to Run Locally
```bash
npm install
npm run dev
```
Then open the local URL printed by Vite (typically `http://localhost:5173`).

### Build & Preview Production Bundle
```bash
npm run build
npm run preview
```

---

## 2. Customizing Content & Privacy Settings

All portfolio content lives in a single file: [`src/data/portfolio.ts`](src/data/portfolio.ts).

- **Profile Photo:** [`public/images/evelyn-profile.jpg`](public/images/evelyn-profile.jpg)
- **Downloadable CV:** [`public/Evelyn_N_Saldivar_CV.pdf`](public/Evelyn_N_Saldivar_CV.pdf)
- **Project Screenshots:** [`public/images/`](public/images/)
- **Privacy Toggles:** Inside `src/data/portfolio.ts`, update `privacyConfig`:
  ```ts
  export const privacyConfig = {
    showPhone: true,       // set to false to hide phone number
    showReligion: true,    // set to false to hide religion
    showCivilStatus: true, // set to false to hide civil status
  };
  ```

---

## 3. Vercel Deployment Guide

A `vercel.json` configuration (`dist` output directory, Vite framework preset, security headers, and SPA rewrite) is already included. No environment variables are required.

### Step-by-Step Deployment
1. Push this repository to **GitHub**.
2. Sign in to [Vercel](https://vercel.com/) and click **Add New… → Project**.
3. **Import** your `Web-Portfolio-Evelyn` GitHub repository.
4. Confirm the build settings (auto-detected from `vercel.json`):
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. Click **Deploy**.
