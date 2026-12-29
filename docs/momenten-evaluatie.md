# Evaluatie van alle 35 momenten en zeldzame dingen

Bekeken op 29 december 2026, elk onderdeel apart op zijn bewegingsblad (`python beweging.py <sleutel>`): het hele verloop, van dichtbij, dag en nacht, op computer en telefoon, in elk water, shiny en in het logboek. Maatstaf: de stijlgids bovenaan `src/00-animals.js` en de vernieuwde dieren.

Cijfers: 5 = uitstekend, 4 = goed, 3 = kan duidelijk beter, 2 = zwak, 1 = fout of onherkenbaar. De cijfers gelden voor fase 1, dus vóór het herstel van de tekenfouten.

- **53 fouten** bij 28 onderdelen, waarvan **0 hersteld**. Bij 7 onderdelen is niets gevonden.
- Beeld gemiddeld 3.1, animatie en verloop gemiddeld 3.1.

## Alle fouten

Een vinkje betekent: hersteld en in geen enkel beeld meer te zien.

### Weer

- [ ] **Storm**: het logboekplaatje van een storm die nog niet gevonden is, is precies hetzelfde als het gevonden plaatje, zonder potloodschets (altijd, `renderThumb` met `FULL_THUMBS`)
- [ ] **Waterhoos**: vrijwel onzichtbaar in het donker: hij wordt getekend vóór de nacht over het beeld gaat (nacht, hele verloop, `drawWave6Front`)

### Aarde en stroming

- [ ] **Zeebeving**: aan de rand van het scherm komt tot 3 pixels van de pagina-achtergrond tevoorschijn als het beeld trilt (0 tot 4 s, `updateWave2`)
- [ ] **Zeebeving**: logboekplaatje: het stof ligt in rechte trapjes voor de rotsen (`THUMBS.quake`)
- [ ] **Draaikolk**: vrijwel onzichtbaar in het donker: getekend vóór de nacht over het beeld gaat (nacht, hele verloop, `drawWave6Front`)

### Lichten in de nacht

- [ ] **Zeevonk**: rond een duiker die stilhangt vormen de vonken een strak vierkant (hele verloop, `drawGlowtide`)
- [ ] **Vallende sterren**: de lichtbundel in het water houdt halverwege het scherm op met een rechte, harde rand (elke ster, `drawWave6Sky`)
- [ ] **Maansverduistering**: de gloed om de rode maan is een platte schijf met een harde rand, in het spel (hele verloop, `drawWave6Sky`) en in het logboek (`THUMBS.eclipse`)
- [ ] **Noorderlicht**: harde verticale strepen: de stroken licht overlappen elkaar een pixel (hele verloop, `drawAurora`)
- [ ] **Noorderlicht**: dezelfde strepen in het logboekplaatje (`THUMBS.aurora`)

### Paaien en trekken

- [ ] **Koraalpaai**: de oudste eitjes verdwijnen in één beeld halverwege het water zodra er meer dan 400 zijn (na ongeveer 11 s, `drawCoralSpawn`)
- [ ] **Koraalpaai**: nauwelijks te zien, terwijl het alleen 's nachts gebeurt: getekend vóór de nacht over het beeld gaat (hele verloop, `drawCoralSpawn`)
- [ ] **Vissen paaien**: de eitjes ontstaan in leeg water als een soort in twee scholen zwemt: het midden van alle vissen ligt dan ertussen (begin, `updateSpawning`)
- [ ] **Vissen paaien**: alle 24 eitjes staan er in één beeld (begin, `updateSpawning`)
- [ ] **Sardinetrek**: een jan-van-gent verdwijnt in één beeld halverwege het water, aan het eind van zijn duik (`drawWave6Front`)
- [ ] **Sardinetrek**: bij een shiny sardinetrek houden de dolfijnen in het spel hun gewone kleur; in het logboek zijn ze roze (`drawWave6Front`)

### Dieren in actie

