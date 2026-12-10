# AJ Graphics and Tech — Website

Multipage, fully animated static website. No build step, no dependencies — Vercel serves it as-is.

## Pages
- `index.html` — Home
- `services.html` — all 8 services
- `portfolio.html` — filterable project cards
- `about.html` — story, values, FAQ
- `contact.html` — enquiry form

## Edit your details
Open `js/main.js` and change the `SITE` object at the top (email, phone, WhatsApp number, social links).
Also update the email/phone shown in `contact.html`.
Services are defined once in the `SERVICES` array in the same file — edit them there and every page updates.

## Deploy: GitHub + Vercel
1. Create a new repo on GitHub (e.g. `aj-graphics-and-tech`).
2. In this folder run:
   ```bash
   git init
   git add .
   git commit -m "Initial site"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/aj-graphics-and-tech.git
   git push -u origin main
   ```
3. Go to vercel.com → **Add New → Project** → import the repo.
4. Framework Preset: **Other**. Leave build command and output directory empty. Click **Deploy**.
5. Add your domain in Project → Settings → Domains.

Every `git push` to `main` redeploys automatically.

## Make the contact form send real emails
The form currently opens the visitor's email app (works with zero setup). For a proper form, create a free
Formspree or Web3Forms endpoint and replace the `mailto:` line in `initForm()` inside `js/main.js` with a `fetch()` POST.

## Run locally
```bash
npx serve .
```
