import type { Lesson } from "../../types";

/** Week 105, Day 4 (CURRICULUM §6): accepting, countering and walking away politely — Let's meet in the middle at 1,500. Thanks, but that's still too much. */
export const day: Lesson = {
  id: "bargain-meet-in-the-middle",
  kind: "lesson",
  title: { en: "Let's Meet in the Middle", te: "మధ్యలో కుదుర్చుకుందాం" },
  subtitle: "say yes, offer back, or say no kindly",
  summary: {
    en: "Answer an offer three ways: Let's meet in the middle at 1,500. Okay, that sounds fair. Thanks, but that's still too much for me.",
    te: "ఒక offer కి మూడు రకాలుగా జవాబు చెప్పండి: Let's meet in the middle at 1,500. Okay, that sounds fair. Thanks, but that's still too much for me.",
  },
  seo: {
    title: "Meeting in the Middle in English for Telugu Speakers",
    description:
      "Accept, make a counter-offer or say no kindly: Let's meet in the middle at 1,500. Agree a fair price with a carpenter. For Telugu speakers.",
  },
  pattern: [
    { text: "Let's", role: "who" },
    { text: "meet in the middle", role: "action" },
    { text: "at 1,500.", role: "what" },
  ],
  core: [
    { en: "Let's meet in the middle at 1,500.", te: "1,500 దగ్గర మధ్యలో కుదుర్చుకుందాం.", extra: ["centre"] },
    { en: "Thanks, but that's still too much for me.", te: "థాంక్స్, కానీ నాకు అది ఇంకా ఎక్కువే.", extra: ["more"] },
    { en: "Okay, that sounds fair. Let's go ahead.", te: "సరే, అది న్యాయంగా ఉంది. మొదలుపెడదాం.", extra: ["sound"] },
    { en: "I'll think about it and call you tomorrow.", te: "ఆలోచించి రేపు మీకు ఫోన్ చేస్తాను.", extra: ["calling"] },
    { en: "Is that your final offer?", te: "అదే మీ చివరి మాటా?", extra: ["the"] },
    { en: "If the total comes under one lakh, I'll go ahead.", te: "మొత్తం లక్ష లోపు వస్తే, ముందుకెళ్తాను.", extra: ["will"] },
    { en: "I'm sorry, we can't agree this time. Thank you for your time.", te: "సారీ అండీ, ఈసారి కుదరలేదు. మీ టైమ్ ఇచ్చినందుకు థాంక్స్.", extra: ["agreed"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Say the three answers aloud once each: Okay, that sounds fair. Let's meet in the middle. Thanks, but that's still too much for me.",
    te: "మూడు జవాబులూ ఒక్కోసారి గట్టిగా చెప్పి చూడండి: Okay, that sounds fair. Let's meet in the middle. Thanks, but that's still too much for me.",
  },
  words: [
    { en: "meet in the middle", te: "మధ్యలో కుదుర్చుకోవడం, చెరి సగం తగ్గడం" },
    { en: "counter-offer", te: "బదులుగా పెట్టే offer" },
    { en: "carpenter", te: "వడ్రంగి, కార్పెంటర్" },
    { en: "walk away", te: "బేరం వదిలి వెళ్ళిపోవడం" },
    { en: "final offer", te: "చివరి offer, చివరి మాట" },
  ],
  grammar: ["politeness-softening", "conditionals", "big-numbers"],
  topics: ["home", "money", "people"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Three ways to answer an offer", te: "offer కి మూడు రకాల జవాబులు" },
      body: {
        en: "When someone makes an offer, you can accept it, make your own counter-offer, or say no kindly. Each needs one short, polite sentence.",
        te: "ఎవరైనా offer పెడితే, ఒప్పుకోవచ్చు, మీ counter-offer పెట్టొచ్చు, లేదా మర్యాదగా వద్దనొచ్చు. ప్రతిదానికి ఒక చిన్న, మర్యాదైన వాక్యం చాలు.",
      },
      bridge: {
        te: ["1,500 దగ్గర", "మధ్యలో", "కుదుర్చుకుందాం"],
        en: [
          { text: "Let's", role: "who" },
          { text: "meet in the middle", role: "action" },
          { text: "at 1,500.", role: "what" },
        ],
      },
      examples: [
        { en: "Let's meet in the middle at 1,500.", te: "1,500 దగ్గర మధ్యలో కుదుర్చుకుందాం." },
        { en: "Thanks, but that's still too much for me.", te: "థాంక్స్, కానీ నాకు అది ఇంకా ఎక్కువే." },
        { en: "Okay, that sounds fair. Let's go ahead.", te: "సరే, అది న్యాయంగా ఉంది. మొదలుపెడదాం." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Yes, maybe or no?", te: "సరేనా, చూద్దామా, వద్దా?" },
      items: [
        {
          form: "accept: That sounds fair.",
          useFor: { en: "You are happy with the price.", te: "ధర మీకు నచ్చింది." },
          example: { en: "Okay, that sounds fair. Let's go ahead.", te: "సరే, అది న్యాయంగా ఉంది. మొదలుపెడదాం." },
        },
        {
          form: "counter: Let's meet in the middle.",
          useFor: { en: "Offer a price between theirs and yours.", te: "వాళ్ళ ధరకి, మీ ధరకి మధ్యలో ఒక ధర చెప్పండి." },
          example: { en: "Let's meet in the middle at 1,500.", te: "1,500 దగ్గర మధ్యలో కుదుర్చుకుందాం." },
        },
        {
          form: "not yet: I'll think about it.",
          useFor: { en: "You need time; there's no hurry.", te: "మీకు టైమ్ కావాలి; తొందరేం లేదు." },
          example: { en: "I'll think about it and call you tomorrow.", te: "ఆలోచించి రేపు మీకు ఫోన్ చేస్తాను." },
        },
        {
          form: "walk away: Thanks, but …",
          useFor: { en: "Say no, and thank them for their time.", te: "వద్దని చెప్పి, వాళ్ళ టైమ్‌కి థాంక్స్ చెప్పండి." },
          example: { en: "Thanks, but that's still too much for me.", te: "థాంక్స్, కానీ నాకు అది ఇంకా ఎక్కువే." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "plural",
      wrong: "I need four cupboard for the bedrooms.",
      right: "I need four cupboards for the bedrooms.",
      why: {
        en: "After a number above one, the noun needs s; in Telugu we often say నాలుగు అల్మారా, with no plural.",
        te: "ఒకటి కంటే ఎక్కువ సంఖ్య తర్వాత s కావాలి; తెలుగులో 'నాలుగు అల్మారా' అని బహువచనం లేకుండా అంటాం.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "be",
      wrong: "Sorry, that still too much for me.",
      right: "Sorry, that's still too much for me.",
      why: {
        en: "Telugu ఇంకా ఎక్కువే needs no verb, but English needs is; that's is short for that is.",
        te: "తెలుగులో 'ఇంకా ఎక్కువే' కి verb అక్కర్లేదు, కానీ ఇంగ్లీష్‌లో is కావాలి; that's అంటే that is.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "Anitha asked 1,800 a square foot. You offered 1,200. What is a fair counter-offer?",
        te: "అనిత గారు చదరపు అడుగుకి 1,800 అడిగారు. మీరు 1,200 అన్నారు. న్యాయమైన counter-offer ఏది?",
      },
      options: ["Let's meet in the middle at 1,500.", "Let's meet in the middle at 1,750.", "Let's meet at the middle at 1,500."],
      answer: 0,
      why: {
        en: "Halfway between the two prices is fifteen hundred, and English says in the middle, not at.",
        te: "రెండు ధరలకి సరిగ్గా మధ్యలో పదిహేను వందలు; ఇంగ్లీష్‌లో at కాదు, in the middle అంటారు.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      fixIt: "he-she-s",
      sentence: "Anitha ___ only good plywood, so her price is a little high.",
      te: "అనిత గారు మంచి plywood మాత్రమే వాడతారు, అందుకే ఆవిడ ధర కొంచెం ఎక్కువ.",
      options: ["uses", "use", "using"],
      answer: 0,
      why: {
        en: "Anitha is one person, like she, and this is her habit, so the verb takes s.",
        te: "అనిత గారు ఒక్కరే, she లాగా, ఇది ఆవిడ అలవాటు, అందుకే verb కి s.",
      },
    },
    {
      id: "p3",
      type: "choose",
      prompt: {
        en: "The carpenter won't come down from 1,700, and you can't pay that. Walk away politely.",
        te: "కార్పెంటర్ 1,700 కంటే తగ్గట్లేదు, మీరు అంత ఇవ్వలేరు. మర్యాదగా బేరం వదిలేయండి.",
      },
      options: [
        "Thanks, but that's still too much for me. Maybe another time.",
        "Then forget it. Your price is useless.",
        "Okay, 1,700 is fine. Let's go ahead.",
      ],
      answer: 0,
      why: {
        en: "A polite no thanks the person and leaves the door open; a rude word closes it for good.",
        te: "మర్యాదగా వద్దంటే థాంక్స్ చెప్పినట్టు, మళ్ళీ కలిసే దారి ఉంటుంది; మొరటు మాట ఆ దారి మూసేస్తుంది.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "plural",
      sentence: "She wants 1,800 rupee a square foot for the cupboards.",
      wrongIndex: 3,
      fix: "She wants 1,800 rupees a square foot for the cupboards.",
      why: {
        en: "Any amount above one rupee takes rupees with s, even when the price is for a square foot.",
        te: "ఒక రూపాయి కంటే ఎక్కువ అయితే rupees, s తో; ధర ఒక్క చదరపు అడుగుకే అయినా సరే.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "he-she-s",
      situation: {
        en: "The carpenter offers 1,600. You are happy with that. Accept the offer.",
        te: "కార్పెంటర్ 1,600 అన్నారు. మీకు సరే. ఆ offer కి ఒప్పుకోండి.",
      },
      expected: ["Okay, that sounds fair. Let's go ahead.", "That sounds fair. Let's go ahead.", "Okay, 1,600 is fine. Let's go ahead."],
      options: ["Okay, that sounds fair. Let's go ahead.", "Okay, that sound fair. Let's go ahead.", "Okay, that sounds fair. Let's going ahead."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      situation: {
        en: "You need time to decide. Tell the carpenter kindly that you will call tomorrow.",
        te: "నిర్ణయించడానికి మీకు టైమ్ కావాలి. రేపు ఫోన్ చేస్తానని కార్పెంటర్‌కి మర్యాదగా చెప్పండి.",
      },
      expected: ["I'll think about it and call you tomorrow.", "Let me think about it. I'll call you tomorrow.", "I need some time. I'll call you tomorrow."],
      options: [
        "I'll think about it and call you tomorrow.",
        "I'll think it over and calling you tomorrow.",
        "Think? Fine, I'm going now.",
      ],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "New cupboards", te: "కొత్త అల్మారాలు" },
    scene: {
      en: "You want two wooden cupboards with sliding doors. Anitha, a carpenter from Kurnool, has measured the room.",
      te: "మీకు sliding doors ఉన్న రెండు చెక్క అల్మారాలు కావాలి. కర్నూలుకి చెందిన కార్పెంటర్ అనిత గారు గది కొలతలు తీసుకున్నారు.",
    },
    partner: { en: "Anitha (a carpenter)", te: "అనిత (కార్పెంటర్)" },
    skills: [
      { id: "deal", label: { en: "Accepting and countering", te: "ఒప్పుకోవడం, బదులు offer పెట్టడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "I've measured the room. Two cupboards with sliding doors will be 1,800 a square foot.",
        te: "గది కొలతలు తీసుకున్నాను. sliding doors తో రెండు అల్మారాలకి చదరపు అడుగుకి 1,800 అవుతుంది.",
        hint: { en: "Say it is more than you expected, and say what you can pay.", te: "మీరు అనుకున్నదానికంటే ఎక్కువ అని చెప్పి, మీరు ఎంత ఇవ్వగలరో చెప్పండి." },
        replies: [
          { say: "That's more than I expected. I can pay 1,200 a square foot.", good: true, skill: "deal" },
          {
            say: "1,800? That's daylight robbery!",
            good: false,
            skill: "polite",
            react: { en: "Robbery? I use good wood, and I work honestly.", te: "దోపిడీనా? నేను మంచి చెక్క వాడతాను, నిజాయితీగా పని చేస్తాను." },
          },
        ],
      },
      {
        partner: "1,200 is too low for good plywood. What do you suggest?",
        te: "మంచి plywood కి 1,200 చాలా తక్కువ. మీరేమంటారు?",
        hint: { en: "Suggest meeting halfway between her first price and yours.", te: "ఆవిడ మొదటి ధరకి, మీ ధరకి సరిగ్గా మధ్యలో కుదుర్చుకుందామని సూచించండి." },
        replies: [
          { say: "Let's meet in the middle at 1,500.", good: true, skill: "deal" },
          { say: "Let's meet in middle at 1,500.", good: false, skill: "deal", fixIt: "article" },
        ],
      },
      {
        partner: "Hmm. 1,550, and I'll fit the brass handles free. Is that okay?",
        te: "హ్మ్. 1,550, brass handles ఫ్రీగా బిగిస్తాను. సరేనా?",
        hint: { en: "Accept her offer, and ask when she can start.", te: "ఆవిడ offer కి ఒప్పుకుని, ఎప్పుడు మొదలుపెడతారో అడగండి." },
        replies: [
          { say: "Okay, that sounds fair. When can you start?", good: true, skill: "deal" },
          { say: "Okay, that sounds fair. When you can start?", good: false, skill: "deal", fixIt: "question" },
        ],
      },
      {
        partner: "Next Monday. I'll bring the plywood samples tomorrow.",
        te: "వచ్చే సోమవారం. plywood samples రేపు తీసుకొస్తాను.",
        hint: { en: "Thank her, and say you will see her tomorrow.", te: "థాంక్స్ చెప్పి, రేపు కలుద్దామని చెప్పండి." },
        replies: [
          { say: "Thank you, Anitha. See you tomorrow.", good: true, skill: "polite" },
          { say: "Okay. Come on time. Don't waste my time.", good: false, skill: "polite" },
        ],
      },
    ],
  },
};
