import { motion } from "framer-motion";
import { Download, Music2, Video, Copy, Share2, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import ProgressBar from "./ProgressBar.jsx";

const VIDEO_Q = ["360", "480", "720", "1080"];
const AUDIO_Q = ["128", "192", "320"];

export default function MediaCard({ info, onDownload, progress, downloading, downloadType }) {
  const [mode, setMode] = useState(info.platform === "tiktok" ? "tiktok-nowm" : "mp4");
  const [quality, setQuality] = useState(info.platform === "tiktok" ? "best" : "720");
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    } catch {}
  };

  const share = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: info.title, url: window.location.href });
      } catch {}
    } else {
      copy();
    }
  };

  return (
    <motion.div
      initial={{ y: 16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 200, damping: 22 }}
      className="glass p-4 md:p-5"
    >
      <div className="flex flex-col md:flex-row gap-5">
        <div className="md:w-64 shrink-0">
          <div className="aspect-video rounded-2xl overflow-hidden bg-black/40 shadow-soft">
            {info.thumbnail ? (
              <img src={info.thumbnail} alt={info.title} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full skeleton" />
            )}
          </div>
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-xs uppercase tracking-wider text-neon-blue/90 mb-1">
            {info.platform}
          </div>
          <h3 className="text-lg md:text-xl font-semibold leading-snug line-clamp-2">
            {info.title}
          </h3>
          {info.uploader && (
            <div className="text-sm text-white/55 mt-1">by {info.uploader}</div>
          )}

          <div className="mt-4 flex flex-wrap gap-2">
            {info.platform !== "tiktok" && (
              <button
                onClick={() => { setMode("mp4"); setQuality("720"); }}
                className={`px-3 py-1.5 rounded-xl text-sm inline-flex items-center gap-1 ${mode === "mp4" ? "bg-white/15" : "bg-white/5 hover:bg-white/10"}`}
              >
                <Video className="w-4 h-4" /> MP4
              </button>
            )}
            {info.platform !== "tiktok" && (
              <button
                onClick={() => { setMode("mp3"); setQuality("192"); }}
                className={`px-3 py-1.5 rounded-xl text-sm inline-flex items-center gap-1 ${mode === "mp3" ? "bg-white/15" : "bg-white/5 hover:bg-white/10"}`}
              >
                <Music2 className="w-4 h-4" /> MP3
              </button>
            )}
            {info.platform === "tiktok" && (
              <span className="px-3 py-1.5 rounded-xl text-sm bg-white/10 inline-flex items-center gap-1">
                <Video className="w-4 h-4" /> No-watermark
              </span>
            )}
          </div>

          {info.platform !== "tiktok" && (
            <div className="mt-3 flex flex-wrap gap-2">
              {(mode === "mp4" ? VIDEO_Q : AUDIO_Q).map((q) => (
                <button
                  key={q}
                  onClick={() => setQuality(q)}
                  className={`px-2.5 py-1 rounded-lg text-xs ${quality === q ? "bg-gradient-to-r from-neon-purple to-neon-blue text-white" : "bg-white/5 hover:bg-white/10 text-white/70"}`}
                >
                  {mode === "mp4" ? `${q}p` : `${q}kbps`}
                </button>
              ))}
            </div>
          )}

          <div className="mt-5 flex flex-wrap items-center gap-2">
            <button
              disabled={downloading}
              onClick={() => onDownload({ type: mode, quality })}
              className="btn-glow inline-flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              {downloading ? "Downloading…" : "Download"}
            </button>
            <button onClick={copy} className="px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-sm inline-flex items-center gap-1">
              {copied ? <CheckCircle2 className="w-4 h-4 text-neon-green" /> : <Copy className="w-4 h-4" />}
              {copied ? "Copied" : "Copy link"}
            </button>
            <button onClick={share} className="px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-sm inline-flex items-center gap-1">
              <Share2 className="w-4 h-4" /> Share
            </button>
          </div>

          {downloading && (
            <div className="mt-4">
              <ProgressBar progress={progress} label={downloadType} />
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
