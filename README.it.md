# BeeSchooldocs

[🇮🇹 Italiano](README.it.md) · [🇬🇧 English](README.md)

Documentazione statica di **BeeSchool**, pensata per essere incollata in WordPress in **un solo blocco Custom HTML** (`<style>` + markup + `<script>`), senza rompere il tema. Non usiamo il plugin Custom CSS & JS.

Stack: **HTML + CSS + JS puri**. Niente framework, niente bundler, niente librerie, niente CDN.

Questo README è la guida da seguire per ogni pagina nuova. Se una scelta non è qui, copiare `home.html` / `src/bsd-home.css` / `src/bsd-home.js`.

---

## Pagine

| Pagina | Preview | CSS | JS | Wrapper |
|--------|---------|-----|----|---------|
| Home | `home.html` | `src/bsd-home.css` | `src/bsd-home.js` | `.bsd-home` |

Hero image: `src/img/beeschool-welcome.png` (**720×720**).

---

## Convenzioni obbligatorie

Ogni pagina ha un prefisso corto (`bsd-home`, poi `bsd-docs`, `bsd-lesson`, …). Il prefisso è lo stesso per classe wrapper, file CSS/JS e `@keyframes`.

1. **Un solo wrapper**  
   Tutto il markup da WordPress sta in un `div` unico, tra commenti:

   ```html
   <!-- WP START -->
   <div class="bsd-home"> … </div>
   <!-- WP END -->
   ```

2. **CSS isolato dal tema**  
   Ogni selettore inizia con il wrapper (es. `.bsd-home …`). Vietato stilare `html`, `body`, `h1`, `a` in globale. Variabili CSS solo sul wrapper. `@keyframes` con prefisso pagina (`bsd-home-float`).

3. **JS isolato**  
   IIFE, zero variabili globali. Se il wrapper non è nella pagina, `return` immediato. `DOMContentLoaded` se lo script finisce in `<head>`.

4. **Nomi file**  
   `src/bsd-{pagina}.css` e `src/bsd-{pagina}.js`. Immagini in `src/img/`. Anteprima: `{pagina}.html` con doctype, head, link CSS/JS. Lo `<style>` di preview nel `<head>` **non** si copia in WordPress.

5. **Niente dipendenze esterne**  
   Font di sistema, emoji nativi, SVG inline. Nessun Google Font, nessun icon pack.

---

## Design system

Definito su `.bsd-home` (riusare gli stessi token sulle pagine successive, con lo stesso nome):

| Token | Valore | Uso |
|-------|--------|-----|
| Cream | `#fffaf0` | Sfondo |
| Honey | `#f6c453` | Accento, pulsanti primari |
| Brown | `#4a3424` | Testo |
| HTML | `#e08a5a` | Lezione HTML |
| CSS | `#5a8fd8` | Lezione CSS |
| JavaScript | `#e2b15a` | Lezione JS |

Tema **chiaro e amichevole**, non dark. Card bianche, ombre morbide, angoli arrotondati, honeycomb in CSS/SVG. Breakpoint card: **700px** (sotto, una colonna).

Copia, colori e layout di una pagina già pubblicata non si cambiano “per abbellire”: solo fix espliciti (a11y, PageSpeed, bug).

---

## Performance (PageSpeed / CLS)

Obbligatorio su ogni pagina, soprattutto per la versione WordPress:

1. **Immagini**  
   `width` e `height` reali in pixel. Hero LCP: `loading="eager"`, `fetchpriority="high"`, `decoding="async"`. Le altre: `loading="lazy"`, `decoding="async"`. In CSS: `max-width: 100%; height: auto; aspect-ratio` uguale al rapporto dell’immagine.  
   Prima di WordPress: convertire in **WebP sotto 200 KB** e sostituire lo `src` con l’URL della Media Library.

2. **Niente salti di layout**  
   Contenitori con testo che si anima (demo, tab, accordion) hanno `min-height` fissa, calcolata sullo stato più alto.

3. **Animazioni**  
   Solo `transform` e `opacity`. Mai animare `top`, `left`, `width`, `height`, `margin`. Posizionamento iniziale con `top`/`left` statici è ok; il movimento deve stare nel `transform`.

4. **Spazio riservato prima del JS**  
   Tutto ciò che JS mostra, nasconde o inietta esiste già nel HTML e occupa spazio via CSS (`min-height`, `opacity: 0`, mai `display: none` / attributo `hidden` se toglie altezza). JS cambia solo classi.

5. **`prefers-reduced-motion: reduce`**  
   Niente movimento. Stati finali visibili subito.

---

## Accessibilità

- `alt` sulle immagini vere; SVG decorativi con `aria-hidden="true"`.
- Contrasto testo/sfondo leggibile (marrone su cream/honey).
- Focus visibile (`:focus-visible`).
- Link e pulsanti usabili da tastiera.
- Un `h1` per pagina; `h2`/`h3` in ordine.
- `lang` sul documento di preview (`en` per i testi BeeSchool).

---

## SEO

Nel **preview HTML** (head):

```html
<title>Welcome to BeeSchool — Learn HTML, CSS and JavaScript</title>
<meta name="description" content="Learn HTML, CSS and JavaScript by breaking and fixing real code, right in your browser. Copy a snippet, break it, then fix it with BeeSchool.">
```

In WordPress questi testi **non** stanno nel blocco Custom HTML: vanno in **Yoast SEO** della pagina BeeSchool Doc, identici.

Title ~50–60 caratteri. Description ~140–155 caratteri. Un solo `h1`, uguale o molto vicino al title.

---

## Come aggiungere una pagina

1. Copiare la terna home: `{pagina}.html`, `src/bsd-{pagina}.css`, `src/bsd-{pagina}.js`.
2. Wrapper `.bsd-{pagina}`, commenti `WP START` / `WP END`.
3. Title + meta description nel `<head>` del preview; stesso testo in Yoast SEO.
4. CSS: selettori solo sotto il wrapper, token sul wrapper, keyframes prefissati.
5. JS: IIFE + early return.
6. Immagini con dimensioni reali + `aspect-ratio`. Prima di WordPress: WebP sotto 200 KB.
7. Animazioni solo transform/opacity; spazio riservato per ogni stato JS.
8. Responsive sotto 700px, nessun overflow orizzontale.
9. Aggiornare la tabella **Pagine** in questo README.
10. Non committare / pushare se non è stato chiesto.

---

## Pubblicare su WordPress

Per WordPress, incolla `wp-home.html` come un pezzo unico.

Ogni pagina va in **un solo blocco Custom HTML**, in quest’ordine:

1. `<style>` + l’intero contenuto di `src/bsd-{pagina}.css` + `</style>`
2. L’HTML tra `<!-- WP START -->` e `<!-- WP END -->`
3. `<script>` + l’intero contenuto di `src/bsd-{pagina}.js` + `</script>`

Prima di incollare:

- Convertire le immagini in **WebP sotto 200 KB**, caricarle in Media Library e sostituire ogni `src` con quell’URL.
- Impostare in **Yoast SEO** (BeeSchool Doc) title e meta description (vedi sezione SEO).
- Non copiare doctype, `<head>`, il reset di preview, né i tag `<link>` / `<script src>` del file di anteprima.

Anteprima locale: aprire `{pagina}.html` nel browser.

---

## Link

- App: [BeeSchool](https://antonioprosperi2-svg.github.io/BeeSchool/)
- Repo: [antonioprosperi2-svg/BeeSchool](https://github.com/antonioprosperi2-svg/BeeSchool)
- Issue: [BeeSchool/issues](https://github.com/antonioprosperi2-svg/BeeSchool/issues)
