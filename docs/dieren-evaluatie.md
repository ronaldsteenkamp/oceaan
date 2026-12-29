# Evaluatie van alle 146 dieren

Bekeken op 29 december 2026, elk dier apart op zijn bewegingsblad (`python beweging.py <sleutel>`). Maatstaf: de stijlgids bovenaan `src/00-animals.js`.

Cijfers: 5 = uitstekend, 4 = goed, 3 = kan duidelijk beter, 2 = zwak, 1 = fout of onherkenbaar. De cijfers gelden voor fase 1, dus vóór het herstel van de tekenfouten.

- **309 tekenfouten** bij 136 dieren, waarvan **0 hersteld**. Bij 10 dieren is niets gevonden.
- Model gemiddeld 3.6, animatie gemiddeld 3.6.

## Waar verbetering het meeste oplevert

1. **Reuzenpissebed** (`isopod`, 2 en 1): ligt er als een steen bij, zonder zichtbare poten. Poten en een loopgolf maken er een dier van.
2. **Schorpioenvis** (`scorpionfish`, 2 en 2): losse stekels en een model dat niet op een schorpioenvis lijkt.
3. **Zeepaardje** (`seahorse`, 2 en 2): een geliefd dier, maar hoekig getekend en vrijwel stijf.
4. **Zeehond** (`seal`, 2 en 3): losse ovalen, terwijl de grijze zeehond en de weddellzeehond laten zien hoe het kan.
5. **Zeeotter** (`otters`, 3 en 2): dobbert alleen. Een schelp stukslaan op zijn buik geeft hem karakter.
6. **Aalscholver** (`cormorant`, 2 en 3): onder water drie ovalen met een kegel, zonder oog en zonder trappende poten.
7. **Walvishaai** (`whaleshark`, 3 en 2): de grootste vis van het spel glijdt als een plank voorbij.
8. **Yetikrab** (`yeticrab`, 2 en 3): een vlekje met haren; de harige armen horen de blikvanger te zijn.
9. **Wulk** (`whelk`, 2 en 3): een rommelig huis en geen kop.
10. **Sponzen** (`sponges`, 2 en 3): rechte buizen, overal hetzelfde, en ze staan in veel oceanen.

## Problemen die bij meerdere dieren terugkomen

- **Kieren tussen vin en lijf.** Bij ruim dertig dieren raakt een rug-, aars- of staartvin het lijf niet. De vinnen zijn los getekend en eindigen óp de omtrek in plaats van eronder.
- **In één beeld omklappen.** Bezoekers uit `hookFauna` krijgen de richting kaal door in plaats van de vloeiende draai van `faceOf`. Eén regel herstelt ze allemaal. Schuttersvis, kogelvis, tandbaars, octopus, nautilus en reuzeninktvis hebben elk hun eigen variant.
- **Duikende vogels die omklappen.** Aalscholver, eidereend, papegaaiduiker en pinguïn wisselen in één beeld van duiken naar stijgen.
- **Shiny met een oude kleur.** Doorschijnende kleuren die niet door `sh()` gaan of niet in `pal` staan.
- **Witte neus.** `eye()` eindigt met wit; wie daarna een neus tekent zonder eigen kleur krijgt een witte. Zeeleeuw, luipaardrob en ijsbeer.
- **Afgesneden logboekplaatjes.** De tekening is groter dan het plaatje.
- **Schaduw op de bodem: het ene dier wel, het andere niet.** De stijlgids schrijft een zachte ovale schaduw voor onder elk dier op de bodem. `sandShadow` tekent hem alleen als een dier zweeft (`f.lift`).
  - Wel: rog, sidderrog, gitaarrog, luipaardhaai, ijsvis, holenvis, garnaal en remipede (zij zweven), schol en bot als ze opzwemmen, en de driepootvis en yetikrab met een eigen ovaal.
  - Niet: alle andere bodemdieren, zoals krab, kreeft, zeester, zee-egel, heremietkreeft, zeekomkommer, grondel, degenkrab en kokosnootoctopus. Strandkrab en wulk roepen `sandShadow` wel aan, maar er verschijnt niets, omdat ze niet zweven.
  - Het donkere ovaal onder de bidsprinkhaankreeft en de pistoolgarnaal is een hol, geen schaduw.
  - Voorstel: één gedeelde schaduw onder elk dier dat op de bodem loopt of ligt, smal en zacht, en breder en lichter als het dier zweeft. Niet onder dieren die half in het zand zitten (kokkel, wadpier, ingegraven schol) of vastgegroeid zijn (koraal, spons, anemoon). Dit is ronde 1.
- **Stijf lijf.** Haaien, walvissen en veel vissen kantelen alleen hun staart. Eén gedeelde buiging van het achterlijf verbetert in één keer ongeveer veertig dieren: zijwaarts voor vissen en haaien (de staart wordt smaller en breder), op en neer voor walvissen.
- **Slakken zonder kruipgolf.** Zeenaaktslakken, zeehaas en wulk schuiven als een geheel.

## Voorstel voor verbeterrondes

1. **Bodem**: gedeelde schaduw voor alle bodemdieren, en de dieren `isopod`, `yeticrab`, `whelk`, `krill`, `shrimp`, `sponges`, `seacucumber`, `clam`, `urchin`, `scorpionfish`.
2. **Zeezoogdieren en vogels**: `seal`, `otters`, `cormorant`, `eider`, `polarbear`, `manatee`, `penguins`, `porpoise`, `beluga`, `orca`.
3. **Haaien en roggen**: gedeelde staartslag, met `whaleshark`, `hammerhead`, `leopardshark`, `greatwhite`, `whitetip`, `greenland`, `sawfish`, `guitarfish`, `ray`, `manta`.
4. **Grote walvissen**: gedeelde buiging, met `humpback`, `finwhale`, `bluewhale`, `spermwhale`, `narwhal`, `falsekiller`, `pilotwhale`, `dolphins`.
5. **Rif**: `seahorse`, `lionfish`, `puffer`, `wrasse`, `archer`, `goby`, `barracuda`, `needlefish`, `sargassumfish`, `sheephead`.
6. **Koud, donker en overig**: `angler`, `icefish`, `polarcod`, `lantern`, `viperfish`, `nautilus`, `squid`, `sargslug`, `comb`, `iguana`.

## Alle tekenfouten

Een vinkje betekent: hersteld en in geen enkel beeld meer te zien.

### Vissen van warm, ondiep water

- [ ] **Scholen vissen**: buikvlak steekt bij de keel iets buiten het lijf en geeft daar een lichte rand (rif, diepzee, noordzee, mangrove, grot, sargasso, wadden)
- [ ] **Scholen vissen**: staart laat in de uiterste slag los van het lijf: er komt een knik en een kier bij de staartwortel (rifvorm, beeld 1905)
- [ ] **Scholen vissen**: sargassovorm: rug- en aarsvin hangen achteraan los; tussen vin en staartwortel zie je water
- [ ] **Grondel**: smalle kier tussen de tweede rugvin en de rug, in alle standen en ook in het logboek
- [ ] **Grondel**: in het hol wordt het lijf met een rechte, schuine rand afgesneden en steken staart en vinnen naast het hol uit (beeld 715, 756, 3734)
- [ ] **Mandarijnvis**: kier tussen de tweede rugvin en het lijf, over de hele lengte
- [ ] **Mandarijnvis**: dezelfde kier tussen aarsvin en buik
- [ ] **Mandarijnvis**: shiny: de borstvin houdt de oude oranje kleur
- [ ] **Poetsvisjes**: de zwarte streep loopt over het oog heen en bedekt de onderste helft
- [ ] **Clownvis**: de zwarte rand van de staart houdt bij de staartwortel op en steekt in de uiterste slag met twee losse eindjes naast het lijf uit
- [ ] **Clownvis**: shiny: de pupil neemt de oranje vinkleur over en lijkt een gekleurde stip
- [ ] **Slijkspringer**: kier tussen de tweede rugvin en de rug
- [ ] **Slijkspringer**: als hij zijn rugvin opzet blijft de kleine, dichte vin er doorheen zichtbaar: een dubbele vin (beeld 250-310)
- [ ] **Slijkspringer**: de opgezette rugvin verschijnt in één beeld, zonder uitvouwen
- [ ] **Wimpelvis**: lichte haarlijn tussen de zwarte band en de aarsvin, onder aan het lijf
- [ ] **Wimpelvis**: klein sprongetje waar de voorkant van de wimpel op de rug staat: de voet steekt voor de band uit
- [ ] **Lipvis**: rug- en aarsvin laten achteraan los van het lijf; bij de staartwortel staan twee puntjes vrij
- [ ] **Lipvis**: lichte streep tussen aarsvin en buik aan de voorkant
- [ ] **Schuttersvis**: de derde vlek steekt boven de rug uit, over de rugvin heen
- [ ] **Schuttersvis**: de rugvin hangt achteraan los van de rug
- [ ] **Schuttersvis**: klapt bij het omdraaien in één beeld om
- [ ] **Schuttersvis**: shiny: de pupil neemt de blauwe vinkleur over
- [ ] **Doktersvis**: inham tussen lijf en staart: de punten van rug- en aarsvin steken vrij uit en daartussen zie je water, in alle standen
- [ ] **Doktersvis**: rug- en aarsvin beginnen vooraan met een trapje in de omtrek
- [ ] **Trekkersvis**: brede kier tussen rugvin en rug, die groter en kleiner wordt met de golfslag
- [ ] **Trekkersvis**: dezelfde kier tussen aarsvin en buik
- [ ] **Trekkersvis**: de staart raakt het lijf maar op één punt
- [ ] **Trekkersvis**: de blauwe strepen lopen te ver door, tot onder de gele streep
- [ ] **Trekkersvis**: bovenaan de zwarte band zit een uitstekende hoek naast de strepen
- [ ] **Koffervis**: achter het oog steekt een stip half boven de oogrand uit
- [ ] **Koffervis**: shiny: de rug-, aars- en borstvin houden de oude gele kleur
- [ ] **Kogelvis**: opgeblazen staan de stekels los van het lijf, vooral linksboven en onderaan; bij het begin van het opblazen zweven er losse stipjes om hem heen
- [ ] **Kogelvis**: klapt bij het omdraaien in één beeld om
- [ ] **Keizersvis**: water zichtbaar tussen de staartwortel en de punten van rug- en aarsvin
- [ ] **Keizersvis**: de donkere band steekt onderaan door de blauwe rand heen en stopt bovenaan er net voor
- [ ] **Keizersvis**: gele strepen bij rug en buik worden recht afgesneden en eindigen als hoekige blokjes
- [ ] **Tuinalen**: bij het terugtrekken zakt het lijf onder het hol uit en ligt de kop plat op het zand (beeld 3726-3736)
- [ ] **Tuinalen**: de kop verdwijnt daarna in één beeld
- [ ] **Tuinalen**: het ronde eind van het lijf steekt als een knobbel achter de kop uit
- [ ] **Schorpioenvis**: een donkere stip ligt boven de staartwortel half buiten het lijf
- [ ] **Schorpioenvis**: de drie achterste rugstekels zweven los boven de rug
- [ ] **Schorpioenvis**: de lichte stippen steken onder de buik uit
- [ ] **Schorpioenvis**: bij het dreigen steekt de borstvin boven de staartwortel weer uit het lijf (beeld 3736-3800)
- [ ] **Schorpioenvis**: shiny: de borstvin houdt de oude roze kleur
- [ ] **Koraalduivel**: de baleinen van de borstvin lopen niet gelijk met het vlies: bij de rand komt er een los te staan (beeld 60, 300, 3795)
- [ ] **Koraalduivel**: shiny: het vlies van de borstvin en de staart houden de oude roze kleur
- [ ] **Steenvis**: de mondlijn steekt rechts net buiten het lijf uit
- [ ] **Steenvis**: het tweede oog hangt half naast de kop
- [ ] **Papegaaivis**: de staart hangt aan één punt aan een breed achterlijf; erboven en eronder zie je water (alle standen, goed te zien bij beeld 690)
- [ ] **Papegaaivis**: de eerste rij schubben ligt half onder de doorschijnende kop en geeft vlekken op de kopnaad
- [ ] **Geep**: de groene rugstreep is een rechte lijn die voor en achter boven het lijf uitsteekt
- [ ] **Geep**: de staart sluit met een trapje op het lijf aan
- [ ] **Murene**: het ronde eind van het lijf steekt als een bult achter de kop uit
- [ ] **Murene**: bij het terugtrekken wordt de bovenste vlek met een rechte rand door de kop afgesneden (beeld 35, 3726)
- [ ] **Barracuda**: de kaken sluiten met een trapje op de kop aan, boven en onder
- [ ] **Barracuda**: shiny: klapt bij het omdraaien in één beeld om
- [ ] **Tandbaars**: bij het poetsen is de open bek een zwarte bal die voor de snuit uitsteekt (beeld 938, 1058, 1080)
- [ ] **Tandbaars**: klapt bij het omdraaien in één beeld om
- [ ] **Tandbaars**: de borstvin heeft dezelfde kleur als de vlekken en vloeit samen met een vlek

### Vissen van de open oceaan

- [ ] **Sargassumvis**: een van de donkere vlekken ligt half achter het oog en ziet eruit als een schaduw
- [ ] **Sargassumvis**: langs de voorkant loopt een halve omtreklijn, dwars over de huidflapjes heen, die onderaan zomaar ophoudt
- [ ] **Sargassumvis**: de bek steekt over die lijn heen net buiten de kop
- [ ] **Vliegende vis**: de vleugel klapt in één beeld dicht als hij het water raakt (beeld 212-215) en het lijf verspringt dan in hoek
- [ ] **Vliegende vis**: shiny: de vleugel houdt de oude blauwe kleur
- [ ] **Tonijn**: het lichte buikvlak stopt boven de buiklijn, zodat onder de buik een donkere rand overblijft
- [ ] **Tonijn**: shiny: klapt bij het omdraaien in één beeld om
- [ ] **Zeilvis**: de achterste baleinen steken door de rand van het zeil naar buiten; de laatste ligt er helemaal naast
- [ ] **Zeilvis**: vooraan laat het zeil los van de kop: er zit een kier onder de voorste punt
- [ ] **Zeilvis**: de stippen op het zeil liggen op de lijnen en onderaan half op de rand
- [ ] **Marlijn**: vooraan zit een kier tussen de rugvin en de nek
- [ ] **Marlijn**: de lichte strepen lopen te ver door: bovenaan in de rugvin en onderaan over de buik
- [ ] **Marlijn**: shiny: klapt bij het omdraaien in één beeld om
- [ ] **Maanvis**: rug- en aarsvin kantelen los van het lijf: in de uiterste stand zit er een kier aan de voet (beeld 303, 320)
- [ ] **Maanvis**: bij de achterrand zit een wit hoekje tussen vin, staartrand en lijf

### Vissen van koele zeeën

