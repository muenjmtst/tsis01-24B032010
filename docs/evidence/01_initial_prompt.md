# Initial prompt and first usable output

On 30 November 2026, the student used Google Antigravity with Gemini 4 Hydrogen (Medium). The first request identified missing source facts. After the student supplied them, the follow-up produced the first working site. The source files were committed at `4887709`.

The [first exchange](../../ai/exchange-01.md) and [implementation exchange](../../ai/exchange-02.md) include the original replies and evaluation. The following blocks preserve the historical text.

## Initial request

~~~~text
 привет есть для тебя задача, нужно завайбкодить сайт про меня. сделаем круто и красиво?
мне нужно чтобы ты открыл https://github.com/muenjmtst/tsis01-24B032010
вот тебе промпт:
You are building my personal website for a university assignment.

Read these files first and follow them exactly:
- AGENTS.md
- docs/01_requirements.md and docs/requirements.csv
- docs/02_content_privacy.md
- docs/03_design.md and everything in docs/diagrams/

Task: create the first working version of the site in the src/ folder
(index.html, css/styles.css, js/translations.js, js/app.js).
- One responsive page with the eight data-section blocks from the design.
- Kazakh, Russian and English text in translations.js, with the language
  buttons and data-testid markers described in AGENTS.md.
- Light and bright visual style from docs/03_design.md.
- Use only the facts in docs/02_content_privacy.md. Do not invent anything.
  Mark Kazakh text for my review with TODO comments.
- No extra dependencies. Do not include a phone number, address, student ID,
  grades or secrets.

When finished, list every file you created and any assumption you made.
~~~~

## Follow-up request that produced the prototype

~~~~text
я все подправил, проверяй. вот твой промпт:
You are building my personal website for a university assignment.

Read these files first and follow them exactly:
- AGENTS.md
- docs/01_requirements.md and docs/requirements.csv
- docs/02_content_privacy.md
- docs/03_design.md and everything in docs/diagrams/

Task: create the first working version of the site in the src/ folder
(index.html, css/styles.css, js/translations.js, js/app.js).
- One responsive page with the eight data-section blocks from the design.
- Kazakh, Russian and English text in translations.js, with the language
  buttons and data-testid markers described in AGENTS.md.
- Light and bright visual style from docs/03_design.md.
- Use only the facts in docs/02_content_privacy.md. Do not invent anything.
  Mark Kazakh text for my review with TODO comments.
- No extra dependencies. Do not include a phone number, address, student ID,
  grades or secrets.

When finished, list every file you created and any assumption you made.
~~~~

## First usable output — implementation reply

~~~~text
Готово! Первая рабочая версия сайта создана в папке `src/` строго по `AGENTS.md`, `docs/01_requirements.md`, `docs/requirements.csv`, `docs/02_content_privacy.md`, `docs/03_design.md` и диаграммам в `docs/diagrams/`.

### Созданные файлы
- [src/index.html](file:///Users/david/.gemini/antigravity/scratch/tsis01-24B032010/src/index.html) — семантическая HTML5-страница с 8 секциями `data-section` (`intro`, `education`, `subjects`, `activities`, `projects`, `plans`, `contact`, `privacy`), кнопками языков (`data-testid="lang-kk"`, `lang-ru`, `lang-en`), кнопкой мобильного меню (`data-testid="menu"`), skip-link и атрибутами `data-i18n` / `data-i18n-attr`.
- [src/css/styles.css](file:///Users/david/.gemini/antigravity/scratch/tsis01-24B032010/src/css/styles.css) — светлая и яркая тема (`#FFFDF7`, `#1F2937`, индиго `#4F46E5` для интерактивных элементов; `#FF5A5F`, `#FFC93C`, `#00B8A9` только для декоративных акцентов), адаптивная вёрстка от `375px` до десктопа без горизонтального скролла, поддержка `prefers-reduced-motion`.
- [src/js/translations.js](file:///Users/david/.gemini/antigravity/scratch/tsis01-24B032010/src/js/translations.js) — все тексты на `en`, `ru` и `kk` (93 ключа проверены во всех трёх языках); казахский текст помечен комментариями `// TODO: review Kazakh translation` для твоей проверки.
- [src/js/app.js](file:///Users/david/.gemini/antigravity/scratch/tsis01-24B032010/src/js/app.js) — переключение языка (`localStorage` в `try/catch` → `navigator.language` → `en`), обновление `<html lang>`, `document.title`, `meta[name="description"]`, fallback на `en`, работа мобильного меню и лёгкий scroll reveal через `IntersectionObserver`.
- [src/assets/avatar.svg](file:///Users/david/.gemini/antigravity/scratch/tsis01-24B032010/src/assets/avatar.svg) — лёгкая локальная векторная иллюстрация-заглушка с инициалами `DS` (общий размер `src/` — ~62 КБ, без внешних зависимостей).

### Сделанные допущения (Assumptions)
1. **Ссылки на GitHub и контакты**: в `docs/02_content_privacy.md` не указаны точные URL отдельных репозиториев, email или LinkedIn, поэтому для проектов *UFC Fight Predictor*, *Diabetes Prediction* и кнопки в секции `contact` использован твой публичный профиль `https://github.com/muenjmtst` (`target="_blank" rel="noopener"`), с комментариями `TODO` для замены на конкретные ссылки или добавления `mailto:` / LinkedIn.
2. **Фото в секции `intro`**: так как собственной фотографии в `src/assets/` ещё нет, добавлен локальный SVG-аватар `src/assets/avatar.svg` с `alt`-текстом и комментарием `TODO` на случай, если захочешь заменить его на реальное фото.
3. **Город (Алматы)**: в `intro.eyebrow` указан город `Almaty` / `Алматы`, так как `docs/02_content_privacy.md` разрешает указывать город (без домашнего адреса); при желании его легко убрать в `translations.js`.
4. **Достижения в `activities`**: не добавлялись, так как в `docs/02_content_privacy.md` указано `none provided yet`.
5. **Официальное название школы и формулировки**: для школы (`Gymnasium No. 93` / `Гимназия № 93` / `№ 93 гимназия`), вводного текста и всех казахских переводов оставлены `TODO`-комментарии для твоей финальной вычитки.
6. **Приватность**: номер телефона, адрес, студенческий ID (`24B032010`), оценки и секреты нигде в `src/` не используются (проверено скриптом).

### Локальный предпросмотр
```bash
cd /Users/david/.gemini/antigravity/scratch/tsis01-24B032010/src && python3 -m http.server 8000
```
Затем открой `http://localhost:8000` (и при желании открой `/Users/david/.gemini/antigravity/scratch/tsis01-24B032010` как активный workspace в IDE).
~~~~
