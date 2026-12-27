# CIRCUIT.OS — Connecting the Physical World

Personal portfolio of an IoT & Embedded Systems student, built with Next.js, React Three Fiber and Tailwind CSS.

## Run

```bash
npm install
cp .env.example .env.local
npm run dev        # http://localhost:3000
```

Checks: `npm run typecheck`, `npm run lint`, `npm test`, `npm run build`.

## Languages

The site is available in English (`/en`), French (`/fr`) and Arabic (`/ar`, right to left).
`src/proxy.ts` sends other addresses to the saved choice or the browser's language.
All wording lives in `src/i18n/{en,fr,ar}.ts`; the tests fail if the three files drift apart.

## Before publishing

| What | Where |
| --- | --- |
| Name, email, social links, education, experience, certifications | `src/data/profile.ts` |
| Introduction, objectives, project texts (all three languages) | `src/i18n/` |
| CV (public, includes a phone number) | `public/documents/cv_Malek_Fhima.pdf` |
| GitHub links and screenshots for Station and Smart Chef | `src/data/projects.ts` |
| Keep only technologies you have really used | `src/data/technologies.ts` |

Smart Gym, Tawla, EDUHUB and FixNow texts were summarised from their repositories;
Station, Smart Chef, education and experience come from the CV.

## Contact form

Messages are sent through Gmail SMTP with an [app password](https://myaccount.google.com/apppasswords).
Set `GMAIL_USER`, `GMAIL_APP_PASSWORD` and optionally `CONTACT_TO_EMAIL` in `.env.local` (never commit it)
and in the Vercel project settings. The rate limit is kept in memory, so it applies per server instance.

## Deploy on Vercel

1. Commit and push to GitHub.
2. Import the repository in Vercel; the Next.js preset needs no extra settings.
3. Add the variables from `.env.example`, with `NEXT_PUBLIC_SITE_URL` set to the final address.

## Self-host on Linux (Docker + Tailscale Funnel)

```bash
cp .env.example .env        # fill in the address and Gmail values
docker compose up -d --build
sudo tailscale funnel --bg 3010
tailscale funnel status     # shows the public https address
```

Put that address in `NEXT_PUBLIC_SITE_URL` and run `docker compose up -d --build` again.

If the server already has a Funnel for another project, use `deploy/` instead: copy it to the
server, add `portfolio.env` beside `compose.yml`, load the `circuit-os` image and run
`docker compose up -d`.

## Update the home server

`bash deploy.sh` runs the checks, builds the image, sends it and restarts the site.
To go back one version, on the server:
`docker tag circuit-os:previous circuit-os && cd ~/portfolio && docker compose up -d`.

## Structure

`src/app/[lang]` routes · `src/i18n` translations · `src/components` interface · `src/three` 3D scene (loaded on demand) ·
`src/data` content · `src/lib` logic · `tests` unit tests.
