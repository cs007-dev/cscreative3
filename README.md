# CS Creative — Chris Shindelbower portfolio (v3)

Static portfolio site built with [Astro](https://astro.build), rebuilt from the previous Wix site. Deploys to Netlify.

## Develop

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
npm run preview  # serve the built site locally
```

## Where things live

| What | Where |
| --- | --- |
| Case studies (one Markdown file each) | `src/content/work/*.md` |
| Case study fields (title, category, images, gallery, videos) | `src/content.config.ts` |
| Experience / resume entries | `src/data/experience.ts` |
| Pages | `src/pages/` (`/portfolio/[slug]` renders each case study) |
| Colors, fonts, shared styles | `src/styles/global.css` |
| Images (auto-optimized at build) | `src/assets/` |
| Videos, GIFs, resume PDF (served as-is) | `public/` |

### Adding a case study

1. Put images in `src/assets/work/<project>/`.
2. Copy an existing file in `src/content/work/` and edit the frontmatter + body.
3. `order` controls position; `featured: true` shows it on the home page; `comingSoon: true` shows a card without a page.

## Deploy (Netlify)

`netlify.toml` sets the build command and publish folder. The contact form uses Netlify Forms (`data-netlify="true"`) — set the notification email in Netlify → Site settings → Forms.
