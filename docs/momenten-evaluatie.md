# Evaluatie van alle 35 momenten en zeldzame dingen

Bekeken op 29 december 2026, elk onderdeel apart op zijn bewegingsblad (`python beweging.py <sleutel>`): het hele verloop, van dichtbij, dag en nacht, op computer en telefoon, in elk water, shiny en in het logboek. Maatstaf: de stijlgids bovenaan `src/00-animals.js` en de vernieuwde dieren.

Cijfers: 5 = uitstekend, 4 = goed, 3 = kan duidelijk beter, 2 = zwak, 1 = fout of onherkenbaar. De cijfers gelden voor fase 1, dus vóór het herstel van de tekenfouten.

- **53 fouten** bij 28 onderdelen, waarvan **53 hersteld**. Bij 7 onderdelen is niets gevonden.
- Beeld gemiddeld 3.1, animatie en verloop gemiddeld 3.1.

## Alle fouten

Een vinkje betekent: hersteld en in geen enkel beeld meer te zien.

### Weer

- [x] **Storm**: het logboekplaatje van een storm die nog niet gevonden is, is precies hetzelfde als het gevonden plaatje, zonder potloodschets (altijd, `renderThumb` met `FULL_THUMBS`)
- [x] **Waterhoos**: vrijwel onzichtbaar in het donker: hij wordt getekend vóór de nacht over het beeld gaat (nacht, hele verloop, `drawWave6Front`)

### Aarde en stroming

- [x] **Zeebeving**: aan de rand van het scherm komt tot 3 pixels van de pagina-achtergrond tevoorschijn als het beeld trilt (0 tot 4 s, `updateWave2`)
- [x] **Zeebeving**: logboekplaatje: het stof ligt in rechte trapjes voor de rotsen (`THUMBS.quake`)
- [x] **Draaikolk**: vrijwel onzichtbaar in het donker: getekend vóór de nacht over het beeld gaat (nacht, hele verloop, `drawWave6Front`)

### Lichten in de nacht

- [x] **Zeevonk**: rond een duiker die stilhangt vormen de vonken een strak vierkant (hele verloop, `drawGlowtide`)
- [x] **Vallende sterren**: de lichtbundel in het water houdt halverwege het scherm op met een rechte, harde rand (elke ster, `drawWave6Sky`)
- [x] **Maansverduistering**: de gloed om de rode maan is een platte schijf met een harde rand, in het spel (hele verloop, `drawWave6Sky`) en in het logboek (`THUMBS.eclipse`)
- [x] **Noorderlicht**: harde verticale strepen: de stroken licht overlappen elkaar een pixel (hele verloop, `drawAurora`)
- [x] **Noorderlicht**: dezelfde strepen in het logboekplaatje (`THUMBS.aurora`)

### Paaien en trekken

- [x] **Koraalpaai**: de oudste eitjes verdwijnen in één beeld halverwege het water zodra er meer dan 400 zijn (na ongeveer 11 s, `drawCoralSpawn`)
- [x] **Koraalpaai**: nauwelijks te zien, terwijl het alleen 's nachts gebeurt: getekend vóór de nacht over het beeld gaat (hele verloop, `drawCoralSpawn`)
- [x] **Vissen paaien**: de eitjes ontstaan in leeg water als een soort in twee scholen zwemt: het midden van alle vissen ligt dan ertussen (begin, `updateSpawning`)
- [x] **Vissen paaien**: alle 24 eitjes staan er in één beeld (begin, `updateSpawning`)
- [x] **Sardinetrek**: een jan-van-gent verdwijnt in één beeld halverwege het water, aan het eind van zijn duik (`drawWave6Front`)
- [x] **Sardinetrek**: bij een shiny sardinetrek houden de dolfijnen in het spel hun gewone kleur; in het logboek zijn ze roze (`drawWave6Front`)

### Dieren in actie

- [x] **Visbal**: alle vissen van de bal staan er in één beeld, verspreid over het scherm en ook in het rif (0 s, `updateAndDrawBait`)
- [x] **Visbal**: dolfijnen en zeilvis keren in één beeld om (bij elke nieuwe aanval, `updateAndDrawBait`)
- [x] **Bellenringen**: de ring ontstaat naast de snuit: de golfbeweging van de dolfijn telt niet mee (`updateWave2`)
- [x] **Bellenringen**: de ring staat er in één beeld op volle grootte (`updateWave2`)
- [x] **Walvisgezang**: de geluidsringen blijven op een computer achter de kop verborgen: ze beginnen in de kop en doven uit voordat ze eronderuit komen (hele gezang, `updateMore`, `drawSongRings`)
- [x] **Walvisgezang**: logboekplaatje: de staart is links afgesneden (`THUMBS.whalesong`)

### Mensen op zee

- [x] **Onderzeeër**: de lichtbundel staat er in één beeld, terwijl de boot nog buiten beeld is (0 s, `drawLights`)
- [x] **Onderzeeër**: 's nachts heeft de bundel een dubbele, harde rand (`drawLights`)
- [x] **Spooknet**: logboekplaatje: de oranje drijvers hangen los boven het net (`THUMBS.ghostnet`)

