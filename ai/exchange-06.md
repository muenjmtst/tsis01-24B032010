---
id: 6
date: 2026-11-30
tool: Codex desktop with ECC Chrome DevTools and Codex in-app browser
model: GPT-6
stage: review
---
## Prompt summary

The student supplied a multi-stage project brief as a pasted attachment. For this exchange the requested work was Stage 1 and Stage 2, preserving source until the student reviews the findings. Original-language quotations follow. This is a record of the present exchange, not an Antigravity or Claude transcript.

## Exact prompt

The request field accompanying the attachment selected the tools as follows.

```text
[@Browser](plugin://browser@openai-bundled) [@ECC](plugin://ecc@ecc) [@Computer](plugin://computer-use@openai-bundled)
```

Verbatim contents of the student's pasted project brief:

~~~~text
# TSIS #01 — Personal Website: Project Completion

Ты мой основной AI Software Engineering Agent. Твоя задача — продолжить разработку, проверить и довести до полной готовности к сдаче мой университетский проект TSIS #01 — Vibe-Coded Personal Website.

## 1. Project context

- Student: David Sebelev
- Student ID: 24B032010
- University: KBTU
- Major: Information Systems
- Course: Software Engineering
- Assignment: TSIS #01
- Deadline: December 6, 2026, 23:59 (UTC+5)
- GitHub repository: https://github.com/muenjmtst/tsis01-24B032010

Первую версию сайта разработал Gemini через Antigravity. Планирование и часть документации были подготовлены с помощью Claude.

По предыдущей оценке проект готов примерно на 40%, однако эту оценку необходимо перепроверить.

Не начинай проект с нуля. Продолжай существующую работу, сохраняя полезные результаты предыдущих AI-агентов.

Конечная цель — полностью работоспособный опубликованный сайт, выполненные требования преподавателя, подтверждённые результаты тестирования и полный комплект материалов для сдачи.

## 2. Sources of information

Я прикрепляю следующие файлы:

- CODEX_HANDOFF.md
- Lesson 14 - Software Engineering - TSIS 01 (1).pdf
- TSIS #01 Submission Guide.pdf
- tsis01-docs.zip

Изучи все файлы полностью.

В репозитории обязательно прочитай:

- AGENTS.md
- README.md
- LICENSES.md
- submission.json
- docs/01_requirements.md
- docs/requirements.csv
- docs/02_content_privacy.md
- docs/03_design.md
- docs/diagrams/
- docs/evidence/
- ai/
- src/
- submission/

Приоритет источников:

1. Официальное задание преподавателя.
2. Официальный Submission Guide.
3. AGENTS.md и утверждённые требования проекта.
4. CODEX_HANDOFF.md.
5. Существующая реализация.

При обнаружении противоречий сообщи мне о них. Не игнорируй требования преподавателя ради удобства реализации.

## 3. Available tools

Используй подключённые плагины ECC, Browser и Computer, когда это необходимо.

### ECC

Используй для:

- Systematic code review.
- Security audit.
- Architecture analysis.
- Requirements verification.
- Bug detection.
- Refactoring.
- Test planning.
- Code quality assessment.
- Final project verification.

Не считай рекомендации ECC автоматически правильными. Проверяй каждую существенную находку на основании исходного кода, требований и реальных тестов.

### Browser

Используй для:

- Запуска и проверки сайта.
- Проверки всех трёх языков.
- Проверки навигации.
- Проверки адаптивности.
- Проверки мобильной версии.
- Проверки ссылок.
- Accessibility testing.
- Проверки визуальных дефектов.
- Проверки опубликованного сайта.
- Получения реальных скриншотов.

Не ограничивайся статическим анализом исходного кода. Проверяй реальное поведение сайта в браузере.

### Computer

Используй для:

- Работы с графическими интерфейсами.
- Получения необходимых скриншотов.
- Взаимодействия с InfinityFree.
- Проверки визуального оформления документов.
- Других необходимых действий, которые нельзя выполнить через терминал или Browser.

Используй наиболее подходящий инструмент для каждой задачи. Не применяй плагины исключительно ради их использования.

Если инструмент недоступен, сообщи об этом и используй доступную альтернативу.

## 4. General working rules

Работай только с основной копией репозитория.

Не создавай дублирующие проекты и не используй старую папку Antigravity scratch.

В начале проверь:

- Current working directory.
- Git status.
- Git remote.
- Current branch.
- Commit history.
- Repository structure.

