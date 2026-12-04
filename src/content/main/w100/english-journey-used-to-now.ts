import type { Lesson } from "../../types";

/** Week 100, Day 4 (CURRICULUM §6): used to (then) and the present or present perfect (now) — I used to feel shy, but now I enjoy speaking. I used to translate everything in my head. */
export const day: Lesson = {
  id: "english-journey-used-to-now",
  kind: "lesson",
  title: { en: "I Used to Feel Shy", te: "ముందు మొహమాటంగా ఉండేది" },
  subtitle: "I used to … but now I …",
  summary: {
    en: "Compare then and now: I used to feel shy, but now I enjoy speaking. I used to translate everything in my head.",
    te: "అప్పటికీ ఇప్పటికీ తేడా చెప్పండి: I used to feel shy, but now I enjoy speaking. I used to translate everything in my head.",
  },
  seo: {
    title: "Then and Now With Used To in English for Telugu Speakers",
    description:
      "Say I used to feel shy, but now I enjoy speaking. Simple lessons for Telugu speakers on used to and how your English has changed.",
  },
  pattern: [
    { text: "I", role: "who" },
    { text: "used to feel shy,", role: "action" },
    { text: "but now", role: "when" },
    { text: "I enjoy speaking.", role: "what" },
  ],
  core: [
    { en: "I used to feel shy, but now I enjoy speaking.", te: "ముందు నాకు మొహమాటంగా ఉండేది, కానీ ఇప్పుడు మాట్లాడటం ఇష్టంగా ఉంది.", extra: ["use"] },
    { en: "I used to translate everything in my head.", te: "ముందు ప్రతి మాటా మనసులోనే అనువాదం చేసుకోవాల్సి వచ్చేది.", extra: ["translating"] },
    { en: "Now I sometimes think in English.", te: "ఇప్పుడు అప్పుడప్పుడు ఇంగ్లీష్‌లోనే ఆలోచిస్తాను.", extra: ["thinking"] },
    { en: "I didn't use to speak to strangers in English.", te: "ముందు తెలియనివారితో ఇంగ్లీష్‌లో మాట్లాడే అలవాటు లేదు.", extra: ["used"] },
    { en: "Now I feel at ease when I speak at the bank.", te: "ఇప్పుడు బ్యాంక్‌లో మాట్లాడేటప్పుడు హాయిగా ఉంటుంది.", extra: ["feeling"] },
    { en: "I used to avoid phone calls, but now I make them myself.", te: "ముందు ఫోన్ కాల్స్ అంటే తప్పించుకునే అలవాటు ఉండేది, ఇప్పుడు నేనే చేస్తున్నాను." },
    { en: "Little by little, I've overcome my fear.", te: "కొద్దికొద్దిగా నా భయాన్ని దాటేశాను." },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Think of one thing you used to find hard. Say aloud how it was then and how it is now: I used to … but now I …",
    te: "ముందు కష్టంగా అనిపించిన ఒక విషయం గుర్తు చేసుకోండి. అప్పుడు ఎలా ఉండేదో, ఇప్పుడు ఎలా ఉందో గట్టిగా చెప్పండి: I used to … but now I …",
  },
  words: [
    { en: "translate", te: "అనువాదం చేయడం" },
    { en: "in my head", te: "మనసులోనే, బుర్రలోనే" },
    { en: "fear", te: "భయం" },
    { en: "overcome", te: "దాటడం, జయించడం" },
    { en: "at ease", te: "హాయిగా, ఇబ్బంది లేకుండా" },
  ],
  grammar: ["used-to-would", "present-simple", "present-perfect"],
  topics: ["people", "feelings", "bank"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Then and now", te: "అప్పుడు, ఇప్పుడు" },
      body: {
        en: "Use used to for how things were before but are not now. Then say now with the present: I used to feel shy, but now I enjoy speaking.",
        te: "ముందు ఉండి ఇప్పుడు లేని అలవాటుకి, భావనకి used to. ఇప్పటి సంగతికి present: I used to feel shy, but now I enjoy speaking.",
      },
      bridge: {
        te: ["ముందు నాకు", "మొహమాటంగా ఉండేది,", "కానీ ఇప్పుడు", "మాట్లాడటం ఇష్టం"],
        en: [
          { text: "I", role: "who" },
          { text: "used to feel shy,", role: "action" },
          { text: "but now", role: "when" },
          { text: "I enjoy speaking.", role: "what" },
        ],
      },
      examples: [
        { en: "I used to feel shy, but now I enjoy speaking.", te: "ముందు నాకు మొహమాటంగా ఉండేది, కానీ ఇప్పుడు మాట్లాడటం ఇష్టంగా ఉంది." },
        { en: "I used to translate everything in my head.", te: "ముందు ప్రతి మాటా మనసులోనే అనువాదం చేసుకోవాల్సి వచ్చేది." },
        { en: "Now I sometimes think in English.", te: "ఇప్పుడు అప్పుడప్పుడు ఇంగ్లీష్‌లోనే ఆలోచిస్తాను." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Used to, now, or I've?", te: "used to, now, I've: ఏది?" },
      items: [
        {
          form: "I used to …",
          useFor: { en: "A habit or a feeling in the past that has stopped.", te: "గతంలో ఉండి ఇప్పుడు ఆగిపోయిన అలవాటు, భావన." },
          example: { en: "I used to avoid phone calls, but now I make them myself.", te: "ముందు ఫోన్ కాల్స్ అంటే తప్పించుకునే అలవాటు ఉండేది, ఇప్పుడు నేనే చేస్తున్నాను." },
        },
        {
          form: "I didn't use to …",
          useFor: { en: "Something you did not do before, but do now.", te: "ముందు చేయనిది, ఇప్పుడు చేస్తున్నది." },
          example: { en: "I didn't use to speak to strangers in English.", te: "ముందు తెలియనివారితో ఇంగ్లీష్‌లో మాట్లాడే అలవాటు లేదు." },
        },
        {
          form: "Now I …",
          useFor: { en: "How things are today, with the present.", te: "ఈ రోజు ఎలా ఉందో, present తో." },
          example: { en: "Now I feel at ease when I speak at the bank.", te: "ఇప్పుడు బ్యాంక్‌లో మాట్లాడేటప్పుడు హాయిగా ఉంటుంది." },
        },
        {
          form: "I've …",
          useFor: { en: "A change that is complete now.", te: "ఇప్పటికి పూర్తయిన మార్పు." },
          example: { en: "Little by little, I've overcome my fear.", te: "కొద్దికొద్దిగా నా భయాన్ని దాటేశాను." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "state-ing",
      wrong: "I am understanding English films now.",
      right: "I understand English films now.",
      why: {
        en: "Understand is a state, not an action in progress, so it takes no -ing.",
        te: "understand ఒక స్థితి, జరుగుతున్న పని కాదు; అందుకే -ing రాదు.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      wrong: "I use to translate everything in my head.",
      right: "I used to translate everything in my head.",
      why: {
        en: "For the past it is always used to, with d, even though you hardly hear the d.",
        te: "గతానికి ఎప్పుడూ used to, d తో; పలికేటప్పుడు d సరిగా వినిపించకపోయినా అది ఉంటుంది.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "preposition",
      prompt: {
        en: "A friend asks how you practiced in the early days. Say it was your habit to listen to English songs daily.",
        te: "మొదట్లో ఎలా practice చేసేవారని ఒక స్నేహితులు అడిగారు. రోజూ ఇంగ్లీష్ పాటలు వినే అలవాటు ఉండేదని చెప్పండి.",
      },
      options: [
        "I used to listen to English songs every day.",
        "I used to listen English songs every day.",
        "I was used to listen to English songs every day.",
      ],
      answer: 0,
      why: {
        en: "Listen always needs to before what you hear. Telugu పాటలు వినడం has no word for it.",
        te: "listen తర్వాత ఎప్పుడూ to కావాలి. తెలుగు 'పాటలు వినడం' లో అలాంటి పదం లేదు.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "I didn't ___ to speak to strangers in English.",
      te: "ముందు తెలియనివారితో ఇంగ్లీష్‌లో మాట్లాడే అలవాటు లేదు.",
      options: ["use", "used", "using"],
      answer: 0,
      why: {
        en: "After didn't, the verb goes back to its plain form, so use loses its d.",
        te: "didn't తర్వాత verb మామూలు రూపంలోకి వస్తుంది; అందుకే use కి d రాదు.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "be",
      prompt: {
        en: "Your friend asks if you still feel shy. Say you were shy before, but you are confident now.",
        te: "మీకు ఇంకా మొహమాటంగా ఉంటుందా అని మీ స్నేహితులు అడిగారు. ముందు ఉండేది, ఇప్పుడు ధైర్యంగా ఉందని చెప్పండి.",
      },
      options: ["I was shy before, but now I'm confident.", "I was shy before, but now I confident.", "I am shy before, but now I'm confident."],
      answer: 0,
      why: {
        en: "Now needs am. Telugu leaves it out, but English always keeps it; before needs was.",
        te: "now తో am కావాలి. తెలుగులో వదిలేస్తాం, ఇంగ్లీష్‌లో తప్పకుండా ఉండాలి; before తో was.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      sentence: "I used to translating everything in my head.",
      wrongIndex: 3,
      fix: "I used to translate everything in my head.",
      why: {
        en: "Used to for a past habit takes the plain verb, never the -ing form.",
        te: "గత అలవాటు చెప్పే used to తర్వాత మామూలు verb వస్తుంది; -ing రాదు.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "state-ing",
      situation: {
        en: "Someone asks if English films are still hard for you. Say you understand most of the film now.",
        te: "ఇంగ్లీష్ సినిమాలు ఇంకా కష్టంగా ఉన్నాయా అని ఒకరు అడిగారు. ఇప్పుడు సినిమాలో చాలా భాగం అర్థమవుతుందని చెప్పండి.",
      },
      expected: ["Now I understand most of the film.", "I understand most of it now.", "Now I can understand most of the film."],
      options: ["Now I understand most of the film.", "Now I am understanding most of the film.", "Now I understand most of film."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "he-she-s",
      situation: {
        en: "Your friend Kumar never spoke English before. Now it is part of his day. Tell another friend about this change.",
        te: "మీ స్నేహితుడు కుమార్ గారికి ముందు ఇంగ్లీష్ మాట్లాడే అలవాటే లేదు. ఇప్పుడు రోజూ మాట్లాడుతున్నారు. ఈ మార్పు గురించి ఇంకో స్నేహితులకి చెప్పండి.",
      },
      expected: [
        "Kumar used to avoid English, but now he speaks it every day.",
        "He didn't use to speak English, but now he speaks it every day.",
        "Kumar speaks English every day now.",
      ],
      options: [
        "Kumar used to avoid English, but now he speaks it every day.",
        "Kumar used to avoid English, but now he speak it every day.",
        "Kumar was avoid English, but now he speaks it every day.",
      ],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "A friend who is just starting", te: "ఇప్పుడే మొదలుపెట్టిన స్నేహితురాలు" },
    scene: {
      en: "Your friend Sarala has just started learning English. She feels shy and is thinking of giving up.",
      te: "మీ స్నేహితురాలు సరళ గారు ఇప్పుడే ఇంగ్లీష్ నేర్చుకోవడం మొదలుపెట్టారు. ఆవిడకి మొహమాటంగా ఉంది, మానేద్దామని అనుకుంటున్నారు.",
    },
    partner: { en: "Sarala (a friend)", te: "సరళ (స్నేహితురాలు)" },
    skills: [
      { id: "then-now", label: { en: "Then and now", te: "అప్పుడు, ఇప్పుడు" } },
      { id: "polite", label: { en: "Encouraging kindly", te: "ఆప్యాయంగా ప్రోత్సహించడం" } },
    ],
    turns: [
      {
        partner: "I feel so shy when I speak English. Everyone will laugh at me.",
        te: "ఇంగ్లీష్ మాట్లాడేటప్పుడు చాలా మొహమాటంగా ఉంటుంది. అందరూ నన్ను చూసి నవ్వుతారు.",
        hint: { en: "Tell her you felt the same way at first.", te: "మొదట్లో మీకూ అలాగే అనిపించేదని చెప్పండి." },
        replies: [
          { say: "I used to feel shy too. Everyone feels like that at first.", good: true, skill: "then-now" },
          { say: "I am used to feel shy too. Everyone feels like that at first.", good: false, skill: "then-now" },
          {
            say: "Yes, your English does sound a bit funny.",
            good: false,
            skill: "polite",
            react: { en: "Oh! That's not very kind.", te: "అయ్యో! అలా అనడం బాలేదు." },
          },
        ],
      },
      {
        partner: "Really? But you speak so well now!",
        te: "నిజమా? కానీ ఇప్పుడు మీరు చాలా బాగా మాట్లాడుతున్నారు!",
        hint: { en: "Say how you used to think before you spoke, and how you think now.", te: "ముందు మాట్లాడే ముందు ఎలా ఆలోచించేవారో, ఇప్పుడు ఎలా ఆలోచిస్తున్నారో చెప్పండి." },
        replies: [
          { say: "I used to translate everything. Now I sometimes think in English.", good: true, skill: "then-now" },
          { say: "I use to translate everything. Now I sometimes think in English.", good: false, skill: "then-now" },
        ],
      },
      {
        partner: "That gives me hope. Does it get easier?",
        te: "ఇది నాకు ఆశ కలిగిస్తోంది. రాను రాను సులభం అవుతుందా?",
        hint: { en: "Say yes, and say how you feel now when you speak.", te: "అవును అని చెప్పి, ఇప్పుడు మాట్లాడేటప్పుడు మీకు ఎలా ఉంటుందో చెప్పండి." },
        replies: [
          { say: "Yes, it does. Now I feel at ease when I speak.", good: true, skill: "then-now" },
          { say: "Yes, it is. Now I feel at ease when I speak.", good: false, skill: "then-now", fixIt: "question" },
        ],
      },
      {
        partner: "Thank you. I won't give up. I'll practice every day.",
        te: "థాంక్స్ అండీ. నేను మానేయను. రోజూ practice చేస్తాను.",
        hint: { en: "Praise her, and offer to practice with her.", te: "ఆవిడని మెచ్చుకుని, ఆవిడతో కలిసి practice చేస్తానని చెప్పండి." },
        replies: [
          { say: "That's the spirit! Call me any time you want to practice.", good: true, skill: "polite" },
          { say: "That's the spirit! Call to me any time you want to practice.", good: false, skill: "polite", fixIt: "preposition" },
        ],
      },
    ],
  },
};
