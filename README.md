# The Hacker Smith

Official website of The Hacker Smith — practical, career-focused IT education in Cybersecurity, Ethical Hacking, and Data Science & AI.

## Stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS with a navy/blue/cyan design system (`tailwind.config.ts`, `app/globals.css`)
- lucide-react icons, Vercel Analytics, nodemailer + Google Apps Script enrollment pipeline

## Flagship programs

Three six-month Career Accelerator programs, all at the same price
($1,499 regular / $999 introductory — see `data/site-config.ts`):

| Route | Program |
| --- | --- |
| `/programs/soc-analyst` | SOC Analyst Career Accelerator |
| `/programs/ethical-hacking` | Ethical Hacking Career Accelerator |
| `/programs/data-science-ai` | Data Science & AI Career Accelerator |

Program content (curriculum, outcomes, projects, capstone) lives in `data/programs.ts`.
All editable business settings (contact, pricing, promo banner, founder info, socials) live in `data/site-config.ts`.

## Key files

- `data/site-config.ts` — brand, pricing, promo offer, founder, contact, legal URLs
- `data/programs.ts` — the three flagship programs and their curricula
- `components/` — homepage sections (Hero, TrustBar, ProgramsSection, WhySection, LearningJourney, Founder, Testimonials, FAQ, FinalCTA) plus Navbar/Footer/EnrollmentForm
- `app/programs/[slug]/page.tsx` — program detail pages with full 13-section layout and Course structured data
- `app/api/enroll/route.ts` + `lib/mailer.ts` — enrollment/consultation pipeline (Google Sheets + email notifications; env-configured)

## Development

```bash
npm install
npm run dev     # local development
npm run build   # production build
npm run lint
```

## Notes for editors

- Never invent testimonials, placement statistics, or refund terms — placeholder slots are provided and clearly marked.
- The promo banner is configurable in `data/site-config.ts` (`promoConfig`). No fake countdown timers.
- Payment integration (e.g. Stripe) is intentionally not present; the enrollment flow is inquiry-based and integration-ready.
