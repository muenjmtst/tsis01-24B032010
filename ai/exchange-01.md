---
id: 1
date: 2026-11-30
tool: Google Antigravity (Gemini)
model: Gemini 4 Hydrogen (Medium)
stage: planning
---

## Prompt summary

Identify which inputs the first site build still needed.

## Exact prompt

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

## Complete response

~~~~text
Я клонировал репозиторий `https://github.com/muenjmtst/tsis01-24B032010` в `/Users/david/.gemini/antigravity/scratch/tsis01-24B032010`, но сейчас **не могу приступить к генерации сайта без нарушения условий промпта** («Use only the facts in docs/02_content_privacy.md. Do not invent anything.»).

### Что не так (пробелы в репозитории)
В репозитории только один коммит (`379efcf Add course template`), и все перечисленные файлы содержат лишь пустые заголовки шаблона:
- [AGENTS.md](file:///Users/david/.gemini/antigravity/scratch/tsis01-24B032010/AGENTS.md) — нет описания кнопок переключения языка и маркеров `data-testid` (указаны только общие правила про публичный репозиторий и HTTPS).
- [docs/01_requirements.md](file:///Users/david/.gemini/antigravity/scratch/tsis01-24B032010/docs/01_requirements.md) и [docs/requirements.csv](file:///Users/david/.gemini/antigravity/scratch/tsis01-24B032010/docs/requirements.csv) — пустые шаблоны без требований.
- [docs/02_content_privacy.md](file:///Users/david/.gemini/antigravity/scratch/tsis01-24B032010/docs/02_content_privacy.md) — нет никаких фактов о тебе и контента на `kk`, `ru`, `en`.
- [docs/03_design.md](file:///Users/david/.gemini/antigravity/scratch/tsis01-24B032010/docs/03_design.md) — не описаны 8 блоков `data-section` и визуальный стиль.
- `docs/diagrams/` и `src/` — пустые (только `.gitkeep`).

### Как продолжим?
1. Если ты ещё не запушил заполненные файлы в GitHub — запушь их, и я сделаю `git pull` и сразу соберу сайт.
2. Либо напиши прямо здесь (или заполни в локальных файлах):
   - факты о себе (имя, университет/специальность, навыки, проекты, ссылки/контакт без приватных данных);
   - какие 8 блоков `data-section` должны быть на странице;
   - требования к `data-testid` и кнопкам языков (если есть конкретные названия).

*(Также рекомендую открыть `/Users/david/.gemini/antigravity/scratch/tsis01-24B032010` как активный workspace, чтобы удобнее работать с файлами проекта.)*
~~~~

## Output used

The reply identified the empty requirements and content files. The student supplied the missing project material before requesting implementation again.

## Problems found

At the template revision, the agent lacked the approved personal facts, language controls and section specifications.

## Changes made

The next request pointed the agent back to the populated repository. The first exchange produced a list of prerequisites.

## Verification sources

Compare template `379efcf` with `25000a0`, `46dfdea` and `c5dbd0f`. The follow-up is recorded in [exchange 2](exchange-02.md).

## Evaluation

Waiting for the source facts prevented an invented biography. The next exchange could draw on a written baseline.
