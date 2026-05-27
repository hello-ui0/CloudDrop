import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, Youtube, Music2, Video } from "lucide-react";
import UrlInput from "../components/UrlInput.jsx";
import MediaCard from "../components/MediaCard.jsx";
import Skeleton from "../components/Skeleton.jsx";
import { fetchInfo } from "../utils/api.js";
import useDownload from "../hooks/useDownload.js";

export default function Home() {
  const [url, setUrl] = useState("");
  const [info, setInfo] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { download, downloading, progress, downloadType } = useDownload();

  async function onSubmit() {
    if (!url) return;
    setLoading(true);
    setError(null);
    setInfo(null);
    try {
      const data = await fetchInfo(url);
      setInfo(data);
    } catch (e) {
      setError(e?.response?.data?.error || "Could not fetch media info.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-8">
      <section className="text-center pt-8 md:pt-14">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass text-xs text-white/70 mb-5"
        >
          <Sparkles className="w-3.5 h-3.5 text-neon-blue" />
          Premium • Fast • No watermark
        </motion.div>
        <motion.h1
          initial={{ y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7 }}
          className="text-4xl md:text-6xl font-bold tracking-tight leading-tight"
        >
          Download anything from{" "}
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-neon-purple via-neon-pink to-neon-blue">
            YouTube & TikTok
          </span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-white/60 mt-4 max-w-xl mx-auto"
        >
          Paste a link to grab MP4 videos, MP3 audio, or watermark-free TikToks in seconds.
        </motion.p>
      </section>

      <section className="max-w-3xl mx-auto w-full">
        <UrlInput value={url} onChange={setUrl} onSubmit={onSubmit} loading={loading} />
        {error && (
          <div className="mt-3 text-sm text-red-300 bg-red-500/10 border border-red-500/30 px-3 py-2 rounded-xl">
            {error}
          </div>
        )}
      </section>

      <section className="max-w-3xl mx-auto w-full">
        {loading && <Skeleton />}
        {info && !loading && (
          <MediaCard
            info={info}
            downloading={downloading}
            progress={progress}
            downloadType={downloadType}
            onDownload={({ type, quality }) =>
              download({ url, type, quality, title: info.title })
            }
          />
        )}
      </section>

      <section className="grid sm:grid-cols-3 gap-3 max-w-3xl mx-auto w-full">
        <Feature icon={Youtube} title="YouTube MP4" desc="Up to 1080p HD" />
        <Feature icon={Music2}  title="YouTube MP3" desc="320kbps audio" />
        <Feature icon={Video}   title="TikTok HD"  desc="No watermark" />
      </section>
    </div>
  );
}

function Feature({ icon: Icon, title, desc }) {
  return (
    <div className="glass p-4 flex items-center gap-3 hover:shadow-glow transition">
      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-neon-purple to-neon-blue grid place-items-center">
        <Icon className="w-5 h-5 text-white" />
      </div>
      <div>
        <div className="text-sm font-semibold">{title}</div>
        <div className="text-xs text-white/55">{desc}</div>
      </div>
    </div>
  );
}
