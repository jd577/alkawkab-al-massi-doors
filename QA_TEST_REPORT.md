# QA Test Report — Technical SEO package

**Report date:** 26 November 2026  
**Package:** Full custom-domain technical SEO update  
**Test target:** Local copy served at `http://127.0.0.1:8080`  
**Browsers:** Playwright Chromium and Firefox; JavaScript-disabled Chromium check  
**Machine-readable results:** `qa-results.json`  
**Public deployment:** Not performed

## Summary

> **167 automated checks passed; 0 failed.** The checks cover the local package only. The custom-domain public site is still serving the previous deployment until the package is pushed and GitHub Pages deploys it.

## Key results

| Area | Result | What was checked |
|---|---:|---|
| Page metadata | PASS | Four unique titles and descriptions, canonical URLs, Open Graph/Twitter tags and `index, follow` directives. |
| Robots and sitemap | PASS | Exact robots directive points to the custom-domain sitemap; sitemap XML parses and lists only the four canonical pages. |
| Structured data | PASS | JSON-LD parses; page types, unique IDs, the single LocalBusiness entity and nine-item catalogue list are consistent. No Product/Offer, reviews, hours, or unconfirmed details were added. |
| Product catalogue | PASS | Nine existing entries, names, amounts, size text, descriptions, images, quote links and encoded WhatsApp text match `js/products.js`. |
| JavaScript-independent content | PASS | Homepage featured cards and all nine Doors cards are present in the initial HTML; browser checks with JavaScript disabled can read names and prices. |
| Category coverage | PASS | Six category summaries and links point to the corresponding catalogue cards. |
| Internal links and assets | PASS | Local page links, fragment targets, CSS/JS, original JPEGs and WebP variants resolve. |
| Contact form | PASS | Empty-form validation, prepared inquiry text, WhatsApp/Gmail hand-off links and `mailto:` fallback checked. Nothing is reported as automatically sent. |
| Product details | PASS | Product dialog opens with the gate price shown as “Price on request,” exact size text, correct image source and quote route. |
| Images | PASS | Original homepage photo remains full and uncropped, caption is below/outside it, WebP loads in both browsers, and JPEG fallbacks remain. |
| Responsive layout | PASS | No horizontal overflow across all four pages at 320, 375, 425, 768, 1024 and 1366 px in Chromium and Firefox. |
| Runtime/network | PASS | No JavaScript/page errors or failed first-party browser requests during the stable-page test. |
| Deployment domain | PASS | `CNAME` still contains `alkawkabalmassidoors.com`; no DNS files or settings were changed. |
| Googlebot User-Agent | PASS, limited | A local request with the literal `Googlebot` User-Agent returned HTTP 200. This does not confirm Google's real crawler or indexing. |

## Lighthouse (local mobile lab run)

| Page | Performance | Accessibility | Best practices | SEO |
|---|---:|---:|---:|---:|
| Home | 99 | 100 | 100 | 100 |
| About | 100 | 100 | 100 | 100 |
| Doors | 100 | 100 | 100 | 100 |
| Contact | 100 | 100 | 100 | 100 |

Lighthouse still lists potential savings for compression/cache headers, CSS/JavaScript minification and some image sizing. These results came from a local Python static server; its response headers differ from production GitHub Pages. They are not field performance data or ranking scores.

## Public-site baseline checked separately

Before this package is deployed, the live site was checked read-only:

- Home, About, Doors, Contact, `robots.txt` and `sitemap.xml` returned HTTP 200.
- HTTP and `www` variants redirected to the non-`www` HTTPS root with one 301 hop.
- The live robots file and valid sitemap still pointed to `jd577.github.io`, not the custom domain.
- Live canonical tags also used the GitHub Pages host.
- The raw live homepage and Doors HTML had no product cards; JavaScript built them after load.
- `/index.html` returned the same homepage body as `/` with HTTP 200; it was not separately redirected.
- A literal `Googlebot` User-Agent received the same raw page body as a standard User-Agent. This is not evidence of an actual Google crawl.
- 13 unique first-party resources/URLs fetched from the live pages returned HTTP 200. Live responsive checks passed 50/50 across Chromium/Firefox and six viewport widths.

See `SEO_AUDIT_REPORT.md` for the detailed findings, new crawler-file contents and deployment steps.

## Test limitations and owner checks

- All package tests were local. The SEO update has not been pushed or tested on the deployed version.
- Googlebot's real crawler IPs, Google Search Console coverage, indexing, and rankings were not verified. Search Console verification and sitemap submission remain owner tasks.
- The Google Maps links are searches, not a verified location pin. Confirm the exact Shop 13B unit before treating it as a precise address.
- Confirm that the existing free site-visit/door-handle promotional copy is still valid before republishing.
- WhatsApp, Gmail and Maps destinations were tested for link format or with controlled browser stubs; no real message or email was sent and no account sign-in was performed.
- No physical-device or manual screen-reader test was performed.
- The two sliding-door JPEG files are identical; the single-door listing identifies its image as a representative sample.

## Deployment status

The existing `CNAME` is preserved, and the package is ready for review in the current GitHub repository. **No Git push, DNS change, Search Console setup, Google Business Profile action or deployment was performed by these tests.**