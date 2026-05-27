export function detectPlatform(url) {
  if (!url) return "unknown";
  if (/(youtube\.com|youtu\.be|music\.youtube\.com)/i.test(url)) return "youtube";
  if (/(tiktok\.com)/i.test(url)) return "tiktok";
  return "unknown";
}