### Speurtochten

- [x] **Schat**: de metalen banden steken als twee hoorntjes boven het deksel van een dichte kist uit (`drawChest`, ook bij de gewone kisten)

### Legendes

- [x] **Zeemeermin**: er steekt soms een puntje haar onder de heup uit (17,0 tot 17,6 s, `drawMermaid`)
- [x] **Zeemeermin**: de rand van de staart loopt in trapjes (`drawMermaid`)
- [x] **Zeemeermin**: het bovenlijf ligt als een ronde worst op de staart, met een harde rand (`drawMermaid`)
- [x] **Zeemeermin**: het bikinitopje hangt als losse vlek onder het lijf (`drawMermaid`)
- [x] **Zeeslang**: vlak achter de kop zit een scherpe knik in het lijf (vooral 10,8 tot 12,9 s, `drawSerpent`)
- [x] **Zeeslang**: de stekels blijven recht omhoog staan en zakken op een helling half in het lijf (`drawSerpent`)
- [x] **Zeeslang**: de rand van het lijf en de buikstreep loopt in trapjes (`drawSerpent`)
- [x] **Kraken**: de rand van de tentakels loopt in trapjes (`drawTentacle`)
- [x] **Kraken**: logboekplaatje: het oog zweeft los onder de tentakels, zonder kop (`THUMBS.kraken`)
- [x] **Megalodon**: de rugvin hangt los van het lijf, met een kier over de hele lengte (`drawShark`)
- [x] **Megalodon**: de buik heeft een knik ter hoogte van de borstvin (`drawShark`)
- [x] **Megalodon**: logboekplaatje: de staart is links afgesneden (`THUMBS.megalodon`)
- [x] **Megalodon**: vaag en korrelig op een scherm met veel pixels: het silhouet wordt op lage resolutie bewaard (`megaShape`)
- [x] **Leviathan**: de snuit is recht afgesneden (hele verloop, goed te zien in de Sargassozee, `drawLeviathan`)
- [x] **Leviathan**: de omtrek is hoekig, vooral achter de kop (`drawLeviathan`)
- [x] **Leviathan**: stekels, vinnen en staart zijn donkerder waar ze het lijf overlappen (`drawLeviathan`)
- [x] **Leviathan**: het oog heeft een platte schijf met harde rand als gloed, in het spel en in het logboek (`drawLeviathan`, `THUMBS.leviathan`)

### Spoken

- [x] **Spookduiker**: lichte naden waar arm, fles en vinnen het lijf overlappen (`drawGhostDiverShape`)
- [x] **Spookonderzeeër**: lichte naden waar toren, romp en staart elkaar overlappen (`drawGhostSubShape`)
- [x] **Spookonderzeeër**: de lichtbundel houdt op met een harde rand (`drawGhostSubShape`)
- [x] **Spookonderzeeër**: de roestplekken zijn in het spel onzichtbaar, in het logboek wel te zien (`drawGhostSubShape`)
- [x] **Spookschip**: vaag en korrelig op een scherm met veel pixels en in het logboek: het schip wordt op lage resolutie bewaard (`makeGhost`)
- [x] **Spookvuurtoren**: de shiny heeft in het spel de gewone kleuren; in het logboek is hij goud met een amberkleurige bundel (`drawWave6Sky`)

### Wonderen

- [x] **Witte potvis**: logboekplaatje: de staart is links afgesneden (`THUMBS.mobydick`)
- [x] **Witte potvis**: een lichtere vlek waar staart, kaak en vin het lijf overlappen (`drawMoby`)
- [x] **Walvisval**: de bleke plek slib steekt over de rand van de afgrond en hangt daar in het water (`drawWhalefall`)
- [x] **Walvisval**: logboekplaatje: de kaak is rechts afgesneden (`THUMBS.whalefall`)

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

## Na het herstel (fase 2)

- Alle 35 onderdelen zijn na het herstel opnieuw bekeken: het hele verloop, van dichtbij, op computer en telefoon (staand en liggend), in elk water, shiny en in het logboek.
- De cijfers en opmerkingen per onderdeel zijn van vóór het herstel. Er is niets aan duur, kans, water, seizoen of tekst veranderd.
- **Walvisgezang**: de geluidsringen groeien nu mee met de walvis, zodat ze ook op een computer voor de kop uitkomen.
- **Onderzeeër**: hij had twee lichtbundels over elkaar. Alleen de bundel waarmee hij ook echt dieren vindt, is gebleven.
- **Gedeelde code**: de schatkist is dezelfde als de gewone kist, de spookduiker gebruikt het lijf van de duiker en de witte potvis dat van de gewone potvis. Die zijn mee bekeken; de bladen van potvis, reuzeninktvis en krab zijn tot op de pixel gelijk aan die van vóór het herstel.
- **Minder beweging**: ook met die instelling is het hele verloop van elk onderdeel bekeken.
- **Tekentijd op het hoogtepunt** (het moment min dezelfde oceaan zonder, op de computer): niets werd merkbaar zwaarder. Het noorderlicht ging van ongeveer 25 naar 12 ms; bij de witte potvis, de megalodon, de leviathan, de kraken, de zeeslang, de waterhoos en de draaikolk kwam er hooguit 1 ms bij. Gemeten op een pc zonder videokaart, dus alleen om te vergelijken.

