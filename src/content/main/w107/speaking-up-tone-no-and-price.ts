import type { Lesson } from "../../types";

/**
 * Week 107, Day 3 (CURRICULUM §6): Checkpoint 8 — tone, refusals and prices together: formal or informal (Week 103),
 * saying no nicely (Week 104) and offers and counter-offers (Week 105), in three calls one after another.
 */
export const day: Lesson = {
  id: "speaking-up-tone-no-and-price",
  kind: "lesson",
  title: { en: "Tone, Refusals and Prices", te: "మాట తీరు, వద్దనడం, బేరం" },
  subtitle: "the right tone, a kind no and a fair price",
  summary: {
    en: "Choose the right tone for each person: a polite counter-offer for a shop, a clear no for a sales caller, and a warm no for a friend.",
    te: "మనిషిని బట్టి మాట తీరు ఎంచుకోండి: షాపు వాళ్ళకి మర్యాదగా ఇంకో ధర, సేల్స్ కాల్‌కి స్పష్టంగా వద్దు, స్నేహితులకి ఆప్యాయంగా వద్దు.",
  },
  seo: {
    title: "Tone, Saying No and Bargaining in English for Telugu Speakers",
    description:
      "Say I'm afraid I can't accept that price and I'll get back to you by Monday. A checkpoint lesson for Telugu speakers on tone, refusals and prices.",
  },
  pattern: [
    { text: "I'm afraid I", role: "who" },
    { text: "can't accept", role: "action" },
    { text: "that price", role: "what" },
  ],
  core: [
    { en: "I'm afraid I can't accept that price.", te: "సారీ అండీ, ఆ ధరకి నేను ఒప్పుకోలేను.", extra: ["accepting"] },
    { en: "I could pay 8,000 if you deliver it free.", te: "మీరు ఫ్రీగా డెలివరీ చేస్తే, 8,000 ఇస్తాను.", extra: ["will"] },
    { en: "Thank you for the offer. I'll get back to you by Monday.", te: "ఆఫర్ చెప్పినందుకు థాంక్స్. సోమవారం లోగా మీకు చెప్తాను.", extra: ["revert"] },
    { en: "Thanks for calling, but I'm not interested in a loan.", te: "ఫోన్ చేసినందుకు థాంక్స్, కానీ నాకు లోన్ అవసరం లేదు.", extra: ["interesting"] },
    { en: "Sorry, Sita, I can't make it on Sunday. Next time?", te: "సారీ సీత గారూ, ఆదివారం రాలేను. ఇంకోసారి కలుద్దామా?", extra: ["in"] },
    { en: "Could you include the stand if I pay in cash?", te: "నేను క్యాష్ ఇస్తే, స్టాండ్ కూడా కలిపి ఇస్తారా?", extra: ["will"] },
    { en: "Let me sleep on it, and I'll call you tomorrow.", te: "ఒక రోజు ఆలోచించుకుని, రేపు మీకు ఫోన్ చేస్తాను.", extra: ["over"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Next time a sales caller rings, say no once, clearly, and end the call. Or ask a shop politely for its best price.",
    te: "ఈసారి సేల్స్ కాల్ వస్తే, ఒక్కసారి స్పష్టంగా వద్దని చెప్పి ఫోన్ పెట్టేయండి. లేదా ఏదైనా షాపులో మర్యాదగా చివరి ధర అడగండి.",
  },
  words: [
    { en: "budge", te: "(ధర, మాట) కొంచెం కూడా మార్చకపోవడం, దిగిరాకపోవడం" },
    { en: "cold call", te: "అడక్కుండానే వచ్చే సేల్స్ కాల్" },
    { en: "final price", te: "చివరి ధర" },
    { en: "no obligation", te: "తప్పనిసరి ఏమీ లేదు, బలవంతం లేదు" },
    { en: "sales pitch", te: "కొనమని ఒప్పించడానికి చెప్పే మాటలు" },
  ],
  grammar: ["politeness-softening", "conditionals", "can-could"],
  topics: ["shopping", "phone", "money"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Three tones for three people", te: "ముగ్గురు మనుషులు, మూడు తీర్లు" },
      body: {
        en: "With a shop owner, be polite and make an offer. With a sales caller, say no once, clearly. With a friend, be warm and short, and give a reason.",
        te: "షాపు వాళ్ళతో మర్యాదగా, ఒక ధర చెప్పండి. సేల్స్ కాల్‌కి ఒక్కసారి స్పష్టంగా వద్దనండి. స్నేహితులకి ఆప్యాయంగా, క్లుప్తంగా, కారణంతో చెప్పండి.",
      },
      bridge: {
        te: ["సారీ అండీ,", "ఆ ధరకి", "ఒప్పుకోలేను"],
        en: [
          { text: "I'm afraid I", role: "who" },
          { text: "can't accept", role: "action" },
          { text: "that price", role: "what" },
        ],
      },
      examples: [
        { en: "I'm afraid I can't accept that price.", te: "సారీ అండీ, ఆ ధరకి నేను ఒప్పుకోలేను." },
        { en: "I could pay 8,000 if you deliver it free.", te: "మీరు ఫ్రీగా డెలివరీ చేస్తే, 8,000 ఇస్తాను." },
        { en: "Thank you for the offer. I'll get back to you by Monday.", te: "ఆఫర్ చెప్పినందుకు థాంక్స్. సోమవారం లోగా మీకు చెప్తాను." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Formal, firm or friendly?", te: "ఫార్మల్‌గానా, గట్టిగానా, స్నేహంగానా?" },
      items: [
        {
          form: "I'm afraid I can't …",
          useFor: { en: "A polite no to a seller or an official.", te: "అమ్మేవాళ్ళకి, అధికారులకి మర్యాదగా వద్దనడం." },
          example: { en: "I'm afraid I can't pay that much.", te: "సారీ అండీ, అంత ఇవ్వలేను." },
        },
        {
          form: "Thanks, but I don't need …",
          useFor: { en: "A sales caller: say it once, firmly, then end the call.", te: "సేల్స్ కాల్: ఒక్కసారి గట్టిగా చెప్పి, ఫోన్ పెట్టేయండి." },
          example: { en: "Thanks, but I don't need insurance. Goodbye.", te: "థాంక్స్, కానీ నాకు ఇన్సూరెన్స్ అవసరం లేదు. ఉంటాను." },
        },
        {
          form: "Sorry, I can't make it.",
          useFor: { en: "A friend: warm and short, with a reason.", te: "స్నేహితులు: ఆప్యాయంగా, క్లుప్తంగా, కారణంతో." },
          example: { en: "Sorry, I can't make it tonight. I have a cold.", te: "సారీ, ఈ రాత్రి రాలేను. జలుబు చేసింది." },
        },
        {
          form: "I could … if you …",
          useFor: { en: "A counter-offer: what you will pay, and what you want.", te: "మీ ధర: మీరెంత ఇస్తారో, బదులుగా ఏం కావాలో." },
          example: { en: "I could pay 7,500 if you fix it this week.", te: "ఈ వారంలోనే బాగుచేస్తే, 7,500 ఇస్తాను." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "indian-english",
      wrong: "I will revert back by Monday.",
      right: "I'll get back to you by Monday.",
      why: {
        en: "Revert already means go back, and people outside India rarely use it, so say get back to you.",
        te: "revert అంటేనే 'తిరిగి వెళ్ళడం'; ఇండియా బయట ఈ మాట అంతగా వాడరు, అందుకే get back to you అనండి.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "negative-answer",
      wrong: "You don't want the warranty? Yes, I don't.",
      right: "You don't want the warranty? No, I don't.",
      why: {
        en: "When you do not want it, English starts with No, even though Telugu says అవును here.",
        te: "మీకు వద్దు అంటే ఇంగ్లీష్‌లో No తో మొదలవుతుంది; తెలుగులో ఇక్కడ 'అవును' అన్నా సరే.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "Your friend Sita invites you to lunch on Sunday, but you're busy. Reply in the right tone.",
        te: "మీ స్నేహితురాలు సీత గారు ఆదివారం భోజనానికి పిలిచారు, కానీ మీకు పని ఉంది. సరైన తీరులో జవాబివ్వండి.",
      },
      options: [
        "Oh, I'd love to, but I'm busy on Sunday. Next time?",
        "I regret that I will be unable to attend your lunch.",
        "No. I'm not interested in lunch.",
      ],
      answer: 0,
      why: {
        en: "With a friend, a short, warm no sounds right; office words sound cold, and a flat no sounds rude.",
        te: "స్నేహితులతో క్లుప్తంగా, ఆప్యాయంగా వద్దనడమే సరైనది; ఆఫీసు మాటలు దూరంగా, సూటి 'వద్దు' మొరటుగా వినిపిస్తాయి.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      fixIt: "preposition",
      sentence: "I'll call you ___ Monday with my answer.",
      te: "సోమవారం లోగా నా జవాబు చెప్పడానికి మీకు ఫోన్ చేస్తాను.",
      options: ["by", "within", "till"],
      answer: 0,
      why: {
        en: "By means on that day or before it; within needs a length of time, like within two days.",
        te: "by అంటే ఆ రోజు లోగా; within తర్వాత ఒక సమయం కావాలి, within two days లాగా.",
      },
    },
    {
      id: "p3",
      type: "choose",
      prompt: {
        en: "The shop owner says the sofa is 9,500. Make a polite counter-offer.",
        te: "సోఫా 9,500 అని షాపు ఓనర్ గారు చెప్పారు. మర్యాదగా మీ ధర చెప్పండి.",
      },
      options: ["I could pay 8,000 if you deliver it free.", "I could pay 8,000 if you will deliver it free.", "Give it for 8,000. That's all."],
      answer: 0,
      why: {
        en: "After if, English uses the present even about the future, and could keeps the offer polite.",
        te: "if తర్వాత భవిష్యత్తు గురించైనా present వాడాలి; could వల్ల ఆఫర్ మర్యాదగా ఉంటుంది.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "plural",
      sentence: "The shopkeeper gave a discount of five hundred rupee.",
      wrongIndex: 8,
      fix: "The shopkeeper gave a discount of five hundred rupees.",
      why: {
        en: "After a number above one, rupee takes s, just as Telugu says రూపాయలు, not రూపాయి.",
        te: "ఒకటి కంటే ఎక్కువ సంఖ్య తర్వాత rupee కి s రావాలి; తెలుగులో కూడా రూపాయి కాదు, రూపాయలు అంటాం కదా.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "state-ing",
      situation: {
        en: "A cold call: a caller offers you a loan with no obligation. Say no once, clearly.",
        te: "అడక్కుండానే ఒక కాల్: బలవంతం ఏమీ లేదంటూ ఒకరు లోన్ ఇస్తామంటున్నారు. ఒక్కసారి స్పష్టంగా వద్దనండి.",
      },
      expected: ["Thanks for calling, but I'm not interested in a loan.", "No, thank you. I don't need a loan.", "I don't need a loan, thank you. Goodbye."],
      options: ["No, thank you. I don't need a loan.", "No, thank you. I am not needing a loan.", "Maybe, maybe. Call me some other time."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      situation: {
        en: "The shop owner won't budge from 9,500, and you need a day to decide. Tell her politely.",
        te: "షాపు ఓనర్ గారు 9,500 నుంచి కొంచెం కూడా దిగి రావట్లేదు; నిర్ణయించుకోవడానికి మీకు ఒక రోజు కావాలి. ఆవిడకి మర్యాదగా చెప్పండి.",
      },
      expected: [
        "Let me sleep on it, and I'll call you tomorrow.",
        "Let me think about it. I'll call you tomorrow.",
        "I need a day to decide. I'll call you tomorrow.",
      ],
      options: [
        "Let me sleep on it, and I'll call you tomorrow.",
        "Let me sleep on it, and I call you tomorrow.",
        "I don't like it. Bye.",
      ],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Three calls in one morning", te: "ఒకే పొద్దున మూడు కాల్స్" },
    scene: {
      en: "Your phone rings three times this morning: Geetha from the furniture shop, a bank's sales caller, and your friend Sita.",
      te: "ఈ పొద్దున మీ ఫోన్ మూడుసార్లు మోగింది: ఫర్నిచర్ షాపు నుంచి గీత గారు, బ్యాంక్ సేల్స్ కాల్, మీ స్నేహితురాలు సీత గారు.",
    },
    partner: { en: "Geetha, a sales caller, then Sita", te: "గీత, సేల్స్ కాల్, తర్వాత సీత" },
    skills: [
      { id: "price", label: { en: "Making an offer", te: "ధర మాట్లాడటం" } },
      { id: "no", label: { en: "Saying no", te: "వద్దనడం" } },
      { id: "tone", label: { en: "The right tone", te: "సరైన తీరు" } },
    ],
    turns: [
      {
        partner: "Good morning! This is Geetha from Sri Sai Furniture. Our final price for the sofa is 9,500.",
        te: "గుడ్ మార్నింగ్! శ్రీ సాయి ఫర్నిచర్ నుంచి గీత మాట్లాడుతున్నాను. సోఫాకి మా చివరి ధర 9,500.",
        hint: { en: "Say politely you can't accept that, and offer 8,000 with free delivery.", te: "ఆ ధరకి ఒప్పుకోలేనని మర్యాదగా చెప్పి, ఫ్రీ డెలివరీతో 8,000 అనండి." },
        replies: [
          { say: "I'm afraid I can't accept that. I could pay 8,000 if you deliver it free.", good: true, skill: "price" },
          {
            say: "9,500? That's cheating!",
            good: false,
            skill: "tone",
            react: { en: "Cheating? Please don't say that. Our prices are fair.", te: "మోసమా? అలా అనకండి. మా ధరలు న్యాయంగానే ఉంటాయి." },
          },
        ],
      },
      {
        partner: "Hello, I'm calling from a bank. You have a pre-approved loan, with no obligation.",
        te: "హలో, బ్యాంక్ నుంచి మాట్లాడుతున్నాను. మీకు ఒక ప్రీ-అప్రూవ్డ్ లోన్ ఉంది, బలవంతం ఏమీ లేదు.",
        hint: { en: "Don't wait for the whole sales pitch: say no once, clearly, and end the call.", te: "కొనమని చెప్పే మాటలన్నీ వినే దాకా ఆగకండి: ఒక్కసారి స్పష్టంగా వద్దని, ఫోన్ పెట్టేయండి." },
        replies: [
          { say: "Thanks for calling, but I'm not interested. Goodbye.", good: true, skill: "no" },
          { say: "No, thank you. I don't need a loan. Goodbye.", good: true, skill: "no" },
          { say: "Thanks for calling, but I'm not interesting. Goodbye.", good: false, skill: "no" },
        ],
      },
      {
        partner: "Hi! It's Sita. Are you free for lunch on Sunday? I'm making pulihora.",
        te: "హాయ్! సీతని. ఆదివారం భోజనానికి వస్తారా? పులిహోర చేస్తున్నాను.",
        hint: { en: "Say no warmly, give a short reason, and suggest another day.", te: "ఆప్యాయంగా వద్దని, చిన్న కారణం చెప్పి, ఇంకో రోజు అడగండి." },
        replies: [
          { say: "Oh, I'd love to, but I'm in Nellore on Sunday. How about next week?", good: true, skill: "tone" },
          {
            say: "I regret that I will not be able to attend your lunch.",
            good: false,
            skill: "tone",
            react: { en: "So formal! Are you upset with me?", te: "అంత ఫార్మల్‌గానా! నా మీద కోపంగా ఉన్నారా?" },
          },
        ],
      },
      {
        partner: "No problem! Next Sunday, then. I'll call you on Saturday.",
        te: "పర్లేదు! అయితే వచ్చే ఆదివారం. శనివారం మీకు ఫోన్ చేస్తాను.",
        hint: { en: "Agree, and thank her for asking.", te: "ఒప్పుకుని, పిలిచినందుకు థాంక్స్ చెప్పండి." },
        replies: [
          { say: "Lovely. Thanks so much for asking, Sita!", good: true, skill: "tone" },
          { say: "Lovely. I'll be waiting for call on Saturday!", good: false, skill: "tone", fixIt: "article" },
        ],
      },
    ],
  },
};
