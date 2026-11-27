# QA Test Report — Al Kawkab Al Massi Doors

**Report date:** 2026-11-26  
**Package:** Final requested local update, not yet published  
**Test target:** `http://127.0.0.1:8080`  
**Browsers:** Playwright Chromium and Firefox  
**Machine-readable results:** `qa-results.json`

## Summary

> **284 automated checks passed; 0 failed** across Chromium and Firefox. The tests ran against the updated local package. The ZIP has not been pushed; the previously published GitHub Pages version remains live until the repository is updated.

## Main checks

| Area | Result | What was checked |
|---|---:|---|
| Page loading | PASS | Home, About, Doors and Contact return HTTP 200 in both browsers. |
| Catalogue | PASS | Nine door types display, including Aluminum Main Gate with the customer-supplied image. The eight earlier prices are unchanged; the new gate is labelled “Price on request” because no AED amount was supplied. |
| Size details | PASS | Every product card and the product-details dialog show “Size: Standard & Custom Sizes”. |
| Pricing note | PASS | The requested pricing note is above the product listings; the previous per-square-meter-only note was removed. Existing product prices remain present. |
| Sample note | PASS | Updated note appears on Home and Doors, with a correctly addressed WhatsApp link and a shop-location link. |
| Home address | PASS | “Shop 13B, Union Mall, Sharjah” appears below the business name, links to a Google Maps search in a new tab, and is followed by the requested UAE supply-and-installation line. |
| Product actions | PASS | All product quote actions lead to Contact Us; product WhatsApp links use `https://wa.me/971582360038` with product-specific encoded messages. |
| Special offer | PASS | “Free site visit for measurements + free door handles.” appears on Home, Doors and Contact. |
| Contact and email | PASS | Shop address is linked to Maps; Gmail compose opens in a new tab with the official email; the `mailto:` fallback remains available. |
| Contact form | PASS | Required fields and email validation, all nine categories, long text, special characters, WhatsApp/Gmail hand-offs, copy and clear controls were tested. The form does not claim to send automatically. |
| Product details | PASS | Details dialog opens and closes; the new gate image, quote status, size, quote action and WhatsApp action were checked. |
| Responsive layout | PASS | No horizontal overflow on all four pages at 320, 375, 425, 768, 1024, 1366 and 1920 px in both browsers. Mobile navigation also passed. |
| Runtime/resources | PASS | No JavaScript console errors or unexpected failed requests on the tested pages. Local images loaded with meaningful alt text. |
| Deployment files | PASS | `robots.txt`, sitemap and favicon served; no `CNAME` is included for the GitHub-only deployment. |

## Lighthouse results

Lighthouse was run against the local package with mobile emulation. Scores are out of 100. The table shows the latest recorded run for each page.

| Page | Performance | Accessibility | Best practices | SEO |
|---|---:|---:|---:|---:|
| Home | 100 | 100 | 100 | 100 |
| About | 100 | 100 | 100 | 100 |
| Doors | 98 | 100 | 100 | 100 |
| Contact | 100 | 100 | 100 | 100 |

The table shows the latest complete four-page run. Lighthouse Performance varied between repeated Home runs (78–100); this timing-sensitive score is recorded as measured. Accessibility, Best Practices and SEO scored 100 on each page.

## Testing limits

- WhatsApp, Gmail and Google Maps destination clicks were checked with controlled browser stubs. No real message or email was sent, and no external map navigation was completed during the automated test.
- The copy button used a controlled test clipboard; the host computer’s clipboard was not changed.
- Gmail compose requires the visitor to sign in if they are not already signed in. The `mailto:` alternative depends on the visitor’s device settings.
- No manual screen-reader or physical-device test was performed.
- The Aluminum Main Gate has no supplied AED price, so it is shown as “Price on request”.
- The custom domain is inactive. This package intentionally has no `CNAME`; these changes still need to be copied into the existing repository and pushed to publish them.
