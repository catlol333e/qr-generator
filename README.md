[![License](https://img.shields.io/badge/License-Apache_2.0-blue.svg)](https://opensource.org/licenses/Apache-2.0)

# QR Code Generator

A fast, lightweight QR code generator that works entirely in your browser. No signup, no tracking, no internet required after loading.

## Features

- **Instant generation** — enter text or a link, get a QR code immediately
- **Download as PNG** — save the generated QR code to your device
- **Multi-language** — Russian, English, Spanish
- **Clean glassmorphism UI** — soft gradient background, modern look
- **100% offline** — everything runs locally, no server, no uploads
- **Free forever** — no accounts, no limits, no ads

## How to use

1. Open the site
2. Enter any text or URL in the input field
3. Click **Generate** (or press Enter)
4. Click **Download PNG** to save the QR code

That's it.

## Run locally

If you want to run the project on your machine:

```bash
python3 -m http.server 8000
```
Then open http://localhost:8000

Note: don't open index.html via file:// — browsers block canvas access on local files. Use a local server.

## Tech Stack
**Vanilla HTML, CSS, JavaScript**

qrcodejs library (via CDN) for QR generation

Zero build tools, zero dependencies to install

### Project Structure
index.html   — page markup
style.css    — all styling (gradient background, glassmorphism card)
app.js       — logic: QR generation, download, i18n