- [ ] **Garibaldi**: bij de staartwortel zit een wit puntje tussen vin en lijf
- [ ] **Garibaldi**: de mondlijn steekt buiten de snuit uit
- [ ] **Californische schapenkop**: kier tussen rugvin en rug
- [ ] **Californische schapenkop**: de punt van de aarsvin hangt los bij de staartwortel
- [ ] **Californische schapenkop**: als hij zijn tanden laat zien, steken ze als losse witte puntjes voor de snuit uit (beeld 3726-3800)
- [ ] **Californische schapenkop**: de bult op de kop loopt over de rode band heen en geeft daar een hap uit de rand
- [ ] **Zandspieringen**: kier tussen de rugvin en de rug
- [ ] **Zandspieringen**: de onderkaak zit als een los haakje voor de kop
- [ ] **Haring**: langs de rug loopt een dun licht randje boven de donkere rugstreep
- [ ] **Haring**: shiny: de school klapt bij het omdraaien in één beeld om
- [ ] **Schol**: het zandlaagje over de liggende schol loopt achteraan als een punt door de staart heen
- [ ] **Puitaal**: het achterlijf is door de steen heen te zien, naast de donkere opening (beeld 24-120)
- [ ] **Kabeljauw**: kier tussen het lijf en de tweede en derde rugvin en de beide aarsvinnen
- [ ] **Kabeljauw**: de staart sluit met rechte hoeken op het lijf aan
- [ ] **Kabeljauw**: de lichte zijstreep houdt voor de kieuw plotseling op, met een half afgedekte vlek erachter
- [ ] **Zeewolf**: kier tussen rugvin en rug, zichtbaar in de opening van het hol
- [ ] **Zeewolf**: bij het dreigen staan de ondertanden los onder de kaak (beeld 3734-3856)

### Vissen van koud of donker water

- [ ] **IJsvis**: kier tussen de tweede rugvin en de rug
- [ ] **IJsvis**: de doorschijnende borstvin steekt boven de rug uit en ligt dan over de rugvin (beeld 220-310, 571)
- [ ] **IJsvis**: de mondlijn komt net buiten de snuit
- [ ] **Poolkabeljauw**: kier tussen het lijf en de tweede en derde rugvin en de beide aarsvinnen
- [ ] **Poolkabeljauw**: de kindraad hangt los onder de kin
- [ ] **Blinde grotvis**: rugvin laat in de golf los van de rug: brede witte kier (beeld 210, 451)
- [ ] **Blinde grotvis**: dezelfde kier bij de aarsvin
- [ ] **Blinde grotvis**: waar de doorschijnende staart onder het lijf ligt ontstaan donkere vlekjes door dubbele overlap
- [ ] **Blinde grotvis**: een stip op de kop ligt half buiten de omtrek
- [ ] **Lantaarnvis**: shiny: het oogwit, de kieuwboog en de borstvin ontbreken, terwijl de gewone vis ze heeft
- [ ] **Lantaarnvis**: de staart knikt in de uiterste slag los bij de staartwortel
- [ ] **Bijlvisjes**: de staart sluit met een trapje op de staartwortel aan
- [ ] **Addervis**: de voorste tand hangt los voor de snuit
- [ ] **Addervis**: met dichte bek komen de tanden nergens vandaan: ze liggen als losse haken over de kop
- [ ] **Addervis**: tussen lijf en staart zit een inham
- [ ] **Hengelvis**: de hengel staat los van de kop: een smalle kier aan de voet
- [ ] **Hengelvis**: de achterste tand steekt voorbij de mondhoek op de wang
- [ ] **Pelikaanaal**: onder de kop zit een trapje: het lijf begint lager dan de keel (alle beelden)
- [ ] **Pelikaanaal**: de lichte rand van de keelzak eindigt met een recht afgesneden hoek op de kop
- [ ] **Driepootvis**: tussen staart, staartwortel en achterste poot zit een kiertje
- [ ] **Driepootvis**: de mondlijn komt net buiten de snuit
- [ ] **Driepootvis**: de buikvlek hangt onder de buiklijn uit
- [ ] **Coelacant**: de vlezige vinnen beginnen met een rechte, hoekige rand die op of net naast het lijf ligt
- [ ] **Coelacant**: de mondlijn komt buiten de snuit
- [ ] **Coelacant**: de staart sluit met een rechte rand en een trapje aan
- [ ] **Coelacant**: shiny: draait in één beeld om

### Zeepaardjes en zeedraken

- [ ] **Zeepaardje**: kier tussen de rugvin en de rug
- [ ] **Zeepaardje**: de donkere ringen steken buiten het lijf uit
- [ ] **Zeepaardje**: de vinstralen steken buiten de rugvin uit
- [ ] **Zeepaardje**: het lijf en de krulstaart bestaan uit hoekige stukken met bobbels op de overgangen
- [ ] **Bladzeedraak**: het lijf heeft trapjes langs de rand op de overgangen tussen de dikten

### Haaien

- [ ] **Witpuntrifhaai**: de witte staartpunt is een los rondje dat naast de punt hangt
- [ ] **Witpuntrifhaai**: de witte punt van de rugvin vult de vinpunt niet: langs de voorrand blijft een grijs randje
- [ ] **Witpuntrifhaai**: dezelfde fout bij de borstvin
- [ ] **Witpuntrifhaai**: shiny: draait in één beeld om
- [ ] **Hamerhaai**: de donkere voorrand van de hamer steekt als los lijntje buiten de kop uit
- [ ] **Hamerhaai**: de buikstreep houdt met een rechte snede op vóór de kop
- [ ] **Hamerhaai**: de rugvin heeft achteraan een trapje bij de rug
- [ ] **Walvishaai**: kier tussen rugvin en rug
- [ ] **Walvishaai**: de buikvlek is een losse ovaal die onder het lijf uitsteekt en midden op de kop ophoudt
- [ ] **Walvishaai**: de bek steekt voorbij de snuit
- [ ] **Walvishaai**: logboekplaatje: de staart is afgesneden
- [ ] **Walvishaai**: enkele stippen op de rug vallen half over de rand
- [ ] **Luipaardhaai**: de grote vlekken steken als bolletjes boven de ruglijn uit
- [ ] **Luipaardhaai**: een vlek ligt half over de kieuwen
- [ ] **Voshaai**: aan de voet van de lange staart steekt een losse punt uit
- [ ] **Voshaai**: shiny: draait in één beeld om
- [ ] **Witte haai**: de witte buik eindigt bij de staart met een recht afgesneden stompje
- [ ] **Witte haai**: shiny: draait in één beeld om
- [ ] **Groenlandse haai**: kier tussen de eerste rugvin en de rug
- [ ] **Groenlandse haai**: de buikkleur eindigt bij de staart met een rechte rand die uitsteekt
- [ ] **Groenlandse haai**: een vlek ligt over de eerste kieuwspleet
- [ ] **Groenlandse haai**: shiny: draait in één beeld om

### Roggen

- [ ] **Sidderrog**: de lichte vlek op het lijf ligt half doorschijnend over de donkere vlekken
- [ ] **Sidderrog**: naad tussen staartsteel en staartvin
- [ ] **Pijlstaartrog**: een vlek ligt over het oog
- [ ] **Pijlstaartrog**: een vlek valt over de achterrand van de schijf
- [ ] **Pijlstaartrog**: shiny: de ogen en de stekel houden de oude kleur
- [ ] **Pijlstaartrog**: logboekplaatje: de schaduw is onderaan recht afgesneden
- [ ] **Vioolrog**: kier tussen de buikvinnen en de staart, wisselend onder en boven (beeld 210, 3946)
- [ ] **Vioolrog**: de staart staat los op één punt en de stam eindigt recht
- [ ] **Vioolrog**: stippen liggen half buiten de staart
- [ ] **Adelaarsrog**: stippen steken half buiten vleugel en rug uit
- [ ] **Adelaarsrog**: de lichte vleugelrand ligt als een los, verschoven vlak achter de voorste vleugel
- [ ] **Zaagvis**: de zaag heeft waar hij in de kop overgaat een zichtbaar vlakje van een andere kleur
- [ ] **Zaagvis**: shiny: draait in één beeld om
- [ ] **Manta**: de witte schoudervlek heeft halverwege de slag scherpe hoeken en ligt los op de rug (beeld 150-360, 1020)
- [ ] **Manta**: de vleugel valt halverwege de slag samen tot twee bobbels over de buik (beeld 255, 1026)
- [ ] **Manta**: de verre vleugel schijnt als dubbele rand door
- [ ] **Manta**: de koplappen staan los van de kop
- [ ] **Manta**: shiny: de kieuwspleten en het oog vallen weg tegen het zwart

### Inktvissen

- [ ] **Octopus**: bij het omdraaien klapt de kop in één beeld naar de andere kant (beeld 811, 2661)
- [ ] **Kokosnootoctopus**: de punten van de armen vallen uit elkaar in losse bolletjes
- [ ] **Kokosnootoctopus**: bij gevaar verandert hij in één beeld in een dichte noot (beeld 3726)
- [ ] **Kokosnootoctopus**: dichte noot: de strepen steken buiten de rand uit
- [ ] **Mimicoctopus**: tussen de armen en het lijf zitten kiertjes en een losse donkere hoek
- [ ] **Mimicoctopus**: logboekplaatje: de onderste armen zijn afgesneden
- [ ] **Mimicoctopus**: van goud naar octopus gaat in één beeld, waarbij de armen meteen buiten de kist steken (beeld 180-183)
- [ ] **Zeekat**: de vinzoom is hoekig in plaats van golvend
- [ ] **Zeekat**: de kop zit met een rechte rand op het lijf: een trapje boven en onder
- [ ] **Zeekat**: als hij bleek wordt van schrik houden kop en vinzoom hun oude kleur (beeld 3720-3765)
- [ ] **Inktvisjes**: de buitenste armen beginnen als losse stompjes boven en onder de kop
- [ ] **Inktvisjes**: bij het keren springt de stand in enkele beelden ruim 20 graden (beeld 1130-1135)
- [ ] **Nautilus**: draait in één beeld om (beeld 3116)
- [ ] **Nautilus**: de strepen houden op in een kluwen bobbels onder de spiraallijn
- [ ] **Vampierinktvis**: het vlies tussen de armen sluit bij de buitenste armen niet aan: witte kieren
- [ ] **Vampierinktvis**: donkere driehoekjes steken onder de kop uit
- [ ] **Dumbo-octopus**: het vlies heeft vierkante schouders die los achter de kop uitsteken
- [ ] **Reuzeninktvis**: tussen kop en mantel zit een trapje
- [ ] **Reuzeninktvis**: shiny: draait in één beeld om
- [ ] **Reuzeninktvis**: logboekplaatje: staartvin en vangarmen zijn afgesneden

### Schelpen en slakken

- [ ] **Zeenaaktslak**: de streepjes op de voelsprieten steken aan één kant uit
- [ ] **Blauwe zeedraak**: de donkere rugstreep is bij de staart breder dan het lijf en steekt eronder en erboven uit
- [ ] **Sargassumnaaktslak**: de lapjes op de rug staan op één punt en laten bij een bocht een kier vrij (beeld 3746, 4225)
- [ ] **Sargassumnaaktslak**: gebogen: de stippen buigen niet mee en vallen over de rand
- [ ] **Zeehaas**: de oren zijn onderaan recht afgesneden en staan op de kop in plaats van erin
- [ ] **Wulk**: de donkere top van het huis is een hoekig vlak dat halverwege ophoudt
- [ ] **Wulk**: ribben lopen kruislings over elkaar en steken onder dat vlak uit
- [ ] **Wulk**: de voelsprieten zitten aan de voet, zonder kop
- [ ] **Reuzenschelp**: de ribben steken bij de buitenrand buiten de schelp uit

### Schaaldieren en degenkrab

- [ ] **Pistoolgarnaal en wachtersgrondel**: tussen de grote rugvin van de grondel en zijn rug zit een lichte kier
- [ ] **Pistoolgarnaal en wachtersgrondel**: de lichte punt van de schaar zit scheef en steekt buiten de schaar uit
- [ ] **Bidsprinkhaankreeft**: de drie voorste looppoten hangen los onder het lijf
- [ ] **Heremietkreeft**: de donkere opening steekt buiten de schelp uit
- [ ] **Heremietkreeft**: de donkere naden tussen de windingen steken buiten de schelp uit
- [ ] **Heremietkreeft**: weggekropen: twee poten blijven nog even als losse stokjes staan (beeld 3724)
- [ ] **Krab**: vormen met donkere schaarpunten: de kleurgrens blijft vlak liggen als de schaar draait
- [ ] **Strandkrab**: de donkere schaarpunt is een los driehoekje dat over de rand hangt
- [ ] **Garnalen**: de staart raakt het lijf maar op één punt
- [ ] **Kreeft**: het oog zweeft los boven de kop
- [ ] **Kreeft**: het achterlijf begint met een rechte rand die boven het schild uitsteekt
- [ ] **Kreeft**: de scharen zijn aan de achterkant recht afgesneden, met scherpe hoeken
- [ ] **Remipede**: donkere randen waar de doorzichtige segmenten over elkaar vallen
- [ ] **Yetikrab**: bij schrik zakken de armen door de bodem (beeld 3734-3800)
- [ ] **Yetikrab**: de haren beginnen als losse bos op het lijf, voor de schouder
- [ ] **Reuzenpissebed**: van de poten is alleen soms een puntje bij de staart te zien
- [ ] **Reuzenpissebed**: de voorste streep loopt door het oog
- [ ] **Japanse reuzenkrab**: logboekplaatje: de buitenste poten zijn aan beide kanten afgesneden

### Zeesterren en zee-egels

- [ ] **Zeester**: diepzeevorm: de dwarsstekels van buurarmen raken elkaar en vormen een ring om het midden
- [ ] **Zeester**: de lichte glans hangt half buiten de donkere bobbels
- [ ] **Zeester**: logboekplaatje: de onderste armen zijn recht afgesneden
- [ ] **Slangster**: de armen zijn hoekig geknikt in plaats van gebogen
- [ ] **Slangster**: logboekplaatje: de voorste armen zijn afgesneden
- [ ] **Haarster**: het rode lijfje is er niet als hij zit en verschijnt ineens bij het opstijgen (beeld 1561)
- [ ] **Zee-egel**: logboekplaatje: de onderkant is recht afgesneden
- [ ] **Zanddollar**: bij het ingraven verdwijnt de onderrand in één beeld (beeld 2731)
- [ ] **Zanddollar**: logboekplaatje: de onderrand is afgesneden
- [ ] **Zeekomkommer**: bij het samentrekken worden ook de bobbels en tentakels platgedrukt (beeld 3745)

### Wormen

- [ ] **Kerstboomwormpjes**: de lichte haartjes staan los van de takken en steken er schots en scheef buiten
- [ ] **Wadpier**: de ringen draaien niet mee met de worm en steken er links buiten (beeld 295-310)

### Kwallen

- [ ] **Omgekeerde kwal**: de rand van het klokscherm is een hoekige veelhoek
- [ ] **Omgekeerde kwal**: logboekplaatje: de onderrand is afgesneden

### Koralen, anemonen en sponzen

- [ ] **Koraaltuin**: de groeven van het hersenkoraal steken onder de rand uit
- [ ] **Koraaltuin**: de voet van het rode koraal steekt als een bolletje onder zijn buurman uit
- [ ] **Koraaltuin**: buiskoraal: de donkere openingen zijn half afgedekt door de buis ernaast, waardoor er losse vlekken overblijven
- [ ] **Anemoon**: logboekplaatje: de voet is onderaan afgesneden
- [ ] **Sponzen**: logboekplaatje: de ringen van de vaasspons steken aan beide kanten uit
- [ ] **Zakpijp**: waar twee zakjes over elkaar vallen ontstaat een donkere naad
- [ ] **Zakpijp**: de onderkant van de zakjes is door de wortel heen te zien als een recht blokje

### Reptielen