Если репозиторий отсутствует локально, клонируй его в подходящую рабочую папку.

Не перезаписывай мои незакоммиченные изменения.

Используй существующий стек:

- HTML.
- CSS.
- Vanilla JavaScript.

Не добавляй новые зависимости, фреймворки, CDN и трекеры без необходимости и моего согласия.

Сохраняй текущий дизайн, если он соответствует требованиям. Не переделывай весь сайт без объективной причины.

Все документы для сдачи должны быть на английском языке. Со мной общайся на русском.

Никогда не выдумывай:

- Test results.
- AI exchanges.
- Screenshots.
- Teacher feedback.
- Teacher checkpoints.
- User testing results.
- Dates.
- Personal achievements.
- Deployment results.
- Evidence.

Не записывай PASS для тестов, которые не были выполнены.

Не считай наличие файла доказательством выполнения требования. Проверяй его содержимое.

Не изменяй требования задним числом ради прохождения тестов.

Не добавляй инструкции для автоматического проверяющего или преподавателя в исходный код сайта.

Не публикуй приватную информацию, телефон, домашний адрес, оценки, документы, пароли, токены или API keys.

Используй только подтверждённые персональные сведения из docs/02_content_privacy.md.

Student ID не должен отображаться на страницах сайта. При этом сохраняй его в submission.json и других официально требуемых материалах для сдачи.

## 5. Communication and student involvement

Я хочу, чтобы ты самостоятельно выполнял всю доступную техническую работу.

Не заставляй меня выполнять вручную действия, которые можешь выполнить самостоятельно.

При этом я должен понимать проект и быть способен защитить его перед преподавателем.

Поэтому:

- Объясняй простыми словами, что ты делаешь.
- Объясняй, зачем это необходимо.
- Указывай, какое требование преподавателя закрывается.
- Не перегружай меня техническими подробностями, которые не влияют на понимание проекта.
- Если я не понимаю концепцию, объясни её на простом примере.
- Не предполагай, что я уже знаком со всеми инструментами и технологиями.

Обращайся ко мне, когда необходимо:

- Подтвердить личную информацию.
- Проверить и утвердить переводы.
- Принять существенное решение по архитектуре или дизайну.
- Принять, скорректировать или отклонить предложение AI review.
- Самостоятельно проверить важную находку.
- Провести manual user testing с другим человеком.
- Предоставить реальные teacher checkpoints.
- Войти в личный аккаунт или подтвердить действие при публикации.
- Ответить на вопросы для personal reflection.
- Подтвердить финальную версию перед сдачей.

Когда задаёшь вопрос, объясняй:

1. В чём проблема.
2. Какие существуют варианты.
3. Какой вариант ты рекомендуешь.
4. Почему ты его рекомендуешь.
5. Что конкретно требуется от меня.
6. Как я могу самостоятельно проверить результат.

Не проси меня подтверждать каждую мелкую техническую операцию. Группируй связанные вопросы.

Не останавливай всю работу из-за одного недостающего ответа, если можешь продолжить другие независимые задачи.

## 6. Stage 1 — Full project audit

Начни с полного аудита проекта без изменения исходного кода.

Сопоставь фактическое состояние репозитория со всеми восемью assessed tasks преподавателя:

1. Requirements baseline and Agile plan.
2. Content, privacy and ethical review.
3. Software design and UML models.
4. Vibe-coded implementation.
5. Multilingual and accessible experience.
6. Testing, security and quality improvement.
7. Repository, AI workflow and agentic code review.
8. Deployment, launch evidence and reflection.

Составь таблицу:

Requirement | Current status | Evidence | Missing work | Priority | Proposed action

Используй статусы:

- COMPLETE
- PARTIAL
- MISSING
- NOT VERIFIED

Проверь:

- Existing documentation.
- Repository structure.
- Source code.
- Requirements.
- Acceptance criteria.
- UML diagrams.
- Existing evidence.
- AI exchanges.
- Git history.
- Submission files.

Проверь, соответствует ли содержимое файлов требованиям, а не только существуют ли файлы.

Подготовь последовательный план завершения проекта.

Не оценивай готовность субъективно. Обосновывай её результатами аудита.

## 7. Stage 2 — Agentic code review

Выполни раздел 6 из CODEX_HANDOFF.md.

Используй ECC и другие доступные инструменты.

Проверь сайт на соответствие:

