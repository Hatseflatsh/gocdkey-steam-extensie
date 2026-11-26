// Haalt voor één Steam-app-id de prijzen op bij gocdkey.nl en geeft de paar velden terug die de pagina toont.
// Er gaat niets anders naar gocdkey.nl dan dat app-id. Antwoorden blijven tien minuten in het geheugen.
const TTL = 10 * 60 * 1000;
const cache = new Map();
const price = (o) => (o && Number.isFinite(Number(o.price_eur)) && Number(o.price_eur) > 0 ? { price_eur: Number(o.price_eur), store: typeof o.store === "string" ? o.store : "", date: typeof o.date === "string" ? o.date : null } : null);

function pick(d) {
  if (!d || typeof d.url !== "string" || !d.url.startsWith("https://gocdkey.nl/game/")) return null;
  return { url: d.url, title: typeof d.title === "string" ? d.title : "", lowest_official: price(d.lowest_official), lowest_keyshop: price(d.lowest_keyshop), lowest_ever: price(d.lowest_ever), generated_at: typeof d.generated_at === "string" ? d.generated_at : null };
}

chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
  if (!msg || msg.type !== "gocdkey-prijs" || !/^[1-9]\d{0,9}$/.test(String(msg.appid))) return false;
  const id = String(msg.appid);
  const hit = cache.get(id);
  if (hit && Date.now() - hit.at < TTL) { sendResponse(hit.data); return false; }
  fetch(`https://gocdkey.nl/api/v1/games/steam-${id}.json`, { headers: { accept: "application/json" } })
    .then((r) => (r.ok ? r.json() : null))
    .then((d) => {
      const data = pick(d);
      cache.set(id, { at: Date.now(), data });
      if (cache.size > 200) cache.delete(cache.keys().next().value);
      sendResponse(data);
    })
    .catch(() => sendResponse(null));
  return true;
});
