# Oceaan

Een levende onderwaterwereld die elke keer anders is, in tien wateren van koraalrif en lagune tot Sargassozee, mangrove, onderwatergrot en Waddenzee: scholen vissen, kwallen, krabben, een octopus, walvissen, orka's en haaien, gezonken schepen, auto's en amforen, schatkisten, Atlantis en heel zeldzaam de Kraken, een spookschip, een zeemeermin, een zeeslang, een megalodon, de witte potvis of een spookduiker. Met dag en nacht, seizoenen, onweer, een duiker, een logboek met plaatjes, shiny dieren en een fotoalbum. In het Nederlands en het Engels.

Speel online op **https://ronaldsteenkamp.github.io/oceaan/** (een startpagina; de oceaan zelf staat op `spelen.html`). Op je telefoon kun je hem als app op je beginscherm zetten; daarna werkt hij ook zonder internet.

## Bediening

- Een nieuwe speler begint met drie **oefenduiken**: een rustige lagune, een koraalrif met een fles en de Noordzee met iets zeldzaams voor de sonar, steeds met een korte tip. Ze staan in `INTRO` in `01-basis.js`. Wie al vondsten heeft, slaat ze over.
- De pijltjesknop onderaan (of R) geeft een nieuwe oceaan. Na de oefenduiken (of, voor wie ze oversloeg, na vijf vrije oceanen) wacht je tweeënhalve minuut, en elke mijlpaal van vondsten maakt dat korter, tot vijf seconden; wie alles heeft gevonden, hoeft niet meer te wachten.
- Roep de duiker met D; hij verschijnt bij je cursor. Houd zijn lamp ongeveer een seconde op iets nieuws (een ringetje loopt vol), dan gaat het in je logboek. Gewone vondsten vliegen als polaroidje naar het logboek terwijl je doorspeelt; alleen iets bijzonders (je eerste vondst, een shiny, iets zeldzaams, elke 50e vondst) krijgt een grote foto. Roep je de duiker terug of ga je naar een nieuwe oceaan, dan zie je een duikverslag met alles wat nieuw was; het sluit na vijf seconden vanzelf. De dieren reageren alleen op de duiker.
- Houd ingedrukt om de vissen te voeren.
- Zwem met de duiker naar een schatkist om hem te openen. Tik op een fles (schatkaart), een reuzenschelp of een verstopt zeepaardje.
- Het boekje onderaan is je logboek. Onder "Maken en delen" bouw je je eigen aquarium en deel je je oceaan. Dezelfde code geeft op elk scherm en in elke browser dezelfde oceaan.
- Met de duiker zoek je met de sonarknop (of Q) naar iets zeldzaams: een gouden echo wijst de richting.
- Met een toetsenbord: pijltjes sturen de duiker, S ingedrukt houden laat hem stilhangen zodat hij alleen meedraait met de muis (loslaten: hij zwemt weer), E roept de duiker en opent wat hij aanraakt, Q stuurt een sonarpuls uit, L opent het logboek, F maakt een foto, G zet het geluid aan of uit, R geeft een nieuwe oceaan (ingedrukt houden: zelf het water kiezen, met de beloning Wereldreiziger).
- Met **Gewoon / Shiny** bovenin het logboek laat je alle dieren in één keer in hun gewone kleuren of als shiny zien. Shiny's die je nog niet hebt, staan er dan als nog niet gevonden.
- Zet tot drie dingen die je nog zoekt op je **speurlijst** (op hun pagina in het logboek). Een nieuwe oceaan meldt of ze er zijn of kunnen langskomen.
- De **glinstermeter** vult zich met elke eigen oceaan zonder nieuwe shiny: shiny's worden dan steeds iets vaker, tot drie keer zo vaak (vier keer met de mijlpaal Glanskenner, vijf met Glimmeester; wie alle shiny's heeft, krijgt ze altijd zes keer zo vaak). Een nieuwe shiny maakt hem leeg. In één oceaan komt hooguit één gewone shiny voor, plus hooguit één bijzondere: een bezoeker, een moment of iets zeldzaams (behalve in een aquarium met "Alles shiny"). Gedeelde links en aquaria tellen niet mee.
- Een paar keer per jaar is er een **kalender-event**, voor iedereen op die datum: Spookweek (24 oktober tot 2 november, meer spoken), Winterlicht (15 december tot 6 januari, noorderlicht boven elk water) en de Dag van de Oceaan (8 juni, dubbel zoveel shiny's). Ze staan in `EVENTS` in `01-basis.js` en veranderen alleen kansen, nooit wat er te vinden is.
- In de **Apotheek van de zee** (een tabblad in het logboek) staat een apothekerskast met een potje per dier dat de mens een medicijn, hulpstof of labmiddel gaf. Zie je het dier, dan vult zijn potje zich en lees je zijn kaart; een goed antwoord op de vraag geeft een gouden etiket, maar is niet nodig. De kogelvis is een gevaarkaart: houd hem in je lamp terwijl je duiker afstand houdt (komt hij te dichtbij, dan verschijnt er een ⚠). Een volle kast maakt je Zee-apotheker en geeft een gouden vijzel voor je aquarium.
- Je logboek staat in je browser. Achterin het logboek, onder Bewaren, sla je alles op als bestand (vondsten, album, fotoboek, geredde dieren) en laad je het op een ander apparaat weer in.

## Hoe het in elkaar zit

De bron staat in `src/`. `build.py` plakt de genummerde JS-bestanden op volgorde aan elkaar in één `(() => { ... })()`. Functies uit een later bestand zijn daardoor overal bruikbaar, maar een `const` pas na zijn eigen regel: zet tabellen dus vóór de code die ze bij het laden gebruikt.

| Bestand | Inhoud |
| --- | --- |
| `head.html`, `styles.css`, `body.html`, `fonts/` | titel, stijl, opmaak van de bediening en de lettertypes |
| `site/` | de startpagina (`index.html`, Nederlands en Engels) met zijn schermafbeeldingen in `site/img/`. Een gedeelde link, `?meten` en de geïnstalleerde app gaan meteen door naar `spelen.html` |
| `00-animals.js` | **het dierenregister**: per dier naam, familie, wetenschappelijke naam, wateren, shiny, weetje en veldnotitie |
| `00-relations.js` | **wie eet wie**: de ene lijst met relaties tussen dieren, met herkomst, en de vaste plek van elk dier in het web |
| `01-basis.js` | wateren, vondsten, momenten, logboekvolgorde, mijlpalen, meldingen |
| `02-scene.js` | een oceaan opbouwen uit een seed (met zijstromen, zodat de seed niet van het scherm afhangt) |
| `03` tot en met `08` | water en bodem, de eerste dieren en bezoekers, logboekplaatjes, oppervlak en licht, geluid |
| `03-wrecks-and-growth.js` | het scheepswrak per water (`SHIPS`; in warm water het piratenschip uit `03-water-and-landmarks.js`), wat er op anker, scheepsroer, wrak en ruïne groeit (`GROWTH`), de ruïne van Atlantis en de test `checkFinds`, die ook nakijkt of elke knop in het Engels vertaald is. De romp van een wrak staat in de vaste laag, alleen zeilen en netten bewegen |
| `04-creature-forms.js` | dezelfde dieren in de bouw van hun water: een schoolvis per water (`FISH_FORMS`), en krab, zeester en kwal voor warm, koud en diep water (`CLIMATE`), plus de vormentest `checkForms`. Het toeval en de logboeksleutels blijven gelijk, alleen de tekening verschilt |
| `06-stickers.js` | de eigen plaatjes van de stickers die je met mijlpalen verdient |
| `09-moments-and-diver.js` | vulkaan, stad, bait-ball, onweer, vliegende vissen, de duiker, schatkaart |
| `10-shiny.js` | shiny's: kansen, kleurenschema's en het tekenen ervan |
| `11-mangrove-and-cave.js` | mangrove, grot en de tweede ronde dieren, bezoekers en momenten |
| `12-lagoon-and-sargasso.js` | lagune, Sargassozee, de derde ronde, noorderlicht en de sonar |
| `13-fauna-system.js` | het systeem dat dieren laat zwemmen, kruipen en drijven (`FAUNA`, `FAUNA_VIS`) en de vierde ronde |
| `14-decor.js` | het landschap per water (`FLORA`): verte, begroeiing, licht en de plek van de verstopte zeepaardjes. Met het koraalrif en de diepzee |
| `14-decor2-waters.js` | het landschap van de andere acht wateren, met gedeelde hulpjes voor gras en riemwier (`rollTuft`), keien (`rollBoulder`), drijvend wier (`rollWeed`) en de verte (`farHills`) |
| `14-wave6.js` | de zesde ronde: dertig dieren, de klimmende ijsbeer, zes momenten en twee legendes |
| `14-wave7-wadden.js` | de zevende ronde: de Waddenzee met wadpier, kokkel, garnalen en eidereend |
| `14-wave8.js` | de achtste ronde: zandspieringen, kompaskwal, jonge onechte karetschildpad, blinde grotvis, driepootvis en poolkabeljauw |
| `14-wave10-finds.js` | eigen vondsten voor de Waddenzee (mosselbank) en de Sargassozee (drijfhout met eendenmosselen) |
| `14-wave12-finds.js` | dertien vondsten die na de rest hun plek krijgen: zes drijvend (glazen visdrijver, badeendjes, puimsteenvlot, zeebonen, expeditiekist, kreeftenfuik met boei) en zeven op de bodem (mammoetkies, VOC-porselein, megalodontand, ammoniet, zeeballen, zwerfsteen, kelpwortel) |
| `14-wave11-wadden.js` | de elfde ronde: strandkrab, bot, wulk, puitaal en grijze zeehond voor de Waddenzee en de Noordzee |
| `14-wave13-tide.js` | eb en vloed in de Waddenzee: het water zakt elke drie minuten, met zandplaten en zeehonden in de verte |
| `14-wave13-play.js` | dingen om mee te spelen: de bel luiden, de telefooncel opnemen, het roer omdraaien (stroming keert), een krabbetje uit de helm, de zeemijn losknippen, het gouden beeldje oppakken, de kreeft uit de fuik laten, en acht nieuwe vondsten (sloep met kapiteinsbrieven, zeeslot met tegelpuzzel, fles met briefje naar een andere oceaan, oude duikcamera, luik in de bodem, kokosnoot, drie amforen, scheepslantaarn). `checkPlay` speelt ze allemaal één keer in de zelftest |
| `14-wave9.js` | de negende ronde: Californische schapenkop, remipede, yetikrab, sargassumnaaktslak en weddellzeehond |
| `14-z-apotheek.js` | de Apotheek van de zee: de apothekerskast in het logboek met een kaart per dier (`PHARMA`, `PHARMA_EN`), de quiz voor een gouden etiket, de gevaarkaart van de kogelvis (kijken, niet aanraken), de gouden vijzel voor het aquarium, en de zeehaas en de zakpijp |
| `14-z-behaviour.js` | het gedrag: wie er jaagt en wie er wegvlucht (`HUNTERS`, `HOME_HUNTERS`, `FEARLESS`, `BIG_PREY`), wie er 's nachts slaapt of juist wakker wordt (`BY_DAY`, `BY_NIGHT`), eten zoeken en ademhalen (`forage` met `F.job`: doejong, zeeleguaan, walrus), de cape van de vampierinktvis en de bek van de pelikaanaal, en de gedragstest `checkBehaviour` |
| `14-z-habits.js` | eigen gewoonten van 22 dieren: rondes van standen (`HABITS`, `f.hab`), met `F.react` vóór, `F.after` ná of `F.move` in plaats van de gewone beweging (slapende zeehond, zeewolf in zijn hol, opstijgende albatros, landende dumbo), hun holen, sporen en bleke plekken, en de test `checkHabits` die per dier controleert of het gebeurt (`SHOWS`) |
| `14-z-net.js` | het spooknet: welke dieren er per water in kunnen zitten (`NET_LIFE`), hoe ze heten en vertrekken (`NET_KINDS`), het net dat zich om de tekening van het dier vormt (`netShape`), het losknippen en oprollen, en de test `checkNet` die in elk water elk dier vangt, bevrijdt en laat vertrekken |
| `15-frame.js` | de animatielus, automatische kwaliteit en het meetscherm |
| `16-controls.js` | aanraken, toetsen, duiker, nieuwe oceaan, reservekopie |
| `17-logbook-and-menu.js` | weetjes van de rest, detailkaarten, album en "Maken en delen" |
| `18-notebook.js` | het logboek als notitieboek |
| `18-z-web.js` | het tabblad 'Wie eet wie' in het logboek: het web van gevonden dieren, met slepen, zoomen en zinnen per relatie |
| `18-z-web-test.js` | de zelftest van het web, de relaties, de stilhangende duiker (S), fles en schat vlak bij elkaar en de zandspieringen |
| `19-quests.js` | opdracht van de dag, fotoboek, speurlijst, logboeken vergelijken |
| `19-z-motion.js` | het bewegingsblad `#bewegingsblad-<sleutel>`: één dier in al zijn standen, of het hele verloop van een moment of zeldzaam ding (`MOMENT_SHOW`), voor controle (raakt spel, logboek en opslag niet) |
| `20-language-and-start.js` | taal, zelftest en opstarten |

## Bouwen en testen

```
pip install pillow
python build.py
```

Dit bouwt `dist/` (de pagina `oceaan.html`, die ook als claude.ai-artifact wordt gepubliceerd, de startpagina `index.html` met `img/`, en de app: `spelen.html`, `sw.js`, manifest en iconen), draait de zelftest in een onzichtbare Chrome en maakt schermafbeeldingen in `checks/`. Vindt de zelftest een fout, dan wordt er niets gebouwd. Chrome wordt vanzelf gevonden; anders zet je het pad in `CHROME`. `python check.py` controleert alleen.

De zelftest bouwt 40 oceanen, dwingt alle momenten en bezoekers af, tekent elk logboekplaatje en controleert ook: of elk dier compleet geregistreerd is, of de drie verstopte zeepaardjes in elk eigen landschap te vinden zijn en geen decor over de dieren op de bodem valt (`checkDecor`), of dezelfde seed op computer, telefoon en liggende telefoon dezelfde oceaan geeft, terugkerende shiny dieren, en of er tekenfouten zijn ingeslikt. Een aparte gedragstest laat elk dier in elk water een dag en een nacht leven: het moet vindbaar blijven, dagdieren moeten slapen, de eters moeten ook echt eten en ademen, en prooien moeten van een orka wegzwemmen.

**Gedeelde oceanen:** de zelftest vergelijkt 35 vaste oceanen (seeds 1 tot 30 en vijf Waddenzee-seeds) met `zaden.json` (water, seizoen, zeldzaamheid, bodem, dieren en hun plek, shiny's, timers). Verandert er iets, bijvoorbeeld door een nieuw dier of een andere kans, dan meldt de build welke oceanen en welk onderdeel: wie een oude link opent, ziet dan iets anders. Is dat de bedoeling, leg de nieuwe stand dan vast met `python build.py --zaden-vastleggen` en commit `zaden.json` mee.

**Publiceren:** `python publish.py` bouwt en test de oceaan en zet `dist/` op de branch `gh-pages`; GitHub Pages toont die branch. De bouwresultaten staan zo nooit in `main`. De versie is een vingerafdruk van de pagina: alleen bij een echte wijziging krijgen geïnstalleerde apps de melding "nieuwe versie". De GitHub Action in `.github/workflows/pages.yml` doet precies hetzelfde (ook naar `gh-pages`) bij elke push naar `main`, zodat de site ook zonder `publish.py` bijblijft; op een andere branch of een pull request bouwt en test hij alleen.

**Schermtests:** `#schermtest-<seed>` met `-logboek`, `-detail`, `-ontdek`, `-menu`, `-welkom`, `-nacht`, `-apotheek`, `-gevaar` (de duiker te dicht bij de kogelvis), `-vijzel` (een aquarium met de gouden vijzel) of `-web-leeg`, `-web-een`, `-web-half`, `-web-vol`, `-web-kies` en `-web-gat` ('Wie eet wie' met een verzonnen logboek, dat nooit wordt opgeslagen) opent die oceaan in een vaste stand; `#stijlblad` toont alle logboekplaatjes per familie (gewoon, shiny en nog niet gevonden). `#bewegingsblad-<sleutel>` toont één dier in al zijn standen, bewegingen en gewoonten, met vaste tijd en vast toeval; `python beweging.py <sleutel, familie of alles>` zet die bladen in `checks/beweging/`. De beoordeling per dier staat in `docs/dieren-evaluatie.md`. Hetzelfde werkt voor de 35 momenten en zeldzame dingen: `python beweging.py storm`, een groep uit het logboek (`Legendes`), `momenten` of `zeldzaam`. Elk daarvan krijgt zeven bladen: `verloop`, `telefoon`, `tempo` (korte tussentijden), `detail` (van dichtbij, dag en nacht, shiny, omdraaien, logboekplaatje) en alle wateren op de computer (`wateren`), de telefoon (`staand`) en de telefoon op zijn kant (`liggend`). `--deel tempo` maakt één blad, `--rust` toont het met minder beweging, `--tijd` meet de tekentijd met en zonder het moment, en `--map naam` bewaart de bladen apart, om oud en nieuw te vergelijken. De beoordeling staat in `docs/momenten-evaluatie.md`.

**Meten:** open de oceaan met `?meten` achter het adres (`https://ronaldsteenkamp.github.io/oceaan/?meten`). Linksboven staan dan de fps, de tekentijd per frame, het deel trage frames en het kwaliteitsniveau. Tik erop om een kort rapport te kopiëren.

## Een nieuw dier toevoegen

1. **`src/00-animals.js`**: voeg een record toe aan het eind van `ANIMALS` (de volgorde van de records bepaalt elke oceaan, dus nooit ertussen), en zet zijn sleutel in de lijst van zijn familie in `FAMILIES`, op de plek waar hij in het logboek hoort (van warm naar koud, daarbinnen van klein naar groot, verwanten naast elkaar). Het record krijgt `nl`, `en`, `family`, `sci`, `life` (`{ water: kans }`) of `visits` (`{ water: kaartjes }` voor een bezoeker), `shiny` (1 op ...), `pal` (shiny-kleuren "#oud>#nieuw ..." voor elke kleur van de tekening) en/of `hue`, `fact` en `note` (`[nl, en]`). Begint de naam met een eigennaam ("Groenlandse haai"), zet dan `capital`; een zeevogel die 's winters wegtrekt krijgt `winterLeaves`. De bovenkant van het bestand legt elk veld uit.
2. **Tekenen**: schrijf een `function drawX(f)` (of `drawX(x, y, dir, L, ph)` voor een bezoeker) in een bestand bij zijn ronde, bijvoorbeeld `14-wave6.js`, en zet het dier in `FAUNA` (met `kind`, `size`, `draw`, `thumb`) of `FAUNA_VIS`. Een bodemdier (`kind: "floor"` of `"glide"`) krijgt vanzelf zand in zijn logboekplaatje, en een bezoeker in `FAUNA_VIS` vanzelf zijn tekening en grootte. Gebruik hex-kleuren met `sh("#...")`, zodat het water en de shiny ze kunnen omzetten.
3. **Relaties, in `src/00-relations.js`**: jaagt dit dier op een ander dier in het spel, eet het dat, schuilt het erbij, maakt het dat schoon of jagen ze samen? Zet dan een regel in `RELATIONS`: `["wie", "soort", "wie", "herkomst"]`, met als soort `hunt`, `eat`, `hide`, `clean` of `team`. De richting is altijd van jager naar prooi, van schuiler naar beschermer en van schoonmaker naar klant. Alleen relaties die in het echt bestaan; de herkomst is `note:sleutel` of `fact:sleutel` (de tekst staat in het register) of het adres van een betrouwbare bron. Kijk ook andersom: wie eet het nieuwe dier? Geef het dier daarna een lege plek in `WEB_SPOTS`, dicht bij zijn relaties. **Verschuif nooit een dier dat er al staat.** Klopt "de" met de naam in kleine letters niet (een meervoud, een "het"-woord), zet het woord dan in `WEB_WORDS`. Een dier zonder relaties heeft niets nodig: dat komt vanzelf in de rij 'Ook gezien, nog zonder lijn'.
4. **`python build.py`**: de zelftest zegt precies wat er nog mist ("dier x: mist ...", "relaties: ..."), ook als een lijn over een ander dier loopt.
5. **Stijl**: volg de stijlgids bovenaan `src/00-animals.js` (vlakken zonder omtrek, `eye()` voor de ogen, licht van boven, een shiny die echt van kleur verandert) en bekijk het dier op het stijlblad (`#stijlblad` achter het adres, of `checks/stijlblad.png` na een build) naast de andere dieren van zijn familie.

Zet een nieuw dier dat ergens leeft of langskomt ook achteraan in `AQ_BASE` (`01-basis.js`): zo houdt het een vaste plek in de aquariumcode en blijven oude aquariumlinks werken. Geef een nieuw dier in `FAUNA` ook `stream: true`, dan gooit het met een eigen dobbelsteen en blijven bestaande oceanen precies hetzelfde (de zelftest controleert beide). Kijk ook of het in een van de lijsten van `14-z-behaviour.js` hoort. `near()` voelt de duiker én een jager in de buurt; gebruik `nearX` in plaats van `diver.x` om ervan weg te zwemmen.

Een dier in het spooknet erbij? Zet het in `NET_KINDS` en `NET_LIFE` (`14-z-net.js`), alleen in water waar het volgens `ANIMALS` voorkomt en alleen als het ook in het echt in verloren netten of vergelijkbaar vistuig vastraakt. De keuze steunt op deze bronnen:

- schildpadden, doejong, haaien: [CSIRO](https://blog.csiro.au/?p=15647) en [Duncan e.a. 2017](https://tethys.pnnl.gov/sites/default/files/publications/Duncan-et-al-2017.pdf); papegaaivis, doktersvis en krabben: [Smithsonian](https://ocean.si.edu/node/109275)
- kelpwoud (kreeft, krabben, aalscholver, haaien): [UC Davis](https://www.ucdavis.edu/climate/news/tons-lost-fishing-gear-recovered-southern-california-coast); schapenkop en luipaardhaai: [NMFS, bijvangst in staande netten](https://webarchive.library.unt.edu/web/20170118234013/https://www.st.nmfs.noaa.gov/Assets/Observer-Program/bycatch-report/Table_7.1.pdf)
- kabeljauw, kreeft en krab in verloren vistuig: [Universiteit van Agder](https://uia.brage.unit.no/uia-xmlui/handle/11250/3127803); zeehonden, bruinvis en eider: [Hafogvatn](https://www.hafogvatn.is/static/files/bycatchoverview_en-1-.html)
- zeevogels en pinguïns: [Žydelis e.a. 2013](https://iotc.org/sites/default/files/documents/2014/01/IOTC-2013-WPEB09-27_-_Seabirds_and_gillnets.pdf) en [Crawford e.a. 2017](https://www.int-res.com/abstracts/esr/v34/p373-396/); albatros: [ACAP](https://www.acap.aq/latest-news/discarded-fishing-gear-continues-to-be-a-threat-for-wandering-albatrosses-in-the-south-atlantic)
- degenkrab: [NParks](https://www.nparks.gov.sg/nparksbuzz/issue-01-vol-1-2009/conservation/saving-marine-life-one-at-a-time); maanvis en dolfijn: [Oceana](https://usa.oceana.org/sites/default/files/593/dgn_fact_sheet_september_2017_0.pdf)
- alleen als bijvangst in gewone netten gevonden, niet in verloren netten: vioolrog, bot, zeewolf en ijsvis. Aan de zuidpool bleven zo drie dieren over; voor de weddellzeehond en de luipaardrob is geen bron gevonden, dus die doen niet mee.

## Een water een eigen landschap geven

Zet in `src/14-decor.js` of `src/14-decor2-waters.js` een regel in `FLORA` met de naam van het water; de bovenkant van `14-decor.js` legt elk onderdeel uit. Een water zonder regel houdt de oude bladplant.

- Alle dobbelstenen van het landschap komen uit de zijstroom `sub("decor", ...)`. Gedeelde oceanen houden dus hun dieren en vondsten.
- Teken wat stilstaat in `far`, `back` of `front`: dat gebeurt één keer, in een laag. Alleen `live` en `lights` kosten elke frame tijd.
- Het landschap staat achter de vondsten en blijft laag achter de grote (`spreadSpots`). `front` blijft onder de lijn waar de dieren lopen.
- Geef minstens drie `perches` op voor de verstopte zeepaardjes. Is er te weinig vrije ruimte, dan laat `more` er iets bij groeien.
- Lijkt decor op een vondst (koraal op de rifwand), zet het dan in `also`. In de lamp telt het dan als die vondst.
- `top` tekent vóór de dieren (kelp aan de schermranden); houd het vrij van vondsten. Een water zonder gewone zandbodem geeft zelf `sand`, `dip(x)` (hoeveel de bodem daar wegzakt) en `crabY(x)` (waar krabben lopen) op, zoals de Sargassozee.
- Twee functies met dezelfde naam in `src/`: de build stopt en noemt de naam.
- Een water met `noSun: true` (`01-basis.js`) krijgt geen zonnestralen en wordt 's nachts maar weinig donkerder.

## Credits

Gemaakt door Ronald.

Lettertypes: Caveat, DM Mono en Figtree (SIL Open Font License), meegeleverd in `src/fonts/`; de site haalt niets bij Google op.
