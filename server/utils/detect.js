// Detect the source platform from a URL
const YT_RE = /(?:youtube\.com|youtu\.be|music\.youtube\.com)/i;
const TT_RE = /(?:tiktok\.com|vm\.tiktok\.com)/i;

export function detectPlatform(url) {
  if (typeof url !== "string") return "unknown";
  if (YT_RE.test(url)) return "youtube";
  if (TT_RE.test(url)) return "tiktok";
  return "unknown";
}

// Strict URL validation to limit SSRF / shell-arg abuse
export function isValidMediaUrl(url) {
  try {
    const u = new URL(url);
    if (!["http:", "https:"].includes(u.protocol)) return false;
    return YT_RE.test(u.hostname) || TT_RE.test(u.hostname);
  } catch {
    return false;
  }
}
