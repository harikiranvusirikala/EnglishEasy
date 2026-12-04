import type { Lesson } from "../../types";

/** Week 117, Day 4 (CURRICULUM §6): a proverb word for word versus its meaning, and the English proverb that matches; Read it: a proverb on a calendar page. */
export const day: Lesson = {
  id: "folk-tales-what-proverb-means",
  kind: "lesson",
  title: { en: "What Does This Proverb Mean?", te: "ఈ సామెత అర్థం ఏంటి?" },
  subtitle: "the meaning, not the words",
  summary: {
    en: "Learn to explain a Telugu proverb by its meaning: We have a saying that distant hills look smooth. In English, people say the grass is always greener on the other side.",
    te: "తెలుగు సామెతని దాని అర్థంతో వివరించడం నేర్చుకుందాం: We have a saying that distant hills look smooth. In English, people say the grass is always greener on the other side.",
  },
  seo: {
    title: "Explaining Telugu Proverbs in English for Telugu Speakers",
    description:
      "Explain a proverb by its meaning, not word for word, and find the English proverb that matches. Simple lessons for Telugu speakers.",
  },
  pattern: [
    { text: "We", role: "who" },
    { text: "have", role: "action" },
    { text: "a saying", role: "what" },
    { text: "in Telugu.", role: "what" },
  ],
  core: [
    { en: "We have a saying in Telugu.", te: "తెలుగులో మాకు ఒక సామెత ఉంది.", extra: ["on"] },
    { en: "We have a saying that distant hills look smooth.", te: "దూరపు కొండలు నునుపు అని మాకు ఒక సామెత ఉంది.", extra: ["looks"] },
    { en: "It means that things far away always look better.", te: "దూరంగా ఉన్నవి ఎప్పుడూ బాగానే కనిపిస్తాయని దాని అర్థం.", extra: ["mean"] },
    {
      en: "In English, people say the grass is always greener on the other side.",
      te: "ఇంగ్లీష్‌లో అవతలి వైపు గడ్డి ఎప్పుడూ ఇంకా పచ్చగా ఉంటుంది అంటారు.",
      extra: ["are"],
    },
    { en: "Word for word, it doesn't make sense in English.", te: "పదానికి పదం అనువదిస్తే ఇంగ్లీష్‌లో అర్థం కాదు.", extra: ["don't"] },
    { en: "Health is wealth, as the saying goes.", te: "ఆరోగ్యమే మహాభాగ్యం అని సామెత ఉంది కదా.", extra: ["a"] },
    {
      en: "English has a similar proverb: empty vessels make the most noise.",
      te: "ఇంగ్లీష్‌లో కూడా ఇలాంటి సామెత ఉంది: ఖాళీ పాత్రలే ఎక్కువ చప్పుడు చేస్తాయి.",
      extra: ["makes"],
    },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Pick a Telugu proverb you like, and explain its meaning aloud in English, starting with It means that.",
    te: "మీకు నచ్చిన ఒక తెలుగు సామెత తీసుకుని, It means that తో మొదలుపెట్టి దాని అర్థం ఇంగ్లీష్‌లో పైకి చెప్పండి.",
  },
  words: [
    { en: "proverb", te: "సామెత" },
    { en: "saying", te: "నానుడి, సామెత" },
    { en: "word for word", te: "పదానికి పదం" },
    { en: "literally", te: "అక్షరాలా" },
    { en: "vessel", te: "పాత్ర, గిన్నె" },
  ],
  grammar: ["idioms-collocations", "present-simple", "articles"],
  topics: ["people", "festivals"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "The meaning, not the words", te: "పదాలు కాదు, అర్థం" },
      body: {
        en: "Don't translate a proverb word for word. Say it in English words and give its real meaning. Then add an English proverb with the same idea, if there is one.",
        te: "సామెతని పదానికి పదం అనువదించకండి. ఇంగ్లీష్ మాటల్లో చెప్పి, అసలు అర్థం చెప్పండి; అదే భావం ఉన్న ఇంగ్లీష్ సామెత ఉంటే అదీ చెప్పండి.",
      },
      bridge: {
        te: ["తెలుగులో", "మాకు", "ఒక సామెత", "ఉంది"],
        en: [
          { text: "We", role: "who" },
          { text: "have", role: "action" },
          { text: "a saying", role: "what" },
          { text: "in Telugu.", role: "what" },
        ],
      },
      examples: [
        { en: "We have a saying that distant hills look smooth.", te: "దూరపు కొండలు నునుపు అని మాకు ఒక సామెత ఉంది." },
        { en: "It means that things far away always look better.", te: "దూరంగా ఉన్నవి ఎప్పుడూ బాగానే కనిపిస్తాయని దాని అర్థం." },
        {
          en: "In English, people say the grass is always greener on the other side.",
          te: "ఇంగ్లీష్‌లో అవతలి వైపు గడ్డి ఎప్పుడూ ఇంకా పచ్చగా ఉంటుంది అంటారు.",
        },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Explaining a proverb, step by step", te: "సామెతని ఒక్కో అడుగుగా వివరించడం" },
      items: [
        {
          form: "We have a saying that",
          useFor: { en: "Give the proverb in English words.", te: "సామెతని ఇంగ్లీష్ మాటల్లో చెప్పడానికి." },
          example: { en: "We have a saying that a full pot doesn't spill.", te: "నిండు కుండ తొణకదు అని మాకు ఒక సామెత ఉంది." },
        },
        {
          form: "Literally,",
          useFor: { en: "Say what the words say, before the real meaning.", te: "అసలు అర్థం కంటే ముందు, మాటలు ఏం చెప్తున్నాయో చెప్పడానికి." },
          example: { en: "Literally, it says that a full pot makes no splash.", te: "అక్షరాలా అయితే, నిండు కుండ తొణకదు అని." },
        },
        {
          form: "It means that",
          useFor: { en: "Give the real meaning in simple words.", te: "అసలు అర్థం సులభమైన మాటల్లో చెప్పడానికి." },
          example: { en: "It means that wise people don't show off.", te: "తెలిసినవాళ్ళు గొప్పలు చెప్పుకోరని దాని అర్థం." },
        },
        {
          form: "In English, people say",
          useFor: { en: "Give an English proverb with the same idea.", te: "అదే భావం ఉన్న ఇంగ్లీష్ సామెత చెప్పడానికి." },
          example: { en: "In English, people say empty vessels make the most noise.", te: "ఇంగ్లీష్‌లో ఖాళీ పాత్రలే ఎక్కువ చప్పుడు చేస్తాయి అంటారు." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "state-ing",
      wrong: "I am knowing this proverb.",
      right: "I know this proverb.",
      why: {
        en: "Know is a state of the mind, not an action, so English never puts -ing on it.",
        te: "know అనేది మనసులో ఉండే స్థితి, పని కాదు; అందుకే ఇంగ్లీష్‌లో దానికి -ing రాదు.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "duration",
      wrong: "I know this saying since my childhood.",
      right: "I have known this saying since my childhood.",
      why: {
        en: "With since, a time from the past up to now takes have with the past form; Telugu uses the present.",
        te: "since తో గతం నుంచి ఇప్పటిదాకా ఉన్నదానికి have + past form వాడాలి; తెలుగులో present వాడతాం.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "readIt",
      kind: "label",
      heading: "Calendar, 7 October",
      lines: ["Thought for the Day", "A stitch in time saves nine.", "Sunrise 6:01 am, Sunset 5:52 pm"],
      prompt: {
        en: "This proverb is printed on a calendar page. What does it mean?",
        te: "ఈ సామెత క్యాలెండర్ పేజీ మీద ఉంది. దాని అర్థం ఏంటి?",
      },
      options: ["Fix a small problem early, before it grows.", "Sew your own clothes to save money.", "Do nine jobs at the same time."],
      answer: 0,
      why: {
        en: "A proverb means more than its words: one quick stitch now stops a bigger tear later.",
        te: "సామెత అర్థం దాని మాటల కంటే ఎక్కువ: ఇప్పుడే ఒక కుట్టు వేస్తే తర్వాత పెద్ద చిరుగు రాదు.",
      },
      say: "A stitch in time saves nine.",
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "We have a saying ___ distant hills look smooth.",
      te: "దూరపు కొండలు నునుపు అని మాకు ఒక సామెత ఉంది.",
      options: ["that", "what", "like"],
      answer: 0,
      why: {
        en: "After a saying, that brings in the words of the proverb, just like Telugu అని.",
        te: "a saying తర్వాత సామెతలోని మాటలు that తో వస్తాయి, తెలుగులో 'అని' లాగా.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "be",
      prompt: {
        en: "Your friend asks about the saying కోటి విద్యలు కూటి కొరకే. Which explains it best?",
        te: "కోటి విద్యలు కూటి కొరకే అనే సామెత గురించి మీ స్నేహితులు అడిగారు. ఏది బాగా వివరిస్తుంది?",
      },
      options: [
        "It means that all our skills are for earning a living.",
        "It means that all our skills for earning a living.",
        "It means that ten million skills are for food.",
      ],
      answer: 0,
      why: {
        en: "Explain the idea, not each word, and keep are; Telugu needs no such word, but English does.",
        te: "ప్రతి పదం కాదు, భావం చెప్పండి; are కూడా ఉండాలి. తెలుగులో అలాంటి పదం అక్కర్లేదు, ఇంగ్లీష్‌లో కావాలి.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "article",
      sentence: "This proverb is about a people who show off.",
      wrongIndex: 4,
      fix: "This proverb is about people who show off.",
      why: {
        en: "People means many, so it never takes a; a goes only with one person or thing.",
        te: "people అంటే చాలామంది, అందుకే దానికి a రాదు; a ఒక్క మనిషికి, ఒక్క వస్తువుకి మాత్రమే.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "state-ing",
      situation: {
        en: "A visitor asks about our saying, distant hills look smooth. Tell her what it means.",
        te: "దూరపు కొండలు నునుపు అనే మన సామెత గురించి ఒక అతిథి అడిగారు. దాని అర్థం చెప్పండి.",
      },
      expected: [
        "It means that things far away always look better.",
        "It means that other places always look better from far away.",
        "It means that faraway things look better than they really are.",
      ],
      options: [
        "It means that things far away always look better.",
        "It means that hills are smooth when you go near them.",
        "It is meaning that things far away always look better.",
      ],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "he-she-s",
      situation: {
        en: "Tell your friend from abroad that English has a similar saying about grass.",
        te: "విదేశం నుంచి వచ్చిన మీ స్నేహితులకి, ఇంగ్లీష్‌లో గడ్డి గురించి ఇలాంటి సామెత ఉందని చెప్పండి.",
      },
      expected: [
        "In English, people say the grass is always greener on the other side.",
        "In English, they say the grass is always greener on the other side.",
        "The grass is always greener on the other side.",
      ],
      options: [
        "In English, people say the grass is always greener on the other side.",
        "In English, people say the grass is always green on the other side.",
        "In English, people says the grass is always greener on the other side.",
      ],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "A proverb for a visitor", te: "అతిథికి ఒక సామెత" },
    scene: {
      en: "David, a visitor from Australia, is staying with your neighbours. He wants to learn a Telugu proverb.",
      te: "ఆస్ట్రేలియా నుంచి వచ్చిన డేవిడ్ గారు మీ పక్కింట్లో ఉంటున్నారు. ఆయనకి ఒక తెలుగు సామెత నేర్చుకోవాలని ఉంది.",
    },
    partner: { en: "David (a visitor from Australia)", te: "డేవిడ్ (ఆస్ట్రేలియా నుంచి వచ్చిన అతిథి)" },
    voice: "b",
    skills: [
      { id: "proverb", label: { en: "Explaining a proverb", te: "సామెతని వివరించడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Hello! Your neighbours say Telugu has lots of proverbs. Can you tell me one?",
        te: "హలో! తెలుగులో చాలా సామెతలు ఉంటాయని మీ పక్కింటివాళ్ళు చెప్పారు. నాకు ఒకటి చెప్తారా?",
        hint: { en: "Say yes, and give one in English words, starting the usual way.", te: "సరే అని, మామూలు పద్ధతిలో మొదలుపెట్టి ఒక సామెతని ఇంగ్లీష్ మాటల్లో చెప్పండి." },
        replies: [
          { say: "Sure! We have a saying that a full pot doesn't spill.", good: true, skill: "proverb" },
          { say: "Sure! We are having a saying that a full pot doesn't spill.", good: false, skill: "proverb", fixIt: "state-ing" },
        ],
      },
      {
        partner: "A full pot doesn't spill? Sorry, I don't understand.",
        te: "నిండు కుండ తొణకదా? సారీ, నాకు అర్థం కాలేదు.",
        hint: { en: "Explain its real meaning in simple words.", te: "దాని అసలు అర్థం సులభమైన మాటల్లో వివరించండి." },
        replies: [
          { say: "It means that people who know a lot don't show off.", good: true, skill: "proverb" },
          {
            say: "It's very simple. Anyone can understand it.",
            good: false,
            skill: "polite",
            react: { en: "Well, it's not simple for me! Could you explain, please?", te: "నాకు అంత సులభం కాదండీ! కొంచెం వివరిస్తారా?" },
          },
        ],
      },
      {
        partner: "Ah, I see! Is there an English proverb like that?",
        te: "ఓ, అర్థమైంది! ఇంగ్లీష్‌లో అలాంటి సామెత ఏదైనా ఉందా?",
        hint: { en: "Give the English proverb with the same idea.", te: "అదే భావం ఉన్న ఇంగ్లీష్ సామెత చెప్పండి." },
        replies: [
          { say: "Yes. Empty vessels make the most noise.", good: true, skill: "proverb" },
          { say: "Yes. In English, people say empty vessels make the most noise.", good: true, skill: "proverb" },
          { say: "Yes. Empty vessel make the most noise.", good: false, skill: "proverb", fixIt: "plural" },
        ],
      },
      {
        partner: "That's perfect! Thank you. I learned something new today.",
        te: "భలే! థాంక్యూ. ఈ రోజు ఒక కొత్త విషయం నేర్చుకున్నాను.",
        hint: { en: "Say he is welcome, and offer to share another one tomorrow.", te: "పర్వాలేదని చెప్పి, రేపు ఇంకోటి చెప్తానని అనండి." },
        replies: [
          { say: "You're welcome! I'll tell you another proverb tomorrow.", good: true, skill: "polite" },
          { say: "Mention not! I'll tell you another proverb tomorrow.", good: false, skill: "polite", fixIt: "indian-english" },
        ],
      },
    ],
  },
};
