export default function About() {
  return (
    <div className="max-w-2xl mx-auto pt-6 space-y-5">
      <h2 className="text-2xl font-semibold">About CloudDrop</h2>
      <div className="glass p-5 space-y-3 text-white/75 text-sm leading-relaxed">
        <p>
          CloudDrop is a premium downloader for YouTube videos, YouTube Music audio, and
          watermark-free TikTok videos. The frontend is React + Vite + Tailwind with
          Framer Motion animations; the backend is Node + Express wrapping <code>yt-dlp</code>
          and <code>FFmpeg</code>.
        </p>
        <p className="text-white/55">
          Please only download content you own or that is licensed for redistribution.
          Respect the rights of creators.
        </p>
      </div>
    </div>
  );
}
