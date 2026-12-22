# homepage

Personal academic homepage of Yongkang Zhou. Plain HTML and CSS with no build step, served by GitHub Pages.

## Structure

```
index.html                 All content: bio, research, news, selected publications
assets/css/style.css       Layout, typography and colors
assets/js/main.js          Click-to-enlarge viewer for paper figures
assets/img/profile.jpg     Portrait (640 × 800)
assets/img/papers/*.webp   One figure per paper
assets/fonts/              Source Serif 4, self-hosted (SIL Open Font License, see OFL.txt)
.nojekyll                  Tells GitHub Pages to serve files as-is
```

## Common edits

- **News**: add an `<li>` at the top of the `news` list in `index.html`.
- **Publication**: copy an `<article class="paper">` block, then update its `id`, title link, authors, venue, summary and figure. Wrap your own name in `<b class="me">`.
- **Paper figure**: export a WebP about 1600 px wide with a white background into `assets/img/papers/`, then set the `width` and `height` attributes on the `<img>` to its pixel size.

## Preview locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.