- [ ] **Visbal**: alle vissen van de bal staan er in één beeld, verspreid over het scherm en ook in het rif (0 s, `updateAndDrawBait`)
- [ ] **Visbal**: dolfijnen en zeilvis keren in één beeld om (bij elke nieuwe aanval, `updateAndDrawBait`)
- [ ] **Bellenringen**: de ring ontstaat naast de snuit: de golfbeweging van de dolfijn telt niet mee (`updateWave2`)
- [ ] **Bellenringen**: de ring staat er in één beeld op volle grootte (`updateWave2`)
- [ ] **Walvisgezang**: de geluidsringen blijven op een computer achter de kop verborgen: ze beginnen in de kop en doven uit voordat ze eronderuit komen (hele gezang, `updateMore`, `drawSongRings`)
- [ ] **Walvisgezang**: logboekplaatje: de staart is links afgesneden (`THUMBS.whalesong`)

### Mensen op zee

- [ ] **Onderzeeër**: de lichtbundel staat er in één beeld, terwijl de boot nog buiten beeld is (0 s, `drawLights`)
- [ ] **Onderzeeër**: 's nachts heeft de bundel een dubbele, harde rand (`drawLights`)
- [ ] **Spooknet**: logboekplaatje: de oranje drijvers hangen los boven het net (`THUMBS.ghostnet`)

### Speurtochten

- [ ] **Schat**: de metalen banden steken als twee hoorntjes boven het deksel van een dichte kist uit (`drawChest`, ook bij de gewone kisten)

### Legendes

- [ ] **Zeemeermin**: er steekt soms een puntje haar onder de heup uit (17,0 tot 17,6 s, `drawMermaid`)
- [ ] **Zeemeermin**: de rand van de staart loopt in trapjes (`drawMermaid`)
- [ ] **Zeemeermin**: het bovenlijf ligt als een ronde worst op de staart, met een harde rand (`drawMermaid`)
- [ ] **Zeemeermin**: het bikinitopje hangt als losse vlek onder het lijf (`drawMermaid`)
- [ ] **Zeeslang**: vlak achter de kop zit een scherpe knik in het lijf (vooral 10,8 tot 12,9 s, `drawSerpent`)
- [ ] **Zeeslang**: de stekels blijven recht omhoog staan en zakken op een helling half in het lijf (`drawSerpent`)
- [ ] **Zeeslang**: de rand van het lijf en de buikstreep loopt in trapjes (`drawSerpent`)
- [ ] **Kraken**: de rand van de tentakels loopt in trapjes (`drawTentacle`, ook bij de reuzeninktvis)
- [ ] **Kraken**: logboekplaatje: het oog zweeft los onder de tentakels, zonder kop (`THUMBS.kraken`)
- [ ] **Megalodon**: de rugvin hangt los van het lijf, met een kier over de hele lengte (`drawShark`)
- [ ] **Megalodon**: de buik heeft een knik ter hoogte van de borstvin (`drawShark`)
- [ ] **Megalodon**: logboekplaatje: de staart is links afgesneden (`THUMBS.megalodon`)
- [ ] **Megalodon**: vaag en korrelig op een scherm met veel pixels: het silhouet wordt op lage resolutie bewaard (`megaShape`)
- [ ] **Leviathan**: de snuit is recht afgesneden (hele verloop, goed te zien in de Sargassozee, `drawLeviathan`)
- [ ] **Leviathan**: de omtrek is hoekig, vooral achter de kop (`drawLeviathan`)
- [ ] **Leviathan**: stekels, vinnen en staart zijn donkerder waar ze het lijf overlappen (`drawLeviathan`)
- [ ] **Leviathan**: het oog heeft een platte schijf met harde rand als gloed, in het spel en in het logboek (`drawLeviathan`, `THUMBS.leviathan`)

### Spoken

- [ ] **Spookduiker**: lichte naden waar arm, fles en vinnen het lijf overlappen (`drawGhostDiverShape`)
- [ ] **Spookonderzeeër**: lichte naden waar toren, romp en staart elkaar overlappen (`drawGhostSubShape`)
- [ ] **Spookonderzeeër**: de lichtbundel houdt op met een harde rand (`drawGhostSubShape`)
- [ ] **Spookonderzeeër**: de roestplekken zijn in het spel onzichtbaar, in het logboek wel te zien (`drawGhostSubShape`)
- [ ] **Spookschip**: vaag en korrelig op een scherm met veel pixels en in het logboek: het schip wordt op lage resolutie bewaard (`makeGhost`)
- [ ] **Spookvuurtoren**: de shiny heeft in het spel de gewone kleuren; in het logboek is hij goud met een amberkleurige bundel (`drawWave6Sky`)

