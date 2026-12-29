# Evaluatie van alle 146 dieren

Bekeken op 29 december 2026, elk dier apart op zijn bewegingsblad (`python beweging.py <sleutel>`). Maatstaf: de stijlgids bovenaan `src/00-animals.js`.

Cijfers: 5 = uitstekend, 4 = goed, 3 = kan duidelijk beter, 2 = zwak, 1 = fout of onherkenbaar. De cijfers gelden voor fase 1, dus vóór het herstel van de tekenfouten.

- **316 tekenfouten** bij 136 dieren, waarvan **316 hersteld**. Bij 10 dieren is niets gevonden.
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
  - Voorstel: één gedeelde schaduw onder elk dier dat op de bodem loopt of ligt, smal en zacht, en breder en lichter als het dier zweeft. Niet onder dieren die half in het zand zitten (kokkel, wadpier, ingegraven schol) of vastgegroeid zijn (koraal, spons, anemoon). **Opgelost in ronde 1** (`floorShade` in `src/01-basis.js`).
- **Stijf lijf.** Haaien, walvissen en veel vissen kantelen alleen hun staart. Eén gedeelde buiging van het achterlijf verbetert in één keer ongeveer veertig dieren: zijwaarts voor vissen en haaien (de staart wordt smaller en breder), op en neer voor walvissen. **Voor de haaien opgelost in ronde 3** (`tailSway` in `src/01-basis.js`), **voor de walvissen in ronde 4** (`tailBeat` en `flukeAt`).
- **Slakken zonder kruipgolf.** Zeenaaktslakken, zeehaas en wulk schuiven als een geheel.

## Na het herstel (fase 2)

- Alle bladen van alle 146 dieren zijn opnieuw bekeken. Daarbij zijn nog drie fouten gevonden en hersteld: stippen buiten het lijf bij de tuinalen, een verkeerde kleur bij de shiny nabootser en een sprong bij de zeekrait.
- **Niet hersteld:** aalscholver, eidereend, papegaaiduiker en jan-van-gent hebben een losse tekening voor boven en voor onder water, die in één beeld wisselen. Dat vroeg een nieuwe tussenhouding. **Opgelost in ronde 2.**
- Tekentijd van alle dieren samen: van 12,6 naar 13,6 ms. Geen dier werd meer dan ongeveer 0,1 ms zwaarder. De grootste verschillen zitten bij walvishaai, blauwe vinvis, gewone vinvis, orka en zeepaardje.

## Ronde 1: bodem (fase 3)

Alle cijfers hieronder bij de dieren zijn van fase 1. Dit is er in ronde 1 veranderd:

- **Schaduw**: 25 bodemdieren hebben nu dezelfde smalle, zachte schaduw. Hij wordt smaller als het dier omdraait, en breder en lichter als de slijkspringer springt. Geen schaduw onder dieren die half in het zand zitten of vastgegroeid zijn, onder de grondel en de zeewolf in hun hol, en onder krabben in het zeewier van de Sargassozee.
- **Schorpioenvis**: grote kop met brede bek, stekels met huid ertussen, gebandeerde staart en een waaiervin. Komt de duiker dichtbij, dan gaan de stekels en de vin omhoog.
- **Reuzenpissebed**: overlappende platen, zeven poten met een loopgolf, een staartschild. Hij drukt zich plat als hij schrikt.
- **Yetikrab**: van voren gezien, met twee harige armen die elk in een eigen ritme zwaaien.
- **Wulk**: huis met vier windingen, kop en voet uit één stuk. Hij trekt zich terug in zijn huis.
- **Krill**: elk dier met eigen stand, pootjes, sprieten en staart.
- **Garnaal**: gebogen achterlijf met staartwaaier; vlucht met een klap van de staart.
- **Sponzen**: gebogen buizen met rand, poriën en een gedeelde voet; de vaasspons heeft ribbels.
- **Zeekomkommer**: platte buik en een kruipgolf door het lijf.
- **Zee-egel**: spitse stekels die naar het gevaar wijzen.
- **Reuzenschelp**: alleen de schaduw; de tekening is ongemoeid gelaten.

Tekentijd: de reuzenpissebed is het meest gestegen (van 0,05 naar ongeveer 0,14 ms); de andere bewegende dieren hoogstens enkele honderdsten. De sponzen worden in het spel één keer in de achtergrond getekend en kosten daarna niets.

## Ronde 2: zeezoogdieren en vogels (fase 3)

- **Aalscholver, eidereend, papegaaiduiker en jan-van-gent**: drijven en duiken zijn nu één tekening. Lijf, hals en kop strekken zich in ongeveer een kwart seconde uit terwijl de vogel zinkt, en de waterlijn vervaagt mee. Daarmee zijn de laatste vier tekenfouten hersteld.
  - Aalscholver: onder water een lange hals, haaksnavel, oog en twee trappende zwempoten.
  - Eidereend: onder water nu dezelfde vogel als erboven, met zwarte kap, groene nekvlek en witte rug.
  - Jan-van-gent: vouwt zijn vleugels open bij het opvliegen in plaats van in één beeld te wisselen.
- **Zeehond**: opnieuw getekend, met ronde kop, hondensnuit, vlekken en kringen. De achterflippers slaan zijwaarts.
- **Zeeotter**: kop met oor, snuit en snorharen, zichtbare achterpoten. Hij slaat zijn schelp stuk op een steen op zijn buik, eet hem op, poetst zijn wangen (zonder schelp), rolt om en kijkt op als de duiker dichtbij komt.
- **IJsbeer**: ronde achterkant met staartje, dikkere poten en een schaduw onder de buik, in alle vier de tekeningen.
- **Zeekoe**: stompe snuit met plooi en borstels, nagels op de flippers, een lichte buik. Het achterlijf golft mee met de staart.
- **Bruinvis**: lagere, driehoekige rugvin; het achterlijf buigt mee.
- **Beloega**: de buikschaduw volgt het lijf, de kop knikt en het achterlijf buigt mee.

Tekentijd: zeekoe van 0,09 naar 0,19 ms, zeehond van 0,05 naar 0,13 ms; de andere acht ongeveer gelijk.

## Ronde 3: haaien en roggen (fase 3)

- **Gedeelde staartslag**: bij alle haaien en de zaagvis loopt de zijwaartse slag door het achterlijf. Buik, rug, vinnen en patroon buigen mee en de staart wordt smaller en breder. De voshaai gebruikt dezelfde code en is ook nagekeken.
- **Walvishaai**: brede platte kop, richel over de rug, strepen tussen de stippen, tweede rugvin, hoge staart en een trage slag.
- **Hamerhaai**: de hamer staat schuin naar voren, met één oog op de dichtstbijzijnde punt.
- **Luipaardhaai**: zadelvlekken die meebuigen, kleinere rugvinnen.
- **Witte haai**: de staartslag loopt door het achterlijf. De shiny is lichter (koper), zodat hij in donker water opvalt.
- **Witpuntrifhaai**: stompe kop. Witte punten alleen op rugvin en staart; de witte punt op de borstvin is weg.
- **Groenlandse haai**: een heel trage slag.
- **Zaagvis**: platter lijf, brede borstvinnen, twee even grote rugvinnen. De zaag zwaait heen en weer.
- **Vioolrog**: golvende staart met twee rugvinnen.
- **Pijlstaartrog**: rondere schijf met een golf van voor naar achter, ogen met spuitgaten, een kronkelende staart.
- **Manta**: de vleugel houdt tijdens de hele slag zijn breedte en toont bij de opslag de witte onderkant.

Tekentijd, zwaarder: walvishaai van 0,35 naar 0,60 ms (eerst 0,8; daarna vereenvoudigd), zaagvis van 0,11 naar 0,26, hamerhaai van 0,08 naar 0,19, voshaai van 0,08 naar 0,18, witpuntrifhaai van 0,06 naar 0,10, luipaardhaai van 0,02 naar 0,06. Manta en Groenlandse haai zijn lichter geworden; de rest is ongeveer gelijk.

## Ronde 4: grote walvissen, dolfijnen en pinguïns (fase 3)

- **Gedeelde buiging**: bij alle negen walvissen en dolfijnen slaat het achterlijf op en neer. Buik, patroon en rugvin buigen mee en de staart volgt iets later. Moby Dick gebruikt de tekening van de potvis en beweegt dus ook zo.
- **Bultrug**: knobbels los verdeeld over de kop, een gebogen rugvin op een bult.
- **Gewone vinvis**: de kaak is wit als hij naar rechts zwemt en donker als hij naar links zwemt, zoals zijn weetje vertelt. Keelgroeven en een witte buik over de hele lengte.
- **Blauwe vinvis**: brede, vlakke kop met een richel voor het spuitgat, een gebogen bek, lange keelgroeven en onregelmatige vlekken.
- **Potvis**: de smalle onderkaak zakt af en toe open en laat dan zijn tanden zien. Dat gebeurt vanzelf, niet alleen bij een reuzeninktvis.
- **Narwal**: vlekken en buik buigen mee.
- **Zwarte zwaardwalvis**: donkere rugvin met een lichte voorrand. De twee dieren zwemmen verder uit elkaar, want de staart van de voorste lag over de kop van de achterste.
- **Griend**: de groep zwemt iets ruimer, om dezelfde reden.
- **Dolfijnen**: het hele lijf kromt mee met de sprong.
- **Orka**: witte kin, een zichtbaar oog, en buik en flankvlek uit één stuk.
- **Pinguïns**: smalle donkere snavel met een oranje streep, donkere poten en een korte staart.

Tekentijd: blauwe vinvis van 0,20 naar 0,27 ms; de andere negen ongeveer gelijk.

## Ronde 5: rif (fase 3)

- **Zeepaardje**: gebogen hals, ronde buik, geringde romp en een kroontje. De staart loopt dun uit en krult langzaam op en weer af. De verstopte zeepaardjes gebruiken dezelfde tekening.
- **Koraalduivel**: kop met bek, baardje en een spriet boven het oog; een eigen staart, rug- en aarsvin. Elke stekel en vinstraal wuift apart en ze gaan wijd open als de duiker komt.
- **Kogelvis**: zwemt met trillende rug-, aars- en borstvinnen; de buik volgt de rand van het lijf.
- **Lipvis**: halvemaanstaart met roze punten en een ronde staartwortel. Hij roeit met zijn borstvinnen.
- **Schuttersvis**: eigen vorm in plaats van de gewone schoolvis: vlakke rug, spitse kop met omhoog gerichte bek, rugvin ver naar achteren.
- **Grondel**: ademt met kieuwdeksels, waaiert met zijn borstvin en kijkt rond terwijl hij stilzit. De slijkspringer en de grondel bij de pistoolgarnaal doen dit ook.
- **Barracuda**: kop en onderkaak uit één stuk, met tanden; buik-, aars- en borstvinnen erbij, de aarsvin recht onder de tweede rugvin. Het achterlijf slaat mee.
- **Geep**: rug- en aarsvin ver naar achteren, een borstvin, en een golf door het achterlijf.
- **Sargassumvis**: rafelige omtrek, een staart en handjes die een wiersliert vasthouden; hij schudt af en toe met zijn hengeltje.
- **Californische schapenkop**: voorhoofd met bult in één lijn, ronde witte kin; de staart zwaait en de borstvinnen roeien.

Tekentijd: koraalduivel van 0,16 naar 0,29 ms (er zwemt er hooguit één per oceaan), barracuda van 0,03 naar 0,08 ms, schuttersvis van 0,08 naar 0,11 ms, zeepaardje van 0,14 naar 0,17 ms; de andere zes hooguit 0,02 ms verschil.

## Ronde 6: koud, donker en overig (fase 3)

- **Hengelvis**: ronder lijf met lichte rug, rug-, aars- en borstvin, een oog met pupil en een lampje aan de hengel. De onderkaak scharniert: hij ademt met de bek op een kier en spert hem af en toe wijd open.
- **IJsvis**: grote waaiervormige borstvin met stralen waarmee hij waaiert, keelvinnen en een ronde staartwortel.
- **Poolkabeljauw**: slanker, met een diepe vork in de staart en een onderkaak die iets uitsteekt. Het achterlijf slaat mee; dat geldt nu ook voor de gewone kabeljauw.
- **Lantaarnvis en alle scholen**: de staart slaat zijwaarts in plaats van alleen smaller en breder te worden. Gecontroleerd in alle waters.
- **Addervis**: lichter lijf dat in het donker beter te zien is, lange hoektanden, een scharnierende onderkaak en extra vinnen.
- **Nautilus**: schelp met opening, kap, groot oog, trechter en negen armen; hij schommelt bij elke stoot water.
- **Inktvisjes**: mantel met kraag, een aparte kop, en vinnen waar een golf doorheen loopt.
- **Sargassumnaaktslak**: brede, rafelige lobben zoals wierblad; het lijf buigt en de lobben buigen mee.
- **Ribkwal**: kleur en licht lopen vloeiend langs de ribben, met twee slepende vangdraden.
- **Zeeleguaan**: poten met tenen, stompe snuit met bek en neusgat, hogere kam en een diepere staart.

Tekentijd: hengelvis van 0,11 naar 0,19 ms (er zwemt er hooguit één per oceaan), ribkwal van 0,10 naar 0,16 ms (alle ribkwallen samen); de andere hooguit 0,03 ms verschil.

## Voorstel voor verbeterrondes

1. **Bodem** (gedaan, akkoord): gedeelde schaduw voor alle bodemdieren, en de dieren `isopod`, `yeticrab`, `whelk`, `krill`, `shrimp`, `sponges`, `seacucumber`, `clam`, `urchin`, `scorpionfish`.
2. **Zeezoogdieren en vogels** (gedaan, akkoord): `seal`, `otters`, `cormorant`, `eider`, `puffin`, `gannet`, `polarbear`, `manatee`, `porpoise`, `beluga`. De vier duikvogels krijgen een tussenhouding tussen drijven en duiken.
3. **Haaien en roggen** (gedaan, akkoord): gedeelde staartslag, met `whaleshark`, `hammerhead`, `leopardshark`, `greatwhite`, `whitetip`, `greenland`, `sawfish`, `guitarfish`, `ray`, `manta`.
4. **Grote walvissen** (gedaan, akkoord): gedeelde buiging, met `humpback`, `finwhale`, `bluewhale`, `spermwhale`, `narwhal`, `falsekiller`, `pilotwhale`, `dolphins`, `orca`, en de `penguins`.
5. **Rif** (gedaan, akkoord): `seahorse`, `lionfish`, `puffer`, `wrasse`, `archer`, `goby`, `barracuda`, `needlefish`, `sargassumfish`, `sheephead`.
6. **Koud, donker en overig** (gedaan, wacht op akkoord): `angler`, `icefish`, `polarcod`, `lantern`, `viperfish`, `nautilus`, `squid`, `sargslug`, `comb`, `iguana`.

## Alle tekenfouten

Een vinkje betekent: hersteld en in geen enkel beeld meer te zien.

### Vissen van warm, ondiep water

