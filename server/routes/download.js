// POST /api/download — stream the actual media bytes back to the client
import express from "express";
import { z } from "zod";
import { streamMedia } from "../utils/ytdlp.js";
import { detectPlatform, isValidMediaUrl } from "../utils/detect.js";
import { pushHistory } from "../utils/history.js";

const router = express.Router();

const schema = z.object({
  url: z.string().min(8).max(2048),
  type: z.enum(["mp4", "mp3", "tiktok-nowm"]).default("mp4"),
  quality: z.string().max(8).optional(),
  title: z.string().max(200).optional(),
});

router.post("/", (req, res, next) => {
  try {
    const { url, type, quality, title } = schema.parse(req.body);
    if (!isValidMediaUrl(url)) {
      return res.status(400).json({ error: "Unsupported or invalid URL" });
    }
    const platform = detectPlatform(url);

    // Force tiktok-nowm if a TikTok url is sent with a video request
    const effectiveType = platform === "tiktok" && type === "mp4" ? "tiktok-nowm" : type;

    const ext = effectiveType === "mp3" ? "mp3" : "mp4";
    const safeTitle = (title || `clouddrop-${Date.now()}`)
      .replace(/[^\w.\-]+/g, "_")
      .slice(0, 80);

    res.setHeader("Content-Type", ext === "mp3" ? "audio/mpeg" : "video/mp4");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="${safeTitle}.${ext}"`
    );

    streamMedia({
      url,
      type: effectiveType,
      quality,
      res,
      onClose: (code) => {
        if (code === 0) {
          pushHistory({ platform, type: effectiveType, title: safeTitle, url });
        }
      },
    });
  } catch (e) {
    next(e);
  }
});

export default router;