- [ ] **Zeeschildpad**: voor- en achterpoot beginnen met een recht, hoekig uiteinde dat over het schild ligt
- [ ] **Karetschildpad**: de voorpoot begint met een rechte, geel omlijnde bovenkant
- [ ] **Onechte karetschildpad**: de lichte waterlijn steekt achter de staart uit en houdt vóór de kop ineens op
- [ ] **Onechte karetschildpad**: de lichte keelvlek begint met een rechte verticale rand
- [ ] **Onechte karetschildpad**: de voorpoot begint met een rechte, hoekige bovenkant
- [ ] **Lederschildpad**: de rijen stippen lopen bij de staart over de rand en worden half afgesneden
- [ ] **Zeekrait**: opgerold: de banden kruisen elkaar en worden streepjes die buiten het lijf steken (beeld 382-1233)
- [ ] **Zeekrait**: de banden steken een beetje buiten het lijf uit
- [ ] **Zeekrait**: de gele snuit is een los ovaal dat voor de kop hangt
- [ ] **Geelbuikzeeslang**: onder de kop houdt de gele buik op met een trapje
- [ ] **Geelbuikzeeslang**: het staartblad is een losse schijf die niet aansluit op het lijf
- [ ] **Zeeleguaan**: twee stekels zweven los boven de nek
- [ ] **Zeeleguaan**: de poten zijn hoekig en beginnen recht afgesneden onder het lijf
- [ ] **Zeeleguaan**: shiny: het rode oog valt weg tegen de rode kop
- [ ] **Zeekrokodil**: de rugstekels vormen een trapje met een lichte kier waar de staart begint
- [ ] **Zeekrokodil**: de lichte buik begint achteraan met een rechte verticale rand
- [ ] **Zeekrokodil**: logboekplaatje: staart en snuit zijn afgesneden

### Walvissen en dolfijnen

- [ ] **Bruinvis**: de rugvin zweeft boven de rug, met een lichte kier in elk beeld
- [ ] **Dolfijnen**: het omdraaien gebeurt in één beeld, zonder draai (beeld 1061)
- [ ] **Zwarte zwaardwalvis**: de rugvin zweeft boven de rug, met een lichte kier
- [ ] **Zwarte zwaardwalvis**: de lichte buikvlek begint en eindigt met een schuine, rechte rand
- [ ] **Griend**: er loopt een dunne lichte naad tussen rugvin en rug
- [ ] **Griend**: de lichte zadelvlek en de keelvlek eindigen met een rechte rand
- [ ] **Orka**: de rugvin zweeft boven de rug, met een lichte kier
- [ ] **Orka**: de grijze zadelvlek steekt boven de rug uit en eindigt schuin afgesneden
- [ ] **Orka**: de witte flankvlek sluit met een zaagtandje aan op de witte buik
- [ ] **Orka**: de voorvin begint met een hoekige punt op de witte buik
- [ ] **Beluga**: de donkere buikvlek steekt achteraan onder het lijf uit
- [ ] **Beluga**: vóór de buikvlek zit een uitstulping van een half bedekte vin
- [ ] **Narwal**: het oog valt half over een vlek
- [ ] **Narwal**: de slagtand begint als een rond uiteinde bovenop de kop
- [ ] **Potvis**: het blaasgat steekt als een zwart haakje boven de kop uit
- [ ] **Potvis**: bij de staart zit een hoekig trapje tussen lijf en staartvin
- [ ] **Potvis**: de lichte onderkaak steekt achteraan uit met een rond uiteinde
- [ ] **Bultrug**: de lange borstvin begint met een recht, hoekig blok op de borst
- [ ] **Bultrug**: de keelgroeven beginnen achteraan met een rechte verticale rand
- [ ] **Bultrug**: er loopt een lichte naad tussen rugvin en rug, en de rugvin is achteraan recht afgesneden
- [ ] **Gewone vinvis**: de keelgroeven steken onder het lijf uit als een blokje losse strepen
- [ ] **Gewone vinvis**: de rugvin is achteraan recht afgesneden
- [ ] **Gewone vinvis**: logboekplaatje: de staart is afgesneden
- [ ] **Blauwe vinvis**: de keelgroeven steken onder het lijf uit als een blokje losse strepen
- [ ] **Blauwe vinvis**: lichte vlekken steken bij de rug en vóór de rugvin buiten het lijf uit
- [ ] **Blauwe vinvis**: tussen rugvin en rug zit een lichte kier en de vin is recht afgesneden
- [ ] **Blauwe vinvis**: logboekplaatje: de staart is afgesneden

### Andere zeezoogdieren

- [ ] **Doejong**: de lichte snuit begint met een rechte rand over de kop en sluit niet aan op de lichte buik
- [ ] **Lamantijn**: twee van de drie littekens steken buiten de groene algenvlek, het achterste is half afgedekt
- [ ] **Zeeleeuw**: de neus is wit in plaats van donker, omdat hij de kleur van het lichtpuntje in het oog houdt
- [ ] **Zeeleeuw**: de achterflippers beginnen met een recht blokje naast het lijf
- [ ] **Zeehond**: de V van de neus steekt als een los haakje buiten de snuit
- [ ] **Zeehond**: logboekplaatje: staart en snorharen zijn afgesneden
- [ ] **Zeehond**: de voorflipper heeft de kleur van het lijf en dekt stippen half af
- [ ] **Grijze zeehond**: logboekplaatje: de staart is afgesneden
- [ ] **Weddellzeehond**: één lichte vlek valt over de buik heen en krijgt daar een andere kleur
- [ ] **Luipaardrob**: de neus is wit in plaats van donker, omdat hij de kleur van het lichtpuntje in het oog houdt
- [ ] **Luipaardrob**: de voorflipper begint met een rechte, hoekige bovenkant op de buik
- [ ] **Luipaardrob**: springt in één beeld omlaag na het gapen (beeld 1846)
- [ ] **Walrus**: boven water: de lichte waterlijn loopt over de snuit en stopt halverwege het lijf
- [ ] **Walrus**: het lijf is bij de staart hoekig afgesneden
- [ ] **Walrus**: logboekplaatje: de staart is afgesneden
- [ ] **IJsbeer**: bij klimmen en springen is de neus wit in plaats van zwart
- [ ] **IJsbeer**: bij springen en opduiken heeft het oor geen binnenkant, daarbuiten wel
- [ ] **IJsbeer**: bij het bovenkomen klapt hij in één beeld van rechtop naar plat (beeld 1370-1379)

### Zeevogels

- [ ] **Pelikaan**: in slaapstand en bij het scheppen zit er een hoekige knik waar de hals op het lijf komt
- [ ] **Pelikaan**: de keelzak begint met een rechte rand die buiten de kop steekt
- [ ] **Aalscholver**: bij het drogen steekt de hals als een donkere stomp over het lijf tot onder de waterlijn
- [ ] **Aalscholver**: onder water ontbreekt het oog
- [ ] **Aalscholver**: gaat in één beeld van duiken naar stijgen (beeld 326)
- [ ] **Eidereend**: onder water ontbreken het oog en de groene nekvlek
- [ ] **Eidereend**: springt in één beeld van plaats als hij bovenkomt (beeld 3810)
- [ ] **Eidereend**: de kop knikt in één beeld om bij het duiken en stijgen (beeld 280)
- [ ] **Jan-van-gent**: in vlucht steekt de staart als een los driehoekje onder de vleugel uit
- [ ] **Jan-van-gent**: de donkere vleugelpunt begint op het water met een rechte rand die buiten het lijf steekt
- [ ] **Papegaaiduiker**: bij het klapperen zweven de vleugels los boven de rug (beeld 792 en 2520)
- [ ] **Papegaaiduiker**: gaat in één beeld van duiken naar stijgen (beeld 1931)
- [ ] **Albatros**: de uitgeslagen vleugel begint met een recht blokje op de rug
- [ ] **Albatros**: de grijze rugvlek houdt bij de hals op met een rechte verticale rand
- [ ] **Pinguïns**: de flipper begint met een recht, hoekig uiteinde op de borst
- [ ] **Pinguïns**: de gele oorvlek is een hoekig blokje
- [ ] **Pinguïns**: keert onder water in één beeld van stijgen naar dalen (beeld 666)

## Per dier

### Vissen van warm, ondiep water

#### `fish` Scholen vissen

- Tekenfouten:
  - buikvlak steekt bij de keel iets buiten het lijf en geeft daar een lichte rand (rif, diepzee, noordzee, mangrove, grot, sargasso, wadden) (`drawFishForm`)
  - staart laat in de uiterste slag los van het lijf: er komt een knik en een kier bij de staartwortel (rifvorm, beeld 1905) (`drawFishForm`)
  - sargassovorm: rug- en aarsvin hangen achteraan los; tussen vin en staartwortel zie je water (`drawFishForm`, `FISH_FORMS`)
- Model **4**: Elke vorm per water is goed te onderscheiden; ogen, kieuwboog en lichte buik kloppen. De staartwortel is een rechte, harde kant.
- Animatie **3**: Vloeiende slag en de school beweegt niet gelijk op. De staart kantelt alleen op en neer om een scharnier; een vis slaat zijwaarts, van opzij zie je hem dan smaller en breder worden.
- Voorstel: Staart zijwaarts laten slaan (verkorten in plaats van kantelen) en het achterlijf licht laten meegolven.
- Omvang: middel

#### `goby` Grondel

- Tekenfouten:
  - smalle kier tussen de tweede rugvin en de rug, in alle standen en ook in het logboek (`drawGobyShape`)
  - in het hol wordt het lijf met een rechte, schuine rand afgesneden en steken staart en vinnen naast het hol uit (beeld 715, 756, 3734) (`drawGoby`)
- Model **3**: Herkenbaar als grondel, maar op ware grootte heel klein.
- Animatie **3**: Zit, kijkt en schiet weg bij gevaar; dat past bij het dier. Zittend beweegt er weinig.
- Voorstel: Kieuwen en borstvin laten ademen als hij zit.
- Omvang: klein

#### `mandarinfish` Mandarijnvis

- Tekenfouten:
  - kier tussen de tweede rugvin en het lijf, over de hele lengte (`drawMandarin`)
  - dezelfde kier tussen aarsvin en buik (`drawMandarin`)
  - shiny: de borstvin houdt de oude oranje kleur (`drawMandarin`, `pal`)
- Model **4**: Direct herkenbaar aan blauw met oranje golflijnen. De eerste rugvin staat als een los bultje met een kaarsrechte onderkant op de rug.
- Animatie **3**: De rugvin gaat op en neer en de borstvin waaiert, dat is goed gezien. De staart kantelt op en neer.
- Voorstel: Borstvinnen sneller laten trillen (hij zweeft daarop) en de staart rustiger maken.
- Omvang: klein

#### `cleaners` Poetsvisjes

- Tekenfouten:
  - de zwarte streep loopt over het oog heen en bedekt de onderste helft (`drawCleaner`)
- Model **4**: Blauw met een zwarte streep is precies goed. Vinnen en staart zijn in donker water nauwelijks te zien.
- Animatie **3**: Ze draaien rondjes om hun plek en staan daarbij vaak recht omhoog of omlaag; echte poetsvisjes dansen op en neer voor hun klant.
- Voorstel: Minder steile standen en een golvend dansje boven het station.
- Omvang: klein

#### `clown` Clownvis

- Tekenfouten:
  - de zwarte rand van de staart houdt bij de staartwortel op en steekt in de uiterste slag met twee losse eindjes naast het lijf uit (`drawFishShape`)
  - shiny: de pupil neemt de oranje vinkleur over en lijkt een gekleurde stip (`drawFishShape`)
- Model **4**: Heel herkenbaar: drie witte banden met zwarte rand. Rond het lijf zelf loopt geen rand en rond de vinnen wel.
- Animatie **4**: Speelt dicht bij de anemoon, met zijn tweeën en niet gelijk. Goed.
- Voorstel: Zo laten na het herstel.
- Omvang: klein

#### `mudskipper` Slijkspringer

- Tekenfouten:
  - kier tussen de tweede rugvin en de rug (`drawMudskipper`)
  - als hij zijn rugvin opzet blijft de kleine, dichte vin er doorheen zichtbaar: een dubbele vin (beeld 250-310) (`drawMudskipper`)
  - de opgezette rugvin verschijnt in één beeld, zonder uitvouwen (`drawMudskipper`)
- Model **4**: Ogen boven op de kop, blauwe stippen en vinnen als armpjes: goed getroffen.
- Animatie **4**: Hij springt en pronkt met zijn vin. De sprong begint en eindigt met een ruk omdat het lijf ineens schuin staat.
- Voorstel: De hoek van het lijf in de sprong laten in- en uitlopen.
- Omvang: klein

#### `moorish` Wimpelvis

- Tekenfouten:
  - lichte haarlijn tussen de zwarte band en de aarsvin, onder aan het lijf (`drawMoorish`)
  - klein sprongetje waar de voorkant van de wimpel op de rug staat: de voet steekt voor de band uit (`drawMoorish`)
- Model **4**: Wimpel, banden, gele snuit: meteen te herkennen.
- Animatie **3**: Alleen de staart en een klein beetje de wimpel bewegen; de lange wimpel hoort na te slepen.
- Voorstel: De wimpel laten golven en naslepen, vooral bij het omdraaien.
- Omvang: klein

#### `wrasse` Lipvis

- Tekenfouten:
  - rug- en aarsvin laten achteraan los van het lijf; bij de staartwortel staan twee puntjes vrij (`drawWrasse`)
  - lichte streep tussen aarsvin en buik aan de voorkant (`drawWrasse`)
- Model **3**: Kleuren zijn goed voor Thalassoma, maar het lijf is een sigaar met een recht afgehakte achterkant en de staart is effen geel zonder de halvemaanvorm waar de soort naar heet.
- Animatie **3**: Een lipvis roeit met zijn borstvinnen. Hier doet de staart het meeste en is de borstvin een vlek die draait.
- Voorstel: Staartwortel afronden, staart sikkelvormig, en laten zwemmen met slaande borstvinnen.
- Omvang: middel

#### `archer` Schuttersvis

- Tekenfouten:
  - de derde vlek steekt boven de rug uit, over de rugvin heen (`drawArcher`)
  - de rugvin hangt achteraan los van de rug (`drawFishShape`)
  - klapt bij het omdraaien in één beeld om (`drawArcher`)
  - shiny: de pupil neemt de blauwe vinkleur over (`drawFishShape`)
- Model **3**: Leesbaar, maar het is de gewone schoolvis met drie ovalen. Een schuttersvis (Toxotes jaculatrix) heeft een spitse kop met platte bovenkant en de rugvin ver naar achteren.
- Animatie **3**: Hangt onder het oppervlak en richt zich op de duiker, dat is leuk. Verder beweegt alleen de staart.
- Voorstel: Eigen vorm tekenen: platte rug, spitse bek omhoog, rugvin achteraan.
- Omvang: middel

#### `surgeonfish` Doktersvis

- Tekenfouten:
  - inham tussen lijf en staart: de punten van rug- en aarsvin steken vrij uit en daartussen zie je water, in alle standen (`drawSurgeon`)
  - rug- en aarsvin beginnen vooraan met een trapje in de omtrek (`drawSurgeon`)
- Model **4**: Het zwarte palet en de gele staart maken hem meteen herkenbaar. De borstvin is een harde driehoek.
- Animatie **3**: Rustige slag. Doktersvissen roeien vooral met de borstvinnen; die beweegt hier nauwelijks.
- Voorstel: Borstvin afronden en echt laten slaan.
- Omvang: klein

#### `triggerfish` Trekkersvis