- [x] **Scholen vissen**: buikvlak steekt bij de keel iets buiten het lijf en geeft daar een lichte rand (rif, diepzee, noordzee, mangrove, grot, sargasso, wadden)
- [x] **Scholen vissen**: staart laat in de uiterste slag los van het lijf: er komt een knik en een kier bij de staartwortel (rifvorm, beeld 1905)
- [x] **Scholen vissen**: sargassovorm: rug- en aarsvin hangen achteraan los; tussen vin en staartwortel zie je water
- [x] **Grondel**: smalle kier tussen de tweede rugvin en de rug, in alle standen en ook in het logboek
- [x] **Grondel**: in het hol wordt het lijf met een rechte, schuine rand afgesneden en steken staart en vinnen naast het hol uit (beeld 715, 756, 3734)
- [x] **Mandarijnvis**: kier tussen de tweede rugvin en het lijf, over de hele lengte
- [x] **Mandarijnvis**: dezelfde kier tussen aarsvin en buik
- [x] **Mandarijnvis**: shiny: de borstvin houdt de oude oranje kleur
- [x] **Poetsvisjes**: de zwarte streep loopt over het oog heen en bedekt de onderste helft
- [x] **Clownvis**: de zwarte rand van de staart houdt bij de staartwortel op en steekt in de uiterste slag met twee losse eindjes naast het lijf uit
- [x] **Clownvis**: shiny: de pupil neemt de oranje vinkleur over en lijkt een gekleurde stip
- [x] **Slijkspringer**: kier tussen de tweede rugvin en de rug
- [x] **Slijkspringer**: als hij zijn rugvin opzet blijft de kleine, dichte vin er doorheen zichtbaar: een dubbele vin (beeld 250-310)
- [x] **Slijkspringer**: de opgezette rugvin verschijnt in één beeld, zonder uitvouwen
- [x] **Wimpelvis**: lichte haarlijn tussen de zwarte band en de aarsvin, onder aan het lijf
- [x] **Wimpelvis**: klein sprongetje waar de voorkant van de wimpel op de rug staat: de voet steekt voor de band uit
- [x] **Lipvis**: rug- en aarsvin laten achteraan los van het lijf; bij de staartwortel staan twee puntjes vrij
- [x] **Lipvis**: lichte streep tussen aarsvin en buik aan de voorkant
- [x] **Schuttersvis**: de derde vlek steekt boven de rug uit, over de rugvin heen
- [x] **Schuttersvis**: de rugvin hangt achteraan los van de rug
- [x] **Schuttersvis**: klapt bij het omdraaien in één beeld om
- [x] **Schuttersvis**: shiny: de pupil neemt de blauwe vinkleur over
- [x] **Doktersvis**: inham tussen lijf en staart: de punten van rug- en aarsvin steken vrij uit en daartussen zie je water, in alle standen
- [x] **Doktersvis**: rug- en aarsvin beginnen vooraan met een trapje in de omtrek
- [x] **Trekkersvis**: brede kier tussen rugvin en rug, die groter en kleiner wordt met de golfslag
- [x] **Trekkersvis**: dezelfde kier tussen aarsvin en buik
- [x] **Trekkersvis**: de staart raakt het lijf maar op één punt
- [x] **Trekkersvis**: de blauwe strepen lopen te ver door, tot onder de gele streep
- [x] **Trekkersvis**: bovenaan de zwarte band zit een uitstekende hoek naast de strepen
- [x] **Koffervis**: achter het oog steekt een stip half boven de oogrand uit
- [x] **Koffervis**: shiny: de rug-, aars- en borstvin houden de oude gele kleur
- [x] **Kogelvis**: opgeblazen staan de stekels los van het lijf, vooral linksboven en onderaan; bij het begin van het opblazen zweven er losse stipjes om hem heen
- [x] **Kogelvis**: klapt bij het omdraaien in één beeld om
- [x] **Keizersvis**: water zichtbaar tussen de staartwortel en de punten van rug- en aarsvin
- [x] **Keizersvis**: de donkere band steekt onderaan door de blauwe rand heen en stopt bovenaan er net voor
- [x] **Keizersvis**: gele strepen bij rug en buik worden recht afgesneden en eindigen als hoekige blokjes
- [x] **Tuinalen**: bij het terugtrekken zakt het lijf onder het hol uit en ligt de kop plat op het zand (beeld 3726-3736)
- [x] **Tuinalen**: de kop verdwijnt daarna in één beeld
- [x] **Tuinalen**: het ronde eind van het lijf steekt als een knobbel achter de kop uit
- [x] **Tuinalen**: bij het buigen steken de stippen buiten het lijf
- [x] **Schorpioenvis**: een donkere stip ligt boven de staartwortel half buiten het lijf
- [x] **Schorpioenvis**: de drie achterste rugstekels zweven los boven de rug
- [x] **Schorpioenvis**: de lichte stippen steken onder de buik uit
- [x] **Schorpioenvis**: bij het dreigen steekt de borstvin boven de staartwortel weer uit het lijf (beeld 3736-3800)
- [x] **Schorpioenvis**: shiny: de borstvin houdt de oude roze kleur
- [x] **Koraalduivel**: de baleinen van de borstvin lopen niet gelijk met het vlies: bij de rand komt er een los te staan (beeld 60, 300, 3795)
- [x] **Koraalduivel**: shiny: het vlies van de borstvin en de staart houden de oude roze kleur
- [x] **Steenvis**: de mondlijn steekt rechts net buiten het lijf uit
- [x] **Steenvis**: het tweede oog hangt half naast de kop
- [x] **Papegaaivis**: de staart hangt aan één punt aan een breed achterlijf; erboven en eronder zie je water (alle standen, goed te zien bij beeld 690)
- [x] **Papegaaivis**: de eerste rij schubben ligt half onder de doorschijnende kop en geeft vlekken op de kopnaad
- [x] **Geep**: de groene rugstreep is een rechte lijn die voor en achter boven het lijf uitsteekt
- [x] **Geep**: de staart sluit met een trapje op het lijf aan
- [x] **Murene**: het ronde eind van het lijf steekt als een bult achter de kop uit
- [x] **Murene**: bij het terugtrekken wordt de bovenste vlek met een rechte rand door de kop afgesneden (beeld 35, 3726)
- [x] **Barracuda**: de kaken sluiten met een trapje op de kop aan, boven en onder
- [x] **Barracuda**: shiny: klapt bij het omdraaien in één beeld om
- [x] **Tandbaars**: bij het poetsen is de open bek een zwarte bal die voor de snuit uitsteekt (beeld 938, 1058, 1080)
- [x] **Tandbaars**: klapt bij het omdraaien in één beeld om
- [x] **Tandbaars**: de borstvin heeft dezelfde kleur als de vlekken en vloeit samen met een vlek

### Vissen van de open oceaan

- [x] **Sargassumvis**: een van de donkere vlekken ligt half achter het oog en ziet eruit als een schaduw
- [x] **Sargassumvis**: langs de voorkant loopt een halve omtreklijn, dwars over de huidflapjes heen, die onderaan zomaar ophoudt
- [x] **Sargassumvis**: de bek steekt over die lijn heen net buiten de kop
- [x] **Vliegende vis**: de vleugel klapt in één beeld dicht als hij het water raakt (beeld 212-215) en het lijf verspringt dan in hoek
- [x] **Vliegende vis**: shiny: de vleugel houdt de oude blauwe kleur
- [x] **Tonijn**: het lichte buikvlak stopt boven de buiklijn, zodat onder de buik een donkere rand overblijft
- [x] **Tonijn**: shiny: klapt bij het omdraaien in één beeld om
- [x] **Zeilvis**: de achterste baleinen steken door de rand van het zeil naar buiten; de laatste ligt er helemaal naast
- [x] **Zeilvis**: vooraan laat het zeil los van de kop: er zit een kier onder de voorste punt
- [x] **Zeilvis**: de stippen op het zeil liggen op de lijnen en onderaan half op de rand
- [x] **Marlijn**: vooraan zit een kier tussen de rugvin en de nek
- [x] **Marlijn**: de lichte strepen lopen te ver door: bovenaan in de rugvin en onderaan over de buik
- [x] **Marlijn**: shiny: klapt bij het omdraaien in één beeld om
- [x] **Maanvis**: rug- en aarsvin kantelen los van het lijf: in de uiterste stand zit er een kier aan de voet (beeld 303, 320)
- [x] **Maanvis**: bij de achterrand zit een wit hoekje tussen vin, staartrand en lijf

### Vissen van koele zeeën

- [x] **Garibaldi**: bij de staartwortel zit een wit puntje tussen vin en lijf
- [x] **Garibaldi**: de mondlijn steekt buiten de snuit uit
- [x] **Californische schapenkop**: kier tussen rugvin en rug
- [x] **Californische schapenkop**: de punt van de aarsvin hangt los bij de staartwortel
- [x] **Californische schapenkop**: als hij zijn tanden laat zien, steken ze als losse witte puntjes voor de snuit uit (beeld 3726-3800)
- [x] **Californische schapenkop**: de bult op de kop loopt over de rode band heen en geeft daar een hap uit de rand
- [x] **Zandspieringen**: kier tussen de rugvin en de rug
- [x] **Zandspieringen**: de onderkaak zit als een los haakje voor de kop
- [x] **Haring**: langs de rug loopt een dun licht randje boven de donkere rugstreep
- [x] **Haring**: shiny: de school klapt bij het omdraaien in één beeld om
- [x] **Schol**: het zandlaagje over de liggende schol loopt achteraan als een punt door de staart heen
- [x] **Puitaal**: het achterlijf is door de steen heen te zien, naast de donkere opening (beeld 24-120)
- [x] **Kabeljauw**: kier tussen het lijf en de tweede en derde rugvin en de beide aarsvinnen
- [x] **Kabeljauw**: de staart sluit met rechte hoeken op het lijf aan
- [x] **Kabeljauw**: de lichte zijstreep houdt voor de kieuw plotseling op, met een half afgedekte vlek erachter
- [x] **Zeewolf**: kier tussen rugvin en rug, zichtbaar in de opening van het hol
- [x] **Zeewolf**: bij het dreigen staan de ondertanden los onder de kaak (beeld 3734-3856)

### Vissen van koud of donker water

- [x] **IJsvis**: kier tussen de tweede rugvin en de rug
- [x] **IJsvis**: de doorschijnende borstvin steekt boven de rug uit en ligt dan over de rugvin (beeld 220-310, 571)
- [x] **IJsvis**: de mondlijn komt net buiten de snuit
- [x] **Poolkabeljauw**: kier tussen het lijf en de tweede en derde rugvin en de beide aarsvinnen
- [x] **Poolkabeljauw**: de kindraad hangt los onder de kin
- [x] **Blinde grotvis**: rugvin laat in de golf los van de rug: brede witte kier (beeld 210, 451)
- [x] **Blinde grotvis**: dezelfde kier bij de aarsvin
- [x] **Blinde grotvis**: waar de doorschijnende staart onder het lijf ligt ontstaan donkere vlekjes door dubbele overlap
- [x] **Blinde grotvis**: een stip op de kop ligt half buiten de omtrek
- [x] **Lantaarnvis**: shiny: het oogwit, de kieuwboog en de borstvin ontbreken, terwijl de gewone vis ze heeft
- [x] **Lantaarnvis**: de staart knikt in de uiterste slag los bij de staartwortel
- [x] **Bijlvisjes**: de staart sluit met een trapje op de staartwortel aan
- [x] **Addervis**: de voorste tand hangt los voor de snuit
- [x] **Addervis**: met dichte bek komen de tanden nergens vandaan: ze liggen als losse haken over de kop
- [x] **Addervis**: tussen lijf en staart zit een inham
- [x] **Hengelvis**: de hengel staat los van de kop: een smalle kier aan de voet
- [x] **Hengelvis**: de achterste tand steekt voorbij de mondhoek op de wang
- [x] **Pelikaanaal**: onder de kop zit een trapje: het lijf begint lager dan de keel (alle beelden)
- [x] **Pelikaanaal**: de lichte rand van de keelzak eindigt met een recht afgesneden hoek op de kop
- [x] **Driepootvis**: tussen staart, staartwortel en achterste poot zit een kiertje
- [x] **Driepootvis**: de mondlijn komt net buiten de snuit
- [x] **Driepootvis**: de buikvlek hangt onder de buiklijn uit
- [x] **Coelacant**: de vlezige vinnen beginnen met een rechte, hoekige rand die op of net naast het lijf ligt
- [x] **Coelacant**: de mondlijn komt buiten de snuit
- [x] **Coelacant**: de staart sluit met een rechte rand en een trapje aan
- [x] **Coelacant**: shiny: draait in één beeld om

### Zeepaardjes en zeedraken

- [x] **Zeepaardje**: kier tussen de rugvin en de rug
- [x] **Zeepaardje**: de donkere ringen steken buiten het lijf uit
- [x] **Zeepaardje**: de vinstralen steken buiten de rugvin uit
- [x] **Zeepaardje**: het lijf en de krulstaart bestaan uit hoekige stukken met bobbels op de overgangen
- [x] **Bladzeedraak**: het lijf heeft trapjes langs de rand op de overgangen tussen de dikten

### Haaien

- [x] **Witpuntrifhaai**: de witte staartpunt is een los rondje dat naast de punt hangt
- [x] **Witpuntrifhaai**: de witte punt van de rugvin vult de vinpunt niet: langs de voorrand blijft een grijs randje
- [x] **Witpuntrifhaai**: dezelfde fout bij de borstvin
- [x] **Witpuntrifhaai**: shiny: draait in één beeld om
- [x] **Hamerhaai**: de donkere voorrand van de hamer steekt als los lijntje buiten de kop uit
- [x] **Hamerhaai**: de buikstreep houdt met een rechte snede op vóór de kop
- [x] **Hamerhaai**: de rugvin heeft achteraan een trapje bij de rug
- [x] **Walvishaai**: kier tussen rugvin en rug
- [x] **Walvishaai**: de buikvlek is een losse ovaal die onder het lijf uitsteekt en midden op de kop ophoudt
- [x] **Walvishaai**: de bek steekt voorbij de snuit
- [x] **Walvishaai**: logboekplaatje: de staart is afgesneden
- [x] **Walvishaai**: enkele stippen op de rug vallen half over de rand
- [x] **Luipaardhaai**: de grote vlekken steken als bolletjes boven de ruglijn uit
- [x] **Luipaardhaai**: een vlek ligt half over de kieuwen
- [x] **Voshaai**: aan de voet van de lange staart steekt een losse punt uit
- [x] **Voshaai**: shiny: draait in één beeld om
- [x] **Witte haai**: de witte buik eindigt bij de staart met een recht afgesneden stompje
- [x] **Witte haai**: shiny: draait in één beeld om
- [x] **Groenlandse haai**: kier tussen de eerste rugvin en de rug
- [x] **Groenlandse haai**: de buikkleur eindigt bij de staart met een rechte rand die uitsteekt
- [x] **Groenlandse haai**: een vlek ligt over de eerste kieuwspleet
- [x] **Groenlandse haai**: shiny: draait in één beeld om

### Roggen

- [x] **Sidderrog**: de lichte vlek op het lijf ligt half doorschijnend over de donkere vlekken
- [x] **Sidderrog**: naad tussen staartsteel en staartvin
- [x] **Pijlstaartrog**: een vlek ligt over het oog
- [x] **Pijlstaartrog**: een vlek valt over de achterrand van de schijf
- [x] **Pijlstaartrog**: shiny: de ogen en de stekel houden de oude kleur
- [x] **Pijlstaartrog**: logboekplaatje: de schaduw is onderaan recht afgesneden
- [x] **Vioolrog**: kier tussen de buikvinnen en de staart, wisselend onder en boven (beeld 210, 3946)
- [x] **Vioolrog**: de staart staat los op één punt en de stam eindigt recht
- [x] **Vioolrog**: stippen liggen half buiten de staart
- [x] **Adelaarsrog**: stippen steken half buiten vleugel en rug uit
- [x] **Adelaarsrog**: de lichte vleugelrand ligt als een los, verschoven vlak achter de voorste vleugel
- [x] **Zaagvis**: de zaag heeft waar hij in de kop overgaat een zichtbaar vlakje van een andere kleur
- [x] **Zaagvis**: shiny: draait in één beeld om
- [x] **Manta**: de witte schoudervlek heeft halverwege de slag scherpe hoeken en ligt los op de rug (beeld 150-360, 1020)
- [x] **Manta**: de vleugel valt halverwege de slag samen tot twee bobbels over de buik (beeld 255, 1026)
- [x] **Manta**: de verre vleugel schijnt als dubbele rand door
- [x] **Manta**: de koplappen staan los van de kop
- [x] **Manta**: shiny: de kieuwspleten en het oog vallen weg tegen het zwart

### Inktvissen