### Wonderen

- [ ] **Witte potvis**: logboekplaatje: de staart is links afgesneden (`THUMBS.mobydick`)
- [ ] **Witte potvis**: een lichtere vlek waar staart, kaak en vin het lijf overlappen (`drawMoby`)
- [ ] **Walvisval**: de bleke plek slib steekt over de rand van de afgrond en hangt daar in het water (`drawWhalefall`)
- [ ] **Walvisval**: logboekplaatje: de kaak is rechts afgesneden (`THUMBS.whalefall`)

## Waar verbetering het meeste oplevert

1. **Zeemeermin** (2 en 3): de bekendste legende van het spel, maar ruw getekend naast de vernieuwde dieren.
2. **Leviathan** (2 en 2): het grootste wezen van de oceaan is nu een stijve, hoekige vorm die twee minuten lang voorbijglijdt.
3. **Vissen paaien** (2 en 2): komt vaak voor, en je ziet niet wat er gebeurt.
4. **Koraalpaai** (2 en 3): in het echt een van de mooiste nachten van het rif, hier wat stipjes.
5. **Waterhoos en storm** (2 en 3): samen het zwaarste weer van het spel, zonder echte slurf en zonder bliksemschicht.

## Problemen die bij meerdere onderdelen terugkomen

- **Onzichtbaar in het donker.** De waterhoos, de draaikolk en de koraalpaai worden getekend voordat de nacht over het beeld gaat. Oplossing: het deel dat in het donker hoort op te lichten erna tekenen.
- **Naden in doorschijnende vormen.** Bij de spookduiker, de spookonderzeeër, de leviathan en de witte potvis zie je waar twee delen over elkaar liggen. Oplossing: de vorm eerst dekkend op een los laagje tekenen en dat in één keer doorschijnend neerzetten.
- **Trapjes langs gebogen lijven.** Staart van de zeemeermin, zeeslang en tentakels zijn losse lijnstukken van verschillende dikte. Oplossing: één vloeiende omtrek.
- **Platte schijf als gloed.** Maansverduistering, leviathan en opdracht. Oplossing: de gedeelde zachte gloed gebruiken.
- **Afgesneden logboekplaatjes.** Walvisgezang, megalodon, witte potvis en walvisval passen niet in hun lijst.
- **Omgeving reageert niet.** Bij vrijwel alle grote momenten zwemmen de vissen gewoon door. Eén gedeelde manier om vissen te laten wijken helpt bij minstens acht onderdelen (voorstel voor fase 3).

## Voorstel voor verbeterrondes

1. **Legendes**: `mermaid`, `leviathan`, `serpent`, `megalodon`.
2. **Weer en aarde**: `storm`, `waterspout`, `whirlpool`, `quake`, `eruption`, met een gedeelde manier om vissen te laten wijken.
3. **Paaien en trekken**: `spawning`, `coralspawn`, `sardinerun`, `hatchlings`, `eelmigration`, `crabmarch`.
4. **Dieren en mensen in actie**: `whalesong`, `bubblerings`, `baitball`, `ghostnet`, `sub`, `kraken`.
5. **Licht en nacht**: `glowtide`, `meteor`, `eclipse`, `jellybloom`, `lighthouse`, `ghostdiver`.
6. **Schatten en wonderen**: `treasure`, `task`, `goldpearl`, `whalefall`, `ghost`.

Zo laten: `aurora`, `ghostsub` en `mobydick`.

## Per onderdeel

### Weer

#### `storm` Storm

- Fouten:
  - het logboekplaatje van een storm die nog niet gevonden is, is precies hetzelfde als het gevonden plaatje, zonder potloodschets (altijd, `renderThumb` met `FULL_THUMBS`)
- Beeld **2**: De zonnestralen blijven tijdens de storm gewoon schijnen en de bliksem is een egale lichte waas over het hele scherm. Je ziet geen bliksemschicht en geen golven, alleen regen aan het oppervlak.
- Animatie en verloop **3**: Komt rustig op en neemt af, met hooguit één flits per seconde en geen flits bij minder beweging. Er is geen hoogtepunt, en vissen reageren niet.
- Voorstel: Zonnestralen laten wegvallen, hogere golven, een bliksemschicht die boven het oppervlak te zien is en door het water naflikkert, en scholen die naar beneden duiken.
- Omvang: middel