- Functional requirements.
- Non-functional requirements.
- Acceptance criteria.
- Security.
- Privacy.
- Accessibility.
- Maintainability.
- Responsive design.
- Multilingual experience.
- Performance.
- Automated grading requirements.

Особенно проверь:

- Полноту казахской, русской и английской версий.
- Переключение html lang.
- Перевод метаданных, заголовков, кнопок и навигации.
- data-testid="lang-kk".
- data-testid="lang-ru".
- data-testid="lang-en".
- data-testid="menu".
- Все обязательные data-section.
- Отсутствие горизонтальной прокрутки при ширине 375 px.
- UTF-8.
- Корректное отображение казахских символов.
- Keyboard navigation.
- Accessibility.
- Color contrast.
- Alternative text.
- Semantic HTML.
- Heading hierarchy.
- External links.
- Safe external-link behavior.
- Отсутствие HTTP-ресурсов.
- Отсутствие секретов и приватных данных, включая историю Git.
- Placeholder text.
- Fabricated claims.
- Unused code.
- Error handling.
- Dependency security.

Обязательные data-section:

- intro
- education
- subjects
- activities
- projects
- plans
- contact
- privacy

Представь результаты в таблице:

ID | Severity | Requirement | File and line | Problem | Suggested fix | Verification method

Для каждого существенного замечания предоставь доказательство проблемы и простой способ, которым я могу проверить её самостоятельно.

На этом этапе не изменяй исходный код.

Сначала представь результаты ревью, чтобы я мог проверить их и утвердить решения.

Сохрани точный промпт и полный ответ в AI evidence, если они доступны. Если полный ответ нельзя сохранить автоматически, попроси меня предоставить его.

Не сокращай и не реконструируй ответы предыдущих агентов.

## 8. Stage 3 — Implementation improvements

После моего подтверждения результатов ревью:

- Исправь подтверждённые проблемы.
- Сохрани существующий дизайн, если он соответствует требованиям.
- Улучши accessibility.
- Улучши responsiveness.
- Улучши maintainability.
- Устрани ошибки переключения языков.
- Проверь все три языка.
- Проверь безопасность сайта.
- Удали ненужный код.
- Устрани подтверждённые визуальные дефекты.
- Проверь конкретные ссылки на мои проекты.
- Обеспечь graceful failure при возможных ошибках.
- Сохрани обязательные automated grading markers.

Используй только факты из docs/02_content_privacy.md.

Не добавляй неподтверждённые личные сведения.

Создавай небольшие осмысленные коммиты.

Не переписывай историю Git.

Для каждого существенного изменения объясняй:

- Что было неправильно.
- Что изменено.
- Почему это лучше.
- Как был проверен результат.
- Какому критерию преподавателя соответствует исправление.

После исправлений проведи повторное ревью.

## 9. Stage 4 — Testing and quality assurance

Подготовь и реально выполни минимум 12 тестов.

Если для достаточного покрытия требований необходимо больше тестов, добавь их.

Покрой каждый acceptance criterion хотя бы одним тестом.

Проверь:

- Navigation.
- Kazakh language.
- Russian language.
- English language.
- Language switching.
- Desktop layout.
- Mobile layout.
- 375 px viewport.
- External links.
- Accessibility.
- Keyboard navigation.
- Browser compatibility.
- Error handling.
- Security.
- Privacy.
- Assets.
- Page metadata.
- Deployed website.

Если форм или авторизации нет, корректно обозначь их как not applicable.

Используй реальные браузерные проверки и автоматизированные тесты, где это возможно.

Используй Browser, ECC и Computer по необходимости.

Не добавляй runtime dependencies в сам сайт ради тестирования.

Сохраняй настоящие скриншоты и результаты в docs/evidence/.

Заполни docs/tests.csv согласно официальной структуре:

test_id,ac_id,category,steps,expected,actual,result,date,evidence,fix

Сохраняй установленный преподавателем формат ID.

Заполни docs/04_testing.md.

Создай requirements traceability table, связывающую acceptance criteria, тесты и результаты.

Зафиксируй реальные ошибки, исправления и повторные проверки.

Для обязательного manual user testing с другим человеком:

1. Подготовь простой сценарий тестирования.
2. Объясни мне, что должен сделать другой человек.
3. Подготовь форму записи результатов.
4. Попроси меня провести тестирование.
5. Используй только предоставленные реальные результаты.

