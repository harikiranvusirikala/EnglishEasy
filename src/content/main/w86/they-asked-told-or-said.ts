import type { Lesson } from "../../types";

/** Week 86, Day 4 (CURRICULUM §6): said, told someone and asked side by side — He said he was busy, and he told me to call later. */
export const day: Lesson = {
  id: "they-asked-told-or-said",
  kind: "lesson",
  title: { en: "Asked, Told or Said?", te: "asked, told, said తేడా" },
  subtitle: "said he was busy, told me to call",
  summary: {
    en: "Learn which word fits: He said he was busy, and he told me to call later. She asked me to wait and said the manager was coming.",
    te: "ఏ మాట ఎక్కడ వాడాలో నేర్చుకుందాం: He said he was busy, and he told me to call later. She asked me to wait and said the manager was coming.",
  },
  seo: {
    title: "Said, Told or Asked in English for Telugu Speakers",
    description:
      "Say He said he was busy, He told me to call later and She asked me to wait. Simple lessons for Telugu speakers on said, told and asked.",
  },
  pattern: [
    { text: "He", role: "who" },
    { text: "told me", role: "action" },
    { text: "to call", role: "action" },
    { text: "later.", role: "when" },
  ],
  core: [
    { en: "He said he was busy, and he told me to call later.", te: "తను బిజీగా ఉన్నానని, తర్వాత ఫోన్ చేయమని ఆయన చెప్పారు.", extra: ["asked"] },
    { en: "She asked me to wait and said the manager was coming.", te: "కాసేపు ఆగమని అడిగి, మేనేజర్ వస్తున్నారని ఆవిడ చెప్పారు.", extra: ["told"] },
    { en: "He told me the parcel was at the post office.", te: "parcel పోస్ట్ ఆఫీస్‌లో ఉందని ఆయన నాకు చెప్పారు.", extra: ["said"] },
    { en: "She asked if I could come at four.", te: "నేను నాలుగింటికి రాగలనా అని ఆవిడ అడిగారు.", extra: ["can"] },
    { en: "Did he say what time he would come?", te: "ఎన్నింటికి వస్తానని ఆయన చెప్పారా?", extra: ["tell"] },
    { en: "The courier said he would come again tomorrow.", te: "రేపు మళ్ళీ వస్తానని courier ఆయన చెప్పారు.", extra: ["told"] },
    { en: "I think there was a mix-up. Let me check what she said.", te: "ఏదో పొరపాటు జరిగిందనుకుంటా. ఆవిడ ఏం చెప్పారో చూస్తాను.", extra: ["did"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Pass on one message you got today, with said or told me: The milkman said he would come late tomorrow.",
    te: "ఈ రోజు మీకు వచ్చిన ఒక మాటని said లేదా told me తో ఇంకొకరికి చెప్పండి: The milkman said he would come late tomorrow.",
  },
  words: [
    { en: "mix-up", te: "పొరపాటు, ఒకటి అనుకుంటే ఇంకోటి అవ్వడం" },
    { en: "misunderstood", te: "తప్పుగా అర్థం చేసుకున్నారు" },
    { en: "wanted me to", te: "… చేయాలనుకున్నారు (నన్ను)" },
    { en: "make sure", te: "ఖచ్చితంగా చూసుకోవడం" },
    { en: "got it wrong", te: "తప్పుగా అర్థం చేసుకున్నారు, పొరపాటు పడ్డారు" },
  ],
  grammar: ["reported-speech", "past-simple", "imperatives"],
  topics: ["people", "phone", "neighbours"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "said, told or asked?", te: "said, told, asked: ఏది?" },
      body: {
        en: "Telugu uses చెప్పారు for both said and told. Said has no person after it. Told needs a person: told me. Asked is for questions and requests.",
        te: "తెలుగులో said కీ told కీ 'చెప్పారు' ఒక్కటే. said తర్వాత మనిషి రారు; told తర్వాత మనిషి కావాలి: told me. ప్రశ్నలకి, పనులు అడగడానికి asked.",
      },
      bridge: {
        te: ["తర్వాత", "ఫోన్ చేయమని", "ఆయన", "చెప్పారు"],
        en: [
          { text: "He", role: "who" },
          { text: "told me", role: "action" },
          { text: "to call", role: "action" },
          { text: "later.", role: "when" },
        ],
      },
      examples: [
        { en: "He said he was busy, and he told me to call later.", te: "తను బిజీగా ఉన్నానని, తర్వాత ఫోన్ చేయమని ఆయన చెప్పారు." },
        { en: "She asked me to wait and said the manager was coming.", te: "కాసేపు ఆగమని అడిగి, మేనేజర్ వస్తున్నారని ఆవిడ చెప్పారు." },
        { en: "He told me the parcel was at the post office.", te: "parcel పోస్ట్ ఆఫీస్‌లో ఉందని ఆయన నాకు చెప్పారు." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Which word?", te: "ఏ మాట?" },
      items: [
        {
          form: "said …",
          useFor: { en: "Passing on news, with no person right after said.", te: "విషయం చెప్పడానికి; said తర్వాత వెంటనే మనిషి రారు." },
          example: { en: "The courier said he would come again tomorrow.", te: "రేపు మళ్ళీ వస్తానని courier ఆయన చెప్పారు." },
        },
        {
          form: "told me …",
          useFor: { en: "Passing on news to a person: told me, told her.", te: "ఒకరికి విషయం చెప్పడం: told me, told her." },
          example: { en: "He told me the parcel was at the post office.", te: "parcel పోస్ట్ ఆఫీస్‌లో ఉందని ఆయన నాకు చెప్పారు." },
        },
        {
          form: "told me to …",
          useFor: { en: "An instruction: what you must do.", te: "సూచన: మీరు ఏం చేయాలో." },
          example: { en: "He told me to call later.", te: "తర్వాత ఫోన్ చేయమని ఆయన చెప్పారు." },
        },
        {
          form: "asked …",
          useFor: { en: "A question, or a polite request.", te: "ఒక ప్రశ్న, లేదా మర్యాదగా అడిగిన పని." },
          example: { en: "She asked if I could come at four.", te: "నేను నాలుగింటికి రాగలనా అని ఆవిడ అడిగారు." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      wrong: "He said me to call later.",
      right: "He told me to call later.",
      why: {
        en: "Said cannot take me after it. For an instruction to a person, use told me to.",
        te: "said తర్వాత me రాదు. ఒకరికి ఏదైనా చేయమని చెప్పారంటే told me to అనాలి.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      wrong: "Did he tell what time he would come?",
      right: "Did he say what time he would come?",
      why: {
        en: "Tell needs a person after it. With no person, use say.",
        te: "tell తర్వాత మనిషి కావాలి. మనిషి లేకపోతే say వాడండి.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "The shopkeeper said to you: Please come back after lunch. Tell your friend.",
        te: "షాప్‌ ఆయన మీతో Please come back after lunch అన్నారు. స్నేహితులకి చెప్పండి.",
      },
      options: ["He asked me to come back after lunch.", "He said me to come back after lunch.", "He asked me that come back after lunch."],
      answer: 0,
      why: {
        en: "Said cannot take me; a request with please takes asked me to and the plain action.",
        te: "said తర్వాత me రాదు; please తో అడిగిన పనికి asked me to, తర్వాత మామూలు verb.",
      },
    },
    {
      id: "p2",
      type: "readIt",
      kind: "message",
      heading: "City Express Couriers",
      lines: [
        "Sorry we missed you!",
        "We came to deliver your parcel today at 11:30.",
        "Nobody was at home.",
        "We will try again tomorrow between 10 and 1.",
        "Or collect it from our Benz Circle office before 6 pm.",
      ],
      prompt: {
        en: "This note was on your door. Your neighbour asks what it said. Pick the right answer.",
        te: "ఈ నోట్ మీ తలుపుకి ఉంది. అందులో ఏముందని పక్కింటివారు అడుగుతున్నారు. సరైన జవాబు ఎంచుకోండి.",
      },
      options: ["They said they would come again tomorrow.", "They said they would not come again.", "They asked me to call them today."],
      answer: 0,
      why: {
        en: "The fourth line promises a second try tomorrow, between ten and one.",
        te: "నాలుగో లైన్ ప్రకారం రేపు పది నుంచి ఒంటి గంట మధ్య మళ్ళీ వస్తారు.",
      },
      say: "We will try again tomorrow between 10 and 1.",
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "negative-answer",
      prompt: {
        en: "Your friend asks: Didn't the courier call you first? He didn't call.",
        te: "స్నేహితులు Didn't the courier call you first? అని అడిగారు. ఆయన ఫోన్ చేయలేదు.",
      },
      options: ["No, he didn't. He just left a note.", "Yes, he didn't. He just left a note.", "Yes. He just left a note."],
      answer: 0,
      why: {
        en: "He did not call, so say No, for the fact; Telugu అవును agrees with the question instead.",
        te: "ఆయన ఫోన్ చేయలేదు, అందుకే జరిగింది చెప్పడానికి No; తెలుగు 'అవును' ప్రశ్నతో ఒప్పుకుంటుంది.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "he-she-s",
      sentence: "My friend Satish always mix up said and told.",
      wrongIndex: 4,
      fix: "My friend Satish always mixes up said and told.",
      why: {
        en: "One person, like he, takes s on the verb; always does not change that.",
        te: "ఒక్కరైతే (he లాగా) verb కి s; always ఉన్నా అది మారదు.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "article",
      situation: {
        en: "At the bank, the clerk said to you: The manager is in a meeting. Tell your friend what she said.",
        te: "బ్యాంక్‌లో క్లర్క్ మీతో The manager is in a meeting అన్నారు. ఆవిడ ఏం చెప్పారో స్నేహితులకి చెప్పండి.",
      },
      expected: ["She said the manager was in a meeting.", "She told me the manager was in a meeting.", "She said the manager is in a meeting."],
      options: ["She said the manager was in a meeting.", "She said me the manager was in a meeting.", "She said manager was in a meeting."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      situation: {
        en: "Your friend says Prasad told you both to come at five. You remember he said four. Clear it up kindly.",
        te: "మీ ఇద్దరినీ ఐదింటికి రమ్మని ప్రసాద్ గారు చెప్పారని స్నేహితులు అంటున్నారు. ఆయన నాలుగు అన్నారని మీకు గుర్తు. మర్యాదగా సరిచేయండి.",
      },
      expected: ["Actually, I think he said four.", "I think there was a mix-up. He said four.", "Sorry, I think he said four o'clock."],
      options: ["Actually, I think he said four.", "No, you are wrong. He said four.", "Actually, I think he told four."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "A message mix-up", te: "మాట మారిపోయింది" },
    scene: {
      en: "Your friend Krishna sent a message through Usha about where to meet. You waited at the temple gate. Now Krishna calls.",
      te: "ఎక్కడ కలవాలో మీ స్నేహితుడు కృష్ణ గారు ఉష గారి ద్వారా కబురు పంపారు. మీరు గుడి గేట్ దగ్గర ఎదురుచూశారు. ఇప్పుడు కృష్ణ గారు ఫోన్ చేశారు.",
    },
    partner: { en: "Krishna (a friend)", te: "కృష్ణ (స్నేహితుడు)" },
    voice: "b",
    skills: [
      { id: "report", label: { en: "said, told and asked", te: "said, told, asked వాడటం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Hello! I waited at the bus stand for half an hour. Where were you?",
        te: "హలో! బస్ స్టాండ్‌లో అరగంట ఎదురుచూశాను. మీరు ఎక్కడున్నారు?",
        hint: { en: "Say sorry, and pass on Usha's message: the place she gave you.", te: "సారీ చెప్పి, ఉష గారి కబురు చెప్పండి: ఆవిడ మీకు చెప్పిన చోటు." },
        replies: [
          { say: "I'm so sorry! Usha told me to wait at the temple gate.", good: true, skill: "report" },
          { say: "I'm so sorry! Usha said me to wait at the temple gate.", good: false, skill: "report" },
        ],
      },
      {
        partner: "Really? I wanted you to come to the bus stand. I asked her to tell you.",
        te: "అవునా? మీరు బస్ స్టాండ్‌కి రావాలనుకున్నాను. మీకు చెప్పమని ఆవిడని అడిగాను.",
        hint: { en: "Say there was some confusion, and that maybe she understood it wrongly.", te: "ఏదో గందరగోళం జరిగిందని, బహుశా ఆవిడ తప్పుగా అర్థం చేసుకున్నారని చెప్పండి." },
        replies: [
          { say: "There must be a mix-up. Maybe she misunderstood.", good: true, skill: "polite" },
          { say: "I think Usha got it wrong. It happens.", good: true, skill: "polite" },
          {
            say: "Usha always gets everything wrong!",
            good: false,
            skill: "polite",
            react: { en: "Come on, don't blame her. Anyone can make a mistake.", te: "అయ్యో, ఆవిడని తప్పు పట్టకండి. పొరపాటు ఎవరికైనా జరుగుతుంది." },
          },
        ],
      },
      {
        partner: "Never mind. Did she say what time we were meeting?",
        te: "పోనీలెండి. మనం ఎన్నింటికి కలుస్తున్నామో ఆవిడ చెప్పారా?",
        hint: { en: "Say yes, give the time she said, and check it with him.", te: "అవును అని, ఆవిడ చెప్పిన టైమ్ చెప్పి, ఆయనతో నిర్ధారించుకోండి." },
        replies: [
          { say: "Yes, she said five o'clock. That's right, isn't it?", good: true, skill: "report" },
          { say: "Yes, she told five o'clock. That's right, isn't it?", good: false, skill: "report" },
        ],
      },
      {
        partner: "Yes, five is right. Let's meet tomorrow at five, at the bus stand.",
        te: "అవును, ఐదే. రేపు ఐదింటికి బస్ స్టాండ్ దగ్గర కలుద్దాం.",
        hint: { en: "Agree, repeat the place and time to make sure, and say goodbye.", te: "ఒప్పుకుని, ఖచ్చితంగా ఉండటానికి చోటు, టైమ్ మళ్ళీ చెప్పి, బై చెప్పండి." },
        replies: [
          { say: "Okay, tomorrow at five at the bus stand. See you!", good: true, skill: "polite" },
          { say: "Okay, tomorrow at five in the bus stand. See you!", good: false, skill: "polite", fixIt: "preposition" },
        ],
      },
    ],
  },
};
