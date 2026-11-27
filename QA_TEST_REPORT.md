# QA Test Report — Al Kawkab Al Massi Doors

**Report date:** 2026-11-26  
**Package:** Updated GitHub Pages release for `alkawkab-al-massi-doors`  
**Test target:** Updated local package served at `http://127.0.0.1:8080`  
**Browsers:** Playwright Chromium and Firefox  
**Machine-readable results:** `qa-results.json`

## Summary

> **236 automated checks passed; 0 failed.** The updated package has been tested locally. These changes are **not yet on the public website**; they need to be pushed to the GitHub repository first.

## Main checks

| Area | Result | What was checked |
|---|---:|---|
| Page loading | PASS | Home, About, Doors and Contact return HTTP 200 in both browsers. |
| Navigation | PASS | Header/footer routes, active-page state and logo link. |
| Quote buttons | PASS | Product-card and dialog quote buttons open Contact Us; this was clicked from both the homepage and catalogue. |
| WhatsApp | PASS | General and product-specific actions use `wa.me/971582360038`, open a new tab and carry the expected message. |
| Products/prices | PASS | Eight product names, AED prices and the cast-aluminum per-square-meter label. |
| Images | PASS | All eight product photos load with alt text and use `object-fit: contain`. The homepage shows the complete supplied door photo, with only the phone UI trimmed. Its caption is below the photo. |
| New content | PASS | Special offer, photo-sample note, WhatsApp link and `Shop 13B, Union Mall, Sharjah` on the relevant pages and footers. |
| Email | PASS | All visible email links open a pre-addressed Gmail compose page in a new tab; Contact Us also provides an explicit `mailto:` fallback. |
| Contact form | PASS | Required fields, invalid email, message length, special characters, WhatsApp/Gmail handoff links, Gmail and mailto recipient/subject/body prefills, copy and clear buttons, and honest “not sent yet” status. |
| Product details | PASS | Product detail dialog opens/closes; its quote button leads to Contact Us. |
| Responsive layout | PASS | No horizontal overflow on all four pages at 320, 375, 425, 768, 1024, 1366 and 1920 px in Chromium and Firefox. |
| Runtime/resources | PASS | No JavaScript errors, unexpected failed requests or site-resource 4xx/5xx responses. |
| SEO/deployment files | PASS | Titles/canonicals checked; `robots.txt`, `sitemap.xml` and favicon served correctly. No `CNAME` is included for GitHub-only hosting. |

## Lighthouse results

Lighthouse was run against the updated local package with mobile emulation. Scores are out of 100.

| Page | Performance | Accessibility | Best practices | SEO |
|---|---:|---:|---:|---:|
| Home | 98 | 100 | 100 | 100 |
| About | 100 | 100 | 100 | 100 |
| Doors | 97 | 100 | 100 | 100 |
| Contact | 100 | 100 | 100 | 100 |

## Testing limits

- WhatsApp and Gmail clicks were tested with controlled browser stubs to check the destination URLs and new-tab behavior. No real message or email was sent.
- The copy button was tested with a controlled clipboard stub; the host computer’s physical clipboard was not changed.
- Gmail compose requires the visitor to sign in to Gmail if they are not already signed in. The `mailto:` alternative depends on their device’s email-app settings.
- No manual screen-reader or physical-device test was performed.
- Publishing the updated package to GitHub Pages is pending the repository push. The public site should be checked again after the update is published.
