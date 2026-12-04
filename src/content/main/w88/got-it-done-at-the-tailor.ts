import type { Lesson } from "../../types";

/** Week 88, Day 4 (CURRICULUM §6): the causative at the tailor, with by when and how much — I need to get this kurta shortened. Can I get these trousers altered by Saturday? */
export const day: Lesson = {
  id: "got-it-done-at-the-tailor",
  kind: "lesson",
  title: { en: "Getting It Altered", te: "ఆల్టర్ చేయించడం" },
  subtitle: "get it shortened, taken in, ready by Saturday",
  summary: {
    en: "Learn to tell the tailor what you need and by when: I need to get this kurta shortened. Can I get these trousers altered by Saturday?",
    te: "టైలర్‌కి ఏం కావాలో, ఎప్పటికి కావాలో చెప్పడం నేర్చుకుందాం: I need to get this kurta shortened. Can I get these trousers altered by Saturday?",
  },
  seo: {
    title: "Getting Clothes Altered at the Tailor in English for Telugu Speakers",
    description:
      "Say I need to get this kurta shortened and Can I get these trousers altered by Saturday? Simple lessons for Telugu speakers at the tailor.",
  },
  pattern: [
    { text: "I", role: "who" },
    { text: "need to get", role: "action" },
    { text: "this kurta shortened", role: "what" },
    { text: "by Friday", role: "when" },
  ],
  core: [
    { en: "I need to get this kurta shortened.", te: "ఈ కుర్తా పొట్టిగా చేయించుకోవాలి.", extra: ["short"] },
    { en: "Can I get these trousers altered by Saturday?", te: "శనివారానికల్లా ఈ ప్యాంట్ ఆల్టర్ చేయించుకోవచ్చా?", extra: ["this"] },
    { en: "I'd like to get this shirt taken in a little.", te: "ఈ షర్ట్ కొంచెం బిగుతుగా చేయించుకోవాలి.", extra: ["take"] },
    { en: "Can you have it ready by Friday evening?", te: "శుక్రవారం సాయంత్రానికల్లా రెడీ చేసి ఉంచుతారా?", extra: ["till"] },
    { en: "I got this kurta stitched here last month, and it fits perfectly.", te: "పోయిన నెల ఈ కుర్తా ఇక్కడే కుట్టించాను, సరిగ్గా సరిపోయింది.", extra: ["stitch"] },
    { en: "These trousers have been altered twice, but they're still too long.", te: "ఈ ప్యాంట్ రెండుసార్లు ఆల్టర్ చేశారు, అయినా ఇంకా పొడుగ్గానే ఉంది.", extra: ["has"] },
    { en: "I'm having two kurtas stitched for Ugadi.", te: "ఉగాదికి రెండు కుర్తాలు కుట్టిస్తున్నాను.", extra: ["kurta"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Pick one piece of clothing that needs a change. Say what you'd tell the tailor: I need to get this … shortened by Friday.",
    te: "మార్పు కావాల్సిన ఒక బట్ట ఎంచుకోండి. టైలర్‌కి ఏం చెప్తారో గట్టిగా చెప్పండి: I need to get this … shortened by Friday.",
  },
  words: [
    { en: "kurta", te: "కుర్తా" },
    { en: "shorten", te: "పొట్టిగా చేయడం" },
    { en: "trousers", te: "ప్యాంట్, ట్రౌజర్స్" },
    { en: "take in", te: "బిగుతుగా చేయడం, లోపలికి కుట్టడం" },
    { en: "let out", te: "వదులు చేయడం, లూజ్ చేయడం" },
  ],
  grammar: ["causative", "prepositions", "plurals-countable"],
  topics: ["shopping", "money", "time"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "At the tailor: get it altered", te: "టైలర్ దగ్గర: get it altered" },
      body: {
        en: "Tell the tailor what you need with get, the clothes and the past form: I need to get this kurta shortened. Add by and a day to say when you need it.",
        te: "టైలర్‌కి get, బట్ట, past form తో చెప్పండి: I need to get this kurta shortened. ఎప్పటికి కావాలో చెప్పడానికి by, తర్వాత రోజు.",
      },
      bridge: {
        te: ["శుక్రవారానికల్లా", "ఈ కుర్తా", "పొట్టిగా", "చేయించుకోవాలి"],
        en: [
          { text: "I", role: "who" },
          { text: "need to get", role: "action" },
          { text: "this kurta shortened", role: "what" },
          { text: "by Friday", role: "when" },
        ],
      },
      examples: [
        { en: "I need to get this kurta shortened.", te: "ఈ కుర్తా పొట్టిగా చేయించుకోవాలి." },
        { en: "Can I get these trousers altered by Saturday?", te: "శనివారానికల్లా ఈ ప్యాంట్ ఆల్టర్ చేయించుకోవచ్చా?" },
        { en: "I'd like to get this shirt taken in a little.", te: "ఈ షర్ట్ కొంచెం బిగుతుగా చేయించుకోవాలి." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Talking to the tailor", te: "టైలర్‌తో మాట్లాడటం" },
      items: [
        {
          form: "I need to get … shortened.",
          useFor: { en: "Say what you want done.", te: "ఏం చేయించాలో చెప్పడానికి." },
          example: { en: "I need to get this kurta shortened.", te: "ఈ కుర్తా పొట్టిగా చేయించుకోవాలి." },
        },
        {
          form: "Can I get … altered by …?",
          useFor: { en: "Ask if it can be done by a certain day.", te: "ఒక రోజులోపు అవుతుందా అని అడగడానికి." },
          example: { en: "Can I get these trousers altered by Saturday?", te: "శనివారానికల్లా ఈ ప్యాంట్ ఆల్టర్ చేయించుకోవచ్చా?" },
        },
        {
          form: "Can you have it ready by …?",
          useFor: { en: "Ask the tailor directly for a day.", te: "టైలర్‌ని నేరుగా ఒక రోజుకి అడగడానికి." },
          example: { en: "Can you have it ready by Friday evening?", te: "శుక్రవారం సాయంత్రానికల్లా రెడీ చేసి ఉంచుతారా?" },
        },
        {
          form: "I got … stitched here.",
          useFor: { en: "Talk about clothes made there before.", te: "ఇంతకుముందు అక్కడ కుట్టించిన బట్టల గురించి." },
          example: { en: "I got this kurta stitched here last month, and it fits perfectly.", te: "పోయిన నెల ఈ కుర్తా ఇక్కడే కుట్టించాను, సరిగ్గా సరిపోయింది." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "plural",
      wrong: "Can I get this trouser altered by Saturday?",
      right: "Can I get these trousers altered by Saturday?",
      why: {
        en: "Trousers always ends in s, so use these, even for one pair. Telugu ప్యాంట్ is one word, so we drop the s.",
        te: "trousers కి ఎప్పుడూ s ఉంటుంది, ఒక్క జత అయినా these వాడాలి. తెలుగులో 'ప్యాంట్' ఒక్క మాట కాబట్టి s వదిలేస్తాం.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "preposition",
      wrong: "Can you have it ready till Friday?",
      right: "Can you have it ready by Friday?",
      why: {
        en: "For the last day a job must be done, use by. Till means all the time up to then.",
        te: "పని ఏ రోజులోపు అవ్వాలో చెప్పడానికి by. till అంటే అప్పటివరకు ఆగకుండా అని.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "Your new shirt is too loose at the sides. What do you tell the tailor?",
        te: "మీ కొత్త షర్ట్ పక్కల దగ్గర బాగా లూజుగా ఉంది. టైలర్‌కి ఏం చెప్తారు?",
      },
      options: ["I'd like to get it taken in a little.", "I'd like to get it take in a little.", "I'd like to get it let out a little."],
      answer: 0,
      why: {
        en: "Take in makes clothes tighter and let out makes them looser; after get it, use the past form taken.",
        te: "take in అంటే బిగుతు చేయడం, let out అంటే వదులు చేయడం; get it తర్వాత past form taken వాడాలి.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      fixIt: "plural",
      sentence: "I'm having two ___ stitched for Ugadi.",
      te: "ఉగాదికి రెండు కుర్తాలు కుట్టిస్తున్నాను.",
      options: ["kurtas", "kurta", "a kurta"],
      answer: 0,
      why: {
        en: "After two, the word takes s, just as Telugu says కుర్తాలు for more than one.",
        te: "two తర్వాత s వస్తుంది; తెలుగులో కూడా ఒకటి కంటే ఎక్కువైతే 'కుర్తాలు' అంటాం కదా.",
      },
    },
    {
      id: "p3",
      type: "choose",
      prompt: {
        en: "The tailor says: It'll be ready by Friday. What does she mean?",
        te: "టైలర్ It'll be ready by Friday అన్నారు. ఆవిడ ఉద్దేశం ఏంటి?",
      },
      options: ["It will be ready on Friday at the latest.", "It will be ready only after Friday.", "The shop is open only till Friday."],
      answer: 0,
      why: {
        en: "By gives the last day; the work may even be ready a little earlier.",
        te: "by చివరి రోజుని చెప్తుంది; పని ఇంకా ముందే కూడా అయిపోవచ్చు.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      sentence: "I got this kurta stitch here last month.",
      wrongIndex: 4,
      fix: "I got this kurta stitched here last month.",
      why: {
        en: "After got and the clothes, the verb needs its past form, because the tailor did the stitching.",
        te: "got, బట్ట తర్వాత verb past form లో ఉండాలి, ఎందుకంటే కుట్టింది టైలర్.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "preposition",
      situation: {
        en: "Your trousers are too long. Ask the tailor if you can get them shortened by Saturday.",
        te: "మీ ప్యాంట్ బాగా పొడుగ్గా ఉంది. శనివారానికల్లా పొట్టిగా చేయించుకోవచ్చా అని టైలర్‌ని అడగండి.",
      },
      expected: ["Can I get these trousers shortened by Saturday?", "Could you shorten these trousers by Saturday?", "Can you shorten these trousers by Saturday?"],
      options: ["Can I get these trousers shortened by Saturday?", "Can I get these trousers shortened till Saturday?", "Can I get this trousers shortened by Saturday?"],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "he-she-s",
      situation: {
        en: "Praise the tailor's work: the kurta you got stitched here last month fits perfectly.",
        te: "టైలర్ పనిని మెచ్చుకోండి: పోయిన నెల ఇక్కడ కుట్టించిన కుర్తా సరిగ్గా సరిపోయింది.",
      },
      expected: ["I got this kurta stitched here last month, and it fits perfectly.", "The kurta I got stitched here fits perfectly.", "This kurta fits perfectly."],
      options: ["I got this kurta stitched here last month, and it fits perfectly.", "I got this kurta stitched here last month, and it fit perfectly.", "I got stitched this kurta here last month, and it fits perfectly."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "A shirt that is too loose", te: "బాగా లూజుగా ఉన్న షర్ట్" },
    scene: {
      en: "You bought a new shirt for a function, but it is too loose. You take it to Salma's tailoring shop in Nellore.",
      te: "ఒక ఫంక్షన్ కోసం కొత్త షర్ట్ కొన్నారు, కానీ అది బాగా లూజుగా ఉంది. నెల్లూరులో సల్మా గారి టైలరింగ్ షాప్‌కి తీసుకెళ్ళారు.",
    },
    partner: { en: "Salma (tailor)", te: "సల్మా (టైలర్)" },
    voice: "a",
    skills: [
      { id: "tailor", label: { en: "Asking for alterations", te: "ఆల్టరేషన్ అడగడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Good evening. What can I do for you?",
        te: "గుడ్ ఈవెనింగ్. చెప్పండి, ఏం కావాలి?",
        hint: { en: "Greet her. Say you want this shirt taken in, because it is too loose.", te: "నమస్కారం చెప్పండి. షర్ట్ బాగా లూజుగా ఉంది, బిగుతుగా చేయించుకోవాలని చెప్పండి." },
        replies: [
          { say: "Good evening. I'd like to get this shirt taken in. It's too loose.", good: true, skill: "tailor" },
          { say: "Good evening. I want this shirt to take in. It's too loose.", good: false, skill: "tailor" },
        ],
      },
      {
        partner: "Let me see. Yes, I can take it in at the sides.",
        te: "చూడనివ్వండి. అవును, పక్కల దగ్గర లోపలికి కుట్టొచ్చు.",
        hint: { en: "Ask her to shorten the sleeves a little too.", te: "చేతులు కూడా కొంచెం పొట్టిగా చేయమని అడగండి." },
        replies: [
          { say: "Could you shorten the sleeves a little too?", good: true, skill: "tailor" },
          { say: "Could you short the sleeves a little too?", good: false, skill: "tailor" },
        ],
      },
      {
        partner: "Sure. It'll be ready next Wednesday.",
        te: "సరేనండీ. వచ్చే బుధవారానికి రెడీ అవుతుంది.",
        hint: { en: "Say you need it for a function, and ask politely for Saturday.", te: "ఫంక్షన్‌కి కావాలని చెప్పి, శనివారానికల్లా ఇస్తారా అని మర్యాదగా అడగండి." },
        replies: [
          { say: "I need it for a function. Can you have it ready by Saturday?", good: true, skill: "tailor" },
          { say: "I need it for a function. Can you have it ready till Saturday?", good: false, skill: "tailor", fixIt: "preposition" },
          {
            say: "Wednesday? That's too late. Other tailors do it in one day!",
            good: false,
            skill: "polite",
            react: { en: "Every tailor is busy before Ugadi, you know. Let me see what I can do.", te: "ఉగాది ముందు టైలర్లందరూ బిజీనే అండీ. ఏం చేయగలనో చూస్తాను." },
          },
        ],
      },
      {
        partner: "All right, Saturday after five. That will be 150 rupees.",
        te: "సరే, శనివారం ఐదు తర్వాత. 150 రూపాయలు అవుతుంది.",
        hint: { en: "Agree, thank her, and say when you will come.", te: "ఒప్పుకుని, థాంక్స్ చెప్పి, ఎప్పుడు వస్తారో చెప్పండి." },
        replies: [
          { say: "That's fine. Thank you. I'll come on Saturday after five.", good: true, skill: "polite" },
          { say: "That's fine. Thank you. I'll coming on Saturday after five.", good: false, skill: "polite" },
        ],
      },
    ],
  },
};
