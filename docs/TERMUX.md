# 📱 Termux Setup Guide

Run CloudDrop entirely on your Android phone using Termux.

## 1. Install Termux

Install from F-Droid (recommended) — the Play Store version is outdated:
https://f-droid.org/packages/com.termux/

## 2. Update packages

```bash
pkg update && pkg upgrade -y
```

## 3. Install dependencies

```bash
pkg install -y nodejs git python ffmpeg
pip install -U yt-dlp
```

Verify:

```bash
node -v
yt-dlp --version
ffmpeg -version
```

## 4. Get the project

```bash
git clone <your-repo-url> CloudDrop
cd CloudDrop
```

Or unzip the provided archive:

```bash
pkg install -y unzip
unzip CloudDrop.zip
cd CloudDrop
```

## 5. Install all dependencies

```bash
npm run install:all
```

## 6. Configure environment

```bash
cp server/.env.example server/.env
cp client/.env.example client/.env
```

## 7. Start the backend

```bash
cd server
npm run dev
# → CloudDrop API running on http://localhost:5000
```

## 8. Start the frontend (new Termux session)

Open a **new Termux session** (swipe from left → New session):

```bash
cd CloudDrop/client
npm run dev -- --host 0.0.0.0
# → http://localhost:5173
```

## 9. Access on your phone

Open Chrome or any browser on the same phone and visit:

```
http://localhost:5173
```

To access from another device on the same Wi-Fi, run:

```bash
ifconfig | grep "inet "
```

…and visit `http://<your-phone-ip>:5173` from that device.

## 10. Keep Termux awake

```bash
termux-wake-lock
```

## Troubleshooting

- **`yt-dlp: command not found`** → run `pip install -U yt-dlp` again.
- **`ffmpeg` missing** → `pkg install ffmpeg`.
- **Port already in use** → `kill $(lsof -t -i:5000)` (install `lsof` with `pkg install lsof`).
- **Slow performance** → close other apps; phones are not servers 😉.
