# Ledion Imeri, portfolio

Personal portfolio built with Next.js (App Router), TypeScript, Tailwind CSS, Motion and Lucide.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run typecheck
```

Node.js 20.9 or newer.

## Edit content

Everything you read on the site lives in `src/data/`. Components don't need to change.

| File | What it holds |
|---|---|
| `profile.ts` | Name, title, intro, about text, principles, goals, email, availability |
| `site.ts` | Domain, SEO title and description, navigation, footer line |
| `socials.ts` | LinkedIn, GitHub, YouTube, Instagram |
| `projects.ts` | Case studies, featured order (`featuredSlugs`) and the compact list (`moreProjects`) |
| `videos.ts` | YouTube video IDs, titles, descriptions, thumbnails |
| `github.ts` | Username and the repositories to list |
| `skills.ts` | Technologies by category, and where each was used |
| `education.ts` | Degrees and the diploma |
| `certificates.ts` | Certificates and training |
| `journey.ts` | Timeline |
| `beyond.ts` | The five stages of "Beyond the code" |

### Add a certificate

1. Put the image (JPG, PNG or WebP) in `public/certifikatat/`.
2. Add an entry to `src/data/certificates.ts` with the file name and its pixel size.

It is sorted by `sortDate` and appears in the timeline, the preview and the lightbox.

Photos from a phone carry location data and may be stored sideways. Export a rotated copy without metadata before adding one.

### Add a project

Add an entry to `projects` in `src/data/projects.ts`. Its page at `/work/<slug>`, sitemap entry and terminal command follow from it. Add the slug to `featuredSlugs` to show it large on the homepage. `underside` holds the code and tables behind the "Look underneath" button and is optional. `notice` shows a short message with the project, for example that it is a demonstration.

### Add a video

Add an entry to `src/data/videos.ts` with the ID from the video URL, and a 16:9 thumbnail in `public/videos/`.

## Deploy to Vercel

Import the repository and deploy. Next.js is detected automatically and no variables are required. Optional ones, also listed in `.env.example`:

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Your domain. Defaults to `https://www.ledionimeri.com` |
| `NEXT_PUBLIC_FORM_ENDPOINT` | Form backend URL, for example Formspree. Without it the contact form opens the visitor's email app |
| `GITHUB_TOKEN` | Server-only token without scopes, for a higher GitHub API limit |

## How it works

- Pages are static. GitHub numbers are fetched on the server and refreshed hourly, with a saved snapshot (`github-snapshot.json`) if GitHub can't be reached.
- The contribution calendar uses the public `github-contributions-api.jogruber.de` service. If it is down, the calendar is left out.
- YouTube loads only after someone presses play.
- Animations respect `prefers-reduced-motion`.
