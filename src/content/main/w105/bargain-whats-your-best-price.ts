import type { Lesson } from "../../types";

/** Week 105, Day 1 (CURRICULUM §6): opening a negotiation — What's your best price for the full set? That's more than I expected. */
export const day: Lesson = {
  id: "bargain-whats-your-best-price",
  kind: "lesson",
  title: { en: "What's Your Best Price?", te: "చివరి ధర ఎంత?" },
  subtitle: "opening a price talk politely",
  summary: {
    en: "Open a price talk politely: What's your best price for the full set? That's more than I expected. Can we talk about it?",
    te: "ధర గురించి మర్యాదగా మాట్లాడటం మొదలుపెట్టండి: What's your best price for the full set? That's more than I expected. Can we talk about it?",
  },
  seo: {
    title: "Asking for the Best Price in English for Telugu Speakers",
    description:
      "Ask What's your best price? and say That's more than I expected, kindly, at a furniture shop. Simple lessons for Telugu speakers.",
  },
  pattern: [
    { text: "What's", role: "action" },
    { text: "your best price", role: "what" },
    { text: "for the full set?", role: "what" },
  ],
  core: [
    { en: "What's your best price for the full set?", te: "పూర్తి సెట్‌కి మీ చివరి ధర ఎంత?", extra: ["a"] },
    { en: "That's more than I expected.", te: "నేను అనుకున్నదానికంటే ఎక్కువే ఉంది.", extra: ["then"] },
    { en: "Can we talk about it?", te: "దీని గురించి కొంచెం మాట్లాడుకుందామా?", extra: ["on"] },
    { en: "I saw the same sofa set for less at another shop.", te: "ఇదే సోఫా సెట్ ఇంకో షాపులో తక్కువకి చూశాను.", extra: ["lesser"] },
    { en: "I like it, but it's a little over my budget.", te: "నచ్చింది, కానీ నా budget కంటే కొంచెం ఎక్కువ.", extra: ["on"] },
    { en: "I'm not in a hurry. I can look at a few more showrooms.", te: "నాకు తొందరేం లేదు. ఇంకో రెండు మూడు showrooms చూడొచ్చు.", extra: ["see"] },
    { en: "Could you do a little better on the price?", te: "ధర ఇంకొంచెం తగ్గిస్తారా?", extra: ["more"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Ask one shopkeeper today for the best price on something, even something small: What's your best price?",
    te: "ఈ రోజు ఏదైనా ఒక షాపులో, చిన్న వస్తువైనా సరే, What's your best price? అని అడిగి చూడండి.",
  },
  words: [
    { en: "best price", te: "చివరి ధర, తక్కువలో తక్కువ ధర" },
    { en: "sofa set", te: "సోఫా సెట్" },
    { en: "furniture", te: "ఫర్నిచర్, ఇంటి సామాను" },
    { en: "showroom", te: "షోరూమ్, పెద్ద దుకాణం" },
    { en: "negotiate", te: "మాట్లాడి ధర కుదుర్చుకోవడం" },
  ],
  grammar: ["politeness-softening", "comparatives-superlatives", "can-could"],
  topics: ["shopping", "money", "home"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Open kindly, then ask", te: "మర్యాదగా మొదలుపెట్టి, అడగండి" },
      body: {
        en: "A good price talk starts with a friendly question. Ask for their best price. If it is high, say so honestly and kindly.",
        te: "మంచి బేరం స్నేహంగా అడగడంతో మొదలవుతుంది. ముందు వాళ్ళ చివరి ధర అడగండి. ఎక్కువైతే, నిజాయితీగా, మర్యాదగా చెప్పండి.",
      },
      bridge: {
        te: ["పూర్తి సెట్‌కి", "మీ చివరి ధర", "ఎంత?"],
        en: [
          { text: "What's", role: "action" },
          { text: "your best price", role: "what" },
          { text: "for the full set?", role: "what" },
        ],
      },
      examples: [
        { en: "What's your best price for the full set?", te: "పూర్తి సెట్‌కి మీ చివరి ధర ఎంత?" },
        { en: "That's more than I expected.", te: "నేను అనుకున్నదానికంటే ఎక్కువే ఉంది." },
        { en: "Can we talk about it?", te: "దీని గురించి కొంచెం మాట్లాడుకుందామా?" },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Four steps to open a price talk", te: "బేరం మొదలుపెట్టడానికి నాలుగు మెట్లు" },
      items: [
        {
          form: "What's your best price?",
          useFor: { en: "Start the talk; ask for their lowest price.", te: "మాట మొదలుపెట్టండి; వాళ్ళ తక్కువ ధర అడగండి." },
          example: { en: "What's your best price for the full set?", te: "పూర్తి సెట్‌కి మీ చివరి ధర ఎంత?" },
        },
        {
          form: "That's more than I expected.",
          useFor: { en: "The price is high; say it without blame.", te: "ధర ఎక్కువ; ఎవర్నీ తప్పుపట్టకుండా చెప్పండి." },
          example: { en: "I like it, but it's a little over my budget.", te: "నచ్చింది, కానీ నా budget కంటే కొంచెం ఎక్కువ." },
        },
        {
          form: "I saw it for less at …",
          useFor: { en: "Give a real reason for a lower price.", te: "ధర తగ్గించడానికి ఒక నిజమైన కారణం చెప్పండి." },
          example: { en: "I saw the same sofa set for less at another shop.", te: "ఇదే సోఫా సెట్ ఇంకో షాపులో తక్కువకి చూశాను." },
        },
        {
          form: "Could you do a little better?",
          useFor: { en: "Ask them, softly, to come down.", te: "ధర తగ్గించమని మెత్తగా అడగండి." },
          example: { en: "Could you do a little better on the price?", te: "ధర ఇంకొంచెం తగ్గిస్తారా?" },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "be",
      wrong: "The price too high for me.",
      right: "The price is too high for me.",
      why: {
        en: "Telugu ధర ఎక్కువ needs no verb, but English needs is between the price and too high.",
        te: "తెలుగులో 'ధర ఎక్కువ' అంటే చాలు, verb అక్కర్లేదు; ఇంగ్లీష్‌లో the price, too high మధ్యలో is కావాలి.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      wrong: "Give it for 40,000. Final. Take it or leave it.",
      right: "Could you do it for 40,000?",
      why: {
        en: "A hard order closes the talk at once; a soft Could you question keeps the seller friendly.",
        te: "గట్టిగా ఆర్డర్ వేస్తే మాట అక్కడే ఆగిపోతుంది; Could you అని మెత్తగా అడిగితే అమ్మేవాళ్ళు స్నేహంగా ఉంటారు.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "The sofa set is 60,000 rupees. You hoped for about 50,000. What do you say kindly?",
        te: "సోఫా సెట్ 60,000 రూపాయలు. మీరు 50,000 దాకా అనుకున్నారు. మర్యాదగా ఏం అంటారు?",
      },
      options: ["That's more than I expected.", "That's too much. You are cheating.", "That price is not correct."],
      answer: 0,
      why: {
        en: "Say the price is higher than your hope; blaming the seller or calling it wrong starts a fight.",
        te: "ధర మీరు అనుకున్నదానికంటే ఎక్కువ అని చెప్పండి; అమ్మేవాళ్ళని నిందిస్తే లేదా ధర తప్పంటే గొడవ మొదలవుతుంది.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      fixIt: "preposition",
      sentence: "It's a good set. Can we talk ___ the price?",
      te: "సెట్ బాగుంది. ధర గురించి కొంచెం మాట్లాడుకుందామా?",
      options: ["about", "on", "over"],
      answer: 0,
      why: {
        en: "Talk takes about before the thing you discuss; talk on is a common Indian-English slip.",
        te: "talk తర్వాత విషయం చెప్పాలంటే about వాడాలి; talk on అనడం మనవాళ్ళు చేసే మామూలు పొరపాటు.",
      },
    },
    {
      id: "p3",
      type: "choose",
      prompt: { en: "Which is the best reason to ask for a lower price?", te: "ధర తగ్గించమని అడగడానికి ఏది మంచి కారణం?" },
      options: ["I saw the same set for less at another shop.", "Everyone knows your shop is costly.", "I am buying, so you must reduce it."],
      answer: 0,
      why: {
        en: "A plain fact about another shop's price is polite, and it gives the seller a real reason to come down.",
        te: "ఇంకో షాపు ధర లాంటి నిజం చెప్తే మర్యాదగా ఉంటుంది, అమ్మేవాళ్ళకి ధర తగ్గించడానికి ఒక కారణం దొరుకుతుంది.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "plural",
      sentence: "The full set costs 60,000 rupee.",
      wrongIndex: 5,
      fix: "The full set costs 60,000 rupees.",
      why: {
        en: "Any amount above one takes rupees with s; Telugu says 60,000 రూపాయి, so people drop it.",
        te: "ఒకటి కంటే ఎక్కువ అయితే rupees, చివర s తో; తెలుగులో '60,000 రూపాయి' అంటాం కాబట్టి s మర్చిపోతాం.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "be",
      situation: {
        en: "The shopkeeper says the dining table is 25,000 rupees. Ask for the lowest price, politely.",
        te: "dining table 25,000 రూపాయలు అని షాపువాళ్ళు చెప్పారు. తక్కువలో తక్కువ ధర ఎంతో మర్యాదగా అడగండి.",
      },
      expected: ["What's your best price for this table?", "What's your best price?", "Could you do a little better on the price?"],
      options: ["What's your best price for this table?", "Tell your best price for this table.", "What your best price for this table?"],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "preposition",
      situation: {
        en: "The price is more than you planned. Say so kindly, and ask to talk about it.",
        te: "ధర మీరు అనుకున్నదానికంటే ఎక్కువ. ఆ మాట మర్యాదగా చెప్పి, దాని గురించి మాట్లాడదామని అడగండి.",
      },
      expected: [
        "That's more than I expected. Can we talk about it?",
        "That's more than I expected.",
        "It's a little over my budget. Can we talk about it?",
      ],
      options: [
        "That's more than I expected. Can we talk about it?",
        "That's more than I expected. Can we talk on it?",
        "That's very more than I expected. Can we talk about it?",
      ],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "A sofa set at the showroom", te: "షోరూమ్‌లో సోఫా సెట్" },
    scene: {
      en: "You need a new sofa set for your hall. Imran, a salesman at a furniture showroom in Vijayawada, comes to help you.",
      te: "మీ హాల్‌కి కొత్త సోఫా సెట్ కావాలి. విజయవాడలో ఒక ఫర్నిచర్ షోరూమ్‌లో సేల్స్‌మన్ ఇమ్రాన్ గారు మీకు సాయం చేయడానికి వచ్చారు.",
    },
    partner: { en: "Imran (a furniture salesman)", te: "ఇమ్రాన్ (ఫర్నిచర్ సేల్స్‌మన్)" },
    voice: "b",
    skills: [
      { id: "price", label: { en: "Opening a price talk", te: "ధర గురించి మాట మొదలుపెట్టడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Good morning! Welcome to Royal Furniture. What are you looking for today?",
        te: "గుడ్ మార్నింగ్! రాయల్ ఫర్నిచర్‌కి స్వాగతం. ఈ రోజు ఏం చూస్తున్నారు?",
        hint: { en: "Greet him, and say you want a sofa set for your hall.", te: "నమస్కారం చెప్పి, మీ హాల్‌కి సోఫా సెట్ కావాలని చెప్పండి." },
        replies: [
          { say: "Good morning. I'm looking for a sofa set for my hall.", good: true, skill: "polite" },
          { say: "Good morning. Myself looking for a sofa set for my hall.", good: false, skill: "polite", fixIt: "indian-english" },
        ],
      },
      {
        partner: "This five-seater is our best seller. It's 60,000 rupees.",
        te: "ఈ ఐదుగురు కూర్చునే సెట్ మా దగ్గర బాగా అమ్ముడయ్యేది. 60,000 రూపాయలు.",
        hint: { en: "Say it looks nice, and ask for his best price for the whole set.", te: "బాగుందని చెప్పి, మొత్తం సెట్‌కి ఆయన చివరి ధర అడగండి." },
        replies: [
          { say: "It looks lovely. What's your best price for the full set?", good: true, skill: "price" },
          { say: "It looks lovely. What your best price for the full set?", good: false, skill: "price", fixIt: "be" },
        ],
      },
      {
        partner: "For you, 57,000. That's a very good price.",
        te: "మీకోసం 57,000. ఇది చాలా మంచి ధర.",
        hint: { en: "Say it is more than you expected, and give a real reason to come down.", te: "మీరు అనుకున్నదానికంటే ఎక్కువ అని చెప్పి, తగ్గించడానికి ఒక నిజమైన కారణం చెప్పండి." },
        replies: [
          { say: "That's more than I expected. I saw a similar set for less at another shop.", good: true, skill: "price" },
          {
            say: "57,000? You shopkeepers always cheat people.",
            good: false,
            skill: "polite",
            react: { en: "Please don't say that. We sell good quality at fair prices.", te: "అలా అనకండి. మేము మంచి సరుకుని న్యాయమైన ధరకే అమ్ముతాం." },
          },
        ],
      },
      {
        partner: "Okay, I can do 54,000, with two free cushions.",
        te: "సరే, 54,000 కి ఇస్తాను, రెండు cushions ఫ్రీ.",
        hint: { en: "Thank him, and say you will think about it and come back this evening.", te: "థాంక్స్ చెప్పి, ఆలోచించి ఈ సాయంత్రం మళ్ళీ వస్తానని చెప్పండి." },
        replies: [
          { say: "Thank you. Let me think about it and come back this evening.", good: true, skill: "polite" },
          { say: "Thank you. Let me think about it and come back in this evening.", good: false, skill: "polite", fixIt: "preposition" },
        ],
      },
    ],
  },
};