- [x] **Octopus**: bij het omdraaien klapt de kop in één beeld naar de andere kant (beeld 811, 2661)
- [x] **Kokosnootoctopus**: de punten van de armen vallen uit elkaar in losse bolletjes
- [x] **Kokosnootoctopus**: bij gevaar verandert hij in één beeld in een dichte noot (beeld 3726)
- [x] **Kokosnootoctopus**: dichte noot: de strepen steken buiten de rand uit
- [x] **Mimicoctopus**: tussen de armen en het lijf zitten kiertjes en een losse donkere hoek
- [x] **Mimicoctopus**: logboekplaatje: de onderste armen zijn afgesneden
- [x] **Mimicoctopus**: van goud naar octopus gaat in één beeld, waarbij de armen meteen buiten de kist steken (beeld 180-183)
- [x] **Mimicoctopus**: de shiny wordt tijdens het verkleuren even blauwgroen
- [x] **Zeekat**: de vinzoom is hoekig in plaats van golvend
- [x] **Zeekat**: de kop zit met een rechte rand op het lijf: een trapje boven en onder
- [x] **Zeekat**: als hij bleek wordt van schrik houden kop en vinzoom hun oude kleur (beeld 3720-3765)
- [x] **Inktvisjes**: de buitenste armen beginnen als losse stompjes boven en onder de kop
- [x] **Inktvisjes**: bij het keren springt de stand in enkele beelden ruim 20 graden (beeld 1130-1135)
- [x] **Nautilus**: draait in één beeld om (beeld 3116)
- [x] **Nautilus**: de strepen houden op in een kluwen bobbels onder de spiraallijn
- [x] **Vampierinktvis**: het vlies tussen de armen sluit bij de buitenste armen niet aan: witte kieren
- [x] **Vampierinktvis**: donkere driehoekjes steken onder de kop uit
- [x] **Dumbo-octopus**: het vlies heeft vierkante schouders die los achter de kop uitsteken
- [x] **Reuzeninktvis**: tussen kop en mantel zit een trapje
- [x] **Reuzeninktvis**: shiny: draait in één beeld om
- [x] **Reuzeninktvis**: logboekplaatje: staartvin en vangarmen zijn afgesneden

### Schelpen en slakken

- [x] **Zeenaaktslak**: de streepjes op de voelsprieten steken aan één kant uit
- [x] **Blauwe zeedraak**: de donkere rugstreep is bij de staart breder dan het lijf en steekt eronder en erboven uit
- [x] **Sargassumnaaktslak**: de lapjes op de rug staan op één punt en laten bij een bocht een kier vrij (beeld 3746, 4225)
- [x] **Sargassumnaaktslak**: gebogen: de stippen buigen niet mee en vallen over de rand
- [x] **Zeehaas**: de oren zijn onderaan recht afgesneden en staan op de kop in plaats van erin
- [x] **Wulk**: de donkere top van het huis is een hoekig vlak dat halverwege ophoudt
- [x] **Wulk**: ribben lopen kruislings over elkaar en steken onder dat vlak uit
- [x] **Wulk**: de voelsprieten zitten aan de voet, zonder kop
- [x] **Reuzenschelp**: de ribben steken bij de buitenrand buiten de schelp uit

### Schaaldieren en degenkrab

- [x] **Pistoolgarnaal en wachtersgrondel**: tussen de grote rugvin van de grondel en zijn rug zit een lichte kier
- [x] **Pistoolgarnaal en wachtersgrondel**: de lichte punt van de schaar zit scheef en steekt buiten de schaar uit
- [x] **Bidsprinkhaankreeft**: de drie voorste looppoten hangen los onder het lijf
- [x] **Heremietkreeft**: de donkere opening steekt buiten de schelp uit
- [x] **Heremietkreeft**: de donkere naden tussen de windingen steken buiten de schelp uit
- [x] **Heremietkreeft**: weggekropen: twee poten blijven nog even als losse stokjes staan (beeld 3724)
- [x] **Krab**: vormen met donkere schaarpunten: de kleurgrens blijft vlak liggen als de schaar draait
- [x] **Strandkrab**: de donkere schaarpunt is een los driehoekje dat over de rand hangt
- [x] **Garnalen**: de staart raakt het lijf maar op één punt
- [x] **Kreeft**: het oog zweeft los boven de kop
- [x] **Kreeft**: het achterlijf begint met een rechte rand die boven het schild uitsteekt
- [x] **Kreeft**: de scharen zijn aan de achterkant recht afgesneden, met scherpe hoeken
- [x] **Remipede**: donkere randen waar de doorzichtige segmenten over elkaar vallen
- [x] **Yetikrab**: bij schrik zakken de armen door de bodem (beeld 3734-3800)
- [x] **Yetikrab**: de haren beginnen als losse bos op het lijf, voor de schouder
- [x] **Reuzenpissebed**: van de poten is alleen soms een puntje bij de staart te zien
- [x] **Reuzenpissebed**: de voorste streep loopt door het oog
- [x] **Japanse reuzenkrab**: logboekplaatje: de buitenste poten zijn aan beide kanten afgesneden

### Zeesterren en zee-egels

- [x] **Zeester**: diepzeevorm: de dwarsstekels van buurarmen raken elkaar en vormen een ring om het midden
- [x] **Zeester**: de lichte glans hangt half buiten de donkere bobbels
- [x] **Zeester**: logboekplaatje: de onderste armen zijn recht afgesneden
- [x] **Slangster**: de armen zijn hoekig geknikt in plaats van gebogen
- [x] **Slangster**: logboekplaatje: de voorste armen zijn afgesneden
- [x] **Haarster**: het rode lijfje is er niet als hij zit en verschijnt ineens bij het opstijgen (beeld 1561)
- [x] **Zee-egel**: logboekplaatje: de onderkant is recht afgesneden
- [x] **Zanddollar**: bij het ingraven verdwijnt de onderrand in één beeld (beeld 2731)
- [x] **Zanddollar**: logboekplaatje: de onderrand is afgesneden
- [x] **Zeekomkommer**: bij het samentrekken worden ook de bobbels en tentakels platgedrukt (beeld 3745)

### Wormen

- [x] **Kerstboomwormpjes**: de lichte haartjes staan los van de takken en steken er schots en scheef buiten
- [x] **Wadpier**: de ringen draaien niet mee met de worm en steken er links buiten (beeld 295-310)

### Kwallen

- [x] **Omgekeerde kwal**: de rand van het klokscherm is een hoekige veelhoek
- [x] **Omgekeerde kwal**: logboekplaatje: de onderrand is afgesneden

### Koralen, anemonen en sponzen

- [x] **Koraaltuin**: de groeven van het hersenkoraal steken onder de rand uit
- [x] **Koraaltuin**: de voet van het rode koraal steekt als een bolletje onder zijn buurman uit
- [x] **Koraaltuin**: buiskoraal: de donkere openingen zijn half afgedekt door de buis ernaast, waardoor er losse vlekken overblijven
- [x] **Anemoon**: logboekplaatje: de voet is onderaan afgesneden
- [x] **Sponzen**: logboekplaatje: de ringen van de vaasspons steken aan beide kanten uit
- [x] **Zakpijp**: waar twee zakjes over elkaar vallen ontstaat een donkere naad
- [x] **Zakpijp**: de onderkant van de zakjes is door de wortel heen te zien als een recht blokje

### Reptielen

- [x] **Zeeschildpad**: voor- en achterpoot beginnen met een recht, hoekig uiteinde dat over het schild ligt
- [x] **Karetschildpad**: de voorpoot begint met een rechte, geel omlijnde bovenkant
- [x] **Onechte karetschildpad**: de lichte waterlijn steekt achter de staart uit en houdt vóór de kop ineens op
- [x] **Onechte karetschildpad**: de lichte keelvlek begint met een rechte verticale rand
- [x] **Onechte karetschildpad**: de voorpoot begint met een rechte, hoekige bovenkant
- [x] **Lederschildpad**: de rijen stippen lopen bij de staart over de rand en worden half afgesneden
- [x] **Zeekrait**: opgerold: de banden kruisen elkaar en worden streepjes die buiten het lijf steken (beeld 382-1233)
- [x] **Zeekrait**: de banden steken een beetje buiten het lijf uit
- [x] **Zeekrait**: de gele snuit is een los ovaal dat voor de kop hangt
- [x] **Zeekrait**: springt in één beeld naar een andere plek als hij gaat kruipen of zoeken (beeld 746 en 3800)
- [x] **Geelbuikzeeslang**: onder de kop houdt de gele buik op met een trapje
- [x] **Geelbuikzeeslang**: het staartblad is een losse schijf die niet aansluit op het lijf
- [x] **Zeeleguaan**: twee stekels zweven los boven de nek
- [x] **Zeeleguaan**: de poten zijn hoekig en beginnen recht afgesneden onder het lijf
- [x] **Zeeleguaan**: shiny: het rode oog valt weg tegen de rode kop
- [x] **Zeekrokodil**: de rugstekels vormen een trapje met een lichte kier waar de staart begint
- [x] **Zeekrokodil**: de lichte buik begint achteraan met een rechte verticale rand
- [x] **Zeekrokodil**: logboekplaatje: staart en snuit zijn afgesneden

### Walvissen en dolfijnen

- [x] **Bruinvis**: de rugvin zweeft boven de rug, met een lichte kier in elk beeld
- [x] **Dolfijnen**: het omdraaien gebeurt in één beeld, zonder draai (beeld 1061)
- [x] **Zwarte zwaardwalvis**: de rugvin zweeft boven de rug, met een lichte kier
- [x] **Zwarte zwaardwalvis**: de lichte buikvlek begint en eindigt met een schuine, rechte rand
- [x] **Griend**: er loopt een dunne lichte naad tussen rugvin en rug
- [x] **Griend**: de lichte zadelvlek en de keelvlek eindigen met een rechte rand
- [x] **Orka**: de rugvin zweeft boven de rug, met een lichte kier
- [x] **Orka**: de grijze zadelvlek steekt boven de rug uit en eindigt schuin afgesneden
- [x] **Orka**: de witte flankvlek sluit met een zaagtandje aan op de witte buik
- [x] **Orka**: de voorvin begint met een hoekige punt op de witte buik
- [x] **Beluga**: de donkere buikvlek steekt achteraan onder het lijf uit
- [x] **Beluga**: vóór de buikvlek zit een uitstulping van een half bedekte vin
- [x] **Narwal**: het oog valt half over een vlek
- [x] **Narwal**: de slagtand begint als een rond uiteinde bovenop de kop
- [x] **Potvis**: het blaasgat steekt als een zwart haakje boven de kop uit
- [x] **Potvis**: bij de staart zit een hoekig trapje tussen lijf en staartvin
- [x] **Potvis**: de lichte onderkaak steekt achteraan uit met een rond uiteinde
- [x] **Bultrug**: de lange borstvin begint met een recht, hoekig blok op de borst
- [x] **Bultrug**: de keelgroeven beginnen achteraan met een rechte verticale rand
- [x] **Bultrug**: er loopt een lichte naad tussen rugvin en rug, en de rugvin is achteraan recht afgesneden
- [x] **Gewone vinvis**: de keelgroeven steken onder het lijf uit als een blokje losse strepen
- [x] **Gewone vinvis**: de rugvin is achteraan recht afgesneden
- [x] **Gewone vinvis**: logboekplaatje: de staart is afgesneden
- [x] **Blauwe vinvis**: de keelgroeven steken onder het lijf uit als een blokje losse strepen
- [x] **Blauwe vinvis**: lichte vlekken steken bij de rug en vóór de rugvin buiten het lijf uit
- [x] **Blauwe vinvis**: tussen rugvin en rug zit een lichte kier en de vin is recht afgesneden
- [x] **Blauwe vinvis**: logboekplaatje: de staart is afgesneden

### Andere zeezoogdieren

- [x] **Doejong**: de lichte snuit begint met een rechte rand over de kop en sluit niet aan op de lichte buik
- [x] **Lamantijn**: twee van de drie littekens steken buiten de groene algenvlek, het achterste is half afgedekt
- [x] **Zeeleeuw**: de neus is wit in plaats van donker, omdat hij de kleur van het lichtpuntje in het oog houdt
- [x] **Zeeleeuw**: de achterflippers beginnen met een recht blokje naast het lijf
- [x] **Zeehond**: de V van de neus steekt als een los haakje buiten de snuit
- [x] **Zeehond**: logboekplaatje: staart en snorharen zijn afgesneden
- [x] **Zeehond**: de voorflipper heeft de kleur van het lijf en dekt stippen half af
- [x] **Grijze zeehond**: logboekplaatje: de staart is afgesneden
- [x] **Weddellzeehond**: één lichte vlek valt over de buik heen en krijgt daar een andere kleur
- [x] **Luipaardrob**: de neus is wit in plaats van donker, omdat hij de kleur van het lichtpuntje in het oog houdt
- [x] **Luipaardrob**: de voorflipper begint met een rechte, hoekige bovenkant op de buik
- [x] **Luipaardrob**: springt in één beeld omlaag na het gapen (beeld 1846)
- [x] **Walrus**: boven water: de lichte waterlijn loopt over de snuit en stopt halverwege het lijf
- [x] **Walrus**: het lijf is bij de staart hoekig afgesneden
- [x] **Walrus**: logboekplaatje: de staart is afgesneden
- [x] **IJsbeer**: bij klimmen en springen is de neus wit in plaats van zwart
- [x] **IJsbeer**: bij springen en opduiken heeft het oor geen binnenkant, daarbuiten wel
- [x] **IJsbeer**: bij het bovenkomen klapt hij in één beeld van rechtop naar plat (beeld 1370-1379)

### Zeevogels

- [x] **Pelikaan**: in slaapstand en bij het scheppen zit er een hoekige knik waar de hals op het lijf komt
- [x] **Pelikaan**: de keelzak begint met een rechte rand die buiten de kop steekt
- [x] **Aalscholver**: bij het drogen steekt de hals als een donkere stomp over het lijf tot onder de waterlijn
- [x] **Aalscholver**: onder water ontbreekt het oog
- [x] **Aalscholver**: gaat in één beeld van duiken naar stijgen (beeld 326)
- [x] **Aalscholver**: wisselt in één beeld tussen de drijvende en de duikende tekening; er is geen tussenhouding
- [x] **Eidereend**: onder water ontbreken het oog en de groene nekvlek
- [x] **Eidereend**: springt in één beeld van plaats als hij bovenkomt (beeld 3810)
- [x] **Eidereend**: de kop knikt in één beeld om bij het duiken en stijgen (beeld 280)
- [x] **Eidereend**: wisselt in één beeld tussen de drijvende en de duikende tekening; er is geen tussenhouding
- [x] **Jan-van-gent**: in vlucht steekt de staart als een los driehoekje onder de vleugel uit
- [x] **Jan-van-gent**: de donkere vleugelpunt begint op het water met een rechte rand die buiten het lijf steekt
- [x] **Jan-van-gent**: wisselt in één beeld tussen de drijvende en de duikende tekening; er is geen tussenhouding
- [x] **Papegaaiduiker**: bij het klapperen zweven de vleugels los boven de rug (beeld 792 en 2520)
- [x] **Papegaaiduiker**: gaat in één beeld van duiken naar stijgen (beeld 1931)
- [x] **Papegaaiduiker**: wisselt in één beeld tussen de drijvende en de duikende tekening; er is geen tussenhouding
- [x] **Albatros**: de uitgeslagen vleugel begint met een recht blokje op de rug
- [x] **Albatros**: de grijze rugvlek houdt bij de hals op met een rechte verticale rand
- [x] **Pinguïns**: de flipper begint met een recht, hoekig uiteinde op de borst
- [x] **Pinguïns**: de gele oorvlek is een hoekig blokje
- [x] **Pinguïns**: keert onder water in één beeld van stijgen naar dalen (beeld 666)

## Per dier

### Vissen van warm, ondiep water

#### `fish` Scholen vissen

- Tekenfouten:
  - buikvlak steekt bij de keel iets buiten het lijf en geeft daar een lichte rand (rif, diepzee, noordzee, mangrove, grot, sargasso, wadden) (`drawFishForm`) – hersteld
  - staart laat in de uiterste slag los van het lijf: er komt een knik en een kier bij de staartwortel (rifvorm, beeld 1905) (`drawFishForm`) – hersteld
  - sargassovorm: rug- en aarsvin hangen achteraan los; tussen vin en staartwortel zie je water (`drawFishForm`, `FISH_FORMS`) – hersteld
- Model **4**: Elke vorm per water is goed te onderscheiden; ogen, kieuwboog en lichte buik kloppen. De staartwortel is een rechte, harde kant.
- Animatie **3**: Vloeiende slag en de school beweegt niet gelijk op. De staart kantelt alleen op en neer om een scharnier; een vis slaat zijwaarts, van opzij zie je hem dan smaller en breder worden.
- Voorstel: Staart zijwaarts laten slaan (verkorten in plaats van kantelen) en het achterlijf licht laten meegolven.
- Omvang: middel

#### `goby` Grondel

