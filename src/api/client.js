const PORT = 64811; // !!!
const HOST = `http://localhost:${PORT}`;
export const API_BASE = `${HOST}/api/v1`;
export const MEDIA_HOST = HOST;

export async function apiFetch(path) {
  const res = await fetch(API_BASE + path);
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} — ${API_BASE + path}`);
  return res.json();
}