#### `waterspout` Waterhoos

- Fouten:
  - vrijwel onzichtbaar in het donker: hij wordt getekend vóór de nacht over het beeld gaat (nacht, hele verloop, `drawWave6Front`)
- Beeld **2**: Een recht, doorzichtig trapezium met stipjes. Hij lijkt meer op een lichtbundel dan op een draaiende slurf.
- Animatie en verloop **3**: De stipjes draaien en zakken, maar de slurf zelf staat bijna stil en buigt nauwelijks.
- Voorstel: Een slurf die slingert en onderaan smal uitloopt, met draaiende banden van belletjes, opspattend water aan de voet en vissen die opzij gaan.
- Omvang: middel

### Aarde en stroming

#### `quake` Zeebeving

- Fouten:
  - aan de rand van het scherm komt tot 3 pixels van de pagina-achtergrond tevoorschijn als het beeld trilt (0 tot 4 s, `updateWave2`)
  - logboekplaatje: het stof ligt in rechte trapjes voor de rotsen (`THUMBS.quake`)
- Beeld **3**: Trillend beeld met stofwolkjes. Op een stilstaand plaatje zie je bijna niets gebeuren.
- Animatie en verloop **3**: Begint in één klap en dooft in 4 seconden uit. Bij minder beweging blijft er alleen wat stof over.
- Voorstel: Stof langs de hele bodem laten opstijgen, steentjes laten rollen en de planten laten schudden. Dan is de beving ook zonder trillend beeld te zien.
- Omvang: middel

#### `eruption` Vulkaanuitbarsting

- Fouten: geen gevonden.
- Beeld **4**: Gloed, lava en stoom zijn meteen duidelijk. Op een telefoon kan de vulkaan achter een tempel staan.
- Animatie en verloop **3**: De uitbarsting duurt maar 3,3 seconden en de vissen erboven zwemmen gewoon door.
- Voorstel: Langer laten duren, met een aanloop (meer gloed, bellen) en een rustige nasleep, en vissen laten wijken.
- Omvang: klein

#### `whirlpool` Draaikolk

- Fouten:
  - vrijwel onzichtbaar in het donker: getekend vóór de nacht over het beeld gaat (nacht, hele verloop, `drawWave6Front`)
- Beeld **3**: Een platte witte spiraal. Duidelijk een draaikolk, maar zonder diepte.
- Animatie en verloop **3**: Draait mooi en groeit rustig aan. De omgeving doet niet mee.
- Voorstel: Een trechter met diepte, bellen en wier die naar binnen draaien, en vissen die eromheen worden meegetrokken.
- Omvang: middel

### Lichten in de nacht

#### `glowtide` Zeevonk

- Fouten:
  - rond een duiker die stilhangt vormen de vonken een strak vierkant (hele verloop, `drawGlowtide`)
- Beeld **3**: Mooie blauwe vonken, maar het zijn losse stippen zonder gloed.
- Animatie en verloop **3**: Volgt de dieren goed en komt en gaat rustig.
- Voorstel: Een zachte gloed om elke vonk en een lichtspoor achter vissen en duiker.
- Omvang: klein

#### `meteor` Vallende sterren

- Fouten:
  - de lichtbundel in het water houdt halverwege het scherm op met een rechte, harde rand (elke ster, `drawWave6Sky`)
- Beeld **3**: Een streep vlak onder het oppervlak. Op een telefoon kun je hem makkelijk missen.
- Animatie en verloop **3**: Elke ster duurt 1,4 seconde en ze komen mooi los van elkaar.
- Voorstel: Een langere staart, een paar grotere sterren en een zacht licht dat door het water meeschuift.
- Omvang: klein

#### `eclipse` Maansverduistering

- Fouten:
  - de gloed om de rode maan is een platte schijf met een harde rand, in het spel (hele verloop, `drawWave6Sky`) en in het logboek (`THUMBS.eclipse`)
- Beeld **3**: De rode maan is goed te herkennen en het water kleurt licht mee.
- Animatie en verloop **4**: Rustig en lang genoeg. De schaduw schuift niet over de maan: hij wordt in zijn geheel rood.
- Voorstel: De schaduw van de aarde laten binnenschuiven tot de maan rood is, en er daarna weer af.
- Omvang: klein

