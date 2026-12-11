[![License](https://img.shields.io/badge/License-Apache_2.0-blue.svg)](https://opensource.org/licenses/Apache-2.0)

# QR Code Generator

A fast, lightweight QR code generator that works entirely in your browser. No signup, no tracking, no internet required for offline versions.

## Features

- ⚡ **Instant generation** — enter text or a link, get a QR code immediately
- 💾 **Download as PNG** — save the generated QR code to your device
- 🌍 **Multi-language** — Russian, English, Spanish
- 🎨 **Clean UI** — soft gradient background, modern look
- 🔒 **100% offline** — offline versions run entirely locally, no server, no uploads
- 🆓 **Free forever** — no accounts, no limits, no ads

## Web Version

You can use the online version right now in your browser:  
**[https://catlol333e.github.io/qr-generator/](https://catlol333e.github.io/qr-generator/)**

## Download

Download the latest release from the **[Releases page](https://github.com/catlol333e/qr-generator/releases)**.

### 🐧 Linux — Online Versions (require internet)

These versions open the website in a native window.

**1. AppImage (online)**
- Download `qr-online-x86_64.AppImage`.
- Make it executable: `chmod +x qr-online-x86_64.AppImage`
- Run it: `./qr-online-x86_64.AppImage`

**2. tar.gz (online)**
- Download `qr-online-linux.tar.gz`.
- Extract: `tar -xzvf qr-online-linux.tar.gz`
- Run: `cd QRApp.AppDir && ./AppRun`

### 🐧 Linux — Offline Versions (work without internet)

These versions run the site locally, no network required.

**1. AppImage (offline)**
- Download `qr-offline-x86_64.AppImage`.
- Make it executable: `chmod +x qr-offline-x86_64.AppImage`
- Run it: `./qr-offline-x86_64.AppImage`

**2. tar.gz (offline)**
- Download `qr-offline-linux.tar.gz`.
- Extract: `tar -xzvf qr-offline-linux.tar.gz`
- Run: `cd QRAppOffline.AppDir && ./AppRun`

### 🪟 Windows — Online Version (requires internet)

- Download `QR Generator Online.exe`.
- Run it. No installation needed.
- **Requires internet connection** (it loads the website).
- *Windows may show a SmartScreen warning — click "More info" → "Run anyway".*

### 📋 Requirements (Linux)

All Linux versions use your system's native WebKit engine to keep the file size small. You need these libraries installed:

- `webkit2gtk-4.1`
- `python-gobject`

**On Arch-based distros (CachyOS, Manjaro, EndeavourOS):**
```bash
sudo pacman -S webkit2gtk-4.1 python-gobject
```
**On Debian/Ubuntu:**
```bash
sudo apt install libwebkit2gtk-4.1-0 python3-gi
```
**Troubleshooting: If an AppImage fails to start with a Disk quota exceeded error, your /tmp directory may be too small. Run it with a custom temp directory:**
```bash
TMPDIR=~/tmp ./qr-offline-x86_64.AppImage
```
### How to use
**Open the site (or run the app)**

**Enter any text or URL in the input field**

Click Generate (or press Enter)

Click Download PNG to save the QR code

### Run Locally (from source)
If you want to run the web version locally:
```bash
python3 -m http.server 8000
```
**Tech Stack**
Web: Vanilla HTML, CSS, JavaScript

QR generation: qrcodejs (via CDN)

Desktop (Linux): Python + WebKitGTK (wrapped in AppImage/tar.gz)

Desktop (Windows): Brix (portable EXE)

Dependencies: Zero external libraries to install for the web version.

