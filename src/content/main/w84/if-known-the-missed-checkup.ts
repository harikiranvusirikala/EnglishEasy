import type { Lesson } from "../../types";

/** Week 84, Day 3 (CURRICULUM §6): the third conditional next to I should have, about health — If I had gone for the check-up, the doctor would have found it earlier. */
export const day: Lesson = {
  id: "if-known-the-missed-checkup",
  kind: "lesson",
  title: { en: "The Check-Up I Missed", te: "చేయించుకోని చెకప్" },
  subtitle: "I should have, if I had, would have",
  summary: {
    en: "Look back on a missed check-up, kindly: I should have checked my sugar every month. If I had gone, the doctor would have found it earlier.",
    te: "చేయించుకోని చెకప్ గురించి మర్యాదగా మాట్లాడదాం: I should have checked my sugar every month. If I had gone, the doctor would have found it earlier.",
  },
  seo: {
    title: "Talking About a Missed Check-Up in English for Telugu Speakers",
    description:
      "Say I should have checked my sugar every month, and understand what the doctor says. Simple lessons for Telugu speakers on health check-ups.",
  },
  pattern: [
    { text: "If I had gone for the check-up,", role: "when" },
    { text: "the doctor", role: "who" },
    { text: "would have found", role: "action" },
    { text: "it earlier.", role: "what" },
  ],
  core: [
    { en: "I should have checked my sugar every month.", te: "ప్రతి నెలా షుగర్ చెక్ చేయించుకోవాల్సింది.", extra: ["check"] },
    {
      en: "Now I get a full body check-up every year.",
      te: "ఇప్పుడు ప్రతి ఏడాది full body check-up చేయించుకుంటాను.",
      extra: ["getting"],
    },
    {
      en: "If I had gone for the check-up, the doctor would have found it earlier.",
      te: "చెకప్‌కి వెళ్ళి ఉంటే, డాక్టర్ గారు ఇంకా ముందే కనిపెట్టేవారు.",
      extra: ["go"],
    },
    { en: "Luckily, it was still at an early stage.", te: "అదృష్టం కొద్దీ, అది ఇంకా మొదటి దశలోనే ఉంది.", extra: ["a"] },
    { en: "I have had high BP for ten years.", te: "నాకు పదేళ్ళుగా BP ఎక్కువగా ఉంది.", extra: ["since"] },
    { en: "I ignored the tiredness for months. I thought it was nothing.", te: "నెలల తరబడి అలసటని పట్టించుకోలేదు. ఏం కాదులే అనుకున్నాను.", extra: ["ignore"] },
    {
      en: "If you had come six months ago, it would have been easier to treat.",
      te: "ఆరు నెలల క్రితమే వచ్చుంటే, ట్రీట్‌మెంట్ ఇంకా సులువుగా ఉండేది.",
      extra: ["before"],
    },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Find the date of your last health check-up. If it was more than a year ago, call the clinic and book one.",
    te: "మీ చివరి health check-up ఎప్పుడో చూసుకోండి. ఏడాది కంటే ఎక్కువ అయితే, clinic కి ఫోన్ చేసి బుక్ చేసుకోండి.",
  },
  words: [
    { en: "early stage", te: "మొదటి దశ" },
    { en: "ignore", te: "పట్టించుకోకపోవడం" },
    { en: "full body check-up", te: "ఒంట్లో అన్నీ చూసే పెద్ద చెకప్" },
    { en: "tiredness", te: "అలసట, నీరసం" },
    { en: "prevention", te: "జబ్బు రాకుండా చూసుకోవడం, నివారణ" },
  ],
  grammar: ["conditionals", "modal-perfects", "present-perfect"],
  topics: ["health", "doctor"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Two ways to look back", te: "వెనక్కి చూసుకునే రెండు పద్ధతులు" },
      body: {
        en: "I should have checked says what was right to do. If I had gone, the doctor would have found it says what would have happened.",
        te: "I should have checked అంటే 'చేయించుకోవాల్సింది'. If I had gone … would have found అంటే 'వెళ్ళి ఉంటే … కనిపెట్టేవారు'.",
      },
      bridge: {
        te: ["చెకప్‌కి వెళ్ళి ఉంటే,", "డాక్టర్ గారు", "కనిపెట్టేవారు", "ఇంకా ముందే"],
        en: [
          { text: "If I had gone for the check-up,", role: "when" },
          { text: "the doctor", role: "who" },
          { text: "would have found", role: "action" },
          { text: "it earlier.", role: "what" },
        ],
      },
      examples: [
        { en: "I should have checked my sugar every month.", te: "ప్రతి నెలా షుగర్ చెక్ చేయించుకోవాల్సింది." },
        { en: "If I had gone for the check-up, the doctor would have found it earlier.", te: "చెకప్‌కి వెళ్ళి ఉంటే, డాక్టర్ గారు ఇంకా ముందే కనిపెట్టేవారు." },
        { en: "If you had come six months ago, it would have been easier to treat.", te: "ఆరు నెలల క్రితమే వచ్చుంటే, ట్రీట్‌మెంట్ ఇంకా సులువుగా ఉండేది." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Should have or would have?", te: "Should have ఆ, would have ఆ?" },
      items: [
        {
          form: "I should have …",
          useFor: { en: "The right thing that you didn't do.", te: "చేయాల్సిన సరైన పని, కానీ చేయలేదు." },
          example: { en: "I should have checked my sugar every month.", te: "ప్రతి నెలా షుగర్ చెక్ చేయించుకోవాల్సింది." },
        },
        {
          form: "If I had …, … would have …",
          useFor: { en: "What would have happened then.", te: "అలా చేసుంటే ఏం జరిగేదో." },
          example: { en: "If I had gone for the check-up, the doctor would have found it earlier.", te: "చెకప్‌కి వెళ్ళి ఉంటే, డాక్టర్ గారు ఇంకా ముందే కనిపెట్టేవారు." },
        },
        {
          form: "Now I …",
          useFor: { en: "The good habit you have now.", te: "ఇప్పుడు మీకున్న మంచి అలవాటు." },
          example: { en: "Now I get a full body check-up every year.", te: "ఇప్పుడు ప్రతి ఏడాది full body check-up చేయించుకుంటాను." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "duration",
      wrong: "I am having BP since ten years.",
      right: "I have had BP for ten years.",
      why: {
        en: "For something that started long ago and still goes on, use have had with for.",
        te: "ఎప్పుడో మొదలై ఇప్పటికీ ఉన్నదానికి have had వాడాలి; ఏళ్ళ లెక్కతో for వస్తుంది.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      wrong: "I should have went for the check-up.",
      right: "I should have gone for the check-up.",
      why: {
        en: "After should have, use the third form of the verb: gone, not went.",
        te: "should have తర్వాత verb మూడో రూపం వస్తుంది: went కాదు, gone.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "The doctor says: If you had come in March, we would have found it earlier. When did the patient come?",
        te: "డాక్టర్ గారు If you had come in March, we would have found it earlier అన్నారు. పేషెంట్ ఎప్పుడు వచ్చారు?",
      },
      options: ["After March, later than the doctor wanted", "In March, as the doctor said", "Before March, very early"],
      answer: 0,
      why: {
        en: "If you had come in March means the patient did not come then, so the visit was later.",
        te: "If you had come in March అంటే మార్చిలో రాలేదు; అంటే ఆ తర్వాతే వచ్చారు.",
      },
    },
    {
      id: "p2",
      type: "passage",
      kind: "notice",
      heading: "Free Health Check-up Camp",
      lines: [
        "Sri Rama Colony Welfare Association",
        "A free health check-up camp will be held on Sunday, 12 January.",
        "Time: 8 am to 1 pm, at the community hall.",
        "Doctors will check sugar, BP and eyes.",
        "Please come without breakfast for the sugar test.",
        "Bring your old reports and your list of medicines.",
        "Senior citizens can come first, from 8 to 9.",
        "Many problems can be caught at an early stage.",
        "Prevention is better than cure. Please come and bring a neighbour.",
      ],
      questions: [
        {
          prompt: { en: "Why should you come without breakfast?", te: "టిఫిన్ తినకుండా ఎందుకు రావాలి?" },
          options: ["For the sugar test", "For the eye test", "Because lunch is free"],
          answer: 0,
          why: {
            en: "The fifth line says the sugar check needs an empty stomach.",
            te: "ఐదో లైన్ ప్రకారం షుగర్ టెస్ట్‌కి ఖాళీ కడుపుతో రావాలి.",
          },
        },
        {
          prompt: { en: "What should you bring?", te: "ఏం తీసుకురావాలి?" },
          options: ["Old reports and a list of medicines", "A photo and an Aadhaar card", "Breakfast for the doctors"],
          answer: 0,
          why: {
            en: "The sixth line asks for papers from earlier tests and the names of your tablets.",
            te: "ఆరో లైన్ ప్రకారం పాత టెస్ట్ కాగితాలు, మీ మాత్రల పేర్లు తేవాలి.",
          },
        },
        {
          prompt: { en: "When can senior citizens come first?", te: "పెద్దవాళ్ళు ముందుగా ఎప్పుడు రావచ్చు?" },
          options: ["From 8 to 9", "From 12 to 1", "Only in the afternoon"],
          answer: 0,
          why: {
            en: "The seventh line keeps the first hour of the morning for older people.",
            te: "ఏడో లైన్ ప్రకారం పొద్దుటి మొదటి గంట పెద్దవాళ్ళ కోసం.",
          },
        },
      ],
    },
    {
      id: "p3",
      type: "fillBlank",
      fixIt: "plural",
      sentence: "The doctor checks my sugar every three ___.",
      te: "డాక్టర్ గారు మూడు నెలలకి ఒకసారి నా షుగర్ చూస్తారు.",
      options: ["months", "month", "monthly"],
      answer: 0,
      why: {
        en: "A number above one needs the plural with s, so it is three months, never three month.",
        te: "ఒకటి కంటే ఎక్కువ సంఖ్య ఉంటే s చేర్చాలి: three months, three month కాదు.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "preposition",
      sentence: "I finally went for the check-up on last Monday.",
      wrongIndex: 6,
      fix: "I finally went for the check-up last Monday.",
      why: {
        en: "With last, next or this, English uses no on before the day.",
        te: "last, next, this ఉంటే రోజు ముందు on రాదు.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "duration",
      situation: {
        en: "The doctor asks how long you have had knee pain. It started two years ago.",
        te: "మోకాలి నొప్పి ఎంత కాలంగా ఉందని డాక్టర్ గారు అడిగారు. రెండేళ్ళ క్రితం మొదలైంది.",
      },
      expected: ["I have had knee pain for two years.", "I've had knee pain for two years.", "For two years."],
      options: ["I have had knee pain for two years.", "I am having knee pain for two years.", "I have had knee pain since two years."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      situation: {
        en: "Your friend Raju says he missed his check-up again. Give him advice kindly, as if you were him.",
        te: "మీ స్నేహితులు రాజు గారు మళ్ళీ చెకప్ మానేశానని చెప్పారు. మీరు ఆయన స్థానంలో ఉంటే ఏం చేస్తారో మృదువుగా సలహా ఇవ్వండి.",
      },
      expected: ["If I were you, I'd book it today.", "If I were you, I would book it this week.", "You should book it today."],
      options: ["If I were you, I'd book it today.", "If I were you, I will book it today.", "Why are you so careless about your health?"],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "What the check-up found", te: "చెకప్‌లో ఏం తెలిసింది" },
    scene: {
      en: "You missed your check-up last year. Now you have gone, and your sugar is a little high. Dr Imran explains.",
      te: "పోయిన ఏడాది చెకప్ మానేశారు. ఇప్పుడు వెళ్ళారు, షుగర్ కొంచెం ఎక్కువగా ఉంది. డాక్టర్ ఇమ్రాన్ గారు వివరిస్తున్నారు.",
    },
    partner: { en: "Dr Imran (a doctor)", te: "డాక్టర్ ఇమ్రాన్" },
    voice: "b",
    skills: [
      { id: "lookback", label: { en: "Looking back", te: "వెనక్కి చూసుకోవడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Your sugar is a little high. When was your last check-up?",
        te: "మీ షుగర్ కొంచెం ఎక్కువగా ఉంది. చివరిసారి చెకప్ ఎప్పుడు చేయించుకున్నారు?",
        hint: { en: "Say it was about two years ago, and that you missed it last year.", te: "దాదాపు రెండేళ్ళ క్రితం అని, పోయిన ఏడాది మానేశానని చెప్పండి." },
        replies: [
          { say: "About two years ago. I missed it last year.", good: true, skill: "lookback" },
          { say: "Before two years. I missed it last year.", good: false, skill: "lookback", fixIt: "indian-english" },
        ],
      },
      {
        partner: "I see. If you had come last year, we would have found it earlier.",
        te: "అర్థమైంది. పోయిన ఏడాదే వచ్చుంటే, ఇంకా ముందే కనిపెట్టేవాళ్ళం.",
        hint: { en: "Agree, and say what you should have done.", te: "ఒప్పుకుని, మీరు ఏం చేయాల్సిందో చెప్పండి." },
        replies: [
          { say: "You're right. I should have come for my check-up last year.", good: true, skill: "lookback" },
          {
            say: "So it's my fault? Just give me the tablets.",
            good: false,
            skill: "polite",
            react: { en: "No, no, it's nobody's fault. I only want to help you.", te: "అయ్యో, లేదండీ, ఎవరి తప్పూ కాదు. మీకు సహాయం చేయాలనే నా ఉద్దేశం." },
          },
        ],
      },
      {
        partner: "Don't worry. It's still at an early stage, so we can control it.",
        te: "కంగారు పడకండి. ఇంకా మొదటి దశలోనే ఉంది, కాబట్టి కంట్రోల్ చేయొచ్చు.",
        hint: { en: "Say you feel better, and ask what you should do now.", te: "మనసు కుదుటపడిందని చెప్పి, ఇప్పుడు ఏం చేయాలని అడగండి." },
        replies: [
          { say: "That's a relief. What should I do now?", good: true, skill: "polite" },
          { say: "That's a relief. What I should do now?", good: false, skill: "polite", fixIt: "question" },
        ],
      },
      {
        partner: "Walk every day, eat less rice, and come back after three months.",
        te: "రోజూ నడవండి, అన్నం తగ్గించండి, మూడు నెలల తర్వాత మళ్ళీ రండి.",
        hint: { en: "Thank him, and promise to come back on time.", te: "ఆయనకి థ్యాంక్స్ చెప్పి, టైమ్‌కి మళ్ళీ వస్తానని మాటివ్వండి." },
        replies: [
          { say: "Thank you, doctor. I'll come back in three months, I promise.", good: true, skill: "polite" },
          { say: "Thank you, doctor. I'll come back in three month, I promise.", good: false, skill: "polite", fixIt: "plural" },
        ],
      },
    ],
  },
};