#### `aurora` Noorderlicht

- Fouten:
  - harde verticale strepen: de stroken licht overlappen elkaar een pixel (hele verloop, `drawAurora`)
  - dezelfde strepen in het logboekplaatje (`THUMBS.aurora`)
- Beeld **4**: Sfeervol en meteen duidelijk, met mooie kleuren. De strepen maken het nu hoekig.
- Animatie en verloop **4**: Golft langzaam en vloeit rustig in en uit.
- Voorstel: Zo laten na het herstel.
- Omvang: klein

### Paaien en trekken

#### `coralspawn` Koraalpaai

- Fouten:
  - de oudste eitjes verdwijnen in één beeld halverwege het water zodra er meer dan 400 zijn (na ongeveer 11 s, `drawCoralSpawn`)
  - nauwelijks te zien, terwijl het alleen 's nachts gebeurt: getekend vóór de nacht over het beeld gaat (hele verloop, `drawCoralSpawn`)
- Beeld **2**: In het echt een sneeuwstorm van roze eipakketjes. Hier zijn het wat donkere stipjes.
- Animatie en verloop **3**: De eitjes stijgen rustig en wiegen mee met de stroming, maar er is geen golf waarin alles tegelijk loslaat.
- Voorstel: Lichtende roze pakketjes die in golven uit het koraal komen, dicht bij de bodem en ijler naar boven, met vissen die ervan komen eten.
- Omvang: middel

#### `spawning` Vissen paaien

- Fouten:
  - de eitjes ontstaan in leeg water als een soort in twee scholen zwemt: het midden van alle vissen ligt dan ertussen (begin, `updateSpawning`)
  - alle 24 eitjes staan er in één beeld (begin, `updateSpawning`)
- Beeld **2**: Kleine, kleurloze stippen. Je ziet niet dat vissen aan het paaien zijn.
- Animatie en verloop **2**: De vissen doen niets bijzonders: er is geen begin en geen hoogtepunt.
- Voorstel: Een paar vissen om elkaar laten draaien en omhoog laten schieten. Daarna een wolk eitjes met een zachte glans, waar jonge visjes uit komen.
- Omvang: groot

#### `hatchlings` Schildpadjes

- Fouten: geen gevonden.
- Beeld **3**: Lief en goed getekend, maar heel klein: op een telefoon zijn het stipjes.
- Animatie en verloop **3**: Ze peddelen los van elkaar naar zee. Vanaf het strand komen ze niet in beeld.
- Voorstel: Iets groter maken, met een belletjesspoor en af en toe een pauze om adem te halen.
- Omvang: klein

#### `jellybloom` Kwallenbloei

- Fouten: geen gevonden.
- Beeld **4**: Een scherm vol kwallen: meteen duidelijk en mooi, ook 's nachts.
- Animatie en verloop **3**: Ze kloppen los van elkaar. Komen en gaan is geleidelijk, maar vlak.
- Voorstel: Een kleine kleurvariatie en een golf waarin ze dichter bij elkaar komen.
- Omvang: klein

#### `sardinerun` Sardinetrek

- Fouten:
  - een jan-van-gent verdwijnt in één beeld halverwege het water, aan het eind van zijn duik (`drawWave6Front`)
  - bij een shiny sardinetrek houden de dolfijnen in het spel hun gewone kleur; in het logboek zijn ze roze (`drawWave6Front`)
- Beeld **3**: Een indrukwekkende stroom, maar van dichtbij zijn de sardines pijltjes. De dolfijnen zijn wel vernieuwd.
- Animatie en verloop **3**: De stroom golft als geheel. De dolfijnen jagen niet en de school wijkt niet voor ze.
- Voorstel: De sardines tekenen met de vernieuwde visvorm, met glinstering, en de stroom laten openbreken waar een dolfijn of vogel doorheen gaat.
- Omvang: middel

#### `crabmarch` Krabbenoptocht

- Fouten: geen gevonden.
- Beeld **4**: Vrolijk en duidelijk. Tussen het koraal van een rif vallen de krabben weg.
- Animatie en verloop **3**: Een lange stoet met eigen looppas per krab, maar allemaal even strak rechtdoor.
- Voorstel: Af en toe een krab laten stoppen, zwaaien met zijn schaar of de ander inhalen.
- Omvang: klein

