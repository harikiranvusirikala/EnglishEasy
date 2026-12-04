import type { Lesson } from "../../types";

/** Week 99, Day 4 (CURRICULUM §6): no time (I've been) or a finished time (I went) — I've been to Kashi twice. The last time I went was in March. */
export const day: Lesson = {
  id: "travel-been-or-went",
  kind: "lesson",
  title: { en: "I've Been or I Went?", te: "been ఆ, went ఆ?" },
  subtitle: "No time: I've been. A time: I went.",
  summary: {
    en: "Learn when to say I've been and when to say I went: I've been to Kashi twice. The last time I went was in March.",
    te: "I've been ఎప్పుడు, I went ఎప్పుడు అనాలో నేర్చుకుందాం: I've been to Kashi twice. The last time I went was in March.",
  },
  seo: {
    title: "I've Been or I Went? in English for Telugu Speakers",
    description:
      "Say I've been to Kashi twice and The last time I went was in March. Simple lessons for Telugu speakers on been and went.",
  },
  pattern: [
    { text: "I", role: "who" },
    { text: "have been", role: "action" },
    { text: "to Kashi", role: "what" },
    { text: "twice.", role: "when" },
  ],
  core: [
    { en: "I've been to Kashi twice.", te: "నేను కాశీకి రెండుసార్లు వెళ్ళాను.", extra: ["went"] },
    { en: "The last time I went was in March.", te: "చివరిసారి మార్చిలో వెళ్ళాను.", extra: ["have"] },
    { en: "Have you ever been on a package tour?", te: "మీరు ఎప్పుడైనా package tour లో వెళ్ళారా?", extra: ["Did"] },
    { en: "I went on one to Kerala in two thousand eighteen.", te: "2018 లో ఒకసారి package tour లో కేరళ వెళ్ళాను.", extra: ["have"] },
    { en: "I haven't been to Rameswaram yet.", te: "నేను ఇంకా రామేశ్వరం వెళ్ళలేదు.", extra: ["didn't"] },
    { en: "We took a holy dip in the Ganga early in the morning.", te: "పొద్దున్నే గంగలో పుణ్యస్నానం చేశాం.", extra: ["did"] },
    { en: "Our travel agent planned the whole itinerary for us.", te: "ఏ రోజు ఎక్కడికి అనేది మొత్తం మా travel agent ప్లాన్ చేశారు.", extra: ["plan"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Tell someone about a place you've visited more than once: I've been to Srisailam three times. The last time I went was in May.",
    te: "మీరు చాలాసార్లు వెళ్ళిన ఒక చోటు గురించి ఎవరికైనా చెప్పండి: I've been to Srisailam three times. The last time I went was in May.",
  },
  words: [
    { en: "package tour", te: "ప్యాకేజీ టూర్ (అన్నీ ఏర్పాటు చేసే ప్రయాణం)" },
    { en: "itinerary", te: "ఏ రోజు ఎక్కడికి అనే ప్రయాణ ప్లాన్" },
    { en: "the last time", te: "చివరిసారి" },
    { en: "holy dip", te: "పుణ్యస్నానం" },
    { en: "travel agent", te: "ట్రావెల్ ఏజెంట్" },
  ],
  grammar: ["present-perfect", "past-simple"],
  topics: ["travel", "festivals", "people"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "No time: I've been. A time: I went.", te: "టైమ్ లేదు: I've been. టైమ్ ఉంది: I went." },
      body: {
        en: "With no time, or with twice, ever, never or yet, say I've been. With a finished time, like in March or last year, say I went.",
        te: "టైమ్ చెప్పకపోతే, లేదా twice, ever, never, yet తో I've been. in March, last year లాంటి అయిపోయిన టైమ్ చెప్తే I went.",
      },
      bridge: {
        te: ["నేను", "కాశీకి", "రెండుసార్లు", "వెళ్ళాను"],
        en: [
          { text: "I", role: "who" },
          { text: "have been", role: "action" },
          { text: "to Kashi", role: "what" },
          { text: "twice.", role: "when" },
        ],
      },
      examples: [
        { en: "I've been to Kashi twice.", te: "నేను కాశీకి రెండుసార్లు వెళ్ళాను." },
        { en: "The last time I went was in March.", te: "చివరిసారి మార్చిలో వెళ్ళాను." },
        { en: "I haven't been to Rameswaram yet.", te: "నేను ఇంకా రామేశ్వరం వెళ్ళలేదు." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "been or went?", te: "been ఆ, went ఆ?" },
      items: [
        {
          form: "I've been … twice",
          useFor: { en: "How many times, with no date.", te: "ఎన్నిసార్లో చెప్పడానికి, తేదీ లేకుండా." },
          example: { en: "I've been to Kashi twice.", te: "నేను కాశీకి రెండుసార్లు వెళ్ళాను." },
        },
        {
          form: "I went … in March",
          useFor: { en: "A finished time is named.", te: "అయిపోయిన టైమ్ చెప్పినప్పుడు." },
          example: { en: "The last time I went was in March.", te: "చివరిసారి మార్చిలో వెళ్ళాను." },
        },
        {
          form: "Have you ever been …?",
          useFor: { en: "Ask about any time in someone's life.", te: "జీవితంలో ఎప్పుడైనా అని అడగడానికి." },
          example: { en: "Have you ever been on a package tour?", te: "మీరు ఎప్పుడైనా package tour లో వెళ్ళారా?" },
        },
        {
          form: "I haven't been … yet",
          useFor: { en: "Not so far, but maybe one day.", te: "ఇప్పటివరకు లేదు, కానీ ఎప్పుడైనా వెళ్ళొచ్చు." },
          example: { en: "I haven't been to Rameswaram yet.", te: "నేను ఇంకా రామేశ్వరం వెళ్ళలేదు." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "duration",
      wrong: "I know Satish since our Kashi trip.",
      right: "I've known Satish since our Kashi trip.",
      why: {
        en: "With since, the knowing runs from then up to now, so use have known; Telugu తెలుసు stays in the present.",
        te: "since ఉంటే అప్పటి నుంచి ఇప్పటి వరకు; అందుకే have known. తెలుగులో 'తెలుసు' అని present లోనే అంటాం.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "indian-english",
      wrong: "I'll be out of station next week. I'm going to Kashi.",
      right: "I'll be out of town next week. I'm going to Kashi.",
      why: {
        en: "Out of station is old Indian office English; others say out of town, or away.",
        te: "out of station అనేది మన పాత ఆఫీస్ అలవాటు; బయటివాళ్ళు out of town, లేదా away అంటారు.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "The travel agent asks about Tirupati. You went there last month.",
        te: "travel agent తిరుపతి గురించి అడిగారు. మీరు పోయిన నెల వెళ్ళారు.",
      },
      options: ["I went to Tirupati last month.", "I've been to Tirupati last month.", "I've gone to Tirupati last month."],
      answer: 0,
      why: {
        en: "Last month is a finished time, so use went; I've been never takes a past time.",
        te: "last month అయిపోయిన టైమ్, అందుకే went; I've been తో గతం టైమ్ రాదు.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "The last time I ___ to Kashi was in March.",
      te: "చివరిసారి నేను కాశీకి మార్చిలో వెళ్ళాను.",
      options: ["went", "have been", "have gone"],
      answer: 0,
      why: {
        en: "In March is a finished time, so the past went fits; have been never takes a past month.",
        te: "in March అయిపోయిన టైమ్, అందుకే went; have been తో గతం నెల రాదు.",
      },
    },
    {
      id: "p3",
      type: "choose",
      prompt: {
        en: "Joseph says: I've been to the Velankanni church twice. Which is true?",
        te: "జోసెఫ్ గారు I've been to the Velankanni church twice అన్నారు. ఏది నిజం?",
      },
      options: [
        "He has visited it two times, and we don't know when.",
        "He went there two times last month.",
        "He is going there for the second time.",
      ],
      answer: 0,
      why: {
        en: "I've been with no time tells how many times, but not when the visits happened.",
        te: "టైమ్ లేని I've been ఎన్నిసార్లో చెప్తుంది, కానీ ఎప్పుడు వెళ్ళారో చెప్పదు.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      sentence: "She has visited Hampi last year with her sister.",
      wrongIndex: 1,
      fix: "She visited Hampi last year with her sister.",
      why: {
        en: "Last year is finished, so use the past visited; has visited never takes last year.",
        te: "last year అయిపోయింది, అందుకే past visited; has visited తో last year రాదు.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      situation: {
        en: "A friend asks if you have been to Rameswaram. You haven't, but you would like to go.",
        te: "మీరు రామేశ్వరం వెళ్ళారా అని స్నేహితులు అడిగారు. మీరు వెళ్ళలేదు, కానీ వెళ్ళాలని ఉంది.",
      },
      expected: ["No, I haven't been there yet.", "No, I haven't. I'd like to go.", "No, not yet. I'd love to go."],
      options: ["No, I haven't been there yet.", "No, I didn't went there yet.", "No, I am not going there yet."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      situation: {
        en: "The travel agent asks when you last went to Kashi. It was in March.",
        te: "చివరిసారి కాశీకి ఎప్పుడు వెళ్ళారని travel agent అడిగారు. మార్చిలో వెళ్ళారు.",
      },
      expected: ["The last time I went was in March.", "I last went in March.", "I went in March."],
      options: ["The last time I went was in March.", "The last time I have been was in March.", "The last time I go was in March."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "At the travel agent's office", te: "travel agent ఆఫీస్‌లో" },
    scene: {
      en: "You want to plan a new trip. Fatima, a travel agent, asks about your past trips first.",
      te: "మీరు కొత్త ట్రిప్ ప్లాన్ చేయాలనుకుంటున్నారు. travel agent ఫాతిమా గారు ముందు మీ పాత ప్రయాణాల గురించి అడుగుతున్నారు.",
    },
    partner: { en: "Fatima (a travel agent)", te: "ఫాతిమా (travel agent)" },
    skills: [
      { id: "been", label: { en: "been or went", te: "been ఆ, went ఆ" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Good morning! Please sit. Have you been on a package tour before?",
        te: "గుడ్ మార్నింగ్! కూర్చోండి. మీరు ఇంతకుముందు package tour లో వెళ్ళారా?",
        hint: { en: "Say yes, once, and say where and in which year you went.", te: "అవును, ఒకసారి అని చెప్పి, ఎక్కడికి, ఏ సంవత్సరంలో వెళ్ళారో చెప్పండి." },
        replies: [
          { say: "Yes, once. I went to Kerala in two thousand eighteen.", good: true, skill: "been" },
          { say: "Yes, once. I have been to Kerala in two thousand eighteen.", good: false, skill: "been" },
        ],
      },
      {
        partner: "Very nice. And have you been to Kashi?",
        te: "చాలా బాగుంది. మరి కాశీ వెళ్ళారా?",
        hint: { en: "Say how many times you have been, and when you went last.", te: "ఎన్నిసార్లు వెళ్ళారో, చివరిసారి ఎప్పుడు వెళ్ళారో చెప్పండి." },
        replies: [
          { say: "Yes, I've been there twice. The last time was in March.", good: true, skill: "been" },
          { say: "Yes, I've been there twice. The last time I've been was in March.", good: false, skill: "been" },
        ],
      },
      {
        partner: "Then how about Rameswaram, or the Velankanni church?",
        te: "అయితే రామేశ్వరం, లేదా వేళాంకణ్ణి చర్చి ఎలా ఉంటుంది?",
        hint: { en: "Say Rameswaram is new for you, and ask her to plan the days for you.", te: "రామేశ్వరం మీకు కొత్త అని చెప్పి, రోజుల ప్లాన్ వేయమని ఆవిడని అడగండి." },
        replies: [
          { say: "I haven't been to Rameswaram yet. Could you plan an itinerary?", good: true, skill: "been" },
          {
            say: "Just tell me the cheapest one. I don't want all these details.",
            good: false,
            skill: "polite",
            react: { en: "Of course. I only want to find the right trip for you.", te: "అలాగేనండీ. మీకు సరిపోయే ట్రిప్ చూద్దామనే అడుగుతున్నాను." },
          },
        ],
      },
      {
        partner: "Of course. I'll send it to you on WhatsApp by this evening.",
        te: "తప్పకుండా. ఈ సాయంత్రానికల్లా WhatsApp లో పంపిస్తాను.",
        hint: { en: "Thank her, and say goodbye politely.", te: "ఆవిడకి థాంక్స్ చెప్పి, మర్యాదగా బై చెప్పండి." },
        replies: [
          { say: "Thank you very much. I'll look out for your message.", good: true, skill: "polite" },
          { say: "Thank you. Please do the needful.", good: false, skill: "polite", fixIt: "indian-english" },
        ],
      },
    ],
  },
};
