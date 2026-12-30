# Velo Acquisition website

A static Next.js website for Velo Acquisition. There is no server or database to run.

## Run it on your computer

```sh
npm ci
npm run dev
```

Then open http://localhost:3000.

## Change the logo

The logo lives in one place: `public/branding`. The header, footer and browser tab icon all use it.

1. Name the new file `logo.svg` or `logo.png` (`.webp` and `.jpg` also work).
2. Put it in `public/branding`. Replace the old `logo` file if there is one, and keep only one.
3. Refresh the preview, or rebuild the site.

Your `logo` file then replaces the current logo in all three places. The header and footer are dark navy, so use a light-colored logo with a transparent background. A wide or detailed logo gets very small in the browser tab. If you have a square version, add it as `icon.svg` or `icon.png` and only the tab will use it.

With no `logo` file, the site uses the current logo: `velo-header.png` (shield beside the words), `velo-footer.png` (shield above the words) and `velo-icon.png` (shield only). Leave those three files there. They were made from `design/velo-logo-original.jpg`. In the header and footer the navy parts are cream, so they show up on the navy background.

## Add the booking link

Paste the full link into `bookingUrl` in `app/site.ts`. A "Book a call" button then appears next to the audit form. While it is empty, the button is hidden.

## Change the words

Most of the words are in `app/content.ts`. The business name and email are in `app/site.ts`.

## Contact form

The audit form sends the answers to Formspree, which saves them and emails them to the address set in the Formspree account. The form address is `formEndpoint` in `app/site.ts`. If you change form companies, update `app/privacy/page.tsx` too.

- The visitor sees the thank-you only after Formspree says it accepted the request.
- If sending fails, the form says so, keeps the answers, and shows carson@veloacquisition.com.
- A hidden field called `_gotcha` catches spam bots. Nothing is sent if it is filled in.
- In the Formspree form's settings, reCAPTCHA has to be off, because the form sends without leaving the page. "Restrict to Domain" can be set to the website's domain once the site is live.

Pressing the last button sends a real request, also from the preview on your computer.

## Build and publish

```sh
npm run lint
npm run build
```

The finished site is in `out/`. Pushing to `main` starts the workflow that publishes it to GitHub Pages, once **GitHub Actions** is chosen under Settings → Pages. The address is https://veloacquisition.com, set under Settings → Pages → Custom domain. The workflow reads the address from that setting and fills in `NEXT_PUBLIC_BASE_PATH` itself (empty on the domain, `/velo-website` on velocarson.github.io), so rerun the workflow after changing it.
