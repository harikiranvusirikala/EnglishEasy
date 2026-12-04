import type { Lesson } from "../../types";

/** Week 89, Day 3 (CURRICULUM §6): idioms for time and money — I eat sweets once in a blue moon. Hospital bills can cost an arm and a leg. */
export const day: Lesson = {
  id: "idioms-once-in-a-blue-moon",
  kind: "lesson",
  title: { en: "Once in a Blue Moon", te: "ఎప్పుడో ఒకసారి" },
  subtitle: "once in a blue moon, in no time, cost an arm and a leg",
  summary: {
    en: "Talk about time and money with idioms: I eat sweets once in a blue moon. Hospital bills can cost an arm and a leg.",
    te: "టైమ్, డబ్బు గురించి idioms తో మాట్లాడదాం: I eat sweets once in a blue moon. Hospital bills can cost an arm and a leg.",
  },
  seo: {
    title: "Idioms for Time and Money in English for Telugu Speakers",
    description:
      "Learn once in a blue moon, in no time and cost an arm and a leg. Simple lessons for Telugu speakers on everyday English idioms.",
  },
  pattern: [
    { text: "I", role: "who" },
    { text: "eat", role: "action" },
    { text: "sweets", role: "what" },
    { text: "once in a blue moon.", role: "when" },
  ],
  core: [
    { en: "I eat sweets once in a blue moon.", te: "నేను ఎప్పుడో ఒకసారి స్వీట్లు తింటాను.", extra: ["eating"] },
    { en: "Hospital bills can cost an arm and a leg.", te: "హాస్పిటల్ బిల్లులు ఒక్కోసారి తడిసి మోపెడు అవుతాయి.", extra: ["costs"] },
    { en: "The medicines came in no time.", te: "మందులు చిటికెలో వచ్చేశాయి.", extra: ["on"] },
    { en: "This pharmacy is open around the clock.", te: "ఈ మందుల షాపు 24 గంటలూ తెరిచి ఉంటుంది.", extra: ["at"] },
    { en: "I save a little every month for a rainy day.", te: "కష్టకాలం కోసం ప్రతి నెలా కొంచెం దాచుకుంటాను.", extra: ["saving"] },
    { en: "My cousin from Delhi visits once in a blue moon.", te: "ఢిల్లీలో ఉండే మా కజిన్ ఎప్పుడో ఒకసారి వస్తారు." },
    { en: "A new phone costs an arm and a leg these days.", te: "ఈ రోజుల్లో కొత్త phone కొనాలంటే చాలా ఖరీదు.", extra: ["cost"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Think of one thing you do once in a blue moon and one thing that costs an arm and a leg. Say both aloud.",
    te: "మీరు ఎప్పుడో ఒకసారి చేసే ఒక పని, చాలా ఖరీదైన ఒక వస్తువు గుర్తు చేసుకోండి. రెండూ ఇంగ్లీష్‌లో గట్టిగా చెప్పండి.",
  },
  words: [
    { en: "once in a blue moon", te: "ఎప్పుడో ఒకసారి, ఏ ఏటికో ఒకసారి" },
    { en: "in no time", te: "చిటికెలో, చాలా త్వరగా" },
    { en: "cost an arm and a leg", te: "చాలా ఖరీదు, తడిసి మోపెడు" },
    { en: "around the clock", te: "24 గంటలూ, రాత్రీ పగలూ" },
    { en: "for a rainy day", te: "కష్టకాలం కోసం" },
  ],
  grammar: ["idioms-collocations", "present-simple", "adverbs-frequency"],
  topics: ["money", "time", "shopping"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Idioms for time and money", te: "టైమ్, డబ్బు గురించి idioms" },
      body: {
        en: "Once in a blue moon means very rarely, and in no time means very quickly. Cost an arm and a leg means very expensive.",
        te: "Once in a blue moon అంటే ఎప్పుడో ఒకసారి, in no time అంటే చిటికెలో. Cost an arm and a leg అంటే తడిసి మోపెడు, చాలా ఖరీదు.",
      },
      bridge: {
        te: ["నేను", "ఎప్పుడో ఒకసారి", "స్వీట్లు", "తింటాను"],
        en: [
          { text: "I", role: "who" },
          { text: "eat", role: "action" },
          { text: "sweets", role: "what" },
          { text: "once in a blue moon.", role: "when" },
        ],
      },
      examples: [
        { en: "I eat sweets once in a blue moon.", te: "నేను ఎప్పుడో ఒకసారి స్వీట్లు తింటాను." },
        { en: "Hospital bills can cost an arm and a leg.", te: "హాస్పిటల్ బిల్లులు ఒక్కోసారి తడిసి మోపెడు అవుతాయి." },
        { en: "The medicines came in no time.", te: "మందులు చిటికెలో వచ్చేశాయి." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "How often, how fast, how much?", te: "ఎన్నిసార్లు, ఎంత త్వరగా, ఎంత ఖరీదు?" },
      items: [
        {
          form: "once in a blue moon",
          useFor: { en: "Very rarely.", te: "చాలా అరుదుగా, ఎప్పుడో ఒకసారి." },
          example: { en: "My cousin from Delhi visits once in a blue moon.", te: "ఢిల్లీలో ఉండే మా కజిన్ ఎప్పుడో ఒకసారి వస్తారు." },
        },
        {
          form: "in no time",
          useFor: { en: "Very quickly.", te: "చాలా త్వరగా, చిటికెలో." },
          example: { en: "The medicines came in no time.", te: "మందులు చిటికెలో వచ్చేశాయి." },
        },
        {
          form: "around the clock",
          useFor: { en: "All day and all night.", te: "రాత్రీ పగలూ, 24 గంటలూ." },
          example: { en: "This pharmacy is open around the clock.", te: "ఈ మందుల షాపు 24 గంటలూ తెరిచి ఉంటుంది." },
        },
        {
          form: "cost an arm and a leg",
          useFor: { en: "Very expensive.", te: "చాలా ఖరీదు." },
          example: { en: "A new phone costs an arm and a leg these days.", te: "ఈ రోజుల్లో కొత్త phone కొనాలంటే చాలా ఖరీదు." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "state-ing",
      wrong: "I am eating sweets once in a blue moon.",
      right: "I eat sweets once in a blue moon.",
      why: {
        en: "A habit takes the simple form, not -ing. Telugu తింటాను is the same for both, so people add -ing.",
        te: "అలవాటుకి simple form వాడాలి, -ing కాదు. తెలుగు 'తింటాను' రెండింటికీ ఒకటే కాబట్టి -ing చేర్చేస్తాం.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "question",
      wrong: "How much it costs to repair this phone?",
      right: "How much does it cost to repair this phone?",
      why: {
        en: "A question about cost needs does before it, and then cost loses its s. Telugu ఎంత? needs no extra word.",
        te: "ఖరీదు అడిగే ప్రశ్నలో it ముందు does రావాలి, అప్పుడు cost కి s ఉండదు. తెలుగులో 'ఎంత?' కి అదనపు పదం అక్కర్లేదు.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "A friend asks how often you go to the cinema. You go very rarely.",
        te: "మీరు ఎంత తరచుగా సినిమాకి వెళ్తారని స్నేహితులు అడిగారు. మీరు చాలా అరుదుగా వెళ్తారు.",
      },
      options: ["Once in a blue moon.", "In no time.", "Around the clock."],
      answer: 0,
      why: {
        en: "Once in a blue moon means very rarely. The other two talk about speed and all-day hours.",
        te: "Once in a blue moon అంటే ఎప్పుడో ఒకసారి. మిగతా రెండూ వేగం గురించి, రోజంతా గురించి.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      fixIt: "plural",
      sentence: "The plumber fixed the tap in no ___.",
      te: "plumber చిటికెలో కొళాయి బాగుచేశారు.",
      options: ["time", "times", "hours"],
      answer: 0,
      why: {
        en: "The idiom always has one time, with no s, because it means no time at all.",
        te: "ఈ idiom లో time కి s ఉండదు; అసలు టైమే పట్టలేదు అని దాని అర్థం.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "he-she-s",
      prompt: {
        en: "A neighbour asks about the pharmacy near the bus stand. It never closes. Tell her.",
        te: "బస్ స్టాండ్ దగ్గర మందుల షాపు గురించి పక్కింటావిడ అడిగారు. అది ఎప్పుడూ మూయరు. ఆవిడకి చెప్పండి.",
      },
      options: ["It stays open around the clock.", "It stay open around the clock.", "It stays open in no time."],
      answer: 0,
      why: {
        en: "It is one thing, so the verb takes s. In no time is about speed, not about hours.",
        te: "it ఒకటే కాబట్టి verb కి s వస్తుంది. in no time వేగం గురించి, గంటల గురించి కాదు.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "article",
      sentence: "Joseph says a new fridge costs a arm and a leg.",
      wrongIndex: 6,
      fix: "Joseph says a new fridge costs an arm and a leg.",
      why: {
        en: "Before a vowel sound, like the a in arm, English uses an, not a.",
        te: "arm లాగా అచ్చుతో మొదలయ్యే పదం ముందు a కాదు, an వస్తుంది.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "question",
      situation: {
        en: "You like a saree in a shop, but it looks very costly. Ask the price.",
        te: "షాపులో ఒక చీర నచ్చింది, కానీ చాలా ఖరీదుగా కనిపిస్తోంది. ధర అడగండి.",
      },
      expected: ["How much does this saree cost?", "How much is this saree?", "What's the price of this saree?"],
      options: ["How much does this saree cost?", "How much this saree costs?", "How much does this saree costs?"],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      situation: {
        en: "A friend asks why you keep a little money aside every month. Tell her it is for hard times.",
        te: "మీరు ప్రతి నెలా కొంచెం డబ్బు ఎందుకు పక్కన పెడతారని స్నేహితురాలు అడిగారు. కష్టకాలం కోసమని చెప్పండి.",
      },
      expected: ["I save it for a rainy day.", "It's for a rainy day.", "I keep it for a rainy day."],
      options: ["I save it for a rainy day.", "I save it for the rainy season.", "I save it once in a blue moon."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "At Joseph's kirana shop", te: "జోసెఫ్ గారి కిరాణా షాపులో" },
    scene: {
      en: "You are back home after two weeks away. You go to Joseph's kirana shop for rice and dal.",
      te: "రెండు వారాలు ఊరిలో లేకుండా తిరిగి వచ్చారు. బియ్యం, పప్పు కోసం జోసెఫ్ గారి కిరాణా షాపుకి వెళ్ళారు.",
    },
    partner: { en: "Joseph (the shopkeeper)", te: "జోసెఫ్ (షాపు యజమాని)" },
    voice: "b",
    skills: [
      { id: "idioms", label: { en: "Idioms for time and money", te: "టైమ్, డబ్బు idioms" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Good morning! It's been a long time. Where were you?",
        te: "గుడ్ మార్నింగ్! చాలా రోజులైంది. ఎక్కడికి వెళ్ళారు?",
        hint: { en: "Say you were away from home for two weeks.", te: "రెండు వారాలు ఊరిలో లేరని చెప్పండి." },
        replies: [
          { say: "Good morning! I was out of town for two weeks.", good: true, skill: "polite" },
          { say: "Good morning! I was out of station for two weeks.", good: false, skill: "polite", fixIt: "indian-english" },
        ],
      },
      {
        partner: "Welcome back! Prices have gone up again, you know.",
        te: "మళ్ళీ స్వాగతం! ధరలు మళ్ళీ పెరిగాయి తెలుసా.",
        hint: { en: "Agree, and say cooking oil is very expensive now, with an idiom.", te: "ఒప్పుకుని, వంటనూనె ఇప్పుడు చాలా ఖరీదని ఒక idiom తో చెప్పండి." },
        replies: [
          { say: "I know. Cooking oil costs an arm and a leg now.", good: true, skill: "idioms" },
          {
            say: "I know. You shopkeepers are cheating everyone.",
            good: false,
            skill: "polite",
            react: { en: "Cheating? No, no! We pay more to the wholesaler too.", te: "మోసమా? అయ్యో లేదండీ! మేము కూడా హోల్‌సేల్ వాళ్ళకి ఎక్కువ కడుతున్నాం." },
          },
        ],
      },
      {
        partner: "True. Do you want your usual box of Kakinada kaja?",
        te: "నిజమే. మీరు ఎప్పుడూ తీసుకునే కాకినాడ కాజా బాక్స్ కావాలా?",
        hint: { en: "Say no, and say you eat sweets very rarely now.", te: "వద్దని చెప్పి, ఇప్పుడు స్వీట్లు చాలా అరుదుగా తింటారని చెప్పండి." },
        replies: [
          { say: "No, thank you. I eat sweets once in a blue moon now.", good: true, skill: "idioms" },
          { say: "No, thank you. I am eating sweets once in a blue moon now.", good: false, skill: "idioms", fixIt: "state-ing" },
        ],
      },
      {
        partner: "Good habit! Here are your rice and dal. Anything else?",
        te: "మంచి అలవాటు! ఇదిగోండి మీ బియ్యం, పప్పు. ఇంకేమైనా కావాలా?",
        hint: { en: "Say that is all, and thank him for being so quick.", te: "అంతే అని చెప్పి, అంత త్వరగా ఇచ్చినందుకు థాంక్స్ చెప్పండి." },
        replies: [
          { say: "That's all, thank you. You packed everything in no time!", good: true, skill: "idioms" },
          { say: "That's all, thank you. You packed everything in no times!", good: false, skill: "idioms", fixIt: "plural" },
        ],
      },
    ],
  },
};
