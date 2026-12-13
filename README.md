# BeeSchooldocs

[🇮🇹 Italiano](README.it.md) · [🇬🇧 English](README.md)

Static documentation for **BeeSchool**, meant to be pasted into WordPress in **one Custom HTML block** (`<style>` + markup + `<script>`) without breaking the theme. We do not use the Custom CSS & JS plugin.

Stack: **plain HTML + CSS + JS**. No frameworks, no bundlers, no libraries, no CDNs.

This README is the guide to follow for every new page. If a choice is not written here, copy `home.html` / `src/bsd-home.css` / `src/bsd-home.js`.

---

## Pages

| Page | Preview | CSS | JS | Wrapper |
|------|---------|-----|----|---------|
| Home | `home.html` | `src/bsd-home.css` | `src/bsd-home.js` | `.bsd-home` |

Hero image: `src/img/beeschool-welcome.png` (**720×720**).

---

## Required conventions

Each page has a short prefix (`bsd-home`, then `bsd-docs`, `bsd-lesson`, …). The same prefix is used for the wrapper class, CSS/JS files, and `@keyframes`.

1. **One wrapper**  
   All WordPress markup lives in a single `div`, between comments:

   ```html
   <!-- WP START -->
   <div class="bsd-home"> … </div>
   <!-- WP END -->
   ```

2. **CSS isolated from the theme**  
   Every selector starts with the wrapper (e.g. `.bsd-home …`). Do not style `html`, `body`, `h1`, or `a` globally. CSS variables live on the wrapper only. `@keyframes` use the page prefix (`bsd-home-float`).

3. **JS isolated**  
   IIFE, no global variables. If the wrapper is not on the page, return immediately. Listen for `DOMContentLoaded` if the script may run from `<head>`.

4. **File names**  
   `src/bsd-{page}.css` and `src/bsd-{page}.js`. Images in `src/img/`. Preview: `{page}.html` with doctype, head, and CSS/JS links. The preview-only `<style>` in `<head>` is **not** copied into WordPress.

5. **No external dependencies**  
   System fonts, native emoji, inline SVG. No Google Fonts, no icon packs.

---

## Design system

Defined on `.bsd-home` (reuse the same tokens, with the same names, on later pages):

| Token | Value | Use |
|-------|--------|-----|
| Cream | `#fffaf0` | Background |
| Honey | `#f6c453` | Accent, primary buttons |
| Brown | `#4a3424` | Text |
| HTML | `#e08a5a` | HTML lesson |
| CSS | `#5a8fd8` | CSS lesson |
| JavaScript | `#e2b15a` | JavaScript lesson |

**Light and friendly**, not dark. White cards, soft shadows, rounded corners, honeycomb in CSS/SVG. Card breakpoint: **700px** (one column below that).

Do not change copy, colors, or layout of a published page “to make it prettier”: only explicit fixes (a11y, PageSpeed, bugs).

---

## Performance (PageSpeed / CLS)

Required on every page, especially the WordPress version:

1. **Images**  
   Real pixel `width` and `height`. Hero / LCP: `loading="eager"`, `fetchpriority="high"`, `decoding="async"`. Others: `loading="lazy"`, `decoding="async"`. In CSS: `max-width: 100%; height: auto; aspect-ratio` matching the image.  
   Before WordPress: convert to **WebP under 200 KB** and replace `src` with the Media Library URL.

2. **No layout shifts**  
   Containers with animated text (demo, tabs, accordion) have a fixed `min-height` sized for the tallest state.

3. **Animations**  
   Only `transform` and `opacity`. Never animate `top`, `left`, `width`, `height`, or `margin`. Static `top`/`left` for initial placement is fine; motion must live in `transform`.

4. **Space reserved before JS**  
   Anything JS shows, hides, or injects already exists in the HTML and occupies space via CSS (`min-height`, `opacity: 0` — never `display: none` / the `hidden` attribute if that removes height). JS only toggles classes.

5. **`prefers-reduced-motion: reduce`**  
   No movement. Final states are visible immediately.

---

## Accessibility

- `alt` on real images; decorative SVGs with `aria-hidden="true"`.
- Readable text contrast (brown on cream/honey).
- Visible focus (`:focus-visible`).
- Links and buttons usable with the keyboard.
- One `h1` per page; `h2`/`h3` in order.
- `lang` on the preview document (`en` for BeeSchool copy).

---

## SEO

In the **preview HTML** (`<head>`):

```html
<title>Welcome to BeeSchool — Learn HTML, CSS and JavaScript</title>
<meta name="description" content="Learn HTML, CSS and JavaScript by breaking and fixing real code, right in your browser. Copy a snippet, break it, then fix it with BeeSchool.">
```

In WordPress these texts do **not** go in the Custom HTML block: put them in **Yoast SEO** for the BeeSchool Doc page, unchanged.

Title ~50–60 characters. Description ~140–155 characters. One `h1`, the same as or very close to the title.

---

## How to add a page

1. Copy the home trio: `{page}.html`, `src/bsd-{page}.css`, `src/bsd-{page}.js`.
2. Wrapper `.bsd-{page}`, comments `WP START` / `WP END`.
3. Title + meta description in the preview `<head>`; same text in Yoast SEO.
4. CSS: selectors only under the wrapper, tokens on the wrapper, prefixed keyframes.
5. JS: IIFE + early return.
6. Images with real dimensions + `aspect-ratio`. Before WordPress: WebP under 200 KB.
7. Animations only transform/opacity; reserved space for every JS state.
8. Responsive under 700px, no horizontal overflow.
9. Update the **Pages** table in this README.
10. Do not commit or push unless asked.

---

## Publish to WordPress

For WordPress, paste `wp-home.html` as one piece.

Each page goes into **one Custom HTML block**, in this order:

1. `<style>` + the full contents of `src/bsd-{page}.css` + `</style>`
2. The HTML between `<!-- WP START -->` and `<!-- WP END -->`
3. `<script>` + the full contents of `src/bsd-{page}.js` + `</script>`

Before pasting:

- Convert images to **WebP under 200 KB**, upload them to the Media Library, and replace every `src` with that URL.
- Set title and meta description in **Yoast SEO** for the BeeSchool Doc (see SEO).
- Do not copy the doctype, `<head>`, the preview reset, or the preview file’s `<link>` / `<script src>` tags.

Local preview: open `{page}.html` in a browser.

---

## Links

- App: [BeeSchool](https://antonioprosperi2-svg.github.io/BeeSchool/)
- Repo: [antonioprosperi2-svg/BeeSchool](https://github.com/antonioprosperi2-svg/BeeSchool)
- Issues: [BeeSchool/issues](https://github.com/antonioprosperi2-svg/BeeSchool/issues)