- Tekenfouten:
  - brede kier tussen rugvin en rug, die groter en kleiner wordt met de golfslag (`drawTrigger`)
  - dezelfde kier tussen aarsvin en buik (`drawTrigger`)
  - de staart raakt het lijf maar op één punt (`drawTrigger`)
  - de blauwe strepen lopen te ver door, tot onder de gele streep (`drawTrigger`)
  - bovenaan de zwarte band zit een uitstekende hoek naast de strepen (`drawTrigger`)
- Model **4**: Rijk patroon dat klopt met de Picassotrekkervis.
- Animatie **3**: Rug- en aarsvin golven, precies zoals een trekkervis zwemt. De staart hoort daarbij bijna stil te staan.
- Voorstel: Staart rustiger, de golf door de vinnen laten lopen.
- Omvang: klein

#### `boxfish` Koffervis

- Tekenfouten:
  - achter het oog steekt een stip half boven de oogrand uit (`drawBoxfish`)
  - shiny: de rug-, aars- en borstvin houden de oude gele kleur (`drawBoxfish`, `pal`)
- Model **4**: Een echte koffer, meteen herkenbaar. De stippen staan in een strak rooster.
- Animatie **4**: Lijf stijf, vinnen en staart snel: zo zwemt een koffervis.
- Voorstel: Zo laten; eventueel stippen wat vrijer plaatsen.
- Omvang: klein

#### `puffer` Kogelvis

- Tekenfouten:
  - opgeblazen staan de stekels los van het lijf, vooral linksboven en onderaan; bij het begin van het opblazen zweven er losse stipjes om hem heen (`drawPuffer`)
  - klapt bij het omdraaien in één beeld om (`drawPuffer`)
- Model **3**: Vriendelijk en herkenbaar, maar de buik is een halve maan met een rechte bovenkant die niet bij de rand aansluit, en de staart is een kale driehoek.
- Animatie **3**: Het opblazen is leuk en vloeiend. Een kogelvis zwemt met trillende rug- en borstvinnen; er is geen rugvin.
- Voorstel: Rug- en aarsvin toevoegen die trillen, buik laten aansluiten op de omtrek.
- Omvang: middel

#### `angelfish` Keizersvis

- Tekenfouten:
  - water zichtbaar tussen de staartwortel en de punten van rug- en aarsvin (`drawEmperor`)
  - de donkere band steekt onderaan door de blauwe rand heen en stopt bovenaan er net voor (`drawEmperor`)
  - gele strepen bij rug en buik worden recht afgesneden en eindigen als hoekige blokjes (`drawEmperor`)
- Model **4**: Strepen, masker en gele staart kloppen met de keizersvis. Het masker eindigt onderaan als een rechthoek.
- Animatie **3**: Goed tempo; borstvin en staart bewegen, de rest is stijf.
- Voorstel: Masker onderaan afronden.
- Omvang: klein

#### `eels` Tuinalen

- Tekenfouten:
  - bij het terugtrekken zakt het lijf onder het hol uit en ligt de kop plat op het zand (beeld 3726-3736) (`drawGardenEels`)
  - de kop verdwijnt daarna in één beeld (`drawGardenEels`)
  - het ronde eind van het lijf steekt als een knobbel achter de kop uit (`drawGardenEels`)
- Model **4**: Een kolonie wiegende tuinalen is goed te herkennen.
- Animatie **4**: Wiegen ongelijk en schieten weg bij gevaar: goed.
- Voorstel: Zo laten na het herstel.
- Omvang: klein

#### `scorpionfish` Schorpioenvis

- Tekenfouten:
  - een donkere stip ligt boven de staartwortel half buiten het lijf (`drawScorpion`)
  - de drie achterste rugstekels zweven los boven de rug (`drawScorpion`)
  - de lichte stippen steken onder de buik uit (`drawScorpion`)
  - bij het dreigen steekt de borstvin boven de staartwortel weer uit het lijf (beeld 3736-3800) (`drawScorpion`)
  - shiny: de borstvin houdt de oude roze kleur (`drawScorpion`, `pal`)
- Model **2**: Een gewone visvorm met rechte stokjes. Zonder bek, en de staart eindigt recht. De plompe kop met grote bek en de vlezige flapjes ontbreken.
- Animatie **2**: Zit stil, dat mag. Bij gevaar klapt alleen de borstvin uit; de stekels bewegen niet mee.
- Voorstel: Opnieuw tekenen: grote kop met bek, stekels met vlies, ronde staart; bij dreigen ook de stekels opzetten.
- Omvang: middel

#### `lionfish` Koraalduivel

- Tekenfouten:
  - de baleinen van de borstvin lopen niet gelijk met het vlies: bij de rand komt er een los te staan (beeld 60, 300, 3795) (`drawLionfish`)
  - shiny: het vlies van de borstvin en de staart houden de oude roze kleur (`drawLionfish`, `pal`)
- Model **3**: Strepen, stekels en waaier maken hem herkenbaar. Het lijf is een tonnetje zonder bek of kop, en de staart valt weg achter de waaier.
- Animatie **3**: Zweeft en spreidt zijn vinnen bij gevaar; mooi. De stekels bewegen als één blok.
- Voorstel: Kop met bek en voelsprieten boven het oog, staart vrij van de waaier.
- Omvang: middel

#### `stonefish` Steenvis

- Tekenfouten:
  - de mondlijn steekt rechts net buiten het lijf uit (`drawStonefish`)
  - het tweede oog hangt half naast de kop (`drawStonefish`)
- Model **4**: Lijkt op een steen, en dat is de bedoeling. Een hoekige omtrek past hier.
- Animatie **4**: Zit stil en knippert. Precies goed voor een steenvis.
- Voorstel: Zo laten.
- Omvang: klein

#### `parrotfish` Papegaaivis

- Tekenfouten:
  - de staart hangt aan één punt aan een breed achterlijf; erboven en eronder zie je water (alle standen, goed te zien bij beeld 690) (`drawParrot`)
  - de eerste rij schubben ligt half onder de doorschijnende kop en geeft vlekken op de kopnaad (`drawParrot`)
- Model **4**: Snavel en kleuren kloppen.
- Animatie **4**: Hapt met de kop omlaag van het koraal en slaapt in een slijmcocon. Heel goed.
- Voorstel: Borstvinnen laten roeien.
- Omvang: klein

#### `needlefish` Geep

- Tekenfouten:
  - de groene rugstreep is een rechte lijn die voor en achter boven het lijf uitsteekt (`drawNeedle`)
  - de staart sluit met een trapje op het lijf aan (`drawNeedle`)
- Model **3**: Lang, dun, met een lange bek: goed. Rug- en aarsvin (ver naar achteren) ontbreken.
- Animatie **3**: Het hele lijf blijft stijf en kantelt alleen een beetje; ook de staart staat stil.
- Voorstel: Kleine vinnen achteraan en een golf door het achterlijf.
- Omvang: klein

#### `moray` Murene

- Tekenfouten:
  - het ronde eind van het lijf steekt als een bult achter de kop uit (`drawWreckMoray`)
  - bij het terugtrekken wordt de bovenste vlek met een rechte rand door de kop afgesneden (beeld 35, 3726) (`drawWreckMoray`)
- Model **4**: Herkenbaar, met grote bek en vlekken.
- Animatie **4**: Komt uit het wrak, doet de bek open en dicht (zo ademt hij echt) en schiet terug. Goed.
- Voorstel: Zo laten na het herstel.
- Omvang: klein

#### `barracuda` Barracuda

- Tekenfouten:
  - de kaken sluiten met een trapje op de kop aan, boven en onder (`drawBarracuda`)
  - shiny: klapt bij het omdraaien in één beeld om (`hookFauna`)
- Model **3**: Lange pijl, goed te herkennen. De onderkaak is een los, licht latje en er zijn geen tanden te zien; borst-, buik- en aarsvinnen ontbreken.
- Animatie **3**: Glijdt bijna stil met kleine staartslagen; dat past. De rest is stijf.
- Voorstel: Kop en onderkaak in één vorm, tanden, aarsvin recht onder de tweede rugvin.
- Omvang: middel

#### `grouper` Tandbaars

- Tekenfouten:
  - bij het poetsen is de open bek een zwarte bal die voor de snuit uitsteekt (beeld 938, 1058, 1080) (`drawStation`)
  - klapt bij het omdraaien in één beeld om (`drawStation`)
  - de borstvin heeft dezelfde kleur als de vlekken en vloeit samen met een vlek (`drawGrouper`)
- Model **4**: Zwaar lijf, brede bek, ronde staart: goed.
- Animatie **3**: Zwemt naar het poetsstation en houdt daar de bek open. Mooi gedrag, maar de staart slaat maar heel licht.
- Voorstel: Bek laten opengaan met een onderkaak in plaats van een zwarte ovaal.
- Omvang: klein

### Vissen van de open oceaan

#### `sargassumfish` Sargassumvis

- Tekenfouten:
  - een van de donkere vlekken ligt half achter het oog en ziet eruit als een schaduw (`drawFrog`)
  - langs de voorkant loopt een halve omtreklijn, dwars over de huidflapjes heen, die onderaan zomaar ophoudt (`drawFrog`)
  - de bek steekt over die lijn heen net buiten de kop (`drawFrog`)
- Model **3**: Goede schutkleur tussen het wier. Het lijf is een ronde bal met stokjes; staart en grijpende borstvinnen onderaan ontbreken, waardoor het silhouet geen vis is.
- Animatie **3**: Wiegt mee met het wier en hapt af en toe. Het hengeltje beweegt nauwelijks en de "armen" staan stil.
- Voorstel: Staart en handvormige borstvinnen die het wier vasthouden, onregelmatiger omtrek.
- Omvang: middel

#### `flyingfish` Vliegende vis

- Tekenfouten:
  - de vleugel klapt in één beeld dicht als hij het water raakt (beeld 212-215) en het lijf verspringt dan in hoek (`drawFlyingFish`)
  - shiny: de vleugel houdt de oude blauwe kleur (`drawFlyingFish`, `pal`)
- Model **4**: Lange vleugelvin en gevorkte staart: duidelijk een vliegende vis.
- Animatie **3**: Neemt een aanloop, springt, zweeft en duikt. De overgangen tussen water en lucht zijn hard.
- Voorstel: Vleugels in een paar beelden uit- en invouwen en de staart laten trillen bij het opstijgen.
- Omvang: klein

#### `tuna` Tonijn

- Tekenfouten:
  - het lichte buikvlak stopt boven de buiklijn, zodat onder de buik een donkere rand overblijft (`drawTuna`)
  - shiny: klapt bij het omdraaien in één beeld om (`hookFauna`)
- Model **4**: Gele vinnen en vinnetjes, stevig lijf: duidelijk een geelvintonijn. De tweede rugvin en aarsvin zijn goed; de eerste rugvin ontbreekt, maar die klapt een tonijn weg.
- Animatie **3**: Strakke school, alleen de staart slaat; zo zwemt een tonijn echt. De slag is op en neer in plaats van zijwaarts.
- Voorstel: Staartslag zijwaarts en sneller.
- Omvang: klein

#### `swordfish` Zeilvis

- Tekenfouten:
  - de achterste baleinen steken door de rand van het zeil naar buiten; de laatste ligt er helemaal naast (`drawSwordfish`)
  - vooraan laat het zeil los van de kop: er zit een kier onder de voorste punt (`drawSwordfish`)
  - de stippen op het zeil liggen op de lijnen en onderaan half op de rand (`drawSwordfish`)
- Model **4**: Zeil, zwaard en strepen maken hem onmiskenbaar een zeilvis. Aars- en buikvinnen ontbreken.
- Animatie **3**: Het zeil wordt lager en hoger, dat is mooi. Lijf en zeil zijn verder stijf.
- Voorstel: Een lichte golf door het zeil.
- Omvang: klein

#### `marlin` Marlijn

- Tekenfouten:
  - vooraan zit een kier tussen de rugvin en de nek (`drawMarlin`)
  - de lichte strepen lopen te ver door: bovenaan in de rugvin en onderaan over de buik (`drawMarlin`)
  - shiny: klapt bij het omdraaien in één beeld om (`hookFauna`)
- Model **4**: Goed te onderscheiden van de zeilvis door de lage rugvin.
- Animatie **3**: Alleen de staart kantelt; voor een snelle jager is dat weinig.
- Voorstel: Achterlijf laten meebewegen, aarsvin toevoegen.
- Omvang: klein

#### `sunfish` Maanvis

- Tekenfouten:
  - rug- en aarsvin kantelen los van het lijf: in de uiterste stand zit er een kier aan de voet (beeld 303, 320) (`drawSunfish`)
  - bij de achterrand zit een wit hoekje tussen vin, staartrand en lijf (`drawSunfish`)
- Model **4**: Het vreemde silhouet klopt helemaal. De staartrand is wat hoekig.
- Animatie **4**: Wrikt met rug- en aarsvin, precies zoals een maanvis zwemt.
- Voorstel: Achterrand afronden.
- Omvang: klein

### Vissen van koele zeeën

#### `garibaldi` Garibaldi

- Tekenfouten:
  - bij de staartwortel zit een wit puntje tussen vin en lijf (`drawGaribaldi`)
  - de mondlijn steekt buiten de snuit uit (`drawGaribaldi`)
- Model **4**: Fel oranje en een ronde staart: goed. De donkere rug en lichte buik zijn sterker dan bij de echte, die bijna egaal oranje is.
- Animatie **3**: Rustig, met een roeiende borstvin. Verder stijf.
- Voorstel: Kleurverschillen kleiner maken; borstvin krachtiger laten slaan.
- Omvang: klein

#### `sheephead` Californische schapenkop

- Tekenfouten:
  - kier tussen rugvin en rug (`drawSheephead`)
  - de punt van de aarsvin hangt los bij de staartwortel (`drawSheephead`)
  - als hij zijn tanden laat zien, steken ze als losse witte puntjes voor de snuit uit (beeld 3726-3800) (`drawSheephead`)
  - de bult op de kop loopt over de rode band heen en geeft daar een hap uit de rand (`drawSheephead`)
- Model **3**: Kleurverdeling klopt met een mannetje. De witte kin is een blokje met een rechte achterkant en de bult lijkt een muts.
- Animatie **3**: Laat zijn tanden zien aan de duiker: leuk gevonden. Zwemmen is stijf.
- Voorstel: Voorhoofd in één vloeiende lijn met de bult, kin afronden.
- Omvang: klein

#### `sandeel` Zandspieringen

- Tekenfouten:
  - kier tussen de rugvin en de rug (`drawSandEels`)
  - de onderkaak zit als een los haakje voor de kop (`drawSandEels`)
- Model **4**: Slanke zilveren visjes; klein maar duidelijk.
- Animatie **4**: De school schiet het zand in en komt er kop voor kop weer uit. Een van de mooiste gedragingen.
- Voorstel: Zo laten.
- Omvang: klein

#### `herring` Haring

- Tekenfouten:
  - langs de rug loopt een dun licht randje boven de donkere rugstreep (`drawHerring`)
  - shiny: de school klapt bij het omdraaien in één beeld om (`hookFauna`)
- Model **4**: Zilver met blauwgroene rug; als school heel herkenbaar.
- Animatie **4**: Vissen flitsen om de beurt op als ze kantelen. Prachtig idee, en de school beweegt niet gelijk.
- Voorstel: Zo laten.
- Omvang: klein

#### `flatfish` Schol

- Tekenfouten:
  - het zandlaagje over de liggende schol loopt achteraan als een punt door de staart heen (`drawFlatfish`)
