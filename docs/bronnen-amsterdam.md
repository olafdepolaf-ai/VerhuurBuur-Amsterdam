# Amsterdamse databronnen voor buurtmeldingen en kaarten

Onderzoeksdatum 31 december 2026. De metingen hieronder zijn momentopnamen. Er is geen API-sleutel aangevraagd, geen organisatie geregistreerd en geen contact opgenomen met de gemeente.

## Welke bron beantwoordt welke vraag?

| Vraag | Beste beschikbare bron | Beperking |
|---|---|---|
| Waar en wanneer is een tijdelijke verkeersmaatregel (TVM) gepubliceerd? | [Overheid.nl via SRU](https://www.overheid.nl/over-deze-site/informatie-hergebruiken) met het Gemeenteblad van Amsterdam | Sommige publicaties verschijnen pas na de start. Eén kaartpunt geeft de omvang van het werk niet aan. |
| Welke parkeervakken en objecten vallen eronder? | [Werk en vervoer op straat](https://api.data.amsterdam.nl/v1/docs/datasets/vergunningen.html) | De tabel vereist extra autorisatie. De openbare bekendmaking noemt soms een aantal parkeervakken. |
| Waarom ligt de straat open? | [WIOR](https://api.data.amsterdam.nl/v1/docs/datasets/wior.html), [NDW](https://opendata.ndw.nu/), gemeentelijke projecten en netbeheerders | De koppeling met één specifieke TVM is vaak onzeker. |
| Welke B&B heeft een vergunning? | [B&B-bronnenonderzoek](onderzoek-bb-amsterdam.md) met verleningen, weigeringen en intrekkingen | De openbare reeks mist een groot deel van de bestaande vergunningen. |
| Waar is nog ruimte voor een B&B? | [Amsterdamse B&B-wijkkaart als GeoJSON](https://api.data.amsterdam.nl/v1/vergunningen/bedandbreakfast/?_format=geojson) | Beschikbaarheid van nieuwe vergunningen per wijk, geen adressen. |
| Welke vergunningen voor vakantieverhuur zijn verleend? | De huidige VerhuurBuur-zoekopdracht op [Overheid.nl](https://repository.overheid.nl/sru) | De kaart schat de looptijd op basis van het publicatiejaar. Zie [vergunningperioden](vergunningen-2027.md). |

## Toegang als bedrijf of particulier

**Een eigen bedrijf kan het organisatieveld invullen. Een API-sleutel alleen geeft geen toegang tot de TVM-tabel.** Er is geen openbare aanmeldroute gevonden waarmee een willekeurig bedrijf dit specifieke toegangsrecht zelfstandig verkrijgt.

1. Het [aanvraagformulier](https://keys.api.data.amsterdam.nl/clients/v1/register/) vereist een e-mailadres, organisatie en akkoord met verwerking van contactgegevens. Er is geen KvK-veld. Het formulier noemt een tijdelijke geldigheidsduur en een herinnering voor verlenging. Of de invoer ‘Particulier’ wordt geaccepteerd is niet bevestigd. De [sleuteldocumentatie](https://keys.api.data.amsterdam.nl/clients/v1/docs/) beschrijft de HTTP-header `X-Api-Key`.
2. De verzameling Vergunningen staat bovenaan als openbaar aangeduid. De tabel `werk_en_vervoer_op_straat` heeft afzonderlijk de scope `FP/MDW`. Volgens de [autorisatiedocumentatie](https://api.data.amsterdam.nl/v1/docs/generic/rest/authorization.html) hebben ingelogde gemeentemedewerkers deze bevoegdheid. Toekenning verloopt via IV Beheer. De bevoegdheid wordt gecontroleerd via een token. Anonieme controle van de [TVM-tabel](https://api.data.amsterdam.nl/v1/vergunningen/werk_en_vervoer_op_straat/?_pageSize=1) gaf HTTP 403. De B&B-wijktabel gaf HTTP 200. Er is geen test met een bedrijfssleutel gedaan.
3. [Applicatieregistratie](https://data.amsterdam.nl/gegevens) laat een app handelen namens een ingelogde gebruiker met diens bestaande bevoegdheden. Daarmee krijgt een aanbieder geen zelfstandig recht om alle records op te halen of aan bezoekers door te leveren.
4. Ook de [WFS-documentatie](https://api.data.amsterdam.nl/v1/wfs/vergunningen/) zet zowel de hoofdlocatie als de parkeervakgeometrie onder `FP/MDW`. De [kaarttegeldocumentatie](https://api.data.amsterdam.nl/v1/mvt/vergunningen) noemt een URL. Dat is geen bewijs van openbare toegang of een licentie. CSV en GeoJSON zijn uitvoerformaten van dezelfde tabel.
5. Als de gemeente later een openbare selectie aanbiedt, zijn aantallen, type object, tijden, geometrie, wijzigingsdatum en intrekkingen het waardevolst. De gemeente heeft een [route voor nieuwe data](https://data.amsterdam.nl/contact). De [Wet hergebruik van overheidsinformatie](https://www.rijksoverheid.nl/actueel/nieuws/2024/06/24/inwerkingtreding-wet-implementatie-open-data-richtlijn) biedt een mogelijkheid om openbare, niet-gevoelige informatie voor hergebruik te vragen. Dat garandeert geen toegang tot de interne tabel.

## Gemeentelijke TVM-tabel en landelijke publicaties

De gemeentelijke kolom hieronder beschrijft het gepubliceerde schema. De vulling en actualiteit van de afgeschermde velden konden we niet meten. De landelijke kolom berust op opgehaalde metadata en besluitteksten.

| Gegeven | Amsterdamse TVM-tabel | Openbare APV-bekendmakingen |
|---|---|---|
| Identificatie | `id`, `kenmerk` | Publicatie-ID, officiële link en vaak gemeentekenmerk in de tekst |
| Datums | Aanvraag, verlening, intrekking, begin, eind en laatste wijziging | Publicatiedatum en doorgaans looptijd in de tekst. Geen actuele status per vergunning. |
| Parkeerverbod of stremming | Afzonderlijke indicaties en begin- en eindtijden per soort | Vaak herkenbaar in de SRU-samenvatting. Exacte uren ontbraken in de 60 geteste besluitkoppen. |
| Locatie | Hoofd- en sublocatie, huisnummerbereik, buurt, BAG-openbareruimte-ID, geometrie | Adres en locatiepunt. Extra locaties kunnen in tekst staan. |
| Parkeervakken | `aantalParkeervakken`, `parkeervakken`, `geometrieParkeervakken` | Soms een getal in de samenvatting. Geen structurele lijst met vak-ID’s of vakgeometrie gevonden. |
| Objecten | `aantalObjecten`, `objecten`, `datumObjectVan`, `datumObjectTm` | Vaak alleen ‘Object’, ‘Objectmelding’ of ‘Objectvergunning’. Geen betrouwbaar onderscheid tussen steiger, container en mobiel toilet. |
| Doel | `opdrachtLocatie` is een opdracht aan verkeersvoorzieningen. Er is geen afzonderlijk veld voor de achterliggende reden. | Af en toe een expliciete aanwijzing zoals een verhuizing. Een gasleiding, waterleiding of gevelrenovatie valt niet af te leiden uit ‘Object’. |

Amsterdam waarschuwt dat de lijst met parkeervak-ID’s na de eerste aanvraag niet meer wijzigt. De geometrie wordt uit die lijst afgeleid en kan daardoor afwijken van het latere aantal. Ook met toegang zou een melding over het exacte vak dus een voorbehoud nodig hebben.

### Wat in december 2026 daadwerkelijk beschikbaar was

Via [SRU](https://repository.overheid.nl/sru) zijn alle pagina’s met maximaal 500 resultaten opgehaald met `operation=searchRetrieve`, `version=1.2`, `recordSchema=gzd`. De selectie gebruikt de wijzigingsdatum van de bron.

```text
c.product-area="officielepublicaties" AND dt.creator=="Amsterdam"
AND dt.modified>=2026-12-01 AND dt.modified<2027-01-01
AND dt.title="Besluit apv vergunning Verleend"
```

Van 2.051 unieke publicaties bevatten 1.391 het losse woord TVM in de samenvatting. Zoeken op de tekenreeks TVM, ook binnen bijvoorbeeld `Upload_TVM`, leverde 19 extra treffers op. Alle **1.410 kandidaten** hadden een locatiepunt. Het zijn geen 1.410 bevestigde, unieke maatregelen. De zoekopdracht dekt evenmin alle andere publicatietitels.

| Indicatie in de samenvatting | Publicaties |
|---|---:|
| parkeervak | 1.325 |
| strem… | 258 |
| object | 381 |
| getal direct voor parkeervak of P-vak, met optionele spatie of streepje | 93 |
| verhuiz… | 28 |

Categorieën overlappen. Bij aantallen gaat het om tekstpatronen, niet om gevalideerde aantallen. De samenvattingen bevatten geen concrete verwijzingen naar een mobiel toilet, container of gas- of waterleiding in de onderzochte zoektermen. Zelfs een match op ‘steiger’ kan een straatnaam zijn, zoals Pontsteiger.

**Controle van de XML.** Uit de 1.410 kandidaten zijn 60 publicatie-ID’s getrokken met Python `random.Random(31).sample(sorted(ids), 60)`. Zeven aanvullende voorbeelden zijn afzonderlijk bekeken. In de steekproef hadden alle 60 een gemeentekenmerk en leesbare looptijd. In 55 gevallen lag de publicatiedatum vóór de eerste dag, in één geval op die dag en in vier gevallen erna. In twee gevallen vermeldde de samenvatting TVM maar de besluitkop alleen een andere vergunning. De steekproef zegt niets over maatregelen die nooit in deze zoekopdracht verschijnen.

**De belangrijkste valkuil.** Alle 60 volledige teksten noemen steiger, container, puinbak en mobiel toilet als voorbeelden in de standaarduitleg. Nul van de 60 noemen deze als concreet object in het zaakgedeelte vóór ‘Kenmerk gemeente’. Een zoekactie over de hele tekst zou daardoor voor alle 60 een verkeerd beeld geven.

### Praktijkvoorbeelden

- [Da Costastraat](https://zoek.officielebekendmakingen.nl/gmb-2026-567009.html) heeft in de SRU-samenvatting een verhuizing met twee locaties. De officiële besluitkop noemt alleen TVM met de hoofdlocatie.
- [Paramariboplein](https://zoek.officielebekendmakingen.nl/gmb-2026-598090.html) vermeldt in de samenvatting drie parkeervakken en een object. De einddatum in diezelfde samenvatting wijkt af van de einddatum in het besluit. Geef de gepubliceerde looptijd voorrang en signaleer het verschil.
- [Elzenstraat](https://zoek.officielebekendmakingen.nl/gmb-2026-562159.html) noemt in de metadata zowel een parkeervak als een stremming. [Camperstraat](https://zoek.officielebekendmakingen.nl/gmb-2026-609385.html) werd op 29 december gepubliceerd voor 12 januari.
- [Ottho Heldringstraat](https://zoek.officielebekendmakingen.nl/gmb-2026-557801.html) werd op 1 december gepubliceerd terwijl de periode 30 november begon. Een tijdige waarschuwing is niet altijd mogelijk.

## Waar is het werk voor?

**Gemeentelijke WIOR-projecten.** De [openbare WIOR-API](https://api.data.amsterdam.nl/v1/docs/datasets/wior.html) biedt projectnaam, beschrijving, type werk, status, werkgebied, periode en WIOR-nummer. Voorbeelden uit de [GeoJSON-export](https://api.data.amsterdam.nl/v1/wior/wior/?_format=geojson) zijn de vervanging van een gasleiding (W23026682) en reparatie van een drinkwaterleiding (W23021880). Van 10.063 projecten hadden er 2.488 een startdatum in 2024, 47 in 2025 en slechts 10 in 2026. Dat maakt de export ongeschikt als enige actuele bron. De gemeente kondigt vanaf januari 2027 een [gefaseerde overgang van VICTOR naar de WIOR App](https://www.amsterdam.nl/werken-de-openbare-ruimte-wior) aan. Wat dit voor de openbare export betekent is onbekend.

**Landelijke verkeersdata.** De [NDW-planningsfeed](https://opendata.ndw.nu/planningsfeed_wegwerkzaamheden_en_evenementen.xml.gz) van 31 december 2026 om 09.45 UTC bevatte voor de Govert Flinckstraat (661783) werkzaamheden aan kabels en leidingen met een afsluiting in beide richtingen. De Mirandalaan en Zuidelijke Wandelweg (539642) hadden ook een fasenaam. Deze bron biedt verkeershinder en tijdvakken. Een omschrijving ‘kabels en leidingen’ is onvoldoende om gas en drinkwater uit elkaar te houden. Zie ook [NDW Open Data](https://opendata.ndw.nu/) en [Melvin](https://melvin.ndw.nu/).

**Projectinformatie.** Op de Haarlemmerdijk beschrijven [Waternet](https://www.waternet.nl/werkzaamheden/vernieuwen-drinkwaterleiding-haarlemmerdijk/) en [Liander](https://www.liander.nl/regio/amsterdam/amsterdam/haarlemmerdijk) welk werk wordt uitgevoerd. Waternet vervangt de drinkwaterleiding en Liander de gasleiding. De fasering maakt controle op straatdeel en datum mogelijk. Dit zijn afzonderlijke projectpagina’s. Een gezamenlijke sleutel met de TVM is niet aangetoond.

**Voor een buurtmelding** is een vergunning met looptijd, locatie en officiële link al bruikbaar. Vermeld het doel alleen wanneer de specifieke bron dat bevestigt. Bij een overeenkomst in plaats en tijd zonder gedeeld zaaknummer kan een project apart worden getoond als ‘Werkzaamheden in de buurt’. Een ontbrekend objecttype of onbekende reden blijft onbekend. Een vergunning garandeert evenmin dat de werkzaamheden doorgaan.

## Bestaande diensten en hergebruik

- [OverUwBuurt](https://www.overuwbuurt.nl/kennisgeving/besluit-apv-vergunning-verleend-parnassusweg-ter-hoogte-van-nummer-190-in-amsterdam/8362513) toont bij de Parnassusweg de samenvatting met TVM parkeervak, adres en datum. [Oozo](https://www.oozo.nl/bekendmakingen/amsterdam/gmb-2026-455410/besluit-apv-vergunning-verleend-van-woustraat-ter-hoogte-van-nummer-225-in-amste) toont eveneens Amsterdamse APV-bekendmakingen. De [Amsterdam App](https://www.amsterdam.nl/de-amsterdam-app) biedt informatie over projecten in de buurt. Geen van deze voorbeelden bewijst dat een externe onderneming toegang heeft tot de afgeschermde tabel.
- [Overheid.nl](https://www.overheid.nl/help/officiele-bekendmakingen/bestanden-en-hergebruik) beschrijft vrij hergebruik van overheidsbesluiten, behoudens uitzonderingen in de publicatie, en adviseert de API voor bulkgebruik. Een eigen kaart met buurtmeldingen, ook als betaalde dienst, is daarmee in beginsel mogelijk. Neem een bronlink en actualisatiedatum op. Houd privacygevoelige gegevens buiten de meldingen en respecteer beperkingen voor gevoelige publicaties.
- [NDW](https://docs.ndw.nu/algemeen/data-gebruiksvoorwaarden/) hanteert standaard CC0, inclusief commercieel hergebruik, tenzij een product afwijkende voorwaarden heeft. De Amsterdamse vergunningendataset toont voor licentie een streepje. Voor de afgeschermde TVM-tabel is geen publieke herpublicatielicentie vastgesteld. Een technische sleutel geeft geen zelfstandige publicatierechten.
- Voor abonnees gelden de [AVG-grondslagen](https://autoriteitpersoonsgegevens.nl/themas/basis-avg/avg-algemeen/grondslagen-avg-uitgelegd) en de [informatieplicht](https://autoriteitpersoonsgegevens.nl/themas/avg-privacy/privacyrechten-avg/recht-op-informatie). Verzamel zo min mogelijk locatie- en contactgegevens, leg het doel en de bewaartermijn uit en maak afmelden eenvoudig. Houd reclame gescheiden van aangevraagde buurtmeldingen.

## B&B’s en vakantieverhuur

De gemeente rapporteerde in januari 2026 2.007 B&B-vergunningen. In het [aparte B&B-onderzoek](onderzoek-bb-amsterdam.md) zijn 951 reguliere besluiten gevonden over de hele onderzochte periode tot eind 2026. Ze lagen allemaal binnen Amsterdam, inclusief Weesp. Dit zijn ook weigeringen, herhaalde besluiten en rectificaties. Er waren bovendien 510 afzonderlijke publicaties over intrekkingen. De 148 onderzochte reguliere besluiten uit 2026 vermeldden geen kamertelling. Een registratienummer voor toeristische verhuur bewijst op zichzelf geen actieve B&B-vergunning.

De [B&B-regels](https://www.amsterdam.nl/vergunning-aanvragen-voor-bed-breakfast) hebben een eigen vergunningperiode. De looptijdregels voor vakantieverhuur kunnen hier niet worden toegepast. Hotels vallen buiten dit onderzoek.
