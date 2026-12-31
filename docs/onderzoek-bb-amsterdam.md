# B&B-vergunningen in Amsterdam

Onderzoek van 31 december 2026 voor VerhuurBuur. Alleen B&B’s zijn onderzocht.

**Conclusie.** De locaties van gepubliceerde besluiten zijn goed op een kaart te zetten. Voor een kaart van alle B&B’s met een actieve vergunning ontbreekt een volledige, actuele lijst. Ook het aantal verhuurbare kamers per adres ontbreekt in de onderzochte besluiten. Een adres zonder gevonden besluit kan wel een vergunning hebben.

## Wat Amsterdam zelf publiceert

- De [gemeentelijke API](https://api.data.amsterdam.nl/v1/docs/datasets/vergunningen.html) levert via [bedandbreakfast als GeoJSON](https://api.data.amsterdam.nl/v1/vergunningen/bedandbreakfast/?_format=geojson) 110 wijkvlakken met een ID, wijknaam en kleurcategorie. De kleur geeft aan of er ruimte is voor nieuwe vergunningen. De gegevens bevatten geen individuele vergunningen of aantallen kamers.
- [Toerisme MRA 2025–2026](https://onderzoek.amsterdam.nl/publicatie/toerisme-mra-2025-2026), tabel 3.2 op gedrukte pagina 37 ([PDF-pagina 38](https://cms.onderzoek-en-statistiek.nl/uploads/2026_10_toerisme_mra_2025_2026_ffeabdb421.pdf#page=38)), noemt 2.007 afgegeven B&B-vergunningen in januari 2026. De bron is Wonen / vergunningeninformatie Amsterdam. De tabel geeft 765 voor Centrum, 299 voor West, 288 voor Zuid, 264 voor Oost, 205 voor Noord, 120 voor Nieuw-West, 54 voor Zuidoost en 12 voor Weesp. Dit zijn historische cijfers. De aantallen zeggen niets over de feitelijke bezetting.
- Volgens de [gemeentelijke voorwaarden](https://www.amsterdam.nl/vergunning-aanvragen-voor-bed-breakfast) vervallen de huidige vergunningen op 30 juni 2028. De volgende periode begint op 1 juli 2028. Het maximum van vier slaapplaatsen voor vier gasten geeft geen uitsluitsel over het aantal kamers.

## Proef met officiële bekendmakingen

De [gemeente verwijst naar Overheid.nl](https://www.amsterdam.nl/gemeenteberichten-en-bekendmakingen-zoeken). Via [SRU](https://repository.overheid.nl/sru) zijn de openbare metadata opgehaald met `operation=searchRetrieve`, `version=1.2`, `recordSchema=gzd`, maximaal 500 resultaten per pagina. De hoofdzoekvraag was:

```
c.product-area="officielepublicaties" AND dt.creator=="Amsterdam" AND dt.title="Bed & Breakfast"
```

Ook gezocht op “Bed and Breakfast”, “Bed en Breakfast”, “Breakfast” en “B&B”. De eerste twee leverden geen treffers op. “B&B” voegde één unieke publicatie toe aan de 2.347 van de hoofdzoekvraag. Ontdubbeld op publicatie-ID, vervolgens ingedeeld op titelbegin.

| Soort publicatie | Aantal |
| --- | ---: |
| Aanvraag | 878 |
| Regulier besluit met titelbegin “Besluit Bed & Breakfast …” | 951 |
| Besluit tot intrekking | 510 |
| Andere titels, waaronder rectificaties en beleid | 9 |
| Totaal | 2.348 |

De 951 reguliere besluiten omvatten 906 titels met het woord “vergunning” en 45 met de spelfout “vregunning”. Een zoekvraag die alleen de correcte spelling accepteert, mist die 45 publicaties.

**Gemeentegrens.** De bron bevat een titel met adres, publicatie-ID, wijzigingsdatum, link naar het besluit en doorgaans een locatiepunt. De proef draaide de volgorde van breedte- en lengtegraad om voor GeoJSON en toetste ieder punt met de bestaande functie `locate` uit `scripts/build_statistics.py` aan de 518 [Amsterdamse buurtvlakken](https://api.data.amsterdam.nl/v1/gebieden/buurten/?_format=geojson). Alle 951 reguliere besluiten vielen binnen de gemeente, waarvan zes met Weesp in de titel. Ze hadden 759 verschillende coördinatenparen. Ook de 510 intrekkingspublicaties lagen binnen de gemeente. Meerdere besluiten of woningen kunnen op één punt liggen. Alleen zoeken op woonplaats Amsterdam zou onder meer Weesp missen.

**Dekking.** Het eerste reguliere besluit in de gevonden reeks dateert van 8 juli 2021. De vergunningplicht bestaat sinds 2020. Tot en met januari 2026 zijn er 813 reguliere besluiten gevonden, inclusief negatieve besluiten en herhaalde publicaties. Dat is veel minder dan de 2.007 vergunningen uit de gemeentelijke telling. De aantallen meten verschillende zaken en leveren geen exact dekkingspercentage op.

## Hoe sterk is het bewijs per adres?

Een [aanvraag](https://zoek.officielebekendmakingen.nl/gmb-2026-505966.html) is nog geen toestemming. Een [verlening](https://zoek.officielebekendmakingen.nl/gmb-2026-398595.html) en een [weigering](https://zoek.officielebekendmakingen.nl/gmb-2026-234906.html) kunnen dezelfde titelopbouw en einddatum hebben. Alleen de besluittekst geeft de uitkomst. Zelfs het woord ‘verleend’ komt in aanvragen voor.

Een [verlening op 24 september 2026](https://zoek.officielebekendmakingen.nl/gmb-2026-448664.html) en een [intrekking op 15 oktober 2026](https://zoek.officielebekendmakingen.nl/gmb-2026-482801.html) hadden hetzelfde adres en gemeentekenmerk Z2026-WK000611. De verlening vermeldde een looptijd tot 2028. De latere intrekking is bepalend voor dit dossier. Een ander dossier op hetzelfde adres kan een andere uitkomst hebben.

**Controle van alle 148 reguliere besluiten uit 2026.** De XML-teksten bevatten 114 keer een expliciete verlening (waaronder twee rectificaties), 24 keer een weigering en 10 keer een buiten behandeling gestelde aanvraag. Alle 148 bevatten een gemeentekenmerk, 144 vermelden een looptijd. Geen enkele tekst noemt kamers of slaapplaatsen. Ook de bredere zoekopdrachten binnen de B&B-publicaties op ‘kamer’, ‘kamers’ en ‘slaapplaatsen’ leverden geen treffers op. De 114 vermeldingen van toestemming zijn geen telling van unieke, actieve vergunningen.

Controle van datums blijft nodig. In [een publicatie uit december](https://zoek.officielebekendmakingen.nl/gmb-2026-580198.html) staat bijvoorbeeld de onmogelijke datum 31 juni 2028. De gemeentelijke algemene einddatum en de letterlijk gepubliceerde datum zijn daarom afzonderlijke gegevens.

## Andere landelijke bronnen

| Bron | Bruikbaarheid voor VerhuurBuur |
| --- | --- |
| [Registratiesysteem Toeristische Verhuur](https://www.toeristischeverhuur.nl/) | Een registratienummer en een B&B-vergunning zijn afzonderlijke vereisten. Geen openbare lijst met actuele Amsterdamse B&B-vergunningen gevonden. De [gegevensdeling door platforms](https://www.rijksoverheid.nl/actueel/nieuws/2026/10/29/nieuwe-regels-voor-toeristische-verhuur-vanaf-1-november-2026) geeft gemeenten toegang. Er is geen openbare export voor deze kaart gevonden. |
| [BAG](https://www.kadaster.nl/bag-viewer) | Bruikbaar voor adrescontrole en object-ID’s. De [logiesfunctie](https://catalogus.kadaster.nl/bag/nl/page/Logiesfunctie) is breder dan B&B. Ook kan een B&B onderdeel van een woning zijn. Geen bewijs van een vergunning. |
| [KVK Open Dataset](https://www.kvk.nl/producten-bestellen/kvk-handelsregister-open-data-set/) | Alleen de eerste twee postcodecijfers van het vestigingsadres. De inschrijving zegt niets over de gemeentelijke vergunning. |
| [CBS Logiesaccommodaties](https://www.cbs.nl/nl-nl/cijfers/detail/82062NED) | Regionale capaciteit met een ondergrens van vijf slaapplaatsen voor B&B’s. Amsterdam staat er maximaal vier toe. Daardoor ongeschikt voor de gevraagde kaart. |

## Advies

Voor een volledige kaart is de meest gerichte vraag aan [Data Amsterdam](https://data.amsterdam.nl/contact) of Wonen een herbruikbare actuele selectie kan leveren met een stabiel vergunning-ID, BAG-adres of coördinaat, status, begin- en einddatum, intrekkingsdatum, peildatum en eventueel vergund aantal kamers en slaapplaatsen afzonderlijk. Namen van exploitanten zijn niet nodig. Als alleen totalen beschikbaar zijn, zijn aantallen per wijk met peildatum een bruikbaar alternatief.

Met alleen de openbare besluiten is een kaart van gepubliceerde besluiten mogelijk. Toon daarbij de vastgestelde gebeurtenis en datum, bijvoorbeeld ‘verleend’ of ‘ingetrokken’. Zonder bevestiging van de actuele status blijft die onbekend. Er is geen gegevensverzoek verzonden of kaartlaag toegevoegd.
