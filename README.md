# Evelyn N. Saldivar — Personal Web Portfolio (`EvelynOS`)

A retro Y2K desktop-OS inspired personal portfolio built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Firebase (Firestore + optional Analytics)**, styled with a coral/peach and deep plum/lavender palette.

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

### Items to Replace / Customize
1. **Profile Photo:** Evelyn's portrait (`public/images/evelyn-profile.jpg`) is already wired in `src/data/portfolio.ts`; swap the file or update `owner.profilePhoto` anytime.
2. **Skills Chips:** Update `skillsConfig.groups` in `src/data/portfolio.ts` and set `isEditablePlaceholder: false` once finalized.
3. **Social Links:** Replace the placeholder `url` and `handle` entries in `socialLinks` inside `src/data/portfolio.ts`.
4. **Project Screenshots:** Project screenshots (`public/images/greengrow-preview.png` and `public/images/earlylearn-preview.png`) are configured in `projects`; add extra screenshots to `public/images/` if needed.
5. **Privacy Toggles:** Inside `src/data/portfolio.ts`, update `privacyConfig`:
   ```ts
   export const privacyConfig = {
     showPhone: true,       // set to false to hide phone number
     showReligion: true,    // set to false to hide religion
     showCivilStatus: true, // set to false to hide civil status
   };
   ```

---

## 3. Firebase Setup (Contact Form + Optional Analytics)

The site builds and runs even without Firebase keys — if any `VITE_FIREBASE_*` keys are missing, the contact form automatically falls back to opening a pre-filled `mailto:` link.

### Step 1: Create a Firebase Project
1. Go to the [Firebase Console](https://console.firebase.google.com/) and click **Add project**.
2. Register a **Web app** (`</>`) inside your project to obtain your Firebase config values.
3. In the left sidebar, go to **Build → Firestore Database** and click **Create database** (start in production mode).

### Step 2: Configure Environment Variables
1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
2. Fill in the `VITE_FIREBASE_*` variables from your Firebase Web App settings (`VITE_FIREBASE_MEASUREMENT_ID` is optional and only needed for Analytics).

### Step 3: Set Firestore Security Rules (Create-Only, No Public Reads)
In **Firestore Database → Rules**, publish the following rules so visitors can submit contact messages without exposing any stored messages publicly:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /contact_messages/{messageId} {
      // Allow anyone to submit a valid contact message
      allow create: if request.resource.data.keys().hasAll(['name', 'email', 'message', 'createdAt'])
                    && request.resource.data.name is string
                    && request.resource.data.name.size() >= 2
                    && request.resource.data.name.size() <= 120
                    && request.resource.data.email is string
                    && request.resource.data.email.size() >= 5
                    && request.resource.data.email.size() <= 200
                    && request.resource.data.message is string
                    && request.resource.data.message.size() >= 10
                    && request.resource.data.message.size() <= 3000;

      // Block all public reads, updates, and deletes
      allow read, update, delete: if false;
    }

    // Deny access to all other collections by default
    match /{document=**} {
      allow read, write: if false;
    }
  }
}
```

---

## 4. Vercel Deployment Guide

A `vercel.json` configuration (`dist` output directory, Vite framework preset, security headers, and SPA rewrite) is already included.

### Step-by-Step Deployment
1. Push this repository to **GitHub**.
2. Sign in to [Vercel](https://vercel.com/) and click **Add New… → Project**.
3. **Import** your `Web-Portfolio-Evelyn` GitHub repository.
4. Confirm the build settings (auto-detected from `vercel.json`):
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. Expand **Environment Variables** and add your `VITE_FIREBASE_*` keys:
   - `VITE_FIREBASE_API_KEY`
   - `VITE_FIREBASE_AUTH_DOMAIN`
   - `VITE_FIREBASE_PROJECT_ID`
   - `VITE_FIREBASE_STORAGE_BUCKET`
   - `VITE_FIREBASE_MESSAGING_SENDER_ID`
   - `VITE_FIREBASE_APP_ID`
   - `VITE_FIREBASE_MEASUREMENT_ID` *(optional)*
6. Click **Deploy**. After deployment finishes, open your `.vercel.app` URL and test the contact form and responsive layout.