## Verbeterronde 1: legendes (gebouwd)

- **Zeemeermin**: opnieuw getekend, met hals, schouders, twee armen, los haar, schubben en een brede vin. Zwemt de duiker dichtbij, dan kijkt ze naar hem en zwaait ze.
- **Leviathan**: opnieuw getekend, met een kaak die open en dicht gaat, tanden, huidplooien, vinnen die roeien en een rij lichtjes langs zijn zij. Zijn oog gaat open als het midden in beeld is. Hij zwemt twee keer zo snel: 64 in plaats van 127 seconden.
- **Zeeslang**: een drakenkop met hoorns, baarden en een kaak die beweegt, een doorlopende rugkam en buikplaten. In ongeveer zeven van de tien keer maakt hij onderweg een lus (niet bij minder beweging). In het donker geven zijn oog en een rij stippen licht.
- **Megalodon**: een silhouet met licht langs de rug, kieuwen en een staart die slaat. In de diepzee staat er een lichte waas achter. Kleine vissen schieten weg voor zijn kop.
- **Tekentijd** (het moment min dezelfde oceaan zonder, computer en telefoon): zeemeermin 0,9 en 0,8 ms, leviathan 1,3 en 0,8 ms, zeeslang 1,6 en 0,7 ms, megalodon 6,8 en 2,6 ms (was 5,8 en 2,2). De leviathan kreeg geen waas en geen kleurverloop: die kostten samen ruim 7 ms.
- De cijfers per onderdeel hieronder zijn nog die van vóór deze ronde. Kans, wateren, seizoenen en teksten zijn niet veranderd.

## Verbeterronde 2: weer en aarde (gebouwd)

- **Storm**: de zonnestralen verdwijnen, de golven worden hoger, met donkere lucht, regen en schuim, en de planten wiegen mee. De bliksem is een echte schicht die onder water uitwaaiert in lichtstralen; in de tweede helft komt één grote. De scholen zoeken dieper water. Bij minder beweging komt er geen bliksemlicht en zijn de golven lager.
- **Waterhoos**: een slurf die slingert en onderaan smal uitloopt, met draaiende banden van bellen en opspattend water aan de voet. Vissen gaan opzij.
- **Draaikolk**: een trechter met een donkere mond, waar bellen en wier in verdwijnen. Vissen worden aangetrokken en cirkelen eromheen.
- **Zeebeving**: een lage zandwolk over de hele bodem, steentjes die rollen en hupsen, en planten die schudden. De beving zwelt nu aan in plaats van in één klap te beginnen.
- **Vulkaan**: de uitbarsting duurt 11,5 in plaats van 3,3 seconden: eerst 2,5 seconden gloed en bellen, dan 4 seconden lava, dan een rustige nasleep. De lava blijft op de helling liggen en koelt af. Vissen wijken.
- **Gedeeld**: vissen wijken via dezelfde lijst als voor de haaien (`fearSources`), en planten schudden en wiegen via `rocked`, zodat het in elk water werkt.
- **Tekentijd** (het moment min dezelfde oceaan zonder, computer en telefoon): storm 1,8 en 0,0 ms, waterhoos 1,9 en 5,7 ms (was 3,1 en 3,8; gemeten met een bliksem erbij, zonder is het 0,7 en 0,5), draaikolk 1,7 en 2,6 (was 0,4 en 1,2), zeebeving 2,1 en 2,0 (was 0,4 en 0,6), vulkaan 2,1 en 2,7.
- De cijfers per onderdeel hieronder zijn nog die van vóór deze ronde. Kans, wateren, seizoenen en teksten zijn niet veranderd.

## Verbeterronde 3: paaien en trekken (gebouwd)

