---
id: 4
date: 2026-11-30
tool: Codex desktop
model: GPT-6
stage: debugging
---

## Prompt summary

Fix the header, language handling, mobile navigation and project links, then retest.

## Exact prompt

~~~~text
Подтверждаю технические исправления. Переходи к Stage 3: сохрани дизайн, исправь шапку, мобильное меню, переводы и поведение при сбое JavaScript. Делай небольшие коммиты и повтори проверки. Личные данные и тексты согласуем отдельно.

Исправь навигацию чтобы все было норм и прокрутка была. Исправь проблему с казахским языком. Измени чтобы на ufc переправляло на нужнве репо, diabets просто была как кнопка, ссылки у меня нет. добавь ссылку для Business location ai.&#x20;

В целом исправь все ошибки которые нашел

~~~~

## Complete response

~~~~text
**Stage 3 завершён.** Исправления внесены в основную копию проекта. [Открыть сайт локально](/Users/david/Downloads/tsis01-StudentID/src/index.html)

- **Навигация и прокрутка.** Казахская шапка теперь помещается при ширине 1024 px. Мобильное меню прокручивается до последнего пункта даже в горизонтальной ориентации. С клавиатуры можно пройти все восемь ссылок, выбрать раздел или закрыть меню через Escape.
- **Языки и сбои.** Исправлены казахские и русские подписи интерфейса. Если словарь не загрузился, страница остаётся на английском. Если JavaScript отключён целиком, все разделы видны, а ссылки меню продолжают работать.
- **Проекты.** UFC и Business Location AI открывают нужные репозитории. У Diabetes теперь неактивная кнопка «Ссылка недоступна» с переводом на все три языка. [UFC Fight Predictor](https://github.com/muenjmtst/ufc-fight-predictor) · [Business Location AI](https://github.com/muenjmtst/business-location-ai)

**Проверка прошла:** 96 из 96 переходов привели к нужному разделу. Шапка и элементы страницы поместились во всех 36 сочетаниях ширины и языка. Отдельно проверил прокрутку жестом в мобильной эмуляции, клавиатуру, сбои загрузки и обе проектные ссылки — GitHub вернул HTTP 200. [Отчёт и снимки](/Users/david/Downloads/tsis01-StudentID/docs/04_testing.md) · [14 выполненных тестов](/Users/david/Downloads/tsis01-StudentID/docs/tests.csv)

В `main` семь локальных коммитов. Проверенная версия сайта — `aacb6ba`, последний коммит с результатами — `a5f211a`. Изменения пока только локальные. На отдельное согласование остались личные сведения, окончательные формулировки и авторская вычитка переводов.
~~~~

## Output used

The student specified real UFC and Business Location destinations and an unavailable state for Diabetes. The fixes and the browser matrix were used.

## Problems found

The Kazakh header overflowed at some widths. The short landscape menu needed scrolling, and hiding content before JavaScript initialization could make sections inaccessible.

## Changes made

Navigation and fallback behavior changed in `f2eb74e`, translations in `694b34e`, project destinations in `88b8f0e`, and the selected-language hover state in `aacb6ba`.

## Verification sources

[Technical review decisions](../docs/05_ai_review.md) and [Stage 3 retest](../docs/evidence/stage3-aacb6ba/retest.json).

## Evaluation

The 96 successful anchor activations check the navigation fix directly. The later peer session also confirmed that the participant understood why Diabetes had no repository link.