- Model **4**: Oranje stippen en twee ogen bij elkaar: goed. In het zand precies onvindbaar genoeg.
- Animatie **4**: Ligt, wuift zand over zich heen en golft weg. Goed.
- Voorstel: Tijdens het zwemmen een golf door de vinzoom.
- Omvang: klein

#### `flounder` Bot

- Tekenfouten: geen gevonden
- Model **4**: Goed anders dan de schol: donkerder, met zijlijn en zonder oranje stippen.
- Animatie **4**: Zelfde goede gedrag als de schol.
- Voorstel: Vinzoom laten golven, samen met de schol.
- Omvang: klein

#### `eelpout` Puitaal

- Tekenfouten:
  - het achterlijf is door de steen heen te zien, naast de donkere opening (beeld 24-120) (`drawEelpout`)
- Model **4**: Lang lijf, dikke lip en vlekken op de rug kloppen. De staart eindigt recht in plaats van in een punt.
- Animatie **4**: Gluurt uit zijn hol en gaat 's nachts op pad; het lijf golft echt mee.
- Voorstel: Staart spits laten uitlopen.
- Omvang: klein

#### `cod` Kabeljauw

- Tekenfouten:
  - kier tussen het lijf en de tweede en derde rugvin en de beide aarsvinnen (`drawCod`)
  - de staart sluit met rechte hoeken op het lijf aan (`drawCod`)
  - de lichte zijstreep houdt voor de kieuw plotseling op, met een half afgedekte vlek erachter (`drawCod`)
- Model **4**: Drie rugvinnen, kindraad en zijstreep: precies een kabeljauw.
- Animatie **3**: Alleen staart en borstvin bewegen; het lijf is een plank.
- Voorstel: Achterlijf en vinnen laten meegolven.
- Omvang: klein

#### `wolffish` Zeewolf

- Tekenfouten:
  - kier tussen rugvin en rug, zichtbaar in de opening van het hol (`drawWolffish`)
  - bij het dreigen staan de ondertanden los onder de kaak (beeld 3734-3856) (`drawWolffish`)
- Model **4**: Zware kop, tanden en strepen kloppen.
- Animatie **5**: Kraakt een schelp, dreigt en spuwt de scherven uit. Een van de beste dieren.
- Voorstel: Zo laten na het herstel.
- Omvang: klein

### Vissen van koud of donker water

#### `icefish` IJsvis

- Tekenfouten:
  - kier tussen de tweede rugvin en de rug (`drawIcefish`)
  - de doorschijnende borstvin steekt boven de rug uit en ligt dan over de rugvin (beeld 220-310, 571) (`drawIcefish`)
  - de mondlijn komt net buiten de snuit (`drawIcefish`)
- Model **3**: Lange snuit en bleek lijf kloppen. De borstvin is een vlek die niet als vin te lezen is.
- Animatie **3**: De borstvin klapt omhoog in plaats van te waaieren.
- Voorstel: Borstvin als waaier onder aan de zij.
- Omvang: klein

#### `polarcod` Poolkabeljauw

- Tekenfouten:
  - kier tussen het lijf en de tweede en derde rugvin en de beide aarsvinnen (`drawPolarCod`)
  - de kindraad hangt los onder de kin (`drawPolarCod`)
- Model **3**: Lijkt sterk op de kabeljauw, zoals in het echt, maar mist zijn eigen kenmerken: diep gevorkte staart, vooruitstekende onderkaak en slanker achterlijf.
- Animatie **3**: Zelfde stijve zwemmen als de kabeljauw.
- Voorstel: Slanker, vorkstaart, onderkaak vooruit; samen met de kabeljauw laten golven.
- Omvang: klein

#### `cavefish` Blinde grotvis

- Tekenfouten:
  - rugvin laat in de golf los van de rug: brede witte kier (beeld 210, 451) (`drawCavefish`)
  - dezelfde kier bij de aarsvin (`drawCavefish`)
  - waar de doorschijnende staart onder het lijf ligt ontstaan donkere vlekjes door dubbele overlap (`drawCavefish`)
  - een stip op de kop ligt half buiten de omtrek (`drawCavefish`)
- Model **4**: Bleek, zonder ogen, met draadvormige buikvinnen: goed getroffen.
- Animatie **4**: De vinzomen golven en hij tast met zijn draden. Mooi.
- Voorstel: Zo laten na het herstel.
- Omvang: klein

#### `lantern` Lantaarnvis

- Tekenfouten:
  - shiny: het oogwit, de kieuwboog en de borstvin ontbreken, terwijl de gewone vis ze heeft (`drawFishShape`)
  - de staart knikt in de uiterste slag los bij de staartwortel (`drawFishForm`)
- Model **3**: Lichtjes en grote ogen kloppen. Op ware grootte zie je vooral de lichtjes, en zo hoort het.
- Animatie **3**: Zwemt als school; de staartslag is snel en kantelt op en neer.
- Voorstel: Samen met de scholen de staart zijwaarts laten slaan.
- Omvang: klein

#### `hatchet` Bijlvisjes

- Tekenfouten:
  - de staart sluit met een trapje op de staartwortel aan (`drawHatchet`)
- Model **4**: Bijlvorm, ogen omhoog en lichtjes langs de buik: goed.
- Animatie **3**: Hangt en wiebelt; alleen de staart beweegt.
- Voorstel: Lichtjes zacht laten pulseren, borstvin toevoegen.
- Omvang: klein

#### `viperfish` Addervis

- Tekenfouten:
  - de voorste tand hangt los voor de snuit (`drawViper`)
  - met dichte bek komen de tanden nergens vandaan: ze liggen als losse haken over de kop (`drawViper`)
  - tussen lijf en staart zit een inham (`drawViper`)
- Model **3**: Lichtjes en hengel zijn goed. In het donkere water is het lijf nauwelijks te zien (onder de 2:1).
- Animatie **4**: Hangt stil, lokt met zijn licht en hapt dan. Goed gedrag.
- Voorstel: Lijf iets lichter, bek met zichtbare kaak zodat de tanden ergens in staan.
- Omvang: klein

#### `angler` Hengelvis

- Tekenfouten:
  - de hengel staat los van de kop: een smalle kier aan de voet (`drawAngler`)
  - de achterste tand steekt voorbij de mondhoek op de wang (`drawAngler`)
- Model **3**: Direct een hengelvis, maar simpel: de bek is een driehoek, de tanden zijn zandlopers en er zijn geen rug-, aars- of borstvinnen. In het donker valt het lijf weg.
- Animatie **3**: Het licht pulseert. De bek gaat nooit open of dicht en de staart is een draaiende driehoek.
- Voorstel: Grote kaak die opent, vinnen, een lichtbolletje aan het eind van de hengel.
- Omvang: middel

#### `gulper` Pelikaanaal

- Tekenfouten:
  - onder de kop zit een trapje: het lijf begint lager dan de keel (alle beelden) (`drawGulper`)
  - de lichte rand van de keelzak eindigt met een recht afgesneden hoek op de kop (`drawGulper`)
- Model **4**: De enorme bek en het lichtje aan de staart zijn onmiskenbaar. In donker water heeft het lijf weinig contrast.
- Animatie **5**: Het lijf golft en de bek klapt open tot een net. Heel sterk.
- Voorstel: Zo laten na het herstel.
- Omvang: klein

#### `tripodfish` Driepootvis

- Tekenfouten:
  - tussen staart, staartwortel en achterste poot zit een kiertje (`drawTripod`)
  - de mondlijn komt net buiten de snuit (`drawTripod`)
  - de buikvlek hangt onder de buiklijn uit (`drawTripod`)
- Model **4**: Drie steltpoten en de lange voelsprieten kloppen precies.
- Animatie **4**: Staat stil met tastende sprieten, zoals het hoort, en vouwt de poten naar achteren als hij wegzwemt.
- Voorstel: Zo laten na het herstel.
- Omvang: klein

#### `coelacanth` Coelacant

- Tekenfouten:
  - de vlezige vinnen beginnen met een rechte, hoekige rand die op of net naast het lijf ligt (`drawCoelacanth`)
  - de mondlijn komt buiten de snuit (`drawCoelacanth`)
  - de staart sluit met een rechte rand en een trapje aan (`drawCoelacanth`)
  - shiny: draait in één beeld om (`hookFauna`)
- Model **4**: Vlezige vinnen, witte vlekken en het kwastje aan de staart: uitstekend herkenbaar.
- Animatie **4**: De vinnen bewegen kruislings, precies zoals bij de echte coelacant.
- Voorstel: Zo laten na het herstel.
- Omvang: klein

### Zeepaardjes en zeedraken

#### `seahorse` Zeepaardje

- Tekenfouten:
  - kier tussen de rugvin en de rug (`drawSeahorse`)
  - de donkere ringen steken buiten het lijf uit (`drawSeahorse`)
  - de vinstralen steken buiten de rugvin uit (`drawSeahorse`)
  - het lijf en de krulstaart bestaan uit hoekige stukken met bobbels op de overgangen (`drawSeahorse`)
- Model **2**: Herkenbaar, maar grof: een worst met knikken, een staart van vierkante stukken en geen duidelijke buik of kroontje.
- Animatie **2**: Alleen de rugvin trilt; het dier zelf staat stijf. De staart houdt zich nergens aan vast en krult niet.
- Voorstel: Vloeiende S-vorm die naar de staart dunner wordt, bolle buik, echte krul die langzaam op- en afrolt.
- Omvang: middel

#### `seadragon` Bladzeedraak

- Tekenfouten:
  - het lijf heeft trapjes langs de rand op de overgangen tussen de dikten (`drawDragon`)
- Model **4**: De blaadjes maken hem meteen herkenbaar. Vlak: één kleur per deel.
- Animatie **3**: De blaadjes wiegen, maar het lijf blijft in dezelfde boog staan.
- Voorstel: Lijf zacht mee laten buigen, lichte streepjes op de rug.
- Omvang: klein

### Haaien

#### `whitetip` Witpuntrifhaai

- Tekenfouten:
  - de witte staartpunt is een los rondje dat naast de punt hangt (`drawWhitetip`)
  - de witte punt van de rugvin vult de vinpunt niet: langs de voorrand blijft een grijs randje (`drawWhitetip`)
  - dezelfde fout bij de borstvin (`drawWhitetip`)
  - shiny: draait in één beeld om (`hookFauna`)
- Model **4**: Slank, met witte punten: goed.
- Animatie **3**: De staart wiebelt klein op en neer; het lijf is stijf.
- Voorstel: Haaien samen een zijwaartse slag geven die door het achterlijf loopt.
- Omvang: klein

#### `hammerhead` Hamerhaai

- Tekenfouten:
  - de donkere voorrand van de hamer steekt als los lijntje buiten de kop uit (`drawHammerhead`)
  - de buikstreep houdt met een rechte snede op vóór de kop (`drawHammerhead`)
  - de rugvin heeft achteraan een trapje bij de rug (`sharkForm`)
- Model **3**: Lijf van opzij, hamer van boven: herkenbaar, maar het perspectief klopt niet met elkaar.
- Animatie **3**: Zwemt stijf.
- Voorstel: Hamer in driekwart van opzij tekenen, met één oog op het uiteinde.
- Omvang: middel

#### `whaleshark` Walvishaai

- Tekenfouten:
  - kier tussen rugvin en rug (`drawWhaleshark`)
  - de buikvlek is een losse ovaal die onder het lijf uitsteekt en midden op de kop ophoudt (`drawWhaleshark`)
  - de bek steekt voorbij de snuit (`drawWhaleshark`)
  - logboekplaatje: de staart is afgesneden (`drawWhaleshark`)
  - enkele stippen op de rug vallen half over de rand (`drawWhaleshark`)
- Model **3**: Stippen in rechte rijen lijken op een patroonvel. Tweede rugvin, richels en brede platte kop ontbreken. Kan duidelijk beter.
- Animatie **2**: Bijna stil: de staart draait een paar graden.
- Voorstel: Brede kop, richels, strepen tussen de stippen, langzame grote staartslag.
- Omvang: middel

#### `leopardshark` Luipaardhaai

- Tekenfouten:
  - de grote vlekken steken als bolletjes boven de ruglijn uit (`drawLeopardShark`)
  - een vlek ligt half over de kieuwen (`drawLeopardShark`)
- Model **3**: Vlekken als dobbelstenen; de echte soort heeft zadels over de rug met stippen ertussen.
- Animatie **3**: Stijf, zoals alle haaien hier.
- Voorstel: Zadels die met de rug meebuigen, kleinere rugvin.
- Omvang: klein

#### `thresher` Voshaai

- Tekenfouten:
  - aan de voet van de lange staart steekt een losse punt uit (`drawThresher`)
  - shiny: draait in één beeld om (`hookFauna`)
- Model **4**: De zweepstaart maakt hem meteen herkenbaar.
- Animatie **4**: De staart zwaait mooi groot.
- Voorstel: De staart onderweg laten buigen als een zweep.
- Omvang: klein

#### `greatwhite` Witte haai

- Tekenfouten:
  - de witte buik eindigt bij de staart met een recht afgesneden stompje (`drawGreatWhite`)
  - shiny: draait in één beeld om (`hookFauna`)
- Model **4**: Krachtig, met de golvende grens tussen grijs en wit. De shiny is in donker water bijna onzichtbaar.
- Animatie **3**: Weinig beweging voor zo'n groot roofdier.
- Voorstel: Staartslag door het achterlijf; shiny lichter.
- Omvang: klein

#### `greenland` Groenlandse haai

- Tekenfouten:
  - kier tussen de eerste rugvin en de rug (`drawGreenland`)
  - de buikkleur eindigt bij de staart met een rechte rand die uitsteekt (`drawGreenland`)
  - een vlek ligt over de eerste kieuwspleet (`drawGreenland`)
  - shiny: draait in één beeld om (`hookFauna`)
- Model **4**: Log, klein vinnetje en de parasiet aan het oog: geweldig detail.
- Animatie **3**: Langzaam, zoals het hoort, maar het lijf blijft stijf.
- Voorstel: Zelfde gedeelde lijfgolf als de andere haaien, heel traag.
- Omvang: klein

### Roggen

#### `electricray` Sidderrog

- Tekenfouten:
  - de lichte vlek op het lijf ligt half doorschijnend over de donkere vlekken (`drawElectricRay`)
  - naad tussen staartsteel en staartvin (`drawElectricRay`)
- Model **4**: Ronde schijf met dikke staart klopt.
- Animatie **3**: De schijf ademt, de vonk is een leuk teken. De staart beweegt nauwelijks.
- Voorstel: Staart laten slaan; daar zwemt een sidderrog mee.
- Omvang: klein

#### `ray` Pijlstaartrog

- Tekenfouten:
  - een vlek ligt over het oog (`drawRay`)
  - een vlek valt over de achterrand van de schijf (`drawRay`)
  - shiny: de ogen en de stekel houden de oude kleur (`drawRay`)
  - logboekplaatje: de schaduw is onderaan recht afgesneden (`drawRay`)
- Model **3**: Een ruit met een spitse neus en een knobbel achteraan. Een pijlstaartrog is ronder en de buikvinnen zijn geen bal.
- Animatie **3**: De schijf wordt breder en smaller; er loopt geen golf langs de rand.
- Voorstel: Rondere schijf met een golf die van voor naar achter langs de rand loopt.
- Omvang: middel

#### `guitarfish` Vioolrog

