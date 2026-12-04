import type { Lesson } from "../../types";

/** Week 104, Day 1 (CURRICULUM §6): refusing an invitation with thanks and a short reason — I'd love to come, but I've already promised to be in Guntur that day. */
export const day: Lesson = {
  id: "saying-no-id-love-to-but",
  kind: "lesson",
  title: { en: "I'd Love To, But …", te: "రావాలనే ఉంది, కానీ …" },
  subtitle: "I'd love to, but … Maybe next time?",
  summary: {
    en: "Learn to say no to an invitation kindly: I'd love to come, but I've already promised to be in Guntur that day. Thanks so much for asking.",
    te: "ఆహ్వానాన్ని మర్యాదగా కాదనడం నేర్చుకుందాం: I'd love to come, but I've already promised to be in Guntur that day. Thanks so much for asking.",
  },
  seo: {
    title: "Saying No to an Invitation in English for Telugu Speakers",
    description:
      "Say I'd love to come, but I'm busy that day and Thanks so much for asking. Simple lessons for Telugu speakers on refusing invitations kindly.",
  },
  pattern: [
    { text: "I'd", role: "who" },
    { text: "love to come,", role: "action" },
    { text: "but I'm busy", role: "what" },
    { text: "that day.", role: "when" },
  ],
  core: [
    { en: "I'd love to come, but I'm busy that day.", te: "రావాలనే ఉంది, కానీ ఆ రోజు నాకు పని ఉంది.", extra: ["coming"] },
    { en: "Thanks so much for asking. Maybe next time?", te: "అడిగినందుకు చాలా థ్యాంక్స్. మరోసారి చూద్దామా?", extra: ["ask"] },
    { en: "I've already promised to be in Guntur that day.", te: "ఆ రోజు గుంటూరులో ఉంటానని ముందే మాట ఇచ్చాను.", extra: ["at"] },
    { en: "It sounds lovely, but I can't be away for so long.", te: "వినడానికి చాలా బాగుంది, కానీ అన్ని రోజులు నేను బయట ఉండలేను.", extra: ["since"] },
    { en: "Please keep me in mind for the next trip.", te: "తర్వాతి ట్రిప్‌కి నన్ను గుర్తుపెట్టుకోండి." },
    { en: "That's sweet of you, but I have a doctor's appointment on Friday.", te: "అడగడం మీ మంచితనం, కానీ శుక్రవారం నాకు డాక్టర్ అపాయింట్‌మెంట్ ఉంది." },
    { en: "Have a wonderful time, and send me some photos!", te: "బాగా ఎంజాయ్ చేయండి, నాకు కొన్ని ఫోటోలు పంపండి!" },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Say a kind no aloud once today, as if a friend invited you: I'd love to come, but I'm busy that day. Thanks so much for asking.",
    te: "ఎవరో స్నేహితులు పిలిచినట్టు ఊహించుకుని, ఈ రోజు ఒకసారి గట్టిగా అనండి: I'd love to come, but I'm busy that day. Thanks so much for asking.",
  },
  words: [
    { en: "I'd love to, but", te: "రావాలనే / చేయాలనే ఉంది, కానీ" },
    { en: "thanks for asking", te: "అడిగినందుకు థ్యాంక్స్" },
    { en: "maybe next time", te: "మరోసారి చూద్దాం" },
    { en: "keep me in mind", te: "నన్ను గుర్తుపెట్టుకోండి" },
    { en: "that's sweet of you", te: "అడగడం మీ మంచితనం" },
  ],
  grammar: ["politeness-softening", "would-like", "connectors", "present-perfect"],
  topics: ["people", "travel", "feelings"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Thanks, a short reason, a next time", te: "థ్యాంక్స్, చిన్న కారణం, మరోసారి" },
      body: {
        en: "To say no to an invitation, first show you would like to come. Then give one short reason, and thank them. A long story sounds like an excuse.",
        te: "ఆహ్వానాన్ని కాదనాలంటే, ముందు రావాలనే ఉందని చెప్పండి. తర్వాత ఒక చిన్న కారణం చెప్పి థ్యాంక్స్ చెప్పండి; పెద్ద కథ సాకులా వినిపిస్తుంది.",
      },
      bridge: {
        te: ["రావాలనే ఉంది,", "కానీ", "ఆ రోజు", "నాకు పని ఉంది"],
        en: [
          { text: "I'd", role: "who" },
          { text: "love to come,", role: "action" },
          { text: "but I'm busy", role: "what" },
          { text: "that day.", role: "when" },
        ],
      },
      examples: [
        { en: "I'd love to come, but I'm busy that day.", te: "రావాలనే ఉంది, కానీ ఆ రోజు నాకు పని ఉంది." },
        { en: "Thanks so much for asking. Maybe next time?", te: "అడిగినందుకు చాలా థ్యాంక్స్. మరోసారి చూద్దామా?" },
        { en: "I've already promised to be in Guntur that day.", te: "ఆ రోజు గుంటూరులో ఉంటానని ముందే మాట ఇచ్చాను." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Kind ways to say no", te: "మర్యాదగా వద్దనే మాటలు" },
      items: [
        {
          form: "I'd love to, but …",
          useFor: { en: "You really would like to go, but you can't.", te: "నిజంగా వెళ్ళాలనే ఉంది, కానీ కుదరనప్పుడు." },
          example: { en: "I'd love to come, but I'm busy that day.", te: "రావాలనే ఉంది, కానీ ఆ రోజు నాకు పని ఉంది." },
        },
        {
          form: "It sounds lovely, but …",
          useFor: { en: "Praise the plan first, then say no.", te: "ముందు ప్లాన్‌ని మెచ్చుకుని, తర్వాత వద్దనడానికి." },
          example: { en: "It sounds lovely, but I can't be away for so long.", te: "వినడానికి చాలా బాగుంది, కానీ అన్ని రోజులు నేను బయట ఉండలేను." },
        },
        {
          form: "Thanks so much for asking.",
          useFor: { en: "Always thank them; they thought of you.", te: "ఎప్పుడూ థ్యాంక్స్ చెప్పండి; వాళ్ళు మిమ్మల్ని గుర్తుపెట్టుకున్నారు." },
          example: { en: "Thanks so much for asking. Maybe next time?", te: "అడిగినందుకు చాలా థ్యాంక్స్. మరోసారి చూద్దామా?" },
        },
        {
          form: "Maybe next time? / Keep me in mind.",
          useFor: { en: "Keep the door open for another day.", te: "ఇంకోసారికి దారి తెరిచి ఉంచడానికి." },
          example: { en: "Please keep me in mind for the next trip.", te: "తర్వాతి ట్రిప్‌కి నన్ను గుర్తుపెట్టుకోండి." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "preposition",
      wrong: "I have to reach to Guntur by Friday.",
      right: "I have to reach Guntur by Friday.",
      why: {
        en: "Reach takes no to after it; Telugu గుంటూరుకి makes us add an extra to.",
        te: "reach తర్వాత to రాదు; తెలుగులో 'గుంటూరుకి' అంటాం కాబట్టి to చేర్చేస్తాం.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      wrong: "I'll try to come. (when you know you can't)",
      right: "I'd love to, but I can't come that day.",
      why: {
        en: "I'll try sounds like a yes, so they wait for you. If you can't come, say so kindly.",
        te: "I'll try అంటే 'వస్తాను' లా వినిపిస్తుంది, వాళ్ళు ఎదురుచూస్తారు. రాలేకపోతే మర్యాదగా చెప్పేయండి.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "Your friend Geetha invites you on a ten-day trip to Kashi. You can't be away so long. Say no kindly.",
        te: "మీ స్నేహితురాలు గీత గారు పది రోజుల కాశీ ట్రిప్‌కి పిలిచారు. మీరు అన్ని రోజులు బయట ఉండలేరు. మర్యాదగా కాదనండి.",
      },
      options: [
        "It sounds lovely, but I can't be away for so long. Thanks for asking.",
        "No, I won't come. Ten days is too long for me. Ask somebody else.",
        "It sounds lovely, but I can't be away since so long. Thanks for asking.",
      ],
      answer: 0,
      why: {
        en: "Praise the plan, give a short reason and thank her; a bare no sounds rude, and since is only for a starting time.",
        te: "ప్లాన్‌ని మెచ్చుకుని, చిన్న కారణం చెప్పి థ్యాంక్స్ చెప్పండి; ఒట్టి 'No' కటువుగా ఉంటుంది, since మొదలైన టైమ్‌కి మాత్రమే.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      fixIt: "plural",
      sentence: "Sorry, I'll be in Hyderabad for three ___ that month.",
      te: "సారీ అండీ, ఆ నెల మూడు వారాలు నేను హైదరాబాద్‌లో ఉంటాను.",
      options: ["weeks", "week", "week's"],
      answer: 0,
      why: {
        en: "After three, the word needs s, like వారాలు in Telugu; don't drop it when you speak fast.",
        te: "మూడు తర్వాత పదానికి s కావాలి, తెలుగులో 'వారాలు' లాగా; వేగంగా మాట్లాడేటప్పుడు s వదిలేయకండి.",
      },
    },
    {
      id: "p3",
      type: "choose",
      prompt: {
        en: "Usha invites you to her housewarming on Sunday. You have already promised to visit your aunt in Nellore. Give your reason.",
        te: "ఉష గారు ఆదివారం గృహప్రవేశానికి పిలిచారు. నెల్లూరులో మీ అత్తయ్యని చూడటానికి వస్తానని మీరు ముందే మాట ఇచ్చారు. కారణం చెప్పండి.",
      },
      options: [
        "I'd love to, but I've already promised to visit my aunt in Nellore.",
        "I'd love to, but I am already promising to visit my aunt in Nellore.",
        "Sunday? I don't go to housewarmings. There's always too much crowd.",
      ],
      answer: 0,
      why: {
        en: "The promise was made earlier and is done, so use I've promised, not -ing; a kind reason never finds fault with their event.",
        te: "మాట ముందే ఇచ్చేశారు, అందుకే -ing కాదు, I've promised; మర్యాదైన కారణం వాళ్ళ ఫంక్షన్‌ని తప్పుపట్టదు.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "article",
      sentence: "It sounds like wonderful plan, but I'm busy that day.",
      wrongIndex: 3,
      fix: "It sounds like a wonderful plan, but I'm busy that day.",
      why: {
        en: "One plan needs a before it; Telugu has no word like a, so we leave it out.",
        te: "ఒక ప్లాన్ కాబట్టి ముందు a కావాలి; తెలుగులో a లాంటి పదం లేదు, అందుకే వదిలేస్తాం.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "negative-answer",
      situation: {
        en: "Your cousin asks: You can't come on Saturday, can you? You can't.",
        te: "మీ కజిన్ You can't come on Saturday, can you? అని అడిగారు. మీరు రాలేరు.",
      },
      expected: ["No, sorry, I can't. Maybe next time?", "No, I can't. I'm sorry.", "No, sorry, I can't make it."],
      options: ["No, sorry, I can't. Maybe next time?", "Yes, sorry, I can't. Maybe next time?", "No, sorry, I can. Maybe next time?"],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "state-ing",
      situation: {
        en: "Your neighbour Ramesh invites you for dinner on Friday, but you have a doctor's appointment. Say no kindly.",
        te: "పక్కింటి రమేష్ గారు శుక్రవారం భోజనానికి పిలిచారు, కానీ మీకు డాక్టర్ అపాయింట్‌మెంట్ ఉంది. మర్యాదగా కాదనండి.",
      },
      expected: [
        "That's sweet of you, but I have a doctor's appointment on Friday.",
        "I'd love to, but I have a doctor's appointment on Friday.",
        "Thanks so much, but I have a doctor's appointment that day.",
      ],
      options: [
        "That's sweet of you, but I have a doctor's appointment on Friday.",
        "That's sweet of you, but I am having a doctor's appointment on Friday.",
        "No, Friday is not possible for me. I have other work.",
      ],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "A ten-day trip", te: "పది రోజుల ట్రిప్" },
    scene: {
      en: "Your old friend Narayana calls you. He and some friends are planning a trip to Kashi.",
      te: "మీ పాత స్నేహితుడు నారాయణ గారు ఫోన్ చేశారు. ఆయన, కొంతమంది స్నేహితులు కాశీ ట్రిప్ ప్లాన్ చేస్తున్నారు.",
    },
    partner: { en: "Narayana (an old friend)", te: "నారాయణ (పాత స్నేహితుడు)" },
    voice: "b",
    skills: [
      { id: "refuse", label: { en: "Saying no kindly", te: "మర్యాదగా వద్దనడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Hello! A few of us are going to Kashi next month, for ten days. Will you join us?",
        te: "హలో! వచ్చే నెల మేము కొంతమందిమి పది రోజులు కాశీకి వెళ్తున్నాం. మీరూ వస్తారా?",
        hint: { en: "Say it sounds wonderful, and ask when exactly they are going.", te: "చాలా బాగుందని చెప్పి, సరిగ్గా ఎప్పుడు వెళ్తున్నారో అడగండి." },
        replies: [
          { say: "That sounds wonderful! When exactly are you going?", good: true, skill: "refuse" },
          { say: "That sounds wonderful! When exactly you are going?", good: false, skill: "refuse", fixIt: "question" },
        ],
      },
      {
        partner: "From the tenth to the twentieth. We're going by train.",
        te: "పదో తేదీ నుంచి ఇరవయ్యో తేదీ వరకు. ట్రైన్‌లో వెళ్తున్నాం.",
        hint: { en: "Say you would like to, but you can't: you have promised to be in Guntur that week.", te: "రావాలనే ఉంది కానీ కుదరదని చెప్పండి: ఆ వారం గుంటూరులో ఉంటానని మాట ఇచ్చారు." },
        replies: [
          { say: "I'd love to come, but I've already promised to be in Guntur that week.", good: true, skill: "refuse" },
          {
            say: "Ten days on a train? No way. That's too much for me.",
            good: false,
            skill: "polite",
            react: { en: "Oh! Well, the train is quite comfortable, you know.", te: "అయ్యో! ట్రైన్ చాలా సౌకర్యంగానే ఉంటుందండీ." },
          },
        ],
      },
      {
        partner: "Oh, that's a pity. So you can't come at all?",
        te: "అయ్యో, పాపం. అంటే మీరు అస్సలు రాలేరా?",
        hint: { en: "Answer the English way: you can't. Then thank him for asking.", te: "ఇంగ్లీష్ పద్ధతిలో జవాబు చెప్పండి: రాలేరు. తర్వాత అడిగినందుకు థ్యాంక్స్ చెప్పండి." },
        replies: [
          { say: "No, I can't, sorry. But thanks so much for asking.", good: true, skill: "refuse" },
          { say: "Yes, I can't, sorry. But thanks so much for asking.", good: false, skill: "refuse", fixIt: "negative-answer" },
        ],
      },
      {
        partner: "No problem. We'll miss you. There's another trip in the winter.",
        te: "పర్వాలేదండీ. మిమ్మల్ని మిస్ అవుతాం. చలికాలంలో ఇంకో ట్రిప్ ఉంది.",
        hint: { en: "Ask him to think of you for that trip, and wish him a good time.", te: "ఆ ట్రిప్‌కి మిమ్మల్ని గుర్తుపెట్టుకోమని చెప్పి, బాగా గడపమని చెప్పండి." },
        replies: [
          { say: "Please keep me in mind for that one. Have a wonderful time!", good: true, skill: "polite" },
          { say: "Please keep me on mind for that one. Have a wonderful time!", good: false, skill: "polite", fixIt: "preposition" },
        ],
      },
    ],
  },
};
