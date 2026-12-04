import type { Lesson } from "../../types";

/** Week 118, Day 4 (CURRICULUM §6): guiding instead of giving orders — Not quite; hold it a little higher. That's it! You've got it. */
export const day: Lesson = {
  id: "teaching-others-not-quite",
  kind: "lesson",
  title: { en: "Not Quite, Try Again", te: "ఇంకొంచెం, మళ్ళీ ప్రయత్నించండి" },
  subtitle: "Try it like this, Not quite, That's it!",
  summary: {
    en: "Guide a learner kindly instead of giving orders: Not quite; hold it a little higher. That's it! You've got it.",
    te: "ఆజ్ఞాపించకుండా, ఓపికగా దారి చూపించడం నేర్చుకుందాం: Not quite; hold it a little higher. That's it! You've got it.",
  },
  seo: {
    title: "Guiding and Praising a Learner in English for Telugu Speakers",
    description:
      "Say Not quite, try it like this and That's it! You've got it. Guide someone kindly while they learn. Simple lessons for Telugu speakers.",
  },
  pattern: [
    { text: "Try", role: "action" },
    { text: "it", role: "what" },
    { text: "like this", role: "what" },
  ],
  core: [
    { en: "Not quite; hold it a little higher.", te: "ఇంకా సరిగ్గా రాలేదు; కొంచెం పైకి పట్టుకోండి.", extra: ["more"] },
    { en: "That's it! You've got it.", te: "అదీ! మీకు వచ్చేసింది.", extra: ["get"] },
    { en: "Try it like this, with your finger behind the striker.", te: "ఇలా చేసి చూడండి, వేలు striker వెనకాల పెట్టి.", extra: ["back"] },
    { en: "Don't worry, everyone misses at first.", te: "కంగారు పడకండి, మొదట్లో అందరూ మిస్ చేస్తారు.", extra: ["miss"] },
    { en: "Aim at the edge of the coin, not the middle.", te: "కాయిన్ మధ్యలో కాదు, అంచుకి గురి పెట్టండి.", extra: ["on"] },
    { en: "Flick it with your finger; don't push it.", te: "వేలితో టక్కున కొట్టండి; తోయకండి.", extra: ["pushing"] },
    { en: "Much better! A little softer this time, and it'll go in.", te: "చాలా బాగుంది! ఈసారి కొంచెం మెల్లగా కొడితే లోపల పడుతుంది.", extra: ["will"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "When someone near you tries something new today, help with Not quite, try it like this. Praise them with That's it!",
    te: "ఈ రోజు మీ దగ్గర ఎవరైనా కొత్తది ప్రయత్నిస్తే, Not quite, try it like this తో సాయం చేయండి. That's it! అని మెచ్చుకోండి.",
  },
  words: [
    { en: "not quite", te: "ఇంకా సరిగ్గా రాలేదు, ఇంకొంచెం" },
    { en: "striker", te: "carrom లో కొట్టే పెద్ద బిళ్ళ, striker" },
    { en: "flick", te: "వేలితో టక్కున కొట్టడం" },
    { en: "try again", te: "మళ్ళీ ప్రయత్నించండి" },
    { en: "nearly there", te: "దాదాపు వచ్చేసింది" },
  ],
  grammar: ["imperatives", "comparatives-superlatives", "present-perfect"],
  topics: ["people", "neighbours", "feelings"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Guide, don't give orders", te: "ఆజ్ఞాపించకండి, దారి చూపించండి" },
      body: {
        en: "Do this! sounds like an order. A good teacher guides: Try it like this, or Not quite, a little higher. When they get it right, say That's it!",
        te: "Do this! అంటే ఆర్డర్ లాగా ఉంటుంది. మంచి teacher దారి చూపిస్తారు: Try it like this, Not quite. సరిగ్గా చేస్తే That's it! అనండి.",
      },
      bridge: {
        te: ["ఇలా", "చేసి చూడండి"],
        en: [
          { text: "Try", role: "action" },
          { text: "it", role: "what" },
          { text: "like this", role: "what" },
        ],
      },
      examples: [
        { en: "Not quite; hold it a little higher.", te: "ఇంకా సరిగ్గా రాలేదు; కొంచెం పైకి పట్టుకోండి." },
        { en: "That's it! You've got it.", te: "అదీ! మీకు వచ్చేసింది." },
        { en: "Try it like this, with your finger behind the striker.", te: "ఇలా చేసి చూడండి, వేలు striker వెనకాల పెట్టి." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Guide, correct or praise?", te: "దారి చూపడం, సరిచేయడం, మెచ్చుకోవడం" },
      items: [
        {
          form: "Try it like this …",
          useFor: { en: "Show a better way to do it.", te: "ఇంకా మంచి పద్ధతి చూపించడానికి." },
          example: { en: "Try it like this, with your finger behind the striker.", te: "ఇలా చేసి చూడండి, వేలు striker వెనకాల పెట్టి." },
        },
        {
          form: "Not quite; … / Nearly there!",
          useFor: { en: "Almost right: say the one thing to change.", te: "దాదాపు వచ్చేసింది: మార్చాల్సిన ఒక్క విషయం చెప్పండి." },
          example: { en: "Not quite; hold it a little higher.", te: "ఇంకా సరిగ్గా రాలేదు; కొంచెం పైకి పట్టుకోండి." },
        },
        {
          form: "That's it! Well done!",
          useFor: { en: "They got it right.", te: "సరిగ్గా చేశారు." },
          example: { en: "That's it! You've got it.", te: "అదీ! మీకు వచ్చేసింది." },
        },
        {
          form: "Don't worry …",
          useFor: { en: "After a miss, to keep them going.", te: "మిస్ అయినప్పుడు, ధైర్యం చెప్పడానికి." },
          example: { en: "Don't worry, everyone misses at first.", te: "కంగారు పడకండి, మొదట్లో అందరూ మిస్ చేస్తారు." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      wrong: "No, no, wrong! Do it properly.",
      right: "Not quite. Try it like this.",
      why: {
        en: "Wrong! makes a learner give up. Not quite says they are close, and Try it like this shows the way.",
        te: "Wrong! అంటే నేర్చుకునేవారు నిరుత్సాహపడతారు. Not quite దగ్గరికి వచ్చారని చెప్తుంది; Try it like this దారి చూపిస్తుంది.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "negative-answer",
      wrong: "You didn't hit the queen? Yes. (meaning you missed it)",
      right: "You didn't hit the queen? No, I didn't. I missed it by a little.",
      why: {
        en: "English No goes with the fact: you did not hit it. Telugu అవును agrees with the question instead.",
        te: "ఇంగ్లీష్‌లో No జరిగినదానికి సరిపోతుంది: కొట్టలేదు. తెలుగు 'అవును' మాత్రం ప్రశ్నతో ఒప్పుకుంటుంది.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "he-she-s",
      prompt: {
        en: "Your friend Imran has missed his first three shots and looks sad. Cheer him up.",
        te: "మీ స్నేహితుడు ఇమ్రాన్ గారు మొదటి మూడు షాట్లు మిస్ చేశారు, బాధగా ఉన్నారు. ధైర్యం చెప్పండి.",
      },
      options: ["Don't worry, everyone misses at first.", "Don't worry, everyone miss at first.", "Again you missed? This is so easy!"],
      answer: 0,
      why: {
        en: "Everyone is spoken of as one, like he, so the verb takes s. Kind words keep him trying.",
        te: "everyone ని ఒక్కరిలాగా (he లాగా) చూస్తాం, అందుకే verb కి s. మంచి మాట వల్ల ఆయన ప్రయత్నిస్తూనే ఉంటారు.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      fixIt: "preposition",
      sentence: "Aim ___ the edge of the coin, not the middle.",
      te: "కాయిన్ మధ్యలో కాదు, అంచుకి గురి పెట్టండి.",
      options: ["at", "to", "on"],
      answer: 0,
      why: {
        en: "With aim, English uses at for the target. Telugu అంచుకి makes people say to.",
        te: "aim తో గురికి at వాడతారు. తెలుగు 'అంచుకి' వల్ల to అనేస్తాం.",
      },
    },
    {
      id: "p3",
      type: "choose",
      prompt: {
        en: "Imran tries again, and the coin goes straight into the pocket. Praise him.",
        te: "ఇమ్రాన్ గారు మళ్ళీ ప్రయత్నించారు, కాయిన్ నేరుగా pocket లో పడింది. మెచ్చుకోండి.",
      },
      options: ["That's it! You've got it.", "That's it! You've get it.", "Finally! It took you so long."],
      answer: 0,
      why: {
        en: "After have or 've, use the done form got. Praise kindly, so he keeps going.",
        te: "have లేదా 've తర్వాత got వాడాలి. మర్యాదగా మెచ్చుకుంటే ఆయన కొనసాగిస్తారు.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "plural",
      sentence: "Each player gets nine coin of one colour.",
      wrongIndex: 4,
      fix: "Each player gets nine coins of one colour.",
      why: {
        en: "After a number like nine, the thing you count takes s, just as Telugu says బిళ్ళలు.",
        te: "తొమ్మిది లాంటి సంఖ్య తర్వాత లెక్కపెట్టే వస్తువుకి s కావాలి; తెలుగులో 'బిళ్ళలు' అన్నట్టే.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      situation: {
        en: "Imran's shot was almost right, but too hard. Tell him kindly to hit more softly.",
        te: "ఇమ్రాన్ గారి షాట్ దాదాపు సరిగ్గా ఉంది, కానీ మరీ గట్టిగా కొట్టారు. కొంచెం మెల్లగా కొట్టమని మర్యాదగా చెప్పండి.",
      },
      expected: ["Not quite; a little softer this time.", "Nearly there! Try it a little softer.", "Not quite. Hit it a little softer."],
      options: ["Not quite; a little softer this time.", "Not quite; a little more softer this time.", "Wrong again! Why can't you hit softly?"],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "negative-answer",
      situation: {
        en: "Imran asks: You didn't play carrom when you were young, did you? You did, every summer.",
        te: "ఇమ్రాన్ గారు You didn't play carrom when you were young, did you? అని అడిగారు. మీరు ప్రతి వేసవిలో ఆడారు.",
      },
      expected: ["Yes, I did. I played every summer.", "Yes, I did.", "Yes, every summer."],
      options: ["Yes, I did. I played every summer.", "No, I did. I played every summer.", "Yes, I didn't. I played every summer."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "A carrom lesson", te: "carrom పాఠం" },
    scene: {
      en: "At the senior citizens' club, your friend Imran wants to learn carrom. You are at the board together.",
      te: "సీనియర్ సిటిజన్స్ క్లబ్‌లో మీ స్నేహితుడు ఇమ్రాన్ గారు carrom నేర్చుకోవాలనుకుంటున్నారు. ఇద్దరూ బోర్డ్ దగ్గర ఉన్నారు.",
    },
    partner: { en: "Imran (a friend at the club)", te: "ఇమ్రాన్ (క్లబ్‌లో స్నేహితుడు)" },
    voice: "b",
    skills: [
      { id: "guide", label: { en: "Guiding and praising", te: "దారి చూపడం, మెచ్చుకోవడం" } },
      { id: "polite", label: { en: "Teaching kindly", te: "ఓపికగా నేర్పించడం" } },
    ],
    turns: [
      {
        partner: "I've never played carrom. How do I hold the striker?",
        te: "నేను ఎప్పుడూ carrom ఆడలేదు. striker ఎలా పట్టుకోవాలి?",
        hint: { en: "Show him a good way, and say where his finger goes.", te: "ఒక మంచి పద్ధతి చూపించి, వేలు ఎక్కడ పెట్టాలో చెప్పండి." },
        replies: [
          { say: "Try it like this, with your finger behind the striker.", good: true, skill: "guide" },
          { say: "Try it like this, with your finger behind of the striker.", good: false, skill: "guide", fixIt: "preposition" },
        ],
      },
      {
        partner: "Like this? Oh, it went too far to the left.",
        te: "ఇలానా? అయ్యో, మరీ ఎడమ వైపుకి వెళ్ళిపోయింది.",
        hint: { en: "Say it is almost right, and tell him where to aim on the coin.", te: "దాదాపు సరిగ్గా ఉందని చెప్పి, కాయిన్ మీద ఎక్కడ గురి పెట్టాలో చెప్పండి." },
        replies: [
          { say: "Not quite. Aim at the edge of the coin, not the middle.", good: true, skill: "guide" },
          {
            say: "Wrong! Do it properly, Imran.",
            good: false,
            skill: "polite",
            react: { en: "Okay, okay. But please tell me how.", te: "సరే, సరే. కానీ ఎలా చేయాలో చెప్పండి." },
          },
        ],
      },
      {
        partner: "Look, it's in the pocket! I think I'm getting the hang of it.",
        te: "చూడండి, pocket లో పడింది! మెల్లగా వస్తోందనుకుంటా.",
        hint: { en: "Praise him warmly.", te: "ఆయన్ని మనస్ఫూర్తిగా మెచ్చుకోండి." },
        replies: [
          { say: "That's it! You've got it. Well done!", good: true, skill: "guide" },
          { say: "That's it! You've getting it. Well done!", good: false, skill: "guide" },
        ],
      },
      {
        partner: "Thank you! You're a patient teacher. Same time tomorrow?",
        te: "థాంక్స్! మీరు చాలా ఓపికగా నేర్పిస్తారు. రేపు ఇదే టైమ్‌కా?",
        hint: { en: "Agree, and suggest a full game tomorrow.", te: "సరే అని, రేపు పూర్తి ఆట ఆడదామని చెప్పండి." },
        replies: [
          { say: "Yes, see you tomorrow. Let's play a full game.", good: true, skill: "polite" },
          { say: "Yes, see you tomorrow. Let's play full game.", good: false, skill: "polite", fixIt: "article" },
        ],
      },
    ],
  },
};
