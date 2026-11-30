# Store Listing — Chrome Web Store & Firefox Add-ons (AMO)

## Nederlands (NL — primair)

- **Naam:** Gocdkey prijscheck voor Steam
- **Korte samenvatting (max 132 tekens):** Zie op elke Steam-winkelpagina direct de laagste officiële prijs, keyshopprijs en laagste prijs ooit via Gocdkey.nl.
- **Categorie:** Shopping / Winkelen
- **Website:** `https://gocdkey.nl`
- **Privacybeleid URL:** `https://gocdkey.nl/privacy-policy`
- **Support URL:** `https://gocdkey.nl/contact`

### Uitgebreide beschrijving (NL)

Bekijk je een game in de Steam-winkel? **Gocdkey prijscheck voor Steam** plaatst direct boven de koopknop een compact overzicht van [Gocdkey.nl](https://gocdkey.nl) — de Nederlandse prijsvergelijker voor games:

- **Laagste officiële prijs** van dit moment (bijv. Steam, Fanatical, Humble, Green Man Gaming, Gamesplanet)
- **Laagste keyshopprijs** (duidelijk apart gelabeld, met melding over eventuele servicekosten/btw bij afrekenen)
- **Laagste officiële prijs ooit** mét datum, zodat je direct ziet of een Steam-aanbieding echt scherp is
- **Directe link** naar het volledige prijsoverzicht inclusief prijshistorie op Gocdkey.nl

**Privacy eerst:**
- Geen account, geen cookies, geen tracking, geen advertenties.
- De extensie leest alleen het numerieke Steam app-id uit de URL (`store.steampowered.com/app/<id>`) en haalt publieke prijsdata op via `https://gocdkey.nl/api/v1/games/steam-<id>.json`.
- De rest van je browser of Steam-account wordt nooit gelezen.

---

## English (EN — secondary locale)

- **Name:** Gocdkey Price Check for Steam
- **Summary:** See the lowest official store price, keyshop price and historical low in EUR directly on Steam store pages via Gocdkey.nl.
- **Description:**
  Browsing a game on Steam? This lightweight, privacy-first extension adds a compact price check box above the buy button using live Dutch/EU price data in EUR from Gocdkey.nl:
  - Lowest official store price right now
  - Lowest keyshop price (clearly separated, with checkout fee/VAT notice)
  - All-time lowest official price and date
  - One click to open the full price comparison and price history on Gocdkey.nl

  Zero tracking, zero accounts, zero cookies. Only sends the numeric Steam App ID to Gocdkey.nl's public read-only JSON endpoint.

---

## Chrome Web Store Privacy Justification (Copy-Paste)

- **Single purpose:** Show live EUR price comparison data from Gocdkey.nl on `store.steampowered.com/app/*` product pages.
- **Host permission (`https://gocdkey.nl/*`):** Required to fetch public, read-only JSON price data (`https://gocdkey.nl/api/v1/games/steam-<appid>.json`) from the background service worker.
- **User data collection:** None. No personal data, browsing history, cookies, or account data is collected, stored, or sold.

## Firefox Add-ons (AMO) Build Instructions

```bash
cp manifest.firefox.json manifest.json
zip -r dist/gocdkey-prijscheck-firefox-1.0.1.zip manifest.json background.js content.js content.css icons/
```
