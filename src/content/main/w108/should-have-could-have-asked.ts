import type { Lesson } from "../../types";

/** Week 108, Day 4 (CURRICULUM §6): should have (the right thing), could have (it was possible), must have (a sure guess); could and must have recognition only. */
export const day: Lesson = {
  id: "should-have-could-have-asked",
  kind: "lesson",
  title: { en: "You Could Have Asked Me", te: "నన్ను అడిగుండొచ్చు కదా" },
  subtitle: "should have, could have, must have",
  summary: {
    en: "Learn to say what a friend should have done, and to understand could have and must have: You could have asked me. You must have been very tired.",
    te: "స్నేహితులు ఏం చేయాల్సిందో చెప్పడం, could have, must have ని అర్థం చేసుకోవడం నేర్చుకుందాం: You could have asked me. You must have been very tired.",
  },
  seo: {
    title: "Should Have, Could Have and Must Have in English for Telugu Speakers",
    description:
      "Say You should have told me, and understand You could have asked me and You must have been tired. Simple lessons for Telugu speakers.",
  },
  pattern: [
    { text: "You", role: "who" },
    { text: "could have asked", role: "action" },
    { text: "me.", role: "what" },
  ],
  core: [
    { en: "You should have told me about the admission.", te: "అడ్మిషన్ గురించి మీరు నాకు చెప్పాల్సింది.", extra: ["tell"] },
    { en: "Next time, please call me. I'll come with you.", te: "వచ్చేసారి నాకు ఫోన్ చేయండి. నేను మీతో వస్తాను.", extra: ["coming"] },
    { en: "You could have asked me; I was free that day.", te: "మీరు నన్ను అడిగుండొచ్చు కదా; ఆ రోజు నేను ఖాళీగానే ఉన్నాను.", extra: ["ask"] },
    { en: "You must have been very tired after the night shift.", te: "నైట్ షిఫ్ట్ తర్వాత మీకు చాలా అలసటగా ఉండుంటుంది.", extra: ["be"] },
    { en: "He managed all the paperwork by himself.", te: "కాగితాల పనంతా ఆయనే చూసుకున్నారు.", extra: ["manage"] },
    { en: "Gopal has been staying at the hospital since Monday.", te: "సోమవారం నుంచి గోపాల్ గారు హాస్పిటల్‌లోనే ఉంటున్నారు.", extra: ["from"] },
    { en: "You don't have to do everything by yourself.", te: "అన్నీ మీరొక్కరే చేయాల్సిన అవసరం లేదు.", extra: ["doesn't"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "If a friend tells you they did something hard alone, say kindly: You should have told me. Next time, please call me.",
    te: "ఎవరైనా స్నేహితులు కష్టమైన పని ఒక్కరే చేశామని చెప్తే, మర్యాదగా అనండి: You should have told me. Next time, please call me.",
  },
  words: [
    { en: "must have", te: "… అయ్యుంటుంది (ఖచ్చితమైన ఊహ)" },
    { en: "night shift", te: "రాత్రి డ్యూటీ, నైట్ షిఫ్ట్" },
    { en: "by yourself", te: "మీరొక్కరే, ఎవరి సాయం లేకుండా" },
    { en: "rely on", te: "ఆధారపడటం, నమ్ముకోవడం" },
    { en: "paperwork", te: "కాగితాల పని, ఫారాలు" },
  ],
  grammar: ["modal-perfects", "should-must-have-to", "present-perfect-continuous"],
  topics: ["health", "people", "feelings"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Three different haves", te: "మూడు రకాల have" },
      body: {
        en: "Should have: the right thing did not happen. Could have: it was possible. Must have: you are almost sure. Use should have yourself, and understand the other two.",
        te: "should have: చేయాల్సింది జరగలేదు. could have: చేసే వీలుంది. must have: దాదాపు ఖచ్చితమైన ఊహ. should have మీరు వాడండి; మిగతా రెండూ అర్థమైతే చాలు.",
      },
      bridge: {
        te: ["మీరు", "నన్ను", "అడిగుండొచ్చు కదా"],
        en: [
          { text: "You", role: "who" },
          { text: "could have asked", role: "action" },
          { text: "me.", role: "what" },
        ],
      },
      examples: [
        { en: "You could have asked me; I was free that day.", te: "మీరు నన్ను అడిగుండొచ్చు కదా; ఆ రోజు నేను ఖాళీగానే ఉన్నాను." },
        { en: "You must have been very tired after the night shift.", te: "నైట్ షిఫ్ట్ తర్వాత మీకు చాలా అలసటగా ఉండుంటుంది." },
        { en: "You should have told me about the admission.", te: "అడ్మిషన్ గురించి మీరు నాకు చెప్పాల్సింది." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "should have, could have or must have?", te: "should have, could have, must have: ఏది ఎప్పుడు?" },
      items: [
        {
          form: "should have",
          useFor: { en: "The right thing to do, but it didn't happen.", te: "చేయాల్సిన పని, కానీ జరగలేదు." },
          example: { en: "You should have told me about the admission.", te: "అడ్మిషన్ గురించి మీరు నాకు చెప్పాల్సింది." },
        },
        {
          form: "could have",
          useFor: { en: "It was possible; there was a chance.", te: "చేసే వీలుంది; అవకాశం ఉంది." },
          example: { en: "You could have asked me; I was free that day.", te: "మీరు నన్ను అడిగుండొచ్చు కదా; ఆ రోజు నేను ఖాళీగానే ఉన్నాను." },
        },
        {
          form: "must have",
          useFor: { en: "A guess you are almost sure about.", te: "దాదాపు ఖచ్చితంగా అనిపించే ఊహ." },
          example: { en: "You must have been very tired after the night shift.", te: "నైట్ షిఫ్ట్ తర్వాత మీకు చాలా అలసటగా ఉండుంటుంది." },
        },
        {
          form: "might have",
          useFor: { en: "Only a guess; you are not sure at all.", te: "ఊహ మాత్రమే; అస్సలు ఖచ్చితంగా తెలీదు." },
          example: { en: "He might have forgotten the date.", te: "ఆయన తేదీ మర్చిపోయుండొచ్చు." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "duration",
      wrong: "Gopal is staying at the hospital since Monday.",
      right: "Gopal has been staying at the hospital since Monday.",
      why: {
        en: "With since, English needs has been and -ing; Telugu ఉంటున్నారు looks like the present, so people use is.",
        te: "since ఉంటే has been, -ing కావాలి; తెలుగు 'ఉంటున్నారు' ఇప్పటిలా అనిపిస్తుంది, అందుకే is అనేస్తాం.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      wrong: "You should have came with me to the hospital.",
      right: "You should have come with me to the hospital.",
      why: {
        en: "After have, use the third form come; came is only for the simple past.",
        te: "have తర్వాత మూడో రూపం come వస్తుంది; came సాధారణ గతానికి మాత్రమే.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "Gopal says: I could have asked my cousin, but I didn't want to trouble him. What does he mean?",
        te: "గోపాల్ గారు I could have asked my cousin, but I didn't want to trouble him అన్నారు. ఆయన ఉద్దేశం ఏంటి?",
      },
      options: ["Asking was possible, but he didn't ask.", "He asked his cousin for help.", "He had to ask his cousin."],
      answer: 0,
      why: {
        en: "Could have means the chance was there, and but I didn't tells you it never happened.",
        te: "could have అంటే అవకాశం ఉంది; but I didn't అంటే అది జరగలేదు.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "You ___ been very tired after the night shift.",
      te: "నైట్ షిఫ్ట్ తర్వాత మీకు చాలా అలసటగా ఉండుంటుంది.",
      options: ["must have", "should have", "must"],
      answer: 0,
      why: {
        en: "A sure guess about the past uses must have; should have would mean being tired was the right thing.",
        te: "గతం గురించి ఖచ్చితమైన ఊహకి must have; should have అంటే అలసిపోవడమే సరైన పని అన్నట్టు.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "article",
      prompt: {
        en: "Tell Gopal kindly that he should have called you, because you were free.",
        te: "మీరు ఖాళీగా ఉన్నారు కాబట్టి గోపాల్ గారు మీకు ఫోన్ చేయాల్సిందని మర్యాదగా చెప్పండి.",
      },
      options: [
        "You should have called me. I was at home all day.",
        "You should have called me. I was at the home all day.",
        "You should called me. I was at home all day.",
      ],
      answer: 0,
      why: {
        en: "At home takes no the in English, and should needs have before called.",
        te: "ఇంగ్లీష్‌లో at home కి ముందు the రాదు; should తర్వాత called కి ముందు have కావాలి.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "preposition",
      sentence: "We discussed about the bill with the nurse.",
      wrongIndex: 2,
      fix: "We discussed the bill with the nurse.",
      why: {
        en: "Discuss takes no about after it; Telugu దాని గురించి మాట్లాడాం adds the extra word.",
        te: "discuss తర్వాత about రాదు; తెలుగులో 'గురించి' అనడం వల్ల about చేర్చేస్తాం.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "duration",
      situation: {
        en: "Your friend Gopal went to the hospital on Monday and is still there. Tell another friend.",
        te: "మీ స్నేహితులు గోపాల్ గారు సోమవారం హాస్పిటల్‌కి వెళ్ళారు, ఇంకా అక్కడే ఉన్నారు. ఇంకో స్నేహితులకి చెప్పండి.",
      },
      expected: [
        "Gopal has been staying at the hospital since Monday.",
        "Gopal has been at the hospital since Monday.",
        "He has been staying there since Monday.",
      ],
      options: [
        "Gopal has been staying at the hospital since Monday.",
        "Gopal is staying at the hospital since Monday.",
        "Gopal has been staying at the hospital from Monday.",
      ],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      situation: {
        en: "Your friend did everything alone. Tell him kindly that he can ask for help.",
        te: "మీ స్నేహితులు అన్నీ ఒక్కరే చేశారు. సాయం అడగొచ్చని ఆయనకి మర్యాదగా చెప్పండి.",
      },
      expected: ["You don't have to do everything by yourself.", "Next time, please call me. I'll come with you.", "Please ask me next time. I'm happy to help."],
      options: [
        "You don't have to do everything by yourself.",
        "You doesn't have to do everything by yourself.",
        "Why didn't you ask? You are so stubborn.",
      ],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Gopal did it alone", te: "గోపాల్ గారు ఒక్కరే చేశారు" },
    scene: {
      en: "You meet your friend Gopal at the bus stop. He looks tired.",
      te: "బస్ స్టాప్ దగ్గర మీ స్నేహితులు గోపాల్ గారు కలిశారు. ఆయన అలసిపోయినట్టు కనిపిస్తున్నారు.",
    },
    partner: { en: "Gopal (a friend)", te: "గోపాల్ (స్నేహితులు)" },
    voice: "b",
    skills: [
      { id: "kind", label: { en: "Saying should have kindly", te: "should have మర్యాదగా చెప్పడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Hello! My brother was in hospital last week. I managed the admission alone.",
        te: "హలో! పోయిన వారం మా తమ్ముడు హాస్పిటల్‌లో ఉన్నారు. అడ్మిషన్ అంతా నేనే చూసుకున్నాను.",
        hint: { en: "Ask kindly how his brother is now.", te: "వాళ్ళ తమ్ముడు ఇప్పుడు ఎలా ఉన్నారో మర్యాదగా అడగండి." },
        replies: [
          { say: "Oh no! How is your brother now?", good: true, skill: "polite" },
          { say: "Oh no! How your brother is now?", good: false, skill: "polite", fixIt: "question" },
        ],
      },
      {
        partner: "He's better, thank you. He came home on Sunday.",
        te: "బాగానే ఉన్నారు, థాంక్స్. ఆదివారం ఇంటికి వచ్చేశారు.",
        hint: { en: "Say you are glad, and tell him he should have told you.", te: "సంతోషం అని చెప్పి, మీకు చెప్పాల్సిందని అనండి." },
        replies: [
          { say: "I'm so glad. But you should have told me. I was free.", good: true, skill: "kind" },
          { say: "I'm so glad. But you should have tell me. I was free.", good: false, skill: "kind" },
          {
            say: "Why didn't you tell me? You never trust me.",
            good: false,
            skill: "polite",
            react: { en: "No, no! I just didn't want to trouble you.", te: "అయ్యో, అలా కాదు! మిమ్మల్ని ఇబ్బంది పెట్టకూడదని అంతే." },
          },
        ],
      },
      {
        partner: "The nights were long, but I managed. You didn't know about it, did you?",
        te: "రాత్రులు గడవడం కష్టమైంది, కానీ ఎలాగో చూసుకున్నాను. మీకు ఈ విషయం తెలీదు కదా?",
        hint: { en: "Say no, you didn't know, and say when you heard.", te: "లేదు, మీకు తెలీదని చెప్పి, ఎప్పుడు విన్నారో చెప్పండి." },
        replies: [
          { say: "No, I didn't. I heard about it only yesterday.", good: true, skill: "kind" },
          { say: "Yes, I didn't. I heard about it only yesterday.", good: false, skill: "kind", fixIt: "negative-answer" },
        ],
      },
      {
        partner: "Well, it's all over now. Thank you for asking.",
        te: "సరే, ఇప్పుడు అంతా అయిపోయింది. అడిగినందుకు థాంక్స్.",
        hint: { en: "Tell him to call you next time, and say goodbye.", te: "వచ్చేసారి మీకు ఫోన్ చేయమని చెప్పి, బై చెప్పండి." },
        replies: [
          { say: "Next time, please call me. Take care, Gopal.", good: true, skill: "kind" },
          { say: "You can always rely on me. Take care, Gopal.", good: true, skill: "kind" },
          { say: "Next time, please call to me. Take care, Gopal.", good: false, skill: "kind", fixIt: "preposition" },
        ],
      },
    ],
  },
};
