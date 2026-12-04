import type { Lesson } from "../../types";

/** Week 104, Day 4 (CURRICULUM §6): soft refusals for friends, firm ones for pressure and scams — Let me think about it and get back to you. No. I don't share bank details on the phone. */
export const day: Lesson = {
  id: "saying-no-soft-or-firm",
  kind: "lesson",
  title: { en: "Soft No or Firm No?", te: "మెత్తగానా, గట్టిగానా?" },
  subtitle: "Let me think about it. No. My answer is still no.",
  summary: {
    en: "Learn when a soft no is kind and when a firm no is right: Let me think about it and get back to you. No. I don't share bank details on the phone.",
    te: "ఎప్పుడు మెత్తగా, ఎప్పుడు గట్టిగా వద్దనాలో నేర్చుకుందాం: Let me think about it and get back to you. No. I don't share bank details on the phone.",
  },
  seo: {
    title: "Soft and Firm Refusals in English for Telugu Speakers",
    description:
      "Say Let me think about it to a friend and No. My answer is still no to a pushy scheme. Simple lessons for Telugu speakers on soft and firm refusals.",
  },
  pattern: [
    { text: "I", role: "who" },
    { text: "don't share", role: "action" },
    { text: "bank details", role: "what" },
    { text: "on the phone.", role: "what" },
  ],
  core: [
    { en: "Let me think about it and get back to you.", te: "కొంచెం ఆలోచించి మీకు మళ్ళీ చెప్తాను.", extra: ["thinking"] },
    { en: "No. I don't share bank details on the phone.", te: "లేదు. ఫోన్‌లో నేను బ్యాంక్ వివరాలు చెప్పను.", extra: ["doesn't"] },
    { en: "No, thank you. My answer is still no.", te: "వద్దండీ, థ్యాంక్స్. నా జవాబు ఇప్పటికీ 'వద్దు' నే.", extra: ["yet"] },
    { en: "That sounds too good to be true.", te: "ఇది నమ్మలేనంత బాగుంది, నిజం కాదేమో.", extra: ["much"] },
    { en: "Please don't insist. I've made up my mind.", te: "బలవంతం చేయకండి. నేను నిర్ణయం తీసేసుకున్నాను." },
    { en: "I'll ask my nephew first and then decide.", te: "ముందు మా మేనల్లుడిని అడిగి, తర్వాత నిర్ణయిస్తాను." },
    { en: "Nobody can double money in a year. It's a scam.", te: "ఏడాదిలో డబ్బు రెట్టింపు ఎవరూ చేయలేరు. ఇది మోసం." },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Say both kinds of no aloud once today: a soft one for a friend, Let me think about it, and a firm one for pressure, No. My answer is still no.",
    te: "ఈ రోజు రెండు రకాల 'వద్దు' ఒకసారి గట్టిగా అనండి: స్నేహితులకి మెత్తగా Let me think about it, ఒత్తిడికి గట్టిగా No. My answer is still no.",
  },
  words: [
    { en: "firm", te: "గట్టిగా, స్థిరంగా" },
    { en: "get back to you", te: "మళ్ళీ మీకు చెప్తాను" },
    { en: "acquaintance", te: "కొంచెం పరిచయం ఉన్నవారు" },
    { en: "bank details", te: "బ్యాంక్ వివరాలు (అకౌంట్ నంబర్, కార్డ్ నంబర్)" },
    { en: "insist", te: "బలవంతం చేయడం, పట్టుబట్టడం" },
  ],
  grammar: ["politeness-softening", "imperatives", "present-perfect", "will"],
  topics: ["money", "people", "bank"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Soft for friends, firm for pressure", te: "స్నేహితులకి మెత్తగా, ఒత్తిడికి గట్టిగా" },
      body: {
        en: "With a friend, a soft no keeps the friendship: Let me think about it. When someone pushes you about money, a firm no is right. Keep it short and clear.",
        te: "స్నేహితులతో మెత్తటి 'వద్దు' స్నేహాన్ని కాపాడుతుంది. డబ్బు విషయంలో ఎవరైనా బలవంతం చేస్తే, చిన్నగా స్పష్టంగా గట్టిగా వద్దనడమే సరైనది.",
      },
      bridge: {
        te: ["నేను", "బ్యాంక్ వివరాలు", "చెప్పను", "ఫోన్‌లో"],
        en: [
          { text: "I", role: "who" },
          { text: "don't share", role: "action" },
          { text: "bank details", role: "what" },
          { text: "on the phone.", role: "what" },
        ],
      },
      examples: [
        { en: "Let me think about it and get back to you.", te: "కొంచెం ఆలోచించి మీకు మళ్ళీ చెప్తాను." },
        { en: "No. I don't share bank details on the phone.", te: "లేదు. ఫోన్‌లో నేను బ్యాంక్ వివరాలు చెప్పను." },
        { en: "No, thank you. My answer is still no.", te: "వద్దండీ, థ్యాంక్స్. నా జవాబు ఇప్పటికీ 'వద్దు' నే." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Soft or firm?", te: "మెత్తగానా, గట్టిగానా?" },
      items: [
        {
          form: "Let me think about it.",
          useFor: { en: "A friend's idea you are not sure of; it gives you time.", te: "స్నేహితుల ఆలోచన మీద మీకు నమ్మకం లేనప్పుడు; ఆలోచించడానికి టైమ్ దొరుకుతుంది." },
          example: { en: "Let me think about it and get back to you.", te: "కొంచెం ఆలోచించి మీకు మళ్ళీ చెప్తాను." },
        },
        {
          form: "I'll ask … first.",
          useFor: { en: "A big decision: talk to someone you trust before you answer.", te: "పెద్ద నిర్ణయం: జవాబు చెప్పే ముందు మీరు నమ్మేవాళ్ళతో మాట్లాడండి." },
          example: { en: "I'll ask my nephew first and then decide.", te: "ముందు మా మేనల్లుడిని అడిగి, తర్వాత నిర్ణయిస్తాను." },
        },
        {
          form: "No. My answer is still no.",
          useFor: { en: "Someone keeps pushing. Don't give your reasons again.", te: "ఎవరైనా బలవంతం చేస్తూనే ఉంటే. మళ్ళీ కారణాలు చెప్పకండి." },
          example: { en: "No, thank you. My answer is still no.", te: "వద్దండీ, థ్యాంక్స్. నా జవాబు ఇప్పటికీ 'వద్దు' నే." },
        },
        {
          form: "It's a scam.",
          useFor: { en: "Money doubling, prizes, OTP requests: say no and walk away.", te: "డబ్బు రెట్టింపు, బహుమతులు, OTP అడగడం: వద్దని చెప్పి వెళ్ళిపోండి." },
          example: { en: "Nobody can double money in a year. It's a scam.", te: "ఏడాదిలో డబ్బు రెట్టింపు ఎవరూ చేయలేరు. ఇది మోసం." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "article",
      wrong: "It's scam. Nobody can double money.",
      right: "It's a scam. Nobody can double money.",
      why: {
        en: "One scam needs a before it; Telugu has no word like a, so we leave it out.",
        te: "ఒక మోసం కాబట్టి ముందు a కావాలి; తెలుగులో a లాంటి పదం లేదు, అందుకే వదిలేస్తాం.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      wrong: "Maybe. Let me think about it. (to a money-doubling scheme)",
      right: "No. I'm not interested in such schemes.",
      why: {
        en: "A soft maybe makes a pusher come back again and again. With money schemes, give a clear no.",
        te: "మెత్తటి 'చూద్దాం' అంటే బలవంతం చేసేవాళ్ళు మళ్ళీ మళ్ళీ వస్తారు. డబ్బు స్కీమ్‌లకి స్పష్టంగా 'వద్దు' అనండి.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "question",
      prompt: {
        en: "Your friend Anitha wants your answer about a trip by Sunday. You need more time. Ask her if Monday is all right.",
        te: "ట్రిప్ గురించి ఆదివారం లోపు చెప్పమని మీ స్నేహితురాలు అనిత గారు అడిగారు. మీకు ఇంకా టైమ్ కావాలి. సోమవారం చెప్పొచ్చా అని అడగండి.",
      },
      options: ["Can I tell you on Monday instead?", "I can tell you on Monday instead?", "Can I tell you in Monday instead?"],
      answer: 0,
      why: {
        en: "A yes or no question puts can before I; in English, a rising voice alone is not enough.",
        te: "అవును / కాదు ప్రశ్నలో can ని I ముందు పెట్టాలి; ఇంగ్లీష్‌లో గొంతు పైకి లేపడం ఒక్కటే సరిపోదు.",
      },
    },
    {
      id: "p2",
      type: "passage",
      kind: "news",
      heading: "Retired Teacher Stops Money Scheme in Warangal Colony",
      lines: [
        "A retired teacher in Warangal has saved her neighbours from a money-doubling scheme.",
        "Last month, a man went from house to house in Gandhi Colony.",
        "He promised to double people's money in one year.",
        "Many people were ready to give him fifty thousand rupees each.",
        "Mrs Sarala Rao, sixty-eight, said a firm no and warned her neighbours.",
        "She told them that nobody can double money so fast.",
        "She also called the police on one one two.",
        "The man left the colony the same day.",
        "The police say people should never pay money for such schemes.",
        "They also say: never share your bank details, OTP or PIN with anyone.",
      ],
      questions: [
        {
          prompt: { en: "What did the man promise?", te: "ఆ మనిషి ఏం మాట ఇచ్చారు?" },
          options: ["To double people's money in a year", "To give everyone a free loan", "To repair the houses cheaply"],
          answer: 0,
          why: {
            en: "The third line says he would make their money two times bigger quickly.",
            te: "మూడో లైన్ ప్రకారం డబ్బుని తొందరగా రెండింతలు చేస్తానని చెప్పారు.",
          },
        },
        {
          prompt: { en: "What did Sarala do?", te: "సరళ గారు ఏం చేశారు?" },
          options: ["She said no and warned her neighbours", "She gave him fifty thousand rupees", "She joined the scheme with her friends"],
          answer: 0,
          why: {
            en: "The fifth line says she refused firmly and told the people around her.",
            te: "ఐదో లైన్ ప్రకారం ఆవిడ గట్టిగా వద్దని, చుట్టుపక్కల వాళ్ళకి చెప్పారు.",
          },
        },
        {
          prompt: { en: "What do the police say?", te: "పోలీసులు ఏం చెప్తున్నారు?" },
          options: ["Never pay money for such schemes", "Pay only half the money first", "Pay only by cheque"],
          answer: 0,
          why: {
            en: "The ninth line says people should not give anyone like him any money at all.",
            te: "తొమ్మిదో లైన్ ప్రకారం ఇలాంటి వాళ్ళకి అసలు డబ్బు ఇవ్వకూడదు.",
          },
        },
      ],
    },
    {
      id: "p3",
      type: "fillBlank",
      fixIt: "he-she-s",
      sentence: "Kumar ___ me every day about his scheme, but my answer is still no.",
      te: "కుమార్ గారు రోజూ వాళ్ళ స్కీమ్ గురించి ఫోన్ చేస్తారు, కానీ నా జవాబు ఇప్పటికీ 'వద్దు' నే.",
      options: ["calls", "call", "calling"],
      answer: 0,
      why: {
        en: "Kumar is one person, like he, and every day is a habit, so the verb takes s.",
        te: "కుమార్ గారు ఒక్కరే, he లాగా; every day అలవాటు, అందుకే verb కి s వస్తుంది.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "plural",
      sentence: "Nobody can double your money in two year.",
      wrongIndex: 7,
      fix: "Nobody can double your money in two years.",
      why: {
        en: "After two, the word takes s; Telugu సంవత్సరాలు also shows more than one.",
        te: "రెండు తర్వాత పదానికి s వస్తుంది; తెలుగు 'సంవత్సరాలు' కూడా ఒకటి కంటే ఎక్కువని చూపిస్తుంది.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "negative-answer",
      situation: {
        en: "The scheme agent asks: You haven't decided yet, have you? You have decided, and the answer is no.",
        te: "స్కీమ్ ఏజెంట్ You haven't decided yet, have you? అని అడిగారు. మీరు నిర్ణయించేశారు, జవాబు 'వద్దు'.",
      },
      expected: ["Yes, I have. My answer is no.", "Yes, I have decided. The answer is no.", "Yes, I have. I'm not interested."],
      options: ["Yes, I have. My answer is no.", "No, I have. My answer is no.", "Yes, I haven't. My answer is no."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "preposition",
      situation: {
        en: "Your friend Grace asks you to join a new yoga class with her. You are not sure yet. Answer softly.",
        te: "మీ స్నేహితురాలు గ్రేస్ గారు తనతో కలిసి కొత్త యోగా క్లాస్‌లో చేరమని అడిగారు. మీకు ఇంకా తెలీదు. మెత్తగా జవాబు చెప్పండి.",
      },
      expected: [
        "Let me think about it and get back to you.",
        "Sounds nice. Let me think about it.",
        "Let me think about it. I'll tell you tomorrow.",
      ],
      options: [
        "Let me think about it and get back to you.",
        "Let me think about it and get back for you.",
        "No. I don't do yoga. Please don't ask me.",
      ],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "A money-doubling scheme", te: "డబ్బు రెట్టింపు స్కీమ్" },
    scene: {
      en: "Satish, a man you know a little from the temple, stops you outside the bank.",
      te: "గుడిలో కొంచెం పరిచయం ఉన్న సతీష్ గారు బ్యాంక్ బయట మిమ్మల్ని ఆపారు.",
    },
    partner: { en: "Satish (an acquaintance)", te: "సతీష్ (పరిచయస్తులు)" },
    voice: "b",
    skills: [
      { id: "firm", label: { en: "Saying no firmly", te: "గట్టిగా వద్దనడం" } },
      { id: "polite", label: { en: "Staying polite", te: "మర్యాద తప్పకుండా ఉండటం" } },
    ],
    turns: [
      {
        partner: "Hello! Good to see you. Listen, I have a great chance for you to make money.",
        te: "హలో! మిమ్మల్ని చూడటం సంతోషం. వినండి, మీకు డబ్బు సంపాదించే ఒక మంచి అవకాశం ఉంది.",
        hint: { en: "Greet him, and ask politely what kind of chance it is.", te: "నమస్కారం చెప్పి, అది ఎలాంటి అవకాశమో మర్యాదగా అడగండి." },
        replies: [
          { say: "Hello, Satish. What kind of chance is it?", good: true, skill: "polite" },
          { say: "Hello, Satish. What kind of chance it is?", good: false, skill: "polite", fixIt: "question" },
        ],
      },
      {
        partner: "Give me one lakh now, and in one year you'll get two lakh back!",
        te: "ఇప్పుడు నాకు ఒక లక్ష ఇవ్వండి, ఏడాదిలో మీకు రెండు లక్షలు తిరిగి వస్తాయి!",
        hint: { en: "Say it sounds too good to believe, and say no firmly.", te: "నమ్మలేనంత బాగుందని చెప్పి, గట్టిగా వద్దనండి." },
        replies: [
          { say: "That sounds too good to be true. No, thank you.", good: true, skill: "firm" },
          {
            say: "Maybe. Let me think about it and get back to you.",
            good: false,
            skill: "firm",
            react: { en: "Great! I'll call you tomorrow, then.", te: "బాగుంది! అయితే రేపు ఫోన్ చేస్తాను." },
          },
        ],
      },
      {
        partner: "Everyone in the colony is joining! Just give me your bank details. I'll do the rest.",
        te: "కాలనీలో అందరూ చేరుతున్నారు! మీ బ్యాంక్ వివరాలు ఇవ్వండి చాలు. మిగతాది నేను చూసుకుంటాను.",
        hint: { en: "Refuse firmly. Say you never share bank details.", te: "గట్టిగా కాదనండి. బ్యాంక్ వివరాలు ఎప్పుడూ ఇవ్వరని చెప్పండి." },
        replies: [
          { say: "No. I don't share my bank details with anyone.", good: true, skill: "firm" },
          { say: "Okay, only my account number. Not my PIN.", good: false, skill: "firm" },
          {
            say: "You're a cheat! Get lost before I call the police!",
            good: false,
            skill: "polite",
            react: { en: "There's no need to shout! I'm only telling you.", te: "అరవాల్సిన అవసరం లేదండీ! చెప్తున్నాను, అంతే." },
          },
        ],
      },
      {
        partner: "Please, think again. Don't miss this chance!",
        te: "ప్లీజ్, ఇంకోసారి ఆలోచించండి. ఈ అవకాశం వదులుకోకండి!",
        hint: { en: "Ask him not to push you, say your mind is made up, and say goodbye.", te: "బలవంతం చేయొద్దని చెప్పి, నిర్ణయం తీసేసుకున్నారని చెప్పి, వెళ్ళొస్తానని చెప్పండి." },
        replies: [
          { say: "Please don't insist. I've made up my mind. Goodbye, Satish.", good: true, skill: "firm" },
          { say: "Please don't insist me. I've made up my mind. Goodbye, Satish.", good: false, skill: "firm" },
        ],
      },
    ],
  },
};
