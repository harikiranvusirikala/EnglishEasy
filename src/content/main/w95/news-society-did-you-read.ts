import type { Lesson } from "../../types";

/** Week 95, Day 1 (CURRICULUM §6): starting a news chat — Did you read about the new flyover in Kurnool? According to the news, vegetable prices will fall next month. */
export const day: Lesson = {
  id: "news-society-did-you-read",
  kind: "lesson",
  title: { en: "Did You Read About …?", te: "… గురించి చదివారా?" },
  subtitle: "Did you read about …? According to …",
  summary: {
    en: "Start a friendly chat about the news: Did you read about the new flyover in Kurnool? According to the news, vegetable prices will fall next month.",
    te: "వార్తల గురించి స్నేహంగా మాటలు మొదలుపెడదాం: Did you read about the new flyover in Kurnool? According to the news, vegetable prices will fall next month.",
  },
  seo: {
    title: "Talking About the News in English for Telugu Speakers",
    description:
      "Say Did you read about …? and According to the paper … to start a news chat. Simple spoken English lessons for Telugu speakers.",
  },
  pattern: [
    { text: "Did you", role: "who" },
    { text: "read about", role: "action" },
    { text: "the new flyover in Kurnool?", role: "what" },
  ],
  core: [
    { en: "Did you read about the new flyover in Kurnool?", te: "కర్నూలులో కొత్త flyover గురించి చదివారా?", extra: ["Do"] },
    { en: "According to the news, vegetable prices will fall next month.", te: "వార్తల ప్రకారం, వచ్చే నెల కూరగాయల ధరలు తగ్గుతాయి.", extra: ["falls"] },
    { en: "It was on the front page today.", te: "ఈ రోజు అది మొదటి పేజీలోనే వచ్చింది.", extra: ["in"] },
    { en: "What did the paper say about it?", te: "దాని గురించి పేపర్‌లో ఏం రాశారు?", extra: ["says"] },
    { en: "The paper said the work would finish by March.", te: "పని మార్చ్ కల్లా పూర్తవుతుందని పేపర్‌లో రాశారు.", extra: ["will"] },
    { en: "I saw it on the TV news last night.", te: "నిన్న రాత్రి టీవీ వార్తల్లో అది చూశాను.", extra: ["in"] },
    { en: "There was a small news item about our colony.", te: "మన కాలనీ గురించి ఒక చిన్న వార్త వచ్చింది.", extra: ["is"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Ask a neighbour or a friend about one news item today. Start with Did you read about …?",
    te: "ఈ రోజు పక్కింటివారిని గానీ, స్నేహితులని గానీ ఒక వార్త గురించి అడగండి. Did you read about …? తో మొదలుపెట్టండి.",
  },
  words: [
    { en: "read about", te: "… గురించి చదవడం" },
    { en: "news item", te: "ఒక వార్త (పేపర్‌లో, టీవీలో)" },
    { en: "reporter", te: "విలేఖరి, రిపోర్టర్" },
    { en: "breaking news", te: "అప్పుడే వచ్చిన ముఖ్యమైన వార్త" },
    { en: "edition", te: "పేపర్ సంచిక (ఉదా: ఆదివారం పేపర్)" },
  ],
  grammar: ["past-simple", "reported-speech", "will"],
  topics: ["people", "neighbours", "technology"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Starting a news chat", te: "వార్తల కబుర్లు ఎలా మొదలుపెట్టాలి" },
      body: {
        en: "Start with a question: Did you read about …? Then say where the news came from: According to the paper, … or The paper said …",
        te: "ముందు ఒక ప్రశ్నతో మొదలుపెట్టండి: Did you read about …? తర్వాత వార్త ఎక్కడి నుంచి వచ్చిందో చెప్పండి: According to the paper, … లేదా The paper said …",
      },
      bridge: {
        te: ["కర్నూలులో కొత్త flyover", "గురించి", "చదివారా?"],
        en: [
          { text: "Did you", role: "who" },
          { text: "read about", role: "action" },
          { text: "the new flyover in Kurnool?", role: "what" },
        ],
      },
      examples: [
        { en: "Did you read about the new flyover in Kurnool?", te: "కర్నూలులో కొత్త flyover గురించి చదివారా?" },
        { en: "According to the news, vegetable prices will fall next month.", te: "వార్తల ప్రకారం, వచ్చే నెల కూరగాయల ధరలు తగ్గుతాయి." },
        { en: "I saw it on the TV news last night.", te: "నిన్న రాత్రి టీవీ వార్తల్లో అది చూశాను." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Where did the news come from?", te: "వార్త ఎక్కడి నుంచి వచ్చింది?" },
      items: [
        {
          form: "Did you read about …?",
          useFor: { en: "For something in the paper.", te: "పేపర్‌లో వచ్చినదాని గురించి." },
          example: { en: "Did you read about the new flyover in Kurnool?", te: "కర్నూలులో కొత్త flyover గురించి చదివారా?" },
        },
        {
          form: "Did you see …?",
          useFor: { en: "For something on TV or on your phone.", te: "టీవీలో, ఫోన్‌లో చూసినదాని గురించి." },
          example: { en: "Did you see the breaking news about the rain in Nellore?", te: "నెల్లూరు వర్షం గురించి ఇప్పుడే వచ్చిన వార్త చూశారా?" },
        },
        {
          form: "According to …,",
          useFor: { en: "To say who gave the news.", te: "వార్త ఎవరు చెప్పారో చెప్పడానికి." },
          example: { en: "According to the news, vegetable prices will fall next month.", te: "వార్తల ప్రకారం, వచ్చే నెల కూరగాయల ధరలు తగ్గుతాయి." },
        },
        {
          form: "The paper said …",
          useFor: { en: "To pass on what it said; will becomes would.", te: "పేపర్‌లో ఏముందో చెప్పడానికి; will బదులు would వస్తుంది." },
          example: { en: "The paper said the work would finish by March.", te: "పని మార్చ్ కల్లా పూర్తవుతుందని పేపర్‌లో రాశారు." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "preposition",
      wrong: "Let's discuss about the news.",
      right: "Let's discuss the news.",
      why: {
        en: "Discuss already means talk about, so it takes no about; Telugu గురించి makes us add it.",
        te: "discuss అంటేనే 'గురించి మాట్లాడటం', అందుకే about రాదు; తెలుగు 'గురించి' వల్ల about చేర్చేస్తాం.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "article",
      wrong: "It was on front page today.",
      right: "It was on the front page today.",
      why: {
        en: "A paper has only one front page, so English puts the before it; Telugu has no word for the.",
        te: "పేపర్‌కి మొదటి పేజీ ఒక్కటే, అందుకే ముందు the కావాలి; తెలుగులో the లాంటి పదం లేదు.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "article",
      prompt: {
        en: "You want to know if your neighbour read about the new flyover. Ask him.",
        te: "కొత్త flyover గురించి పక్కింటాయన చదివారో లేదో తెలుసుకోవాలి. ఆయన్ని అడగండి.",
      },
      options: ["Did you read about the new flyover?", "Did you read about new flyover?", "Did you read about the new flyover, no?"],
      answer: 0,
      why: {
        en: "Ask with Did you, put the before a thing you both know, and don't add no at the end like Telugu కదా.",
        te: "Did you తో అడగండి; ఇద్దరికీ తెలిసిన దాని ముందు the పెట్టాలి; తెలుగు 'కదా' లాగా చివర no చేర్చకండి.",
      },
    },
    {
      id: "p2",
      type: "readIt",
      kind: "label",
      heading: "Water supply to be stopped for two days in Ward 12",
      lines: [
        "Vijayawada: There will be no water supply in Ward 12 on Tuesday and Wednesday.",
        "The Municipal Corporation is repairing the main pipeline near the bus stand.",
        "Residents are requested to store enough water on Monday.",
        "Supply will resume on Thursday morning.",
      ],
      prompt: {
        en: "You read this item in the paper. When should people in Ward 12 store water?",
        te: "పేపర్‌లో ఈ వార్త చదివారు. వార్డ్ 12 లో ఉండేవాళ్ళు నీళ్ళు ఎప్పుడు పట్టి ఉంచుకోవాలి?",
      },
      options: ["On Monday", "On Tuesday", "On Thursday"],
      answer: 0,
      why: {
        en: "The third line asks residents to store water the day before the supply stops.",
        te: "మూడో లైన్ ప్రకారం సరఫరా ఆగే ముందు రోజే నీళ్ళు పట్టి ఉంచుకోవాలి.",
      },
      say: "Residents are requested to store enough water on Monday.",
    },
    {
      id: "p3",
      type: "fillBlank",
      fixIt: "question",
      sentence: "What ___ the paper say about the flyover?",
      te: "flyover గురించి పేపర్‌లో ఏం రాశారు?",
      options: ["did", "was", "is"],
      answer: 0,
      why: {
        en: "Say is an action word, so a past question with it uses did, not was or is.",
        te: "say ఒక action, అందుకే గతం ప్రశ్నలో did వాడాలి; was, is కాదు.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "he-she-s",
      sentence: "The reporter say the work is almost finished.",
      wrongIndex: 2,
      fix: "The reporter says the work is almost finished.",
      why: {
        en: "One reporter, like he or she, takes says with s; Telugu verbs do not change this way.",
        te: "ఒక్క రిపోర్టర్ (he, she లాగా), అందుకే says, s తో; తెలుగు verb ఇలా మారదు.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "be",
      situation: {
        en: "The paper says the new flyover is nearly finished. Tell your neighbour, starting with According to.",
        te: "కొత్త flyover దాదాపు పూర్తయిందని పేపర్‌లో ఉంది. According to తో మొదలుపెట్టి పక్కింటివారికి చెప్పండి.",
      },
      expected: [
        "According to the paper, the new flyover is almost ready.",
        "According to the paper, the flyover is almost ready.",
        "According to the paper, the new flyover is nearly finished.",
      ],
      options: [
        "According to the paper, the new flyover is almost ready.",
        "According to the paper, the new flyover almost ready.",
        "According to the paper, new flyover is almost ready.",
      ],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "question",
      situation: {
        en: "Last night you saw news about a free eye camp on TV. Ask your friend if she saw it too.",
        te: "నిన్న రాత్రి టీవీలో ఉచిత eye camp గురించి వార్త చూశారు. మీ స్నేహితురాలు కూడా చూశారా అని అడగండి.",
      },
      expected: [
        "Did you see the news about the eye camp?",
        "Did you see the news about the free eye camp?",
        "Did you see the eye camp news last night?",
      ],
      options: ["Did you see the news about the eye camp?", "Did you saw the news about the eye camp?", "Are you seeing the news about the eye camp?"],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "The Sunday paper", te: "ఆదివారం పేపర్" },
    scene: {
      en: "It is Sunday morning. Your neighbour Imran is reading the paper at his gate. He waves to you.",
      te: "ఆదివారం పొద్దున. పక్కింటి ఇమ్రాన్ గారు గేట్ దగ్గర పేపర్ చదువుతున్నారు. మిమ్మల్ని చూసి చేయి ఊపారు.",
    },
    partner: { en: "Imran (a neighbour)", te: "ఇమ్రాన్ (పక్కింటివారు)" },
    voice: "b",
    skills: [
      { id: "news", label: { en: "Talking about the news", te: "వార్తల గురించి మాట్లాడటం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Good morning! Have you seen the Sunday edition yet?",
        te: "గుడ్ మార్నింగ్! ఆదివారం పేపర్ చూశారా?",
        hint: { en: "Say not yet, and ask what is in it today.", te: "ఇంకా లేదని చెప్పి, ఈ రోజు అందులో ఏముందో అడగండి." },
        replies: [
          { say: "Not yet. What's in the paper today?", good: true, skill: "news" },
          { say: "Not yet. What is there in paper today?", good: false, skill: "news", fixIt: "article" },
        ],
      },
      {
        partner: "There's a news item about the new flyover in Kurnool.",
        te: "కర్నూలులో కొత్త flyover గురించి ఒక వార్త ఉంది.",
        hint: { en: "Show interest, and ask what the paper says about it.", te: "ఆసక్తి చూపించి, దాని గురించి పేపర్‌లో ఏం రాశారో అడగండి." },
        replies: [
          { say: "Oh, really? What does it say about the flyover?", good: true, skill: "news" },
          { say: "Oh, really? What it says about the flyover?", good: false, skill: "news", fixIt: "question" },
          {
            say: "Flyovers again! Who cares about all that?",
            good: false,
            skill: "polite",
            react: { en: "Well, I care! I take that road every week.", te: "అదేంటండీ, నాకు ముఖ్యమే! ప్రతి వారం ఆ దారిలోనే వెళ్తాను." },
          },
        ],
      },
      {
        partner: "According to the paper, it will open in March.",
        te: "పేపర్ ప్రకారం, మార్చ్‌లో తెరుస్తారు.",
        hint: { en: "Say that's good, and share what the TV news said about vegetable prices.", te: "బాగుందని చెప్పి, కూరగాయల ధరల గురించి టీవీ వార్తల్లో ఏం చెప్పారో చెప్పండి." },
        replies: [
          { say: "That's good news. According to the TV news, vegetable prices will fall.", good: true, skill: "news" },
          { say: "That's a good news. According to the TV news, prices will fall.", good: false, skill: "news", fixIt: "article" },
        ],
      },
      {
        partner: "Really? Then I'll go to the market next week! Here, take the paper after me.",
        te: "నిజమా? అయితే వచ్చే వారం మార్కెట్‌కి వెళ్తాను! ఇదిగోండి, నా తర్వాత మీరు పేపర్ తీసుకోండి.",
        hint: { en: "Thank him, and say when you will give it back.", te: "థాంక్స్ చెప్పి, ఎప్పుడు తిరిగి ఇస్తారో చెప్పండి." },
        replies: [
          { say: "Thank you, Imran. I'll return it in the evening.", good: true, skill: "polite" },
          { say: "Thank you, Imran. I'll return back it in the evening.", good: false, skill: "polite", fixIt: "preposition" },
        ],
      },
    ],
  },
};
