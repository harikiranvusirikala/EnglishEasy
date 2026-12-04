import type { Lesson } from "../../types";

/** Week 88, Day 5 (CURRICULUM §6): asking cost and time, comparing two quotes — How much will it cost to get the fridge repaired? It's cheaper to get it fixed than to buy a new one. */
export const day: Lesson = {
  id: "got-it-done-how-much",
  kind: "lesson",
  title: { en: "How Much to Get It Fixed?", te: "రిపేర్ చేయించడానికి ఎంత?" },
  subtitle: "How much will it cost to get it repaired?",
  summary: {
    en: "Learn to ask the cost and the time of a repair, and to compare two quotes: How much will it cost to get the fridge repaired?",
    te: "రిపేర్‌కి ఎంత ఖర్చు, ఎంత టైమ్ అని అడగడం, రెండు కొటేషన్లు పోల్చడం నేర్చుకుందాం: How much will it cost to get the fridge repaired?",
  },
  seo: {
    title: "Asking the Cost of a Repair in English for Telugu Speakers",
    description:
      "Say How much will it cost to get the fridge repaired? and It's cheaper to get it fixed. Simple lessons for Telugu speakers on repair quotes.",
  },
  pattern: [
    { text: "How much", role: "what" },
    { text: "will it cost", role: "action" },
    { text: "to get the fridge repaired?", role: "what" },
  ],
  core: [
    { en: "How much will it cost to get the fridge repaired?", te: "ఫ్రిజ్ రిపేర్ చేయించడానికి ఎంత అవుతుంది?", extra: ["repair"] },
    { en: "It's cheaper to get it fixed than to buy a new one.", te: "కొత్తది కొనడం కంటే రిపేర్ చేయించడమే చవక.", extra: ["more"] },
    { en: "How long will it take to get it done?", te: "పని అవ్వడానికి ఎంత టైమ్ పడుతుంది?", extra: ["much"] },
    { en: "Can you give me a rough idea of the cost?", te: "ఖర్చు సుమారుగా ఎంత అవుతుందో చెప్తారా?", extra: ["for"] },
    { en: "The second quote is lower, and it includes the labour charge.", te: "రెండో కొటేషన్ తక్కువ, అందులో లేబర్ ఛార్జ్ కూడా కలిసే ఉంది.", extra: ["include"] },
    { en: "If it's the compressor, an old fridge isn't worth repairing.", te: "కంప్రెసర్ పోయిందంటే, పాత ఫ్రిజ్‌ని రిపేర్ చేయించడం వృథా.", extra: ["repair"] },
    { en: "I'll get it repaired at the shop that gives a warranty.", te: "వారంటీ ఇచ్చే షాప్‌లోనే రిపేర్ చేయిస్తాను.", extra: ["give"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Think of something at home that needs a repair. Practice the question aloud: How much will it cost to get my … repaired?",
    te: "ఇంట్లో రిపేర్ కావాల్సిన ఒక వస్తువు గుర్తు చేసుకోండి. ఈ ప్రశ్న గట్టిగా practice చేయండి: How much will it cost to get my … repaired?",
  },
  words: [
    { en: "quote", te: "కొటేషన్, ధర అంచనా" },
    { en: "rough idea", te: "సుమారుగా ఒక అంచనా" },
    { en: "compressor", te: "కంప్రెసర్" },
    { en: "worth repairing", te: "రిపేర్ చేయించడం విలువైనది" },
    { en: "gas filling", te: "గ్యాస్ నింపడం, గ్యాస్ ఫిల్లింగ్" },
  ],
  grammar: ["causative", "comparatives-superlatives", "question-words"],
  topics: ["home", "money", "shopping"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Asking the cost and the time", te: "ఖర్చు, టైమ్ అడగడం" },
      body: {
        en: "Ask the price with How much will it cost to get it repaired? Ask the time with How long will it take? Compare with cheaper than.",
        te: "ఖర్చుకి How much will it cost to get it repaired?, టైమ్‌కి How long will it take? అని అడగండి. పోల్చడానికి cheaper than.",
      },
      bridge: {
        te: ["ఫ్రిజ్", "రిపేర్ చేయించడానికి", "ఎంత", "అవుతుంది?"],
        en: [
          { text: "How much", role: "what" },
          { text: "will it cost", role: "action" },
          { text: "to get the fridge repaired?", role: "what" },
        ],
      },
      examples: [
        { en: "How much will it cost to get the fridge repaired?", te: "ఫ్రిజ్ రిపేర్ చేయించడానికి ఎంత అవుతుంది?" },
        { en: "It's cheaper to get it fixed than to buy a new one.", te: "కొత్తది కొనడం కంటే రిపేర్ చేయించడమే చవక." },
        { en: "How long will it take to get it done?", te: "పని అవ్వడానికి ఎంత టైమ్ పడుతుంది?" },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Asking about a repair", te: "రిపేర్ గురించి అడగడం" },
      items: [
        {
          form: "How much will it cost to get …?",
          useFor: { en: "Ask the price of the job.", te: "పనికి ఎంత అవుతుందో అడగడానికి." },
          example: { en: "How much will it cost to get the fridge repaired?", te: "ఫ్రిజ్ రిపేర్ చేయించడానికి ఎంత అవుతుంది?" },
        },
        {
          form: "How long will it take?",
          useFor: { en: "Ask how many hours or days.", te: "ఎన్ని గంటలు, ఎన్ని రోజులు పడుతుందో అడగడానికి." },
          example: { en: "How long will it take to get it done?", te: "పని అవ్వడానికి ఎంత టైమ్ పడుతుంది?" },
        },
        {
          form: "Can you give me a rough idea?",
          useFor: { en: "Ask for a price before they open it.", te: "విప్పి చూడక ముందే సుమారు ధర అడగడానికి." },
          example: { en: "Can you give me a rough idea of the cost?", te: "ఖర్చు సుమారుగా ఎంత అవుతుందో చెప్తారా?" },
        },
        {
          form: "It's cheaper to … than to …",
          useFor: { en: "Compare two choices.", te: "రెండు దారులు పోల్చడానికి." },
          example: { en: "It's cheaper to get it fixed than to buy a new one.", te: "కొత్తది కొనడం కంటే రిపేర్ చేయించడమే చవక." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "question",
      wrong: "How much it will cost to get the fridge repaired?",
      right: "How much will it cost to get the fridge repaired?",
      why: {
        en: "In a question, will comes before it. Telugu keeps one order for questions and answers, so we forget.",
        te: "ప్రశ్నలో will, it కంటే ముందు వస్తుంది. తెలుగులో ప్రశ్నకి, జవాబుకి ఒకే క్రమం కాబట్టి మర్చిపోతాం.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "article",
      wrong: "It's cheaper to get it fixed than to buy new one.",
      right: "It's cheaper to get it fixed than to buy a new one.",
      why: {
        en: "One here means one thing, so it needs a before new. Telugu has no word like a.",
        te: "ఇక్కడ one అంటే ఒక వస్తువు, అందుకే new ముందు a కావాలి. తెలుగులో a లాంటి పదం లేదు.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "Shop A wants 1,800 rupees. Shop B wants 1,200 rupees for the same repair. What do you say?",
        te: "ఒకే రిపేర్‌కి షాప్ A 1,800 రూపాయలు, షాప్ B 1,200 రూపాయలు అడుగుతున్నారు. మీరు ఏమంటారు?",
      },
      options: ["Shop B is cheaper than Shop A.", "Shop B is more cheaper than Shop A.", "Shop B is cheaper from Shop A."],
      answer: 0,
      why: {
        en: "A short word like cheap takes er with no more, and the comparison word is than, not from.",
        te: "cheap లాంటి చిన్న పదానికి er చాలు, more అవసరం లేదు; పోల్చేటప్పుడు from కాదు, than.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      fixIt: "question",
      sentence: "How long ___ it take to get the fridge repaired?",
      te: "ఫ్రిజ్ రిపేర్ అవ్వడానికి ఎంత టైమ్ పడుతుంది?",
      options: ["will", "is", "are"],
      answer: 0,
      why: {
        en: "Ask about the future with will before it, then the plain verb take.",
        te: "రాబోయే దాని గురించి అడగాలంటే it ముందు will, తర్వాత మామూలు verb take.",
      },
    },
    {
      id: "p3",
      type: "choose",
      prompt: {
        en: "The technician says: The compressor has gone. This old fridge isn't worth repairing. What does he mean?",
        te: "టెక్నీషియన్ The compressor has gone. This old fridge isn't worth repairing అన్నారు. ఆయన ఉద్దేశం ఏంటి?",
      },
      options: ["Buying a new fridge is better.", "The repair is very cheap.", "He will repair it for free."],
      answer: 0,
      why: {
        en: "Not worth repairing means the repair costs too much for such an old machine.",
        te: "not worth repairing అంటే అంత పాత మెషిన్‌కి రిపేర్ ఖర్చు మరీ ఎక్కువ అని.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "he-she-s",
      sentence: "I'll get it repaired at the shop that give a warranty.",
      wrongIndex: 8,
      fix: "I'll get it repaired at the shop that gives a warranty.",
      why: {
        en: "The shop is one, so give takes s, even after that.",
        te: "షాప్ ఒక్కటే, అందుకే that తర్వాత కూడా give కి s వస్తుంది.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "question",
      situation: {
        en: "Your washing machine has stopped working. The technician has opened it. Ask the cost of the repair.",
        te: "మీ వాషింగ్ మెషిన్ పనిచేయడం ఆగిపోయింది. టెక్నీషియన్ విప్పి చూశారు. రిపేర్‌కి ఎంత అవుతుందో అడగండి.",
      },
      expected: ["How much will it cost to get it repaired?", "How much will it cost to repair it?", "How much will the repair cost?"],
      options: ["How much will it cost to get it repaired?", "How much it will cost to get it repaired?", "How much will it cost to get it repair?"],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "article",
      situation: {
        en: "Two shops gave you quotes. The second one is lower. Tell your friend.",
        te: "రెండు షాపులు కొటేషన్లు ఇచ్చాయి. రెండోది తక్కువ. మీ స్నేహితులకి చెప్పండి.",
      },
      expected: ["The second quote is cheaper than the first.", "The second quote is lower.", "The second shop is cheaper than the first."],
      options: ["The second quote is cheaper than the first.", "The second quote is more cheaper than the first.", "The second quote is cheaper than first."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "A second quote for the fridge", te: "ఫ్రిజ్‌కి రెండో కొటేషన్" },
    scene: {
      en: "Your fridge is not cooling. The first shop quoted 3,000 rupees. Now a second technician, Srinivas, has checked it.",
      te: "మీ ఫ్రిజ్ కూలింగ్ రావట్లేదు. మొదటి షాప్ 3,000 రూపాయలు అన్నారు. ఇప్పుడు రెండో టెక్నీషియన్ శ్రీనివాస్ గారు చెక్ చేశారు.",
    },
    partner: { en: "Srinivas (technician)", te: "శ్రీనివాస్ (టెక్నీషియన్)" },
    voice: "b",
    skills: [
      { id: "cost", label: { en: "Asking cost and time", te: "ఖర్చు, టైమ్ అడగడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "I've checked your fridge. The gas has leaked out. It needs gas filling.",
        te: "మీ ఫ్రిజ్ చెక్ చేశాను. గ్యాస్ లీక్ అయిపోయింది. గ్యాస్ ఫిల్లింగ్ చేయాలి.",
        hint: { en: "Ask how much it will cost to get it done.", te: "అది చేయించడానికి ఎంత అవుతుందో అడగండి." },
        replies: [
          { say: "I see. How much will it cost to get it done?", good: true, skill: "cost" },
          { say: "I see. How much it will cost to get it done?", good: false, skill: "cost", fixIt: "question" },
        ],
      },
      {
        partner: "2,200 rupees, with a three-month warranty.",
        te: "2,200 రూపాయలు, మూడు నెలల వారంటీతో.",
        hint: { en: "Say the first shop quoted 3,000, so his price is cheaper.", te: "మొదటి షాప్ 3,000 అన్నారని, ఆయన ధర చవక అని చెప్పండి." },
        replies: [
          { say: "That's good. The first shop quoted 3,000, so yours is cheaper.", good: true, skill: "cost" },
          {
            say: "Only 2,200? Are you using cheap parts?",
            good: false,
            skill: "polite",
            react: { en: "No, no. I use good parts. My labour charge is just lower.", te: "అయ్యో, కాదండీ. మంచి parts వాడతాను. నా లేబర్ ఛార్జ్ తక్కువ, అంతే." },
          },
        ],
      },
      {
        partner: "How old is the fridge?",
        te: "ఫ్రిజ్ ఎన్నేళ్ళది?",
        hint: { en: "Say it is eight years old, and ask if it's worth repairing.", te: "ఎనిమిదేళ్ళదని చెప్పి, రిపేర్ చేయించడం విలువైనదేనా అని అడగండి." },
        replies: [
          { say: "It's eight years old. Is it worth repairing?", good: true, skill: "cost" },
          { say: "It's eight year old. Is it worth repairing?", good: false, skill: "cost", fixIt: "plural" },
        ],
      },
      {
        partner: "Yes, the compressor is fine. Shall I start now? It'll take about two hours.",
        te: "అవును, కంప్రెసర్ బాగానే ఉంది. ఇప్పుడే మొదలుపెట్టనా? సుమారు రెండు గంటలు పడుతుంది.",
        hint: { en: "Tell him to go ahead, and thank him for explaining.", te: "మొదలుపెట్టమని చెప్పి, వివరంగా చెప్పినందుకు థాంక్స్ చెప్పండి." },
        replies: [
          { say: "Yes, please go ahead. Thank you for explaining everything.", good: true, skill: "polite" },
          { say: "Yes, please go ahead. Thank you for explain everything.", good: false, skill: "polite" },
        ],
      },
    ],
  },
};
