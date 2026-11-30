# Testing, security and quality

## Local regression checks

The agent retested the implementation at `aacb6ba` on 30 November 2026 against the initial [audit and failures](evidence/review-4887709/audit.md). The site ran from `src/` on a local HTTP server. Chromium 159.0.8154.6 drove the regression matrix with Playwright. ECC Chrome DevTools independently inspected the navigation, translations, network and console. No browser test package is shipped with the site.

The [official test register](tests.csv) records the first 14 local cases from Stage 3. A PASS applies to the stated steps at the tested commit. [Raw browser measurements](evidence/stage3-aacb6ba/retest.json) and [touch, dictionary and content checks](evidence/stage3-aacb6ba/supplement.json) provide the observations. The automated touch test used mobile emulation.

| Acceptance criterion | Local tests | Outcome and scope |
| --- | --- | --- |
| AC-01 | T-02 | Russian labels, metadata and dictionary-bound content passed. |
| AC-02 | T-03, T-11, T-12 | Language switching, dictionary coverage and storage fallback passed. The author subsequently approved the published wording in all three languages for v1.0. See the [content inventory](02_content_privacy.md). |
| AC-03 | T-13 | University, degree and school rendered in every language. Official school wording remains open. |
| AC-04 | T-06, T-07 | Both published project links opened their repositories. The student specified a disabled button for Diabetes. |
| AC-05 | T-14 | Plans text matched the current draft inventory. |
| AC-06 | T-08 | Professional profile opened successfully. |
| AC-07 | T-01 | The 375 px layout and eleven other widths passed in three languages. |
| AC-08 | T-04, T-05, T-09, T-10 | 96 navigation clicks, keyboard focus, touch scrolling and fallback anchors passed. |

## Defects and corrections

At 1024 px the original KK page was 1153 px wide. The [updated header](evidence/stage3-aacb6ba/kk-1024.png) fits all controls inside 1024 px. On the original 667×375 page the last link started below y=419. The corrected menu scrolled 107 px in the touch test, and the last link ended at y=356.375. [Landscape screenshot](evidence/stage3-aacb6ba/menu-667x375.png)

With app.js blocked, the original page hid all eight sections. The fixed fallback exposes the English content and native links. The baseline also mislabeled English as KK when translations.js was missing. The new controls remain disabled until their language data and handlers are available. [Fallback screenshot](evidence/stage3-aacb6ba/app-blocked-projects.png)

The two former project CTAs opened the same profile. The corrected links opened the verified UFC and Business Location repositories and Chromium reported HTTP 200 for both. The Diabetes button has translated unavailable text and is disabled.

## Security, dependability and remaining checks

Normal ECC reload returned six successful responses including the avatar reused as the favicon, and the console had no messages. The local harness observed no page exceptions during the normal interactions. The reduced-motion test reported automatic scrolling and eight opaque sections. Disabling IntersectionObserver also left all sections visible. There are no forms, input submission endpoints or login flows to test. The baseline history scan and its limits are recorded in the initial audit.

At the end of Stage 3, hosted checks, cross-engine checks and a session with another person were pending. The technical language checks cannot certify translation quality or approve personal disclosures.

## Stage 4 coverage review

On 30 November 2026, the 14 Stage 3 rows already referenced every AC from AC-01 to AC-08. Gaps remained in cross-engine operation, automated accessibility, measured first-load transfer, browser privacy state, navigation history, language defaults, current Git history and recoverability. Some areas had observations in the initial audit but no dedicated test row for this revision.

The agent added and executed T-15 through T-28 against repository commit `a5f211a` (same website as `aacb6ba`). All 14 new cases passed their stated assertions. The register now contains 28 executed local cases across both stages. [Per-test observations](evidence/stage4-a5f211a/results.json) and [axe scans](evidence/stage4-a5f211a/axe.json) accompany the register.

| Additional coverage | Tests | Observed result |
| --- | --- | --- |
| Different browser engines; AC-08 | T-15, T-16 | Firefox 159.0 and Playwright WebKit 27.2 each passed 9 language/viewport combinations, including 667×375 landscape. WebKit is an engine test. No physical iPhone or branded Safari test is claimed. |
| Accessibility and semantics; NFR-02 | T-17, T-22, T-23, T-28 | Nine axe scans reported no automated violations. Axe marked contrast incomplete; the follow-up measured all 44 flagged node/state observations. The minimum ratio was 6.29:1. The skip link, keyboard language controls, document outline, localized image alternative and grading markers were also checked. |
| Performance and assets; NFR-05 | T-18, T-23 | Chromium received 64,739 bytes across five cold local requests, below the 1.5 MB budget. A separate ECC reload recorded six HTTP 200 responses including the favicon request and an empty console. |
| Runtime privacy and Git integrity; NFR-03/04 | T-19, T-24, T-25 | No third-party requests or cookies were observed on loopback. Only the language code was stored. The scoped history scan found no matching secret or phone signatures. Local Git could reproduce all tracked website files; the tracked remote still contains an earlier site version. |
| Language defaults, navigation continuity and failure handling; AC-02/08 | T-20, T-21, T-26, T-27 | Browser locale fallback, invalid saved preference, direct file preview, missing single-key fallback, deep linking and Back/Forward passed. |

The evidence for AC-01, AC-03, AC-04 and AC-05 continues to include the corresponding Stage 3 rows above. AC-06 also has T-19. AC-07 retains the Stage 3 width matrix, supplemented by the width assertions in both compatibility cases. Extra checks without an AC ID are allowed by the Submission Guide.

Forms, authentication and server-side input validation are inapplicable to this static site. At the end of the initial audit, outstanding items included a real session with another person, the student's language/content approval, and live HTTPS, assets, privacy and desktop/mobile checks after InfinityFree deployment. The alternative visual concepts are proposals. Repeat affected layout, contrast, language and navigation checks if a redesign is implemented.

## Editorial redesign regression

The approved light layout was implemented at `e4a6e91`. The agent repeated the affected checks on the local website. Chromium passed all 36 viewport/language combinations and 96 anchor clicks, as well as the failure-mode, keyboard and external-link checks. The selected language uses a persistent underline. WebKit and Firefox each passed their nine language/viewport combinations. Nine collapsed-content axe scans and two additional expanded-content scans reported no automated violations. The 24 keyboard disclosure combinations covered four controls, two widths and three languages. This local run is separate from the participant session.

[Full results](evidence/editorial-e4a6e91/observations.json) · [Desktop](evidence/editorial-e4a6e91/desktop.png) · [Mobile](evidence/editorial-e4a6e91/mobile.png)

## Manual user testing

One participant found the language selector, previous school, available repositories and GitHub contact. They understood why Diabetes had no source link. After the session, the author suggested a direct contact option and supplied an email address. See the [peer test tasks and reported observations](peer-test.md).

## Typography and cold load after publication

T-31 checked the bundled PT Serif face in the Russian and Kazakh introduction. See the last row of the [test register](tests.csv) and the [hosted verification](06_deployment.md#cyrillic-typography-update).

On 30 November 2026, the T-18 size check was repeated locally with site source revision `4d42cc2`. Fresh Chromium contexts at 1280 × 740 px received 414,533 response-body bytes for Russian and Kazakh, and 55,485 for English. The difference was the 359,048-byte font. All three loads met the 1.5 MB budget. The measurement excludes HTTP headers and InfinityFree's browser check. [Per-resource cold-load measurements](evidence/typography-4d42cc2/cold-load.json).