- Tekenfouten:
  - kier tussen de buikvinnen en de staart, wisselend onder en boven (beeld 210, 3946) (`drawGuitar`)
  - de staart staat los op één punt en de stam eindigt recht (`drawGuitar`)
  - stippen liggen half buiten de staart (`drawGuitar`)
- Model **3**: De vioolvorm klopt, maar de twee rugvinnen op de staart ontbreken.
- Animatie **3**: Alleen het staartpuntje draait.
- Voorstel: Staart laten golven en rugvinnen toevoegen.
- Omvang: klein

#### `eagleray` Adelaarsrog

- Tekenfouten:
  - stippen steken half buiten vleugel en rug uit (`drawEagleray`)
  - de lichte vleugelrand ligt als een los, verschoven vlak achter de voorste vleugel (`drawEagleray`)
- Model **4**: Snavelkop, stippen en zweepstaart: goed.
- Animatie **4**: Grote, rustige vleugelslag. Mooi.
- Voorstel: Vleugelpunt laten nakomen in de slag.
- Omvang: klein

#### `sawfish` Zaagvis

- Tekenfouten:
  - de zaag heeft waar hij in de kop overgaat een zichtbaar vlakje van een andere kleur (`drawSawfish`)
  - shiny: draait in één beeld om (`hookFauna`)
- Model **3**: De zaag is top, maar het lijf is een gewone haai. De echte is een platte rog met brede borstvinnen en twee even grote rugvinnen.
- Animatie **3**: Zwemt stijf; de zaag zwaait niet.
- Voorstel: Platter lijf, brede vinnen, zaag die heen en weer veegt.
- Omvang: klein

#### `manta` Manta

- Tekenfouten:
  - de witte schoudervlek heeft halverwege de slag scherpe hoeken en ligt los op de rug (beeld 150-360, 1020) (`drawManta`)
  - de vleugel valt halverwege de slag samen tot twee bobbels over de buik (beeld 255, 1026) (`drawManta`)
  - de verre vleugel schijnt als dubbele rand door (`drawManta`)
  - de koplappen staan los van de kop (`drawManta`)
  - shiny: de kieuwspleten en het oog vallen weg tegen het zwart (`drawManta`)
- Model **3**: Van opzij een sigaar met een zeil. Herkenbaar door kop en slag, maar niet sierlijk.
- Animatie **4**: Grote trage slag is goed; het doorgaan van boven naar beneden is lelijk.
- Voorstel: Vleugel als gebogen vlak dat door de middenstand heen altijd breedte houdt.
- Omvang: middel

### Inktvissen

#### `octopus` Octopus

- Tekenfouten:
  - bij het omdraaien klapt de kop in één beeld naar de andere kant (beeld 811, 2661) (`drawOctopus`)
- Model **4**: Bol, twee ogen en acht armen: meteen goed, met een eigen kleur per water. De zuignappen ontbreken.
- Animatie **4**: Armen kronkelen los van elkaar en hij verkleurt en spuit inkt bij schrik. Sterk.
- Voorstel: Zo laten na het herstel.
- Omvang: klein

#### `coconut` Kokosnootoctopus

- Tekenfouten:
  - de punten van de armen vallen uit elkaar in losse bolletjes (`drawCoconut`)
  - bij gevaar verandert hij in één beeld in een dichte noot (beeld 3726) (`drawCoconut`)
  - dichte noot: de strepen steken buiten de rand uit (`drawCoconut`)
- Model **5**: Een van de leukste modellen: de octopus die op twee armen loopt met zijn noot.
- Animatie **4**: De loopbeweging is grappig en klopt.
- Voorstel: Zo laten na het herstel.
- Omvang: klein

#### `mimic` Mimicoctopus

- Tekenfouten:
  - tussen de armen en het lijf zitten kiertjes en een losse donkere hoek (`drawMimicOctopus`)
  - logboekplaatje: de onderste armen zijn afgesneden (`drawMimicOctopus`)
  - van goud naar octopus gaat in één beeld, waarbij de armen meteen buiten de kist steken (beeld 180-183) (`updateMimic`)
- Model **4**: Banden, oogsteeltjes en lange armen kloppen.
- Animatie **3**: De vermomming in de schatkist is een vondst. Daarna glijdt hij alleen recht weg en doet hij geen dier na, terwijl het logboek dat wel vertelt.
- Voorstel: Tijdens het vluchten even een platvis of zeeslang nadoen.
- Omvang: klein

#### `cuttlefish` Zeekat

- Tekenfouten:
  - de vinzoom is hoekig in plaats van golvend (`drawCuttle`)
  - de kop zit met een rechte rand op het lijf: een trapje boven en onder (`drawCuttle`)
  - als hij bleek wordt van schrik houden kop en vinzoom hun oude kleur (beeld 3720-3765) (`drawCuttle`)
- Model **4**: W-vormige pupil, strepen en vinzoom kloppen.
- Animatie **4**: De zoom golft rondom, precies hoe hij zwemt.
- Voorstel: Zo laten na het herstel.
- Omvang: klein

#### `squid` Inktvisjes

- Tekenfouten:
  - de buitenste armen beginnen als losse stompjes boven en onder de kop (`updateAndDrawSquids`)
  - bij het keren springt de stand in enkele beelden ruim 20 graden (beeld 1130-1135) (`updateAndDrawSquids`)
- Model **3**: Herkenbaar en vrolijk. De kop is niet te onderscheiden van het lijf.
- Animatie **4**: Schiet achteruit met stootjes; de armen volgen los.
- Voorstel: Kop iets apart zetten, vinnen laten golven.
- Omvang: klein

#### `nautilus` Nautilus

- Tekenfouten:
  - draait in één beeld om (beeld 3116) (`drawNautilus`)
  - de strepen houden op in een kluwen bobbels onder de spiraallijn (`drawNautilus`)
- Model **3**: Geen oog, terwijl een nautilus een groot oog heeft; de kap boven de armen ontbreekt. De schelp is een perfecte cirkel met een spiraaltje in plaats van een opening.
- Animatie **3**: Armen bewegen, de schelp hangt stil en schommelt niet.
- Voorstel: Oog, kap en schelpopening toevoegen; laten schommelen bij elke stoot water.
- Omvang: klein

#### `vampire` Vampierinktvis

- Tekenfouten:
  - het vlies tussen de armen sluit bij de buitenste armen niet aan: witte kieren (`drawVampire`)
  - donkere driehoekjes steken onder de kop uit (`drawVampire`)
- Model **5**: Rode mantel, blauwe ogen en de cape met lichtjes: schitterend.
- Animatie **5**: Slaat zijn mantel om zich heen als hij schrikt. Uitstekend.
- Voorstel: Zo laten na het herstel.
- Omvang: klein

#### `dumbo` Dumbo-octopus

- Tekenfouten:
  - het vlies heeft vierkante schouders die los achter de kop uitsteken (`drawDumbo`)
- Model **4**: De oortjes maken hem direct herkenbaar en lief. De armen zijn niet te zien: het lijkt een deken.
- Animatie **4**: Zwemt met zijn oren, valt als een parachute en gaat zitten. Mooi.
- Voorstel: Vlies vanuit de kop laten beginnen, met acht zachte plooien voor de armen.
- Omvang: klein

#### `giant` Reuzeninktvis

- Tekenfouten:
  - tussen kop en mantel zit een trapje (`drawGiantSquid`)
  - shiny: draait in één beeld om (`updateAndDrawGiant`)
  - logboekplaatje: staartvin en vangarmen zijn afgesneden (`drawGiantSquid`)
- Model **4**: Lange vangarmen met knotsen en een groot oog: klopt.
- Animatie **4**: Schiet met stoten achteruit door beeld. Indrukwekkend.
- Voorstel: Vinnen laten golven.
- Omvang: klein

### Schelpen en slakken

#### `slugs` Zeenaaktslak

- Tekenfouten:
  - de streepjes op de voelsprieten steken aan één kant uit (`drawSlug`)
- Model **4**: Vrolijke kleuren met kieuwpluimen, elk water een eigen kleur.
- Animatie **3**: Pluimen wiegen, maar het lijf schuift als één blok over de bodem.
- Voorstel: Een golfje door de voet, zoals een slak kruipt.
- Omvang: klein

#### `glaucus` Blauwe zeedraak

- Tekenfouten:
  - de donkere rugstreep is bij de staart breder dan het lijf en steekt eronder en erboven uit (`drawGlaucus`)
- Model **4**: De waaiers met blauwe punten kloppen. Op ware grootte verdwijnt hij vaak achter het wier.
- Animatie **4**: Drijft en deint. Past bij het dier.
- Voorstel: Zo laten na het herstel; eventueel vaker in open water.
- Omvang: klein

#### `sargslug` Sargassumnaaktslak

- Tekenfouten:
  - de lapjes op de rug staan op één punt en laten bij een bocht een kier vrij (beeld 3746, 4225) (`drawSargSlug`)
  - gebogen: de stippen buigen niet mee en vallen over de rand (`drawSargSlug`)
- Model **3**: Lijkt met zijn twee zeiltjes op een bootje. De echte heeft lobben die in het lijf overlopen.
- Animatie **3**: Kronkelt bij het vallen; dat is goed gezien.
- Voorstel: Lobben breder op het lijf laten beginnen, rafelige rand.
- Omvang: klein

#### `seahare` Zeehaas

- Tekenfouten:
  - de oren zijn onderaan recht afgesneden en staan op de kop in plaats van erin (`drawSeahare`)
- Model **4**: Bolle rug en konijnenoortjes: goed. Achterkant en voet zijn recht afgesneden.
- Animatie **3**: Paarse inkt bij schrik is sterk. Het kruipen is schuiven.
- Voorstel: Zelfde kruipgolf als de andere slakken.
- Omvang: klein

#### `whelk` Wulk

- Tekenfouten:
  - de donkere top van het huis is een hoekig vlak dat halverwege ophoudt (`drawWhelk`)
  - ribben lopen kruislings over elkaar en steken onder dat vlak uit (`drawWhelk`)
  - de voelsprieten zitten aan de voet, zonder kop (`drawWhelk`)
- Model **2**: Het huis lijkt op een amfoor en de voet op een losse schotel. Windingen ontbreken.
- Animatie **3**: De slurf zoekt en trekt zich terug bij gevaar: leuk.
- Voorstel: Huis opnieuw tekenen met vier bolle windingen, een kop en een voet die aan het huis vastzit.
- Omvang: middel

#### `cockle` Kokkel

- Tekenfouten: geen gevonden
- Model **3**: Halve schelp in het zand met twee buisjes. De ribben lopen bovenaan in elkaar tot een donker vlak.
- Animatie **4**: Buisjes bewegen om en om en schieten naar binnen bij gevaar. Goed.
- Voorstel: Ribben vanaf de top laten uitwaaieren.
- Omvang: klein

#### `clam` Reuzenschelp

- Tekenfouten:
  - de ribben steken bij de buitenrand buiten de schelp uit (`drawClam`)
- Model **3**: Bewust de oude tekening, op verzoek. Herkenbaar, maar de helften zweven los van elkaar.
- Animatie **3**: Gaat langzaam open en dicht. Past.
- Voorstel: Zo laten, omdat deze vorm is gekozen.
- Omvang: klein

### Schaaldieren en degenkrab

#### `pistol` Pistoolgarnaal en wachtersgrondel

- Tekenfouten:
  - tussen de grote rugvin van de grondel en zijn rug zit een lichte kier (`drawPistol`)
  - de lichte punt van de schaar zit scheef en steekt buiten de schaar uit (`drawPistol`)
- Model **5**: Garnaal en grondel samen bij hun hol: precies zoals ze leven, en meteen te begrijpen.
- Animatie **5**: De garnaal graaft, de vis staat op wacht en de knal van de schaar is goed te zien.
- Voorstel: Zo laten na het herstel.
- Omvang: klein

#### `mantis` Bidsprinkhaankreeft

- Tekenfouten:
  - de drie voorste looppoten hangen los onder het lijf (`drawMantis`)
- Model **5**: Bonte kleuren, draaiende ogen en knotsarmen kloppen. Een van de mooiste bodemdieren.
- Animatie **4**: De ogen draaien en de klap is raak. De poten trappelen terwijl hij stilzit.
- Voorstel: Poten stil laten als hij stilzit.
- Omvang: klein

#### `hermit` Heremietkreeft

- Tekenfouten:
  - de donkere opening steekt buiten de schelp uit (`drawHermit`)
  - de donkere naden tussen de windingen steken buiten de schelp uit (`drawHermit`)
  - weggekropen: twee poten blijven nog even als losse stokjes staan (beeld 3724) (`drawHermit`)
- Model **4**: Schelp en ogen op steeltjes zijn leuk. Hij heeft één schaar en drie poten vlak naast elkaar.
- Animatie **4**: Trekt zich snel terug en komt weer kijken.
- Voorstel: Zo laten na het herstel.
- Omvang: klein

#### `crab` Krab

- Tekenfouten:
  - vormen met donkere schaarpunten: de kleurgrens blijft vlak liggen als de schaar draait (`drawCrabShape`)
- Model **5**: Tien waters met eigen vormen, allemaal direct een krab.
- Animatie **4**: Zijwaarts lopen klopt, scharen bewegen los van elkaar.
- Voorstel: Zo laten na het herstel.
- Omvang: klein

#### `shorecrab` Strandkrab

- Tekenfouten:
  - de donkere schaarpunt is een los driehoekje dat over de rand hangt (`drawShoreCrab`)
- Model **3**: De scharen hebben geen opening en lijken op wanten. Het schild is van boven recht afgesneden. Vrij donker tegen het zand.
- Animatie **4**: Steekt zijn scharen op naar de duiker. Goed.
- Voorstel: Echte scharen met twee vingers en een rond schild met tandjes langs de voorrand.
- Omvang: klein

#### `shrimp` Garnalen

- Tekenfouten:
  - de staart raakt het lijf maar op één punt (`drawShrimp`)
- Model **3**: Duidelijk een garnaal, maar zo recht als een potlood. De kromme rug ontbreekt.
- Animatie **3**: Poten trappelen, staart wiebelt. Er is weinig verschil tussen zwemmen en kruipen.
- Voorstel: Gekromd achterlijf, en wegschieten met een klap van de staart.
- Omvang: klein

#### `lobster` Kreeft

- Tekenfouten:
  - het oog zweeft los boven de kop (`drawLobster`)
  - het achterlijf begint met een rechte rand die boven het schild uitsteekt (`drawLobster`)
  - de scharen zijn aan de achterkant recht afgesneden, met scherpe hoeken (`drawLobster`)
- Model **4**: Blauw met lange rode sprieten: klopt met de Europese kreeft.
- Animatie **4**: Poten lopen en sprieten zoeken.
- Voorstel: Bij gevaar achteruit schieten met een klap van de staart.
- Omvang: klein

#### `krill` Krill

- Tekenfouten: geen gevonden
- Model **2**: Losse gebogen worstjes met een oog. Als zwerm goed leesbaar, maar het zijn geen kreeftjes: geen staartje, pootjes of sprieten.
- Animatie **3**: De zwerm draait mooi rond, maar ze kijken allemaal dezelfde kant op.
- Voorstel: Staartwaaier en een rijtje pootjes in één lijn toevoegen; elk dier licht laten kantelen met zijn eigen richting.
- Omvang: klein

#### `remipede` Remipede

- Tekenfouten:
  - donkere randen waar de doorzichtige segmenten over elkaar vallen (`drawRemipede`)
