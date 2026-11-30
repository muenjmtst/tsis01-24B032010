---
id: 3
date: 2026-11-30
tool: Codex desktop
model: GPT-6
stage: testing
---

## Prompt summary

Extend coverage beyond the first 14 tests and prepare a usability session and two design options.

## Exact prompt

~~~~text
Переходи к Stage 4. Проверь, что ещё не покрыто этими 14 тестами, выполни оставшиеся локальные проверки и подготовь короткий сценарий для тестирования с другим человеком. Личные данные и тексты пока оставь как есть.

Единственное мне не нравится оформление выглядит по детски и как типчный вайбкод проект, я бы хотел подобрать что то по душе, сможешь предложить что то стоящее?

~~~~

## Complete response

~~~~text
**Локальная часть Stage 4 завершена.** Добавил 14 проверок к прежним 14. Все новые проверки прошли, теперь в реестре **28 выполненных тестов**. Личные данные и тексты сайта сохранены. Для оформления подготовил два отдельных макета.

### Какой дизайн я бы выбрал

Я бы выбрал **«Авторскую колонку» слева**. Сейчас аватар, цветные полосы и скруглённые карточки привлекают примерно столько же внимания, сколько сами проекты. В светлом макете первым читается ваше имя, а сразу за ним видны три конкретные работы. Тёплый фон, тёмно-зелёные ссылки и крупный шрифт с засечками придают странице характер. [Настольный макет](/Users/david/Downloads/tsis01-StudentID/docs/design-options/paper-1280.png) · [Мобильный макет](/Users/david/Downloads/tsis01-StudentID/docs/design-options/paper-390.png)

**«Каталог проектов» справа** подойдёт, если вы хотите, чтобы посетитель первым делом открыл GitHub. Имя и краткое представление занимают левую колонку, а справа у каждой работы видны название, статус и технологии. Особенно хорошо здесь читается разница между командным Diabetes Prediction и ещё разрабатываемым Business Location AI. [Настольный макет](/Users/david/Downloads/tsis01-StudentID/docs/design-options/lab-1280.png) · [Мобильный макет](/Users/david/Downloads/tsis01-StudentID/docs/design-options/lab-390.png)

![Два варианта портфолио: светлая авторская колонка слева и тёмный каталог проектов справа](/Users/david/Downloads/tsis01-StudentID/docs/design-options/comparison.png)

### Что добавила проверка Stage 4

Прежние 14 тестов уже охватывали все восемь критериев AC. Новые проверки закрыли пробелы в совместимости браузеров, доступности, приватности и восстановлении исходников.

| Проверка | Что подтвердилось |
|---|---|
| Firefox и WebKit | В каждом движке прошли 9 сочетаний языка и размера экрана, включая горизонтальное положение телефона. Это проверка в эмуляции. |
| Доступность | В 9 сканированиях axe не обнаружил автоматических нарушений. Для элементов, где он не смог определить контраст, выполнил 44 отдельных измерения. Минимум — **6,29:1**. |
| Загрузка и приватность | При пустом кэше сайт передал **64 739 байт** при лимите 1,5 МБ. Во время локальной проверки сторонних запросов и cookies не было. Сохранялся только выбранный язык. |
| Навигация и сбои | Прямые ссылки на разделы, «Назад» и «Вперёд», выбор языка с клавиатуры, открытие `index.html` как файла и резервный английский перевод при пропуске одного ключа сработали. |
| Восстановление | Все шесть записей `src/` восстановились из локального Git и побайтно совпали с рабочей копией. На GitHub пока находится более ранняя версия сайта. |

[Реестр тестов](/Users/david/Downloads/tsis01-StudentID/docs/tests.csv) · [Отчёт и границы проверки](/Users/david/Downloads/tsis01-StudentID/docs/04_testing.md)

### Тест с другим человеком

Подготовил [сценарий на 5–7 минут и пустой бланк](/Users/david/Downloads/tsis01-StudentID/docs/peer-test.md). Попросите участника выбрать язык и обновить страницу, найти школу и раздел приватности, открыть UFC и объяснить состояние кнопки Diabetes, затем найти способ связи. **Важнее всего записать, где человек замешкался или попросил помощи.** Результаты этой сессии и проверка опубликованного HTTPS-сайта остаются открытыми.

Если собираетесь менять оформление, я бы провёл тест с человеком **после внедрения выбранного макета**: тогда отзыв будет относиться к версии, которую вы покажете преподавателю. **Какой вариант вам ближе — светлая колонка или тёмный каталог?**
~~~~

## Output used

Fourteen additional test rows, browser evidence, the peer-session script and two visual concepts were used.

## Problems found

The first test set did not fully cover alternative browser engines, language persistence edge cases, contrast or browser history. The report distinguished local results from a future hosted run.

## Changes made

Test records were extended in `64aa4e1`. The two concepts were recorded in `b426d0d`.

## Verification sources

[Test register](../docs/tests.csv), [Stage 4 observations](../docs/evidence/stage4-a5f211a/results.json), [peer-session sheet](../docs/peer-test.md).

## Evaluation

The 28 tests in this reply describe the project at that date and stage. Later records document the participant session and launch checks.