- **Vissen paaien**: een paar stelletjes uit een school draaien steeds sneller om elkaar heen, schieten samen omhoog en laten daar hun eitjes los. De doorzichtige eitjes met een lichte dooier zweven weg in een zachte gloed. Aan het eind zie je een visje in het ei wiebelen, en dan komen de jonge visjes eruit. De dans duurt ongeveer 3,5 seconden en komt vóór de eitjes. Zwemt de duiker dichtbij, dan haasten ze zich.
- **Koraalpaai**: roze pakketjes die in golven uit al het koraal tegelijk komen, dicht bij de bodem en steeds ijler naar boven. Ze waaieren uit in plaats van in zuilen te stijgen. Vissen komen ervan eten.
- **Sardinetrek**: de sardines hebben de vorm van een haring, met een donkere rug, een staart die slaat en af en toe een glinstering. De stroom gaat open waar een dolfijn of jan-van-gent doorheen komt en sluit zich erachter. De dolfijnen zwemmen in rustige bogen door de stroom.
- **Schildpadjes**: ongeveer een derde groter, met langere vinnen en een spoor van belletjes. Af en toe zwemt er een naar boven om adem te halen.
- **Glasaaltjes**: anderhalf keer zo groot, met een spits lijf, een zilveren glans langs de rug en een klein oog. De hele stroom slingert.
- **Krabbenoptocht**: af en toe stopt een krab om met zijn schaar te zwaaien, of haast hij zich langs de anderen. Ze lopen niet meer allemaal op één lijn.
- **Tekentijd** (het moment min dezelfde oceaan zonder, computer en telefoon): vissen paaien 0,9 en 0,3 ms, koraalpaai toen niet goed gemeten (zie 'Samengevoegd met main'), sardinetrek 2,5 en 2,3 (was 1,1 en 1,2), schildpadjes 0,7 en 0,8, glasaaltjes 0,9 en 1,1, krabben 1,4 en 1,6 (was 1,5 en 1,4).
- De cijfers per onderdeel hieronder zijn nog die van vóór deze ronde. De kwallenbloei uit dezelfde groep is niet veranderd. Kans, wateren, seizoenen en teksten zijn niet veranderd.

## Verbeterronde 4: dieren en mensen in actie (gebouwd, zonder het spooknet)

- **Walvisgezang**: de zingende bultrug hangt bijna stil met zijn kop omlaag, en uit zijn snuit rollen brede, zachte golven. Vissen in de buurt houden stil. Hij begint te zingen zodra zijn snuit goed in beeld is, zodat je het ook op een telefoon ziet. De kans is niet veranderd; hij blijft ongeveer 5 seconden langer in beeld.
- **Bellenringen**: de ring heeft een dikke voorkant, een dunne achterkant en kleine belletjes erlangs. Hij komt rechtop uit de snuit en kantelt langzaam plat. De dolfijnen sturen ernaartoe en zwemmen erdoorheen; de ring trilt dan na.
- **Bait-ball**: de bal trekt strak samen als een jager eraan komt en springt open als hij erdoorheen is. Hoe strakker de bal, hoe sneller hij draait en hoe meer hij glinstert.
- **Onderzeeër**: in het donker stralen de ramen warm. De lichtbundel zoekt een dier in de buurt, volgt het een paar seconden en zoekt dan een ander.
- **Kraken**: vissen vluchten eerder, ook voor het midden van een arm. Eén arm plukt een vis uit het water en neemt hem mee naar beneden, als er een vis dichtbij genoeg is. Het oog kijkt naar de prooi of naar de duiker.
- **Spooknet**: bewust niet aangeraakt, omdat de twee netten eerst in een andere sessie worden samengevoegd.
- **Tekentijd** (het moment min dezelfde oceaan zonder, computer en telefoon; tussen haakjes van vóór deze ronde): walvisgezang 1,2 en 0,8 ms (1,1 en 0,1), bellenringen 1,5 en 0,7 (0,8 en 0,5), bait-ball 2,2 en 1,7 (2,2 en 1,5), onderzeeër 0,7 en 0,4 (0,3 en 0,2), kraken 1,0 en 1,1 (0,9 en 1,2).
- De cijfers per onderdeel hieronder zijn nog die van vóór deze ronde. Kans, wateren, seizoenen en teksten zijn niet veranderd.

## Verbeterronde 5: licht en nacht (gebouwd)

- **Zeevonk**: de grotere vonken hebben een zachte gloed. Achter vissen blijft een lichtstreep hangen, en achter de zwemmende duiker een lang lichtspoor dat langzaam dooft.
- **Vallende sterren**: een heldere kop met een lange staart, iets dieper in het water weerspiegeld, zodat je hem ook op een telefoon ziet. Af en toe is er een grote. Eronder schuift een zachte lichtbaan door het water mee.
- **Maansverduistering**: de ronde schaduw van de aarde schuift over de maan. Eerst is hij donker, en pas als de maan helemaal bedekt is, kleurt hij koperrood. Aan het eind schuift de schaduw er weer af.
- **Kwallenbloei**: drie tinten door elkaar. Halverwege het scherm trekken de kwallen naar elkaar toe en loopt er een golf van slagen door de zwerm; daarna gaan ze weer uit elkaar.
- **Spookvuurtoren**: de weerspiegeling is groter en duidelijker, met een brede voet, een omloop en een brandende lamp. Ook in het logboek.
- **Spookduiker**: een zachte lichtrand, een lampje en twee slierten licht achter hem aan. Overdag en 's nachts beter te zien.
- **Tekentijd** (het moment min dezelfde oceaan zonder, computer en telefoon; tussen haakjes van vóór deze ronde): zeevonk 1,7 en 1,9 ms (1,1 en 1,3), vallende sterren 0,9 en 0,8 (0,7 en 0,7), maansverduistering 0,7 en 1,3 (1,1 en 1,0), kwallenbloei 0,9 en 1,5 (0,9 en 1,1), vuurtoren 0,1 en 0,2 (0,6 en 0,2), spookduiker 0,0 en 0,1 (0,1 en 0,0). De eerste versie van de zeevonk kostte 2,4 en 2,6 ms en is daarom zuiniger gemaakt.
- De cijfers per onderdeel hieronder zijn nog die van vóór deze ronde. Kans, wateren, seizoenen en teksten zijn niet veranderd.

