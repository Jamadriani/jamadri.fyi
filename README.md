# jamadri.fyi

A portfolio with a level you can walk around. AI coding agents wrote the code, directed by Jamadri. Grey means unfinished: a project gets its color when you finish it.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # writes the site to dist/
npm test         # opens the built site in a browser and checks it
npm run deploy   # builds, tests, then publishes to https://jamadri.fyi
```

The tests need a browser once per computer: `npx playwright-core install chromium-headless-shell`.

## Where things live

- **Hosting:** Cloudflare Workers, set up in `wrangler.jsonc`. Sign in once with `npx wrangler login`. `www-redirect/` is a tiny Worker that sends www.jamadri.fyi to jamadri.fyi.
- **Domain:** bought at Porkbun, DNS records at Cloudflare.
- **Email:** Porkbun forwards contact@jamadri.fyi. It needs the two MX records and the SPF TXT record at Cloudflare.
- **Caching and security headers:** `public/_headers`.

## Undo a bad publish

`npx wrangler rollback` puts the previous version back. `npx wrangler deployments list` shows them all.

To look at a change before it goes live, run `npm run build` and then `npx wrangler versions upload`. It prints a preview link.

## Fill it in

| What | Where |
| --- | --- |
| Email, GitHub link, headline | `src/site.js` |
| A project | `src/content/projects/*.md` |
| About page | `src/pages/about.astro` |
| Resume | `src/pages/resume.astro` |

Everything still to write is marked `class="todo"` or `class="slot"`. Search for those two and you have your list.

## Finish a project

1. Open its file, for example `src/content/projects/untitled-game.md`, and replace the text.
2. Remove `placeholder: true`, add `color: '#...'` and point `image` at a picture in `public/images`.

Unfinished projects are hidden. To show them in grey, set `showPlaceholders: true` in `src/site.js`.

If you rename a file, rename its key in `PLOTS` in `src/scripts/level.js` too. That is where it stands in the level. A project without a plot there still shows up everywhere else.
