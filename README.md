# jamadri.fyi

A portfolio with a level you can walk around. AI coding agents wrote the code, directed by Jamadri. Grey means unfinished: a project gets its color when you finish it.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # writes the site to dist/
npm run deploy   # builds and publishes to https://jamadri.fyi
```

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