- Model **4**: Lang, blind en veel poten. Hij zwemt op zijn rug, zoals het echte dier.
- Animatie **5**: Een golf loopt door de poten. Heel goed.
- Voorstel: Zo laten na het herstel.
- Omvang: klein

#### `yeticrab` Yetikrab

- Tekenfouten:
  - bij schrik zakken de armen door de bodem (beeld 3734-3800) (`drawYetiCrab`)
  - de haren beginnen als losse bos op het lijf, voor de schouder (`drawYetiCrab`)
- Model **2**: Van opzij lijken de armen op de nek van een harig paard: beide armen lopen gelijk en alle poten staan achteraan.
- Animatie **3**: Wuift met zijn armen boven de bron, zoals het hoort, maar beide armen tegelijk.
- Voorstel: Van voren tekenen, met links en rechts een harige arm en poten aan beide kanten.
- Omvang: middel

#### `isopod` Reuzenpissebed

- Tekenfouten:
  - van de poten is alleen soms een puntje bij de staart te zien (`drawIsopod`)
  - de voorste streep loopt door het oog (`drawIsopod`)
- Model **2**: Lijkt op een gestreept visje. Geen overlappende platen, geen zichtbare poten, staart als een visstaart.
- Animatie **1**: Het hele dier schuift; er beweegt niets zichtbaar.
- Voorstel: Opnieuw tekenen: bolle rug met zeven overlappende platen, een rij poten eronder en een brede staartplaat.
- Omvang: middel

#### `spidercrab` Japanse reuzenkrab

- Tekenfouten:
  - logboekplaatje: de buitenste poten zijn aan beide kanten afgesneden (`drawSpider`)
- Model **4**: Enorme dunne poten, klein lijf: direct herkenbaar. De scharen aan de voorpoten ontbreken en er is maar één oog.
- Animatie **4**: Stapt met de poten om en om. Goed.
- Voorstel: Twee scharen aan het voorste paar en een tweede oog.
- Omvang: klein

#### `horseshoe` Degenkrab

- Tekenfouten: geen gevonden
- Model **4**: Koepel, stekels en lange staart kloppen.
- Animatie **5**: Ploegt door het zand, en keert zich met zijn staart om als hij op zijn rug ligt. Uitstekend.
- Voorstel: Zo laten.
- Omvang: klein

### Zeesterren en zee-egels

#### `starfish` Zeester

- Tekenfouten:
  - diepzeevorm: de dwarsstekels van buurarmen raken elkaar en vormen een ring om het midden (`drawStarShape`)
  - de lichte glans hangt half buiten de donkere bobbels (`drawStarShape`)
  - logboekplaatje: de onderste armen zijn recht afgesneden (`drawStarShape`)
- Model **4**: Vormen per water zijn goed gekozen. De paarse shiny lijkt sterk op de gewone paarse uit het rif.
- Animatie **4**: Draait uiterst langzaam. Past bij een zeester.
- Voorstel: Een shinykleur kiezen die bij geen enkele gewone zeester voorkomt.
- Omvang: klein

#### `crownthorns` Doornenkroon

- Tekenfouten: geen gevonden
- Model **4**: Paarse koepel met rode stekels; laat bleke plekken achter waar hij koraal at. In het rif wat klein.
- Animatie **4**: Schuift traag van koraal naar koraal. Klopt.
- Voorstel: Zo laten.
- Omvang: klein

#### `brittlestar` Slangster

- Tekenfouten:
  - de armen zijn hoekig geknikt in plaats van gebogen (`drawBrittle`)
  - logboekplaatje: de voorste armen zijn afgesneden (`drawBrittle`)
- Model **3**: Dunne armen en kleine schijf kloppen. De armen zijn overal even dik; in het echt lopen ze spits toe.
- Animatie **4**: Roeit met de armen. Goed.
- Voorstel: Armen laten toelopen en dwarsbandjes toevoegen.
- Omvang: klein

#### `featherstar` Haarster

- Tekenfouten:
  - het rode lijfje is er niet als hij zit en verschijnt ineens bij het opstijgen (beeld 1561) (`drawFeather`)
- Model **4**: Twee kleuren armen die waaieren. Er zitten weinig zijtakjes aan, dus het lijken eerder twijgen dan veren.
- Animatie **5**: Waaieren, oprollen en zwemmen met om en om slaande armen: prachtig.
- Voorstel: Meer en langere zijtakjes, zodat het echt veren worden.
- Omvang: klein

#### `urchin` Zee-egel

- Tekenfouten:
  - logboekplaatje: de onderkant is recht afgesneden (`drawUrchin`)
- Model **3**: Meteen een zee-egel, maar het lijf is een effen bal zonder licht of schaduw, en de stekels zijn stompe balken.
- Animatie **3**: Stekels bewegen een klein beetje.
- Voorstel: Stekels spits maken, lijf platter met een lichte bovenkant, stekels die naar gevaar wijzen.
- Omvang: klein

#### `sanddollar` Zanddollar

- Tekenfouten:
  - bij het ingraven verdwijnt de onderrand in één beeld (beeld 2731) (`drawSandDollar`)
  - logboekplaatje: de onderrand is afgesneden (`drawSandDollar`)
- Model **4**: Bloem en sleufjes kloppen.
- Animatie **4**: Kantelt en graaft zich half in, zoals echte zanddollars doen.
- Voorstel: Zo laten na het herstel.
- Omvang: klein

#### `seacucumber` Zeekomkommer

- Tekenfouten:
  - bij het samentrekken worden ook de bobbels en tentakels platgedrukt (beeld 3745) (`drawCucumber`)
- Model **3**: Eenvoudig maar duidelijk. Perfect ovaal lijf zonder buikkant.
- Animatie **3**: Tentakels bewegen en hij krimpt bij gevaar. Het lijf zelf kruipt niet.
- Voorstel: Langzame golf door het lijf bij het kruipen en een lichtere buik.
- Omvang: klein

### Wormen

#### `xmastree` Kerstboomwormpjes

- Tekenfouten:
  - de lichte haartjes staan los van de takken en steken er schots en scheef buiten (`drawXmasTree`)
- Model **4**: Twee kerstboompjes op koraal: leuk en juist.
- Animatie **4**: Schieten in een flits naar binnen als de duiker komt. Precies goed.
- Voorstel: Zo laten na het herstel.
- Omvang: klein

#### `lugworm` Wadpier

- Tekenfouten:
  - de ringen draaien niet mee met de worm en steken er links buiten (beeld 295-310) (`drawLugworm`)
- Model **4**: Zandhoopje, kuiltje en het wormstaartje: zo herken je de wadpier.
- Animatie **4**: Steekt af en toe zijn staart op. Klopt.
- Voorstel: Zo laten na het herstel.
- Omvang: klein

### Kwallen

#### `jelly` Kwal

- Tekenfouten: geen gevonden
- Model **4**: Bewust teruggezet naar de oude tekening. Elk water heeft een eigen vorm; die uit de diepzee is de mooiste.
- Animatie **4**: Pulseert en de armen volgen. Klopt.
- Voorstel: Zo laten.
- Omvang: klein

#### `cassiopea` Omgekeerde kwal

- Tekenfouten:
  - de rand van het klokscherm is een hoekige veelhoek (`drawCassio`)
  - logboekplaatje: de onderrand is afgesneden (`drawCassio`)
- Model **4**: Ligt ondersteboven met bloemkoolarmen omhoog: precies zoals het hoort.
- Animatie **4**: Pulseert rustig.
- Voorstel: Zo laten na het herstel.
- Omvang: klein

#### `manowar` Portugees oorlogsschip

- Tekenfouten: geen gevonden
- Model **4**: Blauwe drijver met roze kam en lange draden kloppen. In het echte water zijn de draden erg vaag.
- Animatie **5**: Haalt zijn vangdraden op bij een vangst en bij gevaar. Uitstekend.
- Voorstel: Draden iets lichter, zodat ze tegen het blauw zichtbaar zijn.
- Omvang: klein

#### `compass` Kompaskwal

- Tekenfouten: geen gevonden
- Model **5**: De bruine V-strepen en het donkere midden maken hem meteen herkenbaar.
- Animatie **4**: Pulseert en trekt de draden in bij gevaar.
- Voorstel: Zo laten.
- Omvang: klein

#### `comb` Ribkwal

- Tekenfouten: geen gevonden
- Model **3**: Doorzichtig ei met regenboogrijen. De kleur loopt in drie harde blokken in plaats van als een verloop.
- Animatie **3**: Het licht loopt langs de rijen; het lijf zelf beweegt niet.
- Voorstel: Lichtgolf vloeiend laten lopen en de twee vangdraden toevoegen.
- Omvang: klein

### Koralen, anemonen en sponzen

#### `coral` Koraaltuin

- Tekenfouten:
  - de groeven van het hersenkoraal steken onder de rand uit (`drawCoral`)
  - de voet van het rode koraal steekt als een bolletje onder zijn buurman uit (`drawCoral`)
  - buiskoraal: de donkere openingen zijn half afgedekt door de buis ernaast, waardoor er losse vlekken overblijven (`drawCoral`)
- Model **4**: Vier soorten samen, elk goed te herkennen.
- Animatie **3**: De waaier wiegt licht. Koraal hoort verder stil te staan.
- Voorstel: 's Nachts poliepjes laten uitkomen.
- Omvang: klein

#### `anemone` Anemoon

- Tekenfouten:
  - logboekplaatje: de voet is onderaan afgesneden (`drawAnemone`)
- Model **4**: Volle bos tentakels. De voet is een los ovaal dat er als een bal onder hangt.
- Animatie **4**: Tentakels golven en de visjes draaien eromheen. Leuk. De visjes staan soms rechtop (beeld 2225).
- Voorstel: Een zuil in plaats van een bal als voet.
- Omvang: klein

#### `sponges` Sponzen

- Tekenfouten:
  - logboekplaatje: de ringen van de vaasspons steken aan beide kanten uit (`drawSponges`)
- Model **2**: Rechte, effen buizen die aan rioolpijpen doen denken. Onderaan recht afgesneden, alsof ze op het zand staan in plaats van vastzitten.
- Animatie **3**: Sponzen staan stil; dat klopt.
- Voorstel: Licht gebogen buizen met een dikkere rand, poriën en een gedeelde voet.
- Omvang: klein

#### `tunicate` Zakpijp

- Tekenfouten:
  - waar twee zakjes over elkaar vallen ontstaat een donkere naad (`drawTunicate`)
  - de onderkant van de zakjes is door de wortel heen te zien als een recht blokje (`drawTunicate`)
- Model **4**: Doorzichtige zakjes met oranje rand: klopt met de mangrovezakpijp.
- Animatie **4**: Krimpen en sluiten als de duiker komt.
- Voorstel: Zo laten na het herstel.
- Omvang: klein

### Reptielen

#### `turtle` Zeeschildpad

- Tekenfouten:
  - voor- en achterpoot beginnen met een recht, hoekig uiteinde dat over het schild ligt (`drawTurtle`)
- Model **4**: Warm en herkenbaar, met een vriendelijke kop.
- Animatie **4**: De voorpoten slaan om en om; een zeeschildpad slaat ze tegelijk, als vleugels.
- Voorstel: Beide voorpoten samen laten slaan, met een korte glijpauze.
- Omvang: klein

#### `hawksbill` Karetschildpad

- Tekenfouten:
  - de voorpoot begint met een rechte, geel omlijnde bovenkant (`drawHawksbill`)
- Model **4**: Snavel, gekarteld schild en geel randje kloppen.
- Animatie **5**: Eet spons, haalt adem en slaapt. Zeer compleet.
- Voorstel: Zo laten na het herstel.
- Omvang: klein

#### `loggerhead` Onechte karetschildpad

- Tekenfouten:
  - de lichte waterlijn steekt achter de staart uit en houdt vóór de kop ineens op (`drawLoggerhead`)
  - de lichte keelvlek begint met een rechte verticale rand (`drawLoggerhead`)
  - de voorpoot begint met een rechte, hoekige bovenkant (`drawLoggerhead`)
- Model **3**: Een jonge schildpad met grote kop. Hij ligt vaak onzichtbaar in het wier.
- Animatie **4**: Duikt onder als de duiker komt. Goed.
- Voorstel: Iets lichter schild voor meer contrast met het wier.
- Omvang: klein

#### `leatherback` Lederschildpad

- Tekenfouten:
  - de rijen stippen lopen bij de staart over de rand en worden half afgesneden (`drawLeatherback`)
- Model **5**: Ribbels, lange voorpoten en roze vlek op de kop: precies de lederschildpad.
- Animatie **4**: Slaat beide voorpoten samen en rustig. Klopt.
- Voorstel: Zo laten na het herstel.
- Omvang: klein

#### `seakrait` Zeekrait

- Tekenfouten:
  - opgerold: de banden kruisen elkaar en worden streepjes die buiten het lijf steken (beeld 382-1233) (`drawKrait`)
  - de banden steken een beetje buiten het lijf uit (`drawKrait`)
  - de gele snuit is een los ovaal dat voor de kop hangt (`drawKrait`)
- Model **3**: Banden kloppen, maar de staart is rond terwijl een zeekrait een platte peddelstaart heeft.
- Animatie **4**: Kronkelt goed en zoekt in spleten.
- Voorstel: Peddelstaart toevoegen.
- Omvang: klein

#### `seasnake` Geelbuikzeeslang

- Tekenfouten:
  - onder de kop houdt de gele buik op met een trapje (`drawSeaSnake`)
  - het staartblad is een losse schijf die niet aansluit op het lijf (`drawSeaSnake`)
- Model **4**: Zwarte rug, gele buik en gevlekte staart kloppen.
- Animatie **4**: Komt boven om te ademen en jaagt. Goed.
- Voorstel: Zo laten na het herstel.
- Omvang: klein

#### `iguana` Zeeleguaan

- Tekenfouten:
  - twee stekels zweven los boven de nek (`drawIguana`)
  - de poten zijn hoekig en beginnen recht afgesneden onder het lijf (`drawIguana`)
  - shiny: het rode oog valt weg tegen de rode kop (`drawIguana`)
- Model **3**: Kam en lange staart zijn goed, maar de poten lijken op haken en de kop heeft geen bek.
- Animatie **4**: De staart golft, hij graast en klimt omhoog voor lucht.
- Voorstel: Poten met tenen, een bek en een stompe snuit.
- Omvang: klein

#### `crocodile` Zeekrokodil

- Tekenfouten:
  - de rugstekels vormen een trapje met een lichte kier waar de staart begint (`drawCrocodile`)
  - de lichte buik begint achteraan met een rechte verticale rand (`drawCrocodile`)
  - logboekplaatje: staart en snuit zijn afgesneden (`drawCrocodile`)
- Model **4**: Tanden, oog en kam: meteen een krokodil.
- Animatie **4**: Staart zwaait en de poten peddelen rustig.
- Voorstel: Zo laten na het herstel.
- Omvang: klein

### Walvissen en dolfijnen

#### `porpoise` Bruinvis

- Tekenfouten:
  - de rugvin zweeft boven de rug, met een lichte kier in elk beeld (`drawPorpoise`)
- Model **3**: Een bruinvis heeft een lage, driehoekige rugvin; deze is hoog en spits. Het lijf klopt.
- Animatie **3**: Slaat op en neer, maar alleen de staart kantelt en het lijf blijft stijf. Hij komt boven om te ademen.
- Voorstel: Lagere rugvin en het achterlijf laten meebuigen.
- Omvang: klein

#### `dolphins` Dolfijnen

