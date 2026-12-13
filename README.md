# Bhuv1Nation

Independent documentary and storytelling site. Plain HTML/CSS/JS, no build step.

## Structure

| File | Purpose |
|---|---|
| `index.html` | Home: hero, 4 categories, featured story, latest |
| `stories.html` | All stories, filtered with `?c=inspires\|decoded\|behind-the-scenes\|explores` |
| `watch.html?v=<slug>` | Individual video page (built from `data/videos.json`) |
| `about.html`, `contact.html` | About/founder; collaboration form and story-submission form |
| `site.js` | Shared header/footer, EN/ಕನ್ನಡ strings, search (press `/`), rendering |
| `data/videos.json` | **All video content.** The admin panel edits this file |
| `admin/` | Decap CMS admin panel (`/admin/`) |

Run locally: `npx serve .` (or any static server) and open the printed URL.

## Adding a video

Add an entry to `data/videos.json` (or use the admin panel). The thumbnail comes from
YouTube automatically unless you upload a custom one. Kannada fields (`title_kn`,
`description_kn`, `story_kn`) are optional; English is shown if they are empty.

## Admin panel setup (one-time, not done yet)

The admin saves changes as commits to GitHub, which Vercel then redeploys.

1. Put this project in a GitHub repo and edit `admin/config.yml`: set `repo: owner/name`.
2. Decap needs a GitHub OAuth proxy to log in. Create a GitHub OAuth App, deploy an OAuth
   proxy (e.g. a small Vercel/Cloudflare function), and set `base_url` in `admin/config.yml`.
3. Visit `/admin/` and log in with GitHub.

## Forms

Both forms post to Formspree (`xbdnjvaw`, set in `site.js`); submissions arrive by email.

## Seed content

The three videos in `data/videos.json` are real uploads used as placeholders. Their
categories, titles and stories are placeholders; replace them with your documentaries.
