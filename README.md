# Mango World

A responsive, bilingual (English/Arabic) static storefront for Egyptian Sukkary mangoes. Built with HTML, CSS, and vanilla JavaScript; no build step or external JavaScript framework is required. The hero mango is a lightweight SVG illustration with pointer and keyboard tilt rather than a WebGL dependency.

## Run locally

Open `index.html` in a browser, or serve this folder with any static file server. For example:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Configure WhatsApp orders

1. Open `script.js`.
2. Set `STORE_WHATSAPP_NUMBER` to the store's international phone number using digits only, including the country code and without `+` (for example, `201234567890` for an Egyptian number).
3. Publish the updated files and submit a test order. The order form validates its required fields and opens a prefilled WhatsApp message; the customer must still press **Send** in WhatsApp. No payment is taken by this site.

Until a store number is configured, the form will clearly report that WhatsApp is unavailable rather than sending the order to an unintended number.

## GitHub Pages

1. Create or choose a GitHub repository and add all files in this folder to its root.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select the default branch and the `/(root)` folder, then save.
4. Wait for the Pages deployment to finish and open the URL shown in the Pages settings.

Product art and the favicon are local SVG assets, so they load without a third-party image service. Typography uses system fallbacks; the storefront has no build or runtime package dependencies.

## Admin demo limitations

`admin.html` is a local visual prototype, not a secure admin system. Its demo login does not authenticate anyone. Sample price edits and orders use that browser's `localStorage` only and are not shared across visitors or devices. GitHub Pages has no server-side database, authentication, payment processing, or central order inbox. Do not enter real customer information in the demo dashboard.
