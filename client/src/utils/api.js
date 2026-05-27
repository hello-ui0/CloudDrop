import axios from "axios";

const API = import.meta.env.VITE_API_BASE || "";

export async function fetchInfo(url) {
  const { data } = await axios.post(`${API}/api/info`, { url });
  return data;
}

export async function fetchServerHistory() {
  const { data } = await axios.get(`${API}/api/history`);
  return data.items || [];
}
