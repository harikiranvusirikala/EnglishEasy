import type { Lesson } from "../../types";

/** Week 110, Day 2 (CURRICULUM §6): I wish + could or a past form for things that can't happen — I wish I could come to the wedding, but I'll be in Delhi. I wish we lived closer. */
export const day: Lesson = {
  id: "hope-wish-i-wish-i-could",
  kind: "lesson",
  title: { en: "I Wish I Could Come", te: "రాగలిగితే బాగుండు" },
  subtitle: "I wish + could or a past form",
  summary: {
    en: "Learn to say sorry about things that can't happen: I wish I could come, but I'll be in Delhi. I wish we lived closer.",
    te: "జరగని వాటి గురించి బాధ చెప్పడం నేర్చుకుందాం: I wish I could come, but I'll be in Delhi. I wish we lived closer.",
  },
  seo: {
    title: "Saying I Wish I Could in English for Telugu Speakers",
    description:
      "Say I wish I could come, but I'll be in Delhi, and I wish we lived closer. Simple lessons for Telugu speakers on wishes that can't come true.",
  },
  pattern: [
    { text: "I", role: "who" },
    { text: "wish", role: "action" },
    { text: "I could come", role: "what" },
    { text: "to the wedding", role: "what" },
  ],
  core: [
    { en: "I wish I could come to the wedding.", te: "పెళ్ళికి రాగలిగితే బాగుండేది.", extra: ["can"] },
    { en: "I wish we lived closer.", te: "మనం ఇంకా దగ్గర్లో ఉంటే బాగుండేది.", extra: ["live"] },
    { en: "I wish you didn't have to move away.", te: "మీరు దూరంగా వెళ్ళాల్సి రాకపోతే బాగుండేది.", extra: ["don't"] },
    { en: "I wish I could come, but I'll be in Delhi.", te: "రాగలిగితే బాగుండేది, కానీ అప్పుడు నేను ఢిల్లీలో ఉంటాను.", extra: ["will"] },
    { en: "If only you could stay a little longer.", te: "మీరు ఇంకొన్నాళ్ళు ఉండగలిగితే ఎంత బాగుండు.", extra: ["can"] },
    { en: "I wish Chennai wasn't so far away.", te: "చెన్నై ఇంత దూరంగా లేకపోతే బాగుండేది.", extra: ["isn't"] },
    { en: "It's a pity you're moving, but let's keep in touch.", te: "మీరు వెళ్ళిపోతున్నారని బాధగా ఉంది, కానీ టచ్‌లో ఉందాం.", extra: ["is"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Think of one thing you can't do this week. Say it aloud with a reason: I wish I could …, but …",
    te: "ఈ వారం మీరు చేయలేని ఒక పని గుర్తు చేసుకోండి. కారణంతో కలిపి గట్టిగా చెప్పండి: I wish I could …, but …",
  },
  words: [
    { en: "far away", te: "చాలా దూరంగా" },
    { en: "move away", te: "దూరంగా వెళ్ళిపోవడం" },
    { en: "if only", te: "… అయితే ఎంత బాగుండు" },
    { en: "it's a pity", te: "బాధగా ఉంది, పాపం" },
    { en: "I'll miss you", te: "మీరు గుర్తొస్తారు" },
  ],
  grammar: ["wish-hope-regret", "can-could", "question-words"],
  topics: ["people", "feelings", "phone"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "I wish + a past form", te: "I wish తర్వాత past form" },
      body: {
        en: "Use I wish for something that can't happen, or isn't true now. After wish, use could or a past form, even for now.",
        te: "జరగని దాని గురించి, లేదా ఇప్పుడు నిజం కాని దాని గురించి I wish వాడండి. wish తర్వాత could గానీ past form గానీ వస్తుంది, అర్థం ఇప్పటిదే అయినా.",
      },
      bridge: {
        te: ["నేను", "పెళ్ళికి", "రాగలిగితే", "బాగుండేది"],
        en: [
          { text: "I", role: "who" },
          { text: "wish", role: "action" },
          { text: "I could come", role: "what" },
          { text: "to the wedding", role: "what" },
        ],
      },
      examples: [
        { en: "I wish I could come to the wedding.", te: "పెళ్ళికి రాగలిగితే బాగుండేది." },
        { en: "I wish Chennai wasn't so far away.", te: "చెన్నై ఇంత దూరంగా లేకపోతే బాగుండేది." },
        { en: "It's a pity you're moving, but let's keep in touch.", te: "మీరు వెళ్ళిపోతున్నారని బాధగా ఉంది, కానీ టచ్‌లో ఉందాం." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Wishes that can't come true", te: "జరగని కోరికలు" },
      items: [
        {
          form: "I wish I could …",
          useFor: { en: "You can't do it, and you feel sorry.", te: "మీరు చేయలేరు, అందుకు బాధగా ఉంది." },
          example: { en: "I wish I could come, but I'll be in Delhi.", te: "రాగలిగితే బాగుండేది, కానీ అప్పుడు నేను ఢిల్లీలో ఉంటాను." },
        },
        {
          form: "I wish + lived, was, had",
          useFor: { en: "A fact now that you want to be different.", te: "ఇప్పటి ఒక నిజం వేరేలా ఉంటే బాగుండు అనుకున్నప్పుడు." },
          example: { en: "I wish we lived closer.", te: "మనం ఇంకా దగ్గర్లో ఉంటే బాగుండేది." },
        },
        {
          form: "I wish … didn't",
          useFor: { en: "Something is happening, and you want it not to.", te: "ఒకటి జరుగుతోంది, అది జరగకపోతే బాగుండు అనుకున్నప్పుడు." },
          example: { en: "I wish you didn't have to move away.", te: "మీరు దూరంగా వెళ్ళాల్సి రాకపోతే బాగుండేది." },
        },
        {
          form: "If only …",
          useFor: { en: "A stronger way to say I wish.", te: "I wish నే ఇంకా గట్టిగా చెప్పే మాట." },
          example: { en: "If only you could stay a little longer.", te: "మీరు ఇంకొన్నాళ్ళు ఉండగలిగితే ఎంత బాగుండు." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      wrong: "I wish we live closer.",
      right: "I wish we lived closer.",
      why: {
        en: "After wish, the verb goes back to the past, even though you mean now.",
        te: "wish తర్వాత verb ని past లోకి మార్చాలి, అర్థం ఇప్పటిదే అయినా.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "question",
      wrong: "Why you are moving to Chennai?",
      right: "Why are you moving to Chennai?",
      why: {
        en: "In a question, are comes before you; Telugu keeps the same order as a statement.",
        te: "ప్రశ్నలో are ముందు, you తర్వాత; తెలుగులో మామూలు వాక్య క్రమమే ఉంటుంది కాబట్టి తప్పు దొర్లుతుంది.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "Your friend invites you to a function on Sunday, but you have a hospital check-up then. What do you say?",
        te: "మీ స్నేహితులు ఆదివారం ఫంక్షన్‌కి పిలిచారు, కానీ ఆ రోజు మీకు హాస్పిటల్‌లో check-up ఉంది. ఏమంటారు?",
      },
      options: [
        "I wish I could come, but I have a check-up.",
        "I wish I can come, but I have a check-up.",
        "I hope I could come, but I have a check-up.",
      ],
      answer: 0,
      why: {
        en: "You can't go, so use wish with could; hope is only for things that may still happen.",
        te: "మీరు వెళ్ళలేరు, అందుకే wish + could; జరిగే అవకాశం ఉంటేనే hope.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "I wish I ___ how to make video calls.",
      te: "నాకు video call చేయడం వస్తే బాగుండేది.",
      options: ["knew", "know", "known"],
      answer: 0,
      why: {
        en: "After wish, use the past knew, though you mean you don't know it now.",
        te: "wish తర్వాత past form knew; అర్థం మాత్రం 'ఇప్పుడు రాదు' అనే.",
      },
    },
    {
      id: "p3",
      type: "choose",
      prompt: {
        en: "Your friend Venkat says: I'm moving to Chennai next month. What is the kindest reply?",
        te: "మీ స్నేహితుడు వెంకట్ గారు 'వచ్చే నెల చెన్నై వెళ్ళిపోతున్నాను' అన్నారు. మంచి జవాబు ఏది?",
      },
      options: [
        "Oh, I'll miss you! I wish you weren't going so far.",
        "Chennai? Why would anyone move there?",
        "Oh, I'll miss you! I wish you aren't going so far.",
      ],
      answer: 0,
      why: {
        en: "Say you'll miss him and use weren't after wish; laughing at his new city hurts him.",
        te: "మిస్ అవుతాను అని చెప్పి, wish తర్వాత weren't వాడండి; ఆయన కొత్త ఊరిని ఎగతాళి చేస్తే బాధపడతారు.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "preposition",
      sentence: "I wish I could visit you in every month.",
      wrongIndex: 6,
      fix: "I wish I could visit you every month.",
      why: {
        en: "Every month needs no in before it; Telugu ప్రతి నెలలో makes people add one.",
        te: "every month ముందు in అక్కర్లేదు; తెలుగులో 'ప్రతి నెలలో' అనడం వల్ల in పెట్టేస్తాం.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      situation: {
        en: "Your cousin's wedding is in Hyderabad on the 15th, but you will be in Delhi then. Tell your cousin.",
        te: "మీ కజిన్ పెళ్ళి 15న హైదరాబాద్‌లో, కానీ అప్పుడు మీరు ఢిల్లీలో ఉంటారు. మీ కజిన్‌కి చెప్పండి.",
      },
      expected: [
        "I wish I could come, but I'll be in Delhi.",
        "I'm so sorry. I wish I could come, but I'll be in Delhi then.",
        "I wish I could come to the wedding, but I'll be in Delhi.",
      ],
      options: ["I wish I could come, but I'll be in Delhi.", "I wish I will come, but I'll be in Delhi.", "I hope I could come, but I'll be in Delhi."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "negative-answer",
      situation: {
        en: "Your friend asks: You won't be at my farewell, will you? You can't go.",
        te: "మీ స్నేహితులు You won't be at my farewell, will you? అని అడిగారు. మీరు వెళ్ళలేరు.",
      },
      expected: ["No, I won't. I wish I could.", "No, I won't. I'm so sorry.", "No, I won't be there. I wish I could come."],
      options: ["No, I won't. I wish I could.", "Yes, I won't. I wish I could.", "No, I won't. I wish I can."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "A friend is moving away", te: "స్నేహితుడు దూరం వెళ్ళిపోతున్నారు" },
    scene: {
      en: "You hear that your old friend Venkat is moving from Guntur to Chennai. You call him.",
      te: "మీ పాత స్నేహితుడు వెంకట్ గారు గుంటూరు నుంచి చెన్నై వెళ్ళిపోతున్నారని విన్నారు. ఆయనకి ఫోన్ చేశారు.",
    },
    partner: { en: "Venkat (an old friend)", te: "వెంకట్ (పాత స్నేహితుడు)" },
    voice: "b",
    skills: [
      { id: "wish", label: { en: "Wishes that can't come true", te: "జరగని కోరికలు చెప్పడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Hello! I was just going to call you.",
        te: "హలో! మీకే ఫోన్ చేద్దామనుకుంటున్నాను.",
        hint: { en: "Greet him, and ask if the news about Chennai is true.", te: "పలకరించి, చెన్నై వార్త నిజమేనా అని అడగండి." },
        replies: [
          { say: "Hi, Venkat! I heard you're moving to Chennai. Is it true?", good: true, skill: "polite" },
          { say: "Hi, Venkat! I heard you're moving to Chennai. It is true?", good: false, skill: "polite", fixIt: "question" },
        ],
      },
      {
        partner: "Yes, my brother lives there, and he wants us nearby.",
        te: "అవును, మా అన్నయ్య అక్కడే ఉంటారు, మేము దగ్గర్లో ఉండాలని అంటున్నారు.",
        hint: { en: "Say you're happy for him, but sad that he's going so far.", te: "సంతోషమని చెప్పి, ఇంత దూరం వెళ్తున్నారని బాధగా ఉందని చెప్పండి." },
        replies: [
          { say: "That's good news, but I wish you weren't going so far.", good: true, skill: "wish" },
          {
            say: "Chennai? It's too hot there. You'll be sorry.",
            good: false,
            skill: "polite",
            react: { en: "Well, it's hot here too! We'll manage.", te: "ఇక్కడ కూడా ఎండగానే ఉందిగా! సర్దుకుంటాం." },
          },
        ],
      },
      {
        partner: "I'll miss you too. We're having a small get-together on Saturday. Will you come?",
        te: "మీరు కూడా నాకు గుర్తొస్తారు. శనివారం చిన్న get-together పెట్టుకుంటున్నాం. వస్తారా?",
        hint: { en: "Say sorry: you can't come, because you'll be at your cousin's wedding in Nellore.", te: "సారీ చెప్పండి: రాలేరు, ఎందుకంటే నెల్లూరులో మీ కజిన్ పెళ్ళికి వెళ్తారు." },
        replies: [
          { say: "I wish I could, but I'll be in Nellore for my cousin's wedding.", good: true, skill: "wish" },
          { say: "I wish I can, but I'll be in Nellore for my cousin's wedding.", good: false, skill: "wish" },
        ],
      },
      {
        partner: "Oh, it's a pity. Let's meet before I leave, then.",
        te: "అయ్యో, పాపం. అయితే నేను వెళ్ళే ముందు కలుద్దాం.",
        hint: { en: "Agree to meet one day this week, and promise to stay in contact.", te: "ఈ వారంలో ఒక రోజు కలుద్దామని ఒప్పుకుని, మాట్లాడుతూ ఉంటామని చెప్పండి." },
        replies: [
          { say: "Yes, let's meet on Thursday. And let's keep in touch!", good: true, skill: "polite" },
          { say: "Yes, let's meet in Thursday. And let's keep in touch!", good: false, skill: "polite", fixIt: "preposition" },
        ],
      },
    ],
  },
};
