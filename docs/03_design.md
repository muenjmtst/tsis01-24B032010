# Design

> DRAFT prepared with Claude for the author's review (style chosen by the author: light and bright). Palette and structure are proposals until the author and the teacher approve them at checkpoint 02. The author must be able to explain every decision.

## Sitemap and wireframes
- Sitemap (Mermaid source): `diagrams/sitemap.mmd`. One page, `index.html`, with eight sections marked `data-section`: intro, education, subjects, activities, projects, plans, contact, privacy.
- Desktop wireframe: `diagrams/wireframe-desktop.svg`. Mobile wireframe (375 px): `diagrams/wireframe-mobile.svg`.
- Visual direction (proposal): light warm-white background (`#FFFDF7`), dark text (`#1F2937`), bright accents: indigo `#4F46E5` for buttons and links (white text on it passes contrast), coral `#FF5A5F`, yellow `#FFC93C` and teal `#00B8A9` for decoration only, never for small text. All contrast values must be checked during testing.

## UML diagrams
- Sequence diagram of language switching: `diagrams/sequence-language-switch.mmd`.
- Component diagram: `diagrams/components.mmd`.
Both are editable Mermaid sources.

## Architecture and page structure
Static site, no backend, no build step. Everything in `src/` is uploaded to `htdocs`.
```
src/
  index.html            semantic markup, data-section blocks, data-i18n attributes
  css/styles.css        CSS variables (theme), layout, animations
  js/translations.js    one object with kk, ru and en text
  js/app.js             language switching, mobile menu, scroll reveal
  assets/               own images and inline SVG icons
```
- Semantic landmarks: `header`, `nav`, `main`, one `section` per `data-section`, `footer`.
- Every page has `<meta charset="utf-8">`, a viewport tag and a meaningful `<title>` per language.
- Animations are light CSS transitions and scroll reveal, disabled under `prefers-reduced-motion`.

## Navigation
- Desktop: top bar with links to the section anchors.
- Mobile: a menu button (`data-testid="menu"`) opens the same links; the language buttons stay visible in the header.
- At widths up to 75em the initialized header uses a scrollable disclosure. Opening it focuses the first link. Choosing a section focuses its target and follows the native fragment. Escape closes the disclosure and returns focus to the trigger.
- When the application script is unavailable, the links wrap in the page flow and all sections remain readable in English. The skip link moves focus to `main`.

## Language switching
- Three buttons with `data-testid="lang-kk"`, `lang-ru` and `lang-en` in the header, always visible.
- `app.js` replaces text of elements with `data-i18n`, and `alt`, `aria-label`, `title` through `data-i18n-attr`; it also updates `document.title`, the meta description and `<html lang>`.
- Initial language: saved choice, else browser language if it is kk, ru or en, else en.
- Individual missing keys can fall back to the English dictionary. The regression check compares every referenced key against all three dictionaries. If the full dictionary script fails, the HTML remains English and the language controls remain disabled.

## Storage
- `localStorage` stores only the chosen language code, wrapped in try/catch; the page works if storage is empty or blocked.
- No cookies, no server-side data, no personal data stored.

## Design decisions and trade-offs
| ID | Decision | Alternatives | Why | Trade-off |
| --- | --- | --- | --- | --- |
| D-01 | One static single page with hand-written HTML, CSS and JS | Multi-page site; React or another framework | Simple to upload, easy to test, few places for bugs, author can explain all code | Long page; no per-language URLs; less reuse than a framework |
| D-02 | Translations in a JS object file loaded by a script tag | JSON loaded with fetch; separate HTML file per language | Works when opened from a file, one source of truth, language switch without reload | All three languages are downloaded (small); weaker SEO than separate language pages |
| D-03 | Vanilla CSS with variables, no CSS framework | Bootstrap, Tailwind | Own unique look, no external dependency or CDN, smaller risk of similar sites | More CSS to write and maintain |
| D-04 | No login and no form that stores data | Contact form with PHP; authenticated area | No threat model needed, smaller attack surface, public repository stays clean | Visitors contact through a link, not a form |

## Reused components
None required. Fonts: system font stack by default; if a web font is added it must contain Kazakh letters (ә, ғ, қ, ң, ө, ұ, ү, һ, і) and be listed in `LICENSES.md` with source, owner and license. Icons: own inline SVG, or a licensed set listed in `LICENSES.md`.

## Checkpoint 02
TODO: record the teacher's feedback and the real date after the design checkpoint. Do not invent entries.
