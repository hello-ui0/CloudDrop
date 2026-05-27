# ☁️ Deployment Guide

CloudDrop has two deployable parts:

- **Backend** (Node.js + yt-dlp + FFmpeg) — needs a real server (Railway, Render, VPS).
- **Frontend** (Vite static build) — any static host (Vercel, Netlify, Cloudflare Pages).

> ⚠️ Many hosts disallow yt-dlp/FFmpeg or downloads from YouTube/TikTok. Read each provider's ToS before deploying.

---

## 🚂 Backend on Railway

1. Push your repo to GitHub.
2. New project → **Deploy from GitHub** → select repo, set root to `server/`.
3. Add a `nixpacks.toml` at the project root or in `server/` so yt-dlp and ffmpeg are installed:

```toml
# server/nixpacks.toml
[phases.setup]
nixPkgs = ["nodejs_20", "ffmpeg", "python311"]

[phases.install]
cmds = ["pip install -U yt-dlp", "npm ci"]

[start]
cmd = "node index.js"
```

4. Add environment variables in the Railway dashboard:
   - `PORT` → `5000`
   - `CORS_ORIGIN` → `https://your-frontend.vercel.app`
5. Deploy. Note the public URL → use it for `VITE_API_BASE`.

---

## 🟣 Backend on Render

1. New → **Web Service** → connect GitHub.
2. Root directory: `server/`
3. Build command:

```bash
pip install -U yt-dlp && npm ci
```

4. Start command:

```bash
node index.js
```

5. Add a `render.yaml` (optional, recommended):

```yaml
services:
  - type: web
    name: clouddrop-api
    env: node
    plan: free
    buildCommand: pip install -U yt-dlp && npm ci
    startCommand: node index.js
    envVars:
      - key: NODE_VERSION
        value: 20
      - key: CORS_ORIGIN
        sync: false
```

6. FFmpeg is **pre-installed** on Render's native runtime.

---

## ⚡ Frontend on Vercel

1. New Project → import GitHub repo.
2. Root directory: `client/`
3. Framework preset: **Vite**.
4. Build command: `npm run build` (auto-detected).
5. Output directory: `dist`.
6. Environment variable:
   - `VITE_API_BASE` → `https://your-backend.up.railway.app`
7. Deploy.

---

## 🐳 Self-hosting with Docker

```dockerfile
# server/Dockerfile
FROM node:20-alpine
RUN apk add --no-cache ffmpeg python3 py3-pip \
  && pip install --break-system-packages -U yt-dlp
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY . .
ENV PORT=5000
EXPOSE 5000
CMD ["node", "index.js"]
```

```bash
cd server
docker build -t clouddrop-api .
docker run -p 5000:5000 --env-file .env clouddrop-api
```

---

## Production checklist

- [ ] Set `CORS_ORIGIN` to your real frontend origin (never `*` in prod).
- [ ] Adjust `RATE_MAX` to taste.
- [ ] Put the API behind Cloudflare or a CDN.
- [ ] Monitor disk/network — downloads are bandwidth-heavy.
- [ ] Keep `yt-dlp` updated (`pip install -U yt-dlp` weekly).
