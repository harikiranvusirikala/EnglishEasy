import type { Lesson } from "../../types";

/** Week 84, Day 1 (CURRICULUM §6): recognising the third conditional — If I had known, I would have come to see you. */
export const day: Lesson = {
  id: "if-known-i-would-have-come",
  kind: "lesson",
  title: { en: "If I Had Known", te: "ముందే తెలిసుంటే" },
  subtitle: "If I had known, I would have come",
  summary: {
    en: "Understand a kind way to look back: If I had known, I would have come to see you.",
    te: "అయిపోయిన విషయం గురించి మర్యాదగా 'ముందే తెలిసుంటే' అనడం అర్థం చేసుకుందాం: If I had known, I would have come to see you.",
  },
  seo: {
    title: "If I Had Known in English for Telugu Speakers",
    description:
      "Understand If I had known, I would have come to see you. Simple lessons for Telugu speakers on talking kindly about things that are over.",
  },
  pattern: [
    { text: "If I had known,", role: "when" },
    { text: "I", role: "who" },
    { text: "would have come", role: "action" },
    { text: "to see you.", role: "what" },
  ],
  core: [
    { en: "If I had known, I would have come to see you.", te: "ముందే తెలిసుంటే, మిమ్మల్ని చూడటానికి వస్తాను కదా.", extra: ["know"] },
    { en: "If I had known about the strike, I wouldn't have gone.", te: "సమ్మె గురించి ముందే తెలిసుంటే, అసలు వెళ్ళను కదా.", extra: ["went"] },
    { en: "If I had known you were in hospital, I would have visited you.", te: "మీరు హాస్పిటల్‌లో ఉన్నారని తెలిసుంటే, వచ్చి చూడకుండా ఉంటానా?", extra: ["are"] },
    { en: "If we had left earlier, we would have reached in time.", te: "మేము ఇంకాస్త ముందే బయల్దేరి ఉంటే, సమయానికి చేరుకునేవాళ్ళం.", extra: ["leave"] },
    { en: "I should have called you last week.", te: "పోయిన వారమే మీకు ఫోన్ చేయాల్సింది.", extra: ["call"] },
    { en: "I had no idea. I heard about it too late.", te: "నాకు అస్సలు తెలీదు. చాలా ఆలస్యంగా విన్నాను.", extra: ["listened"] },
    { en: "If you had told me, I would have come with you.", te: "మీరు చెప్పుంటే, మీతో పాటు వస్తాను కదా.", extra: ["tell"] },
  ],
  key: [0, 2, 3, 4],
  tryToday: {
    en: "Think of one thing you missed because nobody told you. Say it in English: If I had known, I would have …",
    te: "ఎవరూ చెప్పకపోవడం వల్ల మీరు మిస్ అయిన ఒక విషయం గుర్తు చేసుకోండి. దాన్ని ఇంగ్లీష్‌లో చెప్పండి: If I had known, I would have …",
  },
  words: [
    { en: "had no idea", te: "అస్సలు తెలీదు" },
    { en: "in time", te: "సమయానికి" },
    { en: "too late", te: "మరీ ఆలస్యంగా, అప్పటికే ఆలస్యమైపోయింది" },
    { en: "inform", te: "తెలియజేయడం, చెప్పడం" },
    { en: "strike", te: "సమ్మె" },
  ],
  grammar: ["conditionals", "past-perfect", "modal-perfects"],
  topics: ["people", "health", "feelings"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Talking about what didn't happen", te: "జరగని దాని గురించి మాట్లాడటం" },
      body: {
        en: "If I had known is about the past, and it did not happen. I didn't know, so I didn't come. Telugu says తెలిసుంటే, వస్తాను కదా.",
        te: "If I had known అయిపోయిన విషయం గురించి. తెలీలేదు, అందుకే రాలేదు. తెలుగులో 'తెలిసుంటే, వస్తాను కదా' అన్నట్టు.",
      },
      bridge: {
        te: ["ముందే తెలిసుంటే,", "మిమ్మల్ని చూడటానికి", "వస్తాను కదా"],
        en: [
          { text: "If I had known,", role: "when" },
          { text: "I", role: "who" },
          { text: "would have come", role: "action" },
          { text: "to see you.", role: "what" },
        ],
      },
      examples: [
        { en: "If I had known, I would have come to see you.", te: "ముందే తెలిసుంటే, మిమ్మల్ని చూడటానికి వస్తాను కదా." },
        { en: "If I had known you were in hospital, I would have visited you.", te: "మీరు హాస్పిటల్‌లో ఉన్నారని తెలిసుంటే, వచ్చి చూడకుండా ఉంటానా?" },
        { en: "If we had left earlier, we would have reached in time.", te: "మేము ఇంకాస్త ముందే బయల్దేరి ఉంటే, సమయానికి చేరుకునేవాళ్ళం." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Saying you didn't know", te: "తెలీదని చెప్పడం" },
      items: [
        {
          form: "I had no idea.",
          useFor: { en: "You didn't know at all.", te: "అస్సలు తెలీనప్పుడు." },
          example: { en: "I had no idea. I heard about it too late.", te: "నాకు అస్సలు తెలీదు. చాలా ఆలస్యంగా విన్నాను." },
        },
        {
          form: "Nobody told me.",
          useFor: { en: "To say gently that no one told you.", te: "ఎవరూ చెప్పలేదని మెల్లగా చెప్పడానికి." },
          example: { en: "Nobody told me about the meeting.", te: "మీటింగ్ గురించి నాకు ఎవరూ చెప్పలేదు." },
        },
        {
          form: "If I had known, I would have …",
          useFor: { en: "What you would have done, if you had known.", te: "తెలిసుంటే ఏం చేసేవారో చెప్పడానికి." },
          example: { en: "If I had known, I would have come to see you.", te: "ముందే తెలిసుంటే, మిమ్మల్ని చూడటానికి వస్తాను కదా." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      wrong: "If I would have known, I would have come.",
      right: "If I had known, I would have come.",
      why: {
        en: "After if, use had, not would have. Would have comes only in the other half.",
        te: "if తర్వాత would have కాదు, had వాడాలి. would have రెండో భాగంలో మాత్రమే వస్తుంది.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "preposition",
      wrong: "Gopal was admitted in the hospital last week.",
      right: "Gopal was admitted to hospital last week.",
      why: {
        en: "English says admitted to hospital. Telugu హాస్పిటల్‌లో చేర్చారు makes people say in.",
        te: "ఇంగ్లీష్‌లో admitted to hospital అంటారు. తెలుగులో 'హాస్పిటల్‌లో' అంటాం కాబట్టి in అనేస్తాం.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "Sita says: If I had known about the function, I would have come. What does she mean?",
        te: "సీత గారు If I had known about the function, I would have come అన్నారు. ఆవిడ ఉద్దేశం ఏంటి?",
      },
      options: ["She didn't know, so she didn't come.", "She knew, but she didn't come.", "She will come to the function."],
      answer: 0,
      why: {
        en: "Had known and would have come are about the past, and neither of them really happened.",
        te: "had known, would have come రెండూ అయిపోయిన దాని గురించే; రెండూ నిజంగా జరగలేదు.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "If I had known, I would have ___ to see you.",
      te: "ముందే తెలిసుంటే, మిమ్మల్ని చూడటానికి వస్తాను కదా.",
      options: ["come", "came", "coming"],
      answer: 0,
      why: {
        en: "After would have, use the third form of the verb: come, gone, seen.",
        te: "would have తర్వాత verb మూడో రూపం వస్తుంది: come, gone, seen.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "negative-answer",
      prompt: {
        en: "Your friend asks: You didn't know I was in hospital? You really didn't know.",
        te: "మీ స్నేహితులు 'నేను హాస్పిటల్‌లో ఉన్నానని మీకు తెలీదా?' అని అడిగారు. మీకు నిజంగా తెలీదు.",
      },
      options: ["No, I didn't. Nobody told me.", "Yes, I didn't. Nobody told me.", "No, I didn't. Nobody didn't tell me."],
      answer: 0,
      why: {
        en: "You did not know, so start with No. Telugu అవును, తెలీదు makes people say Yes.",
        te: "మీకు తెలీదు, అందుకే No తో మొదలుపెట్టాలి. తెలుగులో 'అవును, తెలీదు' అంటాం కాబట్టి Yes అనేస్తాం.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "article",
      sentence: "If we had left earlier, we would have caught last bus.",
      wrongIndex: 9,
      fix: "If we had left earlier, we would have caught the last bus.",
      why: {
        en: "There is only one last bus, so it needs the. Telugu has no word like the.",
        te: "చివరి బస్సు ఒక్కటే, అందుకే ముందు the కావాలి. తెలుగులో the లాంటి పదం లేదు.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      situation: {
        en: "A neighbour says there was a free eye camp yesterday. You didn't know. Say you would have gone.",
        te: "నిన్న ఉచిత కంటి క్యాంప్ జరిగిందని పక్కింటివారు చెప్పారు. మీకు తెలీదు. తెలిసుంటే వెళ్ళేవారని చెప్పండి.",
      },
      expected: ["If I had known, I would have gone.", "If I had known, I'd have gone.", "I had no idea. I would have gone."],
      options: ["If I had known, I would have gone.", "If I would have known, I would have gone.", "If I had known, I would have went."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "question",
      situation: {
        en: "Your friend Gopal was in hospital last week. Ask him gently why he didn't tell you.",
        te: "మీ స్నేహితులు గోపాల్ గారు పోయిన వారం హాస్పిటల్‌లో ఉన్నారు. మీకు ఎందుకు చెప్పలేదని మెల్లగా అడగండి.",
      },
      expected: ["Why didn't you tell me?", "Why didn't you tell me earlier?", "Why didn't you inform me?"],
      options: ["Why didn't you tell me?", "Why you didn't tell me?", "Why didn't you told me?"],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "A friend was in hospital", te: "స్నేహితులు హాస్పిటల్‌లో ఉన్నారు" },
    scene: {
      en: "You heard only today that your friend Gopal was in hospital last week. You call him.",
      te: "మీ స్నేహితులు గోపాల్ గారు పోయిన వారం హాస్పిటల్‌లో ఉన్నారని మీకు ఈ రోజే తెలిసింది. ఆయనకి ఫోన్ చేశారు.",
    },
    partner: { en: "Gopal (a friend)", te: "గోపాల్ (స్నేహితులు)" },
    voice: "b",
    skills: [
      { id: "if", label: { en: "If I had known", te: "ముందే తెలిసుంటే" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Hello! Oh, it's you. How are you?",
        te: "హలో! ఓ, మీరా. ఎలా ఉన్నారు?",
        hint: { en: "Say you are fine, and say you heard only today that he was in hospital.", te: "బాగున్నానని చెప్పి, ఆయన హాస్పిటల్‌లో ఉన్నారని ఈ రోజే విన్నానని చెప్పండి." },
        replies: [
          { say: "I'm fine. I heard only today that you were in hospital.", good: true, skill: "if" },
          { say: "I'm fine. I heard only today morning that you were in hospital.", good: false, skill: "if", fixIt: "indian-english" },
        ],
      },
      {
        partner: "Yes, I had a small operation. I'm much better now.",
        te: "అవునండి, చిన్న ఆపరేషన్ అయింది. ఇప్పుడు చాలా నయం.",
        hint: { en: "Say you are glad, and say you would have visited if you had known.", te: "సంతోషం అని చెప్పి, తెలిసుంటే వచ్చి చూసేవారని చెప్పండి." },
        replies: [
          { say: "I'm so glad. If I had known, I would have visited you.", good: true, skill: "if" },
          {
            say: "Why didn't you tell me? I'm very upset with you.",
            good: false,
            skill: "polite",
            react: { en: "Sorry! I didn't want to worry anyone.", te: "సారీ అండీ! ఎవర్నీ కంగారు పెట్టకూడదనుకున్నాను." },
          },
        ],
      },
      {
        partner: "It's all right. I didn't inform anyone. My cousin was with me.",
        te: "పర్వాలేదు. నేను ఎవరికీ చెప్పలేదు. మా కజిన్ నాతోనే ఉన్నారు.",
        hint: { en: "Ask if you can come and see him this Sunday.", te: "ఈ ఆదివారం వచ్చి చూడొచ్చా అని అడగండి." },
        replies: [
          { say: "Can I come and see you this Sunday?", good: true, skill: "polite" },
          { say: "Can I come and see you on this Sunday?", good: false, skill: "polite", fixIt: "preposition" },
        ],
      },
      {
        partner: "Of course! Come in the evening. We'll have tea together.",
        te: "తప్పకుండా! సాయంత్రం రండి. కలిసి టీ తాగుదాం.",
        hint: { en: "Agree, wish him good health, and say goodbye.", te: "సరే అని, ఆరోగ్యం జాగ్రత్త అని చెప్పి, బై చెప్పండి." },
        replies: [
          { say: "Sure. Take care of yourself. See you on Sunday.", good: true, skill: "polite" },
          { say: "Sure. Take rest. See you on Sunday.", good: false, skill: "polite", fixIt: "indian-english" },
        ],
      },
    ],
  },
};