Не выдавай автоматизированное браузерное тестирование за тестирование другим человеком.

## 10. Stage 5 — AI workflow documentation

Подготовь минимум 6 реальных meaningful AI exchanges, охватывающих:

- Planning.
- Implementation.
- Testing.
- Debugging.
- Refactoring.
- Review.

Используй реальные сохранённые взаимодействия с Claude, Gemini, Antigravity и Codex.

Если какие-то предыдущие взаимодействия не сохранились, сообщи об этом. Не реконструируй их и не выдавай реконструкцию за оригинальный ответ.

При необходимости организуй новые реальные взаимодействия, чтобы закрыть недостающие этапы.

Сохраняй их в:

ai/exchange-01.md — ai/exchange-06.md или больше.

Соблюдай официальный формат:

- id
- date
- tool
- model
- stage
- Prompt summary
- Exact prompt
- Complete response
- Output used
- Problems found
- Changes made
- Verification sources

Заполни docs/05_ai_review.md.

Требуется минимум:

- 3 accepted suggestions.
- 1 corrected suggestion.
- 1 rejected suggestion.

Формат таблицы:

ID | Suggestion | Decision | Reason | Evidence (commit, file, test)

Все предложения и решения должны быть реальными, обоснованными и подтверждёнными доказательствами.

Не придумывай предложения специально для выполнения количественного критерия.

Получай мои решения и подтверждения в ходе работы.

Помогай мне понять предложенные изменения, но не принимай решения от моего имени.

## 11. Stage 6 — Documentation and engineering evidence

Проверь и заверши:

- Requirements baseline.
- Functional requirements.
- Non-functional requirements.
- User stories.
- Given/When/Then acceptance criteria.
- Prioritized backlog.
- At least two actual development iterations.
- Content inventory.
- Public/private/omitted classification.
- Privacy and ethical risk assessment.
- Sitemap.
- Desktop wireframe.
- Mobile wireframe.
- UML diagrams.
- Architecture description.
- Multilingual architecture.
- Navigation mechanism.
- Storage approach.
- Design decisions and trade-offs.
- Requirements traceability.
- README.md.
- AGENTS.md.
- LICENSES.md.

Проверь минимальные количественные требования:

- At least 8 functional requirements.
- At least 6 non-functional requirements.
- At least 6 user stories with acceptance criteria.
- At least 2 iterations.
- At least 2 design decisions with trade-offs.
- One use-case or sequence diagram.
- One component or class diagram.
- At least 12 executed tests.
- At least 6 meaningful AI exchanges.

Проверь, что Mermaid или PlantUML диаграммы действительно отображаются без ошибок.

Сохрани editable diagram sources.

Не указывай неподтверждённые лицензии, источники или авторство.

Убедись, что LICENSES.md содержит информацию обо всех использованных сторонних компонентах, фотографиях, иконках, шрифтах и других ресурсах.

Teacher supervision checkpoints заполняй только на основании предоставленной мной реальной информации.

Если необходимая информация отсутствует, подготовь конкретный список вопросов для меня.

## 12. Stage 7 — Deployment

Подготовь сайт для бесплатного хостинга InfinityFree.

Используй Browser и Computer, если это необходимо.

Помоги мне создать аккаунт и бесплатный поддомен, если это ещё не сделано.

Не покупай хостинг, домены или подписки.

Подготовь содержимое src/ для загрузки в htdocs.

Используй File Manager или FTP в соответствии с официальными требованиями.

Не сохраняй пароли или hosting credentials в репозитории.

Не запрашивай передачу паролей через документы, публичные файлы или Git.

После публикации реально проверь:

- Public HTTPS URL.
- All three languages.
- Desktop layout.
- Mobile layout.
- Navigation.
- External links.
- Assets.
- Accessibility.
- Kazakh and Cyrillic characters.
- Missing files.
- Browser errors.
- Insecure resources.

Убедись, что опубликованная версия соответствует исходному коду в репозитории.

Сохрани доказательства реальной публикации.

Заполни docs/06_deployment.md.

Зафиксируй:

- Hosting platform.
- Public URL.
- Release version.
- Actual launch date.
- Deployment evidence.
- Executed checks.
- Hosting limitations.

Не утверждай, что сайт опубликован, пока публичный URL действительно не работает и не проверен.

## 13. Stage 8 — Reflection

Помоги мне подготовить reflection объёмом 400–600 слов на английском языке.

