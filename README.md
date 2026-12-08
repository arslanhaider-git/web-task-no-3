# NovaLearn Student Learning Platform

NovaLearn is a responsive five-page React and Tailwind CSS website for a modern online learning platform. It includes a course-focused home page, about page, contact page, sign-in page, and registration page.

## Pages

- `/` - Home, featured courses, benefits, statistics, testimonials, FAQ, and newsletter
- `/about` - Story, mission, goals, team, statistics, and call to action
- `/contact` - Contact details and validated message form
- `/login` - Frontend sign-in demonstration with password visibility and remember-me controls
- `/register` - Frontend registration demonstration with validation and password strength feedback

The `/signin` and `/signup` aliases are also supported.

## Technologies

- React 19 and TypeScript
- Vite 6
- Tailwind CSS 4
- React Router DOM 7
- Lucide React icons
- Formspree-ready contact form structure

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production Build

```bash
npm run build
npm run preview
```

## Formspree Setup

Open `src/pages/learning/Contact.tsx` and replace:

```text
YOUR_FORMSPREE_FORM_ID
```

with the form ID created at Formspree. The form will not send real submissions until this is configured.

## Authentication Notice

Sign-in and registration are frontend demonstrations only. They do not create real accounts or authenticated sessions. Production authentication requires a secure backend or service such as Firebase Authentication, Auth0, or Supabase Auth.

## GitHub Upload

Before uploading, inspect or remove generated files and credentials. Then run:

```bash
git init
git add .
git commit -m "Create NovaLearn website"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```

Only run these commands after confirming the repository and remote URL.

## GitHub Pages Deployment

For a HashRouter or GitHub Pages-compatible setup, install the Pages package:

```bash
npm install --save-dev gh-pages
```

Add these scripts to `package.json`:

```json
"predeploy": "npm run build",
"deploy": "gh-pages -d dist"
```

Set the Vite base path in `vite.config.ts` to `/YOUR_REPOSITORY_NAME/`, then run:

```bash
npm run deploy
```

Enable GitHub Pages from the repository settings and select the `gh-pages` branch when available. Vercel or Netlify are also suitable alternatives for direct Vite deployments.

## University Submission Assets

Capture desktop and mobile screenshots of:

1. Home page hero
2. About page hero
3. Contact page hero
4. Sign-in page
5. Sign-up page
6. Expanded VS Code folder structure

Include the live website link and GitHub repository link in the submitted PDF.