#### `eelmigration` Glasaaltjes

- Fouten: geen gevonden.
- Beeld **3**: Terecht doorzichtig, maar daardoor vrijwel onzichtbaar. Het oog is breder dan de kop.
- Animatie en verloop **3**: Kronkelen los van elkaar in een stroom. Goed tempo.
- Voorstel: Iets grotere aaltjes met een zilveren glans langs het lijf en een kleiner oog.
- Omvang: klein

### Dieren in actie

#### `baitball` Visbal

- Fouten:
  - alle vissen van de bal staan er in één beeld, verspreid over het scherm en ook in het rif (0 s, `updateAndDrawBait`)
  - dolfijnen en zeilvis keren in één beeld om (bij elke nieuwe aanval, `updateAndDrawBait`)
- Beeld **4**: De bal is goed te herkennen en de jagers maken het spannend.
- Animatie en verloop **3**: Mooi hoogtepunt als de jagers erdoorheen gaan. Begin en omkeren zijn hard.
- Voorstel: Na het herstel: de bal laten samentrekken en opbollen vlak voordat een jager er is.
- Omvang: middel

#### `bubblerings` Bellenringen

- Fouten:
  - de ring ontstaat naast de snuit: de golfbeweging van de dolfijn telt niet mee (`updateWave2`)
  - de ring staat er in één beeld op volle grootte (`updateWave2`)
- Beeld **3**: Een herkenbare ring, al is hij plat van kleur.
- Animatie en verloop **3**: Stijgt en wiebelt rustig. De dolfijn reageert niet op zijn eigen ring.
- Voorstel: Kleine belletjes langs de ring en een dolfijn die er nieuwsgierig achteraan kijkt of erdoorheen zwemt.
- Omvang: middel

#### `whalesong` Walvisgezang

- Fouten:
  - de geluidsringen blijven op een computer achter de kop verborgen: ze beginnen in de kop en doven uit voordat ze eronderuit komen (hele gezang, `updateMore`, `drawSongRings`)
  - logboekplaatje: de staart is links afgesneden (`THUMBS.whalesong`)
- Beeld **3**: De bultrug is prachtig. Het gezang zelf zie je alleen op een telefoon, als dunne ringen.
- Animatie en verloop **3**: De ringen lopen rustig uit. De walvis zelf doet niets anders dan anders.
- Voorstel: De walvis schuin laten hangen terwijl hij zingt, met brede, zachte golven en vissen die even stilhouden.
- Omvang: middel

### Mensen op zee

#### `sub` Onderzeeër

- Fouten:
  - de lichtbundel staat er in één beeld, terwijl de boot nog buiten beeld is (0 s, `drawLights`)
  - 's nachts heeft de bundel een dubbele, harde rand (`drawLights`)
- Beeld **4**: Duidelijk en vrolijk. De verlichte ramen worden 's nachts te donker.
- Animatie en verloop **3**: Vaart rustig rechtdoor met draaiende schroef en bellen, maar kijkt nergens naar.
- Voorstel: De ramen 's nachts laten stralen en de bundel laten zoeken naar dieren in de buurt.
- Omvang: klein

#### `ghostnet` Spooknet

- Fouten:
  - logboekplaatje: de oranje drijvers hangen los boven het net (`THUMBS.ghostnet`)
- Beeld **4**: Het net met het dier erin is goed te herkennen, bij alle dieren die vast kunnen zitten.
- Animatie en verloop **3**: Het losknippen is een fijn hoogtepunt en het dier zwemt echt weg. Het drijven ervoor duurt lang.
- Voorstel: Het dier af en toe harder laten spartelen en het net mee laten trekken.
- Omvang: klein

### Speurtochten

#### `treasure` Schat

- Fouten:
  - de metalen banden steken als twee hoorntjes boven het deksel van een dichte kist uit (`drawChest`, ook bij de gewone kisten)
- Beeld **3**: De kist is mooi, maar je vindt hem dicht: het goud zie je pas als je hem opent.
- Animatie en verloop **3**: Hij komt uit het zand omhoog met stof. Een feestelijke onthulling ontbreekt.
- Voorstel: Het deksel meteen laten openspringen, met een gouden gloed en munten die opdwarrelen.
- Omvang: middel