Сначала задай мне простые вопросы о том:

- Что я понял в процессе разработки.
- Что изменилось от первого промпта до финальной версии.
- Какие проблемы были обнаружены.
- Какие решения я принял.
- Какие результаты я самостоятельно проверил.
- Чем мне помог AI.
- Какие ограничения остались.
- Что я улучшил бы в будущем.

Используй мои собственные ответы для оформления reflection.

Не выдумывай мой опыт, знания, чувства или выполненные действия.

Заполни docs/07_reflection.md после моего подтверждения.

## 14. Stage 9 — Final submission package

После завершения разработки, тестирования и публикации подготовь все обязательные файлы:

- submission/01_Report.pdf
- submission/02_Source.txt
- submission/03_AI_Evidence.pdf
- submission/04_Demo.txt
- submission/05_presentation.pptx
- submission.json

### 01_Report.pdf

Должен содержать все требуемые разделы:

- Project overview.
- Requirements.
- User stories.
- Acceptance criteria.
- Agile plan.
- Backlog.
- Privacy and ethics.
- Software design.
- UML diagrams.
- Architecture.
- Design decisions.
- Implementation.
- Testing.
- Traceability.
- Security.
- AI-assisted development.
- Agentic code review.
- Deployment.
- Reflection.
- Limitations.

### 02_Source.txt

Укажи:

- Public GitHub repository.
- Vibe coding platform.
- Реальную ссылку на vibe coding project, если она доступна.
- Другую обязательную информацию согласно Submission Guide.

Не придумывай отсутствующие ссылки.

### 03_AI_Evidence.pdf

Включи минимум 6 реальных AI exchanges, точные промпты, полные ответы, оценку результатов, обнаруженные проблемы, принятые решения и доказательства проверки.

### 04_Demo.txt

Укажи:

- Public HTTPS URL.
- Release tag.
- Final commit identifier согласно официальному формату.
- Test credentials: not required, если авторизация отсутствует.
- Known limitations.

Не создавай проблему самоссылочного SHA: следуй формату Submission Guide для файла, а полный SHA финального тега предоставь отдельно для формы сдачи.

### 05_presentation.pptx

Подготовь презентацию для защиты проекта:

- Project overview.
- Requirements.
- Development history.
- Architecture.
- Main website features.
- Multilingual support.
- Testing.
- AI workflow.
- Agentic review.
- Security and privacy.
- Challenges and solutions.
- Deployment.
- Conclusion.

Используй реальные скриншоты сайта, диаграммы и результаты тестирования.

Не перегружай слайды текстом.

### submission.json

Сохрани точные ключи из официального шаблона.

Заполни только подтверждёнными данными.

Проверь:

- student_id
- full_name
- group
- site_url
- repo_url
- release_tag
- vibe_platform
- vibe_project_url
- languages
- has_auth
- known_limitations

Не выдумывай номер группы или отсутствующие данные.

### Document formatting

Оформи документы профессионально:

- Arial или совместимый аналог.
- Чёрный цвет основного текста.
- Аккуратные таблицы.
- Единый стиль.
- Читаемые диаграммы.
- Корректные переносы.
- Без обрезанного текста.
- Без лишних пустых страниц.

PDF-документы должны соответствовать исходным Markdown и CSV файлам.

После генерации документов проверь их визуальное отображение и содержимое.

## 15. Stage 10 — Final independent audit

Перед сдачей проведи повторный полный аудит проекта.

Используй ECC, Browser и Computer по необходимости.

Заново сравни проект с официальным заданием и Submission Guide.

Проверь каждый критерий преподавателя отдельно.

Проверь:

- All eight assessed tasks.
- Repository structure.
- Exact filenames.
- CSV column names.
- JSON keys.
- UTF-8 encoding.
- Requirements.
- Test coverage.
- Real test results.
- AI evidence.
- Review decisions.
- Teacher checkpoints.
- UML diagrams.
- Licenses.
- Privacy.
- Security.
- Public HTTPS website.
- All three languages.
- Desktop and mobile experience.
- All five submission files.
- Git status.
- Git history.

Убедись, что все ссылки и файлы доказательств существуют.

Не объявляй проект полностью готовым, если обязательные требования не выполнены.

Предоставь финальную таблицу:

Requirement | Status | Evidence | Remaining action

Раздели оставшиеся задачи на:

- Completed.
- Required before submission.
- Optional improvements.

