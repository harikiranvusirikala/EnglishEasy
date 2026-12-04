import type { Lesson } from "../../types";

/** Week 102, Day 5 (CURRICULUM §6): closing a short talk — to sum up, thank you for listening, are there any questions? — and answering a question. */
export const day: Lesson = {
  id: "one-minute-to-sum-up",
  kind: "lesson",
  title: { en: "To Sum Up", te: "మొత్తం మీద" },
  subtitle: "close, thank people, take questions",
  summary: {
    en: "Learn to close a short talk and take questions: To sum up, a few small changes will make our park much safer. Thank you for listening. Are there any questions?",
    te: "చిన్న ప్రసంగం ముగించి, ప్రశ్నలు తీసుకోవడం నేర్చుకుందాం: To sum up, a few small changes will make our park much safer. Thank you for listening. Are there any questions?",
  },
  seo: {
    title: "Ending a Short Talk With To Sum Up in English for Telugu Speakers",
    description:
      "Say To sum up, a few small changes will make our park safer. Thank you for listening. Are there any questions? Lessons for Telugu speakers.",
  },
  pattern: [
    { text: "To sum up,", role: "when" },
    { text: "a few small changes", role: "who" },
    { text: "will make", role: "action" },
    { text: "our park much safer", role: "what" },
  ],
  core: [
    { en: "Thank you for listening.", te: "విన్నందుకు థాంక్స్.", extra: ["hearing"] },
    { en: "Are there any questions?", te: "ఏమైనా ప్రశ్నలు ఉన్నాయా?", extra: ["Is"] },
    { en: "To sum up, a few small changes will make our park much safer.", te: "మొత్తం మీద, కొన్ని చిన్న మార్పులతో మన పార్క్ ఇంకా చాలా సురక్షితంగా అవుతుంది.", extra: ["safe"] },
    { en: "That's a good question, thank you.", te: "మంచి ప్రశ్న అడిగారు, థాంక్స్.", extra: ["doubt"] },
    { en: "So, my three points were the lights, the gate and a bench.", te: "అంటే, నా మూడు పాయింట్లు: లైట్లు, గేట్, ఒక బెంచ్.", extra: ["was"] },
    { en: "If we act now, the park will be ready before summer.", te: "ఇప్పుడే మొదలుపెడితే, ఎండాకాలం లోపు పార్క్ సిద్ధమవుతుంది.", extra: ["acts"] },
    { en: "I'm not sure, but I'll find out and tell you.", te: "నాకు సరిగ్గా తెలీదు, కానీ కనుక్కుని మీకు చెప్తాను.", extra: ["finding"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Sum up your day aloud in one sentence, starting with To sum up. Then say Thank you for listening.",
    te: "మీ రోజంతా ఒక్క వాక్యంలో గట్టిగా చెప్పండి, To sum up తో మొదలుపెట్టి. తర్వాత Thank you for listening అనండి.",
  },
  words: [
    { en: "to sum up", te: "మొత్తం మీద, క్లుప్తంగా చెప్పాలంటే" },
    { en: "thank you for listening", te: "విన్నందుకు థాంక్స్" },
    { en: "any questions", te: "ఏమైనా ప్రశ్నలు" },
    { en: "in conclusion", te: "ముగింపుగా (ఫార్మల్)" },
    { en: "wrap up", te: "ముగించడం" },
  ],
  grammar: ["connectors", "yes-no-questions", "conditionals"],
  topics: ["neighbours", "people"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Close clearly, then thank people", te: "స్పష్టంగా ముగించి, థాంక్స్ చెప్పండి" },
      body: {
        en: "To close, say To sum up and your main idea in one sentence. Then thank people and ask if there are any questions.",
        te: "ముగించేటప్పుడు To sum up అని, మీ ముఖ్యమైన మాట ఒక్క వాక్యంలో చెప్పండి. తర్వాత థాంక్స్ చెప్పి, ఏమైనా ప్రశ్నలు ఉన్నాయా అని అడగండి.",
      },
      bridge: {
        te: ["మొత్తం మీద,", "కొన్ని చిన్న మార్పులతో", "మన పార్క్", "సురక్షితంగా అవుతుంది"],
        en: [
          { text: "To sum up,", role: "when" },
          { text: "a few small changes", role: "who" },
          { text: "will make", role: "action" },
          { text: "our park much safer.", role: "what" },
        ],
      },
      examples: [
        { en: "To sum up, a few small changes will make our park much safer.", te: "మొత్తం మీద, కొన్ని చిన్న మార్పులతో మన పార్క్ ఇంకా చాలా సురక్షితంగా అవుతుంది." },
        { en: "Thank you for listening.", te: "విన్నందుకు థాంక్స్." },
        { en: "Are there any questions?", te: "ఏమైనా ప్రశ్నలు ఉన్నాయా?" },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Words to close a talk", te: "ప్రసంగం ముగించే మాటలు" },
      items: [
        {
          form: "To sum up, / In conclusion,",
          useFor: { en: "Say your main idea once more. In conclusion is more formal.", te: "మీ ముఖ్యమైన మాట ఇంకోసారి చెప్పడానికి. In conclusion కొంచెం ఫార్మల్." },
          example: { en: "To sum up, a few small changes will make our park much safer.", te: "మొత్తం మీద, కొన్ని చిన్న మార్పులతో మన పార్క్ ఇంకా చాలా సురక్షితంగా అవుతుంది." },
        },
        {
          form: "Thank you for listening.",
          useFor: { en: "Your last words, before the questions.", te: "ప్రశ్నల ముందు, మీ చివరి మాటలు." },
          example: { en: "Thank you for listening.", te: "విన్నందుకు థాంక్స్." },
        },
        {
          form: "Are there any questions?",
          useFor: { en: "Invite people to ask you something.", te: "మిమ్మల్ని ఏమైనా అడగమని పిలవడానికి." },
          example: { en: "Are there any questions?", te: "ఏమైనా ప్రశ్నలు ఉన్నాయా?" },
        },
        {
          form: "That's a good question.",
          useFor: { en: "Say this first; it gives you a moment to think.", te: "ముందు ఇది అనండి; ఆలోచించుకోడానికి ఒక క్షణం దొరుకుతుంది." },
          example: { en: "That's a good question, thank you.", te: "మంచి ప్రశ్న అడిగారు, థాంక్స్." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "indian-english",
      wrong: "Thank you for hearing. Any doubts?",
      right: "Thank you for listening. Are there any questions?",
      why: {
        en: "Listening is paying attention; in English a doubt means you don't believe something, so ask for questions.",
        te: "శ్రద్ధగా వినడం listening; ఇంగ్లీష్‌లో doubt అంటే నమ్మకం లేకపోవడం, అందుకే questions అని అడగండి.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "question",
      wrong: "You have any questions?",
      right: "Do you have any questions?",
      why: {
        en: "A yes or no question needs Do before you; Telugu ప్రశ్నలు ఉన్నాయా? has no such word.",
        te: "అవును, లేదు ప్రశ్నకి you ముందు Do కావాలి; తెలుగు 'ప్రశ్నలు ఉన్నాయా?' లో అలాంటి పదం ఉండదు.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "You have given all three points. How do you start your last sentence?",
        te: "మీ మూడు పాయింట్లూ చెప్పేశారు. మీ చివరి వాక్యం ఎలా మొదలుపెడతారు?",
      },
      options: [
        "To sum up, a few small changes will make our park safer.",
        "First, a few small changes will make our park safer.",
        "For example, a few small changes will make our park safer.",
      ],
      answer: 0,
      why: {
        en: "To sum up tells people the talk is ending and gives the main idea once more.",
        te: "To sum up అంటే ప్రసంగం ముగుస్తోందని, ముఖ్యమైన మాట మళ్ళీ చెప్తున్నారని అందరికీ తెలుస్తుంది.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "Thank you for listening. ___ there any questions?",
      te: "విన్నందుకు థాంక్స్. ఏమైనా ప్రశ్నలు ఉన్నాయా?",
      options: ["Are", "Is", "Do"],
      answer: 0,
      why: {
        en: "Questions means more than one, so the question starts with Are; Is is for one thing.",
        te: "questions అంటే ఒకటి కంటే ఎక్కువ, అందుకే Are తో మొదలవుతుంది; Is ఒక్కదానికే.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "negative-answer",
      prompt: {
        en: "After your talk, the secretary asks: You don't want a new gate, do you? You do want one.",
        te: "మీ ప్రసంగం తర్వాత సెక్రటరీ గారు You don't want a new gate, do you? అని అడిగారు. మీకు కొత్త గేట్ కావాలి.",
      },
      options: ["Yes, I do. The old one is broken.", "No, I do. The old one is broken.", "Yes, I don't. The old one is broken."],
      answer: 0,
      why: {
        en: "You want it, so English starts with Yes; Telugu లేదు, కావాలి leads people to say No.",
        te: "మీకు కావాలి, అందుకే ఇంగ్లీష్‌లో Yes తో మొదలవుతుంది; తెలుగు 'లేదు, కావాలి' వల్ల No అనేస్తాం.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "article",
      sentence: "To sum up, a few small changes will make park much safer.",
      wrongIndex: 9,
      fix: "To sum up, a few small changes will make the park much safer.",
      why: {
        en: "The park everyone knows needs the before it; Telugu has no word like the.",
        te: "అందరికీ తెలిసిన పార్క్ కాబట్టి ముందు the కావాలి; తెలుగులో the లాంటి పదం లేదు.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "indian-english",
      situation: {
        en: "You have finished your talk. Thank everyone, and invite questions.",
        te: "మీ ప్రసంగం అయిపోయింది. అందరికీ థాంక్స్ చెప్పి, ప్రశ్నలు అడగమనండి.",
      },
      expected: [
        "Thank you for listening. Are there any questions?",
        "Thank you. Are there any questions?",
        "Thank you for listening. Do you have any questions?",
      ],
      options: [
        "Thank you for listening. Are there any questions?",
        "Thank you for listening. Any doubts?",
        "That's all. Now ask me your doubts.",
      ],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "state-ing",
      situation: {
        en: "Someone asks a question you can't answer. Say you're not sure, and promise to find out.",
        te: "ఎవరో మీకు జవాబు తెలీని ప్రశ్న అడిగారు. సరిగ్గా తెలీదని చెప్పి, కనుక్కుని చెప్తానని మాట ఇవ్వండి.",
      },
      expected: [
        "I'm not sure, but I'll find out and tell you.",
        "That's a good question. I'll find out and tell you.",
        "I'm not sure. I'll check and let you know.",
      ],
      options: [
        "I'm not sure, but I'll find out and tell you.",
        "I'm not knowing, but I'll find out and tell you.",
        "I'm not sure, but I'll finding out and tell you.",
      ],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Ending your talk", te: "మీ ప్రసంగం ముగించడం" },
    scene: {
      en: "You are near the end of your talk at the residents' meeting. Geetha, the secretary, is keeping the time.",
      te: "రెసిడెంట్స్ మీటింగ్‌లో మీ ప్రసంగం చివరికి వచ్చింది. సెక్రటరీ గీత గారు టైమ్ చూస్తున్నారు.",
    },
    partner: { en: "Geetha (the association secretary)", te: "గీత (అసోసియేషన్ సెక్రటరీ)" },
    skills: [
      { id: "close", label: { en: "Closing a talk", te: "ప్రసంగం ముగించడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Sorry to stop you, but time is almost up. Could you wrap up, please?",
        te: "మధ్యలో ఆపుతున్నందుకు సారీ, టైమ్ అయిపోవచ్చింది. ముగిస్తారా?",
        hint: { en: "Sum up your talk in one sentence.", te: "మీ ప్రసంగం మొత్తం ఒక్క వాక్యంలో చెప్పండి." },
        replies: [
          { say: "Of course. To sum up, a few small changes will make our park much safer.", good: true, skill: "close" },
          { say: "Of course. To sum up, few small changes will make our park much safer.", good: false, skill: "close", fixIt: "article" },
        ],
      },
      {
        partner: "Thank you. Is that the end of your talk?",
        te: "థాంక్స్. మీ ప్రసంగం అయిపోయిందా?",
        hint: { en: "Say yes, thank everyone for listening, and invite questions.", te: "అవును అని, విన్నందుకు అందరికీ థాంక్స్ చెప్పి, ప్రశ్నలు అడగమనండి." },
        replies: [
          { say: "Yes. Thank you for listening. Are there any questions?", good: true, skill: "close" },
          { say: "Yes. Thank you for listening. You have any questions?", good: false, skill: "close", fixIt: "question" },
        ],
      },
      {
        partner: "Yes, I have one. How much will the new lights cost?",
        te: "అవును, నాది ఒకటి. కొత్త లైట్లకి ఎంత ఖర్చవుతుంది?",
        hint: { en: "Say it's a good question, you're not sure, and you will find out.", te: "మంచి ప్రశ్న అని, మీకు సరిగ్గా తెలీదని, కనుక్కుంటానని చెప్పండి." },
        replies: [
          { say: "That's a good question. I'm not sure, but I'll find out.", good: true, skill: "close" },
          {
            say: "How should I know? Ask the electrician.",
            good: false,
            skill: "polite",
            react: { en: "I only asked because you raised the point.", te: "మీరే ఈ విషయం చెప్పారని అడిగానండీ, అంతే." },
          },
        ],
      },
      {
        partner: "Fine. Please tell us at the next meeting. Thank you.",
        te: "సరే. వచ్చే మీటింగ్‌లో మాకు చెప్పండి. థాంక్స్.",
        hint: { en: "Agree, and thank her and everyone.", te: "ఒప్పుకుని, ఆవిడకీ అందరికీ థాంక్స్ చెప్పండి." },
        replies: [
          { say: "Sure, I'll tell you all at the next meeting. Thank you, everyone.", good: true, skill: "close" },
          { say: "Sure, I'll tell you all at next meeting. Thank you, everyone.", good: false, skill: "close", fixIt: "article" },
        ],
      },
    ],
  },
};
