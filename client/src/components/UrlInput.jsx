import { Clipboard, Link2, Search, X } from "lucide-react";
import { useState } from "react";

export default function UrlInput({ value, onChange, onSubmit, loading }) {
  const [focused, setFocused] = useState(false);

  const paste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) onChange(text.trim());
    } catch {}
  };

  return (
    <form
      onSubmit={(e) => { e.preventDefault(); onSubmit(); }}
      className={`glass p-2 flex items-center gap-2 transition ${focused ? "shadow-glow" : ""}`}
    >
      <Link2 className="w-5 h-5 text-white/50 ml-2" />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholder="Paste a YouTube or TikTok link…"
        className="flex-1 bg-transparent outline-none text-sm md:text-base placeholder-white/40 py-3"
        autoComplete="off"
        spellCheck={false}
      />
      {value && (
        <button type="button" onClick={() => onChange("")} className="p-2 text-white/50 hover:text-white">
          <X className="w-4 h-4" />
        </button>
      )}
      <button type="button" onClick={paste} className="hidden sm:inline-flex items-center gap-1 px-3 py-2 text-xs rounded-xl bg-white/5 hover:bg-white/10 text-white/70">
        <Clipboard className="w-4 h-4" /> Paste
      </button>
      <button type="submit" disabled={loading || !value} className="btn-glow !py-2.5 !px-4 inline-flex items-center gap-2">
        <Search className="w-4 h-4" />
        {loading ? "Fetching…" : "Fetch"}
      </button>
    </form>
  );
}
