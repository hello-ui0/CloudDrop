// POST /api/info — fetch metadata (title, thumbnail, duration, formats)
import express from "express";
import { z } from "zod";
import { ytdlpJson } from "../utils/ytdlp.js";
import { detectPlatform, isValidMediaUrl } from "../utils/detect.js";

const router = express.Router();

const schema = z.object({
  url: z.string().min(8).max(2048),
});

router.post("/", async (req, res, next) => {
  try {
    const { url } = schema.parse(req.body);
    if (!isValidMediaUrl(url)) {
      return res.status(400).json({ error: "Unsupported or invalid URL" });
    }
    const platform = detectPlatform(url);
    const info = await ytdlpJson(url);

    res.json({
      platform,
      id: info.id,
      title: info.title,
      uploader: info.uploader || info.channel || info.creator,
      duration: info.duration,
      thumbnail: info.thumbnail,
      filesize: info.filesize || info.filesize_approx || null,
      formats: (info.formats || [])
        .filter((f) => f.ext === "mp4" || f.acodec)
        .slice(-12)
        .map((f) => ({
          format_id: f.format_id,
          ext: f.ext,
          height: f.height,
          abr: f.abr,
          filesize: f.filesize || f.filesize_approx || null,
        })),
    });
  } catch (e) {
    next(e);
  }
});

export default router;
