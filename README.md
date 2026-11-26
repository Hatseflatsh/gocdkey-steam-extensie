# Gocdkey prijscheck voor Steam

Browserextensie voor Chrome, Edge en andere Chromium-browsers. Op een winkelpagina van Steam (`store.steampowered.com/app/...`) zet de extensie boven het koopblok wat [Gocdkey.nl](https://gocdkey.nl) voor die game kent:

- de laagste officiële prijs, met de winkel;
- de laagste keyshopprijs, met de winkel;
- de laagste officiële prijs ooit, met de datum;
- een link naar alle prijzen op gocdkey.nl.

Kent Gocdkey.nl de game niet, dan verschijnt er niets.

## Hoe het werkt

`content.js` leest het app-id uit het adres van de pagina. `background.js` vraagt daarmee `https://gocdkey.nl/api/v1/games/steam-<appid>.json` op. Dat zijn openbare gegevens die je alleen kunt lezen. Het antwoord blijft tien minuten in het geheugen.

Het blok verschijnt pas als dat adres op gocdkey.nl live staat (pull request 34 van de site).

## Privacy

De extensie stuurt alleen het app-id van de bekeken game naar gocdkey.nl. Er is geen account, er zijn geen cookies en er zit geen meetcode in. Van de Steam-pagina zelf wordt niets gelezen. Zie [PRIVACY.md](PRIVACY.md).

## Zelf proberen

1. Download `dist/gocdkey-prijscheck-1.0.0.zip` en pak het bestand uit.
2. Open `chrome://extensions` en zet rechtsboven de ontwikkelaarsmodus aan.
3. Kies "Uitgepakte extensie laden" en wijs de uitgepakte map aan.
4. Open een Steam-winkelpagina, bijvoorbeeld die van Baldur's Gate 3.

## In de Chrome Web Store zetten

Dat kan alleen de eigenaar, met een ontwikkelaarsaccount van Google. Google rekent voor dat account eenmalig registratiekosten; het bedrag staat bij het aanmelden.

1. Meld je aan op het Chrome Web Store Developer Dashboard.
2. Kies "Nieuw item" en upload `dist/gocdkey-prijscheck-1.0.0.zip`.
3. Vul de winkelvermelding in met de teksten hieronder en voeg minstens één schermafbeelding toe. De vereiste maten staan in het formulier.
4. Vul het privacyblok in: één doel (prijsinformatie tonen op winkelpagina's van Steam), de hostmachtiging voor `gocdkey.nl` is nodig om de prijzen op te vragen, en er worden geen gebruikersgegevens verzameld.
5. Dien het item in ter beoordeling.

### Teksten voor de vermelding

**Naam:** Gocdkey prijscheck voor Steam

**Korte beschrijving:** Zie op een Steam-winkelpagina de laagste prijs van die game bij andere winkels, volgens prijsvergelijker Gocdkey.nl.

**Uitgebreide beschrijving:**

Bekijk je een game in de Steam-winkel? Deze extensie zet erbij wat de game bij andere winkels kost. Je ziet de laagste officiële prijs, de laagste keyshopprijs en de laagste officiële prijs ooit. Met één klik open je de volledige vergelijking op Gocdkey.nl, de Nederlandse prijsvergelijker voor games.

De prijzen komen van Gocdkey.nl. Een keyshop kan bij het afrekenen servicekosten rekenen; die zitten niet in het getoonde bedrag.

De extensie stuurt alleen het app-id van de game naar gocdkey.nl. Er is geen account nodig en er wordt niets over jou bewaard.
