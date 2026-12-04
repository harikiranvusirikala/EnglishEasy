import type { Lesson } from "../../types";

/** Week 98, Day 2 (CURRICULUM §6): made from, made with, served with — Pesarattu is made from green gram and served with ginger chutney. Haleem is made with meat, wheat and lentils. */
export const day: Lesson = {
  id: "food-culture-made-from",
  kind: "lesson",
  title: { en: "It's Made from Green Gram", te: "పెసలతో చేస్తారు" },
  subtitle: "made from, made with, served with",
  summary: {
    en: "Say what a dish is made from and what comes with it: Pesarattu is made from green gram. Haleem is made with meat, wheat and lentils.",
    te: "ఒక వంటకాన్ని దేనితో చేస్తారో, దానితో పాటు ఏం ఇస్తారో చెప్పడం నేర్చుకుందాం: Pesarattu is made from green gram. Haleem is made with meat, wheat and lentils.",
  },
  seo: {
    title: "Made From, Made With, Served With in English for Telugu Speakers",
    description:
      "Say Pesarattu is made from green gram and It's served with ginger chutney. Simple lessons for Telugu speakers on describing dishes.",
  },
  pattern: [
    { text: "Pesarattu", role: "who" },
    { text: "is made", role: "action" },
    { text: "from green gram.", role: "what" },
  ],
  core: [
    { en: "Pesarattu is made from green gram.", te: "పెసరట్టుని పెసలతో చేస్తారు.", extra: ["by"] },
    { en: "It's served with ginger chutney and upma.", te: "దానికి అల్లం పచ్చడి, ఉప్మా పెట్టి వడ్డిస్తారు.", extra: ["from"] },
    { en: "Haleem is made with meat, wheat and lentils.", te: "హలీమ్‌ని మాంసం, గోధుమలు, పప్పులు వేసి చేస్తారు.", extra: ["are"] },
    { en: "What is this sweet made from?", te: "ఈ స్వీట్‌ని దేనితో చేస్తారు?", extra: ["it"] },
    { en: "Idli is made from rice and black gram.", te: "ఇడ్లీని బియ్యం, మినప్పప్పుతో చేస్తారు.", extra: ["rices"] },
    { en: "Haleem is cooked slowly for hours.", te: "హలీమ్‌ని గంటల తరబడి నెమ్మదిగా వండుతారు.", extra: ["since"] },
    { en: "Ariselu are made from rice flour and jaggery.", te: "అరిసెలని బియ్యప్పిండి, బెల్లంతో చేస్తారు.", extra: ["is"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Pick one dish you eat today, and say what it is made from and what it is served with.",
    te: "ఈ రోజు మీరు తినే ఒక వంటకాన్ని తీసుకుని, దాన్ని దేనితో చేస్తారో, దేనితో వడ్డిస్తారో ఇంగ్లీష్‌లో చెప్పండి.",
  },
  words: [
    { en: "made with", te: "(ఇవన్నీ) వేసి చేసిన" },
    { en: "served with", te: "(దీనితో) కలిపి వడ్డించే" },
    { en: "lentils", te: "పప్పులు (కంది, పెసర, శనగ లాంటివి)" },
    { en: "topped with", te: "పైన (ఇది) వేసిన, చల్లిన" },
    { en: "speciality", te: "ఒక ఊరి లేదా హోటల్ ప్రత్యేక వంటకం" },
  ],
  grammar: ["passive-voice", "prepositions", "question-words"],
  topics: ["food", "festivals", "people"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "made from, made with, served with", te: "made from, made with, served with తేడా" },
      body: {
        en: "Made from names the main thing a dish comes from. Made with lists what goes into it. Served with is what comes next to it on the plate.",
        te: "made from: ముఖ్యంగా దేనితో చేస్తారో. made with: లోపల ఏమేం వేస్తారో. served with: పక్కన ఏం పెట్టి వడ్డిస్తారో.",
      },
      bridge: {
        te: ["పెసరట్టుని", "పెసలతో", "చేస్తారు"],
        en: [
          { text: "Pesarattu", role: "who" },
          { text: "is made", role: "action" },
          { text: "from green gram.", role: "what" },
        ],
      },
      examples: [
        { en: "Pesarattu is made from green gram.", te: "పెసరట్టుని పెసలతో చేస్తారు." },
        { en: "It's served with ginger chutney and upma.", te: "దానికి అల్లం పచ్చడి, ఉప్మా పెట్టి వడ్డిస్తారు." },
        { en: "Ariselu are made from rice flour and jaggery.", te: "అరిసెలని బియ్యప్పిండి, బెల్లంతో చేస్తారు." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Which one?", te: "ఏది వాడాలి?" },
      items: [
        {
          form: "made from",
          useFor: { en: "The main thing it comes from.", te: "ముఖ్యంగా దేని నుంచి తయారవుతుందో." },
          example: { en: "Idli is made from rice and black gram.", te: "ఇడ్లీని బియ్యం, మినప్పప్పుతో చేస్తారు." },
        },
        {
          form: "made with",
          useFor: { en: "A list of what goes into it.", te: "లోపల వేసే వస్తువుల లిస్ట్." },
          example: { en: "Haleem is made with meat, wheat and lentils.", te: "హలీమ్‌ని మాంసం, గోధుమలు, పప్పులు వేసి చేస్తారు." },
        },
        {
          form: "served with",
          useFor: { en: "What comes next to it on the plate.", te: "ప్లేట్‌లో పక్కన ఏం పెడతారో." },
          example: { en: "It's served with ginger chutney and upma.", te: "దానికి అల్లం పచ్చడి, ఉప్మా పెట్టి వడ్డిస్తారు." },
        },
        {
          form: "topped with",
          useFor: { en: "What is put on top at the end.", te: "చివర్లో పైన ఏం వేస్తారో." },
          example: { en: "Haleem is topped with fried onions and ghee.", te: "హలీమ్ మీద వేయించిన ఉల్లిపాయలు, నెయ్యి వేస్తారు." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "preposition",
      wrong: "Pesarattu is made by green gram.",
      right: "Pesarattu is made from green gram.",
      why: {
        en: "Telugu తో becomes from or with here; by is only for the person who makes it.",
        te: "ఇక్కడ తెలుగు 'తో' కి from లేదా with వాడాలి; by అయితే చేసే మనిషికి మాత్రమే.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "he-she-s",
      wrong: "My neighbour Imran make very good haleem.",
      right: "My neighbour Imran makes very good haleem.",
      why: {
        en: "Imran is one person, like he, so make takes s.",
        te: "ఇమ్రాన్ గారు ఒక్కరే (he లాగా), అందుకే make కి s వస్తుంది.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "plural",
      prompt: {
        en: "A visitor asks what curd rice is made with. Tell him.",
        te: "పెరుగన్నంలో ఏమేం వేస్తారని ఒక అతిథి అడుగుతున్నారు. ఆయనకి చెప్పండి.",
      },
      options: ["It's made with rice, curd and a little salt.", "It's made with rice, curds and a little salt.", "It's made by rice, curd and a little salt."],
      answer: 0,
      why: {
        en: "Curd can't be counted, so it takes no s; by is only for the person who cooks.",
        te: "curd లెక్కపెట్టలేం, అందుకే s రాదు; by వండే మనిషికి మాత్రమే.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      fixIt: "preposition",
      sentence: "Pesarattu is usually served ___ ginger chutney.",
      te: "పెసరట్టుకి మామూలుగా అల్లం పచ్చడి పెట్టి వడ్డిస్తారు.",
      options: ["with", "by", "from"],
      answer: 0,
      why: {
        en: "Served with tells what comes beside the dish on the plate.",
        te: "served with అంటే ప్లేట్‌లో పక్కన ఏం పెడతారో చెప్తుంది.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "question",
      prompt: {
        en: "You want to know what goes into a sweet at a sweet shop. Ask the shopkeeper.",
        te: "స్వీట్ షాప్‌లో ఒక స్వీట్‌ని దేనితో చేశారో తెలుసుకోవాలి. షాపు ఆయన్ని అడగండి.",
      },
      options: ["What is this sweet made from?", "What this sweet is made from?", "From what this sweet is made?"],
      answer: 0,
      why: {
        en: "In a question, is comes before the thing you ask about; Telugu keeps the statement order.",
        te: "ప్రశ్నలో is ముందు వస్తుంది, తర్వాత వస్తువు; తెలుగులో వాక్యం వరుస మారదు, అందుకే తప్పు దొర్లుతుంది.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "preposition",
      sentence: "Haleem is cooked slowly since many hours.",
      wrongIndex: 4,
      fix: "Haleem is cooked slowly for many hours.",
      why: {
        en: "Since needs a starting point like Monday; for a length of time, English uses for.",
        te: "since తర్వాత మొదలైన టైమ్ (Monday లాంటిది) రావాలి; ఎంతసేపు అని చెప్పాలంటే for.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "be",
      situation: {
        en: "A guest from Delhi asks what idli is made from. Tell him.",
        te: "ఢిల్లీ నుంచి వచ్చిన ఒక అతిథి ఇడ్లీని దేనితో చేస్తారని అడుగుతున్నారు. ఆయనకి చెప్పండి.",
      },
      expected: ["It's made from rice and black gram.", "Idli is made from rice and black gram.", "It's made from rice and urad dal."],
      options: ["It's made from rice and black gram.", "It made from rice and black gram.", "It's made by rice and black gram."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "question",
      situation: {
        en: "At a tiffin centre, you see a new dish on the board. Ask what it is served with.",
        te: "టిఫిన్ సెంటర్‌లో బోర్డ్ మీద ఒక కొత్త వంటకం కనిపించింది. దానికి పక్కన ఏం ఇస్తారో అడగండి.",
      },
      expected: ["What is it served with?", "What is this served with?", "What do you serve it with?"],
      options: ["What is it served with?", "What it is served with?", "What is it served by?"],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "At a haleem stall", te: "హలీమ్ స్టాల్ దగ్గర" },
    scene: {
      en: "It is a Ramzan evening in Hyderabad. You stop at a busy haleem stall. Imran runs the stall.",
      te: "హైదరాబాద్‌లో రంజాన్ నెల, సాయంత్రం. మీరు ఒక రద్దీగా ఉన్న హలీమ్ స్టాల్ దగ్గర ఆగారు. ఆ స్టాల్ ఇమ్రాన్ గారిది.",
    },
    partner: { en: "Imran (the stall owner)", te: "ఇమ్రాన్ (స్టాల్ యజమాని)" },
    voice: "b",
    skills: [
      { id: "ask", label: { en: "Asking about a dish", te: "వంటకం గురించి అడగడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Ramzan Mubarak! Come, come. Haleem is our speciality, fresh and hot.",
        te: "రంజాన్ ముబారక్! రండి, రండి. హలీమ్ మా స్పెషల్, తాజాగా, వేడిగా ఉంది.",
        hint: { en: "Greet him back, and ask what haleem is made with.", te: "ఆయనకి తిరిగి శుభాకాంక్షలు చెప్పి, హలీమ్‌లో ఏమేం వేస్తారో అడగండి." },
        replies: [
          { say: "Ramzan Mubarak! What is haleem made with?", good: true, skill: "ask" },
          { say: "Ramzan Mubarak! What haleem is made with?", good: false, skill: "ask", fixIt: "question" },
        ],
      },
      {
        partner: "Meat, wheat, lentils, ghee and spices. We cook it for eight hours.",
        te: "మాంసం, గోధుమలు, పప్పులు, నెయ్యి, మసాలాలు. ఎనిమిది గంటలు వండుతాం.",
        hint: { en: "Show surprise at the long cooking, and ask what it is topped with.", te: "అంతసేపు వండుతారని ఆశ్చర్యపోయి, పైన ఏం వేస్తారో అడగండి." },
        replies: [
          { say: "Eight hours! What is it topped with?", good: true, skill: "ask" },
          {
            say: "Eight hours? Is it really fresh, or from yesterday?",
            good: false,
            skill: "polite",
            react: { en: "Fresh, of course! We start cooking at dawn every day.", te: "తాజాదే అండీ! రోజూ తెల్లవారుజామునే వండటం మొదలుపెడతాం." },
          },
        ],
      },
      {
        partner: "Fried onions, a little ghee and lemon. How many plates?",
        te: "వేయించిన ఉల్లిపాయలు, కొంచెం నెయ్యి, నిమ్మకాయ. ఎన్ని ప్లేట్లు?",
        hint: { en: "Order two plates.", te: "రెండు ప్లేట్లు ఆర్డర్ చేయండి." },
        replies: [
          { say: "Two plates, please.", good: true, skill: "ask" },
          { say: "Two plate, please.", good: false, skill: "ask", fixIt: "plural" },
        ],
      },
      {
        partner: "Here you are. How does it taste?",
        te: "ఇదిగోండి. రుచి ఎలా ఉంది?",
        hint: { en: "Describe how it tastes, and thank him.", te: "రుచి ఎలా ఉందో చెప్పి, ఆయనకి థాంక్స్ చెప్పండి." },
        replies: [
          { say: "It's rich and soft. Thank you, it's delicious!", good: true, skill: "polite" },
          { say: "It's tasting rich and soft. Thank you!", good: false, skill: "polite", fixIt: "state-ing" },
        ],
      },
    ],
  },
};
