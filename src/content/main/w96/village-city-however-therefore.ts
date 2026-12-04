import type { Lesson } from "../../types";

/** Week 96, Day 3 (CURRICULUM §6): however and therefore to link two sentences — The rent is lower in the village. However, there are fewer buses. */
export const day: Lesson = {
  id: "village-city-however-therefore",
  kind: "lesson",
  title: { en: "However, Therefore", te: "అయినా, అందుకే" },
  subtitle: "however and therefore between two sentences",
  summary: {
    en: "Learn to link two sentences a little formally: The rent is lower in the village. However, there are fewer buses.",
    te: "రెండు వాక్యాలను కొంచెం ఫార్మల్‌గా కలపడం నేర్చుకుందాం: The rent is lower in the village. However, there are fewer buses.",
  },
  seo: {
    title: "However and Therefore in English for Telugu Speakers",
    description:
      "Say The rent is lower in the village. However, there are fewer buses. Simple lessons for Telugu speakers on however and therefore.",
  },
  pattern: [
    { text: "The rent is lower.", role: "what" },
    { text: "However,", role: "when" },
    { text: "there are", role: "action" },
    { text: "fewer buses.", role: "what" },
  ],
  core: [
    { en: "The rent is lower in the village. However, there are fewer buses.", te: "ఊర్లో అద్దె తక్కువ. అయితే, బస్సులు తక్కువ.", extra: ["although"] },
    { en: "The house is close to the hospital; therefore, it suits me.", te: "ఇల్లు ఆసుపత్రికి దగ్గర; అందుకే నాకు సరిపోతుంది.", extra: ["however,"] },
    { en: "The flat is small. However, it's very bright and airy.", te: "ఫ్లాట్ చిన్నదే. అయితే, బాగా వెలుతురు, గాలి వస్తాయి.", extra: ["but"] },
    { en: "There's no lift in the building. Therefore, it's hard for older people.", te: "బిల్డింగ్‌లో lift లేదు. అందుకే పెద్దవాళ్ళకి కష్టం.", extra: ["because"] },
    { en: "The locality is quiet and green. However, the shops are a little far.", te: "ఆ ఏరియా ప్రశాంతంగా, పచ్చగా ఉంటుంది. అయితే, షాపులు కొంచెం దూరం.", extra: ["therefore,"] },
    { en: "The flat is on the fourth floor. However, the lift works well.", te: "ఫ్లాట్ నాలుగో ఫ్లోర్‌లో ఉంది. అయితే, lift బాగా పనిచేస్తుంది." },
    { en: "The bus stand is very close; therefore, I won't need an auto.", te: "బస్టాండ్ చాలా దగ్గర; అందుకే నాకు auto అవసరం ఉండదు." },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Look at a house or flat advertisement in the paper or on a wall. Say one good point and one problem, with however.",
    te: "పేపర్‌లో గానీ గోడ మీద గానీ ఒక ఇల్లు, ఫ్లాట్ ప్రకటన చూడండి. ఒక మంచి విషయం, ఒక సమస్య however తో చెప్పండి.",
  },
  words: [
    { en: "however", te: "అయితే, అయినా (కొత్త వాక్యం మొదట్లో)" },
    { en: "therefore", te: "అందుకే (కొంచెం ఫార్మల్)" },
    { en: "square feet", te: "చదరపు అడుగులు" },
    { en: "property agent", te: "ఇళ్ళు చూపించే ఏజెంట్" },
    { en: "locality", te: "ఏరియా, ప్రాంతం" },
  ],
  grammar: ["connectors", "comparatives-superlatives", "there-is-are"],
  topics: ["home", "money", "people"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "However and therefore start a new sentence", te: "However, therefore కొత్త వాక్యం మొదలుపెడతాయి" },
      body: {
        en: "However means but, and therefore means so; both are a little formal. They usually start the second sentence, with a comma after them.",
        te: "However అంటే but లాంటిది, therefore అంటే so లాంటిది; కొంచెం ఫార్మల్. రెండో వాక్యం మొదట్లో వచ్చి, తర్వాత comma తీసుకుంటాయి.",
      },
      bridge: {
        te: ["ఊర్లో అద్దె తక్కువ.", "అయితే,", "బస్సులు", "తక్కువ."],
        en: [
          { text: "The rent is lower in the village.", role: "what" },
          { text: "However,", role: "when" },
          { text: "there are", role: "action" },
          { text: "fewer buses.", role: "what" },
        ],
      },
      examples: [
        { en: "The rent is lower in the village. However, there are fewer buses.", te: "ఊర్లో అద్దె తక్కువ. అయితే, బస్సులు తక్కువ." },
        { en: "The house is close to the hospital; therefore, it suits me.", te: "ఇల్లు ఆసుపత్రికి దగ్గర; అందుకే నాకు సరిపోతుంది." },
        { en: "The bus stand is very close; therefore, I won't need an auto.", te: "బస్టాండ్ చాలా దగ్గర; అందుకే నాకు auto అవసరం ఉండదు." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Everyday or a little formal?", te: "మామూలుగానా, కొంచెం ఫార్మల్‌గానా?" },
      items: [
        {
          form: "…, but …",
          useFor: { en: "Everyday talk, in one sentence.", te: "రోజువారీ మాటల్లో, ఒకే వాక్యంలో." },
          example: { en: "The flat is small, but it's very bright.", te: "ఫ్లాట్ చిన్నదే, కానీ బాగా వెలుతురు వస్తుంది." },
        },
        {
          form: "However, …",
          useFor: { en: "Like but, at the start of a new sentence; a little formal.", te: "but లాంటిదే, కొత్త వాక్యం మొదట్లో; కొంచెం ఫార్మల్." },
          example: { en: "The locality is quiet and green. However, the shops are a little far.", te: "ఆ ఏరియా ప్రశాంతంగా, పచ్చగా ఉంటుంది. అయితే, షాపులు కొంచెం దూరం." },
        },
        {
          form: "…, so …",
          useFor: { en: "Everyday talk, for the result.", te: "రోజువారీ మాటల్లో, ఫలితం చెప్పడానికి." },
          example: { en: "The bus stand is close, so I walk there.", te: "బస్టాండ్ దగ్గరే, అందుకే నడిచే వెళ్తాను." },
        },
        {
          form: "Therefore, …",
          useFor: { en: "Like so, a little formal, after a full stop or a semicolon.", te: "so లాంటిదే, కొంచెం ఫార్మల్; full stop లేదా semicolon తర్వాత." },
          example: { en: "There's no lift in the building. Therefore, it's hard for older people.", te: "బిల్డింగ్‌లో lift లేదు. అందుకే పెద్దవాళ్ళకి కష్టం." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      wrong: "The bus stand is very close. However, I won't need an auto.",
      right: "The bus stand is very close. Therefore, I won't need an auto.",
      why: {
        en: "However brings in a problem or a surprise; for a result, use therefore, like Telugu అందుకే.",
        te: "However ఒక సమస్యనో, ఆశ్చర్యాన్నో తెస్తుంది; ఫలితం చెప్పాలంటే therefore, తెలుగు 'అందుకే' లాగా.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "article",
      wrong: "The flat is in good locality. However, it's a little costly.",
      right: "The flat is in a good locality. However, it's a little costly.",
      why: {
        en: "One locality needs a before it; Telugu has no word for a, so we drop it.",
        te: "ఒక locality కాబట్టి ముందు a కావాలి; తెలుగులో a లాంటి పదం లేదు, అందుకే వదిలేస్తాం.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "preposition",
      prompt: {
        en: "The agent showed you a flat. It's cheap, but it's far from the bus stand. Tell a friend in two sentences.",
        te: "ఏజెంట్ ఒక ఫ్లాట్ చూపించారు. అది చవకే, కానీ బస్టాండ్‌కి దూరం. స్నేహితులకి రెండు వాక్యాల్లో చెప్పండి.",
      },
      options: [
        "The flat is cheap. However, it's far from the bus stand.",
        "The flat is cheap. Therefore, it's far from the bus stand.",
        "The flat is cheap. However, it's far to the bus stand.",
      ],
      answer: 0,
      why: {
        en: "Being far away is a problem, so use however; and English says far from, not far to.",
        te: "చవక ఫ్లాట్ దూరంగా ఉండటం ఒక సమస్య, అందుకే however; ఇంగ్లీష్‌లో far from అంటారు, far to కాదు.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "The flat has no lift, and I have knee pain. ___, it doesn't suit me.",
      te: "ఫ్లాట్‌కి lift లేదు, నాకు మోకాళ్ళ నొప్పి. అందుకే అది నాకు సరిపోదు.",
      options: ["Therefore", "However", "Although"],
      answer: 0,
      why: {
        en: "No lift and knee pain give a result, so use therefore, like Telugu అందుకే.",
        te: "lift లేకపోవడం, మోకాళ్ళ నొప్పి కలిసి ఒక ఫలితం; అందుకే therefore, తెలుగు 'అందుకే' లాగా.",
      },
    },
    {
      id: "p3",
      type: "readIt",
      kind: "sign",
      heading: "Flat for Rent",
      lines: ["2BHK, 1,100 sq ft, near bus stand", "2nd floor, lift, 24-hour water", "Rent 14,000 rupees a month", "Call owner: 98480 12345"],
      prompt: { en: "You see this board near the market. How big is the flat?", te: "మార్కెట్ దగ్గర ఈ బోర్డ్ చూశారు. ఫ్లాట్ ఎంత పెద్దది?" },
      options: ["Two bedrooms, 1,100 square feet", "One bedroom, 1,100 square feet", "Two bedrooms, 1,400 square feet"],
      answer: 0,
      why: {
        en: "2BHK means two bedrooms, a hall and a kitchen, and sq ft is short for square feet.",
        te: "2BHK అంటే రెండు bedrooms, ఒక hall, ఒక kitchen; sq ft అంటే square feet.",
      },
      say: "It's a two-bedroom flat of 1,100 square feet, near the bus stand.",
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "plural",
      sentence: "The village is peaceful. However, there are only two shop nearby.",
      wrongIndex: 9,
      fix: "The village is peaceful. However, there are only two shops nearby.",
      why: {
        en: "After a number above one, the noun takes s, even when the number already shows more than one.",
        te: "ఒకటి కంటే ఎక్కువ సంఖ్య తర్వాత noun కి s తప్పనిసరి, సంఖ్య చెప్పినా సరే.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      situation: {
        en: "The agent asks if you like the flat. Say it's nice, but the stairs are a problem for you. Use however.",
        te: "ఫ్లాట్ నచ్చిందా అని ఏజెంట్ అడిగారు. బాగుంది, కానీ మెట్లు మీకు ఇబ్బంది అని చెప్పండి. however వాడండి.",
      },
      expected: [
        "It's nice. However, the stairs are a problem for me.",
        "The flat is nice. However, the stairs are hard for me.",
        "It's a nice flat. However, the stairs are a problem.",
      ],
      options: [
        "It's nice. However, the stairs are a problem for me.",
        "It's nice. Therefore, the stairs are a problem for me.",
        "It's nice. However, the stairs is a problem for me.",
      ],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "article",
      situation: {
        en: "Tell the agent the house is close to the temple, so it suits you. Use therefore.",
        te: "ఇల్లు గుడికి దగ్గరగా ఉంది, అందుకే మీకు సరిపోతుందని ఏజెంట్‌కి చెప్పండి. therefore వాడండి.",
      },
      expected: [
        "It's close to the temple. Therefore, it suits me.",
        "The house is close to the temple; therefore, it suits me.",
        "It's near the temple. Therefore, it suits me.",
      ],
      options: [
        "It's close to the temple. Therefore, it suits me.",
        "It's close to temple. Therefore, it suits me.",
        "It's close to the temple. However, it suits me.",
      ],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Choosing a flat", te: "ఫ్లాట్ ఎంచుకోవడం" },
    scene: {
      en: "A property agent, Salma, has shown you two flats in Guntur. Now she asks which one you want.",
      te: "property agent సల్మా గారు గుంటూరులో మీకు రెండు ఫ్లాట్లు చూపించారు. ఇప్పుడు ఏది కావాలని అడుగుతున్నారు.",
    },
    partner: { en: "Salma (a property agent)", te: "సల్మా (property agent)" },
    skills: [
      { id: "link", label: { en: "However and therefore", te: "However, therefore వాడటం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "So, which flat do you like? The one near the market or the one near the hospital?",
        te: "మరి, ఏ ఫ్లాట్ నచ్చింది? మార్కెట్ దగ్గరిదా, ఆసుపత్రి దగ్గరిదా?",
        hint: { en: "Say you prefer the flat near the hospital.", te: "ఆసుపత్రి దగ్గర ఫ్లాట్ మీకు నచ్చిందని చెప్పండి." },
        replies: [
          { say: "I prefer the one near the hospital.", good: true, skill: "link" },
          { say: "I am preferring the one near the hospital.", good: false, skill: "link", fixIt: "state-ing" },
        ],
      },
      {
        partner: "Really? It's smaller, and the rent is a little higher.",
        te: "అవునా? అది చిన్నది, అద్దె కూడా కొంచెం ఎక్కువ.",
        hint: { en: "Agree, then give your reason with however.", te: "ఒప్పుకుని, however తో మీ కారణం చెప్పండి." },
        replies: [
          { say: "That's true. However, it's close to my doctor and the bus stand.", good: true, skill: "link" },
          {
            say: "Small or big, it's my choice. Don't argue with me.",
            good: false,
            skill: "polite",
            react: { en: "Of course, it's your choice. I only wanted to help.", te: "అవునండి, మీ ఇష్టమే. సాయం చేద్దామనే అన్నాను." },
          },
        ],
      },
      {
        partner: "Good point. Do you need a parking space?",
        te: "మంచి మాట. మీకు parking స్థలం కావాలా?",
        hint: { en: "Say you don't drive, so you don't need one. Use therefore.", te: "మీరు బండి నడపరని, అందుకే అక్కర్లేదని చెప్పండి. therefore వాడండి." },
        replies: [
          { say: "No, I don't drive. Therefore, I don't need one.", good: true, skill: "link" },
          { say: "No, I don't drive. However, I don't need one.", good: false, skill: "link" },
        ],
      },
      {
        partner: "Then this flat is perfect. Shall I call the owner today?",
        te: "అయితే ఈ ఫ్లాట్ సరిగ్గా సరిపోతుంది. ఈ రోజే ఓనర్‌కి ఫోన్ చేయనా?",
        hint: { en: "Say yes, and ask her politely to fix a visit for tomorrow morning.", te: "సరే అని చెప్పి, రేపు పొద్దున చూడటానికి టైమ్ ఫిక్స్ చేయమని మర్యాదగా అడగండి." },
        replies: [
          { say: "Yes, please. Could you fix a visit for tomorrow morning?", good: true, skill: "polite" },
          { say: "Yes, please. Could you fix a visit on tomorrow morning?", good: false, skill: "polite", fixIt: "preposition" },
        ],
      },
    ],
  },
};
