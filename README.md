# Al Kawkab Al Massi Doors — Website

A responsive, static business website built with HTML5, CSS3 and vanilla JavaScript. The public site is hosted on GitHub Pages at `https://alkawkabalmassidoors.com/`. This local SEO package is not live until it is merged and GitHub Pages finishes deploying it. Keep the active `CNAME` file in the repository; GitHub Pages remains the hosting backend.

**Business details displayed on the site**

- Email: `shahryarrafaqat87@gmail.com`
- WhatsApp: `+971 58 236 0038`
- WhatsApp link: `https://wa.me/971582360038`
- Shop address displayed: `Shop 13B, Union Mall, Sharjah`
- Currency: AED
- Language: English
- Target market: United Arab Emirates
- Existing promotional copy: “Free site visit for measurements + free door handles.” Confirm that this offer is still valid before republishing.

No other email address or phone number is used. The site does not claim a verified Google Maps pin; its map links open a search for the displayed shop address.

---

## 1. Project structure

```text
alkawkab-al-massi-doors/
├── index.html                  Home page
├── about.html                  About Us page
├── doors.html                  Nine-product catalogue
├── contact.html                Contact page and inquiry form
│
├── css/
│   ├── style.css               Core design system and components
│   └── responsive.css          Breakpoints and mobile navigation
│
├── js/
│   ├── products.js             Source of product names, prices, sizes, photos and inquiry text
│   ├── main.js                 Navigation, detail dialog and progressive enhancements
│   └── contact.js              Form validation and WhatsApp/email hand-off
│
├── scripts/
│   ├── generate_static_catalogue.py  Sync crawlable HTML cards from products.js
│   └── generate_webp.py              Rebuild WebP photo copies from original JPEGs
├── assets/
│   ├── logo/                   Original business logo and emblem
│   ├── icons/                  Apple touch icon
│   └── images/                 Original user-provided JPEG photos plus WebP copies
│
├── favicon.ico                 Generated from the original logo emblem
├── robots.txt                  Allows crawling and points to the custom-domain sitemap
├── sitemap.xml                 Four canonical site URLs
├── CNAME                       Active custom domain for GitHub Pages
├── QA_TEST_REPORT.md           Local QA results, audit limits and deployment notes
├── SEO_AUDIT_REPORT.md         Pre-deployment findings and owner checklist
├── qa-results.json             Machine-readable local validation results
└── README.md                   This file
```

---

## 2. Run the website locally

No build step, package manager or server-side code is required.

### Option A — Python (recommended)

```bash
cd alkawkab-al-massi-doors
python3 -m http.server 8080
```

Then open <http://localhost:8080> in your browser.

### Option B — Node.js

```bash
cd alkawkab-al-massi-doors
npx serve .
```

Open the local address shown in the terminal.

> Opening `index.html` directly by double-clicking may work, but a local server is recommended so that all paths behave the same way as they will on GitHub Pages.

---

## 3. Replace the company logo

The current files were created from your uploaded `logo.jpeg` without redesigning it.

1. Keep the original logo's proportions. Do not stretch it.
2. Replace `assets/logo/al-kawkab-al-massi-logo.jpg` with your new full logo (square image recommended).
3. If you want to change the favicon:
   - Crop only the emblem from the logo.
   - Save a square PNG/JPG.
   - Export a `.ico` file as `favicon.ico`.
   - Optionally update `assets/icons/apple-touch-icon.png` (180 × 180 px).
4. Check the header at desktop and mobile widths. The logo is intentionally displayed at different sizes on scroll; adjust `.brand img` in `css/style.css` and `css/responsive.css` only if necessary.

---

## 4. Replace product photographs

Recommended filenames are already in use:

| File | Product |
|---|---|
| `assets/images/doors/cast-aluminum-door.jpg` | Cast Aluminum Door |
| `assets/images/doors/aluminum-main-gate.jpg` | Aluminum Main Gate — photo supplied by you |
| `assets/images/doors/wpc-simple-door.jpg` | WPC Doors (Simple) |
| `assets/images/doors/wpc-long-sheet-door.jpg` | WPC Doors (Long Sheet Both Sides) |
| `assets/images/doors/simple-aluminum-door.jpg` | Simple Aluminum Door |
| `assets/images/doors/folding-door.jpg` | Folding Door |
| `assets/images/doors/hidden-door.jpg` | Hidden Door |
| `assets/images/doors/sliding-single-door.jpg` | Sliding Door Single |
| `assets/images/doors/sliding-double-door.jpg` | Sliding Door Double |

