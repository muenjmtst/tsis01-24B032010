# Agent instructions

## Scope
Build and maintain a static personal website for David Sebelev (KBTU, B.Sc. Information Systems). One page, three languages (Kazakh, Russian, English), light and bright design, responsive on desktop and mobile. Deployed to InfinityFree over HTTPS. No backend, no login, no forms that store data.

Read before coding:
- `docs/01_requirements.md` and `docs/requirements.csv` (requirements, user stories, acceptance criteria)
- `docs/02_content_privacy.md` (the only allowed content and what must stay private)
- `docs/03_design.md` and `docs/diagrams/` (architecture, wireframes, language switching)

## Commands
- No build step. Source is `src/` and is uploaded as is to `htdocs`.
- Local preview: `cd src && python -m http.server 8000`, then open `http://localhost:8000`.
- Check manually: three languages, 375 px width, keyboard navigation, all links.

## Conventions
- Files: `src/index.html`, `src/css/styles.css`, `src/js/translations.js`, `src/js/app.js`, `src/assets/`.
- Semantic HTML5 (`header`, `nav`, `main`, `section`, `footer`), UTF-8, viewport meta tag, meaningful `<title>` per language.
- Language buttons on the page header: `data-testid="lang-kk"`, `lang-ru`, `lang-en`. Switching also sets `<html lang>` to `kk`, `ru` or `en`. Mobile menu button: `data-testid="menu"`.
- Content blocks use `data-section`: intro, education, subjects, activities, projects, plans, contact, privacy.
- All text lives in `translations.js` and is inserted through `data-i18n`; no hard-coded visible text in HTML except as the default language fallback.
- Every image has alt text. No horizontal scrolling at 375 px.
- Vanilla HTML, CSS and JavaScript only. Do not add packages, frameworks, CDNs or tracking scripts without asking.
- All URLs and assets use HTTPS. External links use `rel="noopener"`.
- Use only facts from `docs/02_content_privacy.md`. Never invent achievements, metrics, certificates or dates. Mark text that needs the author's review with a `TODO` comment, especially Kazakh translations.
- Never include a phone number, home address, student ID, grades, documents, passwords, tokens or private photos.
- Remove unused code, placeholder text and unnecessary files before finishing. Keep commits small with meaningful messages.

## Acceptance criteria
- Every acceptance criterion in `docs/requirements.csv` (AC-01 to AC-08) can be verified.
- Language switching works on desktop and mobile; Kazakh letters render correctly.
- Page works when localStorage is empty or blocked.
- Animations are light and respect `prefers-reduced-motion`.
- Public repository: no secrets or private data.
- All hosting platforms, URLs and assets use HTTPS.
