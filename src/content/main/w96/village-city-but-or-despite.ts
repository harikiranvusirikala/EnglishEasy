import type { Lesson } from "../../types";

/** Week 96, Day 4 (CURRICULUM §6): but, although or despite, and what follows each; never although … but — Although it was raining, we went to the fair. Despite the rain, the fair was crowded. */
export const day: Lesson = {
  id: "village-city-but-or-despite",
  kind: "lesson",
  title: { en: "But, Although or Despite?", te: "ఏది ఎక్కడ వాడాలి?" },
  subtitle: "what comes after each one",
  summary: {
    en: "Learn which contrast word to use and what comes after it: Although it was raining, we went to the fair. Despite the rain, the fair was crowded.",
    te: "ఏ పదం వాడాలో, దాని తర్వాత ఏం రావాలో నేర్చుకుందాం: Although it was raining, we went to the fair. Despite the rain, the fair was crowded.",
  },
  seo: {
    title: "But, Although or Despite in English for Telugu Speakers",
    description:
      "Say Although it was raining, we went to the fair, and Despite the rain, the fair was crowded. Simple lessons for Telugu speakers.",
  },
  pattern: [
    { text: "Although it was raining,", role: "when" },
    { text: "we", role: "who" },
    { text: "went", role: "action" },
    { text: "to the fair.", role: "what" },
  ],
  core: [
    { en: "Although it was raining, we went to the fair.", te: "వర్షం పడుతున్నా, మేము జాతరకి వెళ్ళాం.", extra: ["but"] },
    { en: "Despite the rain, the fair was crowded.", te: "వర్షం ఉన్నా, జాతర జనంతో నిండిపోయింది.", extra: ["of"] },
    { en: "It was raining, but we went to the fair.", te: "వర్షం పడుతోంది, కానీ మేము జాతరకి వెళ్ళాం.", extra: ["although"] },
    { en: "In spite of the mud, everyone was dancing.", te: "బురదగా ఉన్నా, అందరూ డాన్స్ చేస్తున్నారు.", extra: ["although"] },
    { en: "Even though the fair was far, we went by bullock cart.", te: "జాతర దూరమైనా, ఎడ్ల బండి మీద వెళ్ళాం.", extra: ["despite"] },
    { en: "The tickets were cheap. However, the queue was very long.", te: "టికెట్లు చవకే. అయితే, క్యూ చాలా పెద్దగా ఉంది." },
    { en: "Despite being tired, we stayed for the puppet show.", te: "అలసిపోయినా, తోలుబొమ్మలాట అయ్యేవరకు ఉన్నాం." },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Tell someone about an outing you enjoyed despite a problem. Say it once with although and once with despite.",
    te: "ఏదో ఒక సమస్య ఉన్నా మీకు నచ్చిన ఒక విహారం గురించి ఎవరికైనా చెప్పండి. ఒకసారి although తో, ఒకసారి despite తో.",
  },
  words: [
    { en: "even so", te: "అయినా కూడా" },
    { en: "merry-go-round", te: "రంగుల రాట్నం" },
    { en: "bullock cart", te: "ఎడ్ల బండి" },
    { en: "puppet show", te: "తోలుబొమ్మలాట" },
    { en: "folk songs", te: "జానపద పాటలు" },
  ],
  grammar: ["connectors", "past-simple", "past-continuous"],
  topics: ["festivals", "weather", "neighbours"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Three ways to say one thing", te: "ఒకే విషయం, మూడు రకాలుగా" },
      body: {
        en: "But joins two sentences. Although comes before a full sentence. Despite comes before a noun or an -ing word. Use only one of them at a time.",
        te: "But రెండు వాక్యాలను కలుపుతుంది. Although తర్వాత పూర్తి వాక్యం, despite తర్వాత noun లేదా -ing. ఒకసారి ఒక్కటే వాడాలి.",
      },
      bridge: {
        te: ["వర్షం పడుతున్నా,", "మేము", "వెళ్ళాం", "జాతరకి"],
        en: [
          { text: "Although it was raining,", role: "when" },
          { text: "we", role: "who" },
          { text: "went", role: "action" },
          { text: "to the fair.", role: "what" },
        ],
      },
      examples: [
        { en: "Although it was raining, we went to the fair.", te: "వర్షం పడుతున్నా, మేము జాతరకి వెళ్ళాం." },
        { en: "Despite the rain, the fair was crowded.", te: "వర్షం ఉన్నా, జాతర జనంతో నిండిపోయింది." },
        { en: "It was raining, but we went to the fair.", te: "వర్షం పడుతోంది, కానీ మేము జాతరకి వెళ్ళాం." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "What comes after each one?", te: "ఒక్కోదాని తర్వాత ఏం వస్తుంది?" },
      items: [
        {
          form: "…, but …",
          useFor: { en: "Between two full sentences.", te: "రెండు పూర్తి వాక్యాల మధ్య." },
          example: { en: "The fair was far, but we walked there.", te: "జాతర దూరమే, కానీ నడిచే వెళ్ళాం." },
        },
        {
          form: "Although or even though + a sentence",
          useFor: { en: "Before a sentence with its own verb.", te: "సొంత verb ఉన్న వాక్యం ముందు." },
          example: { en: "Even though the fair was far, we went by bullock cart.", te: "జాతర దూరమైనా, ఎడ్ల బండి మీద వెళ్ళాం." },
        },
        {
          form: "Despite or in spite of + a noun",
          useFor: { en: "Before a thing: the rain, the mud, the crowd.", te: "ఒక విషయం ముందు: the rain, the mud, the crowd." },
          example: { en: "In spite of the mud, everyone was dancing.", te: "బురదగా ఉన్నా, అందరూ డాన్స్ చేస్తున్నారు." },
        },
        {
          form: "However, or Even so, + a sentence",
          useFor: { en: "At the start of the next sentence.", te: "తర్వాతి వాక్యం మొదట్లో." },
          example: { en: "It rained all morning. Even so, the fair was full.", te: "పొద్దునంతా వర్షం పడింది. అయినా కూడా, జాతర నిండిపోయింది." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      wrong: "Despite the rain, but the fair was crowded.",
      right: "Despite the rain, the fair was crowded.",
      why: {
        en: "Despite already shows the contrast, so the second half needs no but. One contrast word is enough.",
        te: "despite లోనే వ్యతిరేకత ఉంది, అందుకే రెండో భాగంలో but అక్కర్లేదు. ఒక్క పదం చాలు.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "preposition",
      wrong: "We reached to the fair by noon.",
      right: "We reached the fair by noon.",
      why: {
        en: "Reach takes no to after it; Telugu జాతరకి has కి, so we add to.",
        te: "reach తర్వాత to రాదు; తెలుగు 'జాతరకి' లో 'కి' ఉంది కాబట్టి to చేర్చేస్తాం.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "Tell your neighbour the fair was full of people, even with the rain. Use despite.",
        te: "వర్షం ఉన్నా జాతర జనంతో నిండిపోయిందని పక్కింటివారికి చెప్పండి. despite వాడండి.",
      },
      options: ["Despite the rain, the fair was full of people.", "Despite it was raining, the fair was full of people.", "Despite of the rain, the fair was full of people."],
      answer: 0,
      why: {
        en: "Despite goes before a noun like the rain, never before a full sentence, and never with of.",
        te: "despite, the rain లాంటి noun ముందు వస్తుంది; పూర్తి వాక్యం ముందు రాదు, of తో కూడా రాదు.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "___ we were tired, we stayed for the puppet show.",
      te: "మేము అలసిపోయినా, తోలుబొమ్మలాట అయ్యేవరకు ఉన్నాం.",
      options: ["Although", "Despite", "However"],
      answer: 0,
      why: {
        en: "We were tired is a full sentence with a verb, so it needs although, not despite.",
        te: "We were tired లో verb ఉంది, అది పూర్తి వాక్యం; అందుకే although, despite కాదు.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "he-she-s",
      prompt: {
        en: "Your neighbour asks about the old singer at the fair. Say she sings beautifully, even though she's eighty.",
        te: "జాతరలో పాడిన పెద్దావిడ గురించి పక్కింటివారు అడిగారు. ఎనభై ఏళ్ళు ఉన్నా ఆవిడ చాలా బాగా పాడతారని చెప్పండి.",
      },
      options: [
        "Even though she's eighty, she sings beautifully.",
        "Even though she's eighty, she sing beautifully.",
        "Despite she's eighty, she sings beautifully.",
      ],
      answer: 0,
      why: {
        en: "With she, the verb takes s; and despite can't come before a full sentence like she's eighty.",
        te: "she తో verb కి s వస్తుంది; she's eighty లాంటి పూర్తి వాక్యం ముందు despite రాదు.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      sentence: "Although the tickets were cheap, but the queue was very long.",
      wrongIndex: 5,
      fix: "Although the tickets were cheap, the queue was very long.",
      why: {
        en: "Although and but never go together in English; Telugu అయినా … కానీ makes us add but.",
        te: "ఇంగ్లీష్‌లో although, but కలిసి రావు; తెలుగు 'అయినా … కానీ' వల్ల but చేర్చేస్తాం.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "negative-answer",
      situation: {
        en: "Your neighbour asks: Didn't the rain spoil the fair? It didn't; everyone enjoyed it.",
        te: "పక్కింటివారు Didn't the rain spoil the fair? అని అడిగారు. పాడు చేయలేదు; అందరూ బాగా ఎంజాయ్ చేశారు.",
      },
      expected: [
        "No, it didn't. Despite the rain, everyone enjoyed it.",
        "No, it didn't. Everyone enjoyed it.",
        "No, not at all. Everyone enjoyed it despite the rain.",
      ],
      options: [
        "No, it didn't. Despite the rain, everyone enjoyed it.",
        "Yes, it didn't. Despite the rain, everyone enjoyed it.",
        "No, it didn't. Despite of the rain, everyone enjoyed it.",
      ],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "plural",
      situation: {
        en: "Tell your neighbour the food stalls were expensive, but the food was very tasty. Use however.",
        te: "జాతరలో తిండి దుకాణాలు ఖరీదే, కానీ తిండి చాలా రుచిగా ఉందని పక్కింటివారికి చెప్పండి. however వాడండి.",
      },
      expected: [
        "The food stalls were expensive. However, the food was very tasty.",
        "The stalls were costly. However, the food was tasty.",
        "The food was expensive. However, it was very tasty.",
      ],
      options: [
        "The food stalls were expensive. However, the food was very tasty.",
        "The food stall were expensive. However, the food was very tasty.",
        "The food stalls were expensive. Therefore, the food was very tasty.",
      ],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Back from the village fair", te: "జాతర నుంచి తిరిగొచ్చాక" },
    scene: {
      en: "It is Monday morning. Your neighbour Gopal sees you at the gate. You went to the fair in your village at the weekend.",
      te: "సోమవారం పొద్దున. పక్కింటి గోపాల్ గారు గేట్ దగ్గర కనిపించారు. వారాంతంలో మీరు మీ ఊరి జాతరకి వెళ్ళొచ్చారు.",
    },
    partner: { en: "Gopal (a neighbour)", te: "గోపాల్ (పక్కింటివారు)" },
    voice: "b",
    skills: [
      { id: "contrast", label: { en: "Although and despite", te: "Although, despite వాడటం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Good morning! You went to your village for the fair, didn't you?",
        te: "గుడ్ మార్నింగ్! మీరు జాతరకి మీ ఊరికి వెళ్ళారు కదా?",
        hint: { en: "Say yes, and say you went even though it rained. Use although.", te: "అవును అని చెప్పి, వర్షం పడినా వెళ్ళారని చెప్పండి. although వాడండి." },
        replies: [
          { say: "Yes, I did. Although it rained, we went on Saturday.", good: true, skill: "contrast" },
          { say: "Yes, I did. Although it rained, but we went on Saturday.", good: false, skill: "contrast" },
        ],
      },
      {
        partner: "In the rain? Were there many people?",
        te: "వర్షంలోనా? జనం బాగా వచ్చారా?",
        hint: { en: "Say yes, it was full of people even with the rain. Use despite.", te: "అవును, వర్షం ఉన్నా జనంతో నిండిపోయిందని చెప్పండి. despite వాడండి." },
        replies: [
          { say: "Yes! Despite the rain, the fair was very crowded.", good: true, skill: "contrast" },
          { say: "Yes! Despite the rain, there were many peoples.", good: false, skill: "contrast", fixIt: "plural" },
        ],
      },
      {
        partner: "Wonderful. What did you enjoy the most?",
        te: "చాలా బాగుంది. మీకు అన్నిటికంటే ఏది బాగా నచ్చింది?",
        hint: { en: "Name two things you enjoyed at the fair.", te: "జాతరలో మీకు నచ్చిన రెండు విషయాలు చెప్పండి." },
        replies: [
          { say: "The folk songs and the merry-go-round. I loved them both.", good: true, skill: "polite" },
          {
            say: "Why do you ask? You never go to fairs.",
            good: false,
            skill: "polite",
            react: { en: "Well, I'd like to go next year. That's why I'm asking.", te: "వచ్చే ఏడాది వెళ్దామనుకుంటున్నానండీ. అందుకే అడుగుతున్నాను." },
          },
        ],
      },
      {
        partner: "Lovely! Next year, I'd like to come with you.",
        te: "బాగుంది! వచ్చే ఏడాది నాకూ మీతో రావాలనుంది.",
        hint: { en: "Say you'd be happy to take him, and say goodbye for now.", te: "ఆయన్ని సంతోషంగా తీసుకెళ్తానని చెప్పి, ఇప్పటికి బై చెప్పండి." },
        replies: [
          { say: "I'd be happy to take you. See you later, Gopal.", good: true, skill: "polite" },
          { say: "I'd be happy to take you. You will come with me, isn't it?", good: false, skill: "polite", fixIt: "indian-english" },
        ],
      },
    ],
  },
};