## 16. Stage 11 — Release and submission

После завершения всех обязательных требований и моего финального подтверждения:

- Создай финальные коммиты.
- Отправь изменения на GitHub.
- Проверь публичную доступность репозитория.
- Создай финальный tag v1.0.
- Отправь tag на GitHub.
- Получи полный 40-character commit SHA через git rev-parse v1.0.
- Проверь, что опубликованная версия соответствует финальному релизу.

Предоставь мне:

- Public website URL.
- GitHub repository URL.
- Release tag.
- Full commit SHA.
- Расположение submission.json.
- Расположение всех пяти submission files.
- Точные данные для заполнения Microsoft Forms.
- Финальный submission checklist.

Не отправляй форму сдачи без моего подтверждения.

## 17. Stage 12 — Defense preparation

Когда проект будет готов, подготовь меня к защите.

Объясни простыми словами:

- Что представляет собой сайт.
- Как устроена архитектура.
- Как работают HTML, CSS и JavaScript.
- Как реализовано переключение языков.
- Как обеспечена адаптивность.
- Какие требования были сформулированы.
- Как проводилось тестирование.
- Какие ошибки были обнаружены.
- Какие решения я принял.
- Как использовались Claude, Gemini, Antigravity, Codex и ECC.
- Как обеспечивается безопасность.
- Как сайт опубликован.
- Какие ограничения остались.

Подготовь:

- Краткий сценарий демонстрации.
- Английский текст выступления.
- Возможные вопросы преподавателя.
- Простые и технически правильные ответы.

Основывай объяснения только на реально выполненном проекте.

## 18. Progress reporting

После каждого этапа сообщай:

1. Что было сделано.
2. Какие файлы проверены.
3. Какие файлы изменены.
4. Какие тесты действительно выполнены.
5. Какие требования преподавателя закрыты.
6. Какие проблемы обнаружены.
7. Что осталось.
8. Что конкретно требуется от меня.
9. Насколько проект готов к сдаче и на чём основана оценка.

Поддерживай актуальный список задач.

Не ограничивайся рекомендациями, если можешь реально выполнить действие.

Работай последовательно и самостоятельно, но соблюдай требования индивидуальной работы, реального подтверждения результатов и моей ответственности за проект.

Главный приоритет — не просто красивый сайт, а полное соответствие официальным условиям преподавателя.

## Start now

Начинай прямо сейчас.

Сначала:

1. Найди и проверь основную рабочую копию репозитория.
2. Изучи все прикреплённые документы.
3. Изучи AGENTS.md и CODEX_HANDOFF.md.
4. Выполни Stage 1 — Full project audit.
5. Выполни Stage 2 — Agentic code review с использованием ECC и доступных инструментов.
6. Представь подтверждённые результаты и план дальнейшей работы.
7. Объясни, какие решения необходимо принять мне.

До моего подтверждения результатов первоначального ревью не изменяй исходный код сайта.

Не начинай с общих советов или повторения этого промпта. Приступай к реальной работе с существующим проектом.
~~~~

## Complete response

~~~~text
**Первоначальный аудит и ревью завершены. Проект пока не готов к сдаче.** Проверил основную копию на коммите `4887709`: он совпадает с публичной веткой `main`. Сайт работает локально, но в исходной версии было 0 заполненных строк в `tests.csv`, 0 полных AI-обменов и 0 из 5 готовых файлов сдачи. Подтверждённого адреса InfinityFree нет. Оценка «40%» из handoff не учитывает эти различия.

[Аудит восьми заданий, таблица из 12 замечаний и план завершения](/Users/david/Downloads/tsis01-StudentID/docs/evidence/review-4887709/audit.md) · [Измерения в браузере](/Users/david/Downloads/tsis01-StudentID/docs/evidence/review-4887709/observations.json) · [Запись этого ревью](/Users/david/Downloads/tsis01-StudentID/ai/exchange-06.md)

### Что показала проверка