- Tekenfouten:
  - smalle kier tussen de tweede rugvin en de rug, in alle standen en ook in het logboek (`drawGobyShape`) – hersteld
  - in het hol wordt het lijf met een rechte, schuine rand afgesneden en steken staart en vinnen naast het hol uit (beeld 715, 756, 3734) (`drawGoby`) – hersteld
- Model **3**: Herkenbaar als grondel, maar op ware grootte heel klein.
- Animatie **3**: Zit, kijkt en schiet weg bij gevaar; dat past bij het dier. Zittend beweegt er weinig.
- Voorstel: Kieuwen en borstvin laten ademen als hij zit.
- Omvang: klein

#### `mandarinfish` Mandarijnvis

- Tekenfouten:
  - kier tussen de tweede rugvin en het lijf, over de hele lengte (`drawMandarin`) – hersteld
  - dezelfde kier tussen aarsvin en buik (`drawMandarin`) – hersteld
  - shiny: de borstvin houdt de oude oranje kleur (`drawMandarin`, `pal`) – hersteld
- Model **4**: Direct herkenbaar aan blauw met oranje golflijnen. De eerste rugvin staat als een los bultje met een kaarsrechte onderkant op de rug.
- Animatie **3**: De rugvin gaat op en neer en de borstvin waaiert, dat is goed gezien. De staart kantelt op en neer.
- Voorstel: Borstvinnen sneller laten trillen (hij zweeft daarop) en de staart rustiger maken.
- Omvang: klein

#### `cleaners` Poetsvisjes

- Tekenfouten:
  - de zwarte streep loopt over het oog heen en bedekt de onderste helft (`drawCleaner`) – hersteld
- Model **4**: Blauw met een zwarte streep is precies goed. Vinnen en staart zijn in donker water nauwelijks te zien.
- Animatie **3**: Ze draaien rondjes om hun plek en staan daarbij vaak recht omhoog of omlaag; echte poetsvisjes dansen op en neer voor hun klant.
- Voorstel: Minder steile standen en een golvend dansje boven het station.
- Omvang: klein

#### `clown` Clownvis

- Tekenfouten:
  - de zwarte rand van de staart houdt bij de staartwortel op en steekt in de uiterste slag met twee losse eindjes naast het lijf uit (`drawFishShape`) – hersteld
  - shiny: de pupil neemt de oranje vinkleur over en lijkt een gekleurde stip (`drawFishShape`) – hersteld
- Model **4**: Heel herkenbaar: drie witte banden met zwarte rand. Rond het lijf zelf loopt geen rand en rond de vinnen wel.
- Animatie **4**: Speelt dicht bij de anemoon, met zijn tweeën en niet gelijk. Goed.
- Voorstel: Zo laten na het herstel.
- Omvang: klein

#### `mudskipper` Slijkspringer

- Tekenfouten:
  - kier tussen de tweede rugvin en de rug (`drawMudskipper`) – hersteld
  - als hij zijn rugvin opzet blijft de kleine, dichte vin er doorheen zichtbaar: een dubbele vin (beeld 250-310) (`drawMudskipper`) – hersteld
  - de opgezette rugvin verschijnt in één beeld, zonder uitvouwen (`drawMudskipper`) – hersteld
- Model **4**: Ogen boven op de kop, blauwe stippen en vinnen als armpjes: goed getroffen.
- Animatie **4**: Hij springt en pronkt met zijn vin. De sprong begint en eindigt met een ruk omdat het lijf ineens schuin staat.
- Voorstel: De hoek van het lijf in de sprong laten in- en uitlopen.
- Omvang: klein

#### `moorish` Wimpelvis

- Tekenfouten:
  - lichte haarlijn tussen de zwarte band en de aarsvin, onder aan het lijf (`drawMoorish`) – hersteld
  - klein sprongetje waar de voorkant van de wimpel op de rug staat: de voet steekt voor de band uit (`drawMoorish`) – hersteld
- Model **4**: Wimpel, banden, gele snuit: meteen te herkennen.
- Animatie **3**: Alleen de staart en een klein beetje de wimpel bewegen; de lange wimpel hoort na te slepen.
- Voorstel: De wimpel laten golven en naslepen, vooral bij het omdraaien.
- Omvang: klein

#### `wrasse` Lipvis

- Tekenfouten:
  - rug- en aarsvin laten achteraan los van het lijf; bij de staartwortel staan twee puntjes vrij (`drawWrasse`) – hersteld
  - lichte streep tussen aarsvin en buik aan de voorkant (`drawWrasse`) – hersteld
- Model **3**: Kleuren zijn goed voor Thalassoma, maar het lijf is een sigaar met een recht afgehakte achterkant en de staart is effen geel zonder de halvemaanvorm waar de soort naar heet.
- Animatie **3**: Een lipvis roeit met zijn borstvinnen. Hier doet de staart het meeste en is de borstvin een vlek die draait.
- Voorstel: Staartwortel afronden, staart sikkelvormig, en laten zwemmen met slaande borstvinnen.
- Omvang: middel

#### `archer` Schuttersvis

- Tekenfouten:
  - de derde vlek steekt boven de rug uit, over de rugvin heen (`drawArcher`) – hersteld
  - de rugvin hangt achteraan los van de rug (`drawFishShape`) – hersteld
  - klapt bij het omdraaien in één beeld om (`drawArcher`) – hersteld
  - shiny: de pupil neemt de blauwe vinkleur over (`drawFishShape`) – hersteld
- Model **3**: Leesbaar, maar het is de gewone schoolvis met drie ovalen. Een schuttersvis (Toxotes jaculatrix) heeft een spitse kop met platte bovenkant en de rugvin ver naar achteren.
- Animatie **3**: Hangt onder het oppervlak en richt zich op de duiker, dat is leuk. Verder beweegt alleen de staart.
- Voorstel: Eigen vorm tekenen: platte rug, spitse bek omhoog, rugvin achteraan.
- Omvang: middel

#### `surgeonfish` Doktersvis

- Tekenfouten:
  - inham tussen lijf en staart: de punten van rug- en aarsvin steken vrij uit en daartussen zie je water, in alle standen (`drawSurgeon`) – hersteld
  - rug- en aarsvin beginnen vooraan met een trapje in de omtrek (`drawSurgeon`) – hersteld
- Model **4**: Het zwarte palet en de gele staart maken hem meteen herkenbaar. De borstvin is een harde driehoek.
- Animatie **3**: Rustige slag. Doktersvissen roeien vooral met de borstvinnen; die beweegt hier nauwelijks.
- Voorstel: Borstvin afronden en echt laten slaan.
- Omvang: klein

#### `triggerfish` Trekkersvis

- Tekenfouten:
  - brede kier tussen rugvin en rug, die groter en kleiner wordt met de golfslag (`drawTrigger`) – hersteld
  - dezelfde kier tussen aarsvin en buik (`drawTrigger`) – hersteld
  - de staart raakt het lijf maar op één punt (`drawTrigger`) – hersteld
  - de blauwe strepen lopen te ver door, tot onder de gele streep (`drawTrigger`) – hersteld
  - bovenaan de zwarte band zit een uitstekende hoek naast de strepen (`drawTrigger`) – hersteld
- Model **4**: Rijk patroon dat klopt met de Picassotrekkervis.
- Animatie **3**: Rug- en aarsvin golven, precies zoals een trekkervis zwemt. De staart hoort daarbij bijna stil te staan.
- Voorstel: Staart rustiger, de golf door de vinnen laten lopen.
- Omvang: klein

#### `boxfish` Koffervis

- Tekenfouten:
  - achter het oog steekt een stip half boven de oogrand uit (`drawBoxfish`) – hersteld
  - shiny: de rug-, aars- en borstvin houden de oude gele kleur (`drawBoxfish`, `pal`) – hersteld
- Model **4**: Een echte koffer, meteen herkenbaar. De stippen staan in een strak rooster.
- Animatie **4**: Lijf stijf, vinnen en staart snel: zo zwemt een koffervis.
- Voorstel: Zo laten; eventueel stippen wat vrijer plaatsen.
- Omvang: klein

#### `puffer` Kogelvis

- Tekenfouten:
  - opgeblazen staan de stekels los van het lijf, vooral linksboven en onderaan; bij het begin van het opblazen zweven er losse stipjes om hem heen (`drawPuffer`) – hersteld
  - klapt bij het omdraaien in één beeld om (`drawPuffer`) – hersteld
- Model **3**: Vriendelijk en herkenbaar, maar de buik is een halve maan met een rechte bovenkant die niet bij de rand aansluit, en de staart is een kale driehoek.
- Animatie **3**: Het opblazen is leuk en vloeiend. Een kogelvis zwemt met trillende rug- en borstvinnen; er is geen rugvin.
- Voorstel: Rug- en aarsvin toevoegen die trillen, buik laten aansluiten op de omtrek.
- Omvang: middel

#### `angelfish` Keizersvis

- Tekenfouten:
  - water zichtbaar tussen de staartwortel en de punten van rug- en aarsvin (`drawEmperor`) – hersteld
  - de donkere band steekt onderaan door de blauwe rand heen en stopt bovenaan er net voor (`drawEmperor`) – hersteld
  - gele strepen bij rug en buik worden recht afgesneden en eindigen als hoekige blokjes (`drawEmperor`) – hersteld
- Model **4**: Strepen, masker en gele staart kloppen met de keizersvis. Het masker eindigt onderaan als een rechthoek.
- Animatie **3**: Goed tempo; borstvin en staart bewegen, de rest is stijf.
- Voorstel: Masker onderaan afronden.
- Omvang: klein

#### `eels` Tuinalen

- Tekenfouten:
  - bij het terugtrekken zakt het lijf onder het hol uit en ligt de kop plat op het zand (beeld 3726-3736) (`drawGardenEels`) – hersteld
  - de kop verdwijnt daarna in één beeld (`drawGardenEels`) – hersteld
  - het ronde eind van het lijf steekt als een knobbel achter de kop uit (`drawGardenEels`) – hersteld
  - bij het buigen steken de stippen buiten het lijf (`drawGardenEels`) – hersteld
- Model **4**: Een kolonie wiegende tuinalen is goed te herkennen.
- Animatie **4**: Wiegen ongelijk en schieten weg bij gevaar: goed.
- Voorstel: Zo laten na het herstel.
- Omvang: klein

#### `scorpionfish` Schorpioenvis

- Tekenfouten:
  - een donkere stip ligt boven de staartwortel half buiten het lijf (`drawScorpion`) – hersteld
  - de drie achterste rugstekels zweven los boven de rug (`drawScorpion`) – hersteld
  - de lichte stippen steken onder de buik uit (`drawScorpion`) – hersteld
  - bij het dreigen steekt de borstvin boven de staartwortel weer uit het lijf (beeld 3736-3800) (`drawScorpion`) – hersteld
  - shiny: de borstvin houdt de oude roze kleur (`drawScorpion`, `pal`) – hersteld
- Model **2**: Een gewone visvorm met rechte stokjes. Zonder bek, en de staart eindigt recht. De plompe kop met grote bek en de vlezige flapjes ontbreken.
- Animatie **2**: Zit stil, dat mag. Bij gevaar klapt alleen de borstvin uit; de stekels bewegen niet mee.
- Voorstel: Opnieuw tekenen: grote kop met bek, stekels met vlies, ronde staart; bij dreigen ook de stekels opzetten.
- Omvang: middel

#### `lionfish` Koraalduivel

- Tekenfouten:
  - de baleinen van de borstvin lopen niet gelijk met het vlies: bij de rand komt er een los te staan (beeld 60, 300, 3795) (`drawLionfish`) – hersteld
  - shiny: het vlies van de borstvin en de staart houden de oude roze kleur (`drawLionfish`, `pal`) – hersteld
- Model **3**: Strepen, stekels en waaier maken hem herkenbaar. Het lijf is een tonnetje zonder bek of kop, en de staart valt weg achter de waaier.
- Animatie **3**: Zweeft en spreidt zijn vinnen bij gevaar; mooi. De stekels bewegen als één blok.
- Voorstel: Kop met bek en voelsprieten boven het oog, staart vrij van de waaier.
- Omvang: middel

#### `stonefish` Steenvis

- Tekenfouten:
  - de mondlijn steekt rechts net buiten het lijf uit (`drawStonefish`) – hersteld
  - het tweede oog hangt half naast de kop (`drawStonefish`) – hersteld
- Model **4**: Lijkt op een steen, en dat is de bedoeling. Een hoekige omtrek past hier.
- Animatie **4**: Zit stil en knippert. Precies goed voor een steenvis.
- Voorstel: Zo laten.
- Omvang: klein

#### `parrotfish` Papegaaivis

- Tekenfouten:
  - de staart hangt aan één punt aan een breed achterlijf; erboven en eronder zie je water (alle standen, goed te zien bij beeld 690) (`drawParrot`) – hersteld
  - de eerste rij schubben ligt half onder de doorschijnende kop en geeft vlekken op de kopnaad (`drawParrot`) – hersteld
- Model **4**: Snavel en kleuren kloppen.
- Animatie **4**: Hapt met de kop omlaag van het koraal en slaapt in een slijmcocon. Heel goed.
- Voorstel: Borstvinnen laten roeien.
- Omvang: klein

#### `needlefish` Geep

- Tekenfouten:
  - de groene rugstreep is een rechte lijn die voor en achter boven het lijf uitsteekt (`drawNeedle`) – hersteld
  - de staart sluit met een trapje op het lijf aan (`drawNeedle`) – hersteld
- Model **3**: Lang, dun, met een lange bek: goed. Rug- en aarsvin (ver naar achteren) ontbreken.
- Animatie **3**: Het hele lijf blijft stijf en kantelt alleen een beetje; ook de staart staat stil.
- Voorstel: Kleine vinnen achteraan en een golf door het achterlijf.
- Omvang: klein

#### `moray` Murene

- Tekenfouten:
  - het ronde eind van het lijf steekt als een bult achter de kop uit (`drawWreckMoray`) – hersteld
  - bij het terugtrekken wordt de bovenste vlek met een rechte rand door de kop afgesneden (beeld 35, 3726) (`drawWreckMoray`) – hersteld
- Model **4**: Herkenbaar, met grote bek en vlekken.
- Animatie **4**: Komt uit het wrak, doet de bek open en dicht (zo ademt hij echt) en schiet terug. Goed.
- Voorstel: Zo laten na het herstel.
- Omvang: klein

#### `barracuda` Barracuda

- Tekenfouten:
  - de kaken sluiten met een trapje op de kop aan, boven en onder (`drawBarracuda`) – hersteld
  - shiny: klapt bij het omdraaien in één beeld om (`hookFauna`) – hersteld
- Model **3**: Lange pijl, goed te herkennen. De onderkaak is een los, licht latje en er zijn geen tanden te zien; borst-, buik- en aarsvinnen ontbreken.
- Animatie **3**: Glijdt bijna stil met kleine staartslagen; dat past. De rest is stijf.
- Voorstel: Kop en onderkaak in één vorm, tanden, aarsvin recht onder de tweede rugvin.
- Omvang: middel

#### `grouper` Tandbaars

- Tekenfouten:
  - bij het poetsen is de open bek een zwarte bal die voor de snuit uitsteekt (beeld 938, 1058, 1080) (`drawStation`) – hersteld
  - klapt bij het omdraaien in één beeld om (`drawStation`) – hersteld
  - de borstvin heeft dezelfde kleur als de vlekken en vloeit samen met een vlek (`drawGrouper`) – hersteld
- Model **4**: Zwaar lijf, brede bek, ronde staart: goed.
- Animatie **3**: Zwemt naar het poetsstation en houdt daar de bek open. Mooi gedrag, maar de staart slaat maar heel licht.
- Voorstel: Bek laten opengaan met een onderkaak in plaats van een zwarte ovaal.
- Omvang: klein

### Vissen van de open oceaan

#### `sargassumfish` Sargassumvis

- Tekenfouten:
  - een van de donkere vlekken ligt half achter het oog en ziet eruit als een schaduw (`drawFrog`) – hersteld
  - langs de voorkant loopt een halve omtreklijn, dwars over de huidflapjes heen, die onderaan zomaar ophoudt (`drawFrog`) – hersteld
  - de bek steekt over die lijn heen net buiten de kop (`drawFrog`) – hersteld