## Verbeterronde 6: schatten en wonderen (gebouwd)

- **Schat**: de opgegraven kist duwt zich schuddend uit het zand omhoog, en dan vliegt het deksel vanzelf open. Er komen gouden stralen, munten en opdwarrelende glinsters uit. Net als eerst zit er in de helft van de gevallen een octopus in; dan is er geen gouden licht.
- **Opdracht** (de zeepaardjes): in plaats van een egale ring een zachte gouden gloed met vonkjes. Een gevonden zeepaardje blijft zacht gloeien, ook in het donker. De munten hebben overal in het spel een rand, een glans en een glinstering.
- **Gouden parel**: gloeit van binnenuit en schijnt door de dieren ervoor heen. Rond de open schelp fonkelt het, en bij het vinden stijgt er een zuil van licht op.
- **Walvisval**: een duidelijke schedel met oogkas en gebogen kaken, een dubbele rij ribben, rode pluimpjes van de botwormen, slangsterren en drie rattenstaartvissen. Bacteriën op de botten geven een zacht licht dat langzaam ademt.
- **Spookschip**: het gescheurde zeil en de vlag wapperen, en achterop brandt een lantaarn.
- **Tekentijd**: schat 1,3 en 0,6 ms (computer en telefoon, het moment min dezelfde oceaan zonder; was 0,0 en 0,1), en alleen de paar seconden dat de kist opengaat. Opdracht 0,5 en 0,4 ms (was 0,0). Parel, walvisval en spookschip zijn er altijd, dus daar is het hele beeld vergeleken met dat van vóór deze ronde: parel 0,0 en 0,1 ms erbij, walvisval 0,5 en 0,5, spookschip 0,3 en 0,2.
- De cijfers per onderdeel hieronder zijn nog die van vóór deze ronde. Kans, wateren, seizoenen en teksten zijn niet veranderd.

## Samengevoegd met main

- De zes rondes zijn samengevoegd met de versie die online staat: het nieuwe spooknet, de snellere mangrove en diepzee, en de regels voor shiny's. Alle 35 momenten zijn daarna opnieuw bekeken, dag, nacht en shiny.
- **Koraalpaai zuiniger**: de meting 'zonder' in ronde 3 telde de eitjes gewoon mee, want die zijn er de hele volle-maannacht. In werkelijkheid kostte de ronde daar 3,4 ms per beeld extra. De eitjes worden nu los getekend, het zijn er iets minder en de helft heeft een gloedrandje. Nu is het nog 0,7 ms op de computer en op de telefoon.
- **Tekentijd** van het hele beeld tijdens de zwaarste momenten, samengevoegd tegenover main: meestal 0 tot 2 ms meer, op de telefoon hooguit 2,2 ms (sardinetrek). Onweer is 2,4 en 3,5 ms lichter geworden.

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
  - het logboekplaatje van een storm die nog niet gevonden is, is precies hetzelfde als het gevonden plaatje, zonder potloodschets (altijd, `renderThumb` met `FULL_THUMBS`) – hersteld
- Beeld **2**: De zonnestralen blijven tijdens de storm gewoon schijnen en de bliksem is een egale lichte waas over het hele scherm. Je ziet geen bliksemschicht en geen golven, alleen regen aan het oppervlak.
- Animatie en verloop **3**: Komt rustig op en neemt af, met hooguit één flits per seconde en geen flits bij minder beweging. Er is geen hoogtepunt, en vissen reageren niet.
- Voorstel: Zonnestralen laten wegvallen, hogere golven, een bliksemschicht die boven het oppervlak te zien is en door het water naflikkert, en scholen die naar beneden duiken.
- Omvang: middel

#### `waterspout` Waterhoos

- Fouten:
  - vrijwel onzichtbaar in het donker: hij wordt getekend vóór de nacht over het beeld gaat (nacht, hele verloop, `drawWave6Front`) – hersteld
- Beeld **2**: Een recht, doorzichtig trapezium met stipjes. Hij lijkt meer op een lichtbundel dan op een draaiende slurf.
- Animatie en verloop **3**: De stipjes draaien en zakken, maar de slurf zelf staat bijna stil en buigt nauwelijks.
- Voorstel: Een slurf die slingert en onderaan smal uitloopt, met draaiende banden van belletjes, opspattend water aan de voet en vissen die opzij gaan.
- Omvang: middel

### Aarde en stroming

#### `quake` Zeebeving

- Fouten:
  - aan de rand van het scherm komt tot 3 pixels van de pagina-achtergrond tevoorschijn als het beeld trilt (0 tot 4 s, `updateWave2`) – hersteld
  - logboekplaatje: het stof ligt in rechte trapjes voor de rotsen (`THUMBS.quake`) – hersteld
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
  - vrijwel onzichtbaar in het donker: getekend vóór de nacht over het beeld gaat (nacht, hele verloop, `drawWave6Front`) – hersteld
