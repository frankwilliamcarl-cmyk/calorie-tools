# Calorie Tools: private calorie & macro tracker

Everything runs in your browser. No accounts, no servers, no analytics, and the page makes zero network requests.

## Use it
- **Quickest:** open `index.html` in any modern browser (double-click it). Data is saved in that browser's IndexedDB.
- **As an installable offline app (PWA):** host this whole folder on any static HTTPS host (GitHub Pages, Netlify drop, your own server) or run `python3 -m http.server` in it and open http://localhost:8000. Then use "Add to Home Screen" / "Install app". The service worker (`sw.js`) caches the app so it works offline.

## Barcode scanner
Tap **▦ Scan a barcode** (Today, the ＋ menu, Foods, or inside the meal logger). It reads EAN-13, UPC-A and EAN-8 codes from the live camera or from a photo, or you can type the number. Decoding happens on the device: the browser's built-in BarcodeDetector where available, otherwise a small decoder built into the file (so iPhones work too). Codes are matched only against foods you've saved. The first scan of a product asks you to enter its label values once, and after that it's recognised instantly. Live camera needs HTTPS or localhost. When you open the file directly, use "Scan from a photo".

## Online lookups (optional)
When a food or barcode isn't known on the device, a 🌐 button can search USDA FoodData Central and Open Food Facts. Lookups only happen when you tap that button, and only the search words or the barcode number are sent. Results are saved as your own foods, so they work offline next time. You can turn this off under Settings → Online lookups. USDA's shared demo key allows about 30 searches an hour, and a free personal key from api.data.gov raises that.

## Files
- `index.html`: the whole app (CSS + JS + food database inside, commented).
- `manifest.webmanifest`, `sw.js`, `icon*.png`, `icon.svg`: only needed for install/offline mode.

## Customizing
- Food database: edit the `FOOD_DATA` block in `index.html` (one food per line, format documented above it), or add foods in the app under Foods → New food.
- Colors / theme: CSS variables at the top of `index.html`.
- Meal times, goals defaults: `mealForNow()` and `DEFAULT_SETTINGS`.

Calorie values are estimates from typical reference data. Check labels for branded foods.