#### `task` Opdracht

- Fouten: geen gevonden.
- Beeld **3**: Vlakke gele schijven. Duidelijk als doel, maar niet bijzonder.
- Animatie en verloop **4**: Rustige puls en een prettige reactie als je er een vindt.
- Voorstel: Een zachte gloed en een kleine glinstering in plaats van een egale schijf.
- Omvang: klein

### Legendes

#### `mermaid` Zeemeermin

- Fouten:
  - er steekt soms een puntje haar onder de heup uit (17,0 tot 17,6 s, `drawMermaid`)
  - de rand van de staart loopt in trapjes (`drawMermaid`)
  - het bovenlijf ligt als een ronde worst op de staart, met een harde rand (`drawMermaid`)
  - het bikinitopje hangt als losse vlek onder het lijf (`drawMermaid`)
- Beeld **2**: Ruw getekend naast de vernieuwde dieren: een capsule als lijf en haar als helm. Voor een legende is dat te weinig.
- Animatie en verloop **3**: De staart golft en het haar zweeft, omdraaien is vloeiend. De arm beweegt nauwelijks.
- Voorstel: Opnieuw tekenen in de stijl van de vernieuwde dieren: hals, schouders, twee armen, een staart met schubben en een brede vin. Laat haar even naar de duiker kijken en zwaaien.
- Omvang: groot

#### `serpent` Zeeslang

- Fouten:
  - vlak achter de kop zit een scherpe knik in het lijf (vooral 10,8 tot 12,9 s, `drawSerpent`)
  - de stekels blijven recht omhoog staan en zakken op een helling half in het lijf (`drawSerpent`)
  - de rand van het lijf en de buikstreep loopt in trapjes (`drawSerpent`)
- Beeld **3**: Een duidelijke slang, ook op een telefoon. De kop is simpel. 's Nachts zie je hem bijna niet.
- Animatie en verloop **3**: Kronkelt goed, maar in één vast ritme en zonder te reageren.
- Voorstel: Een drakenkop met kaak en baarden, een doorlopende rugkam en een lijf dat af en toe een lus maakt.
- Omvang: groot

#### `kraken` Kraken

- Fouten:
  - de rand van de tentakels loopt in trapjes (`drawTentacle`, ook bij de reuzeninktvis)
  - logboekplaatje: het oog zweeft los onder de tentakels, zonder kop (`THUMBS.kraken`)
- Beeld **4**: Indrukwekkend: grote armen uit de diepte en een oog dat je aankijkt.
- Animatie en verloop **4**: Goede opbouw, hoogtepunt en einde, in een zwaar tempo. Vissen gaan er niet voor opzij.
- Voorstel: Vissen laten vluchten als de armen omhoogkomen en één arm iets laten grijpen.
- Omvang: klein

#### `megalodon` Megalodon

- Fouten:
  - de rugvin hangt los van het lijf, met een kier over de hele lengte (`drawShark`)
  - de buik heeft een knik ter hoogte van de borstvin (`drawShark`)
  - logboekplaatje: de staart is links afgesneden (`THUMBS.megalodon`)
  - vaag en korrelig op een scherm met veel pixels: het silhouet wordt op lage resolutie bewaard (`megaShape`)
- Beeld **2**: Een platte schaduw. In de diepzee zie je hem vrijwel niet, terwijl hij daar juist indruk moet maken.
- Animatie en verloop **3**: Zwaar en traag, dat past. De staart slaat niet: het is één stilstaand plaatje.
- Voorstel: Een silhouet met zachte rand en iets licht langs de rug, een slaande staart, en kleine vissen die wegschieten. In de diepzee een lichte waas erachter, zodat je de vorm ziet.
- Omvang: middel

#### `leviathan` Leviathan

- Fouten:
  - de snuit is recht afgesneden (hele verloop, goed te zien in de Sargassozee, `drawLeviathan`)
  - de omtrek is hoekig, vooral achter de kop (`drawLeviathan`)
  - stekels, vinnen en staart zijn donkerder waar ze het lijf overlappen (`drawLeviathan`)
  - het oog heeft een platte schijf met harde rand als gloed, in het spel en in het logboek (`drawLeviathan`, `THUMBS.leviathan`)