- Tekenfouten:
  - het omdraaien gebeurt in één beeld, zonder draai (beeld 1061) (`drawDolphin`)
- Model **4**: Sierlijk, met een duidelijke snuit. Meteen een dolfijn.
- Animatie **4**: Springt in bogen en door de ring. Leuk. Het lijf zelf buigt nauwelijks.
- Voorstel: Lijf laten meebuigen met de sprong.
- Omvang: middel

#### `falsekiller` Zwarte zwaardwalvis

- Tekenfouten:
  - de rugvin zweeft boven de rug, met een lichte kier (`drawFalseOne`)
  - de lichte buikvlek begint en eindigt met een schuine, rechte rand (`drawFalseOne`)
- Model **3**: Slank en donker klopt. De rugvin is lichter dan de rug en lijkt daardoor een los deel.
- Animatie **3**: Alleen de staart kantelt.
- Voorstel: Rugvin in de rugkleur en achterlijf laten meebuigen.
- Omvang: klein

#### `pilotwhale` Griend

- Tekenfouten:
  - er loopt een dunne lichte naad tussen rugvin en rug (`drawPilot`)
  - de lichte zadelvlek en de keelvlek eindigen met een rechte rand (`drawPilot`)
- Model **4**: Bolle kop en lage, brede rugvin: precies een griend.
- Animatie **3**: Drie dieren, elk met een eigen tempo. Het lijf blijft stijf.
- Voorstel: Achterlijf laten meebuigen.
- Omvang: klein

#### `orca` Orka

- Tekenfouten:
  - de rugvin zweeft boven de rug, met een lichte kier (`drawOrca`)
  - de grijze zadelvlek steekt boven de rug uit en eindigt schuin afgesneden (`drawOrca`)
  - de witte flankvlek sluit met een zaagtandje aan op de witte buik (`drawOrca`)
  - de voorvin begint met een hoekige punt op de witte buik (`drawOrca`)
- Model **3**: Meteen een orka. Het oog is haast onzichtbaar en de kin is zwart, terwijl die wit hoort te zijn.
- Animatie **3**: Alleen de staart kantelt; het lijf blijft stijf.
- Voorstel: Witte kin, oog met een lichtpuntje en achterlijf laten meebuigen.
- Omvang: middel

#### `beluga` Beluga

- Tekenfouten:
  - de donkere buikvlek steekt achteraan onder het lijf uit (`drawBeluga`)
  - vóór de buikvlek zit een uitstulping van een half bedekte vin (`drawBeluga`)
- Model **3**: Bolle kop en glimlach zijn goed. De buikvlek lijkt op een los ovaal.
- Animatie **3**: Alleen de staart kantelt. Een beluga kan juist zijn kop draaien.
- Voorstel: Buikschaduw die de lijn van het lijf volgt; kop licht laten knikken.
- Omvang: klein

#### `narwhal` Narwal

- Tekenfouten:
  - het oog valt half over een vlek (`drawNarwhal`)
  - de slagtand begint als een rond uiteinde bovenop de kop (`drawNarwhal`)
- Model **4**: Slagtand met draaiing en gevlekte rug: heel herkenbaar.
- Animatie **3**: Alleen de staart kantelt.
- Voorstel: Achterlijf laten meebuigen.
- Omvang: klein

#### `spermwhale` Potvis

- Tekenfouten:
  - het blaasgat steekt als een zwart haakje boven de kop uit (`drawSpermWhaleShape`)
  - bij de staart zit een hoekig trapje tussen lijf en staartvin (`drawSpermWhaleShape`)
  - de lichte onderkaak steekt achteraan uit met een rond uiteinde (`drawSpermWhaleShape`)
- Model **4**: Vierkante kop, knobbels en rimpels: uitstekend herkenbaar.
- Animatie **3**: Rustig en zwaar. Alleen de staart kantelt.
- Voorstel: Achterlijf laten meebuigen en de bek openen bij de reuzeninktvis.
- Omvang: klein

#### `humpback` Bultrug

- Tekenfouten:
  - de lange borstvin begint met een recht, hoekig blok op de borst (`drawHumpback`)
  - de keelgroeven beginnen achteraan met een rechte verticale rand (`drawHumpback`)
  - er loopt een lichte naad tussen rugvin en rug, en de rugvin is achteraan recht afgesneden (`drawHumpback`)
- Model **3**: De lange witte vinnen kloppen. De knobbels op de kop staan in een strak rooster.
- Animatie **3**: De borstvinnen wieken goed. Het achterlijf blijft stijf.
- Voorstel: Knobbels los verdelen, een gebogen rugvin en het achterlijf laten meebuigen.
- Omvang: middel

#### `finwhale` Gewone vinvis

- Tekenfouten:
  - de keelgroeven steken onder het lijf uit als een blokje losse strepen (`drawBigWhale`)
  - de rugvin is achteraan recht afgesneden (`drawBigWhale`)
  - logboekplaatje: de staart is afgesneden (`drawBigWhale`)
- Model **3**: Lang en slank klopt. De witte rechterkaak, zijn beste kenmerk, ontbreekt.
- Animatie **3**: Alleen de staart kantelt.
- Voorstel: Witte onderkaak als hij naar rechts zwemt; achterlijf laten meebuigen.
- Omvang: klein

#### `bluewhale` Blauwe vinvis

- Tekenfouten:
  - de keelgroeven steken onder het lijf uit als een blokje losse strepen (`drawBigWhale`)
  - lichte vlekken steken bij de rug en vóór de rugvin buiten het lijf uit (`drawBigWhale`)
  - tussen rugvin en rug zit een lichte kier en de vin is recht afgesneden (`drawBigWhale`)
  - logboekplaatje: de staart is afgesneden (`drawBigWhale`)
- Model **3**: Kleur en vlekken kloppen. De kop is te spits; hij hoort breed en vlak te zijn.
- Animatie **3**: Alleen de staart kantelt.
- Voorstel: Bredere, vlakke kop en het achterlijf laten meebuigen.
- Omvang: klein

### Andere zeezoogdieren

#### `dugong` Doejong

- Tekenfouten:
  - de lichte snuit begint met een rechte rand over de kop en sluit niet aan op de lichte buik (`drawDugong`)
- Model **4**: Walvisstaart en neerhangende snuit onderscheiden hem goed van de lamantijn. De staartpunten zijn recht afgesneden.
- Animatie **5**: Graast met zandwolkjes en komt boven om te ademen. Uitstekend.
- Voorstel: Zo laten na het herstel.
- Omvang: klein

#### `manatee` Lamantijn

- Tekenfouten:
  - twee van de drie littekens steken buiten de groene algenvlek, het achterste is half afgedekt (`drawManatee`)
- Model **3**: Ronde staart en bolle kop kloppen. De snuit is een los donker ovaal en er is geen lichte buik.
- Animatie **3**: Peddelt rustig, maar het lijf blijft stijf.
- Voorstel: Snuit met plooi en snorharen, lichtere buik en het achterlijf laten meebuigen.
- Omvang: klein

#### `otters` Zeeotter

- Tekenfouten: geen gevonden
- Model **3**: Op zijn rug met de pootjes omhoog is goed gevonden. De kop is een kale cirkel zonder oor of snorharen.
- Animatie **2**: Dobbert alleen mee met de golven. Hij doet verder niets, ook niet als de duiker komt.
- Voorstel: Een schelp stukslaan op zijn buik, zich omrollen en oortjes en snorharen toevoegen.
- Omvang: middel

#### `sealion` Zeeleeuw

- Tekenfouten:
  - de neus is wit in plaats van donker, omdat hij de kleur van het lichtpuntje in het oog houdt (`drawSealion`)
  - de achterflippers beginnen met een recht blokje naast het lijf (`drawSealion`)
- Model **4**: Slank, met oortjes en lange voorflippers: klopt.
- Animatie **4**: Wiekt met de voorflippers en zwemt in lussen. Goed.
- Voorstel: Zo laten na het herstel.
- Omvang: klein

#### `seal` Zeehond

- Tekenfouten:
  - de V van de neus steekt als een los haakje buiten de snuit (`drawSeal`)
  - logboekplaatje: staart en snorharen zijn afgesneden (`drawSeal`)
  - de voorflipper heeft de kleur van het lijf en dekt stippen half af (`drawSeal`)
- Model **2**: Een rij losse ovalen: lijf, kop en snuit. Veel eenvoudiger dan de grijze zeehond en de weddellzeehond. De stippen staan op een rechte rij.
- Animatie **3**: Zwemt in grote bogen en vlucht voor een orka. De staart slaat op en neer; een zeehond slaat zijwaarts.
- Voorstel: Opnieuw tekenen in de stijl van de weddellzeehond, met een ronde kop.
- Omvang: middel

#### `greyseal` Grijze zeehond

- Tekenfouten:
  - logboekplaatje: de staart is afgesneden (`drawGreySeal`)
- Model **4**: Lange rechte neus: precies het verschil met de gewone zeehond. De snuit is wel erg spits.
- Animatie **5**: Slaapt rechtop als een fles, met de neus boven water. Uitstekend.
- Voorstel: Snuit iets stomper.
- Omvang: klein

#### `weddell` Weddellzeehond

- Tekenfouten:
  - één lichte vlek valt over de buik heen en krijgt daar een andere kleur (`drawWeddell`)
- Model **5**: Klein vriendelijk kopje, grote vlekken: heel goed.
- Animatie **3**: Zwemt goed, maar heeft geen eigen gedrag.
- Voorstel: Laten rusten onder het ijs bij een ademgat.
- Omvang: klein

#### `leopardseal` Luipaardrob

- Tekenfouten:
  - de neus is wit in plaats van donker, omdat hij de kleur van het lichtpuntje in het oog houdt (`drawLeopardSeal`)
  - de voorflipper begint met een rechte, hoekige bovenkant op de buik (`drawLeopardSeal`)
  - springt in één beeld omlaag na het gapen (beeld 1846) (`drawLeopardSeal`)
- Model **4**: Grote kop en brede grijns: goed te onderscheiden.
- Animatie **4**: Loert onder het ijs en gaapt met al zijn tanden. Sterk.
- Voorstel: Zo laten na het herstel.
- Omvang: klein

#### `walrus` Walrus

- Tekenfouten:
  - boven water: de lichte waterlijn loopt over de snuit en stopt halverwege het lijf (`drawWalrus`)
  - het lijf is bij de staart hoekig afgesneden (`drawWalrus`)
  - logboekplaatje: de staart is afgesneden (`drawWalrus`)
- Model **4**: Slagtanden, snorharen en plooien kloppen.
- Animatie **5**: Duikt, woelt schelpen los en komt weer boven. Uitstekend.
- Voorstel: Zo laten na het herstel.
- Omvang: klein

#### `polarbear` IJsbeer

- Tekenfouten:
  - bij klimmen en springen is de neus wit in plaats van zwart (`drawBearClimb`, `drawBearUnder`)
  - bij springen en opduiken heeft het oor geen binnenkant, daarbuiten wel (`drawBearUnder`)
  - bij het bovenkomen klapt hij in één beeld van rechtop naar plat (beeld 1370-1379) (`moveBear`, `drawBearUnder`)
- Model **3**: De kop is goed. Het lijf is een rechte balk die achteraan hoekig is afgesneden, en er is geen staartje.
- Animatie **4**: Peddelt, klimt op het ijs en springt er weer af. Heel leuk.
- Voorstel: Ronde achterkant met een staartje en dikkere poten.
- Omvang: middel

### Zeevogels

#### `pelican` Pelikaan

- Tekenfouten:
  - in slaapstand en bij het scheppen zit er een hoekige knik waar de hals op het lijf komt (`drawPelican`)
  - de keelzak begint met een rechte rand die buiten de kop steekt (`drawPelican`)
- Model **4**: Snavel met keelzak: meteen een pelikaan.
- Animatie **5**: Schept, laat het water eruit lopen en slikt door. Uitstekend.
- Voorstel: Zo laten na het herstel.
- Omvang: klein

#### `cormorant` Aalscholver

- Tekenfouten:
  - bij het drogen steekt de hals als een donkere stomp over het lijf tot onder de waterlijn (`drawCormorant`)
  - onder water ontbreekt het oog (`drawCormorant`)
  - gaat in één beeld van duiken naar stijgen (beeld 326) (`drawCormorant`)
- Model **2**: Boven water herkenbaar. Onder water zijn het drie ovalen met een kegel als snavel. Het lijf is te dik en de staart te klein.
- Animatie **3**: Vleugels drogen is een mooi gebaar. Onder water beweegt alleen de staart; hij hoort met zijn poten te trappen.
- Voorstel: Onder water opnieuw tekenen: lange hals, haaksnavel, oog en trappende poten.
- Omvang: middel

#### `eider` Eidereend

- Tekenfouten:
  - onder water ontbreken het oog en de groene nekvlek (`drawEider`)
  - springt in één beeld van plaats als hij bovenkomt (beeld 3810) (`drawEider`)
  - de kop knikt in één beeld om bij het duiken en stijgen (beeld 280) (`drawEider`)
- Model **3**: Boven water uitstekend. Onder water valt hij uiteen in losse ovalen en lijkt hij een andere vogel.
- Animatie **4**: Duikt naar mosselen en eet ze boven op. Goed.
- Voorstel: De tekening onder water laten lijken op die erboven.
- Omvang: middel

#### `gannet` Jan-van-gent

- Tekenfouten:
  - in vlucht steekt de staart als een los driehoekje onder de vleugel uit (`drawGannet`)
  - de donkere vleugelpunt begint op het water met een rechte rand die buiten het lijf steekt (`drawGannet`)
- Model **4**: Gele kop en blauwe snavel kloppen.
- Animatie **4**: Stort zich als een pijl in het water. Heel goed.
- Voorstel: Zo laten na het herstel.
- Omvang: klein

#### `puffin` Papegaaiduiker

- Tekenfouten:
  - bij het klapperen zweven de vleugels los boven de rug (beeld 792 en 2520) (`drawPuffin`)
  - gaat in één beeld van duiken naar stijgen (beeld 1931) (`drawPuffin`)
- Model **4**: Kleurige snavel met visjes erin. Direct herkenbaar.
- Animatie **4**: Vliegt onder water met zijn vleugels, zoals het hoort.
- Voorstel: Zo laten na het herstel.
- Omvang: klein

#### `albatross` Albatros

- Tekenfouten:
  - de uitgeslagen vleugel begint met een recht blokje op de rug (`drawAlbatross`)
  - de grijze rugvlek houdt bij de hals op met een rechte verticale rand (`drawAlbatross`)
- Model **4**: Haaksnavel en lange smalle vleugels kloppen.
- Animatie **4**: Rent over het water om op te stijgen. Mooi en waar.
- Voorstel: Zo laten na het herstel.
- Omvang: klein

#### `penguins` Pinguïns

- Tekenfouten:
  - de flipper begint met een recht, hoekig uiteinde op de borst (`drawPenguins`)
  - de gele oorvlek is een hoekig blokje (`drawPenguins`)
  - keert onder water in één beeld van stijgen naar dalen (beeld 666) (`drawPenguins`)
- Model **3**: Een keizerspinguïn heeft een smalle donkere snavel met een oranje streep en donkere poten. Deze heeft een oranje snavel en oranje poten.
- Animatie **4**: Vliegt door het water met een bellenspoor. De flippers slaan goed.
- Voorstel: Snavel en poten in de juiste kleur; dat past ook beter bij de keizerspinguïn.
- Omvang: klein
