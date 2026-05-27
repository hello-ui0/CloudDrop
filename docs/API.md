# 🔌 API Reference

Base URL: `http://localhost:5000` (dev) or your deployed backend URL.

All endpoints return JSON unless noted. Errors look like:

```json
{ "error": "Message", "code": "INTERNAL_ERROR" }
```

---

## `POST /api/info`

Fetch metadata for a media URL.

**Request body**

```json
{ "url": "https://www.youtube.com/watch?v=..." }
```

**Response**

```json
{
  "platform": "youtube",
  "id": "dQw4w9WgXcQ",
  "title": "Never Gonna Give You Up",
  "uploader": "Rick Astley",
  "duration": 213,
  "thumbnail": "https://...",
  "filesize": 12345678,
  "formats": [
    { "format_id": "22", "ext": "mp4", "height": 720, "filesize": 12345678 }
  ]
}
```

---

## `POST /api/download`

Stream the media file as a binary attachment.

**Request body**

```json
{
  "url": "https://www.youtube.com/watch?v=...",
  "type": "mp4",          // "mp4" | "mp3" | "tiktok-nowm"
  "quality": "720",       // 360|480|720|1080 (video) or 128|192|320 (audio)
  "title": "optional filename"
}
```

**Response**

Binary stream with:
- `Content-Type: video/mp4` or `audio/mpeg`
- `Content-Disposition: attachment; filename="..."`

---

## `GET /api/history`

In-memory list of recent successful server-side downloads.

**Response**

```json
{
  "items": [
    { "platform": "youtube", "type": "mp3", "title": "song", "url": "...", "ts": 1716800000000 }
  ]
}
```
