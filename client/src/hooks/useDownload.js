import { useState } from "react";
import axios from "axios";

const API = import.meta.env.VITE_API_BASE || "";

// useDownload — fetches binary from backend and triggers browser save
export default function useDownload() {
  const [downloading, setDownloading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [downloadType, setDownloadType] = useState(null);
  const [error, setError] = useState(null);

  async function download({ url, type, quality, title }) {
    setDownloading(true);
    setError(null);
    setProgress(0);
    setDownloadType(type);
    try {
      const res = await axios.post(
        `${API}/api/download`,
        { url, type, quality, title },
        {
          responseType: "blob",
          onDownloadProgress: (e) => {
            if (e.total) setProgress(e.loaded / e.total);
            else setProgress((p) => Math.min(0.95, p + 0.02));
          },
        }
      );
      const blob = new Blob([res.data]);
      const blobUrl = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = blobUrl;
      const ext = type === "mp3" ? "mp3" : "mp4";
      const safe = (title || `clouddrop-${Date.now()}`).replace(/[^\w.\-]+/g, "_").slice(0, 80);
      a.download = `${safe}.${ext}`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(blobUrl);

      // Save to local history
      const hist = JSON.parse(localStorage.getItem("cd_history") || "[]");
      hist.unshift({ title, url, type, ts: Date.now() });
      localStorage.setItem("cd_history", JSON.stringify(hist.slice(0, 30)));

      setProgress(1);
    } catch (e) {
      setError(e?.response?.data?.error || e.message || "Download failed");
    } finally {
      setDownloading(false);
      setTimeout(() => setProgress(0), 1200);
    }
  }

  return { download, downloading, progress, downloadType, error };
}
