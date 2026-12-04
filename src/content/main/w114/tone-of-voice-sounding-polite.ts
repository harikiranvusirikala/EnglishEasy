import type { Lesson } from "../../types";

/** Week 114, Day 2 (CURRICULUM §6): a warm rise and fall on requests, and the softeners just and possibly — Could you just move a little, please? */
export const day: Lesson = {
  id: "tone-of-voice-sounding-polite",
  kind: "lesson",
  title: { en: "Sounding Polite", te: "మర్యాదగా వినిపించడం" },
  subtitle: "Could you just move a little, please?",
  summary: {
    en: "Learn to make a request sound warm with your voice and a soft word: Could you just move a little, please? Excuse me, could I possibly have some water?",
    te: "గొంతుతో, ఒక మెత్తని మాటతో అడిగేది ఆప్యాయంగా వినిపించేలా చేయడం నేర్చుకుందాం: Could you just move a little, please? Excuse me, could I possibly have some water?",
  },
  seo: {
    title: "Sounding Polite in English for Telugu Speakers",
    description:
      "Say Could you just move a little, please? and Could I possibly have some water? with a warm voice. Simple lessons for Telugu speakers.",
  },
  pattern: [
    { text: "Could", role: "action" },
    { text: "you", role: "who" },
    { text: "just move", role: "action" },
    { text: "a little, please?", role: "what" },
  ],
  core: [
    { en: "Could you just move a little, please?", te: "కొంచెం జరుగుతారా, ప్లీజ్?", extra: ["moving"] },
    { en: "Excuse me, could I possibly have some water?", te: "ఎక్స్‌క్యూజ్ మీ, వీలైతే కొంచెం మంచినీళ్ళు ఇస్తారా?", extra: ["waters"] },
    { en: "Would you mind switching seats with me?", te: "మీకు ఇబ్బంది లేకపోతే నాతో సీటు మార్చుకుంటారా?", extra: ["switch"] },
    { en: "Could you just help me with this bag?", te: "ఈ బ్యాగ్ పెట్టడానికి కొంచెం సాయం చేస్తారా?", extra: ["for"] },
    { en: "I'm sorry to trouble you, but this is my seat.", te: "ఇబ్బంది పెడుతున్నందుకు sorry, కానీ ఇది నా సీటు.", extra: ["troubling"] },
    { en: "Could I possibly sit by the window?", te: "వీలైతే నేను కిటికీ పక్కన కూర్చోవచ్చా?", extra: ["sitting"] },
    { en: "Thank you so much. That's very kind of you.", te: "చాలా థాంక్స్. మీరు చాలా మంచివారు.", extra: ["from"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Ask for one small thing today with just or possibly, and a warm voice: Could you just hold this for a minute?",
    te: "ఈ రోజు just లేదా possibly తో, ఆప్యాయమైన గొంతుతో ఒక చిన్న సాయం అడగండి: Could you just hold this for a minute?",
  },
  words: [
    { en: "softener", te: "మాటని మెత్తబరిచే పదం" },
    { en: "politely", te: "మర్యాదగా" },
    { en: "warmly", te: "ఆప్యాయంగా" },
    { en: "fellow passenger", te: "తోటి ప్రయాణికులు" },
    { en: "switch seats", te: "సీట్లు మార్చుకోవడం" },
  ],
  grammar: ["politeness-softening", "can-could", "pronunciation"],
  topics: ["transport", "travel", "people"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Soft words, a warm voice", te: "మెత్తని మాటలు, ఆప్యాయమైన గొంతు" },
      body: {
        en: "A request sounds kind when your voice goes up on the main word and then gently down. Just and possibly make it softer still.",
        te: "ముఖ్యమైన పదం దగ్గర గొంతు పైకి లేపి, మెల్లగా దించితే అడిగేది మర్యాదగా ఉంటుంది. just, possibly ఇంకా మెత్తబరుస్తాయి.",
      },
      bridge: {
        te: ["కొంచెం", "జరుగుతారా,", "ప్లీజ్?"],
        en: [
          { text: "Could", role: "action" },
          { text: "you", role: "who" },
          { text: "just move", role: "action" },
          { text: "a little, please?", role: "what" },
        ],
      },
      examples: [
        { en: "Could you just move a little, please?", te: "కొంచెం జరుగుతారా, ప్లీజ్?" },
        { en: "Excuse me, could I possibly have some water?", te: "ఎక్స్‌క్యూజ్ మీ, వీలైతే కొంచెం మంచినీళ్ళు ఇస్తారా?" },
        { en: "Could you just help me with this bag?", te: "ఈ బ్యాగ్ పెట్టడానికి కొంచెం సాయం చేస్తారా?" },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "How soft?", te: "ఎంత మెత్తగా?" },
      items: [
        {
          form: "Could you just …?",
          useFor: { en: "A small favour from a stranger.", te: "తెలియనివాళ్ళని చిన్న సాయం అడగడానికి." },
          example: { en: "Could you just move a little, please?", te: "కొంచెం జరుగుతారా, ప్లీజ్?" },
        },
        {
          form: "Could I possibly …?",
          useFor: { en: "You are not sure you can have it.", te: "అది దొరుకుతుందో లేదో మీకు తెలీనప్పుడు." },
          example: { en: "Could I possibly sit by the window?", te: "వీలైతే నేను కిటికీ పక్కన కూర్చోవచ్చా?" },
        },
        {
          form: "Would you mind …ing?",
          useFor: { en: "A bigger favour; the verb after mind takes -ing.", te: "కొంచెం పెద్ద సాయం; mind తర్వాత verb కి -ing." },
          example: { en: "Would you mind switching seats with me?", te: "మీకు ఇబ్బంది లేకపోతే నాతో సీటు మార్చుకుంటారా?" },
        },
        {
          form: "I'm sorry to trouble you, but …",
          useFor: { en: "Before you correct or disturb someone.", te: "ఎవరినైనా సరిచేసే ముందు, ఇబ్బంది పెట్టే ముందు." },
          example: { en: "I'm sorry to trouble you, but this is my seat.", te: "ఇబ్బంది పెడుతున్నందుకు sorry, కానీ ఇది నా సీటు." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "indian-english",
      wrong: "Kindly adjust a little.",
      right: "Could you just move a little, please?",
      why: {
        en: "Adjust for move up is an Indian habit, and kindly sounds like a notice; a question sounds warmer.",
        te: "జరగమని చెప్పడానికి adjust అనడం మన అలవాటు, kindly నోటీసులా వినిపిస్తుంది; ప్రశ్నలా అడిగితే ఆప్యాయంగా ఉంటుంది.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      wrong: "Move. This is my seat.",
      right: "I'm sorry to trouble you, but this is my seat.",
      why: {
        en: "Move alone, said flat, sounds like an order; sorry to trouble you keeps the person on your side.",
        te: "Move అని ఒక్క మాట ఒకే స్వరంలో అంటే ఆర్డర్‌లా ఉంటుంది; sorry to trouble you అంటే ఎదుటివాళ్ళు సంతోషంగా సాయం చేస్తారు.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "A man is sitting in your booked seat on the train. Which is the most polite?",
        te: "రైల్లో మీరు బుక్ చేసుకున్న సీట్లో ఒకాయన కూర్చున్నారు. ఏది ఎక్కువ మర్యాదగా ఉంటుంది?",
      },
      options: ["Sorry to trouble you, but I think this is my seat.", "Get up. This is my seat.", "Hello, this is my seat, no?"],
      answer: 0,
      why: {
        en: "Sorry to trouble you and I think soften it; an order, or no at the end, sounds rough to him.",
        te: "Sorry to trouble you, I think మాటని మెత్తబరుస్తాయి; ఆర్డర్ వేసినా, చివర no అన్నా ఆయనకి మొరటుగా వినిపిస్తుంది.",
      },
    },
    {
      id: "p2",
      type: "passage",
      kind: "news",
      heading: "Bus Staff Learn to Speak Kindly",
      lines: [
        "Visakhapatnam, 12 March.",
        "About two hundred city bus conductors attended a one-day training last week.",
        "The training was about tone of voice, not about tickets or rules.",
        "Many passengers had complained that some staff sounded rude, even when they did not mean it.",
        "The trainer, Swapna Rao, told them that a short, flat order can sound angry.",
        "She asked them to add please, and to let the voice rise and fall gently.",
        "The staff also practiced saying Sorry? in place of What? when they did not hear a passenger.",
        "One conductor, Raju, said passengers now smile at him more often.",
        "The training will continue in Vijayawada and Tirupati next month.",
      ],
      questions: [
        {
          prompt: { en: "What was the training about?", te: "ట్రైనింగ్ దేని గురించి?" },
          options: ["Speaking kindly to passengers", "New ticket rules", "Driving safely at night"],
          answer: 0,
          why: {
            en: "The third line says it was about the way staff sound, not about rules.",
            te: "మూడో లైన్ ప్రకారం అది రూల్స్ గురించి కాదు, సిబ్బంది మాట్లాడే తీరు గురించి.",
          },
        },
        {
          prompt: { en: "What should staff say when they did not hear a passenger?", te: "ప్రయాణికుల మాట వినిపించకపోతే సిబ్బంది ఏమనాలి?" },
          options: ["Sorry?", "What?", "Tell again."],
          answer: 0,
          why: {
            en: "The seventh line says they practiced the softer word in place of the short, sharp one.",
            te: "ఏడో లైన్ ప్రకారం వాళ్ళు కటువైన చిన్న మాటకి బదులు మెత్తని మాట అలవాటు చేసుకున్నారు.",
          },
        },
        {
          prompt: { en: "Where will the training go next?", te: "ట్రైనింగ్ తర్వాత ఎక్కడ జరుగుతుంది?" },
          options: ["Vijayawada and Tirupati", "Guntur and Nellore", "Hyderabad and Warangal"],
          answer: 0,
          why: {
            en: "The last line names two cities for next month.",
            te: "చివరి లైన్‌లో వచ్చే నెల జరిగే రెండు ఊళ్ళ పేర్లు ఉన్నాయి.",
          },
        },
      ],
    },
    {
      id: "p3",
      type: "fillBlank",
      sentence: "Could you ___ close the window a little, please?",
      te: "కిటికీ కొంచెం మూస్తారా, ప్లీజ్?",
      options: ["just", "once", "only"],
      answer: 0,
      why: {
        en: "Just makes a request small and soft; once comes from Telugu ఒకసారి and sounds odd in English.",
        te: "just అడిగేదాన్ని చిన్నదిగా, మెత్తగా చేస్తుంది; once అనేది 'ఒకసారి' నుంచి వచ్చిన అలవాటు, ఇంగ్లీష్‌లో వింతగా ఉంటుంది.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "plural",
      sentence: "Could I possibly have two glass of water?",
      wrongIndex: 5,
      fix: "Could I possibly have two glasses of water?",
      why: {
        en: "After two, the thing you count takes es or s; Telugu రెండు గ్లాసు drops it.",
        te: "రెండు అన్న తర్వాత లెక్కపెట్టే వస్తువుకి es లేదా s వస్తుంది; తెలుగులో 'రెండు గ్లాసు' అంటాం కదా.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "indian-english",
      situation: {
        en: "On the train, the cold wind is coming in. Ask the passenger at the window to close it a little.",
        te: "రైల్లో చల్లగాలి లోపలికి వస్తోంది. కిటికీ దగ్గర ఉన్న ప్రయాణికులని దాన్ని కొంచెం మూయమని అడగండి.",
      },
      expected: [
        "Could you just close the window a little, please?",
        "Could you close the window a little, please?",
        "Excuse me, could you just close the window, please?",
      ],
      options: ["Could you just close the window a little, please?", "Could you once close the window a little, please?", "Close the window. It's cold."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "plural",
      situation: {
        en: "At a wedding lunch you are thirsty. Ask the man serving for some water, very politely.",
        te: "పెళ్ళి భోజనంలో మీకు దాహంగా ఉంది. వడ్డిస్తున్న ఆయన్ని కొంచెం నీళ్ళు ఇమ్మని చాలా మర్యాదగా అడగండి.",
      },
      expected: ["Excuse me, could I possibly have some water?", "Could I possibly have some water, please?", "Could I have some water, please?"],
      options: ["Excuse me, could I possibly have some water?", "Excuse me, could I possibly have some waters?", "Excuse me, give me water."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Switching seats on the train", te: "రైల్లో సీటు మార్చుకోవడం" },
    scene: {
      en: "On the train to Tirupati, your friend Sarala is not well. Salma, a fellow passenger, has the seat next to her.",
      te: "తిరుపతి వెళ్ళే రైల్లో మీ స్నేహితురాలు సరళ గారికి ఒంట్లో బాలేదు. ఆవిడ పక్క సీటు తోటి ప్రయాణికురాలు సల్మా గారిది.",
    },
    partner: { en: "Salma (a fellow passenger)", te: "సల్మా (తోటి ప్రయాణికురాలు)" },
    skills: [
      { id: "soft", label: { en: "Asking softly", te: "మెత్తగా అడగడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Yes? Did you say something?",
        te: "చెప్పండి? ఏమైనా అన్నారా?",
        hint: { en: "Say sorry for troubling her, and ask if she would mind switching seats.", te: "ఇబ్బంది పెడుతున్నందుకు sorry చెప్పి, సీటు మార్చుకుంటారా అని అడగండి." },
        replies: [
          { say: "Sorry to trouble you. Would you mind switching seats with me?", good: true, skill: "soft" },
          { say: "Sorry to trouble you. Would you mind to switch seats with me?", good: false, skill: "soft" },
        ],
      },
      {
        partner: "Switch seats? Why? What's wrong with my seat?",
        te: "సీటు మార్చుకోవాలా? ఎందుకు? నా సీటుకి ఏమైంది?",
        hint: { en: "Explain kindly: your friend is next to her, and your friend isn't well.", te: "మర్యాదగా చెప్పండి: మీ స్నేహితురాలు ఆవిడ పక్కనే ఉన్నారు, ఆవిడకి ఒంట్లో బాలేదు." },
        replies: [
          { say: "Nothing's wrong. My friend is next to you, and she isn't well.", good: true, skill: "polite" },
          {
            say: "Just do it. It's only one seat.",
            good: false,
            skill: "polite",
            react: { en: "Excuse me? There's no need to talk like that.", te: "ఏంటండీ? అలా మాట్లాడాల్సిన అవసరం లేదు." },
          },
        ],
      },
      {
        partner: "Oh, I see. Where is your seat?",
        te: "ఓ, అలాగా. మీ సీటు ఎక్కడ?",
        hint: { en: "Tell her your seat number, and say it is a window seat too.", te: "మీ సీటు నంబర్ చెప్పి, అది కూడా కిటికీ సీటే అని చెప్పండి." },
        replies: [
          { say: "It's seat number 24. It's a window seat too.", good: true, skill: "soft" },
          { say: "It's seat number 24. It's window seat too.", good: false, skill: "soft", fixIt: "article" },
        ],
      },
      {
        partner: "All right. Let me just get my bag.",
        te: "సరే. నా బ్యాగ్ తీసుకుంటాను.",
        hint: { en: "Thank her warmly.", te: "ఆవిడకి ఆప్యాయంగా థాంక్స్ చెప్పండి." },
        replies: [
          { say: "Thank you so much. That's very kind of you.", good: true, skill: "polite" },
          { say: "Thank you, that's really kind of you.", good: true, skill: "polite" },
          { say: "Thank you so much. That's very kind from you.", good: false, skill: "polite", fixIt: "preposition" },
        ],
      },
    ],
  },
};
