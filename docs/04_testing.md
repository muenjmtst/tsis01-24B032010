# Testing, security and quality

## Local regression checks

The agent retested the implementation at `aacb6ba` on 30 November 2026 against the initial [audit and failures](evidence/review-4887709/audit.md). The site ran from `src/` on a local HTTP server. Chromium 159.0.8154.6 drove the regression matrix with Playwright. ECC Chrome DevTools independently inspected the navigation, translations, network and console. No browser test package is shipped with the site.

The [official test register](tests.csv) records 14 executed local cases. A PASS applies to the stated steps at the tested commit. [Raw browser measurements](evidence/stage3-aacb6ba/retest.json) and [touch, dictionary and content checks](evidence/stage3-aacb6ba/supplement.json) provide the observations. The automated touch test used mobile emulation.

| Acceptance criterion | Local tests | Outcome and scope |
| --- | --- | --- |
| AC-01 | T-02 | Russian labels, metadata and dictionary-bound content passed. |
| AC-02 | T-03, T-11, T-12 | Language switching, dictionary coverage and storage fallback passed. Human translation review remains open. |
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

The public InfinityFree HTTPS URL, hosted assets, browser-engine compatibility and testing with another person are pending. The technical language checks cannot certify translation quality or approve personal disclosures.

## Manual user testing

No participant session has been recorded. Ask another person to choose a language, open the menu on a phone, locate the school, open a project, and find Contact. Record the date, anonymous participant label, device/browser, observed outcome, comments and any defects after the session occurs.