- Model **3**: Goede schutkleur tussen het wier. Het lijf is een ronde bal met stokjes; staart en grijpende borstvinnen onderaan ontbreken, waardoor het silhouet geen vis is.
- Animatie **3**: Wiegt mee met het wier en hapt af en toe. Het hengeltje beweegt nauwelijks en de "armen" staan stil.
- Voorstel: Staart en handvormige borstvinnen die het wier vasthouden, onregelmatiger omtrek.
- Omvang: middel

#### `flyingfish` Vliegende vis

- Tekenfouten:
  - de vleugel klapt in één beeld dicht als hij het water raakt (beeld 212-215) en het lijf verspringt dan in hoek (`drawFlyingFish`) – hersteld
  - shiny: de vleugel houdt de oude blauwe kleur (`drawFlyingFish`, `pal`) – hersteld
- Model **4**: Lange vleugelvin en gevorkte staart: duidelijk een vliegende vis.
- Animatie **3**: Neemt een aanloop, springt, zweeft en duikt. De overgangen tussen water en lucht zijn hard.
- Voorstel: Vleugels in een paar beelden uit- en invouwen en de staart laten trillen bij het opstijgen.
- Omvang: klein

#### `tuna` Tonijn

- Tekenfouten:
  - het lichte buikvlak stopt boven de buiklijn, zodat onder de buik een donkere rand overblijft (`drawTuna`) – hersteld
  - shiny: klapt bij het omdraaien in één beeld om (`hookFauna`) – hersteld
- Model **4**: Gele vinnen en vinnetjes, stevig lijf: duidelijk een geelvintonijn. De tweede rugvin en aarsvin zijn goed; de eerste rugvin ontbreekt, maar die klapt een tonijn weg.
- Animatie **3**: Strakke school, alleen de staart slaat; zo zwemt een tonijn echt. De slag is op en neer in plaats van zijwaarts.
- Voorstel: Staartslag zijwaarts en sneller.
- Omvang: klein

#### `swordfish` Zeilvis

- Tekenfouten:
  - de achterste baleinen steken door de rand van het zeil naar buiten; de laatste ligt er helemaal naast (`drawSwordfish`) – hersteld
  - vooraan laat het zeil los van de kop: er zit een kier onder de voorste punt (`drawSwordfish`) – hersteld
  - de stippen op het zeil liggen op de lijnen en onderaan half op de rand (`drawSwordfish`) – hersteld
- Model **4**: Zeil, zwaard en strepen maken hem onmiskenbaar een zeilvis. Aars- en buikvinnen ontbreken.
- Animatie **3**: Het zeil wordt lager en hoger, dat is mooi. Lijf en zeil zijn verder stijf.
- Voorstel: Een lichte golf door het zeil.
- Omvang: klein

#### `marlin` Marlijn

- Tekenfouten:
  - vooraan zit een kier tussen de rugvin en de nek (`drawMarlin`) – hersteld
  - de lichte strepen lopen te ver door: bovenaan in de rugvin en onderaan over de buik (`drawMarlin`) – hersteld
  - shiny: klapt bij het omdraaien in één beeld om (`hookFauna`) – hersteld
- Model **4**: Goed te onderscheiden van de zeilvis door de lage rugvin.
- Animatie **3**: Alleen de staart kantelt; voor een snelle jager is dat weinig.
- Voorstel: Achterlijf laten meebewegen, aarsvin toevoegen.
- Omvang: klein

#### `sunfish` Maanvis

- Tekenfouten:
  - rug- en aarsvin kantelen los van het lijf: in de uiterste stand zit er een kier aan de voet (beeld 303, 320) (`drawSunfish`) – hersteld
  - bij de achterrand zit een wit hoekje tussen vin, staartrand en lijf (`drawSunfish`) – hersteld
- Model **4**: Het vreemde silhouet klopt helemaal. De staartrand is wat hoekig.
- Animatie **4**: Wrikt met rug- en aarsvin, precies zoals een maanvis zwemt.
- Voorstel: Achterrand afronden.
- Omvang: klein

### Vissen van koele zeeën

#### `garibaldi` Garibaldi

- Tekenfouten:
  - bij de staartwortel zit een wit puntje tussen vin en lijf (`drawGaribaldi`) – hersteld
  - de mondlijn steekt buiten de snuit uit (`drawGaribaldi`) – hersteld
- Model **4**: Fel oranje en een ronde staart: goed. De donkere rug en lichte buik zijn sterker dan bij de echte, die bijna egaal oranje is.
- Animatie **3**: Rustig, met een roeiende borstvin. Verder stijf.
- Voorstel: Kleurverschillen kleiner maken; borstvin krachtiger laten slaan.
- Omvang: klein

#### `sheephead` Californische schapenkop

- Tekenfouten:
  - kier tussen rugvin en rug (`drawSheephead`) – hersteld
  - de punt van de aarsvin hangt los bij de staartwortel (`drawSheephead`) – hersteld
  - als hij zijn tanden laat zien, steken ze als losse witte puntjes voor de snuit uit (beeld 3726-3800) (`drawSheephead`) – hersteld
  - de bult op de kop loopt over de rode band heen en geeft daar een hap uit de rand (`drawSheephead`) – hersteld
- Model **3**: Kleurverdeling klopt met een mannetje. De witte kin is een blokje met een rechte achterkant en de bult lijkt een muts.
- Animatie **3**: Laat zijn tanden zien aan de duiker: leuk gevonden. Zwemmen is stijf.
- Voorstel: Voorhoofd in één vloeiende lijn met de bult, kin afronden.
- Omvang: klein

#### `sandeel` Zandspieringen

- Tekenfouten:
  - kier tussen de rugvin en de rug (`drawSandEels`) – hersteld
  - de onderkaak zit als een los haakje voor de kop (`drawSandEels`) – hersteld
- Model **4**: Slanke zilveren visjes; klein maar duidelijk.
- Animatie **4**: De school schiet het zand in en komt er kop voor kop weer uit. Een van de mooiste gedragingen.
- Voorstel: Zo laten.
- Omvang: klein

#### `herring` Haring

- Tekenfouten:
  - langs de rug loopt een dun licht randje boven de donkere rugstreep (`drawHerring`) – hersteld
  - shiny: de school klapt bij het omdraaien in één beeld om (`hookFauna`) – hersteld
- Model **4**: Zilver met blauwgroene rug; als school heel herkenbaar.
- Animatie **4**: Vissen flitsen om de beurt op als ze kantelen. Prachtig idee, en de school beweegt niet gelijk.
- Voorstel: Zo laten.
- Omvang: klein

#### `flatfish` Schol

- Tekenfouten:
  - het zandlaagje over de liggende schol loopt achteraan als een punt door de staart heen (`drawFlatfish`) – hersteld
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
  - het achterlijf is door de steen heen te zien, naast de donkere opening (beeld 24-120) (`drawEelpout`) – hersteld
- Model **4**: Lang lijf, dikke lip en vlekken op de rug kloppen. De staart eindigt recht in plaats van in een punt.
- Animatie **4**: Gluurt uit zijn hol en gaat 's nachts op pad; het lijf golft echt mee.
- Voorstel: Staart spits laten uitlopen.
- Omvang: klein

#### `cod` Kabeljauw

- Tekenfouten:
  - kier tussen het lijf en de tweede en derde rugvin en de beide aarsvinnen (`drawCod`) – hersteld
  - de staart sluit met rechte hoeken op het lijf aan (`drawCod`) – hersteld
  - de lichte zijstreep houdt voor de kieuw plotseling op, met een half afgedekte vlek erachter (`drawCod`) – hersteld
- Model **4**: Drie rugvinnen, kindraad en zijstreep: precies een kabeljauw.
- Animatie **3**: Alleen staart en borstvin bewegen; het lijf is een plank.
- Voorstel: Achterlijf en vinnen laten meegolven.
- Omvang: klein

#### `wolffish` Zeewolf

- Tekenfouten:
  - kier tussen rugvin en rug, zichtbaar in de opening van het hol (`drawWolffish`) – hersteld
  - bij het dreigen staan de ondertanden los onder de kaak (beeld 3734-3856) (`drawWolffish`) – hersteld
- Model **4**: Zware kop, tanden en strepen kloppen.
- Animatie **5**: Kraakt een schelp, dreigt en spuwt de scherven uit. Een van de beste dieren.
- Voorstel: Zo laten na het herstel.
- Omvang: klein

### Vissen van koud of donker water

#### `icefish` IJsvis

- Tekenfouten:
  - kier tussen de tweede rugvin en de rug (`drawIcefish`) – hersteld
  - de doorschijnende borstvin steekt boven de rug uit en ligt dan over de rugvin (beeld 220-310, 571) (`drawIcefish`) – hersteld
  - de mondlijn komt net buiten de snuit (`drawIcefish`) – hersteld
- Model **3**: Lange snuit en bleek lijf kloppen. De borstvin is een vlek die niet als vin te lezen is.
- Animatie **3**: De borstvin klapt omhoog in plaats van te waaieren.
- Voorstel: Borstvin als waaier onder aan de zij.
- Omvang: klein

#### `polarcod` Poolkabeljauw

- Tekenfouten:
  - kier tussen het lijf en de tweede en derde rugvin en de beide aarsvinnen (`drawPolarCod`) – hersteld
  - de kindraad hangt los onder de kin (`drawPolarCod`) – hersteld
- Model **3**: Lijkt sterk op de kabeljauw, zoals in het echt, maar mist zijn eigen kenmerken: diep gevorkte staart, vooruitstekende onderkaak en slanker achterlijf.
- Animatie **3**: Zelfde stijve zwemmen als de kabeljauw.
- Voorstel: Slanker, vorkstaart, onderkaak vooruit; samen met de kabeljauw laten golven.
- Omvang: klein

#### `cavefish` Blinde grotvis

- Tekenfouten:
  - rugvin laat in de golf los van de rug: brede witte kier (beeld 210, 451) (`drawCavefish`) – hersteld
  - dezelfde kier bij de aarsvin (`drawCavefish`) – hersteld
  - waar de doorschijnende staart onder het lijf ligt ontstaan donkere vlekjes door dubbele overlap (`drawCavefish`) – hersteld
  - een stip op de kop ligt half buiten de omtrek (`drawCavefish`) – hersteld
- Model **4**: Bleek, zonder ogen, met draadvormige buikvinnen: goed getroffen.
- Animatie **4**: De vinzomen golven en hij tast met zijn draden. Mooi.
- Voorstel: Zo laten na het herstel.
- Omvang: klein

#### `lantern` Lantaarnvis

- Tekenfouten:
  - shiny: het oogwit, de kieuwboog en de borstvin ontbreken, terwijl de gewone vis ze heeft (`drawFishShape`) – hersteld
  - de staart knikt in de uiterste slag los bij de staartwortel (`drawFishForm`) – hersteld
- Model **3**: Lichtjes en grote ogen kloppen. Op ware grootte zie je vooral de lichtjes, en zo hoort het.
- Animatie **3**: Zwemt als school; de staartslag is snel en kantelt op en neer.
- Voorstel: Samen met de scholen de staart zijwaarts laten slaan.
- Omvang: klein

#### `hatchet` Bijlvisjes

- Tekenfouten:
  - de staart sluit met een trapje op de staartwortel aan (`drawHatchet`) – hersteld
- Model **4**: Bijlvorm, ogen omhoog en lichtjes langs de buik: goed.
- Animatie **3**: Hangt en wiebelt; alleen de staart beweegt.
- Voorstel: Lichtjes zacht laten pulseren, borstvin toevoegen.
- Omvang: klein

#### `viperfish` Addervis

- Tekenfouten:
  - de voorste tand hangt los voor de snuit (`drawViper`) – hersteld
  - met dichte bek komen de tanden nergens vandaan: ze liggen als losse haken over de kop (`drawViper`) – hersteld
  - tussen lijf en staart zit een inham (`drawViper`) – hersteld
- Model **3**: Lichtjes en hengel zijn goed. In het donkere water is het lijf nauwelijks te zien (onder de 2:1).
- Animatie **4**: Hangt stil, lokt met zijn licht en hapt dan. Goed gedrag.
- Voorstel: Lijf iets lichter, bek met zichtbare kaak zodat de tanden ergens in staan.
- Omvang: klein

#### `angler` Hengelvis

- Tekenfouten:
  - de hengel staat los van de kop: een smalle kier aan de voet (`drawAngler`) – hersteld
  - de achterste tand steekt voorbij de mondhoek op de wang (`drawAngler`) – hersteld
- Model **3**: Direct een hengelvis, maar simpel: de bek is een driehoek, de tanden zijn zandlopers en er zijn geen rug-, aars- of borstvinnen. In het donker valt het lijf weg.
- Animatie **3**: Het licht pulseert. De bek gaat nooit open of dicht en de staart is een draaiende driehoek.
- Voorstel: Grote kaak die opent, vinnen, een lichtbolletje aan het eind van de hengel.
- Omvang: middel

#### `gulper` Pelikaanaal

- Tekenfouten:
  - onder de kop zit een trapje: het lijf begint lager dan de keel (alle beelden) (`drawGulper`) – hersteld
  - de lichte rand van de keelzak eindigt met een recht afgesneden hoek op de kop (`drawGulper`) – hersteld
- Model **4**: De enorme bek en het lichtje aan de staart zijn onmiskenbaar. In donker water heeft het lijf weinig contrast.
- Animatie **5**: Het lijf golft en de bek klapt open tot een net. Heel sterk.
- Voorstel: Zo laten na het herstel.
- Omvang: klein

#### `tripodfish` Driepootvis

- Tekenfouten:
  - tussen staart, staartwortel en achterste poot zit een kiertje (`drawTripod`) – hersteld
  - de mondlijn komt net buiten de snuit (`drawTripod`) – hersteld
  - de buikvlek hangt onder de buiklijn uit (`drawTripod`) – hersteld
- Model **4**: Drie steltpoten en de lange voelsprieten kloppen precies.
- Animatie **4**: Staat stil met tastende sprieten, zoals het hoort, en vouwt de poten naar achteren als hij wegzwemt.
- Voorstel: Zo laten na het herstel.
- Omvang: klein

#### `coelacanth` Coelacant

- Tekenfouten:
  - de vlezige vinnen beginnen met een rechte, hoekige rand die op of net naast het lijf ligt (`drawCoelacanth`) – hersteld
  - de mondlijn komt buiten de snuit (`drawCoelacanth`) – hersteld
  - de staart sluit met een rechte rand en een trapje aan (`drawCoelacanth`) – hersteld
  - shiny: draait in één beeld om (`hookFauna`) – hersteld
- Model **4**: Vlezige vinnen, witte vlekken en het kwastje aan de staart: uitstekend herkenbaar.
- Animatie **4**: De vinnen bewegen kruislings, precies zoals bij de echte coelacant.
- Voorstel: Zo laten na het herstel.
- Omvang: klein

### Zeepaardjes en zeedraken

#### `seahorse` Zeepaardje

- Tekenfouten:
  - kier tussen de rugvin en de rug (`drawSeahorse`) – hersteld
  - de donkere ringen steken buiten het lijf uit (`drawSeahorse`) – hersteld
  - de vinstralen steken buiten de rugvin uit (`drawSeahorse`) – hersteld
  - het lijf en de krulstaart bestaan uit hoekige stukken met bobbels op de overgangen (`drawSeahorse`) – hersteld
- Model **2**: Herkenbaar, maar grof: een worst met knikken, een staart van vierkante stukken en geen duidelijke buik of kroontje.
- Animatie **2**: Alleen de rugvin trilt; het dier zelf staat stijf. De staart houdt zich nergens aan vast en krult niet.
- Voorstel: Vloeiende S-vorm die naar de staart dunner wordt, bolle buik, echte krul die langzaam op- en afrolt.
- Omvang: middel

#### `seadragon` Bladzeedraak

- Tekenfouten:
  - het lijf heeft trapjes langs de rand op de overgangen tussen de dikten (`drawDragon`) – hersteld
- Model **4**: De blaadjes maken hem meteen herkenbaar. Vlak: één kleur per deel.
- Animatie **3**: De blaadjes wiegen, maar het lijf blijft in dezelfde boog staan.
- Voorstel: Lijf zacht mee laten buigen, lichte streepjes op de rug.
- Omvang: klein

### Haaien

#### `whitetip` Witpuntrifhaai

