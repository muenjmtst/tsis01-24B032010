# TSIS #01 personal website

A single-page portfolio in Kazakh, Russian and English for the KBTU Software Engineering assignment. Visitors can browse eight sections, change the interface language and open public project repositories.

## Local preview

Run from the repository root with Python 3.

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory src
```

Open [the local preview](http://127.0.0.1:8000/). The website uses HTML, CSS and plain JavaScript and needs no build or package installation.

## Repository map

| Path | Purpose |
| --- | --- |
| `src/index.html` | Semantic page, English fallback and fragment navigation |
| `src/css/styles.css` | Responsive layout, focus styles and reduced-motion support |
| `src/js/translations.js` | Interface text, metadata and accessibility labels in all three languages |
| `src/js/app.js` | Language selection, local storage, menu disclosure and optional section animation |
| `src/assets/` | Local artwork, including the DS monogram used in the header and tab |
| `docs/` | Requirements, designs, acceptance criteria, test records and review evidence |
| `ai/` and `submission/` | AI exchange records and course submission materials |

## Acceptance checks

Keep the language and menu test IDs, all eight section IDs, semantic headings, UTF-8 and the viewport declaration. Test language changes, persisted preferences, 375 px portrait, short landscape, keyboard navigation and public link destinations. Follow the project conventions in [AGENTS.md](AGENTS.md), the [requirements baseline](docs/requirements.csv) and the [test record](docs/04_testing.md). Use only approved public content and list reused assets in [LICENSES.md](LICENSES.md).

The portfolio is live on [InfinityFree](https://david-sebelev.infy.click/). The contents of `src/` are deployed to `htdocs/`. See the [launch checks](docs/06_deployment.md).
