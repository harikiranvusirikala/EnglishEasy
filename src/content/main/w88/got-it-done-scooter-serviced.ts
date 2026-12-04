import type { Lesson } from "../../types";

/** Week 88, Day 1 (CURRICULUM §6): get + thing + past form, in the past — I got my scooter serviced last week. Where did you get your watch repaired? */
export const day: Lesson = {
  id: "got-it-done-scooter-serviced",
  kind: "lesson",
  title: { en: "I Got My Scooter Serviced", te: "స్కూటర్ సర్వీస్ చేయించాను" },
  subtitle: "got + thing + serviced, repaired, changed",
  summary: {
    en: "Learn to say what someone else did for you: I got my scooter serviced last week. Where did you get your watch repaired?",
    te: "వేరేవాళ్ళు మీ కోసం చేసిన పని చెప్పడం నేర్చుకుందాం: I got my scooter serviced last week. Where did you get your watch repaired?",
  },
  seo: {
    title: "I Got My Scooter Serviced: Get Something Done in English for Telugu Speakers",
    description:
      "Say I got my scooter serviced and Where did you get your watch repaired? Simple lessons for Telugu speakers on get something done.",
  },
  pattern: [
    { text: "I", role: "who" },
    { text: "got", role: "action" },
    { text: "my scooter serviced", role: "what" },
    { text: "last week", role: "when" },
  ],
  core: [
    { en: "I got my scooter serviced last week.", te: "పోయిన వారం నా స్కూటర్ సర్వీస్ చేయించాను.", extra: ["service"] },
    { en: "Where did you get your watch repaired?", te: "మీ వాచ్ ఎక్కడ రిపేర్ చేయించారు?", extra: ["got"] },
    { en: "I got the brakes checked too.", te: "బ్రేకులు కూడా చెక్ చేయించాను.", extra: ["check"] },
    { en: "Did you get the engine oil changed?", te: "ఇంజిన్ ఆయిల్ మార్పించారా?", extra: ["change"] },
    { en: "I got the puncture fixed at the shop near the bus stand.", te: "బస్ స్టాండ్ దగ్గర షాప్‌లో పంక్చర్ వేయించాను.", extra: ["fix"] },
    { en: "My scooter has been serviced, and it runs much better now.", te: "నా స్కూటర్ సర్వీస్ అయింది, ఇప్పుడు చాలా బాగా నడుస్తోంది.", extra: ["run"] },
    { en: "We got both tyres changed at Imran's workshop.", te: "ఇమ్రాన్ గారి వర్క్‌షాప్‌లో రెండు టైర్లూ మార్పించాం.", extra: ["tyre"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Think of one thing you got repaired or serviced this year. Say it aloud: I got my … repaired last month.",
    te: "ఈ సంవత్సరం మీరు రిపేర్ లేదా సర్వీస్ చేయించిన ఒక వస్తువు గుర్తు చేసుకోండి. గట్టిగా చెప్పండి: I got my … repaired last month.",
  },
  words: [
    { en: "serviced", te: "సర్వీస్ చేయించిన, సర్వీస్ అయిన" },
    { en: "tyre", te: "టైర్" },
    { en: "puncture", te: "పంక్చర్" },
    { en: "engine oil", te: "ఇంజిన్ ఆయిల్" },
    { en: "labour charge", te: "పనికి తీసుకునే డబ్బు, లేబర్ ఛార్జ్" },
  ],
  grammar: ["causative", "past-simple", "passive-voice"],
  topics: ["transport", "money", "home"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Someone else did it: got + thing + past form", te: "వేరేవాళ్ళు చేశారు: got + వస్తువు + past form" },
      body: {
        en: "When someone does a job for you, say got, then the thing, then the past form: I got my scooter serviced. Telugu says this in one word: చేయించాను.",
        te: "పని వేరేవాళ్ళు మీ కోసం చేస్తే got, తర్వాత వస్తువు, తర్వాత past form: I got my scooter serviced. తెలుగులో ఇది ఒక్క మాట: చేయించాను.",
      },
      bridge: {
        te: ["పోయిన వారం", "నా స్కూటర్", "సర్వీస్", "చేయించాను"],
        en: [
          { text: "I", role: "who" },
          { text: "got", role: "action" },
          { text: "my scooter serviced", role: "what" },
          { text: "last week", role: "when" },
        ],
      },
      examples: [
        { en: "I got my scooter serviced last week.", te: "పోయిన వారం నా స్కూటర్ సర్వీస్ చేయించాను." },
        { en: "Where did you get your watch repaired?", te: "మీ వాచ్ ఎక్కడ రిపేర్ చేయించారు?" },
        { en: "I got the brakes checked too.", te: "బ్రేకులు కూడా చెక్ చేయించాను." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Telling and asking about a job done", te: "చేయించిన పని గురించి చెప్పడం, అడగడం" },
      items: [
        {
          form: "I got … serviced.",
          useFor: { en: "Tell what someone did for you.", te: "ఎవరో మీ కోసం చేసిన పని చెప్పడానికి." },
          example: { en: "I got my scooter serviced last week.", te: "పోయిన వారం నా స్కూటర్ సర్వీస్ చేయించాను." },
        },
        {
          form: "Did you get … changed?",
          useFor: { en: "Ask yes or no about a job.", te: "ఒక పని చేయించారా లేదా అని అడగడానికి." },
          example: { en: "Did you get the engine oil changed?", te: "ఇంజిన్ ఆయిల్ మార్పించారా?" },
        },
        {
          form: "Where did you get … repaired?",
          useFor: { en: "Ask where the job was done.", te: "పని ఎక్కడ చేయించారో అడగడానికి." },
          example: { en: "Where did you get your watch repaired?", te: "మీ వాచ్ ఎక్కడ రిపేర్ చేయించారు?" },
        },
        {
          form: "It has been serviced.",
          useFor: { en: "Give the news: the thing is ready.", te: "వస్తువు రెడీ అయిందన్న వార్త చెప్పడానికి." },
          example: { en: "My scooter has been serviced, and it runs much better now.", te: "నా స్కూటర్ సర్వీస్ అయింది, ఇప్పుడు చాలా బాగా నడుస్తోంది." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "question",
      wrong: "Where you got your watch repaired?",
      right: "Where did you get your watch repaired?",
      why: {
        en: "A past question needs did before you, and then get, not got. Telugu questions have no did, so we forget it.",
        te: "past ప్రశ్నలో you ముందు did రావాలి, తర్వాత got కాదు, get. తెలుగు ప్రశ్నలో did లాంటిది లేదు కాబట్టి మర్చిపోతాం.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      wrong: "I got serviced my scooter last week.",
      right: "I got my scooter serviced last week.",
      why: {
        en: "The thing comes straight after got, and the past form comes after the thing.",
        te: "got తర్వాత ముందు వస్తువు (my scooter) వస్తుంది, ఆ తర్వాతే serviced.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "Imran's workshop did the service on your scooter. What do you tell a friend?",
        te: "ఇమ్రాన్ గారి వర్క్‌షాప్‌లో మీ స్కూటర్ సర్వీస్ చేశారు. స్నేహితులకి ఏం చెప్తారు?",
      },
      options: ["I got my scooter serviced.", "I got my scooter service.", "I did my scooter service."],
      answer: 0,
      why: {
        en: "The mechanic did the work, so use got and the past form serviced, with d at the end.",
        te: "పని మెకానిక్ చేశారు, అందుకే got, తర్వాత past form serviced; చివర d మర్చిపోకూడదు.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      fixIt: "plural",
      sentence: "We got both ___ changed at Imran's workshop.",
      te: "ఇమ్రాన్ గారి వర్క్‌షాప్‌లో రెండు టైర్లూ మార్పించాం.",
      options: ["tyres", "tyre", "the tyre"],
      answer: 0,
      why: {
        en: "Both means two, so the word takes s, just as Telugu says టైర్లు for more than one.",
        te: "both అంటే రెండు, అందుకే tyre కి s వస్తుంది; తెలుగులో కూడా 'టైర్లు' అంటాం కదా.",
      },
    },
    {
      id: "p3",
      type: "readIt",
      kind: "label",
      heading: "Imran Two-Wheeler Works, Kurnool",
      lines: [
        "Scooter: general service",
        "Engine oil: ₹380",
        "Parts, brake shoes: ₹300",
        "Labour charge: ₹450",
        "Total: ₹1,130",
        "Next service: after 3 months",
      ],
      prompt: {
        en: "This is your bill. How much did you pay for the mechanic's work, not the parts?",
        te: "ఇది మీ బిల్లు. విడి భాగాలు కాకుండా, మెకానిక్ పనికి మాత్రమే ఎంత కట్టారు?",
      },
      options: ["450 rupees", "300 rupees", "1,130 rupees"],
      answer: 0,
      why: {
        en: "Labour charge is the money for the work itself; the parts and the oil are on other lines.",
        te: "labour charge అంటే పనికి మాత్రమే డబ్బు; parts, ఆయిల్ వేరే లైన్లలో ఉన్నాయి.",
      },
      say: "The labour charge is 450 rupees.",
    },
    {
      id: "p4",
      type: "findMistake",
      sentence: "I got my scooter wash yesterday.",
      wrongIndex: 4,
      fix: "I got my scooter washed yesterday.",
      why: {
        en: "After got and the thing, the action needs its past form, because someone else did it.",
        te: "got, వస్తువు తర్వాత పని past form లో ఉండాలి, ఎందుకంటే అది వేరేవాళ్ళు చేశారు.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "question",
      situation: {
        en: "Your friend's scooter looks new. Ask where he got it painted.",
        te: "మీ స్నేహితుడి స్కూటర్ కొత్తదానిలా ఉంది. ఎక్కడ పెయింట్ వేయించారో అడగండి.",
      },
      expected: ["Where did you get your scooter painted?", "Where did you get it painted?", "Where did you get it done?"],
      options: ["Where did you get your scooter painted?", "Where you got your scooter painted?", "Where did you get your scooter paint?"],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "preposition",
      situation: {
        en: "A neighbour says your scooter sounds smooth now. Tell her a mechanic serviced it last week.",
        te: "మీ స్కూటర్ ఇప్పుడు స్మూత్‌గా నడుస్తోందని పక్కింటావిడ అన్నారు. పోయిన వారం సర్వీస్ చేయించారని చెప్పండి.",
      },
      expected: ["I got it serviced last week.", "I got my scooter serviced last week.", "Yes, I got it serviced last week."],
      options: ["I got it serviced last week.", "I got serviced it last week.", "I got it serviced in last week."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "At the two-wheeler workshop", te: "టూ వీలర్ వర్క్‌షాప్‌లో" },
    scene: {
      en: "Your scooter needs a service. You take it to Imran's two-wheeler workshop in the morning.",
      te: "మీ స్కూటర్‌కి సర్వీస్ కావాలి. పొద్దున ఇమ్రాన్ గారి టూ వీలర్ వర్క్‌షాప్‌కి తీసుకెళ్ళారు.",
    },
    partner: { en: "Imran (mechanic)", te: "ఇమ్రాన్ (మెకానిక్)" },
    voice: "b",
    skills: [
      { id: "done", label: { en: "Getting a job done", te: "పని చేయించుకోవడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Good morning! What can I do for you?",
        te: "గుడ్ మార్నింగ్! చెప్పండి, ఏం చేయాలి?",
        hint: { en: "Greet him, and say you want a general service for your scooter.", te: "నమస్కారం చెప్పి, స్కూటర్‌కి జనరల్ సర్వీస్ కావాలని చెప్పండి." },
        replies: [
          { say: "Good morning. I'd like to get my scooter serviced, please.", good: true, skill: "done" },
          { say: "Good morning. I want my scooter to service, please.", good: false, skill: "done" },
        ],
      },
      {
        partner: "Sure. When did you last get it serviced?",
        te: "సరేనండీ. చివరిసారి ఎప్పుడు సర్వీస్ చేయించారు?",
        hint: { en: "Say it was about six months ago, at another shop.", te: "సుమారు ఆరు నెలల క్రితం, వేరే షాప్‌లో అని చెప్పండి." },
        replies: [
          { say: "I got it serviced about six months ago, at another shop.", good: true, skill: "done" },
          { say: "I got it serviced before six months, at another shop.", good: false, skill: "done", fixIt: "indian-english" },
        ],
      },
      {
        partner: "The front tyre is quite old. You should get it changed soon.",
        te: "ముందు టైర్ బాగా పాతదైపోయింది. త్వరలో మార్పించుకోండి.",
        hint: { en: "Say you'll think about it, and ask him to check the brakes today.", te: "ఆలోచిస్తానని చెప్పి, ఈ రోజు బ్రేకులు చెక్ చేయమని అడగండి." },
        replies: [
          { say: "I'll think about it. Could you check the brakes today?", good: true, skill: "polite" },
          {
            say: "You mechanics always find something new to sell!",
            good: false,
            skill: "polite",
            react: { en: "No, no! I'm only saying it for your safety.", te: "అయ్యో, అలా కాదండీ! మీ సేఫ్టీ కోసమే చెప్తున్నాను." },
          },
        ],
      },
      {
        partner: "No problem. Come back at five. It'll be ready by then.",
        te: "సరేనండీ. ఐదింటికి రండి. అప్పటికి రెడీ అవుతుంది.",
        hint: { en: "Agree to come at five, and thank him.", te: "ఐదింటికి వస్తానని ఒప్పుకుని, థాంక్స్ చెప్పండి." },
        replies: [
          { say: "Okay, I'll come back at five. Thank you, Imran.", good: true, skill: "polite" },
          { say: "Okay, I'll come back on five. Thank you, Imran.", good: false, skill: "polite", fixIt: "preposition" },
        ],
      },
    ],
  },
};