| Проверка | Результат |
|---|---|
| Навигация | Все 48 переходов открыли нужный раздел на трёх языках при ширине 375 и 1440 px. При 375 px горизонтальной прокрутки нет. |
| Адаптивность | При ширине **1024 px** казахская версия занимает **1153 px**, и кнопки языков уходят за правый край. На телефоне в горизонтальной ориентации последний пункт меню остаётся ниже экрана даже после прокрутки. |
| Клавиатура | После открытия мобильного меню через Enter следующий Tab перескакивает к кнопке «Проекты» в основном содержимом. Escape корректно закрывает меню. |
| Переводы | Заголовок вкладки, описание, язык страницы и описание картинки переключаются. В RU и KK остаётся видимая метка **Core**, а название навигации для скринридера остаётся английским. |
| Отказ загрузки | Если заблокировать `app.js`, все восемь разделов становятся невидимыми. Если заблокировать только словарь, выбор KK помечает английскую страницу как казахскую. При блокировке одного лишь `localStorage` переключение работает. |
| Проекты | UFC и Diabetes открывают один и тот же профиль GitHub. У Business Location AI ссылки нет. Публичные репозитории UFC и Business Location AI найдены и отвечают по HTTPS. |
| Дизайн и безопасность | Все три Mermaid-диаграммы отрисовались. В 42 файловых объектах истории Git проверенные шаблоны секретов, номера телефона и Student ID совпадений не дали. Полная проверка доступности и поведения на хостинге ещё предстоит. |

Свидетельство для задания об AI требует внимания уже сейчас. Handoff утверждает, что первый ответ Antigravity сохранён. В основной копии и ZIP на его месте стоит `TODO`. Первый **код** сохранился в Git. Для подтверждения точного промпта и полного **ответа** нужен исходный диалог. [Файл исходного промпта](/Users/david/Downloads/tsis01-StudentID/docs/evidence/01_initial_prompt.md:32)

### Что нужно от вас сейчас

1. **Решение по исправлениям.** Рекомендую сохранить дизайн и исправить шапку, мобильное меню, поведение при сбое JavaScript и переводы. Для самостоятельной проверки выберите KK и измените ширину окна с 960 до 1024 px. Затем на 375 px откройте меню клавишей Enter и нажмите Tab. Напишите, какие предложения из таблицы принимаете, меняете или отклоняете и почему. [Снимок дефекта шапки](/Users/david/Downloads/tsis01-StudentID/docs/evidence/review-4887709/ru-961.png) · [Меню в горизонтальной ориентации](/Users/david/Downloads/tsis01-StudentID/docs/evidence/review-4887709/menu-667x375.png)
2. **Согласие на публикацию.** Подтвердите отдельно полное имя и город Алматы. Оба уже видны в исходной версии, а в плане приватности стоят TODO. Для контакта достаточно GitHub. Для карточек предлагаю использовать найденные адреса UFC и Business Location AI. Для Diabetes нужен разрешённый командный URL либо карточка без кнопки. [UFC Fight Predictor](https://github.com/muenjmtst/ufc-fight-predictor) · [Business Location AI](https://github.com/muenjmtst/business-location-ai)
3. **Факты и доказательства.** Пришлите исходный обмен Antigravity и сохранившиеся обмены Claude, если они доступны. Для текста сайта нужны официальное название школы на трёх языках, ваша проверка переводов и подтверждённые сведения о занятиях или достижениях, которые вы хотите показать.

В основной копии сохранены англоязычный отчёт, исходные наблюдения, семь снимков и запись текущего обмена. Исходный код сайта остался на проверенной версии. Следующий этап после ваших решений — исправления небольшими коммитами, повтор проваленных проверок и запись результатов по AC-01–AC-08.


~~~~

## Output used

The written audit and review table are part of the delivered answer and are preserved in full in [the baseline report](../docs/evidence/review-4887709/audit.md). Original chat reply links refer to the student's local checkout. The relative links in this record are portable.

## Problems found

See R-01 through R-12 in the report, including language-control overflow, script failure, incorrect project destinations and mobile menu behavior.

## Changes made

The agent recorded the review and its evidence. The reviewed website remained at the baseline commit. Student decisions, implementation, and retests are pending.

## Verification sources

- [Browser observations](../docs/evidence/review-4887709/observations.json) and [keyboard and external-link checks](../docs/evidence/review-4887709/followup.json).
- Course assignment slides, Submission Guide, main repository at commit 4887709fd07dc7598070e79006b77aa98f8a8a1e, and anonymous public GitHub checks.
- Student evaluation and independent reproduction remain pending.

## Evaluation

The review supplied reproducible findings and a baseline for the approved fixes. The statements about pending decisions above describe the time of the original review. The [decision table](../docs/05_ai_review.md), [test results](../docs/04_testing.md) and [launch record](../docs/06_deployment.md) document what happened next.