**To replace a photo:** keep the same JPEG filename and overwrite the original. Then run `python3 scripts/generate_webp.py` to refresh the WebP copy and responsive variants, followed by `python3 scripts/generate_static_catalogue.py` to refresh the static product cards. `generate_webp.py` needs Pillow (`python3 -m pip install Pillow`). If you use a new filename, update the `image` path and image dimensions in `js/products.js` first.

Image tips:

- Use JPEG for original photographs; generated WebP files are smaller browser versions.
- Aim for roughly 900–1600 px on the longest side.
- Keep the original file sizes under about 250 KB per photo where possible.
- Do not add stock photos or AI-generated doors.
- If a new photo needs different cropping, update `object-position` in `css/style.css` for `.product-card__media img`.
- Keep both the original JPEG and its matching `.webp` file in the package.

---

## 5. Update product names and details

Edit the product record in `js/products.js`. This remains the source for names, prices, size text, descriptions, images and WhatsApp inquiry messages. After changes, run:

```bash
python3 scripts/generate_static_catalogue.py
```

This regenerates the crawlable product cards in `index.html` and `doors.html` from the same product data. Visitors and crawlers can read those names, prices, descriptions, photos and enquiry links even when JavaScript is unavailable. JavaScript adds the interactive details dialog and other enhancements. The Contact-page category dropdown also reads from `js/products.js`.

If you rename a WhatsApp message manually, use the URL builder in `js/products.js`; it encodes special characters for the link.

---

## 6. Update prices

In `js/products.js`, edit the `price` and `priceNote` fields:

```js
price: 'AED 1,200',
priceNote: 'per square meter',
```

Leave `priceNote` as an empty string (`''`) for products that are not priced per square meter. The existing product prices remain unchanged; only the **Cast Aluminum Door** is priced per square meter. The new **Aluminum Main Gate** is shown as `Price on request` because no AED amount was supplied.

The hero caption on `index.html` also shows the cast-aluminum price, so update that line too if the price changes:

```html
<span class="hero__caption">Cast Aluminum Door · AED 1,200 per square meter</span>
```

Do not add installation fees, discounts or calculated totals unless you have approved pricing rules.

---

## 7. Update contact information

### Email

The official email is `shahryarrafaqat87@gmail.com`. It appears in:

- `index.html`, `about.html`, `doors.html`, `contact.html` — footer and contact sections
- All four HTML footers — Gmail compose links that open in a new tab
- `contact.html` — Gmail compose link plus an explicit `mailto:` fallback
- `js/contact.js` — the `BUSINESS_EMAIL` constant used by prepared Gmail and mail-app links

If the email ever changes, update **all** of these places. The visible email opens a Gmail compose tab. Keep a `mailto:` fallback on the Contact page and form result for people using another email app.

### WhatsApp number

The number is `971582360038` and appears in:

- `js/products.js` — `WHATSAPP_NUMBER`
- All four HTML pages — header, footer and call-to-action links
- `contact.html` — contact card and prepared-message button

Use the international format **without** `+`, spaces or brackets in `https://wa.me/...` links. Display the readable form `+971 58 236 0038` to visitors.

### Business name / domain

The live website uses `https://alkawkabalmassidoors.com/`. Each page canonical/Open Graph URL, `robots.txt` sitemap location, and `sitemap.xml` use this custom domain. `CNAME` contains `alkawkabalmassidoors.com` and must remain in the repository.

---

## 8. Update WhatsApp messages

Product-specific WhatsApp inquiry messages live in `js/products.js`:

```js
inquiryMessage: 'Hello, I am interested in your ...'
```

The separate **Request a Quote** buttons open `contact.html`; product-specific WhatsApp inquiry links remain available beside them.