- Tekenfouten:
  - de witte staartpunt is een los rondje dat naast de punt hangt (`drawWhitetip`) – hersteld
  - de witte punt van de rugvin vult de vinpunt niet: langs de voorrand blijft een grijs randje (`drawWhitetip`) – hersteld
  - dezelfde fout bij de borstvin (`drawWhitetip`) – hersteld
  - shiny: draait in één beeld om (`hookFauna`) – hersteld
- Model **4**: Slank, met witte punten: goed.
- Animatie **3**: De staart wiebelt klein op en neer; het lijf is stijf.
- Voorstel: Haaien samen een zijwaartse slag geven die door het achterlijf loopt.
- Omvang: klein

#### `hammerhead` Hamerhaai

- Tekenfouten:
  - de donkere voorrand van de hamer steekt als los lijntje buiten de kop uit (`drawHammerhead`) – hersteld
  - de buikstreep houdt met een rechte snede op vóór de kop (`drawHammerhead`) – hersteld
  - de rugvin heeft achteraan een trapje bij de rug (`sharkForm`) – hersteld
- Model **3**: Lijf van opzij, hamer van boven: herkenbaar, maar het perspectief klopt niet met elkaar.
- Animatie **3**: Zwemt stijf.
- Voorstel: Hamer in driekwart van opzij tekenen, met één oog op het uiteinde.
- Omvang: middel

#### `whaleshark` Walvishaai

- Tekenfouten:
  - kier tussen rugvin en rug (`drawWhaleshark`) – hersteld
  - de buikvlek is een losse ovaal die onder het lijf uitsteekt en midden op de kop ophoudt (`drawWhaleshark`) – hersteld
  - de bek steekt voorbij de snuit (`drawWhaleshark`) – hersteld
  - logboekplaatje: de staart is afgesneden (`drawWhaleshark`) – hersteld
  - enkele stippen op de rug vallen half over de rand (`drawWhaleshark`) – hersteld
- Model **3**: Stippen in rechte rijen lijken op een patroonvel. Tweede rugvin, richels en brede platte kop ontbreken. Kan duidelijk beter.
- Animatie **2**: Bijna stil: de staart draait een paar graden.
- Voorstel: Brede kop, richels, strepen tussen de stippen, langzame grote staartslag.
- Omvang: middel

#### `leopardshark` Luipaardhaai

- Tekenfouten:
  - de grote vlekken steken als bolletjes boven de ruglijn uit (`drawLeopardShark`) – hersteld
  - een vlek ligt half over de kieuwen (`drawLeopardShark`) – hersteld
- Model **3**: Vlekken als dobbelstenen; de echte soort heeft zadels over de rug met stippen ertussen.
- Animatie **3**: Stijf, zoals alle haaien hier.
- Voorstel: Zadels die met de rug meebuigen, kleinere rugvin.
- Omvang: klein

#### `thresher` Voshaai

- Tekenfouten:
  - aan de voet van de lange staart steekt een losse punt uit (`drawThresher`) – hersteld
  - shiny: draait in één beeld om (`hookFauna`) – hersteld
- Model **4**: De zweepstaart maakt hem meteen herkenbaar.
- Animatie **4**: De staart zwaait mooi groot.
- Voorstel: De staart onderweg laten buigen als een zweep.
- Omvang: klein

#### `greatwhite` Witte haai

- Tekenfouten:
  - de witte buik eindigt bij de staart met een recht afgesneden stompje (`drawGreatWhite`) – hersteld
  - shiny: draait in één beeld om (`hookFauna`) – hersteld
- Model **4**: Krachtig, met de golvende grens tussen grijs en wit. De shiny is in donker water bijna onzichtbaar.
- Animatie **3**: Weinig beweging voor zo'n groot roofdier.
- Voorstel: Staartslag door het achterlijf; shiny lichter.
- Omvang: klein

#### `greenland` Groenlandse haai

- Tekenfouten:
  - kier tussen de eerste rugvin en de rug (`drawGreenland`) – hersteld
  - de buikkleur eindigt bij de staart met een rechte rand die uitsteekt (`drawGreenland`) – hersteld
  - een vlek ligt over de eerste kieuwspleet (`drawGreenland`) – hersteld
  - shiny: draait in één beeld om (`hookFauna`) – hersteld
- Model **4**: Log, klein vinnetje en de parasiet aan het oog: geweldig detail.
- Animatie **3**: Langzaam, zoals het hoort, maar het lijf blijft stijf.
- Voorstel: Zelfde gedeelde lijfgolf als de andere haaien, heel traag.
- Omvang: klein

### Roggen

#### `electricray` Sidderrog

- Tekenfouten:
  - de lichte vlek op het lijf ligt half doorschijnend over de donkere vlekken (`drawElectricRay`) – hersteld
  - naad tussen staartsteel en staartvin (`drawElectricRay`) – hersteld
- Model **4**: Ronde schijf met dikke staart klopt.
- Animatie **3**: De schijf ademt, de vonk is een leuk teken. De staart beweegt nauwelijks.
- Voorstel: Staart laten slaan; daar zwemt een sidderrog mee.
- Omvang: klein

#### `ray` Pijlstaartrog

- Tekenfouten:
  - een vlek ligt over het oog (`drawRay`) – hersteld
  - een vlek valt over de achterrand van de schijf (`drawRay`) – hersteld
  - shiny: de ogen en de stekel houden de oude kleur (`drawRay`) – hersteld
  - logboekplaatje: de schaduw is onderaan recht afgesneden (`drawRay`) – hersteld
- Model **3**: Een ruit met een spitse neus en een knobbel achteraan. Een pijlstaartrog is ronder en de buikvinnen zijn geen bal.
- Animatie **3**: De schijf wordt breder en smaller; er loopt geen golf langs de rand.
- Voorstel: Rondere schijf met een golf die van voor naar achter langs de rand loopt.
- Omvang: middel

#### `guitarfish` Vioolrog

- Tekenfouten:
  - kier tussen de buikvinnen en de staart, wisselend onder en boven (beeld 210, 3946) (`drawGuitar`) – hersteld
  - de staart staat los op één punt en de stam eindigt recht (`drawGuitar`) – hersteld
  - stippen liggen half buiten de staart (`drawGuitar`) – hersteld
- Model **3**: De vioolvorm klopt, maar de twee rugvinnen op de staart ontbreken.
- Animatie **3**: Alleen het staartpuntje draait.
- Voorstel: Staart laten golven en rugvinnen toevoegen.
- Omvang: klein

#### `eagleray` Adelaarsrog

- Tekenfouten:
  - stippen steken half buiten vleugel en rug uit (`drawEagleray`) – hersteld
  - de lichte vleugelrand ligt als een los, verschoven vlak achter de voorste vleugel (`drawEagleray`) – hersteld
- Model **4**: Snavelkop, stippen en zweepstaart: goed.
- Animatie **4**: Grote, rustige vleugelslag. Mooi.
- Voorstel: Vleugelpunt laten nakomen in de slag.
- Omvang: klein

#### `sawfish` Zaagvis

- Tekenfouten:
  - de zaag heeft waar hij in de kop overgaat een zichtbaar vlakje van een andere kleur (`drawSawfish`) – hersteld
  - shiny: draait in één beeld om (`hookFauna`) – hersteld
- Model **3**: De zaag is top, maar het lijf is een gewone haai. De echte is een platte rog met brede borstvinnen en twee even grote rugvinnen.
- Animatie **3**: Zwemt stijf; de zaag zwaait niet.
- Voorstel: Platter lijf, brede vinnen, zaag die heen en weer veegt.
- Omvang: klein

#### `manta` Manta

- Tekenfouten:
  - de witte schoudervlek heeft halverwege de slag scherpe hoeken en ligt los op de rug (beeld 150-360, 1020) (`drawManta`) – hersteld
  - de vleugel valt halverwege de slag samen tot twee bobbels over de buik (beeld 255, 1026) (`drawManta`) – hersteld
  - de verre vleugel schijnt als dubbele rand door (`drawManta`) – hersteld
  - de koplappen staan los van de kop (`drawManta`) – hersteld
  - shiny: de kieuwspleten en het oog vallen weg tegen het zwart (`drawManta`) – hersteld
- Model **3**: Van opzij een sigaar met een zeil. Herkenbaar door kop en slag, maar niet sierlijk.
- Animatie **4**: Grote trage slag is goed; het doorgaan van boven naar beneden is lelijk.
- Voorstel: Vleugel als gebogen vlak dat door de middenstand heen altijd breedte houdt.
- Omvang: middel

### Inktvissen

#### `octopus` Octopus

- Tekenfouten:
  - bij het omdraaien klapt de kop in één beeld naar de andere kant (beeld 811, 2661) (`drawOctopus`) – hersteld
- Model **4**: Bol, twee ogen en acht armen: meteen goed, met een eigen kleur per water. De zuignappen ontbreken.
- Animatie **4**: Armen kronkelen los van elkaar en hij verkleurt en spuit inkt bij schrik. Sterk.
- Voorstel: Zo laten na het herstel.
- Omvang: klein

#### `coconut` Kokosnootoctopus

- Tekenfouten:
  - de punten van de armen vallen uit elkaar in losse bolletjes (`drawCoconut`) – hersteld
  - bij gevaar verandert hij in één beeld in een dichte noot (beeld 3726) (`drawCoconut`) – hersteld
  - dichte noot: de strepen steken buiten de rand uit (`drawCoconut`) – hersteld
- Model **5**: Een van de leukste modellen: de octopus die op twee armen loopt met zijn noot.
- Animatie **4**: De loopbeweging is grappig en klopt.
- Voorstel: Zo laten na het herstel.
- Omvang: klein

#### `mimic` Mimicoctopus

- Tekenfouten:
  - tussen de armen en het lijf zitten kiertjes en een losse donkere hoek (`drawMimicOctopus`) – hersteld
  - logboekplaatje: de onderste armen zijn afgesneden (`drawMimicOctopus`) – hersteld
  - van goud naar octopus gaat in één beeld, waarbij de armen meteen buiten de kist steken (beeld 180-183) (`updateMimic`) – hersteld
  - de shiny wordt tijdens het verkleuren even blauwgroen (`drawMimicOctopus`) – hersteld
- Model **4**: Banden, oogsteeltjes en lange armen kloppen.
- Animatie **3**: De vermomming in de schatkist is een vondst. Daarna glijdt hij alleen recht weg en doet hij geen dier na, terwijl het logboek dat wel vertelt.
- Voorstel: Tijdens het vluchten even een platvis of zeeslang nadoen.
- Omvang: klein

#### `cuttlefish` Zeekat

- Tekenfouten:
  - de vinzoom is hoekig in plaats van golvend (`drawCuttle`) – hersteld
  - de kop zit met een rechte rand op het lijf: een trapje boven en onder (`drawCuttle`) – hersteld
  - als hij bleek wordt van schrik houden kop en vinzoom hun oude kleur (beeld 3720-3765) (`drawCuttle`) – hersteld
- Model **4**: W-vormige pupil, strepen en vinzoom kloppen.
- Animatie **4**: De zoom golft rondom, precies hoe hij zwemt.
- Voorstel: Zo laten na het herstel.
- Omvang: klein

#### `squid` Inktvisjes

- Tekenfouten:
  - de buitenste armen beginnen als losse stompjes boven en onder de kop (`updateAndDrawSquids`) – hersteld
  - bij het keren springt de stand in enkele beelden ruim 20 graden (beeld 1130-1135) (`updateAndDrawSquids`) – hersteld
- Model **3**: Herkenbaar en vrolijk. De kop is niet te onderscheiden van het lijf.
- Animatie **4**: Schiet achteruit met stootjes; de armen volgen los.
- Voorstel: Kop iets apart zetten, vinnen laten golven.
- Omvang: klein

#### `nautilus` Nautilus

- Tekenfouten:
  - draait in één beeld om (beeld 3116) (`drawNautilus`) – hersteld
  - de strepen houden op in een kluwen bobbels onder de spiraallijn (`drawNautilus`) – hersteld
- Model **3**: Geen oog, terwijl een nautilus een groot oog heeft; de kap boven de armen ontbreekt. De schelp is een perfecte cirkel met een spiraaltje in plaats van een opening.
- Animatie **3**: Armen bewegen, de schelp hangt stil en schommelt niet.
- Voorstel: Oog, kap en schelpopening toevoegen; laten schommelen bij elke stoot water.
- Omvang: klein

#### `vampire` Vampierinktvis

- Tekenfouten:
  - het vlies tussen de armen sluit bij de buitenste armen niet aan: witte kieren (`drawVampire`) – hersteld
  - donkere driehoekjes steken onder de kop uit (`drawVampire`) – hersteld
- Model **5**: Rode mantel, blauwe ogen en de cape met lichtjes: schitterend.
- Animatie **5**: Slaat zijn mantel om zich heen als hij schrikt. Uitstekend.
- Voorstel: Zo laten na het herstel.
- Omvang: klein

#### `dumbo` Dumbo-octopus

- Tekenfouten:
  - het vlies heeft vierkante schouders die los achter de kop uitsteken (`drawDumbo`) – hersteld
- Model **4**: De oortjes maken hem direct herkenbaar en lief. De armen zijn niet te zien: het lijkt een deken.
- Animatie **4**: Zwemt met zijn oren, valt als een parachute en gaat zitten. Mooi.
- Voorstel: Vlies vanuit de kop laten beginnen, met acht zachte plooien voor de armen.
- Omvang: klein

#### `giant` Reuzeninktvis

- Tekenfouten:
  - tussen kop en mantel zit een trapje (`drawGiantSquid`) – hersteld
  - shiny: draait in één beeld om (`updateAndDrawGiant`) – hersteld
  - logboekplaatje: staartvin en vangarmen zijn afgesneden (`drawGiantSquid`) – hersteld
- Model **4**: Lange vangarmen met knotsen en een groot oog: klopt.
- Animatie **4**: Schiet met stoten achteruit door beeld. Indrukwekkend.
- Voorstel: Vinnen laten golven.
- Omvang: klein

### Schelpen en slakken

#### `slugs` Zeenaaktslak

- Tekenfouten:
  - de streepjes op de voelsprieten steken aan één kant uit (`drawSlug`) – hersteld
- Model **4**: Vrolijke kleuren met kieuwpluimen, elk water een eigen kleur.
- Animatie **3**: Pluimen wiegen, maar het lijf schuift als één blok over de bodem.
- Voorstel: Een golfje door de voet, zoals een slak kruipt.
- Omvang: klein

#### `glaucus` Blauwe zeedraak

- Tekenfouten:
  - de donkere rugstreep is bij de staart breder dan het lijf en steekt eronder en erboven uit (`drawGlaucus`) – hersteld
- Model **4**: De waaiers met blauwe punten kloppen. Op ware grootte verdwijnt hij vaak achter het wier.
- Animatie **4**: Drijft en deint. Past bij het dier.
- Voorstel: Zo laten na het herstel; eventueel vaker in open water.
- Omvang: klein

#### `sargslug` Sargassumnaaktslak

- Tekenfouten:
  - de lapjes op de rug staan op één punt en laten bij een bocht een kier vrij (beeld 3746, 4225) (`drawSargSlug`) – hersteld
  - gebogen: de stippen buigen niet mee en vallen over de rand (`drawSargSlug`) – hersteld
- Model **3**: Lijkt met zijn twee zeiltjes op een bootje. De echte heeft lobben die in het lijf overlopen.
- Animatie **3**: Kronkelt bij het vallen; dat is goed gezien.
- Voorstel: Lobben breder op het lijf laten beginnen, rafelige rand.
- Omvang: klein

#### `seahare` Zeehaas

- Tekenfouten:
  - de oren zijn onderaan recht afgesneden en staan op de kop in plaats van erin (`drawSeahare`) – hersteld
- Model **4**: Bolle rug en konijnenoortjes: goed. Achterkant en voet zijn recht afgesneden.
- Animatie **3**: Paarse inkt bij schrik is sterk. Het kruipen is schuiven.
- Voorstel: Zelfde kruipgolf als de andere slakken.
- Omvang: klein

#### `whelk` Wulk

- Tekenfouten:
  - de donkere top van het huis is een hoekig vlak dat halverwege ophoudt (`drawWhelk`) – hersteld
  - ribben lopen kruislings over elkaar en steken onder dat vlak uit (`drawWhelk`) – hersteld
  - de voelsprieten zitten aan de voet, zonder kop (`drawWhelk`) – hersteld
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
  - de ribben steken bij de buitenrand buiten de schelp uit (`drawClam`) – hersteld
