// Gocdkey prijscheck voor Steam: zet op een Steam-winkelpagina wat gocdkey.nl voor deze game als laagste prijs kent.
// De pagina zelf wordt niet gelezen, op het app-id in het adres na. Alle tekst komt als platte tekst in het blok.
(() => {
  const match = /^\/app\/([1-9]\d{0,9})(\/|$)/.exec(location.pathname);
  if (!match || document.getElementById("gocdkey-prijscheck")) return;
  const MONTHS = ["januari", "februari", "maart", "april", "mei", "juni", "juli", "augustus", "september", "oktober", "november", "december"];
  const euro = (n) => "€ " + Number(n).toFixed(2).replace(".", ",");
  const day = (iso) => { const d = new Date(iso); return Number.isNaN(d.getTime()) ? "" : `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`; };

  chrome.runtime.sendMessage({ type: "gocdkey-prijs", appid: match[1] }, (data) => {
    if (chrome.runtime.lastError || !data || !data.url || document.getElementById("gocdkey-prijscheck")) return;
    const box = document.createElement("section");
    box.id = "gocdkey-prijscheck";
    box.className = "gocdkey-box";
    const add = (tag, cls, text) => { const el = document.createElement(tag); el.className = cls; el.textContent = text; box.appendChild(el); return el; };
    add("h2", "gocdkey-title", "Prijscheck door Gocdkey.nl");
    if (data.lowest_official) add("p", "gocdkey-line", `Laagste officiële prijs: ${euro(data.lowest_official.price_eur)}${data.lowest_official.store ? ` bij ${data.lowest_official.store}` : ""}`);
    if (data.lowest_keyshop) add("p", "gocdkey-line", `Laagste keyshopprijs: ${euro(data.lowest_keyshop.price_eur)}${data.lowest_keyshop.store ? ` bij ${data.lowest_keyshop.store}` : ""} (excl. eventuele servicekosten/btw)`);
    if (data.lowest_ever) add("p", "gocdkey-line", `Laagste officiële prijs ooit: ${euro(data.lowest_ever.price_eur)}${data.lowest_ever.date && day(data.lowest_ever.date) ? ` (${day(data.lowest_ever.date)})` : ""}`);
    if (!data.lowest_official && !data.lowest_keyshop) add("p", "gocdkey-line", "Voor deze game heeft Gocdkey.nl nu geen prijs.");
    const link = add("a", "gocdkey-link", data.title ? `Alle prijzen van ${data.title} vergelijken` : "Alle prijzen vergelijken");
    link.href = data.url;
    link.target = "_blank";
    link.rel = "noopener";
    if (data.generated_at && day(data.generated_at)) add("p", "gocdkey-note", `Opgehaald op ${day(data.generated_at)}. Prijzen kunnen sindsdien zijn veranderd.`);
    const anchor = document.getElementById("game_area_purchase");
    if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(box, anchor);
    else (document.querySelector(".page_content_ctn") || document.body).prepend(box);
  });
})();
