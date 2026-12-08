// فقط آدرس‌های عمومی http/https؛ هر Redirect دوباره بررسی می‌شود
export function isPublicUrl(raw) {
  let u;
  try { u = new URL(raw); } catch { return false; }
  const host = u.hostname.toLowerCase().replace(/\.+$/, "");
  if (!["http:", "https:"].includes(u.protocol) || u.port || u.username || u.password) return false;
  if (host.startsWith("[") || /^[\d.]+$/.test(host) || !host.includes(".")) return false;
  return !/(^|\.)(localhost|local|internal|lan|home\.arpa)$/.test(host);
}

export async function safeFetchText(url, maxBytes = 200000) {
  const signal = AbortSignal.timeout(10000);
  for (let hop = 0; hop <= 5; hop++) {
    if (!isPublicUrl(url)) return "";
    const res = await fetch(url, {
      redirect: "manual",
      signal,
      headers: { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)" }
    });
    const next = res.headers.get("location");
    if (res.status >= 300 && res.status < 400 && next) {
      url = new URL(next, url).href;
      continue;
    }
    if (!res.ok || !res.body) return "";
    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let text = "", size = 0;
    while (size < maxBytes) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.length;
      text += decoder.decode(value, { stream: true });
    }
    await reader.cancel();
    return text;
  }
  return "";
}