- Model **3**: Bewust de oude tekening, op verzoek. Herkenbaar, maar de helften zweven los van elkaar.
- Animatie **3**: Gaat langzaam open en dicht. Past.
- Voorstel: Zo laten, omdat deze vorm is gekozen.
- Omvang: klein

### Schaaldieren en degenkrab

#### `pistol` Pistoolgarnaal en wachtersgrondel

- Tekenfouten:
  - tussen de grote rugvin van de grondel en zijn rug zit een lichte kier (`drawPistol`) – hersteld
  - de lichte punt van de schaar zit scheef en steekt buiten de schaar uit (`drawPistol`) – hersteld
- Model **5**: Garnaal en grondel samen bij hun hol: precies zoals ze leven, en meteen te begrijpen.
- Animatie **5**: De garnaal graaft, de vis staat op wacht en de knal van de schaar is goed te zien.
- Voorstel: Zo laten na het herstel.
- Omvang: klein

#### `mantis` Bidsprinkhaankreeft

- Tekenfouten:
  - de drie voorste looppoten hangen los onder het lijf (`drawMantis`) – hersteld
- Model **5**: Bonte kleuren, draaiende ogen en knotsarmen kloppen. Een van de mooiste bodemdieren.
- Animatie **4**: De ogen draaien en de klap is raak. De poten trappelen terwijl hij stilzit.
- Voorstel: Poten stil laten als hij stilzit.
- Omvang: klein

#### `hermit` Heremietkreeft

- Tekenfouten:
  - de donkere opening steekt buiten de schelp uit (`drawHermit`) – hersteld
  - de donkere naden tussen de windingen steken buiten de schelp uit (`drawHermit`) – hersteld
  - weggekropen: twee poten blijven nog even als losse stokjes staan (beeld 3724) (`drawHermit`) – hersteld
- Model **4**: Schelp en ogen op steeltjes zijn leuk. Hij heeft één schaar en drie poten vlak naast elkaar.
- Animatie **4**: Trekt zich snel terug en komt weer kijken.
- Voorstel: Zo laten na het herstel.
- Omvang: klein

#### `crab` Krab

- Tekenfouten:
  - vormen met donkere schaarpunten: de kleurgrens blijft vlak liggen als de schaar draait (`drawCrabShape`) – hersteld
- Model **5**: Tien waters met eigen vormen, allemaal direct een krab.
- Animatie **4**: Zijwaarts lopen klopt, scharen bewegen los van elkaar.
- Voorstel: Zo laten na het herstel.
- Omvang: klein

#### `shorecrab` Strandkrab

- Tekenfouten:
  - de donkere schaarpunt is een los driehoekje dat over de rand hangt (`drawShoreCrab`) – hersteld
- Model **3**: De scharen hebben geen opening en lijken op wanten. Het schild is van boven recht afgesneden. Vrij donker tegen het zand.
- Animatie **4**: Steekt zijn scharen op naar de duiker. Goed.
- Voorstel: Echte scharen met twee vingers en een rond schild met tandjes langs de voorrand.
- Omvang: klein

#### `shrimp` Garnalen

- Tekenfouten:
  - de staart raakt het lijf maar op één punt (`drawShrimp`) – hersteld
- Model **3**: Duidelijk een garnaal, maar zo recht als een potlood. De kromme rug ontbreekt.
- Animatie **3**: Poten trappelen, staart wiebelt. Er is weinig verschil tussen zwemmen en kruipen.
- Voorstel: Gekromd achterlijf, en wegschieten met een klap van de staart.
- Omvang: klein

#### `lobster` Kreeft

- Tekenfouten:
  - het oog zweeft los boven de kop (`drawLobster`) – hersteld
  - het achterlijf begint met een rechte rand die boven het schild uitsteekt (`drawLobster`) – hersteld
  - de scharen zijn aan de achterkant recht afgesneden, met scherpe hoeken (`drawLobster`) – hersteld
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
  - donkere randen waar de doorzichtige segmenten over elkaar vallen (`drawRemipede`) – hersteld
- Model **4**: Lang, blind en veel poten. Hij zwemt op zijn rug, zoals het echte dier.
- Animatie **5**: Een golf loopt door de poten. Heel goed.
- Voorstel: Zo laten na het herstel.
- Omvang: klein

#### `yeticrab` Yetikrab

- Tekenfouten:
  - bij schrik zakken de armen door de bodem (beeld 3734-3800) (`drawYetiCrab`) – hersteld
  - de haren beginnen als losse bos op het lijf, voor de schouder (`drawYetiCrab`) – hersteld
- Model **2**: Van opzij lijken de armen op de nek van een harig paard: beide armen lopen gelijk en alle poten staan achteraan.
- Animatie **3**: Wuift met zijn armen boven de bron, zoals het hoort, maar beide armen tegelijk.
- Voorstel: Van voren tekenen, met links en rechts een harige arm en poten aan beide kanten.
- Omvang: middel

#### `isopod` Reuzenpissebed

- Tekenfouten:
  - van de poten is alleen soms een puntje bij de staart te zien (`drawIsopod`) – hersteld
  - de voorste streep loopt door het oog (`drawIsopod`) – hersteld
- Model **2**: Lijkt op een gestreept visje. Geen overlappende platen, geen zichtbare poten, staart als een visstaart.
- Animatie **1**: Het hele dier schuift; er beweegt niets zichtbaar.
- Voorstel: Opnieuw tekenen: bolle rug met zeven overlappende platen, een rij poten eronder en een brede staartplaat.
- Omvang: middel

#### `spidercrab` Japanse reuzenkrab

- Tekenfouten:
  - logboekplaatje: de buitenste poten zijn aan beide kanten afgesneden (`drawSpider`) – hersteld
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
  - diepzeevorm: de dwarsstekels van buurarmen raken elkaar en vormen een ring om het midden (`drawStarShape`) – hersteld
  - de lichte glans hangt half buiten de donkere bobbels (`drawStarShape`) – hersteld
  - logboekplaatje: de onderste armen zijn recht afgesneden (`drawStarShape`) – hersteld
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
  - de armen zijn hoekig geknikt in plaats van gebogen (`drawBrittle`) – hersteld
  - logboekplaatje: de voorste armen zijn afgesneden (`drawBrittle`) – hersteld
- Model **3**: Dunne armen en kleine schijf kloppen. De armen zijn overal even dik; in het echt lopen ze spits toe.
- Animatie **4**: Roeit met de armen. Goed.
- Voorstel: Armen laten toelopen en dwarsbandjes toevoegen.
- Omvang: klein

#### `featherstar` Haarster

- Tekenfouten:
  - het rode lijfje is er niet als hij zit en verschijnt ineens bij het opstijgen (beeld 1561) (`drawFeather`) – hersteld
- Model **4**: Twee kleuren armen die waaieren. Er zitten weinig zijtakjes aan, dus het lijken eerder twijgen dan veren.
- Animatie **5**: Waaieren, oprollen en zwemmen met om en om slaande armen: prachtig.
- Voorstel: Meer en langere zijtakjes, zodat het echt veren worden.
- Omvang: klein

#### `urchin` Zee-egel

- Tekenfouten:
  - logboekplaatje: de onderkant is recht afgesneden (`drawUrchin`) – hersteld
- Model **3**: Meteen een zee-egel, maar het lijf is een effen bal zonder licht of schaduw, en de stekels zijn stompe balken.
- Animatie **3**: Stekels bewegen een klein beetje.
- Voorstel: Stekels spits maken, lijf platter met een lichte bovenkant, stekels die naar gevaar wijzen.
- Omvang: klein

#### `sanddollar` Zanddollar

- Tekenfouten:
  - bij het ingraven verdwijnt de onderrand in één beeld (beeld 2731) (`drawSandDollar`) – hersteld
  - logboekplaatje: de onderrand is afgesneden (`drawSandDollar`) – hersteld
- Model **4**: Bloem en sleufjes kloppen.
- Animatie **4**: Kantelt en graaft zich half in, zoals echte zanddollars doen.
- Voorstel: Zo laten na het herstel.
- Omvang: klein

#### `seacucumber` Zeekomkommer

- Tekenfouten:
  - bij het samentrekken worden ook de bobbels en tentakels platgedrukt (beeld 3745) (`drawCucumber`) – hersteld
- Model **3**: Eenvoudig maar duidelijk. Perfect ovaal lijf zonder buikkant.
- Animatie **3**: Tentakels bewegen en hij krimpt bij gevaar. Het lijf zelf kruipt niet.
- Voorstel: Langzame golf door het lijf bij het kruipen en een lichtere buik.
- Omvang: klein

### Wormen

#### `xmastree` Kerstboomwormpjes

- Tekenfouten:
  - de lichte haartjes staan los van de takken en steken er schots en scheef buiten (`drawXmasTree`) – hersteld
- Model **4**: Twee kerstboompjes op koraal: leuk en juist.
- Animatie **4**: Schieten in een flits naar binnen als de duiker komt. Precies goed.
- Voorstel: Zo laten na het herstel.
- Omvang: klein

#### `lugworm` Wadpier

- Tekenfouten:
  - de ringen draaien niet mee met de worm en steken er links buiten (beeld 295-310) (`drawLugworm`) – hersteld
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
  - de rand van het klokscherm is een hoekige veelhoek (`drawCassio`) – hersteld
  - logboekplaatje: de onderrand is afgesneden (`drawCassio`) – hersteld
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
  - de groeven van het hersenkoraal steken onder de rand uit (`drawCoral`) – hersteld
  - de voet van het rode koraal steekt als een bolletje onder zijn buurman uit (`drawCoral`) – hersteld
  - buiskoraal: de donkere openingen zijn half afgedekt door de buis ernaast, waardoor er losse vlekken overblijven (`drawCoral`) – hersteld
- Model **4**: Vier soorten samen, elk goed te herkennen.
- Animatie **3**: De waaier wiegt licht. Koraal hoort verder stil te staan.
- Voorstel: 's Nachts poliepjes laten uitkomen.
- Omvang: klein

#### `anemone` Anemoon

- Tekenfouten:
  - logboekplaatje: de voet is onderaan afgesneden (`drawAnemone`) – hersteld
- Model **4**: Volle bos tentakels. De voet is een los ovaal dat er als een bal onder hangt.
- Animatie **4**: Tentakels golven en de visjes draaien eromheen. Leuk. De visjes staan soms rechtop (beeld 2225).
- Voorstel: Een zuil in plaats van een bal als voet.
- Omvang: klein

#### `sponges` Sponzen

- Tekenfouten:
  - logboekplaatje: de ringen van de vaasspons steken aan beide kanten uit (`drawSponges`) – hersteld
- Model **2**: Rechte, effen buizen die aan rioolpijpen doen denken. Onderaan recht afgesneden, alsof ze op het zand staan in plaats van vastzitten.
- Animatie **3**: Sponzen staan stil; dat klopt.
- Voorstel: Licht gebogen buizen met een dikkere rand, poriën en een gedeelde voet.
- Omvang: klein

#### `tunicate` Zakpijp

- Tekenfouten:
  - waar twee zakjes over elkaar vallen ontstaat een donkere naad (`drawTunicate`) – hersteld
  - de onderkant van de zakjes is door de wortel heen te zien als een recht blokje (`drawTunicate`) – hersteld
- Model **4**: Doorzichtige zakjes met oranje rand: klopt met de mangrovezakpijp.
- Animatie **4**: Krimpen en sluiten als de duiker komt.
- Voorstel: Zo laten na het herstel.
- Omvang: klein

### Reptielen

#### `turtle` Zeeschildpad

- Tekenfouten:
  - voor- en achterpoot beginnen met een recht, hoekig uiteinde dat over het schild ligt (`drawTurtle`) – hersteld
- Model **4**: Warm en herkenbaar, met een vriendelijke kop.
- Animatie **4**: De voorpoten slaan om en om; een zeeschildpad slaat ze tegelijk, als vleugels.
- Voorstel: Beide voorpoten samen laten slaan, met een korte glijpauze.
- Omvang: klein

#### `hawksbill` Karetschildpad

- Tekenfouten:
  - de voorpoot begint met een rechte, geel omlijnde bovenkant (`drawHawksbill`) – hersteld
- Model **4**: Snavel, gekarteld schild en geel randje kloppen.
- Animatie **5**: Eet spons, haalt adem en slaapt. Zeer compleet.
- Voorstel: Zo laten na het herstel.
- Omvang: klein

#### `loggerhead` Onechte karetschildpad

- Tekenfouten:
  - de lichte waterlijn steekt achter de staart uit en houdt vóór de kop ineens op (`drawLoggerhead`) – hersteld
  - de lichte keelvlek begint met een rechte verticale rand (`drawLoggerhead`) – hersteld
  - de voorpoot begint met een rechte, hoekige bovenkant (`drawLoggerhead`) – hersteld
- Model **3**: Een jonge schildpad met grote kop. Hij ligt vaak onzichtbaar in het wier.
- Animatie **4**: Duikt onder als de duiker komt. Goed.
- Voorstel: Iets lichter schild voor meer contrast met het wier.
- Omvang: klein

#### `leatherback` Lederschildpad

- Tekenfouten:
  - de rijen stippen lopen bij de staart over de rand en worden half afgesneden (`drawLeatherback`) – hersteld
- Model **5**: Ribbels, lange voorpoten en roze vlek op de kop: precies de lederschildpad.
- Animatie **4**: Slaat beide voorpoten samen en rustig. Klopt.
- Voorstel: Zo laten na het herstel.
- Omvang: klein

#### `seakrait` Zeekrait

- Tekenfouten:
  - opgerold: de banden kruisen elkaar en worden streepjes die buiten het lijf steken (beeld 382-1233) (`drawKrait`) – hersteld
  - de banden steken een beetje buiten het lijf uit (`drawKrait`) – hersteld
  - de gele snuit is een los ovaal dat voor de kop hangt (`drawKrait`) – hersteld
  - springt in één beeld naar een andere plek als hij gaat kruipen of zoeken (beeld 746 en 3800) (`FAUNA.seakrait.after`) – hersteld
- Model **3**: Banden kloppen, maar de staart is rond terwijl een zeekrait een platte peddelstaart heeft.
- Animatie **4**: Kronkelt goed en zoekt in spleten.
- Voorstel: Peddelstaart toevoegen.
- Omvang: klein

#### `seasnake` Geelbuikzeeslang

- Tekenfouten:
  - onder de kop houdt de gele buik op met een trapje (`drawSeaSnake`) – hersteld
  - het staartblad is een losse schijf die niet aansluit op het lijf (`drawSeaSnake`) – hersteld
- Model **4**: Zwarte rug, gele buik en gevlekte staart kloppen.
- Animatie **4**: Komt boven om te ademen en jaagt. Goed.
- Voorstel: Zo laten na het herstel.
- Omvang: klein

#### `iguana` Zeeleguaan

- Tekenfouten:
  - twee stekels zweven los boven de nek (`drawIguana`) – hersteld
  - de poten zijn hoekig en beginnen recht afgesneden onder het lijf (`drawIguana`) – hersteld
  - shiny: het rode oog valt weg tegen de rode kop (`drawIguana`) – hersteld
- Model **3**: Kam en lange staart zijn goed, maar de poten lijken op haken en de kop heeft geen bek.
- Animatie **4**: De staart golft, hij graast en klimt omhoog voor lucht.
- Voorstel: Poten met tenen, een bek en een stompe snuit.
- Omvang: klein

#### `crocodile` Zeekrokodil

- Tekenfouten:
  - de rugstekels vormen een trapje met een lichte kier waar de staart begint (`drawCrocodile`) – hersteld
  - de lichte buik begint achteraan met een rechte verticale rand (`drawCrocodile`) – hersteld
  - logboekplaatje: staart en snuit zijn afgesneden (`drawCrocodile`) – hersteld
- Model **4**: Tanden, oog en kam: meteen een krokodil.
- Animatie **4**: Staart zwaait en de poten peddelen rustig.
- Voorstel: Zo laten na het herstel.
- Omvang: klein

### Walvissen en dolfijnen

#### `porpoise` Bruinvis

- Tekenfouten:
  - de rugvin zweeft boven de rug, met een lichte kier in elk beeld (`drawPorpoise`) – hersteld
