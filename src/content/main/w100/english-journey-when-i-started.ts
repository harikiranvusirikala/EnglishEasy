import type { Lesson } from "../../types";

/** Week 100, Day 1 (CURRICULUM §6): past simple and past perfect about beginnings — When I started, I couldn't introduce myself in English. I had never spoken English on the phone before. */
export const day: Lesson = {
  id: "english-journey-when-i-started",
  kind: "lesson",
  title: { en: "When I Started", te: "మొదలుపెట్టినప్పుడు" },
  subtitle: "When I started, I couldn't … I had never …",
  summary: {
    en: "Tell how your English began: When I started, I couldn't introduce myself. I had never spoken English on the phone before.",
    te: "మీ ఇంగ్లీష్ ప్రయాణం ఎలా మొదలైందో చెప్పండి: When I started, I couldn't introduce myself. I had never spoken English on the phone before.",
  },
  seo: {
    title: "Talking About How You Started in English for Telugu Speakers",
    description:
      "Say When I started, I couldn't introduce myself and I had never spoken English before. Simple lessons for Telugu speakers on beginnings.",
  },
  pattern: [
    { text: "When I started,", role: "when" },
    { text: "I", role: "who" },
    { text: "couldn't introduce", role: "action" },
    { text: "myself in English.", role: "what" },
  ],
  core: [
    { en: "When I started, I couldn't introduce myself in English.", te: "మొదలుపెట్టినప్పుడు ఇంగ్లీష్‌లో నా గురించి నేను చెప్పుకోలేకపోయాను.", extra: ["can't"] },
    { en: "I had never spoken English on the phone before.", te: "అంతకుముందు ఎప్పుడూ ఫోన్‌లో ఇంగ్లీష్ మాట్లాడలేదు.", extra: ["in"] },
    { en: "I started learning English two years ago.", te: "రెండేళ్ళ క్రితం ఇంగ్లీష్ నేర్చుకోవడం మొదలుపెట్టాను.", extra: ["before"] },
    { en: "At first, I knew only a few English words.", te: "మొదట్లో నాకు కొన్ని ఇంగ్లీష్ పదాలే వచ్చేవి.", extra: ["little"] },
    { en: "I was a complete beginner, so I started from scratch.", te: "నేను పూర్తిగా beginner ని, అందుకే మొదటి నుంచి మొదలుపెట్టాను.", extra: ["the"] },
    { en: "I felt tongue-tied when people spoke to me in English.", te: "ఎవరైనా నాతో ఇంగ్లీష్‌లో మాట్లాడితే నోట మాట వచ్చేది కాదు." },
    { en: "I took the first step, and I'm glad I did.", te: "మొదటి అడుగు వేశాను, వేసినందుకు సంతోషంగా ఉంది." },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Say three sentences aloud about how your own English began: When I started, I couldn't … I had never …",
    te: "మీ ఇంగ్లీష్ ఎలా మొదలైందో మూడు వాక్యాలు గట్టిగా చెప్పండి: When I started, I couldn't … I had never …",
  },
  words: [
    { en: "beginner", te: "కొత్తగా నేర్చుకునేవారు" },
    { en: "from scratch", te: "మొదటి నుంచి, సున్నా నుంచి" },
    { en: "tongue-tied", te: "నోట మాట రాకపోవడం" },
    { en: "embarrassed", te: "సిగ్గుగా, ఇబ్బందిగా" },
    { en: "first step", te: "మొదటి అడుగు" },
  ],
  grammar: ["past-simple", "past-perfect", "can-could"],
  topics: ["people", "feelings", "time"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Your start, and before it", te: "మొదలుపెట్టినప్పుడు, అంతకుముందు" },
      body: {
        en: "Use the past for the time you began: I started, I couldn't. For something even earlier, use had with a done word: I had never spoken English before.",
        te: "మొదలుపెట్టిన రోజులకి past: I started, I couldn't. అంతకంటే ముందు సంగతికి had + done word: I had never spoken English before.",
      },
      bridge: {
        te: ["మొదలుపెట్టినప్పుడు", "నేను", "చెప్పుకోలేకపోయాను", "నా గురించి ఇంగ్లీష్‌లో"],
        en: [
          { text: "When I started,", role: "when" },
          { text: "I", role: "who" },
          { text: "couldn't introduce", role: "action" },
          { text: "myself in English.", role: "what" },
        ],
      },
      examples: [
        { en: "When I started, I couldn't introduce myself in English.", te: "మొదలుపెట్టినప్పుడు ఇంగ్లీష్‌లో నా గురించి నేను చెప్పుకోలేకపోయాను." },
        { en: "I had never spoken English on the phone before.", te: "అంతకుముందు ఎప్పుడూ ఫోన్‌లో ఇంగ్లీష్ మాట్లాడలేదు." },
        { en: "At first, I knew only a few English words.", te: "మొదట్లో నాకు కొన్ని ఇంగ్లీష్ పదాలే వచ్చేవి." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Which past?", te: "ఏ past వాడాలి?" },
      items: [
        {
          form: "I started …",
          useFor: { en: "The time when you began.", te: "మీరు మొదలుపెట్టిన సమయం." },
          example: { en: "I started learning English two years ago.", te: "రెండేళ్ళ క్రితం ఇంగ్లీష్ నేర్చుకోవడం మొదలుపెట్టాను." },
        },
        {
          form: "I couldn't …",
          useFor: { en: "What you were not able to do then.", te: "అప్పట్లో మీరు చేయలేకపోయినవి." },
          example: { en: "When I started, I couldn't introduce myself in English.", te: "మొదలుపెట్టినప్పుడు ఇంగ్లీష్‌లో నా గురించి నేను చెప్పుకోలేకపోయాను." },
        },
        {
          form: "I had never … before",
          useFor: { en: "Something you had not done before your start.", te: "మొదలుపెట్టకముందు ఎప్పుడూ చేయనిది." },
          example: { en: "I had never spoken English on the phone before.", te: "అంతకుముందు ఎప్పుడూ ఫోన్‌లో ఇంగ్లీష్ మాట్లాడలేదు." },
        },
        {
          form: "I was … / I felt …",
          useFor: { en: "How you felt in those days.", te: "ఆ రోజుల్లో మీకు ఎలా అనిపించేదో." },
          example: { en: "I felt tongue-tied when people spoke to me in English.", te: "ఎవరైనా నాతో ఇంగ్లీష్‌లో మాట్లాడితే నోట మాట వచ్చేది కాదు." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "preposition",
      wrong: "I had never spoken English in the phone.",
      right: "I had never spoken English on the phone.",
      why: {
        en: "Telugu says ఫోన్‌లో, but in English you talk on the phone, never in it.",
        te: "తెలుగులో 'ఫోన్‌లో' అంటాం, కానీ ఇంగ్లీష్‌లో on the phone; in the phone అనరు.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      wrong: "I started learning English two years before.",
      right: "I started learning English two years ago.",
      why: {
        en: "Counting back from today takes ago. Before needs another time after it, like before Ugadi.",
        te: "ఈ రోజు నుంచి వెనక్కి లెక్కిస్తే ago. before తర్వాత ఇంకో సమయం కావాలి, before Ugadi లాగా.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "be",
      prompt: {
        en: "A friend asks how you felt in your very first English lesson. Say you were very nervous.",
        te: "మొట్టమొదటి ఇంగ్లీష్ పాఠంలో మీకు ఎలా అనిపించిందని ఒక స్నేహితులు అడిగారు. చాలా కంగారుగా ఉందని చెప్పండి.",
      },
      options: ["I was very nervous in my first lesson.", "I very nervous in my first lesson.", "I have been very nervous in my first lesson."],
      answer: 0,
      why: {
        en: "A feeling in the past needs was, and a finished lesson never takes have been. Telugu needs no word for was.",
        te: "గతంలోని భావనకి was కావాలి; అయిపోయిన పాఠానికి have been రాదు. తెలుగులో was లాంటి పదం అక్కర్లేదు.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "I ___ never spoken English on the phone before I started.",
      te: "మొదలుపెట్టకముందు ఎప్పుడూ ఫోన్‌లో ఇంగ్లీష్ మాట్లాడలేదు.",
      options: ["had", "have", "was"],
      answer: 0,
      why: {
        en: "It happened even before your start, which is already past, so it takes had with spoken.",
        te: "మొదలుపెట్టింది గతం, ఇది దానికంటే ముందు; అందుకే had + spoken.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "article",
      prompt: {
        en: "Your neighbour asks if you knew any English in those days. Say you knew nothing at all then.",
        te: "ఆ రోజుల్లో మీకు ఇంగ్లీష్ ఏమైనా వచ్చా అని పక్కింటివారు అడిగారు. అప్పుడు అసలేమీ రాదని చెప్పండి.",
      },
      options: ["No, I was a complete beginner.", "No, I was complete beginner.", "No, I am a complete beginner."],
      answer: 0,
      why: {
        en: "You were one of many beginners, so it needs a; and those days are past, so was, not am.",
        te: "ఎంతోమంది beginners లో మీరు ఒకరు, అందుకే a కావాలి; ఆ రోజులు గతం, అందుకే am కాదు was.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "plural",
      sentence: "At first, I knew only a few English word.",
      wrongIndex: 8,
      fix: "At first, I knew only a few English words.",
      why: {
        en: "A few means more than one, so the word after it takes s, like Telugu పదాలు.",
        te: "a few అంటే ఒకటి కంటే ఎక్కువ; అందుకే తర్వాత పదానికి s వస్తుంది, తెలుగు 'పదాలు' లాగా.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "preposition",
      situation: {
        en: "A friend asks if you made phone calls in English before you began learning. Say you had never done it.",
        te: "నేర్చుకోవడం మొదలుపెట్టకముందు ఇంగ్లీష్‌లో ఫోన్ చేసేవారా అని ఒక స్నేహితులు అడిగారు. ఎప్పుడూ చేయలేదని చెప్పండి.",
      },
      expected: [
        "No, I had never spoken English on the phone before.",
        "No, I had never used English on the phone.",
        "No, never. I had never spoken English on the phone.",
      ],
      options: [
        "No, I had never spoken English on the phone before.",
        "No, I had never spoken English in the phone before.",
        "No, I have never spoken English on the phone before.",
      ],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "state-ing",
      situation: {
        en: "Someone at the library asks how much English you knew two years ago. Say only a few words.",
        te: "రెండేళ్ళ క్రితం మీకు ఎంత ఇంగ్లీష్ వచ్చని లైబ్రరీలో ఒకరు అడిగారు. కొన్ని పదాలే వచ్చని చెప్పండి.",
      },
      expected: ["I knew only a few words.", "Only a few words.", "At first, I knew only a few English words."],
      options: ["I knew only a few words.", "I was knowing only a few words.", "I knew only a little words."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "How it all began", te: "అంతా ఎలా మొదలైంది" },
    scene: {
      en: "Your old friend Imran visits you after a long time. He hears you speak English and is surprised.",
      te: "చాలా కాలం తర్వాత మీ పాత స్నేహితుడు ఇమ్రాన్ గారు మిమ్మల్ని చూడటానికి వచ్చారు. మీరు ఇంగ్లీష్ మాట్లాడటం విని ఆశ్చర్యపోయారు.",
    },
    partner: { en: "Imran (an old friend)", te: "ఇమ్రాన్ (పాత స్నేహితుడు)" },
    voice: "b",
    skills: [
      { id: "past", label: { en: "Talking about the past", te: "గతం గురించి చెప్పడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Your English is so good now! When did you start learning?",
        te: "మీ ఇంగ్లీష్ ఇప్పుడు చాలా బాగుంది! ఎప్పుడు నేర్చుకోవడం మొదలుపెట్టారు?",
        hint: { en: "Thank him, and say when you began.", te: "థాంక్స్ చెప్పి, ఎప్పుడు మొదలుపెట్టారో చెప్పండి." },
        replies: [
          { say: "Thank you! I started about two years ago.", good: true, skill: "past" },
          { say: "Thank you! I started about two years before.", good: false, skill: "past" },
        ],
      },
      {
        partner: "Only two years? Did you know any English then?",
        te: "రెండేళ్ళేనా? అప్పుడు మీకు ఇంగ్లీష్ ఏమైనా వచ్చా?",
        hint: { en: "Say how much English you knew at first. Use your own story.", te: "మొదట్లో మీకు ఎంత ఇంగ్లీష్ వచ్చో చెప్పండి. మీ సొంత అనుభవం చెప్పండి." },
        replies: [
          { say: "Very little. I couldn't even introduce myself.", good: true, skill: "past" },
          { say: "Only a few words. I was a complete beginner.", good: true, skill: "past" },
          { say: "Very little. I can't even introduce myself.", good: false, skill: "past" },
        ],
      },
      {
        partner: "Weren't you embarrassed when you made mistakes?",
        te: "తప్పులు చేసినప్పుడు మీకు సిగ్గుగా అనిపించలేదా?",
        hint: { en: "Say that you were, at first, and say how you felt on the phone.", te: "మొదట్లో అనిపించిందని చెప్పి, ఫోన్‌లో మీకు ఎలా ఉండేదో చెప్పండి." },
        replies: [
          { say: "Yes, I was, at first. I was tongue-tied on the phone.", good: true, skill: "past" },
          { say: "No, I was, at first. I was tongue-tied on the phone.", good: false, skill: "past", fixIt: "negative-answer" },
        ],
      },
      {
        partner: "Well, look at you now! I'm really proud of you.",
        te: "సరే, ఇప్పుడు మిమ్మల్ని చూడండి! మీ గురించి నాకు నిజంగా గర్వంగా ఉంది.",
        hint: { en: "Thank him warmly, and say you are happy you began.", te: "ఆప్యాయంగా థాంక్స్ చెప్పి, మొదలుపెట్టినందుకు సంతోషంగా ఉందని చెప్పండి." },
        replies: [
          { say: "Thank you, Imran. I'm so glad I took the first step.", good: true, skill: "polite" },
          {
            say: "Of course. Not everyone can learn like me.",
            good: false,
            skill: "polite",
            react: { en: "Oh! Don't get too proud now!", te: "ఓహో! మరీ అంత గర్వపడకండి!" },
          },
        ],
      },
    ],
  },
};
