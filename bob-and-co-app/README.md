# Bob & Co.

The Bob & Co. renovation website rebuilt as a React app: a five-service marketing site for a Twin Cities remodeling company, with a project gallery, sample reviews, an about page with qualifications and a contact form. It looks and behaves the same as the static site in the folder above, but every page is now a typed component and the content lives in data files.

1. **Home.** Hero with a "Start Your Project" card, at-a-glance stats, three featured services, the in-house crew, reviews with "Show all", the service area, common questions.
2. **Services.** All five services as cards, plus an "Also available" list. Each service (Kitchens, Bathrooms, Basements, Garage Builds, Flooring) has its own page built from one template.
3. **Gallery.** Finished projects with a filter by service.
4. **About.** Bob's story, what clients can expect, qualifications and FAQs.
5. **Contact.** Project form with inline validation, photo upload and a service pre-selected from the link that brought the visitor there (for example `/contact#kitchens`).

## Run it locally

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

Other scripts:

- `npm run build` builds to `dist/`.
- `npm run typecheck` runs TypeScript over the whole project.
- `npm run preview` serves the production build.

## Deploy to Vercel

In Vercel choose **Add New → Project** and import the `bob-and-co` repo. Set **Root Directory** to `bob-and-co-app` and keep the detected **Vite** preset: the build command is `npm run build` and the output directory is `dist`. No environment variables are needed. `vercel.json` sends every path to `index.html`, so links like `/kitchens` or `/about#qualifications` work when opened directly or refreshed.

## Connect the contact form

Until this is done the form only shows a preview message. In `src/data/site.ts` set one of:

- `FORM_ENDPOINT` to a form service URL (for example a Formspree form). Each inquiry is emailed to the business, photos included.
- `CONTACT_EMAIL` to an address. Submitting opens the visitor's email app with the message filled in (photos can't be attached this way).

## Editing content

| File | What it holds |
| --- | --- |
| `src/data/site.ts` | Business name, phone, service area, hours, Instagram, form delivery settings |
| `src/data/services.ts` | Everything on the five service pages and their cards: copy, included work, photos, FAQs, related services |
| `src/data/reviews.ts` | Review cards on the home page, and how many show before "Show all" |
| `src/data/gallery.ts` | Gallery photos, which service each belongs to, and which ones span two rows |
| `src/data/faqs.ts` | The common questions on the home and about pages |
| `public/assets/` | Logo, icons and project photos |

To add a service, add its slug to `SERVICE_SLUGS` in `site.ts` and an entry to `SERVICES`; the menu, footer, services page, gallery filter and its page all pick it up.

## How it works

| File | What it does |
| --- | --- |
| `src/router.tsx` | A small client-side router: clean URLs, real links (middle-click and new tabs still work), back and forward buttons, hash targets |
| `src/components/Layout.tsx` | Top bar, header with the Services dropdown and mobile menu, footer and the phone bar on small screens |
| `src/components/PageHero.tsx`, `CtaBand.tsx`, `FaqList.tsx`, `ServiceCard.tsx`, `Photo.tsx` | Pieces shared across pages |
| `src/pages/*` | One component per page; `ServicePage.tsx` is the template for all five services |
| `src/hooks.ts` | Page titles and descriptions, and the fade-in as sections scroll into view |
| `src/styles.css` | The site's design system: Architectural Edge palette (midnight slate, chalk, soft bronze), Barlow type and every component style |

## Accessibility

Built to WCAG 2.2 AA. A skip link, landmarks and one heading outline per page. The Services dropdown and mobile menu close with Esc. Form errors are tied to their fields and announced, and focus moves to the first one. Text and controls meet AA contrast, links and buttons have 24px targets, the layout reflows down to 320px wide, and animations are skipped for people who turn on reduced motion.