- Model **3**: Een bruinvis heeft een lage, driehoekige rugvin; deze is hoog en spits. Het lijf klopt.
- Animatie **3**: Slaat op en neer, maar alleen de staart kantelt en het lijf blijft stijf. Hij komt boven om te ademen.
- Voorstel: Lagere rugvin en het achterlijf laten meebuigen.
- Omvang: klein

#### `dolphins` Dolfijnen

- Tekenfouten:
  - het omdraaien gebeurt in één beeld, zonder draai (beeld 1061) (`drawDolphin`) – hersteld
- Model **4**: Sierlijk, met een duidelijke snuit. Meteen een dolfijn.
- Animatie **4**: Springt in bogen en door de ring. Leuk. Het lijf zelf buigt nauwelijks.
- Voorstel: Lijf laten meebuigen met de sprong.
- Omvang: middel

#### `falsekiller` Zwarte zwaardwalvis

- Tekenfouten:
  - de rugvin zweeft boven de rug, met een lichte kier (`drawFalseOne`) – hersteld
  - de lichte buikvlek begint en eindigt met een schuine, rechte rand (`drawFalseOne`) – hersteld
- Model **3**: Slank en donker klopt. De rugvin is lichter dan de rug en lijkt daardoor een los deel.
- Animatie **3**: Alleen de staart kantelt.
- Voorstel: Rugvin in de rugkleur en achterlijf laten meebuigen.
- Omvang: klein

#### `pilotwhale` Griend

- Tekenfouten:
  - er loopt een dunne lichte naad tussen rugvin en rug (`drawPilot`) – hersteld
  - de lichte zadelvlek en de keelvlek eindigen met een rechte rand (`drawPilot`) – hersteld
- Model **4**: Bolle kop en lage, brede rugvin: precies een griend.
- Animatie **3**: Drie dieren, elk met een eigen tempo. Het lijf blijft stijf.
- Voorstel: Achterlijf laten meebuigen.
- Omvang: klein

#### `orca` Orka

- Tekenfouten:
  - de rugvin zweeft boven de rug, met een lichte kier (`drawOrca`) – hersteld
  - de grijze zadelvlek steekt boven de rug uit en eindigt schuin afgesneden (`drawOrca`) – hersteld
  - de witte flankvlek sluit met een zaagtandje aan op de witte buik (`drawOrca`) – hersteld
  - de voorvin begint met een hoekige punt op de witte buik (`drawOrca`) – hersteld
- Model **3**: Meteen een orka. Het oog is haast onzichtbaar en de kin is zwart, terwijl die wit hoort te zijn.
- Animatie **3**: Alleen de staart kantelt; het lijf blijft stijf.
- Voorstel: Witte kin, oog met een lichtpuntje en achterlijf laten meebuigen.
- Omvang: middel

#### `beluga` Beluga

- Tekenfouten:
  - de donkere buikvlek steekt achteraan onder het lijf uit (`drawBeluga`) – hersteld
  - vóór de buikvlek zit een uitstulping van een half bedekte vin (`drawBeluga`) – hersteld
- Model **3**: Bolle kop en glimlach zijn goed. De buikvlek lijkt op een los ovaal.
- Animatie **3**: Alleen de staart kantelt. Een beluga kan juist zijn kop draaien.
- Voorstel: Buikschaduw die de lijn van het lijf volgt; kop licht laten knikken.
- Omvang: klein

#### `narwhal` Narwal

- Tekenfouten:
  - het oog valt half over een vlek (`drawNarwhal`) – hersteld
  - de slagtand begint als een rond uiteinde bovenop de kop (`drawNarwhal`) – hersteld
- Model **4**: Slagtand met draaiing en gevlekte rug: heel herkenbaar.
- Animatie **3**: Alleen de staart kantelt.
- Voorstel: Achterlijf laten meebuigen.
- Omvang: klein

#### `spermwhale` Potvis

- Tekenfouten:
  - het blaasgat steekt als een zwart haakje boven de kop uit (`drawSpermWhaleShape`) – hersteld
  - bij de staart zit een hoekig trapje tussen lijf en staartvin (`drawSpermWhaleShape`) – hersteld
  - de lichte onderkaak steekt achteraan uit met een rond uiteinde (`drawSpermWhaleShape`) – hersteld
- Model **4**: Vierkante kop, knobbels en rimpels: uitstekend herkenbaar.
- Animatie **3**: Rustig en zwaar. Alleen de staart kantelt.
- Voorstel: Achterlijf laten meebuigen en de bek openen bij de reuzeninktvis.
- Omvang: klein

#### `humpback` Bultrug

- Tekenfouten:
  - de lange borstvin begint met een recht, hoekig blok op de borst (`drawHumpback`) – hersteld
  - de keelgroeven beginnen achteraan met een rechte verticale rand (`drawHumpback`) – hersteld
  - er loopt een lichte naad tussen rugvin en rug, en de rugvin is achteraan recht afgesneden (`drawHumpback`) – hersteld
- Model **3**: De lange witte vinnen kloppen. De knobbels op de kop staan in een strak rooster.
- Animatie **3**: De borstvinnen wieken goed. Het achterlijf blijft stijf.
- Voorstel: Knobbels los verdelen, een gebogen rugvin en het achterlijf laten meebuigen.
- Omvang: middel

#### `finwhale` Gewone vinvis

- Tekenfouten:
  - de keelgroeven steken onder het lijf uit als een blokje losse strepen (`drawBigWhale`) – hersteld
  - de rugvin is achteraan recht afgesneden (`drawBigWhale`) – hersteld
  - logboekplaatje: de staart is afgesneden (`drawBigWhale`) – hersteld
- Model **3**: Lang en slank klopt. De witte rechterkaak, zijn beste kenmerk, ontbreekt.
- Animatie **3**: Alleen de staart kantelt.
- Voorstel: Witte onderkaak als hij naar rechts zwemt; achterlijf laten meebuigen.
- Omvang: klein

#### `bluewhale` Blauwe vinvis

- Tekenfouten:
  - de keelgroeven steken onder het lijf uit als een blokje losse strepen (`drawBigWhale`) – hersteld
  - lichte vlekken steken bij de rug en vóór de rugvin buiten het lijf uit (`drawBigWhale`) – hersteld
  - tussen rugvin en rug zit een lichte kier en de vin is recht afgesneden (`drawBigWhale`) – hersteld
  - logboekplaatje: de staart is afgesneden (`drawBigWhale`) – hersteld
- Model **3**: Kleur en vlekken kloppen. De kop is te spits; hij hoort breed en vlak te zijn.
- Animatie **3**: Alleen de staart kantelt.
- Voorstel: Bredere, vlakke kop en het achterlijf laten meebuigen.
- Omvang: klein

### Andere zeezoogdieren

#### `dugong` Doejong

- Tekenfouten:
  - de lichte snuit begint met een rechte rand over de kop en sluit niet aan op de lichte buik (`drawDugong`) – hersteld
- Model **4**: Walvisstaart en neerhangende snuit onderscheiden hem goed van de lamantijn. De staartpunten zijn recht afgesneden.
- Animatie **5**: Graast met zandwolkjes en komt boven om te ademen. Uitstekend.
- Voorstel: Zo laten na het herstel.
- Omvang: klein

#### `manatee` Lamantijn

- Tekenfouten:
  - twee van de drie littekens steken buiten de groene algenvlek, het achterste is half afgedekt (`drawManatee`) – hersteld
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
  - de neus is wit in plaats van donker, omdat hij de kleur van het lichtpuntje in het oog houdt (`drawSealion`) – hersteld
  - de achterflippers beginnen met een recht blokje naast het lijf (`drawSealion`) – hersteld
- Model **4**: Slank, met oortjes en lange voorflippers: klopt.
- Animatie **4**: Wiekt met de voorflippers en zwemt in lussen. Goed.
- Voorstel: Zo laten na het herstel.
- Omvang: klein

#### `seal` Zeehond

- Tekenfouten:
  - de V van de neus steekt als een los haakje buiten de snuit (`drawSeal`) – hersteld
  - logboekplaatje: staart en snorharen zijn afgesneden (`drawSeal`) – hersteld
  - de voorflipper heeft de kleur van het lijf en dekt stippen half af (`drawSeal`) – hersteld
- Model **2**: Een rij losse ovalen: lijf, kop en snuit. Veel eenvoudiger dan de grijze zeehond en de weddellzeehond. De stippen staan op een rechte rij.
- Animatie **3**: Zwemt in grote bogen en vlucht voor een orka. De staart slaat op en neer; een zeehond slaat zijwaarts.
- Voorstel: Opnieuw tekenen in de stijl van de weddellzeehond, met een ronde kop.
- Omvang: middel

#### `greyseal` Grijze zeehond

- Tekenfouten:
  - logboekplaatje: de staart is afgesneden (`drawGreySeal`) – hersteld
- Model **4**: Lange rechte neus: precies het verschil met de gewone zeehond. De snuit is wel erg spits.
- Animatie **5**: Slaapt rechtop als een fles, met de neus boven water. Uitstekend.
- Voorstel: Snuit iets stomper.
- Omvang: klein

#### `weddell` Weddellzeehond

- Tekenfouten:
  - één lichte vlek valt over de buik heen en krijgt daar een andere kleur (`drawWeddell`) – hersteld
- Model **5**: Klein vriendelijk kopje, grote vlekken: heel goed.
- Animatie **3**: Zwemt goed, maar heeft geen eigen gedrag.
- Voorstel: Laten rusten onder het ijs bij een ademgat.
- Omvang: klein

#### `leopardseal` Luipaardrob

- Tekenfouten:
  - de neus is wit in plaats van donker, omdat hij de kleur van het lichtpuntje in het oog houdt (`drawLeopardSeal`) – hersteld
  - de voorflipper begint met een rechte, hoekige bovenkant op de buik (`drawLeopardSeal`) – hersteld
  - springt in één beeld omlaag na het gapen (beeld 1846) (`drawLeopardSeal`) – hersteld
- Model **4**: Grote kop en brede grijns: goed te onderscheiden.
- Animatie **4**: Loert onder het ijs en gaapt met al zijn tanden. Sterk.
- Voorstel: Zo laten na het herstel.
- Omvang: klein

#### `walrus` Walrus

- Tekenfouten:
  - boven water: de lichte waterlijn loopt over de snuit en stopt halverwege het lijf (`drawWalrus`) – hersteld
  - het lijf is bij de staart hoekig afgesneden (`drawWalrus`) – hersteld
  - logboekplaatje: de staart is afgesneden (`drawWalrus`) – hersteld
- Model **4**: Slagtanden, snorharen en plooien kloppen.
- Animatie **5**: Duikt, woelt schelpen los en komt weer boven. Uitstekend.
- Voorstel: Zo laten na het herstel.
- Omvang: klein

#### `polarbear` IJsbeer

- Tekenfouten:
  - bij klimmen en springen is de neus wit in plaats van zwart (`drawBearClimb`, `drawBearUnder`) – hersteld
  - bij springen en opduiken heeft het oor geen binnenkant, daarbuiten wel (`drawBearUnder`) – hersteld
  - bij het bovenkomen klapt hij in één beeld van rechtop naar plat (beeld 1370-1379) (`moveBear`, `drawBearUnder`) – hersteld
- Model **3**: De kop is goed. Het lijf is een rechte balk die achteraan hoekig is afgesneden, en er is geen staartje.
- Animatie **4**: Peddelt, klimt op het ijs en springt er weer af. Heel leuk.
- Voorstel: Ronde achterkant met een staartje en dikkere poten.
- Omvang: middel

### Zeevogels

#### `pelican` Pelikaan

- Tekenfouten:
  - in slaapstand en bij het scheppen zit er een hoekige knik waar de hals op het lijf komt (`drawPelican`) – hersteld
  - de keelzak begint met een rechte rand die buiten de kop steekt (`drawPelican`) – hersteld
- Model **4**: Snavel met keelzak: meteen een pelikaan.
- Animatie **5**: Schept, laat het water eruit lopen en slikt door. Uitstekend.
- Voorstel: Zo laten na het herstel.
- Omvang: klein

#### `cormorant` Aalscholver

- Tekenfouten:
  - bij het drogen steekt de hals als een donkere stomp over het lijf tot onder de waterlijn (`drawCormorant`) – hersteld
  - onder water ontbreekt het oog (`drawCormorant`) – hersteld
  - gaat in één beeld van duiken naar stijgen (beeld 326) (`drawCormorant`) – hersteld
  - wisselt in één beeld tussen de drijvende en de duikende tekening; er is geen tussenhouding (`drawCormorant`) – hersteld
- Model **2**: Boven water herkenbaar. Onder water zijn het drie ovalen met een kegel als snavel. Het lijf is te dik en de staart te klein.
- Animatie **3**: Vleugels drogen is een mooi gebaar. Onder water beweegt alleen de staart; hij hoort met zijn poten te trappen.
- Voorstel: Onder water opnieuw tekenen: lange hals, haaksnavel, oog en trappende poten.
- Omvang: middel

#### `eider` Eidereend

- Tekenfouten:
  - onder water ontbreken het oog en de groene nekvlek (`drawEider`) – hersteld
  - springt in één beeld van plaats als hij bovenkomt (beeld 3810) (`drawEider`) – hersteld
  - de kop knikt in één beeld om bij het duiken en stijgen (beeld 280) (`drawEider`) – hersteld
  - wisselt in één beeld tussen de drijvende en de duikende tekening; er is geen tussenhouding (`drawEider`) – hersteld
- Model **3**: Boven water uitstekend. Onder water valt hij uiteen in losse ovalen en lijkt hij een andere vogel.
- Animatie **4**: Duikt naar mosselen en eet ze boven op. Goed.
- Voorstel: De tekening onder water laten lijken op die erboven.
- Omvang: middel

#### `gannet` Jan-van-gent

- Tekenfouten:
  - in vlucht steekt de staart als een los driehoekje onder de vleugel uit (`drawGannet`) – hersteld
  - de donkere vleugelpunt begint op het water met een rechte rand die buiten het lijf steekt (`drawGannet`) – hersteld
  - wisselt in één beeld tussen de drijvende en de duikende tekening; er is geen tussenhouding (`drawGannet`) – hersteld
- Model **4**: Gele kop en blauwe snavel kloppen.
- Animatie **4**: Stort zich als een pijl in het water. Heel goed.
- Voorstel: Zo laten na het herstel.
- Omvang: klein

#### `puffin` Papegaaiduiker

- Tekenfouten:
  - bij het klapperen zweven de vleugels los boven de rug (beeld 792 en 2520) (`drawPuffin`) – hersteld
  - gaat in één beeld van duiken naar stijgen (beeld 1931) (`drawPuffin`) – hersteld
  - wisselt in één beeld tussen de drijvende en de duikende tekening; er is geen tussenhouding (`drawPuffin`) – hersteld
- Model **4**: Kleurige snavel met visjes erin. Direct herkenbaar.
- Animatie **4**: Vliegt onder water met zijn vleugels, zoals het hoort.
- Voorstel: Zo laten na het herstel.
- Omvang: klein

#### `albatross` Albatros

- Tekenfouten:
  - de uitgeslagen vleugel begint met een recht blokje op de rug (`drawAlbatross`) – hersteld
  - de grijze rugvlek houdt bij de hals op met een rechte verticale rand (`drawAlbatross`) – hersteld
- Model **4**: Haaksnavel en lange smalle vleugels kloppen.
- Animatie **4**: Rent over het water om op te stijgen. Mooi en waar.
- Voorstel: Zo laten na het herstel.
- Omvang: klein

#### `penguins` Pinguïns

- Tekenfouten:
  - de flipper begint met een recht, hoekig uiteinde op de borst (`drawPenguins`) – hersteld
  - de gele oorvlek is een hoekig blokje (`drawPenguins`) – hersteld
  - keert onder water in één beeld van stijgen naar dalen (beeld 666) (`drawPenguins`) – hersteld
- Model **3**: Een keizerspinguïn heeft een smalle donkere snavel met een oranje streep en donkere poten. Deze heeft een oranje snavel en oranje poten.
- Animatie **4**: Vliegt door het water met een bellenspoor. De flippers slaan goed.
- Voorstel: Snavel en poten in de juiste kleur; dat past ook beter bij de keizerspinguïn.
- Omvang: klein
