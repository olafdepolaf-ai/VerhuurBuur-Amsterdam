# To-do voor vakantieverhuur vanaf 1 januari 2027

Stand op 31 december 2026. De wijzigingen zijn uitgevoerd en getest met gesimuleerde publicaties rond de jaarwisseling. De statistieken gebruiken nog de momentopname van 15 december 2026. De beschikbare fragmenten uit de [publicatie van 9 december](https://zoek.officielebekendmakingen.nl/gmb-2026-571623.html) en [die van 16 december](https://zoek.officielebekendmakingen.nl/gmb-2026-584308.html) geven geen individuele einddatum. De zoekkaart geeft daarom een schatting op basis van het laatste zichtbare publicatiejaar. Bij een ontbrekende wijzigingsdatum bewaart de kaart alleen het opgevraagde jaar.

Alle 65 opgeslagen maandtotalen zijn gelijk gebleven. De brongegevens en berekening voor wijken en adresgeschiedenis zijn ongewijzigd. De browsercontrole omvatte NL en EN bij 375 en 1280 pixels breed, inclusief een gemiste maand, een ontbrekend zoekjaar, twee publicatiejaren op één adres en een gemengde tabelperiode.

- [x] FAQ in het Nederlands en Engels bijwerken met de looptijd, kosten, negen wijken met een limiet van 15 nachten en de aparte aanmelding voor B&B’s.
- [x] 1. De datum van een publicatie en de looptijd van een vergunning uit elkaar houden.
- [x] 2. Het nieuwe tijdvak in de maandgrafiek markeren.
- [x] 3. De zoekresultaten, kaart en jaartellingen toelichten.
- [x] 4. De vergelijkingen en adresgeschiedenis op de statistiekenpagina aanpassen.
- [x] 5. De jaarwisseling testen met voorbeeldgegevens.

## Melding op de homepage

De melding onder het zoekveld opent de eerste FAQ-vraag over 2027, verplaatst de toetsenbordfocus en scrolt naar het antwoord. De drie onderwerpen verwijzen naar de officiële bronnen. De vraag blijft beschikbaar in beide talen.

`components/ChangesNotice.tsx` verbergt de melding automatisch op 1 mei 2027 om 00.00 uur in Amsterdam (30 april 22.00 UTC). Een timer controleert de eindtijd ook in een open tabblad. Bij terugkeer uit de achtergrond controleert de pagina de tijd opnieuw. Hiervoor is geen nieuwe publicatie van de site nodig.

## 1. Wat kunnen we uit de bron afleiden?

De [vastgestelde verordening, artikel 3.9.5 lid 1 onder d](https://zoek.officielebekendmakingen.nl/gmb-2026-588941.html) gaat op 1 januari 2027 in. De nieuwe periode eindigt voor iedereen op 1 januari 2029. Een vergunning die in juli 2028 ingaat, loopt dus maximaal een halfjaar. De [aanvraagpagina](https://www.amsterdam.nl/vergunning-vakantieverhuur-voorwaarden-en-aanvragen) noemt bij controle nog de oude aprilregel. Gebruik voor het nieuwe tijdvak de verordening.

- [x] Controleer in enkele besluiten uit december 2026 of besluitdatum, ingangsdatum en einddatum expliciet beschikbaar zijn. De zoekopdracht in `services/apiService.ts` en de statistieken in `scripts/build_statistics.py` gebruiken de wijzigingsdatum van de publicatie (`dt.modified`). Een besluit uit december kan in januari verschijnen.
- [x] Leg in één gedeelde set regels de grensdata vast als Amsterdamse kalenderdagen. Gebruik voor 2027–2028 de periode vanaf 1 januari 2027 tot exclusief 1 januari 2029. Tel geen 24 maanden bij een publicatie op. Verleng oude vergunningen niet automatisch. Vanaf 2029 is de kleur grijs totdat de volgende regels zijn gecontroleerd.
- [x] Houd de oorspronkelijke registratiedatum in `PermitRecord`. Voeg alleen aantoonbare besluitgegevens toe, met bron. Bij een ontbrekende datum is alleen het zoekjaar bekend. Laat een onbekende einddatum open. Vernieuw de cacheversie bij wijziging van het gegevensformaat.
- [x] Houd de [nachtengrens per wijk](https://www.amsterdam.nl/regels-vakantieverhuur-deel-centrum-en-de-pijp) apart van de looptijd. De grens geldt per kalenderjaar. Een [B&B-aanmelding](https://www.amsterdam.nl/nieuwe-vergunningsperiode-bed-en-breakfast-b-b-vanaf-1-juli-2028) hoort buiten alle tellingen voor vakantieverhuur.

## 2. Staafgrafiek op de homepage

- [x] Blijf per maand de publicaties van verleende vergunningen tellen. De bron bevat geen afgewezen of lopende aanvragen. Geef een vergunning uit 2027 geen tweede telling in 2028.
- [x] Geef de vaste en live gegevens in `data/trendData.ts` en `components/TrendChart.tsx` een numeriek jaar en maand of een ISO-maandsleutel. Bepaal de kleur onafhankelijk van de vertaalde maandnaam. Houd ontbrekende maanden herkenbaar als onbekend.
- [x] Behoud roest (#d75c2e) tot en met december 2026 en gebruik inktblauw (#17304d) voor januari 2027 t/m december 2028. Voeg een scheidslijn bij januari 2027 en een legenda toe. Gebruik een rand voor de geselecteerde staaf zodat de kleur ook bij aanraken, muis en toetsenbord zichtbaar blijft.
- [x] Zet bij de grafiek “Vanaf januari 2027 gelden nieuwe vergunningen maximaal twee jaar, tot 1 januari 2029. Daardoor kunnen er in 2028 minder verlengingen zijn.” Engelse versie “From January 2027, new permits last up to two years and expire on 1 January 2029. Fewer renewals may therefore appear in 2028.” Vermeld de periode ook in de geselecteerde maand en in `aria-valuetext`. Laat de legenda bij de eerste nieuwe staaf verschijnen.

## 3. Zoeken en kaart

- [x] Behoud in `VerhuurRadarApp.tsx`, `ResultList.tsx` en `StatsWidget.tsx` de zes registratiejaren, bestaande adresgroepering, aantallen en links naar besluiten. Toon bij de jaarfilters dat deze op publicatiejaar werken. Wie alleen 2028 selecteert, ziet geen publicatie uit 2027.
- [x] Leg bij de resultaten uit dat een eerdere vergunning nog kan doorlopen. Toon de geschatte laatste geldige dag met een voorbehoud. Houd publicaties uit 2026 en 2027 op hetzelfde adres afzonderlijk raadpleegbaar. Een ontbrekend jaar of een mislukte bronaanvraag bewijst geen beëindiging.
- [x] Gebruik in `MapComponent.tsx` en `MapLegend.tsx` dezelfde formulering als in de lijst. Oranje staat voor geldig, grijs voor verlopen en een open cirkel voor onbekend. De optie ‘Alleen geldige vergunningen’ staat standaard uit. Na de jaarselectie houdt dit filter alleen adressen met de status geldig over op de kaart en in de lijst. De jaartellingen omvatten de zichtbare publicaties van die adressen. De maandgrafiek behoudt haar eigen tijdvakken. Controleer ook de recente publicaties op de homepage.

Bij de [oude regel](https://www.amsterdam.nl/vergunning-vakantieverhuur-voorwaarden-en-aanvragen) is 31 maart van het volgende jaar de laatste geldige dag. Voor 2027 en 2028 is dat 31 december 2028. De peildatum volgt de Amsterdamse tijd. De kaart toont onbekend bij een ontbrekende of ongeldige datum, een mislukte zoekopdracht voor een recenter jaar of een publicatie vanaf 2029 waarvoor de regels nog moeten worden gecontroleerd. De jaarfilters beperken de schatting tot de zichtbare publicaties. De kaart verwerkt geen intrekkingen.

## 4. Statistieken en adresgeschiedenis

- [x] Voeg in `StatisticsPage.tsx` bij het stadstotaal, de grootste stijging en daling en de wijktabel één zichtbare toelichting toe. Minder herhaalaanvragen kunnen het aantal publicaties laten dalen terwijl het aantal verhuurde woningen gelijk blijft. Beschrijf alle verschillen als veranderingen in publicaties. Leid daar geen verhuurnachten uit af.
- [x] Markeer in `statisticsPeriods.ts` kalenderjaren en voortschrijdende perioden die de grens passeren, bijvoorbeeld juli 2026 t/m juni 2027. Benoem gemengde perioden expliciet. Gebruik de peildatum van de dataset. Controleer sorteren, zoeken, uitgeklapte buurten en cijfers per 1.000 woningen. Toon bij ontbrekende woningvoorraad geen berekende nul.
- [x] Behoud in `AddressHistory.tsx` en `FiveYearMap.tsx` het aantal verschillende en opeenvolgende publicatiejaren. Leg uit dat een adres met alleen een publicatie in 2027 in 2028 buiten de selectie van het laatste publicatiejaar kan vallen. Een onderbreking in de reeks zegt dan weinig over doorlopende toestemming. Vul geen jaren kunstmatig aan.
- [ ] Controleer vóór 2029 de opvolgende verordening.
- [ ] Overweeg na twee volledige jaren een afzonderlijke vergelijking van unieke adressen in 2025–2026 en 2027–2028. Bereken die in de generator, met dezelfde adresnormalisatie en vermelding van ontbrekende adressen. Houd deze vergelijking apart van de bestaande jaartotalen.

## 5. Controle en oplevering

- [x] Test 31 december 2026, 1 januari 2027, een late start in 2028, 31 december 2028 en 1 januari 2029. Neem een laat gepubliceerd besluit uit 2026, een ontbrekende datum en een adres met meerdere besluiten mee.
- [x] Vergelijk voor en na de wijziging dezelfde brongegevens. De aantallen per maand, jaar en wijk en de vijfjaarsgroepen moeten gelijk blijven. Test ook een verouderde snapshot, ontbrekende maand en gedeeltelijk mislukte zoekopdracht.
- [x] Controleer op mobiel en desktop in NL en EN de kleuren, legenda, toetsenbordbediening, voorleeslabels, kaartpop-ups en verwijzingen naar besluiten. Draai `npm run check` en de Python-statistiektests.
- [ ] Controleer bij de eerste publicaties van 2027 de datumvelden en totalen tegen Overheid.nl. Werk daarna de methodetoelichting, README en het statistiekenplan bij.

## Open vraag voor later

- [ ] Kunnen we uit openbare bronnen halen hoeveel B&B’s en hotels Amsterdam telt, waar elke accommodatie ligt en hoeveel kamers die heeft? Houd de aantallen per type apart en maak duidelijk of de gegevens gaan over vergunde of daadwerkelijk aangeboden kamers. Het doel is om te kunnen beoordelen of aparte kaartfilters voor vakantieverhuur, B&B’s en hotels een zinvol overzicht geven van waar toeristen kunnen overnachten. Locaties en aantallen kamers zeggen op zichzelf niets over de bezetting.

Alleen als onderzoeksvraag vastgelegd. Brononderzoek, een plan en de uitvoering volgen eventueel later.
