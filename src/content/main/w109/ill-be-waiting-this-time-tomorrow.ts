import type { Lesson } from "../../types";

/** Week 109, Day 2 (CURRICULUM §6): future continuous with this time tomorrow and at ten tonight — This time tomorrow, I'll be travelling to Tirupati. */
export const day: Lesson = {
  id: "ill-be-waiting-this-time-tomorrow",
  kind: "lesson",
  title: { en: "This Time Tomorrow", te: "రేపు ఈ టైమ్‌కి" },
  subtitle: "this time tomorrow, at ten tonight",
  summary: {
    en: "Say what you'll be doing at a time in the future: This time tomorrow, I'll be travelling to Tirupati.",
    te: "భవిష్యత్తులో ఒక టైమ్‌కి మీరు ఏం చేస్తూ ఉంటారో చెప్పడం నేర్చుకుందాం: This time tomorrow, I'll be travelling to Tirupati.",
  },
  seo: {
    title: "This Time Tomorrow, I'll Be Travelling in English for Telugu Speakers",
    description:
      "Say This time tomorrow, I'll be travelling to Tirupati and ask a neighbour to check on the house. Simple lessons for Telugu speakers.",
  },
  pattern: [
    { text: "This time tomorrow,", role: "when" },
    { text: "I", role: "who" },
    { text: "will be travelling", role: "action" },
    { text: "to Tirupati", role: "what" },
  ],
  core: [
    { en: "This time tomorrow, I'll be travelling to Tirupati.", te: "రేపు ఈ టైమ్‌కి నేను తిరుపతికి ప్రయాణం చేస్తూ ఉంటాను.", extra: ["travel"] },
    { en: "At ten tonight, I'll be sleeping on the train.", te: "ఈ రాత్రి పది గంటలకి నేను train లో నిద్రపోతూ ఉంటాను.", extra: ["sleep"] },
    { en: "At ten, we'll be crossing the Godavari bridge.", te: "పది గంటలకి మేము గోదావరి బ్రిడ్జి దాటుతూ ఉంటాం.", extra: ["cross"] },
    { en: "I'll be away for three days, from Friday to Sunday.", te: "శుక్రవారం నుంచి ఆదివారం వరకు, మూడు రోజులు నేను ఊర్లో ఉండను.", extra: ["since"] },
    { en: "On Saturday morning, we'll be standing in the darshan queue.", te: "శనివారం పొద్దున మేము దర్శనం queue లో నిలబడి ఉంటాం.", extra: ["stand"] },
    { en: "Could you check on the house while I'm away?", te: "నేను ఊర్లో లేనప్పుడు కొంచెం ఇంటిని చూస్తూ ఉంటారా?", extra: ["will"] },
    { en: "My friend Satish is going to water the plants on Saturday.", te: "శనివారం నా స్నేహితుడు సతీష్ గారు వచ్చి మొక్కలకి నీళ్ళు పోస్తారు.", extra: ["waters"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Tell a friend or neighbour what you'll be doing at ten tonight: At ten, I'll be watching the news.",
    te: "ఈ రాత్రి పది గంటలకి మీరు ఏం చేస్తూ ఉంటారో ఒక స్నేహితులకో, పక్కింటివాళ్ళకో చెప్పండి: At ten, I'll be watching the news.",
  },
  words: [
    { en: "this time tomorrow", te: "రేపు ఈ టైమ్‌కి" },
    { en: "on board", te: "train, bus, flight లోపల ఎక్కి" },
    { en: "in the middle of", te: "ఏదో పని మధ్యలో" },
    { en: "check on", te: "అప్పుడప్పుడు వెళ్ళి చూడటం" },
    { en: "suitcase", te: "సూట్‌కేస్, పెట్టె" },
  ],
  grammar: ["future-continuous-perfect", "going-to", "prepositions"],
  topics: ["travel", "neighbours", "time"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "A time first, then will be + -ing", te: "ముందు టైమ్, తర్వాత will be + -ing" },
      body: {
        en: "Say a time, then will be + -ing: what you will be in the middle of at that time. It starts before that time and goes on after it.",
        te: "ముందు టైమ్ చెప్పి, తర్వాత will be + -ing: ఆ టైమ్‌కి మీరు చేస్తూ ఉండే పని. అది ఆ టైమ్ కంటే ముందే మొదలై, తర్వాత కూడా సాగుతుంది.",
      },
      bridge: {
        te: ["రేపు ఈ టైమ్‌కి", "నేను", "తిరుపతికి", "ప్రయాణం చేస్తూ ఉంటాను"],
        en: [
          { text: "This time tomorrow,", role: "when" },
          { text: "I", role: "who" },
          { text: "will be travelling", role: "action" },
          { text: "to Tirupati", role: "what" },
        ],
      },
      examples: [
        { en: "This time tomorrow, I'll be travelling to Tirupati.", te: "రేపు ఈ టైమ్‌కి నేను తిరుపతికి ప్రయాణం చేస్తూ ఉంటాను." },
        { en: "At ten, we'll be crossing the Godavari bridge.", te: "పది గంటలకి మేము గోదావరి బ్రిడ్జి దాటుతూ ఉంటాం." },
        { en: "On Saturday morning, we'll be standing in the darshan queue.", te: "శనివారం పొద్దున మేము దర్శనం queue లో నిలబడి ఉంటాం." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Times that go with will be + -ing", te: "will be + -ing తో వచ్చే టైమ్‌లు" },
      items: [
        {
          form: "this time tomorrow",
          useFor: { en: "The same hour as now, but tomorrow.", te: "ఇప్పుడు ఉన్న ఇదే టైమ్, కానీ రేపు." },
          example: { en: "This time tomorrow, I'll be travelling to Tirupati.", te: "రేపు ఈ టైమ్‌కి నేను తిరుపతికి ప్రయాణం చేస్తూ ఉంటాను." },
        },
        {
          form: "at ten tonight",
          useFor: { en: "One clock time later today.", te: "ఈ రోజే తర్వాత ఒక టైమ్." },
          example: { en: "At ten tonight, I'll be sleeping on the train.", te: "ఈ రాత్రి పది గంటలకి నేను train లో నిద్రపోతూ ఉంటాను." },
        },
        {
          form: "on Saturday morning",
          useFor: { en: "A part of a day later in the week.", te: "వారంలో తర్వాత ఒక రోజులో ఒక పూట." },
          example: { en: "On Saturday morning, we'll be standing in the darshan queue.", te: "శనివారం పొద్దున మేము దర్శనం queue లో నిలబడి ఉంటాం." },
        },
        {
          form: "while I'm away (no will)",
          useFor: { en: "After while or when, use the present, not will.", te: "while, when తర్వాత will రాదు; present వాడాలి." },
          example: { en: "Could you check on the house while I'm away?", te: "నేను ఊర్లో లేనప్పుడు కొంచెం ఇంటిని చూస్తూ ఉంటారా?" },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "indian-english",
      wrong: "I'll be out of station from Friday.",
      right: "I'll be out of town from Friday.",
      why: {
        en: "Out of station is old office English in India; others say out of town or away.",
        te: "out of station అనేది మన దగ్గర పాత office మాట; బయటివాళ్ళు out of town లేదా away అంటారు.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "preposition",
      wrong: "The train reaches to Tirupati at six.",
      right: "The train reaches Tirupati at six.",
      why: {
        en: "Reach takes no to after it; Telugu తిరుపతికి makes people add to.",
        te: "reach తర్వాత to రాదు; తెలుగులో 'తిరుపతికి' అనడం వల్ల to కలిపేస్తాం.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "be",
      prompt: {
        en: "Your neighbour asks: Can I call you at ten tonight? You'll be asleep on the train then. What do you say?",
        te: "పక్కింటివారు 'ఈ రాత్రి పదింటికి ఫోన్ చేయొచ్చా?' అని అడిగారు. ఆ టైమ్‌కి మీరు train లో నిద్రపోతూ ఉంటారు. ఏమంటారు?",
      },
      options: ["Sorry, at ten I'll be sleeping on the train.", "Sorry, at ten I'll sleeping on the train.", "Sorry, at ten I slept on the train."],
      answer: 0,
      why: {
        en: "At ten you will be in the middle of sleeping, so use will be + -ing; slept is the past.",
        te: "పదింటికి మీరు నిద్ర మధ్యలో ఉంటారు, అందుకే will be + -ing; slept గతం.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "Could you check on the house while I ___ away?",
      te: "నేను ఊర్లో లేనప్పుడు కొంచెం ఇంటిని చూస్తూ ఉంటారా?",
      options: ["am", "will be", "will"],
      answer: 0,
      why: {
        en: "After while, English uses the present for the future, just as Telugu లేనప్పుడు has no will.",
        te: "while తర్వాత భవిష్యత్తు గురించి అయినా present వాడతాం; తెలుగులో 'లేనప్పుడు' లో కూడా will లేదు.",
      },
    },
    {
      id: "p3",
      type: "choose",
      prompt: {
        en: "Sita says: This time next week, I'll be visiting my sister in Pune. What does she mean?",
        te: "సీత గారు 'This time next week, I'll be visiting my sister in Pune' అన్నారు. ఆవిడ ఉద్దేశం ఏంటి?",
      },
      options: [
        "Next week, at this hour, she will be with her sister.",
        "She is with her sister in Pune right now.",
        "She visited her sister in Pune last week.",
      ],
      answer: 0,
      why: {
        en: "This time next week points to the same hour a week later, and the -ing shows the visit going on.",
        te: "This time next week అంటే వచ్చే వారం ఇదే టైమ్; -ing ఆ టైమ్‌కి ఆ పని జరుగుతూ ఉంటుందని చూపిస్తుంది.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "he-she-s",
      sentence: "Our train leave Visakhapatnam at six in the evening.",
      wrongIndex: 2,
      fix: "Our train leaves Visakhapatnam at six in the evening.",
      why: {
        en: "One train is like it, so the verb takes s; timetables use the present simple.",
        te: "ఒక్క train (it లాగా), అందుకే verb కి s; timetable టైమ్‌లకి present simple వాడతాం.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "preposition",
      situation: {
        en: "A friend invites you to a function on Saturday morning. You'll be in the darshan queue then. Say sorry and why.",
        te: "ఒక స్నేహితులు శనివారం పొద్దున ఫంక్షన్‌కి పిలిచారు. ఆ టైమ్‌కి మీరు దర్శనం queue లో ఉంటారు. సారీ చెప్పి, కారణం చెప్పండి.",
      },
      expected: [
        "Sorry, on Saturday morning I'll be standing in the darshan queue.",
        "Sorry, I'll be in Tirupati on Saturday.",
        "Sorry, I'll be travelling on Saturday.",
      ],
      options: [
        "Sorry, on Saturday morning I'll be standing in the darshan queue.",
        "Sorry, in Saturday morning I'll be standing in the darshan queue.",
        "Sorry, on Saturday morning I'll be stand in the darshan queue.",
      ],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      situation: {
        en: "Ask your neighbour Rahim politely to look at your house now and then while you're away.",
        te: "మీరు ఊర్లో లేనప్పుడు అప్పుడప్పుడు మీ ఇంటిని చూడమని పక్కింటి రహీమ్ గారిని మర్యాదగా అడగండి.",
      },
      expected: [
        "Could you check on the house while I'm away?",
        "Could you keep an eye on the house while I'm away?",
        "Could you please check on my house while I'm away?",
      ],
      options: [
        "Could you check on the house while I'm away?",
        "Could you check on the house while I will be away?",
        "You check on the house while I'm away.",
      ],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Telling a neighbour your travel plans", te: "ప్రయాణం గురించి పక్కింటివారికి చెప్పడం" },
    scene: {
      en: "You are going to Tirupati tomorrow. Your neighbour Grace sees your suitcase near the door.",
      te: "మీరు రేపు తిరుపతి వెళ్తున్నారు. పక్కింటి గ్రేస్ గారు తలుపు దగ్గర మీ suitcase చూశారు.",
    },
    partner: { en: "Grace (a neighbour)", te: "గ్రేస్ (పక్కింటివారు)" },
    skills: [
      { id: "future", label: { en: "Talking about your plans", te: "మీ ప్లాన్ల గురించి చెప్పడం" } },
      { id: "polite", label: { en: "Asking a favour kindly", te: "మర్యాదగా సాయం అడగడం" } },
    ],
    turns: [
      {
        partner: "Hello! I saw your suitcase near the door. Are you going somewhere?",
        te: "హలో! తలుపు దగ్గర మీ suitcase చూశాను. ఎక్కడికైనా వెళ్తున్నారా?",
        hint: { en: "Say yes, and say what you'll be doing this time tomorrow.", te: "అవును అని చెప్పి, రేపు ఈ టైమ్‌కి ఏం చేస్తూ ఉంటారో చెప్పండి." },
        replies: [
          { say: "Yes, Grace. This time tomorrow, I'll be travelling to Tirupati.", good: true, skill: "future" },
          { say: "Yes, Grace. I'll be out of station from tomorrow.", good: false, skill: "future", fixIt: "indian-english" },
        ],
      },
      {
        partner: "How nice! When will you be back?",
        te: "ఎంత బాగుంది! మళ్ళీ ఎప్పుడు వస్తారు?",
        hint: { en: "Say how long you'll be away, and which day you'll return.", te: "ఎన్ని రోజులు ఊర్లో ఉండరో, ఏ రోజు తిరిగి వస్తారో చెప్పండి." },
        replies: [
          { say: "I'll be away for three days. I'll be back on Sunday night.", good: true, skill: "future" },
          { say: "I'll be away since three days. I'll be back on Sunday night.", good: false, skill: "future" },
        ],
      },
      {
        partner: "Don't worry about the house. Is there anything I can do?",
        te: "ఇంటి గురించి బాధపడకండి. నేను ఏమైనా చేయాలా?",
        hint: { en: "Ask her politely to look at the house now and then.", te: "అప్పుడప్పుడు ఇంటిని చూడమని ఆవిడని మర్యాదగా అడగండి." },
        replies: [
          { say: "Could you check on the house now and then while I'm away?", good: true, skill: "polite" },
          { say: "Could you keep an eye on the house, please?", good: true, skill: "polite" },
          {
            say: "Yes. Watch my house every day. Don't forget!",
            good: false,
            skill: "polite",
            react: { en: "Every day? I'll try, but I have my own work too.", te: "రోజూనా? ప్రయత్నిస్తాను, కానీ నాకూ నా పనులు ఉంటాయి కదండీ." },
          },
        ],
      },
      {
        partner: "Of course. Send me a message once you're on board. Have a good darshan!",
        te: "తప్పకుండా. train ఎక్కగానే నాకు ఒక మెసేజ్ పెట్టండి. దర్శనం బాగా జరగాలి!",
        hint: { en: "Thank her, and offer to bring her some prasadam.", te: "థాంక్స్ చెప్పి, ఆవిడకి ప్రసాదం తెస్తానని చెప్పండి." },
        replies: [
          { say: "Thank you so much, Grace. I'll bring you some prasadam.", good: true, skill: "polite" },
          { say: "Thank you so much, Grace. I'll bring you some prasadams.", good: false, skill: "polite", fixIt: "plural" },
        ],
      },
    ],
  },
};
