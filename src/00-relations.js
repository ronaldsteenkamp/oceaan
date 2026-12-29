  // ---- who eats whom: the relations between the animals ------------------------------------------------------
  // The one place where relations are written down. The web in the logbook (18-z-web.js) draws its lines from this list
  // and makes its sentences from it, so the two can never disagree. Only relations that exist in real life.
  //
  //   [who, kind, whom, source, extra]
  //   who, whom   keys of ANIMALS. The line runs from who to whom: hunter > prey, shelterer > protector, cleaner > client
  //   kind        hunt   jaagt op            \  one kind of line; eat is for coral, sponges, shells, krill and the like,
  //               eat    eet                 /  where "hunts" would sound silly
  //               hide   schuilt bij
  //               clean  maakt schoon
  //               team   jaagt samen met     no direction: write the pair down once
  //   source      where it comes from: "note:key" or "fact:key" (the texts of that animal in 00-animals.js), "play" (it
  //               happens in the ocean itself) or the address of a reliable source
  //   extra       { who: [nl, en] } when it is only true for some of a group (a plural), { often: [nl, en] } for "soms"
  //
  // A new animal: add its lines here, and give it a free spot in WEB_SPOTS. An animal without relations needs nothing;
  // the web shows it in the row of animals without a line. The self-test says what is missing.
  const RELATIONS = [
    // warm water
    ["triggerfish", "eat", "urchin", "note:triggerfish"],
    ["lionfish", "hunt", "fish", "note:lionfish"],
    ["pelican", "hunt", "fish", "note:pelican"],
    ["sawfish", "hunt", "fish", "fact:sawfish"],
    ["whaleshark", "eat", "fish", "fact:whaleshark"],
    ["seakrait", "hunt", "moray", "note:seakrait"],
    ["hawksbill", "eat", "sponges", "fact:hawksbill"],
    ["moorish", "eat", "sponges", "note:moorish"],
    ["parrotfish", "eat", "coral", "fact:parrotfish"],
    ["crownthorns", "eat", "coral", "fact:crownthorns"],
    ["slugs", "eat", "anemone", "note:slugs", { who: ["sommige zeenaaktslakken", "some sea slugs"] }],
    ["clown", "hide", "anemone", "note:clown"],
    ["goby", "hide", "pistol", "fact:goby", { who: ["sommige grondels", "some gobies"] }],
    ["hermit", "hide", "anemone", "https://www.nature.com/articles/230401a0", { who: ["sommige heremietkreeften", "some hermit crabs"] }],
    ["cleaners", "clean", "grouper", "play"],
    ["cleaners", "clean", "manta", "https://link.springer.com/article/10.1007/s00227-020-3674-2"],
    ["grouper", "team", "moray", "note:grouper"],
    ["octopus", "team", "grouper", "https://pmc.ncbi.nlm.nih.gov/articles/PMC11541198"],
    ["octopus", "hunt", "crab", "https://link.springer.com/doi/10.1007/s00227-003-1144-2"],
    // the open ocean and the deep
    ["marlin", "hunt", "fish", "fact:marlin"],
    ["swordfish", "hunt", "fish", "fact:swordfish"],
    ["thresher", "hunt", "fish", "fact:thresher"],
    ["dolphins", "hunt", "fish", "play"],
    ["tuna", "hunt", "flyingfish", "https://pmc.ncbi.nlm.nih.gov/articles/PMC11286940"],
    ["sunfish", "eat", "jelly", "fact:sunfish"],
    ["leatherback", "eat", "jelly", "note:leatherback"],
    ["glaucus", "eat", "manowar", "fact:glaucus"],
    ["spermwhale", "hunt", "squid", "fact:spermwhale"],
    ["spermwhale", "hunt", "giant", "fact:spermwhale"],
    ["pilotwhale", "hunt", "squid", "https://www.fisheries.noaa.gov/species/long-finned-pilot-whale"],
    ["viperfish", "hunt", "lantern", "https://www.nature.com/articles/s41598-020-77222-8"],
    // cool seas
    ["puffin", "hunt", "sandeel", "note:sandeel"],
    ["porpoise", "hunt", "sandeel", "note:sandeel"],
    ["cod", "hunt", "sandeel", "https://www.vliz.be/imisdocs/publications/315953.pdf"],
    ["cod", "hunt", "shrimp", "https://www.vliz.be/imisdocs/publications/315953.pdf"],
    ["gannet", "hunt", "fish", "play"],
    ["gannet", "hunt", "herring", "https://int-res.com/abstracts/meps/v200/p257-264"],
    ["cormorant", "hunt", "fish", "fact:cormorant"],
    ["sheephead", "eat", "urchin", "note:sheephead"],
    ["otters", "eat", "urchin", "https://usgs.gov/publications/dynamic-and-context-dependent-keystone-species-effects-kelp-forests"],
    ["wolffish", "eat", "urchin", "fact:wolffish"],
    ["wolffish", "eat", "crab", "fact:wolffish"],
    ["leopardshark", "eat", "crab", "note:leopardshark"],
    ["starfish", "eat", "cockle", "fact:cockle"],
    ["eider", "eat", "cockle", "fact:eider"],
    ["shorecrab", "eat", "cockle", "https://int-res.com/abstracts/meps/v513/p1-15"],
    ["flatfish", "eat", "lugworm", "https://int-res.com/abstracts/meps/v416/p215-227"],
    ["seal", "hunt", "flounder", "https://research.wur.nl/en/publications/impact-of-harbour-seals-on-declining-fish-stocks-in-and-around-th/"],
    ["seal", "hunt", "flatfish", "https://research.wur.nl/en/publications/impact-of-harbour-seals-on-declining-fish-stocks-in-and-around-th/"],
    ["greyseal", "hunt", "porpoise", "https://pmc.ncbi.nlm.nih.gov/articles/PMC4262184"],
    ["greatwhite", "hunt", "sealion", "https://www.nps.gov/pore/learn/nature/white-sharks.htm"],
    ["greatwhite", "hunt", "seal", "https://www.nps.gov/pore/learn/nature/white-sharks.htm"],
    // the polar seas
    ["orca", "hunt", "seal", "note:orca"],
    ["orca", "hunt", "weddell", "https://digitalcommons.unl.edu/usdeptcommercepub/306"],
    ["leopardseal", "hunt", "penguins", "fact:leopardseal"],
    ["leopardseal", "eat", "krill", "fact:leopardseal"],
    ["bluewhale", "eat", "krill", "note:bluewhale"],
    ["finwhale", "eat", "krill", "https://www.antarctica.gov.au/about-antarctica/animals/whales/fin-whale/"],
    ["humpback", "eat", "krill", "https://www.fisheries.noaa.gov/species/humpback-whale"],
    ["humpback", "hunt", "fish", "note:humpback"],
    ["icefish", "eat", "krill", "https://research.wur.nl/en/publications/diet-of-two-icefish-species-from-the-south-shetland-islands-and-e"],
    ["narwhal", "hunt", "polarcod", "note:polarcod"],
    ["beluga", "hunt", "polarcod", "note:polarcod"],
    ["polarbear", "hunt", "beluga", "https://pubs.aina.ucalgary.ca/arctic/Arctic43-2-99.pdf", { often: ["soms", "sometimes"] }],
  ];

  // How an animal is called in a sentence. Most are simply "de" / "the" and the name in small letters; here are the
  // others: [nl, en] and, after that, whether it is a plural in Dutch and in English.
  const WEB_WORDS = {
    fish: ["scholen vissen", "schools of fish", true, true], cleaners: ["poetsvisjes", "cleaner wrasse", true, true],
    dolphins: ["dolfijnen", "dolphins", true, true], penguins: ["pinguïns", "penguins", true, true],
    squid: ["inktvisjes", "squid", true, true], sandeel: ["zandspieringen", "sand eels", true, true],
    shrimp: ["garnalen", "brown shrimp", true, true], sponges: ["sponzen", "sponges", true, true],
    coral: ["koraal", "coral"], krill: ["krill", "krill"], pistol: ["de pistoolgarnaal", "the pistol shrimp"],
    manowar: ["het Portugees oorlogsschip", "the Portuguese man o' war"],
  };

  // The fixed place of every animal in the web: [column, row]. An animal never moves, so the web only grows. Animals of
  // the same water stay together: warm water top left, open and deep sea top right, cool seas bottom left, poles bottom right.
  const WEB_SPOTS = {
    slugs: [1, 0], squid: [8, 0], pilotwhale: [9, 0],
    clown: [0, 1], anemone: [1, 1], hawksbill: [2, 1], manta: [3, 1], cleaners: [4, 1], parrotfish: [5, 1], giant: [7, 1], spermwhale: [8, 1], glaucus: [9, 1], sunfish: [10, 1], viperfish: [11, 1],
    hermit: [1, 2], sponges: [2, 2], moray: [3, 2], grouper: [4, 2], coral: [5, 2], whaleshark: [6, 2], pelican: [7, 2], dolphins: [8, 2], manowar: [9, 2], jelly: [10, 2], lantern: [11, 2],
    pistol: [1, 4], moorish: [2, 3], seakrait: [3, 3], octopus: [4, 3], crownthorns: [5, 3], lionfish: [6, 3], thresher: [9, 3], leatherback: [10, 3], flyingfish: [11, 3],
    goby: [1, 3], triggerfish: [2, 4], leopardshark: [3, 4], crab: [4, 4], sawfish: [6, 4], fish: [8, 4], marlin: [9, 4], penguins: [10, 4], tuna: [11, 4],
    sheephead: [1, 5], urchin: [2, 5], wolffish: [3, 5], herring: [4, 5], gannet: [5, 5], cormorant: [7, 5], swordfish: [8, 5], humpback: [9, 5], leopardseal: [10, 5],
    greatwhite: [0, 6], sealion: [1, 6], otters: [2, 6], shrimp: [3, 6], cod: [4, 6], shorecrab: [5, 6], bluewhale: [8, 6], krill: [9, 6], finwhale: [10, 6],
    seal: [0, 7], flatfish: [1, 7], lugworm: [2, 7], porpoise: [3, 7], sandeel: [4, 7], cockle: [5, 7], eider: [6, 7], polarbear: [8, 7], narwhal: [9, 7], icefish: [10, 7],
    flounder: [0, 8], orca: [1, 8], weddell: [2, 8], greyseal: [3, 8], puffin: [4, 8], starfish: [5, 8], beluga: [8, 8], polarcod: [9, 8],
  };
