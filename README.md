# Calorie Tools: private calorie & macro tracker

Everything runs in your browser. No accounts, no servers, no analytics, and the page makes zero network requests.

## Use it
- **Quickest:** open `index.html` in any modern browser (double-click it). Data is saved in that browser's IndexedDB.
- **As an installable offline app (PWA):** host this whole folder on any static HTTPS host (GitHub Pages, Netlify drop, your own server) or run `python3 -m http.server` in it and open http://localhost:8000. Then use "Add to Home Screen" / "Install app". The service worker (`sw.js`) caches the app so it works offline.

## Barcode scanner
Tap **▦ Scan a barcode** (Today, the ＋ menu, Foods, or inside the meal logger) and point the camera at the code. It reads by itself, no button needed. Supported: EAN-13, UPC-A, EAN-8, short UPC-E codes (common on cans) and product QR codes, from the live camera or a photo. Reading uses ZXing (zxing-cpp compiled to WebAssembly, bundled in `vendor/`), which copes with blurry, tilted, small and scuffed codes, with a simpler built-in decoder as a backup for badly damaged ones. If the bars can't be read for a few seconds, it also reads the printed number under them with on-device OCR (Tesseract, bundled in `vendor/ocr/`, about 7 MB, downloaded the first time it's needed). You can also tap **🔢 Read the number**, or type the digits: the lookup starts as soon as a valid number is typed. Unknown products are looked up on Open Food Facts automatically (only the barcode number is sent), saved to your foods, and shown ready to add. Live camera needs HTTPS or localhost.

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
`vendor/zxing-reader.js` and `vendor/zxing_reader.wasm` are zxing-wasm 3.1.9 (MIT, see `vendor/zxing-wasm-LICENSE.txt`). `vendor/ocr/` holds tesseract.js 7.0.0, tesseract.js-core 6.1.2 and the English LSTM model (Apache License 2.0, see the licence files there).

## Files
- `index.html`: the whole app (CSS + JS + food database inside, commented).
- `manifest.webmanifest`, `sw.js`, `icon*.png`, `icon.svg`: only needed for install/offline mode.

## Customizing
- Food database: edit the `FOOD_DATA` block in `index.html` (one food per line, format documented above it), or add foods in the app under Foods → New food.
- Colors / theme: CSS variables at the top of `index.html`.
- Meal times, goals defaults: `mealForNow()` and `DEFAULT_SETTINGS`.

Calorie values are estimates from typical reference data. Check labels for branded foods.

## Account login and sync
Settings → Account: sign in with Google or an email and password on each device. Every change goes to your own private space in the app's Firebase project (Firestore `users/<uid>/rows`) and appears on your other signed-in devices within seconds. The on-device copy stays the working copy, so the app works offline and catches up when you reconnect. Photos stay on the device they were taken on. Firestore rules allow each signed-in user to read and write only their own rows. The Firebase SDK is bundled as `vendor/firebase.js` (Apache-2.0). When an account config is present, it replaces the older encrypted Google Drive sync.

## Photo and voice AI (optional)
Settings → Photo & voice AI: paste your own Anthropic API key (it is stored only in that browser, never synced or committed). Then adding a meal photo, or saying what you ate with the Voice button, sends the photo (shrunk to about 1280 px) and your words to Claude (`claude-opus-5-5`, low effort), which lists each food with a portion and calories, protein, carbs, fat and fiber. You review and edit everything before saving. Without a key, descriptions are matched against the built-in food list on the device. Voice uses the browser's own speech recognition (Apple's on iPhone, Google's in Chrome); nothing is spoken back. The Claude SDK is bundled as `vendor/claude-ai.js` (MIT).

## Look and feel
Black and yellow theme in light and dark, Courier Prime and Special Elite typewriter fonts (`vendor/fonts/`, SIL OFL and Apache-2.0). Dr. Yuzu sits in a round portrait in the corner and pops speech bubbles; she also sends scolding reminders every two hours between 10 AM and 10 PM when nothing has been logged for three hours (Settings → Coach). Text food search against USDA / Open Food Facts was removed; barcode scans still look up the barcode number on Open Food Facts.

## Food database

The app ships with about 6,600 foods (a hand-picked list plus a big database, all per 100 g with a typical portion), stored in `vendor/foods.js`. Nothing is looked up online when you type or describe a meal.

Food nutrition data from TempoLife (tempolife.app), CC-BY-4.0. Most values come from USDA SR Legacy.

## Free photo recognition (on the device)

Snap a meal and the app recognises it on your phone, with no API key and nothing sent anywhere. A small open image model (Apple's MobileCLIP-S1, ONNX weights from Xenova/mobileclip_s1, run with onnxruntime-web) compares the photo with about 240 common foods and dishes. The match is then cross-checked against the food database for calories and macros, and up to four other likely foods are offered as one-tap swaps. In a test on 70 Food-101 photos, the right food was the first guess 70% of the time and in the top three 83% of the time. The model and runtime (about 58 MB) download the first time you use it and are cached after that.

Licenses: onnxruntime-web is MIT (Microsoft). The MobileCLIP code is MIT (Apple, see vendor/clip/mobileclip-LICENSE.txt). Apple's own Hugging Face copy of the weights is labelled for research use. This app is a personal, non-commercial project.

## Sign-in and privacy

The app opens to a sign-in screen (Google, or email and password). Nothing can be logged until you're signed in.

- Each person's log is stored only under their own account (`users/{uid}/rows` in Firestore). The database rules refuse every read or write that isn't from that same signed-in user. This was checked against the live database: with no login, and with a different account, reading, listing and writing someone else's data are all refused.
- On a shared phone or computer, signing out erases that device's copy (including meal photos). If a different account signs in on a device, the previous person's local copy is erased first, so data never mixes.
- New email accounts need a password of at least 8 characters.
