# Portfolio

Personal site of Augusto Contreras Braillard: Next.js (App Router), Tailwind CSS v4, next-themes. Bilingual (ES/EN), light/dark.

## Routes

`/` home, `/projects`, `/about`, `/contact`. Content (copy, projects, experience, skills) lives in `lib/data.ts`.

## Develop

```bash
npm install
npm run dev
```

## Notes

- "Updated X ago" on project cards comes from the GitHub API on the server (revalidated hourly). Set `GITHUB_TOKEN` to avoid rate limits; without GitHub access the line is simply empty.
- The contact form opens the visitor's mail client with the message prefilled; nothing is stored or sent from the server.
- To show a photo on `/about`, put it in `public/` and set `site.avatar` in `lib/data.ts` (e.g. `'/avatar.jpg'`). Until then an initials tile is shown.
