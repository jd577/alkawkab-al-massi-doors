# Al Kawkab Al Massi Doors — Website

A responsive, static business website built with HTML5, CSS3 and vanilla JavaScript. The previously published version is live at `https://jd577.github.io/alkawkab-al-massi-doors/`. This ZIP contains the next requested update; it is not published until you copy it into the existing repository and push it. The custom domain is inactive, so the package has no `CNAME` file.

**Official contact details used throughout the site**

- Email: `shahryarrafaqat87@gmail.com`
- WhatsApp: `+971 58 236 0038`
- WhatsApp link: `https://wa.me/971582360038`
- Shop address: `Shop 13B, Union Mall, Sharjah`
- Special offer: Free site visit for measurements + free door handles
- Currency: AED
- Language: English
- Target market: United Arab Emirates

No other email address or phone number is used. The shop address above is the only business location shown.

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
│   ├── products.js             SINGLE SOURCE for products, prices and WhatsApp text
│   ├── main.js                 Navigation, product cards, detail dialog, general links
│   └── contact.js             Form validation and WhatsApp/email hand-off
│
├── assets/
│   ├── logo/
│   │   ├── al-kawkab-al-massi-logo.jpg   Full official logo (header/footer)
│   │   └── logo-emblem.jpg               Cropped emblem (favicon source)
│   ├── icons/
│   │   └── apple-touch-icon.png
│   └── images/doors/           Original door photographs, including your new main-gate photo
│
├── favicon.ico                 Generated from the original logo emblem
├── robots.txt
├── sitemap.xml
├── QA_TEST_REPORT.md           Full QA results, bugs and limitations
├── qa-results.json             Machine-readable automated test log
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

**To replace a photo:** keep the same filename and overwrite the file, or change the `image` path in `js/products.js` if you use a different filename.

Image tips:

- Use JPEG for photographs.
- Aim for roughly 900–1600 px on the longest side.
- Keep file sizes under about 250 KB per photo where possible.
- Do not add stock photos or AI-generated doors.
- If a new photo needs different cropping, update `object-position` in `css/style.css` for `.product-card__media img`.

---

## 5. Update product names

Open `js/products.js`. Each product has a `name` field:

```js
{
  id: 'cast-aluminum-door',
  name: 'Cast Aluminum Door',
  ...
}
```

Change the text inside the quotes. The name automatically updates on:

- The homepage featured cards
- The full catalogue
- The product detail dialog
- The WhatsApp messages
- The contact form dropdown

If you rename a WhatsApp message manually, see section 9.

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

These appear in page titles, meta tags, the logo alt text, structured data, `robots.txt`, `sitemap.xml` and `QA_TEST_REPORT.md`. Canonical links currently use the GitHub Pages URL; no `CNAME` is included.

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

## 10. Publish these changes to the existing GitHub repository

The active repository is `https://github.com/jd577/alkawkab-al-massi-doors` on branch `main`. The existing Pages site is `https://jd577.github.io/alkawkab-al-massi-doors/`.

1. Extract the ZIP into the folder above your existing `alkawkab-al-massi-doors` repository folder, then replace the website files. Keep the hidden `.git` folder and do not add a `CNAME` file.
2. Open PowerShell in the repository folder and run:

```powershell
git add .
git commit -m "Update door catalogue and location"
git push
```

3. Wait for the GitHub Pages deployment to finish, then refresh the website. The update in this ZIP remains unpublished until the push succeeds.

GitHub Pages is already configured for this repository; do not create a new repository or change Pages settings for this update.

---

## 11. Location and custom-domain status

The homepage address, catalogue shop link, contact-page address and footer address open a Google Maps search for `Shop 13B, Union Mall, Sharjah` in a new tab. The visible shop address is the one supplied for the business.

The site currently uses GitHub Pages only. `alkawkabalmassidoors.com` is not active and this package intentionally omits `CNAME`. Do not change DNS records as part of publishing this update, especially email records such as MX, SPF, DKIM or DMARC. If custom-domain setup is revisited later, coordinate with the person managing the domain and review their DNS screenshot first; never ask for their password.

---

## 12. Product sizes, pricing and catalogue notes

Every product card and details dialog shows `Size: Standard & Custom Sizes`. The catalogue starts with the supplied pricing note:

> Prices can be negotiable on the basis of number of doors you ordered. & Prices might be vary for the states other than Sharjah.

All eight previously supplied prices remain unchanged. The Aluminum Main Gate has no AED amount and is marked `Price on request` rather than using an invented price.

---

## 13. QA and test results

See [`QA_TEST_REPORT.md`](QA_TEST_REPORT.md) for:

- Functional, form, negative, responsive, browser, SEO and deployment tests
- Actual pass/fail results
- Bugs found and fixed
- Lighthouse scores
- Remaining limitations

---

## 14. Remaining limitations

- Only one sliding-door photograph was supplied. The same image is currently used for **Sliding Door Single** and **Sliding Door Double**. Replace `assets/images/doors/sliding-single-door.jpg` when a dedicated photo is available.
- `WPC with sheet.jfif` was intentionally not used, according to the approved photo mapping.
- The homepage cast-aluminum photo remains the full supplied door image with its caption below it. The new Aluminum Main Gate card uses the photo you provided.
- The contact form is a transparent hand-off, not a server-side email service.
- The previously published version is live at `https://jd577.github.io/alkawkab-al-massi-doors/`; this package must still be pushed to publish the new main-gate and address changes.
- The custom domain is not active. No warranty, certification, or company history is stated because none was supplied.