- Beeld **3**: Een platte witte spiraal. Duidelijk een draaikolk, maar zonder diepte.
- Animatie en verloop **3**: Draait mooi en groeit rustig aan. De omgeving doet niet mee.
- Voorstel: Een trechter met diepte, bellen en wier die naar binnen draaien, en vissen die eromheen worden meegetrokken.
- Omvang: middel

### Lichten in de nacht

#### `glowtide` Zeevonk

- Fouten:
  - rond een duiker die stilhangt vormen de vonken een strak vierkant (hele verloop, `drawGlowtide`) – hersteld
- Beeld **3**: Mooie blauwe vonken, maar het zijn losse stippen zonder gloed.
- Animatie en verloop **3**: Volgt de dieren goed en komt en gaat rustig.
- Voorstel: Een zachte gloed om elke vonk en een lichtspoor achter vissen en duiker.
- Omvang: klein

#### `meteor` Vallende sterren

- Fouten:
  - de lichtbundel in het water houdt halverwege het scherm op met een rechte, harde rand (elke ster, `drawWave6Sky`) – hersteld
- Beeld **3**: Een streep vlak onder het oppervlak. Op een telefoon kun je hem makkelijk missen.
- Animatie en verloop **3**: Elke ster duurt 1,4 seconde en ze komen mooi los van elkaar.
- Voorstel: Een langere staart, een paar grotere sterren en een zacht licht dat door het water meeschuift.
- Omvang: klein

#### `eclipse` Maansverduistering

- Fouten:
  - de gloed om de rode maan is een platte schijf met een harde rand, in het spel (hele verloop, `drawWave6Sky`) en in het logboek (`THUMBS.eclipse`) – hersteld
- Beeld **3**: De rode maan is goed te herkennen en het water kleurt licht mee.
- Animatie en verloop **4**: Rustig en lang genoeg. De schaduw schuift niet over de maan: hij wordt in zijn geheel rood.
- Voorstel: De schaduw van de aarde laten binnenschuiven tot de maan rood is, en er daarna weer af.
- Omvang: klein

#### `aurora` Noorderlicht

- Fouten:
  - harde verticale strepen: de stroken licht overlappen elkaar een pixel (hele verloop, `drawAurora`) – hersteld
  - dezelfde strepen in het logboekplaatje (`THUMBS.aurora`) – hersteld
- Beeld **4**: Sfeervol en meteen duidelijk, met mooie kleuren. De strepen maken het nu hoekig.
- Animatie en verloop **4**: Golft langzaam en vloeit rustig in en uit.
- Voorstel: Zo laten na het herstel.
- Omvang: klein

### Paaien en trekken

#### `coralspawn` Koraalpaai

- Fouten:
  - de oudste eitjes verdwijnen in één beeld halverwege het water zodra er meer dan 400 zijn (na ongeveer 11 s, `drawCoralSpawn`) – hersteld
  - nauwelijks te zien, terwijl het alleen 's nachts gebeurt: getekend vóór de nacht over het beeld gaat (hele verloop, `drawCoralSpawn`) – hersteld
- Beeld **2**: In het echt een sneeuwstorm van roze eipakketjes. Hier zijn het wat donkere stipjes.
- Animatie en verloop **3**: De eitjes stijgen rustig en wiegen mee met de stroming, maar er is geen golf waarin alles tegelijk loslaat.
- Voorstel: Lichtende roze pakketjes die in golven uit het koraal komen, dicht bij de bodem en ijler naar boven, met vissen die ervan komen eten.
- Omvang: middel

#### `spawning` Vissen paaien

- Fouten:
  - de eitjes ontstaan in leeg water als een soort in twee scholen zwemt: het midden van alle vissen ligt dan ertussen (begin, `updateSpawning`) – hersteld
  - alle 24 eitjes staan er in één beeld (begin, `updateSpawning`) – hersteld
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
  - een jan-van-gent verdwijnt in één beeld halverwege het water, aan het eind van zijn duik (`drawWave6Front`) – hersteld
  - bij een shiny sardinetrek houden de dolfijnen in het spel hun gewone kleur; in het logboek zijn ze roze (`drawWave6Front`) – hersteld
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
  - alle vissen van de bal staan er in één beeld, verspreid over het scherm en ook in het rif (0 s, `updateAndDrawBait`) – hersteld
  - dolfijnen en zeilvis keren in één beeld om (bij elke nieuwe aanval, `updateAndDrawBait`) – hersteld
- Beeld **4**: De bal is goed te herkennen en de jagers maken het spannend.
- Animatie en verloop **3**: Mooi hoogtepunt als de jagers erdoorheen gaan. Begin en omkeren zijn hard.
- Voorstel: Na het herstel: de bal laten samentrekken en opbollen vlak voordat een jager er is.
- Omvang: middel

#### `bubblerings` Bellenringen

- Fouten:
  - de ring ontstaat naast de snuit: de golfbeweging van de dolfijn telt niet mee (`updateWave2`) – hersteld
  - de ring staat er in één beeld op volle grootte (`updateWave2`) – hersteld