- Beeld **2**: Een kartonnen vorm. Het enorme formaat werkt, de tekening niet.
- Animatie en verloop **2**: Glijdt twee minuten lang bijna stijf voorbij. Er is geen hoogtepunt.
- Voorstel: Opnieuw tekenen met kaak, tanden en huidplooien, een lijf dat golft, en een oog dat opengaat als hij het midden bereikt. Sneller laten passeren.
- Omvang: groot

### Spoken

#### `ghostdiver` Spookduiker

- Fouten:
  - lichte naden waar arm, fles en vinnen het lijf overlappen (`drawGhostDiverShape`)
- Beeld **3**: Rustig en niet eng, maar zo vaag dat je hem overdag makkelijk mist.
- Animatie en verloop **3**: Zwemt loom en dooft op en neer.
- Voorstel: Een zachte lichtrand, een lampje en een sliert licht erachteraan.
- Omvang: klein

#### `ghostsub` Spookonderzeeër

- Fouten:
  - lichte naden waar toren, romp en staart elkaar overlappen (`drawGhostSubShape`)
  - de lichtbundel houdt op met een harde rand (`drawGhostSubShape`)
  - de roestplekken zijn in het spel onzichtbaar, in het logboek wel te zien (`drawGhostSubShape`)
- Beeld **4**: Meteen een spook, met flikkerende ramen. Mooi in elk water.
- Animatie en verloop **3**: Rustig op en neer. De bundel zwaait af en toe rond.
- Voorstel: Zo laten na het herstel, eventueel een spoor van groen licht.
- Omvang: klein

#### `ghost` Spookschip

- Fouten:
  - vaag en korrelig op een scherm met veel pixels en in het logboek: het schip wordt op lage resolutie bewaard (`makeGhost`)
- Beeld **4**: Een groot, doorzichtig schip boven je: precies goed, spookachtig en niet eng.
- Animatie en verloop **3**: Schommelt en vaart langzaam. De zeilen hangen stil.
- Voorstel: De gescheurde zeilen laten wapperen en een lantaarn aan boord laten gloeien.
- Omvang: klein

#### `lighthouse` Spookvuurtoren

- Fouten:
  - de shiny heeft in het spel de gewone kleuren; in het logboek is hij goud met een amberkleurige bundel (`drawWave6Sky`)
- Beeld **3**: De bundel is mooi, maar de weerspiegeling van de toren zie je overdag nauwelijks.
- Animatie en verloop **4**: De zwaaiende bundel is rustig en verrassend.
- Voorstel: De weerspiegeling iets groter en duidelijker maken.
- Omvang: klein

### Wonderen

#### `goldpearl` Gouden parel

- Fouten: geen gevonden.
- Beeld **3**: De parel is klein en gaat vaak schuil achter dieren. Hij geeft geen licht.
- Animatie en verloop **2**: Alleen de schelp beweegt. Een echt moment van ontdekken is er niet.
- Voorstel: De parel van binnenuit laten gloeien en laten fonkelen als de schelp opengaat, met een lichtstraal bij het vinden.
- Omvang: klein

#### `mobydick` Witte potvis

- Fouten:
  - logboekplaatje: de staart is links afgesneden (`THUMBS.mobydick`)
  - een lichtere vlek waar staart, kaak en vin het lijf overlappen (`drawMoby`)
- Beeld **4**: Groot, wit en meteen te herkennen. Een waardig wonder.
- Animatie en verloop **4**: Zwaar en rustig, met een kaak die af en toe opengaat.
- Voorstel: Zo laten na het herstel, eventueel littekens en een oude harpoen.
- Omvang: klein

#### `whalefall` Walvisval

- Fouten:
  - de bleke plek slib steekt over de rand van de afgrond en hangt daar in het water (`drawWhalefall`)
  - logboekplaatje: de kaak is rechts afgesneden (`THUMBS.whalefall`)
- Beeld **3**: Klopt met de werkelijkheid: slijmprikken en botetende wormen horen erbij. Het skelet valt weinig op.
- Animatie en verloop **3**: De slijmprikken kronkelen, de krabben lopen. Als wonder is het vlak.
- Voorstel: Een duidelijkere schedel, meer leven eromheen en een zacht licht van bacteriën op de botten.
- Omvang: middel
