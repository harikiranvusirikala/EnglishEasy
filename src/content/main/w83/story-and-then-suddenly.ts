import type { Lesson } from "../../types";

/** Week 83, Day 2 (CURRICULUM §6): moving a story on with just then, all of a sudden, a moment later and in the end — Just then, a cow walked into the shop. */
export const day: Lesson = {
  id: "story-and-then-suddenly",
  kind: "lesson",
  title: { en: "And Then, Suddenly", te: "అంతలో, ఉన్నట్టుండి" },
  subtitle: "just then, a moment later, in the end",
  summary: {
    en: "Move a story on with just then, all of a sudden, a moment later and in the end: Just then, a cow walked into the shop.",
    te: "just then, all of a sudden, a moment later, in the end తో కథని ముందుకు నడిపిద్దాం: Just then, a cow walked into the shop.",
  },
  seo: {
    title: "Moving a Story On in English for Telugu Speakers",
    description:
      "Say Just then, a cow walked into the shop. A moment later, everyone was laughing. Simple lessons for Telugu speakers on story words.",
  },
  pattern: [
    { text: "Just then,", role: "when" },
    { text: "a cow", role: "who" },
    { text: "walked", role: "action" },
    { text: "into the shop", role: "what" },
  ],
  core: [
    { en: "Just then, a cow walked into the shop.", te: "అంతలో ఒక ఆవు షాపులోకి వచ్చేసింది.", extra: ["in"] },
    { en: "A moment later, everyone was laughing.", te: "మరుక్షణం అందరూ నవ్వుతున్నారు.", extra: ["were"] },
    { en: "All of a sudden, it started to rain.", te: "ఉన్నట్టుండి వర్షం మొదలైంది.", extra: ["was"] },
    { en: "In the end, the shopkeeper gave the cow a banana.", te: "చివరికి షాపు ఆయన ఆ ఆవుకి ఒక అరటిపండు ఇచ్చారు.", extra: ["an"] },
    { en: "The vegetable seller chased the cow out of the market.", te: "కూరగాయలు అమ్మే ఆవిడ ఆవుని మార్కెట్ నుంచి బయటికి తరిమేశారు.", extra: ["chase"] },
    { en: "We were buying tomatoes when the cow came in.", te: "మేము టమాటాలు కొంటుంటే ఆ ఆవు లోపలికి వచ్చింది.", extra: ["was"] },
    { en: "Everybody burst out laughing, and the cow just stood there.", te: "అందరూ ఒక్కసారిగా పగలబడి నవ్వారు, ఆవు మాత్రం అలాగే నిలబడి ఉంది.", extra: ["laughed"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Tell someone about a small surprise from your week. Use just then and a moment later.",
    te: "ఈ వారం జరిగిన ఒక చిన్న ఆశ్చర్యం గురించి ఎవరికైనా చెప్పండి. just then, a moment later వాడండి.",
  },
  words: [
    { en: "just then", te: "అంతలో, సరిగ్గా అప్పుడే" },
    { en: "a moment later", te: "మరుక్షణం, కాసేపటికే" },
    { en: "all of a sudden", te: "ఉన్నట్టుండి, హఠాత్తుగా" },
    { en: "burst out laughing", te: "పగలబడి నవ్వడం" },
    { en: "chase", te: "తరమడం, వెంటపడటం" },
  ],
  grammar: ["connectors", "past-simple", "past-continuous"],
  topics: ["market", "people", "time"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Words that move the story on", te: "కథని ముందుకు నడిపే పదాలు" },
      body: {
        en: "Put just then, all of a sudden or a moment later at the start. Add a comma, then say what happened in the past.",
        te: "just then, all of a sudden, a moment later లాంటి పదాలు ముందు పెట్టండి. comma తర్వాత జరిగింది past లో చెప్పండి.",
      },
      bridge: {
        te: ["అంతలో", "ఒక ఆవు", "షాపులోకి", "వచ్చేసింది"],
        en: [
          { text: "Just then,", role: "when" },
          { text: "a cow", role: "who" },
          { text: "walked", role: "action" },
          { text: "into the shop", role: "what" },
        ],
      },
      examples: [
        { en: "Just then, a cow walked into the shop.", te: "అంతలో ఒక ఆవు షాపులోకి వచ్చేసింది." },
        { en: "A moment later, everyone was laughing.", te: "మరుక్షణం అందరూ నవ్వుతున్నారు." },
        { en: "All of a sudden, it started to rain.", te: "ఉన్నట్టుండి వర్షం మొదలైంది." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Which story word?", te: "ఏ కథ పదం?" },
      items: [
        {
          form: "Just then,",
          useFor: { en: "Something happened at that exact moment.", te: "సరిగ్గా అదే క్షణంలో ఏదో జరిగింది." },
          example: { en: "Just then, a cow walked into the shop.", te: "అంతలో ఒక ఆవు షాపులోకి వచ్చేసింది." },
        },
        {
          form: "All of a sudden,",
          useFor: { en: "Something happened with no warning, like suddenly.", te: "ఏ సూచనా లేకుండా జరిగింది; suddenly లాగానే." },
          example: { en: "All of a sudden, it started to rain.", te: "ఉన్నట్టుండి వర్షం మొదలైంది." },
        },
        {
          form: "A moment later,",
          useFor: { en: "The next thing, very soon after.", te: "కొద్ది క్షణాల్లోనే జరిగిన తర్వాతి విషయం." },
          example: { en: "A moment later, everyone was laughing.", te: "మరుక్షణం అందరూ నవ్వుతున్నారు." },
        },
        {
          form: "In the end,",
          useFor: { en: "How the story finished.", te: "కథ ఎలా ముగిసిందో." },
          example: { en: "In the end, the shopkeeper gave the cow a banana.", te: "చివరికి షాపు ఆయన ఆ ఆవుకి ఒక అరటిపండు ఇచ్చారు." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "plural",
      wrong: "A few minute later, the cow left.",
      right: "A few minutes later, the cow left.",
      why: {
        en: "After a few, two or ten, the word takes s, just as Telugu says నిమిషాలు, not నిమిషం.",
        te: "a few, two, ten తర్వాత పదానికి s కావాలి; తెలుగులో కూడా నిమిషం కాదు, నిమిషాలు అంటాం.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "article",
      wrong: "Just then, cow walked into the shop.",
      right: "Just then, a cow walked into the shop.",
      why: {
        en: "The first time you bring an animal or a thing into a story, put a before it. Telugu has no such word.",
        te: "కథలో ఒక జంతువుని గానీ వస్తువుని గానీ మొదటిసారి చెప్పేటప్పుడు ముందు a పెట్టాలి. తెలుగులో ఇలాంటి పదం లేదు.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "A cow walked into the shop. Say what everyone did next, with a moment later.",
        te: "ఒక ఆవు షాపులోకి వచ్చింది. తర్వాత అందరూ ఏం చేశారో a moment later తో చెప్పండి.",
      },
      options: ["A moment later, everyone was laughing.", "A moment later, everyone were laughing.", "A moment later, everyone is laughing."],
      answer: 0,
      why: {
        en: "Everyone means each person, so it takes was, like one person, and the story stays in the past.",
        te: "everyone అంటే ప్రతి ఒక్కరూ; ఒక్కరి లాగే was వస్తుంది, కథ కూడా గతంలోనే ఉంటుంది.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "We were buying tomatoes ___ the cow came in.",
      te: "మేము టమాటాలు కొంటుంటే ఆ ఆవు లోపలికి వచ్చింది.",
      options: ["when", "while", "during"],
      answer: 0,
      why: {
        en: "When brings in the short event that cut in; while goes with a long action, and during needs a noun.",
        te: "మధ్యలో వచ్చిన చిన్న సంఘటనకి when; while జరుగుతూ ఉన్న పనికి, during తర్వాత ఒక noun రావాలి.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "indian-english",
      prompt: {
        en: "Your neighbour asks when the cow came into the market. It was this morning.",
        te: "ఆవు మార్కెట్‌లోకి ఎప్పుడు వచ్చిందని పక్కింటివారు అడిగారు. ఈ రోజు పొద్దున.",
      },
      options: ["It happened this morning.", "It happened today morning.", "It was happened this morning."],
      answer: 0,
      why: {
        en: "English says this morning, never today morning, and happened needs no was in front.",
        te: "ఇంగ్లీష్‌లో today morning అనరు, this morning అంటారు; happened ముందు was రాదు.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      sentence: "Everybody burst out laughing, and the cow just stand there.",
      wrongIndex: 8,
      fix: "Everybody burst out laughing, and the cow just stood there.",
      why: {
        en: "A story about the past keeps every action in the past, so stand becomes stood.",
        te: "గతంలో జరిగిన కథలో ప్రతి verb past లోనే ఉండాలి; stand కి past stood.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      situation: {
        en: "Tell a friend that the rain started with no warning. Use all of a sudden.",
        te: "వర్షం ఏ సూచనా లేకుండా మొదలైందని స్నేహితులకి చెప్పండి. all of a sudden వాడండి.",
      },
      expected: ["All of a sudden, it started to rain.", "All of a sudden, it started raining.", "All of a sudden, it began to rain."],
      options: ["All of a sudden, it started to rain.", "All of a sudden, it was started to rain.", "All of a sudden, it is starting to rain."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "article",
      situation: {
        en: "Your friend Mohan asks how the cow story ended. The shopkeeper gave it a banana.",
        te: "ఆవు కథ ఎలా ముగిసిందని మీ స్నేహితుడు మోహన్ గారు అడిగారు. షాపు ఆయన దానికి ఒక అరటిపండు ఇచ్చారు.",
      },
      expected: [
        "In the end, the shopkeeper gave the cow a banana.",
        "In the end, the shopkeeper gave it a banana.",
        "The shopkeeper gave it a banana in the end.",
      ],
      options: [
        "In the end, the shopkeeper gave the cow a banana.",
        "In the end, the shopkeeper gave the cow an banana.",
        "In the end, the shopkeeper give the cow a banana.",
      ],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "A funny morning at the market", te: "మార్కెట్‌లో నవ్వుల పొద్దు" },
    scene: {
      en: "You are back from the vegetable market. Your neighbour Jyothi sees you laughing at the gate.",
      te: "మీరు కూరగాయల మార్కెట్ నుంచి తిరిగి వచ్చారు. మీరు గేట్ దగ్గర నవ్వుకుంటూ ఉండటం పక్కింటి జ్యోతి గారు చూశారు.",
    },
    partner: { en: "Jyothi (your neighbour)", te: "జ్యోతి (పక్కింటావిడ)" },
    skills: [
      { id: "story", label: { en: "Story words", te: "కథ పదాలు" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Good morning! Why are you laughing? What happened?",
        te: "గుడ్ మార్నింగ్! ఎందుకు నవ్వుతున్నారు? ఏమైంది?",
        hint: { en: "Say what you were doing at the market when it all started.", te: "అదంతా మొదలైనప్పుడు మార్కెట్‌లో మీరు ఏం చేస్తున్నారో చెప్పండి." },
        replies: [
          { say: "I was buying tomatoes when a cow walked into the market.", good: true, skill: "story" },
          { say: "I was buying tomatoes when cow walked into the market.", good: false, skill: "story", fixIt: "article" },
        ],
      },
      {
        partner: "A cow? Really? What did it do?",
        te: "ఆవా? నిజమా? అది ఏం చేసింది?",
        hint: { en: "Say what the cow did just then, and what the seller did.", te: "అంతలో ఆవు ఏం చేసిందో, అమ్మే ఆయన ఏం చేశారో చెప్పండి." },
        replies: [
          { say: "Just then, it ate two carrots, and the seller chased it!", good: true, skill: "story" },
          { say: "Just then, it ate two carrot, and the seller chased it!", good: false, skill: "story", fixIt: "plural" },
        ],
      },
      {
        partner: "Oh no! Was the seller very angry?",
        te: "అయ్యో! అమ్మే ఆయనకి చాలా కోపం వచ్చిందా?",
        hint: { en: "Say yes, then say how it ended, with in the end.", te: "అవును అని చెప్పి, in the end తో ఎలా ముగిసిందో చెప్పండి." },
        replies: [
          { say: "Yes! But in the end, he gave the cow a banana.", good: true, skill: "story" },
          { say: "Yes! But in the last, he gave the cow a banana.", good: false, skill: "story", fixIt: "indian-english" },
        ],
      },
      {
        partner: "Ha ha! What a morning! Well, I must go and cook now.",
        te: "హ హ! ఏం పొద్దు! సరే, నేను ఇక వెళ్ళి వంట చేయాలి.",
        hint: { en: "Agree it was funny, and say goodbye kindly.", te: "నిజంగా నవ్వొచ్చిందని ఒప్పుకుని, మర్యాదగా బై చెప్పండి." },
        replies: [
          { say: "It really was a funny morning! See you later.", good: true, skill: "polite" },
          {
            say: "Yes, go. I have no time to talk anyway.",
            good: false,
            skill: "polite",
            react: { en: "Oh! Okay, I won't keep you.", te: "ఓ! సరే, మిమ్మల్ని ఆపను లెండి." },
          },
        ],
      },
    ],
  },
};