- Beeld **3**: Een herkenbare ring, al is hij plat van kleur.
- Animatie en verloop **3**: Stijgt en wiebelt rustig. De dolfijn reageert niet op zijn eigen ring.
- Voorstel: Kleine belletjes langs de ring en een dolfijn die er nieuwsgierig achteraan kijkt of erdoorheen zwemt.
- Omvang: middel

#### `whalesong` Walvisgezang

- Fouten:
  - de geluidsringen blijven op een computer achter de kop verborgen: ze beginnen in de kop en doven uit voordat ze eronderuit komen (hele gezang, `updateMore`, `drawSongRings`) – hersteld
  - logboekplaatje: de staart is links afgesneden (`THUMBS.whalesong`) – hersteld
- Beeld **3**: De bultrug is prachtig. Het gezang zelf zie je alleen op een telefoon, als dunne ringen.
- Animatie en verloop **3**: De ringen lopen rustig uit. De walvis zelf doet niets anders dan anders.
- Voorstel: De walvis schuin laten hangen terwijl hij zingt, met brede, zachte golven en vissen die even stilhouden.
- Omvang: middel

### Mensen op zee

#### `sub` Onderzeeër

- Fouten:
  - de lichtbundel staat er in één beeld, terwijl de boot nog buiten beeld is (0 s, `drawLights`) – hersteld
  - 's nachts heeft de bundel een dubbele, harde rand (`drawLights`) – hersteld
- Beeld **4**: Duidelijk en vrolijk. De verlichte ramen worden 's nachts te donker.
- Animatie en verloop **3**: Vaart rustig rechtdoor met draaiende schroef en bellen, maar kijkt nergens naar.
- Voorstel: De ramen 's nachts laten stralen en de bundel laten zoeken naar dieren in de buurt.
- Omvang: klein

#### `ghostnet` Spooknet

- Fouten:
  - logboekplaatje: de oranje drijvers hangen los boven het net (`THUMBS.ghostnet`) – hersteld
- Beeld **4**: Het net met het dier erin is goed te herkennen, bij alle dieren die vast kunnen zitten.
- Animatie en verloop **3**: Het losknippen is een fijn hoogtepunt en het dier zwemt echt weg. Het drijven ervoor duurt lang.
- Voorstel: Het dier af en toe harder laten spartelen en het net mee laten trekken.
- Omvang: klein

### Speurtochten

#### `treasure` Schat

- Fouten:
  - de metalen banden steken als twee hoorntjes boven het deksel van een dichte kist uit (`drawChest`, ook bij de gewone kisten) – hersteld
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
  - er steekt soms een puntje haar onder de heup uit (17,0 tot 17,6 s, `drawMermaid`) – hersteld
  - de rand van de staart loopt in trapjes (`drawMermaid`) – hersteld
  - het bovenlijf ligt als een ronde worst op de staart, met een harde rand (`drawMermaid`) – hersteld
  - het bikinitopje hangt als losse vlek onder het lijf (`drawMermaid`) – hersteld
- Beeld **2**: Ruw getekend naast de vernieuwde dieren: een capsule als lijf en haar als helm. Voor een legende is dat te weinig.
- Animatie en verloop **3**: De staart golft en het haar zweeft, omdraaien is vloeiend. De arm beweegt nauwelijks.
- Voorstel: Opnieuw tekenen in de stijl van de vernieuwde dieren: hals, schouders, twee armen, een staart met schubben en een brede vin. Laat haar even naar de duiker kijken en zwaaien.
- Omvang: groot

#### `serpent` Zeeslang

- Fouten:
  - vlak achter de kop zit een scherpe knik in het lijf (vooral 10,8 tot 12,9 s, `drawSerpent`) – hersteld
  - de stekels blijven recht omhoog staan en zakken op een helling half in het lijf (`drawSerpent`) – hersteld
  - de rand van het lijf en de buikstreep loopt in trapjes (`drawSerpent`) – hersteld
- Beeld **3**: Een duidelijke slang, ook op een telefoon. De kop is simpel. 's Nachts zie je hem bijna niet.
- Animatie en verloop **3**: Kronkelt goed, maar in één vast ritme en zonder te reageren.
- Voorstel: Een drakenkop met kaak en baarden, een doorlopende rugkam en een lijf dat af en toe een lus maakt.
- Omvang: groot

#### `kraken` Kraken

- Fouten:
  - de rand van de tentakels loopt in trapjes (`drawTentacle`) – hersteld
  - logboekplaatje: het oog zweeft los onder de tentakels, zonder kop (`THUMBS.kraken`) – hersteld
- Beeld **4**: Indrukwekkend: grote armen uit de diepte en een oog dat je aankijkt.
- Animatie en verloop **4**: Goede opbouw, hoogtepunt en einde, in een zwaar tempo. Vissen gaan er niet voor opzij.
- Voorstel: Vissen laten vluchten als de armen omhoogkomen en één arm iets laten grijpen.
- Omvang: klein

#### `megalodon` Megalodon

