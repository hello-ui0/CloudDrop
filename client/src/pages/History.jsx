import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Trash2, ExternalLink, Music2, Video } from "lucide-react";

export default function History() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    setItems(JSON.parse(localStorage.getItem("cd_history") || "[]"));
  }, []);

  function clear() {
    localStorage.removeItem("cd_history");
    setItems([]);
  }

  return (
    <div className="space-y-6 pt-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold">Recent downloads</h2>
        {items.length > 0 && (
          <button onClick={clear} className="text-sm px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 inline-flex items-center gap-1">
            <Trash2 className="w-4 h-4" /> Clear
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="glass p-10 text-center text-white/60">
          No downloads yet. Your history will appear here.
        </div>
      ) : (
        <ul className="space-y-2">
          {items.map((it, idx) => (
            <motion.li
              key={idx}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.03 }}
              className="glass p-3 flex items-center gap-3"
            >
              <div className="w-9 h-9 rounded-lg bg-white/5 grid place-items-center">
                {it.type === "mp3" ? <Music2 className="w-4 h-4" /> : <Video className="w-4 h-4" />}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm truncate">{it.title || it.url}</div>
                <div className="text-xs text-white/45">{new Date(it.ts).toLocaleString()} · {it.type}</div>
              </div>
              <a href={it.url} target="_blank" rel="noreferrer" className="p-2 rounded-lg hover:bg-white/10">
                <ExternalLink className="w-4 h-4" />
              </a>
            </motion.li>
          ))}
        </ul>
      )}
    </div>
  );
}
