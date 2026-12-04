import type { Lesson } from "../../types";

/** Week 110, Day 3 (CURRICULUM §6): wish + a noun for blessings — Wishing you all the best in your new job. Best wishes for a happy married life. */
export const day: Lesson = {
  id: "hope-wish-all-the-best",
  kind: "lesson",
  title: { en: "Wishing You All the Best", te: "అంతా మంచి జరగాలి" },
  subtitle: "Wishing you … · Best wishes for …",
  summary: {
    en: "Learn to bless people on good days: Wishing you all the best in your new job. Best wishes for a happy married life.",
    te: "మంచి రోజుల్లో ఆశీర్వదించడం నేర్చుకుందాం: Wishing you all the best in your new job. Best wishes for a happy married life.",
  },
  seo: {
    title: "Wishing You All the Best in English for Telugu Speakers",
    description:
      "Say Wishing you all the best in your new job and Best wishes for a happy married life. Simple lessons for Telugu speakers on blessings.",
  },
  pattern: [
    { text: "Wishing", role: "action" },
    { text: "you", role: "who" },
    { text: "all the best", role: "what" },
    { text: "in your new job", role: "what" },
  ],
  core: [
    { en: "Wishing you all the best in your new job.", te: "మీ కొత్త ఉద్యోగంలో అంతా మంచి జరగాలి.", extra: ["to"] },
    { en: "Best wishes for a happy married life.", te: "మీ వైవాహిక జీవితం సంతోషంగా ఉండాలి, శుభాకాంక్షలు.", extra: ["on"] },
    { en: "I wish you a bright future.", te: "మీ భవిష్యత్తు బాగుండాలని కోరుకుంటున్నాను.", extra: ["will"] },
    { en: "Wishing you success in everything you do.", te: "మీరు చేసే ప్రతి పనిలో విజయం కలగాలి.", extra: ["successful"] },
    { en: "We all wish you good luck in Pune.", te: "పూణేలో మీకు అంతా మంచే జరగాలని మేమంతా కోరుకుంటున్నాం.", extra: ["at"] },
    { en: "Best wishes as you start this new chapter.", te: "ఈ కొత్త అధ్యాయం మొదలుపెడుతున్న మీకు శుభాకాంక్షలు.", extra: ["starts"] },
    { en: "Wishing you a very happy Ugadi and a sweet new year.", te: "మీకు ఉగాది శుభాకాంక్షలు, కొత్త సంవత్సరం తియ్యగా ఉండాలి.", extra: ["an"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Write one blessing on a card or in a message for someone with good news: Wishing you all the best in …",
    te: "శుభవార్త చెప్పిన ఎవరికైనా కార్డ్‌లో గానీ message లో గానీ ఒక ఆశీర్వాదం రాయండి: Wishing you all the best in …",
  },
  words: [
    { en: "all the best", te: "అంతా మంచి జరగాలి" },
    { en: "wishing you", te: "మీకు … కలగాలి" },
    { en: "bright future", te: "మంచి భవిష్యత్తు" },
    { en: "success", te: "విజయం" },
    { en: "new chapter", te: "జీవితంలో కొత్త అధ్యాయం" },
  ],
  grammar: ["wish-hope-regret", "articles", "prepositions"],
  topics: ["neighbours", "people", "festivals"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Wish + you + a good thing", te: "wish + you + మంచి విషయం" },
      body: {
        en: "To bless someone, use wish + you + a good thing: I wish you a bright future. Cards often start with Wishing you.",
        te: "ఎవరినైనా ఆశీర్వదించడానికి wish + you + మంచి విషయం: I wish you a bright future. కార్డుల్లో ఎక్కువగా Wishing you తో మొదలుపెడతారు.",
      },
      bridge: {
        te: ["మీ కొత్త ఉద్యోగంలో", "మీకు", "అంతా మంచి", "జరగాలి"],
        en: [
          { text: "Wishing", role: "action" },
          { text: "you", role: "who" },
          { text: "all the best", role: "what" },
          { text: "in your new job", role: "what" },
        ],
      },
      examples: [
        { en: "Wishing you all the best in your new job.", te: "మీ కొత్త ఉద్యోగంలో అంతా మంచి జరగాలి." },
        { en: "Best wishes as you start this new chapter.", te: "ఈ కొత్త అధ్యాయం మొదలుపెడుతున్న మీకు శుభాకాంక్షలు." },
        { en: "Wishing you a very happy Ugadi and a sweet new year.", te: "మీకు ఉగాది శుభాకాంక్షలు, కొత్త సంవత్సరం తియ్యగా ఉండాలి." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Four ways to bless", te: "ఆశీర్వదించే నాలుగు మాటలు" },
      items: [
        {
          form: "Wishing you + a good thing",
          useFor: { en: "Cards and messages; warm and a little formal.", te: "కార్డులు, message లు; ఆప్యాయంగా, కొంచెం ఫార్మల్‌గా." },
          example: { en: "Wishing you success in everything you do.", te: "మీరు చేసే ప్రతి పనిలో విజయం కలగాలి." },
        },
        {
          form: "Best wishes for + an event",
          useFor: { en: "For a wedding, a new job or an exam.", te: "పెళ్ళి, కొత్త ఉద్యోగం, పరీక్ష లాంటి వాటికి." },
          example: { en: "Best wishes for a happy married life.", te: "మీ వైవాహిక జీవితం సంతోషంగా ఉండాలి, శుభాకాంక్షలు." },
        },
        {
          form: "I wish you + a good thing",
          useFor: { en: "When you say it face to face.", te: "ఎదురుగా ఉండి చెప్పేటప్పుడు." },
          example: { en: "I wish you a bright future.", te: "మీ భవిష్యత్తు బాగుండాలని కోరుకుంటున్నాను." },
        },
        {
          form: "All the best!",
          useFor: { en: "Short and friendly, before an exam, a journey or a new start.", te: "చిన్నగా, స్నేహంగా: పరీక్ష, ప్రయాణం, కొత్త మొదలు ముందు." },
          example: { en: "Your interview is tomorrow? All the best!", te: "రేపే మీ interview ఆ? అంతా మంచి జరగాలి!" },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "article",
      wrong: "Wishing you happy married life.",
      right: "Wishing you a happy married life.",
      why: {
        en: "A happy married life is one thing, so it needs a; Telugu has no word like a.",
        te: "happy married life ఒక్కటి కాబట్టి ముందు a కావాలి; తెలుగులో a లాంటి పదం లేదు.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "preposition",
      wrong: "Congratulations for your new job!",
      right: "Congratulations on your new job!",
      why: {
        en: "Congratulations always takes on before the good news, never for.",
        te: "Congratulations తర్వాత శుభవార్త ముందు ఎప్పుడూ on వస్తుంది, for కాదు.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "readIt",
      kind: "message",
      heading: "Greeting card",
      lines: [
        "Dear Kumar,",
        "Congratulations on your new job in Pune!",
        "We are all so proud of you.",
        "Wishing you success and a bright future.",
        "Eat well, and call us on Sundays.",
        "With love and blessings, Padma and Ramesh",
      ],
      prompt: {
        en: "Kumar got this card from his neighbours. What do they ask him to do?",
        te: "కుమార్‌కి పొరుగువాళ్ళు ఈ కార్డ్ ఇచ్చారు. ఇందులో ఆయన్ని ఏం చేయమన్నారు?",
      },
      options: ["Call them on Sundays", "Visit them in Pune", "Send them a card"],
      answer: 0,
      why: {
        en: "The fifth line asks him to phone them once a week.",
        te: "ఐదో లైన్‌లో వారానికి ఒకసారి ఫోన్ చేయమని ఉంది.",
      },
      say: "Eat well, and call us on Sundays.",
    },
    {
      id: "p2",
      type: "fillBlank",
      fixIt: "preposition",
      sentence: "Wishing ___ all the best for your interview.",
      te: "మీ interview లో అంతా మంచి జరగాలి.",
      options: ["you", "to you", "for you"],
      answer: 0,
      why: {
        en: "Wish takes the person straight after it, with no to; Telugu మీకు makes people add one.",
        te: "wish తర్వాత నేరుగా వ్యక్తి వస్తారు, to అక్కర్లేదు; తెలుగులో 'మీకు' అనడం వల్ల to పెట్టేస్తాం.",
      },
    },
    {
      id: "p3",
      type: "choose",
      prompt: {
        en: "A young neighbour tells you he got into an engineering college. What do you say?",
        te: "పక్కింటి కుర్రాడు తనకి engineering college లో సీటు వచ్చిందని చెప్పారు. మీరు ఏమంటారు?",
      },
      options: [
        "Congratulations! I wish you a bright future.",
        "Congratulations! I wish you will have a bright future.",
        "Congratulations! But engineering is very hard, you know.",
      ],
      answer: 0,
      why: {
        en: "I wish you takes the good thing straight after it, never will; a warning spoils his joy.",
        te: "I wish you తర్వాత నేరుగా మంచి విషయం వస్తుంది, will రాదు; భయపెట్టే మాట ఆయన సంతోషాన్ని పాడుచేస్తుంది.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "plural",
      sentence: "Wishing you both many happy year together.",
      wrongIndex: 5,
      fix: "Wishing you both many happy years together.",
      why: {
        en: "After many, the noun needs s, just as Telugu says ఏళ్ళు for more than one.",
        te: "many తర్వాత noun కి s కావాలి; తెలుగులో కూడా ఒకటి కంటే ఎక్కువైతే 'ఏళ్ళు' అంటాం కదా.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      situation: {
        en: "Your friend Jyothi starts a new job at a bank on Monday. Wish her well.",
        te: "మీ స్నేహితురాలు జ్యోతి గారు సోమవారం బ్యాంక్‌లో కొత్త ఉద్యోగంలో చేరుతున్నారు. ఆవిడకి మంచి జరగాలని చెప్పండి.",
      },
      expected: ["All the best for your new job!", "Wishing you all the best in your new job.", "Best wishes for Monday!"],
      options: ["All the best for your new job!", "All the best to your new job!", "I wish you will do well in your new job!"],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "article",
      situation: {
        en: "It is Ugadi. Your neighbour Krishna is standing at his gate. Greet him.",
        te: "ఈ రోజు ఉగాది. మీ పొరుగాయన కృష్ణ గారు గేట్ దగ్గర నిలబడి ఉన్నారు. ఆయనకి శుభాకాంక్షలు చెప్పండి.",
      },
      expected: ["Wishing you a very happy Ugadi!", "Happy Ugadi! Wishing you a sweet new year.", "Happy Ugadi to you!"],
      options: ["Wishing you a very happy Ugadi!", "Wishing you very happy Ugadi!", "Advance happy Ugadi!"],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Good news from Kumar", te: "కుమార్ శుభవార్త" },
    scene: {
      en: "Kumar, a young man from next door, comes to your house with a box of sweets.",
      te: "పక్కింటి కుర్రాడు కుమార్ స్వీట్ల డబ్బాతో మీ ఇంటికి వచ్చారు.",
    },
    partner: { en: "Kumar (a young neighbour)", te: "కుమార్ (పక్కింటి కుర్రాడు)" },
    voice: "b",
    skills: [
      { id: "bless", label: { en: "Blessing someone", te: "ఆశీర్వదించడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Namaste! I came to tell you some good news.",
        te: "నమస్తే అండీ! మీకు ఒక శుభవార్త చెప్దామని వచ్చాను.",
        hint: { en: "Welcome him in, and ask what the news is.", te: "లోపలికి రమ్మని, వార్త ఏంటని అడగండి." },
        replies: [
          { say: "Namaste, Kumar! Come in. What's the good news?", good: true, skill: "polite" },
          { say: "Namaste, Kumar! Come in. What the good news is?", good: false, skill: "polite", fixIt: "question" },
        ],
      },
      {
        partner: "I got a job at a software company in Pune!",
        te: "నాకు పూణేలో ఒక software company లో ఉద్యోగం వచ్చింది!",
        hint: { en: "Congratulate him, and bless him for the new job.", te: "అభినందించి, కొత్త ఉద్యోగానికి ఆశీర్వదించండి." },
        replies: [
          { say: "Congratulations! Wishing you all the best in your new job.", good: true, skill: "bless" },
          { say: "Congratulations! Wishing to you all the best in your new job.", good: false, skill: "bless", fixIt: "preposition" },
        ],
      },
      {
        partner: "Thank you! But I'm a little nervous. I've never lived alone.",
        te: "థాంక్స్ అండీ! కానీ కొంచెం భయంగా ఉంది. ఎప్పుడూ ఒంటరిగా ఉండలేదు.",
        hint: { en: "Encourage him, and say a hope about making friends there.", te: "ధైర్యం చెప్పి, అక్కడ స్నేహితులు దొరకాలని ఒక మాట అనండి." },
        replies: [
          { say: "Don't worry. I hope you make good friends there soon.", good: true, skill: "bless" },
          {
            say: "Pune is very costly. You won't save any money.",
            good: false,
            skill: "polite",
            react: { en: "Please don't scare me! I'm so excited about it.", te: "భయపెట్టకండి! నాకు చాలా ఉత్సాహంగా ఉంది." },
          },
        ],
      },
      {
        partner: "Thank you so much. I leave on Sunday.",
        te: "చాలా థాంక్స్ అండీ. ఆదివారం బయలుదేరుతున్నాను.",
        hint: { en: "Wish him a safe journey, and ask him to call you sometimes.", te: "ప్రయాణం బాగా జరగాలని చెప్పి, అప్పుడప్పుడు ఫోన్ చేయమని అడగండి." },
        replies: [
          { say: "Have a safe journey. Will you call me sometimes?", good: true, skill: "polite" },
          { say: "Have a safe journey. You will call me sometimes?", good: false, skill: "polite", fixIt: "question" },
        ],
      },
    ],
  },
};
