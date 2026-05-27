// In-memory ring buffer of recent successful downloads
const MAX = 50;
const buf = [];

export function pushHistory(entry) {
  buf.unshift({ ...entry, ts: Date.now() });
  if (buf.length > MAX) buf.length = MAX;
}

export function getHistory() {
  return buf;
}