The URL builder is also in that file:

```js
function buildWhatsAppUrl(message) {
  return WHATSAPP_BASE_URL + '?text=' + encodeURIComponent(message);
}
```

`encodeURIComponent` correctly encodes spaces, brackets, ampersands and other special characters. Do not hard-code encoded URLs.

The general WhatsApp message used by header/footer buttons is in `js/main.js` under `setupGeneralLinks`.

---

## 9. How the contact form works

1. The visitor fills in all five fields.
2. JavaScript validates the fields and shows inline errors if anything is missing or the email is invalid.
3. On success, the form **prepares** an inquiry and displays it for review.
4. The visitor chooses one of:
   - **Send via WhatsApp** — opens the prefilled message in WhatsApp / WhatsApp Web.
   - **Open Gmail to Send** — opens a prefilled Gmail compose page in a new browser tab.
   - **Use email app instead** — opens a `mailto:` link for the device's configured email app.
   - **Copy Message** — copies the text for manual sending.

Nothing is stored in a database or sent automatically. The page never shows a false “message received” confirmation.

---

## 10. Publish this package to the existing GitHub repository

The active repository is `https://github.com/jd577/alkawkab-al-massi-doors` on branch `main`. The live website is `https://alkawkabalmassidoors.com/`.

1. Copy the package files into the existing repository folder. Keep its hidden `.git` folder and retain the included `CNAME` file.
2. Open PowerShell in the repository folder and run:

```powershell
git add -A
git commit -m "Improve technical SEO and crawlable catalogue"
git push
```

3. Wait for the GitHub Pages deployment to finish. Then check the live pages, `https://alkawkabalmassidoors.com/robots.txt`, and `https://alkawkabalmassidoors.com/sitemap.xml`. These local SEO changes are not live until the push and deployment succeed.

GitHub Pages is already configured for this repository; do not create a new repository or change Pages settings for this update. Search Console verification and sitemap submission are separate owner tasks, not part of this package.

---

## 11. Location and custom-domain status

The homepage, catalogue, Contact page and footer link to a Google Maps search for the displayed text `Shop 13B, Union Mall, Sharjah` in a new tab. This is a search link, not a confirmed map pin. The exact unit number has not been independently verified, so confirm it before treating it as a precise location.

The custom domain `https://alkawkabalmassidoors.com/` is active and points to GitHub Pages. This package retains the current `CNAME` file. No DNS change is part of this update; do not modify DNS records, especially email records such as MX, SPF, DKIM or DMARC.

---

## 12. Product sizes, pricing and catalogue notes

Every product card and details dialog shows `Size: Standard & Custom Sizes`. The catalogue starts with the supplied pricing note:

> Prices can be negotiable on the basis of number of doors you ordered. & Prices might be vary for the states other than Sharjah.

All eight previously supplied prices remain unchanged. The Aluminum Main Gate has no AED amount and is marked `Price on request` rather than using an invented price.

---

## 13. QA and test results

See [`QA_TEST_REPORT.md`](QA_TEST_REPORT.md) for the local test run, Lighthouse scores and limitations. See [`SEO_AUDIT_REPORT.md`](SEO_AUDIT_REPORT.md) for the public-site baseline, exact robots/sitemap content, SEO changes and deployment checklist.

---

## 14. Remaining limitations and owner checks

- The sliding-single and sliding-double JPEGs are currently identical; the single-door entry labels its photo as a representative sample. Replace it with a dedicated original photo when available, then regenerate WebP and static catalogue files.
- The homepage keeps the complete supplied cast-aluminum photo, with its caption below and outside the image. The Aluminum Main Gate card uses the supplied gate photo.
- The contact form is a transparent hand-off, not a server-side email service.
- Confirm that the existing “Free site visit for measurements + free door handles” offer is still active before republishing.
- Confirm the displayed `Shop 13B` unit before treating the Google Maps search as a verified precise location.
- The custom-domain website is live, but this package's updated SEO files are local until pushed and deployed.
- Google Search Console verification and sitemap submission are owner tasks; no indexing or ranking outcome is guaranteed.
- No warranty, certification, review, award, or company-history claims are added.
