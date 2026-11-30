# Deployment and launch

The portfolio went live on 30 November 2026 on the free InfinityFree hosting plan. [Open the portfolio](https://david-sebelev.infy.click/).

The initial launch used source revision `834147d`. The contents of `src/` were uploaded to `htdocs/`, including the HTTPS redirect in `.htaccess`.

## Checks on the hosted site

- On 30 November 2026, the author confirmed that the public portfolio link opened on both a phone and a computer.
- Safari opened the portfolio on the public HTTPS address.
- Chromium loaded the live page and selected Kazakh, Russian and English at both 375 px and 1280 px. Project navigation worked at both widths, including through the mobile menu. Both project links and the author's mail link were present. The page fit the viewport in all six cases.
- The hosted HTML, stylesheet, both JavaScript files and SVG each returned HTTP 200 and matched the local files byte for byte.
- A separate browser visit starting on HTTP reached the HTTPS portfolio. InfinityFree set the technical browser-check cookie `__test` on a fresh visit. The live privacy text discloses it.
- The content itself supports a JavaScript-free fallback. Visitors may need JavaScript to pass InfinityFree’s initial browser check.

[Browser observations and hashes](evidence/launch-834147d/live.json) · [Desktop](evidence/launch-834147d/desktop.png) · [Mobile](evidence/launch-834147d/mobile.png)

## Cyrillic typography update

Source revision `4d42cc2` was deployed on 30 November 2026. The served HTML, CSS, font and license matched the local files. Chromium rendered the entire Russian and Kazakh introduction in the bundled PT Serif at five widths from 320 to 1280 px. [Published Kazakh introduction at 375 px](evidence/typography-4d42cc2/live-kk-375.png).
