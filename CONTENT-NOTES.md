# Velo Acquisition content notes

## Rules for the words

- The promise: "10 more people showing up for Invisalign consults within 90 days of your ads going live. For each one we're short, you get a tenth of our fee back." Always put this next to it: "You pay Meta directly for the ads. Conditions apply."
- No prices.
- No made-up clients, results, reviews, numbers or bio.
- The sample text conversation stays labeled as an example.
- On patient information, say only that we sign a business associate agreement before we handle any.
- Keep the note that we are not affiliated with Align Technology or Invisalign.
- Plain American English, like one person talking to a dentist.

## Still to come

- A form that sends by itself. The privacy page has to be updated to match it.
- The booking link (`bookingUrl` in `app/site.ts`).
- The final logo (see README.md).

## Main files

- `app/content.ts`: the home page words, services, questions and promise.
- `app/site.ts`: business name, email and booking link.
- `app/page.tsx`: home page sections.
- `components/sections/LaunchRoadmap.tsx`: the 90-day roadmap.
- `components/sections/ContactForm.tsx`: the audit form.
- `components/ui/Navbar.tsx` and `Footer.tsx`: navigation and footer.
- `lib/logo.ts`: finds the logo in `public/branding`.
