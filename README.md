# CloudDrop 🌩️

A premium media downloader for **YouTube videos**, **YouTube Music (MP3)**, and **TikTok videos without watermark**.

> Built with React + Vite + TailwindCSS on the frontend and Node.js + Express + yt-dlp + FFmpeg on the backend.

---

## ⚠️ Legal Notice

Downloading copyrighted media from YouTube/TikTok may violate their Terms of Service. Use this project **only** for content you own or content explicitly licensed for download (Creative Commons, public domain, your own uploads). The authors accept no liability for misuse.

---

## ✨ Features

- 🎬 YouTube video downloader (MP4, multiple qualities)
- 🎵 YouTube Music MP3 downloader (FFmpeg conversion)
- 📱 TikTok downloader (no watermark, HD)
- 🖼️ Live thumbnail + title preview
- 📊 Real-time download progress
- 🕘 Download history (localStorage)
- 🌙 Dark futuristic glassmorphism UI
- 📲 PWA installable, mobile-first
- ⚡ Auto-detects platform from URL

---

## 📁 Project Structure

```
CloudDrop/
├── client/          # React + Vite frontend
│   ├── public/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── hooks/
│       └── utils/
├── server/          # Node.js + Express backend
│   ├── routes/
│   ├── middleware/
│   └── utils/
├── docs/            # Setup & deployment guides
└── public/          # Shared static assets
```

---

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- Python 3.8+
- `yt-dlp` installed and on PATH
- `ffmpeg` installed and on PATH

### Backend

```bash
cd server
cp .env.example .env
npm install
npm run dev
# → http://localhost:5000
```

### Frontend

```bash
cd client
cp .env.example .env
npm install
npm run dev
# → http://localhost:5173
```

---

## 📖 Documentation

- [📱 Termux Setup Guide](docs/TERMUX.md)
- [☁️ Deployment Guide (Railway / Render / Vercel)](docs/DEPLOYMENT.md)
- [🔌 API Reference](docs/API.md)

---

## 🧪 API Endpoints

| Method | Route          | Description                         |
| ------ | -------------- | ----------------------------------- |
| POST   | `/api/info`    | Fetch metadata (title, thumbnail)   |
| POST   | `/api/download`| Stream media file to client         |
| GET    | `/api/history` | Get recent server-side downloads    |

---

## 🛠 Tech Stack

**Frontend:** React 18, Vite 5, TailwindCSS 3, Framer Motion, Axios, Lucide React
**Backend:** Node.js, Express, yt-dlp, FFmpeg, CORS, Helmet, express-rate-limit

---

MIT License © 2026 CloudDrop
