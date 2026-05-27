// Thin wrapper around the yt-dlp binary
import { spawn } from "node:child_process";

const YTDLP = process.env.YTDLP_PATH || "yt-dlp";
const FFMPEG = process.env.FFMPEG_PATH || "ffmpeg";

// Run yt-dlp and collect stdout (used for --dump-json metadata)
export function ytdlpJson(url) {
  return new Promise((resolve, reject) => {
    const args = [
      "--dump-single-json",
      "--no-warnings",
      "--no-playlist",
      "--no-call-home",
      url,
    ];
    const proc = spawn(YTDLP, args);
    let out = "";
    let err = "";
    proc.stdout.on("data", (d) => (out += d.toString()));
    proc.stderr.on("data", (d) => (err += d.toString()));
    proc.on("error", reject);
    proc.on("close", (code) => {
      if (code !== 0) return reject(new Error(err || "yt-dlp failed"));
      try {
        resolve(JSON.parse(out));
      } catch (e) {
        reject(new Error("Failed to parse yt-dlp JSON"));
      }
    });
  });
}

// Stream media bytes directly into the response.
// type: "mp4" | "mp3" | "tiktok-nowm"
// quality: "best" | "720" | "480" | "360" (video) or "320" | "192" | "128" (audio)
export function streamMedia({ url, type, quality, res, onClose }) {
  let args = [
    "--no-warnings",
    "--no-playlist",
    "--no-call-home",
    "--ffmpeg-location",
    FFMPEG,
  ];

  if (type === "mp3") {
    const abr = ["320", "192", "128"].includes(quality) ? quality : "192";
    args.push(
      "-x",
      "--audio-format",
      "mp3",
      "--audio-quality",
      abr + "K",
      "-o",
      "-"
    );
  } else if (type === "tiktok-nowm") {
    // TikTok: yt-dlp already strips watermark when using the default format
    args.push("-f", "best", "-o", "-");
  } else {
    // MP4 video — pick best up to requested height
    const h = ["360", "480", "720", "1080"].includes(quality) ? quality : "720";
    args.push(
      "-f",
      `bestvideo[height<=${h}][ext=mp4]+bestaudio[ext=m4a]/best[height<=${h}][ext=mp4]/best`,
      "--merge-output-format",
      "mp4",
      "-o",
      "-"
    );
  }

  args.push(url);

  const proc = spawn(YTDLP, args);

  proc.stdout.pipe(res);

  let stderr = "";
  proc.stderr.on("data", (d) => {
    stderr += d.toString();
  });

  proc.on("error", (e) => {
    if (!res.headersSent) {
      res.status(500).json({ error: "Downloader failed to start: " + e.message });
    } else {
      res.end();
    }
  });

  proc.on("close", (code) => {
    if (code !== 0 && !res.writableEnded) {
      console.error("[yt-dlp]", stderr);
    }
    res.end();
    onClose?.(code);
  });

  // Kill the child if the client disconnects mid-download
  res.on("close", () => {
    if (!proc.killed) proc.kill("SIGKILL");
  });
}
