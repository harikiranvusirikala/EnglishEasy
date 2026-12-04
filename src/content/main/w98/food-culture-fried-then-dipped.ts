import type { Lesson } from "../../types";

/** Week 98, Day 3 (CURRICULUM §6): the steps of a famous sweet, in order, with the passive — First, the dough is made with maida and ghee. After that, the pieces are dipped in sugar syrup. */
export const day: Lesson = {
  id: "food-culture-fried-then-dipped",
  kind: "lesson",
  title: { en: "First Fried, Then Dipped", te: "ముందు వేయించి, తర్వాత పాకంలో" },
  subtitle: "first, then, after that, finally + is done",
  summary: {
    en: "Tell how Kakinada kaja is made, step by step: First, the dough is made with maida and ghee. After that, the pieces are dipped in sugar syrup.",
    te: "కాకినాడ కాజా ఎలా చేస్తారో వరుసగా చెప్పడం నేర్చుకుందాం: First, the dough is made with maida and ghee. After that, the pieces are dipped in sugar syrup.",
  },
  seo: {
    title: "How a Sweet Is Made in English for Telugu Speakers",
    description:
      "Say First, the dough is made and Then it is fried until golden. Simple lessons for Telugu speakers on describing how a famous sweet is made.",
  },
  pattern: [
    { text: "The pieces", role: "who" },
    { text: "are fried", role: "action" },
    { text: "in oil", role: "what" },
    { text: "until golden.", role: "when" },
  ],
  core: [
    { en: "How is Kakinada kaja made?", te: "కాకినాడ కాజాని ఎలా చేస్తారు?", extra: ["does"] },
    { en: "First, the dough is made with maida and ghee.", te: "ముందుగా మైదా, నెయ్యితో పిండి కలుపుతారు.", extra: ["make"] },
    { en: "Then it is rolled out and cut into small pieces.", te: "తర్వాత దాన్ని వత్తి, చిన్న ముక్కలుగా కోస్తారు.", extra: ["cutted"] },
    { en: "The pieces are fried in oil until golden.", te: "ఆ ముక్కల్ని బంగారు రంగు వచ్చే వరకు నూనెలో వేయిస్తారు.", extra: ["is"] },
    { en: "After that, they are dipped in sugar syrup.", te: "ఆ తర్వాత వాటిని పంచదార పాకంలో ముంచుతారు.", extra: ["on"] },
    { en: "Finally, they are left in the syrup to soak for a while.", te: "చివరగా వాటిని కాసేపు పాకంలోనే నాననిస్తారు.", extra: ["since"] },
    { en: "That's why Kakinada kaja is crisp outside and juicy inside.", te: "అందుకే కాకినాడ కాజా పైన కరకరలాడుతూ, లోపల పాకంతో జ్యూసీగా ఉంటుంది.", extra: ["are"] },
  ],
  key: [0, 1, 3, 4],
  tryToday: {
    en: "Think of a sweet from your town, and say two of its steps with First and Then.",
    te: "మీ ఊరి స్వీట్ ఒకటి గుర్తుచేసుకుని, అది చేసే రెండు స్టెప్స్‌ని First, Then తో ఇంగ్లీష్‌లో చెప్పండి.",
  },
  words: [
    { en: "dough", te: "కలిపిన పిండి ముద్ద" },
    { en: "sugar syrup", te: "పంచదార పాకం" },
    { en: "golden", te: "బంగారు రంగులో, ఎర్రగా (వేగిన)" },
    { en: "dip", te: "ముంచడం" },
    { en: "juicy", te: "లోపల రసంతో నిండిన" },
  ],
  grammar: ["passive-voice", "connectors", "prepositions"],
  topics: ["food", "travel", "people"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Steps in order", te: "వరుసగా స్టెప్స్" },
      body: {
        en: "Say each step with First, Then, After that and Finally. Who cooks is not important, so say is or are and the done form: is fried, are dipped.",
        te: "ప్రతి స్టెప్‌ని First, Then, After that, Finally తో చెప్పండి. ఎవరు వండారన్నది ముఖ్యం కాదు, అందుకే is, are తో fried, dipped అంటారు.",
      },
      bridge: {
        te: ["ఆ ముక్కల్ని", "నూనెలో", "బంగారు రంగు వచ్చే వరకు", "వేయిస్తారు"],
        en: [
          { text: "The pieces", role: "who" },
          { text: "are fried", role: "action" },
          { text: "in oil", role: "what" },
          { text: "until golden.", role: "when" },
        ],
      },
      examples: [
        { en: "First, the dough is made with maida and ghee.", te: "ముందుగా మైదా, నెయ్యితో పిండి కలుపుతారు." },
        { en: "Then it is rolled out and cut into small pieces.", te: "తర్వాత దాన్ని వత్తి, చిన్న ముక్కలుగా కోస్తారు." },
        { en: "Finally, they are left in the syrup to soak for a while.", te: "చివరగా వాటిని కాసేపు పాకంలోనే నాననిస్తారు." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Which step word?", te: "ఏ స్టెప్‌కి ఏ మాట?" },
      items: [
        {
          form: "First, …",
          useFor: { en: "The first step.", te: "మొదటి స్టెప్." },
          example: { en: "First, the dough is made with maida and ghee.", te: "ముందుగా మైదా, నెయ్యితో పిండి కలుపుతారు." },
        },
        {
          form: "Then, … After that, …",
          useFor: { en: "The steps in the middle.", te: "మధ్యలో వచ్చే స్టెప్స్." },
          example: { en: "After that, they are dipped in sugar syrup.", te: "ఆ తర్వాత వాటిని పంచదార పాకంలో ముంచుతారు." },
        },
        {
          form: "Finally, …",
          useFor: { en: "The last step.", te: "చివరి స్టెప్." },
          example: { en: "Finally, they are left in the syrup to soak for a while.", te: "చివరగా వాటిని కాసేపు పాకంలోనే నాననిస్తారు." },
        },
        {
          form: "until golden",
          useFor: { en: "How long a step goes on.", te: "ఒక స్టెప్ ఎంతసేపు చేయాలో." },
          example: { en: "The pieces are fried in oil until golden.", te: "ఆ ముక్కల్ని బంగారు రంగు వచ్చే వరకు నూనెలో వేయిస్తారు." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "be",
      wrong: "After that, the pieces dipped in sugar syrup.",
      right: "After that, the pieces are dipped in sugar syrup.",
      why: {
        en: "The pieces don't dip themselves, so the step needs are before dipped.",
        te: "ముక్కలు వాటంతట అవే మునగవు, అందుకే dipped కి ముందు are కావాలి.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "he-she-s",
      wrong: "The sweet shop near the bus stand make fresh kaja every morning.",
      right: "The sweet shop near the bus stand makes fresh kaja every morning.",
      why: {
        en: "One shop is like it, so make takes s, even with near the bus stand in between.",
        te: "ఒక్క షాప్ (it లాగా), అందుకే make కి s; మధ్యలో near the bus stand ఉన్నా మారదు.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "be",
      prompt: {
        en: "A visitor asks what happens to the kaja after it is fried. Tell her.",
        te: "కాజా వేయించిన తర్వాత ఏం చేస్తారని ఒక అతిథి అడుగుతున్నారు. ఆవిడకి చెప్పండి.",
      },
      options: ["After that, it is dipped in sugar syrup.", "After that, it dipped in sugar syrup.", "After that, it is dipping in sugar syrup."],
      answer: 0,
      why: {
        en: "Someone dips the kaja; it does nothing itself, so use is with dipped.",
        te: "కాజాని ఎవరో ముంచుతారు, అది తనంతట తాను ఏమీ చేయదు; అందుకే is తో dipped.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "First, the dough is ___ with maida and ghee.",
      te: "ముందుగా మైదా, నెయ్యితో పిండి కలుపుతారు.",
      options: ["made", "make", "making"],
      answer: 0,
      why: {
        en: "After is, a step that someone does takes its done form: made, fried, cut.",
        te: "is తర్వాత, ఎవరో చేసే పనికి done form వస్తుంది: made, fried, cut.",
      },
    },
    {
      id: "p3",
      type: "choose",
      prompt: {
        en: "You are telling a friend how kaja is made. Which sentence is the last step?",
        te: "కాజా ఎలా చేస్తారో స్నేహితులకి చెప్తున్నారు. చివరి స్టెప్ ఏ వాక్యం?",
      },
      options: [
        "Finally, they are left in the syrup to soak for a while.",
        "First, they are left in the syrup to soak for a while.",
        "Finally, they are leaving in the syrup to soak for a while.",
      ],
      answer: 0,
      why: {
        en: "Finally starts the last step, and are left shows that the cook leaves them there.",
        te: "Finally చివరి స్టెప్‌ని మొదలుపెడుతుంది; are left అంటే వండేవాళ్ళు వాటిని అక్కడ వదిలేస్తారు.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "preposition",
      sentence: "The pieces are fried on oil until golden.",
      wrongIndex: 4,
      fix: "The pieces are fried in oil until golden.",
      why: {
        en: "The food goes inside the oil, so English uses in, just like Telugu నూనెలో.",
        te: "ముక్కలు నూనె లోపలికి వెళ్తాయి, అందుకే in; తెలుగులో 'నూనెలో' లాగానే.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "be",
      situation: {
        en: "Your guest asks how long the pieces are fried. Tell her: until they turn golden.",
        te: "ముక్కల్ని ఎంతసేపు వేయిస్తారని మీ అతిథి అడుగుతున్నారు. బంగారు రంగు వచ్చే వరకు అని చెప్పండి.",
      },
      expected: ["They're fried until they turn golden.", "They are fried until golden.", "Until they turn golden."],
      options: ["They're fried until they turn golden.", "They fried until they turn golden.", "They're fried since they turn golden."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "article",
      situation: {
        en: "Your guest asks if the kaja is made at home. Say it is made fresh at the sweet shop every day.",
        te: "కాజాని ఇంట్లో చేస్తారా అని మీ అతిథి అడుగుతున్నారు. రోజూ స్వీట్ షాప్‌లో తాజాగా చేస్తారని చెప్పండి.",
      },
      expected: ["It's made fresh at the sweet shop every day.", "No, it's made at the sweet shop every day.", "The sweet shop makes it fresh every day."],
      options: ["It's made fresh at the sweet shop every day.", "It's made fresh at sweet shop every day.", "It made fresh at the sweet shop every day."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "At a famous sweet shop", te: "పేరున్న స్వీట్ షాప్‌లో" },
    scene: {
      en: "You are at a famous sweet shop in Kakinada with Anitha, a visitor from Bengaluru. She is looking at the trays of kaja.",
      te: "బెంగళూరు నుంచి వచ్చిన అనిత గారితో కలిసి కాకినాడలో ఒక పేరున్న స్వీట్ షాప్‌లో ఉన్నారు. ఆవిడ కాజా ట్రేలను చూస్తున్నారు.",
    },
    partner: { en: "Anitha (a visitor from Bengaluru)", te: "అనిత (బెంగళూరు నుంచి వచ్చిన అతిథి)" },
    skills: [
      { id: "steps", label: { en: "Telling the steps", te: "స్టెప్స్ వరుసగా చెప్పడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "These look lovely! How are they made?",
        te: "ఇవి భలే ఉన్నాయి! వీటిని ఎలా చేస్తారు?",
        hint: { en: "Tell her the first step.", te: "మొదటి స్టెప్ చెప్పండి." },
        replies: [
          { say: "First, the dough is made with maida and ghee.", good: true, skill: "steps" },
          { say: "First, the dough made with maida and ghee.", good: false, skill: "steps", fixIt: "be" },
        ],
      },
      {
        partner: "I see. And then?",
        te: "అలాగా. తర్వాత?",
        hint: { en: "Tell her the next two steps.", te: "తర్వాతి రెండు స్టెప్స్ చెప్పండి." },
        replies: [
          { say: "Then it's cut into pieces and fried until golden.", good: true, skill: "steps" },
          { say: "Then it's cutted into pieces and fried until golden.", good: false, skill: "steps" },
        ],
      },
      {
        partner: "But why is it so juicy inside?",
        te: "మరి లోపల అంత జ్యూసీగా ఎందుకు ఉంటుంది?",
        hint: { en: "Explain the syrup step.", te: "పాకం స్టెప్ గురించి వివరించండి." },
        replies: [
          { say: "After that, it's dipped in sugar syrup and left to soak.", good: true, skill: "steps" },
          {
            say: "Everyone knows that! It's dipped in syrup.",
            good: false,
            skill: "polite",
            react: { en: "Well, I'm from Bengaluru, so I didn't!", te: "అదేంటండీ, నేను బెంగళూరు నుంచి వచ్చాను, నాకు తెలీదు కదా!" },
          },
        ],
      },
      {
        partner: "Wonderful. I'll take a box for my friends. Thank you for explaining!",
        te: "అద్భుతం. నా స్నేహితుల కోసం ఒక బాక్స్ తీసుకుంటాను. వివరించినందుకు థాంక్స్!",
        hint: { en: "Say you were happy to help, and say when they taste best.", te: "సాయం చేయడం సంతోషం అని చెప్పి, అవి ఎప్పుడు బాగా రుచిగా ఉంటాయో చెప్పండి." },
        replies: [
          { say: "You're welcome. They taste best when they're fresh.", good: true, skill: "polite" },
          { say: "You're welcome. They are tasting best when fresh.", good: false, skill: "polite", fixIt: "state-ing" },
        ],
      },
    ],
  },
};
