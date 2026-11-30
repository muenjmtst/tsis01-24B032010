# Requirements baseline

> Requirements baseline prepared with Claude before implementation. The [content inventory](02_content_privacy.md) records the author's release approval for the published text.

## Target audience
- Teachers and course staff who assess this work.
- Recruiters and internship hosts looking at a first-year-style portfolio.
- Classmates and peers interested in the author's projects.
- Visitors who read Kazakh, Russian or English.

## User goals
- Quickly understand who the author is: education (KBTU, Information Systems, SITE), interests (AI/ML, computer vision), skills and projects.
- Read everything in a preferred language (kk / ru / en) on desktop or phone.
- Reach the author safely and open his public GitHub projects.

## Scope
In scope: a single-page personal website with sections intro, education, subjects, activities, projects, plans, contact, privacy; three languages; responsive layout; deployed on InfinityFree over HTTPS; public GitHub repository with the full engineering evidence required by TSIS #01.

## Constraints
- Deadline: 6 December 2026, 23:59 (UTC+5).
- Free hosting only (InfinityFree + free subdomain); no purchased host, domain or vibe-coding subscription.
- Code is generated with Antigravity and reviewed with Codex; the author reviews and understands every line.
- Static site, no login, no backend.
- Public repository: no secrets, phone, address, grades, documents or private photos.

## Risks
| ID | Risk | Mitigation |
| --- | --- | --- |
| R-01 | Short deadline | Daily plan, buffer day, early deployment |
| R-02 | Hosting outage or restrictions | Deploy early, record limitations, keep a local backup |
| R-03 | Weak or wrong Kazakh/Russian/English text | Author reviews all translations himself |
| R-04 | Oversharing personal data | Public/private/omitted classification in docs/02_content_privacy.md |
| R-05 | AI-generated code with unused or unsafe parts | Manual inspection, agentic review by Codex, findings verified by the author |
| R-06 | Site too similar to others | Own design, own wording, own content |

## Exclusions
- User accounts, authentication and private areas.
- Backend, database and contact forms that store data.
- Paid features, analytics trackers and third-party widgets.
- Publishing phone number, home address, grades or documents.

## Backlog and iterations
Requirement IDs, user stories and acceptance criteria are in `requirements.csv` (10 FR, 6 NFR, 6 US, 8 AC).

| Iteration | Content |
| --- | --- |
| 1 | FR-01 to FR-07, NFR-01 to NFR-04, US-01 to US-04 (core content and language switching) |
| 2 | FR-08 to FR-10, NFR-05, NFR-06, US-05, US-06 (contact, privacy, navigation, mobile polish, performance) |

### What changed after supervision checkpoints
The student reported no instructor feedback by 30 November 2026. No requirement changes are attributed to a supervision checkpoint. See the [checkpoint record](08_checkpoints.md).
