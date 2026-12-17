# Calorie Tools: private calorie & macro tracker

Everything runs in your browser. No accounts, no servers, no analytics, and the page makes zero network requests.

## Use it
- **Quickest:** open `index.html` in any modern browser (double-click it). Data is saved in that browser's IndexedDB.
- **As an installable offline app (PWA):** host this whole folder on any static HTTPS host (GitHub Pages, Netlify drop, your own server) or run `python3 -m http.server` in it and open http://localhost:8000. Then use "Add to Home Screen" / "Install app". The service worker (`sw.js`) caches the app so it works offline.

## Barcode scanner
Tap **▦ Scan a barcode** (Today, the ＋ menu, Foods, or inside the meal logger). It reads EAN-13, UPC-A, EAN-8 and short UPC-E codes (common on cans), plus product QR codes, from the live camera or a photo, or you can type the number. Damaged barcodes are read by combining digits from many scan lines, and one completely unreadable digit is recovered from the check digit. Unknown products are looked up on Open Food Facts automatically (only the barcode number is sent). Decoding happens on the device: the browser's built-in BarcodeDetector where available, otherwise a small decoder built into the file (so iPhones work too). Codes are matched only against foods you've saved. The first scan of a product asks you to enter its label values once, and after that it's recognised instantly. Live camera needs HTTPS or localhost. When you open the file directly, use "Scan from a photo".

## Online lookups (optional)
When a food or barcode isn't known on the device, a 🌐 button can search USDA FoodData Central and Open Food Facts. Lookups only happen when you tap that button, and only the search words or the barcode number are sent. Results are saved as your own foods, so they work offline next time. You can turn this off under Settings → Online lookups. USDA's shared demo key allows about 30 searches an hour, and a free personal key from api.data.gov raises that.

## Encrypted Google Drive sync (optional)
Settings → Google Drive sync keeps several devices in step. Data is encrypted in the browser (AES-256-GCM, key from your passphrase via PBKDF2-SHA-256, 310,000 rounds) before upload, and stored in Drive's hidden app-data folder (scope `drive.appdata`, so the app can't see your other files). Use the same passphrase on every device. If you lose it, the Drive copy can't be recovered.

One-time setup: you need a free Google OAuth Client ID.
1. Go to https://console.cloud.google.com/ and create a project.
2. Open APIs & Services → Library → **Google Drive API** → Enable.
3. Open APIs & Services → OAuth consent screen. Choose External, keep it in Testing, and add your own Google account as a test user.
4. Open APIs & Services → Credentials → Create credentials → OAuth client ID → **Web application**. Under Authorized JavaScript origins, add `https://frankwilliamcarl-cmyk.github.io`.
5. Copy the Client ID into Settings → Google Drive sync. You can also put it in `GOOGLE_CLIENT_ID` in `index.html`, so every device has it. Client IDs aren't secret.

## Third-party code
`jsQR.js` (QR decoding) is jsQR 1.4.0 by Cosmo Wolfe, Apache License 2.0 (see `jsQR-LICENSE.txt`).

## Files
- `index.html`: the whole app (CSS + JS + food database inside, commented).
- `manifest.webmanifest`, `sw.js`, `icon*.png`, `icon.svg`: only needed for install/offline mode.

## Customizing
- Food database: edit the `FOOD_DATA` block in `index.html` (one food per line, format documented above it), or add foods in the app under Foods → New food.
- Colors / theme: CSS variables at the top of `index.html`.
- Meal times, goals defaults: `mealForNow()` and `DEFAULT_SETTINGS`.

Calorie values are estimates from typical reference data. Check labels for branded foods.
