import type { Lesson } from "../../types";

/** Week 113, Day 2 (CURRICULUM §6): z against s and j — Please write zero, not the letter O. These shoes are a size too big; do you have size nine? */
export const day: Lesson = {
  id: "clear-speech-zero-and-size",
  kind: "lesson",
  title: { en: "Zero, Size, Prize", te: "z సౌండ్" },
  subtitle: "z, not s or j",
  summary: {
    en: "Say z clearly, not as s or j: Please write zero, not the letter O. These shoes are a size too big. Do you have size nine?",
    te: "z ని s లాగా, j లాగా కాకుండా స్పష్టంగా పలకడం నేర్చుకుందాం: Please write zero, not the letter O. These shoes are a size too big. Do you have size nine?",
  },
  seo: {
    title: "The Z Sound in English for Telugu Speakers",
    description: "Say zero, size and prize clearly, not jero or price. Simple lessons for Telugu speakers on the z sound, for shops and helplines.",
  },
  pattern: [
    { text: "These shoes", role: "who" },
    { text: "are", role: "action" },
    { text: "a size too big", role: "what" },
  ],
  core: [
    { en: "Please write zero, not the letter O.", te: "అక్షరం O కాదు, సున్నా రాయండి.", extra: ["writes"] },
    { en: "These shoes are a size too big.", te: "ఈ షూస్ ఒక సైజ్ పెద్దగా ఉన్నాయి.", extra: ["is"] },
    { en: "Do you have size nine?", te: "మీ దగ్గర సైజ్ తొమ్మిది ఉందా?", extra: ["Are"] },
    { en: "My account number has two zeros.", te: "నా account number లో రెండు సున్నాలు ఉన్నాయి.", extra: ["zero"] },
    { en: "The prize was a set of six glasses.", te: "బహుమతిగా ఆరు గ్లాసుల సెట్ ఇచ్చారు.", extra: ["price"] },
    { en: "Is it zero or the letter O?", te: "అది సున్నానా, అక్షరం O నా?", extra: ["Does"] },
    { en: "Please exchange them for a smaller size.", te: "వీటిని మార్చి చిన్న సైజ్ ఇవ్వండి.", extra: ["small"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Read out one number with a zero from a bill or a card. Say zero with a buzz, and check your own shoe size.",
    te: "ఏదైనా బిల్లు లేదా card మీద సున్నా ఉన్న ఒక నంబర్‌ని పైకి చదవండి. zero ని జుమ్మనే buzz తో అనండి; మీ shoe size ఎంతో కూడా చూసుకోండి.",
  },
  words: [
    { en: "buzz", te: "జుమ్మనే శబ్దం (z లో లాగా)" },
    { en: "hiss", te: "స్స్ అనే శబ్దం (s లో లాగా)" },
    { en: "letter O", te: "అక్షరం O" },
    { en: "shoe size", te: "చెప్పుల, షూస్ సైజ్" },
    { en: "size chart", te: "సైజుల పట్టిక" },
  ],
  grammar: ["pronunciation", "plurals-countable", "am-is-are"],
  topics: ["shopping", "phone", "bank"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "z buzzes; s hisses", te: "z జుమ్మంటుంది, s స్స్ అంటుంది" },
      body: {
        en: "Telugu has no z, so zero becomes jero and size sounds like sice. Say s, keep your tongue there, and add your voice: a buzz like a bee. That is z.",
        te: "తెలుగులో z లేదు, అందుకే zero 'జీరో' గా, size 'సైస్' గా వస్తాయి. s అంటూ నాలుక అక్కడే ఉంచి గొంతు కలపండి: తేనెటీగ లాగా జుమ్మని వస్తుంది, అదే z.",
      },
      bridge: {
        te: ["ఈ షూస్", "ఒక సైజ్ పెద్దగా", "ఉన్నాయి"],
        en: [
          { text: "These shoes", role: "who" },
          { text: "are", role: "action" },
          { text: "a size too big", role: "what" },
        ],
      },
      examples: [
        { en: "These shoes are a size too big.", te: "ఈ షూస్ ఒక సైజ్ పెద్దగా ఉన్నాయి." },
        { en: "Please write zero, not the letter O.", te: "అక్షరం O కాదు, సున్నా రాయండి." },
        { en: "Do you have size nine?", te: "మీ దగ్గర సైజ్ తొమ్మిది ఉందా?" },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "z, s or j?", te: "z ఆ, s ఆ, j ఆ?" },
      items: [
        {
          form: "z: zero, size, prize, zoo",
          useFor: { en: "Tongue as for s, voice on: a buzz.", te: "నాలుక s కి లాగే, గొంతు కలిపి: జుమ్మని." },
          example: { en: "My account number has two zeros.", te: "నా account number లో రెండు సున్నాలు ఉన్నాయి." },
        },
        {
          form: "s: price, rice, bus",
          useFor: { en: "No voice: a hiss, like air from a tyre.", te: "గొంతు లేదు: టైర్ నుంచి గాలి వచ్చినట్టు స్స్ అని." },
          example: { en: "What is the price of this pair?", te: "ఈ జత ధర ఎంత?" },
        },
        {
          form: "j: jam, juice, June",
          useFor: { en: "The tongue touches the top, then lets go. Never use it for zero.", te: "నాలుక పైకి తాకి వదులుతుంది. zero కి ఇది ఎప్పుడూ వాడకండి." },
          example: { en: "The shop gives free juice in June.", te: "జూన్‌లో ఆ షాప్‌లో జ్యూస్ ఫ్రీగా ఇస్తారు." },
        },
        {
          form: "s that buzzes: shoes, sizes",
          useFor: { en: "Often an s at the end buzzes like z too.", te: "చివర వచ్చే s కూడా చాలాసార్లు z లాగా జుమ్మంటుంది." },
          example: { en: "Please exchange them for a smaller size.", te: "వీటిని మార్చి చిన్న సైజ్ ఇవ్వండి." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      wrong: "Please write jero, not the letter O.",
      right: "Please write zero, not the letter O.",
      why: {
        en: "Jero is not a word, and people may hear hero. Put your tongue as for s, and turn your voice on.",
        te: "jero అనే పదం లేదు; వినేవాళ్ళకి hero లా వినిపించొచ్చు. s కి లాగా నాలుక పెట్టి గొంతు కలపండి.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "indian-english",
      wrong: "Please do the needful and exchange them.",
      right: "Please exchange them for a smaller size.",
      why: {
        en: "Do the needful is old office English, and people outside India may not follow it. Say exactly what you want.",
        te: "do the needful పాత ఆఫీస్ ఇంగ్లీష్; బయటివాళ్ళకి అర్థం కాకపోవచ్చు. మీకు ఏం కావాలో సూటిగా చెప్పండి.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: { en: "Which word ends with a buzz, like a bee?", te: "ఏ పదం తేనెటీగ లాగా జుమ్మనే sound తో ముగుస్తుంది?" },
      options: ["prize", "price", "rice"],
      answer: 0,
      why: {
        en: "Prize ends with z, so your voice buzzes. Price and rice end with a quiet hiss.",
        te: "prize చివర z, అందుకే గొంతు జుమ్మంటుంది. price, rice చివర గొంతు లేని స్స్.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      fixIt: "preposition",
      sentence: "Can I exchange these shoes ___ a smaller size?",
      te: "ఈ షూస్ మార్చి చిన్న సైజ్ తీసుకోవచ్చా?",
      options: ["for", "with", "to"],
      answer: 0,
      why: {
        en: "You exchange one thing for another. Telugu తో makes people say with here.",
        te: "ఒకటి ఇచ్చి ఇంకోటి తీసుకుంటే for. తెలుగు 'తో' వల్ల ఇక్కడ with అనేస్తాం.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "be",
      prompt: {
        en: "The shoes you ordered on the helpline are too big. Tell the agent.",
        te: "హెల్ప్‌లైన్‌లో ఆర్డర్ చేసిన షూస్ పెద్దవి వచ్చాయి. ఏజెంట్‌కి చెప్పండి.",
      },
      options: ["These shoes are a size too big.", "These shoes a size too big.", "These shoes is a size too big."],
      answer: 0,
      why: {
        en: "Shoes are more than one, so they take are. Telugu needs no word for are, so it slips out.",
        te: "shoes ఒకటి కంటే ఎక్కువ, అందుకే are. తెలుగులో are లాంటి పదం అక్కర్లేదు, అందుకే వదిలేస్తాం.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "plural",
      sentence: "My account number has two zero after the five.",
      wrongIndex: 5,
      fix: "My account number has two zeros after the five.",
      why: {
        en: "After two, the word takes s, so it is zeros. Telugu often drops the plural, as in రెండు కిలో.",
        te: "two తర్వాత పదానికి s కావాలి, అందుకే zeros. తెలుగులో 'రెండు కిలో' లాగా బహువచనం వదిలేస్తాం.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "question",
      situation: {
        en: "The agent reads your number with an O in it. Check if it is zero.",
        te: "ఏజెంట్ మీ నంబర్‌లో O అని చదివారు. అది సున్నానా అని అడిగి నిర్ధారించుకోండి.",
      },
      expected: ["Is it zero or the letter O?", "Sorry, is that zero?", "Do you mean zero?"],
      options: ["Is it zero or the letter O?", "It is zero or the letter O?", "Zero or letter O it is?"],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "article",
      situation: {
        en: "Ask the shop for the same shoes, one size smaller.",
        te: "అవే షూస్ ఒక సైజ్ చిన్నవి ఉన్నాయా అని షాప్ వాళ్ళని అడగండి.",
      },
      expected: ["Do you have these in a smaller size?", "Do you have these one size smaller?", "Do you have the same shoes in a smaller size?"],
      options: ["Do you have these in a smaller size?", "Do you have these in smaller size?", "You have these in a smaller size?"],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Shoes on the helpline", te: "హెల్ప్‌లైన్‌లో షూస్ ఆర్డర్" },
    scene: {
      en: "You call a shoe shop's helpline to order walking shoes. Swapna takes your order.",
      te: "వాకింగ్ షూస్ ఆర్డర్ చేయడానికి ఒక షూ షాప్ హెల్ప్‌లైన్‌కి ఫోన్ చేశారు. స్వప్న గారు మీ ఆర్డర్ తీసుకుంటున్నారు.",
    },
    partner: { en: "Swapna (helpline agent)", te: "స్వప్న (హెల్ప్‌లైన్ ఏజెంట్)" },
    skills: [
      { id: "clear", label: { en: "A clear z", te: "స్పష్టమైన z" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Good morning, Sri Lakshmi Footwear. How can I help you?",
        te: "గుడ్ మార్నింగ్, శ్రీ లక్ష్మి ఫుట్‌వేర్. చెప్పండి, ఏం కావాలి?",
        hint: { en: "Greet her, and say you would like to order the black walking shoes.", te: "నమస్కారం చెప్పి, నల్ల వాకింగ్ షూస్ ఆర్డర్ చేయాలని చెప్పండి." },
        replies: [
          { say: "Good morning. I'd like to order the black walking shoes, please.", good: true, skill: "polite" },
          {
            say: "Hello. Send me the black shoes, fast.",
            good: false,
            skill: "polite",
            react: { en: "Sure, but I need a few details first.", te: "సరే అండీ, కానీ ముందు కొన్ని వివరాలు కావాలి." },
          },
        ],
      },
      {
        partner: "Sure. What size do you wear? You can check our size chart too.",
        te: "సరే. మీరు ఏ సైజ్ వేసుకుంటారు? మా size chart కూడా చూడొచ్చు.",
        hint: { en: "Give your size clearly, with a buzz on size. Use your own size, or say nine.", te: "మీ సైజ్ స్పష్టంగా, size లో buzz తో చెప్పండి. మీ సొంత సైజ్ చెప్పండి, లేదా తొమ్మిది అనండి." },
        replies: [
          { say: "I usually wear size nine.", good: true, skill: "clear" },
          { say: "I am usually wearing size nine.", good: false, skill: "clear", fixIt: "state-ing" },
        ],
      },
      {
        partner: "Size nine. And which colour, black or brown?",
        te: "సైజ్ తొమ్మిది. రంగు ఏది, నలుపా, బ్రౌనా?",
        hint: { en: "Say black, and ask if you can exchange them if they don't fit.", te: "నలుపు అని చెప్పి, సరిపోకపోతే మార్చుకోవచ్చా అని అడగండి." },
        replies: [
          { say: "Black, please. Can I exchange them if they don't fit?", good: true, skill: "polite" },
          { say: "Black, please. If they don't fit, I can exchange?", good: false, skill: "polite", fixIt: "question" },
        ],
      },
      {
        partner: "Yes, within ten days. Your order number is Z for zebra, four, zero, nine.",
        te: "అవును, పది రోజుల్లోపు. మీ ఆర్డర్ నంబర్ Z for zebra, నాలుగు, సున్నా, తొమ్మిది.",
        hint: { en: "Read the order number back to check it, and thank her.", te: "ఆర్డర్ నంబర్‌ని మళ్ళీ చదివి నిర్ధారించుకుని, థాంక్స్ చెప్పండి." },
        replies: [
          { say: "Z for zebra, four, zero, nine. Thank you very much.", good: true, skill: "clear" },
          { say: "Z for zebra, four, nine, zero. Thank you very much.", good: false, skill: "clear" },
        ],
      },
    ],
  },
};
