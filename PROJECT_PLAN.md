# CIRCUIT.OS — Project plan

## Phase 1 — Workspace inspection (done)

- Repository had one commit and one file, `ai` (10 bytes). It is left untouched.
- Node 26, npm 11. The drive is NTFS (`ntfs3`).
- Project facts come from read-only inspection of local repositories. No `.env` file is read or copied.

| Project | Source | Status of facts |
| --- | --- | --- |
| ECOBIN | `ecobin-sousse` | README, docs, firmware and hardware guides |
| Smart Gym | `SmartGym` | README, firmware guide |
| Tawla | `Tawla` | README, screenshots (generated from design mockups) |
| FixNow | `FixNow-Trouver-rapidement-un-professionnel` | README (current React Native version) |
| EDUHUB | `EDUHUB` | Project documentation file |
| Station, StudyPlan AI, Smart Chef, Tkinter Stock | not found | Labelled placeholders |

## Decisions

- Next.js App Router, TypeScript strict, Tailwind v4, npm.
- All 3D geometry is procedural. No external models, textures or HDRIs.
- Motion: GSAP + ScrollTrigger (scroll), Framer Motion (UI), Lenis (smooth scroll), all off with reduced motion.
- Contact delivery through an e-mail API called server-side; without a key the form says so instead of faking success.
- Personal details live in `src/data/profile.ts`; unknown values are `null` and render as placeholders.

## Progress

- [x] Phase 1 — inspection and plan
- [x] Phase 2 — architecture, dependencies, design system
- [x] Phase 3 — navigation and UI kit
- [x] Phase 4 — 3D PCB environment
- [x] Phase 5 — homepage
- [x] Phase 6 — content pages and project details
- [x] Phase 7 — terminal, contact, lab interactions
- [x] Phase 8 — responsive, accessibility, SEO (performance target missed on the homepage, see below)
- [x] Phase 9 — tests and production build
- [x] Phase 10 — README, CI workflow, `.env.example` (nothing committed, pushed or deployed)

## Verification (2026-12-27, local production build)

- `typecheck`, `lint`, 16 unit tests and `next build` pass.
- Headless Chromium: routes checked at 1440, 768 and 360 px for horizontal overflow; interactions,
  contact API, reduced motion and WebGL fallback checked.
- Lighthouse on `/projects`, `/projects/ecobin`, `/contact`: 98–100 in all categories.
- Lighthouse on `/`: accessibility, best practices and SEO 100; performance 60–71 mobile and 87–90 desktop (Intel GPU, repeated runs).
  The cost is starting the 3D scene.

## Open items

- GitHub links and screenshots for Station and Smart Chef.
- French and Arabic wording to be proofread by the owner.
- Gmail variables must be added in Vercel before deploying.
- Not tested on a physical phone, Firefox or Safari.
- Homepage performance on mobile: options are a lighter scene, or loading it after first interaction.

On 2026-12-27 the CV was added, ECOBIN, StudyPlan AI and Tkinter Stock were removed at the owner's
request, and contact delivery moved from Resend to Gmail SMTP.

## Languages (added 2026-12-27)

- `/en`, `/fr`, `/ar` with right-to-left Arabic, a language switcher and `hreflang` links.
- Every route checked in the three languages: no horizontal overflow, no axe violation, no runtime error.