- Fouten:
  - de rugvin hangt los van het lijf, met een kier over de hele lengte (`drawShark`) – hersteld
  - de buik heeft een knik ter hoogte van de borstvin (`drawShark`) – hersteld
  - logboekplaatje: de staart is links afgesneden (`THUMBS.megalodon`) – hersteld
  - vaag en korrelig op een scherm met veel pixels: het silhouet wordt op lage resolutie bewaard (`megaShape`) – hersteld
- Beeld **2**: Een platte schaduw. In de diepzee zie je hem vrijwel niet, terwijl hij daar juist indruk moet maken.
- Animatie en verloop **3**: Zwaar en traag, dat past. De staart slaat niet: het is één stilstaand plaatje.
- Voorstel: Een silhouet met zachte rand en iets licht langs de rug, een slaande staart, en kleine vissen die wegschieten. In de diepzee een lichte waas erachter, zodat je de vorm ziet.
- Omvang: middel

#### `leviathan` Leviathan

- Fouten:
  - de snuit is recht afgesneden (hele verloop, goed te zien in de Sargassozee, `drawLeviathan`) – hersteld
  - de omtrek is hoekig, vooral achter de kop (`drawLeviathan`) – hersteld
  - stekels, vinnen en staart zijn donkerder waar ze het lijf overlappen (`drawLeviathan`) – hersteld
  - het oog heeft een platte schijf met harde rand als gloed, in het spel en in het logboek (`drawLeviathan`, `THUMBS.leviathan`) – hersteld
- Beeld **2**: Een kartonnen vorm. Het enorme formaat werkt, de tekening niet.
- Animatie en verloop **2**: Glijdt twee minuten lang bijna stijf voorbij. Er is geen hoogtepunt.
- Voorstel: Opnieuw tekenen met kaak, tanden en huidplooien, een lijf dat golft, en een oog dat opengaat als hij het midden bereikt. Sneller laten passeren.
- Omvang: groot

### Spoken

#### `ghostdiver` Spookduiker

- Fouten:
  - lichte naden waar arm, fles en vinnen het lijf overlappen (`drawGhostDiverShape`) – hersteld
- Beeld **3**: Rustig en niet eng, maar zo vaag dat je hem overdag makkelijk mist.
- Animatie en verloop **3**: Zwemt loom en dooft op en neer.
- Voorstel: Een zachte lichtrand, een lampje en een sliert licht erachteraan.
- Omvang: klein

#### `ghostsub` Spookonderzeeër

- Fouten:
  - lichte naden waar toren, romp en staart elkaar overlappen (`drawGhostSubShape`) – hersteld
  - de lichtbundel houdt op met een harde rand (`drawGhostSubShape`) – hersteld
  - de roestplekken zijn in het spel onzichtbaar, in het logboek wel te zien (`drawGhostSubShape`) – hersteld
- Beeld **4**: Meteen een spook, met flikkerende ramen. Mooi in elk water.
- Animatie en verloop **3**: Rustig op en neer. De bundel zwaait af en toe rond.
- Voorstel: Zo laten na het herstel, eventueel een spoor van groen licht.
- Omvang: klein

#### `ghost` Spookschip

- Fouten:
  - vaag en korrelig op een scherm met veel pixels en in het logboek: het schip wordt op lage resolutie bewaard (`makeGhost`) – hersteld
- Beeld **4**: Een groot, doorzichtig schip boven je: precies goed, spookachtig en niet eng.
- Animatie en verloop **3**: Schommelt en vaart langzaam. De zeilen hangen stil.
- Voorstel: De gescheurde zeilen laten wapperen en een lantaarn aan boord laten gloeien.
- Omvang: klein

#### `lighthouse` Spookvuurtoren

- Fouten:
  - de shiny heeft in het spel de gewone kleuren; in het logboek is hij goud met een amberkleurige bundel (`drawWave6Sky`) – hersteld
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
  - logboekplaatje: de staart is links afgesneden (`THUMBS.mobydick`) – hersteld
  - een lichtere vlek waar staart, kaak en vin het lijf overlappen (`drawMoby`) – hersteld
- Beeld **4**: Groot, wit en meteen te herkennen. Een waardig wonder.
- Animatie en verloop **4**: Zwaar en rustig, met een kaak die af en toe opengaat.
- Voorstel: Zo laten na het herstel, eventueel littekens en een oude harpoen.
- Omvang: klein

#### `whalefall` Walvisval

- Fouten:
  - de bleke plek slib steekt over de rand van de afgrond en hangt daar in het water (`drawWhalefall`) – hersteld
  - logboekplaatje: de kaak is rechts afgesneden (`THUMBS.whalefall`) – hersteld
- Beeld **3**: Klopt met de werkelijkheid: slijmprikken en botetende wormen horen erbij. Het skelet valt weinig op.
- Animatie en verloop **3**: De slijmprikken kronkelen, de krabben lopen. Als wonder is het vlak.
- Voorstel: Een duidelijkere schedel, meer leven eromheen en een zacht licht van bacteriën op de botten.
- Omvang: middel
