import type { Lesson } from "../../types";

/** Week 89, Day 1 (CURRICULUM §6): idioms for easy and hard — The online form was a piece of cake. Giving up sugar is easier said than done. */
export const day: Lesson = {
  id: "idioms-a-piece-of-cake",
  kind: "lesson",
  title: { en: "A Piece of Cake", te: "చాలా ఈజీ" },
  subtitle: "a piece of cake, easier said than done, get the hang of it",
  summary: {
    en: "Say easy and hard the way people really talk: The online form was a piece of cake. Giving up sugar is easier said than done.",
    te: "ఈజీ, కష్టం అని మామూలుగా మాట్లాడేలా చెప్పడం నేర్చుకుందాం: The online form was a piece of cake. Giving up sugar is easier said than done.",
  },
  seo: {
    title: "Idioms for Easy and Hard in English for Telugu Speakers",
    description:
      "Learn a piece of cake, easier said than done and get the hang of it. Simple lessons for Telugu speakers on everyday English idioms.",
  },
  pattern: [
    { text: "The online form", role: "who" },
    { text: "was", role: "action" },
    { text: "a piece of cake.", role: "what" },
  ],
  core: [
    { en: "The online form was a piece of cake.", te: "online form చాలా ఈజీగా అయిపోయింది.", extra: ["an"] },
    { en: "Giving up sugar is easier said than done.", te: "చక్కెర మానేయడం చెప్పినంత ఈజీ కాదు.", extra: ["give"] },
    { en: "Don't worry, you'll get the hang of it.", te: "కంగారు పడకండి, మీకు అలవాటైపోతుంది.", extra: ["got"] },
    { en: "Booking a train ticket online is no big deal.", te: "online లో train ticket బుక్ చేయడం పెద్ద విషయమేమీ కాదు.", extra: ["are"] },
    { en: "Practice makes perfect, so I use the app every day.", te: "సాధనతోనే పని చక్కగా వస్తుంది, అందుకే రోజూ app వాడతాను.", extra: ["make"] },
    { en: "The passport renewal was a piece of cake this time.", te: "ఈసారి passport renewal చాలా ఈజీగా అయిపోయింది." },
    { en: "At first, video calls were hard, but now I've got the hang of them.", te: "మొదట్లో video calls కష్టంగా ఉండేవి, కానీ ఇప్పుడు అలవాటైపోయింది.", extra: ["it"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Think of one thing that was a piece of cake for you this week, and one that was easier said than done. Say both aloud.",
    te: "ఈ వారం మీకు చాలా ఈజీగా అయిన ఒక పని, చెప్పినంత ఈజీ కాని ఒక పని గుర్తు చేసుకోండి. రెండూ ఇంగ్లీష్‌లో గట్టిగా చెప్పండి.",
  },
  words: [
    { en: "a piece of cake", te: "చాలా ఈజీ, నల్లేరు మీద నడక" },
    { en: "easier said than done", te: "చెప్పడం ఈజీ, చేయడం కష్టం" },
    { en: "get the hang of", te: "అలవాటు పడటం, చేయి తిరగడం" },
    { en: "practice makes perfect", te: "సాధనమున పనులు సమకూరు" },
    { en: "no big deal", te: "పెద్ద విషయం కాదు" },
  ],
  grammar: ["idioms-collocations", "gerunds-infinitives", "past-simple"],
  topics: ["technology", "offices", "feelings"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Idioms: the meaning, not the words", te: "Idioms: పదాల అర్థం కాదు, భావం" },
      body: {
        en: "An idiom is a group of words with a special meaning. A piece of cake means very easy; there is no cake at all.",
        te: "Idiom అంటే ప్రత్యేకమైన భావం ఉన్న మాటల గుంపు. A piece of cake అంటే చాలా ఈజీ, మన 'నల్లేరు మీద నడక' లాగా; అక్కడ cake ఉండదు.",
      },
      bridge: {
        te: ["online form", "చాలా ఈజీగా", "అయిపోయింది"],
        en: [
          { text: "The online form", role: "who" },
          { text: "was", role: "action" },
          { text: "a piece of cake.", role: "what" },
        ],
      },
      examples: [
        { en: "The online form was a piece of cake.", te: "online form చాలా ఈజీగా అయిపోయింది." },
        { en: "Giving up sugar is easier said than done.", te: "చక్కెర మానేయడం చెప్పినంత ఈజీ కాదు." },
        { en: "Don't worry, you'll get the hang of it.", te: "కంగారు పడకండి, మీకు అలవాటైపోతుంది." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Easy or hard?", te: "ఈజీనా, కష్టమా?" },
      items: [
        {
          form: "a piece of cake",
          useFor: { en: "Something was very easy.", te: "ఏదైనా పని చాలా ఈజీగా అయినప్పుడు." },
          example: { en: "The passport renewal was a piece of cake this time.", te: "ఈసారి passport renewal చాలా ఈజీగా అయిపోయింది." },
        },
        {
          form: "no big deal",
          useFor: { en: "It is easy, so there is nothing to worry about.", te: "ఇది పెద్ద విషయం కాదు, కంగారు అక్కర్లేదు అనడానికి." },
          example: { en: "Booking a train ticket online is no big deal.", te: "online లో train ticket బుక్ చేయడం పెద్ద విషయమేమీ కాదు." },
        },
        {
          form: "easier said than done",
          useFor: { en: "It sounds easy, but it is hard to do.", te: "చెప్పడానికి ఈజీగా ఉంటుంది, కానీ చేయడం కష్టం." },
          example: { en: "Giving up sugar is easier said than done.", te: "చక్కెర మానేయడం చెప్పినంత ఈజీ కాదు." },
        },
        {
          form: "get the hang of it",
          useFor: { en: "Something hard slowly becomes easy with practice.", te: "కష్టమైన పని సాధనతో మెల్లగా అలవాటైనప్పుడు." },
          example: {
            en: "At first, video calls were hard, but now I've got the hang of them.",
            te: "మొదట్లో video calls కష్టంగా ఉండేవి, కానీ ఇప్పుడు అలవాటైపోయింది.",
          },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "article",
      wrong: "The online form was piece of cake.",
      right: "The online form was a piece of cake.",
      why: {
        en: "An idiom keeps every word, so a piece of cake always has a. Telugu has no word like a, so people drop it.",
        te: "Idiom లో ప్రతి పదమూ ఉండాలి, అందుకే a piece of cake లో a తప్పనిసరి. తెలుగులో a లాంటి పదం లేదు కాబట్టి వదిలేస్తాం.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "indian-english",
      wrong: "Today morning I renewed my passport. It was a piece of cake.",
      right: "This morning I renewed my passport. It was a piece of cake.",
      why: {
        en: "English says this morning, not today morning. The wrong form comes from Telugu ఈ రోజు పొద్దున.",
        te: "ఇంగ్లీష్‌లో this morning అంటారు, today morning అనరు. 'ఈ రోజు పొద్దున' నుంచి ఈ తప్పు వస్తుంది.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "indian-english",
      prompt: {
        en: "Your neighbour asks about the new bank app. It was very easy for you. Tell her.",
        te: "కొత్త bank app గురించి పక్కింటావిడ అడుగుతున్నారు. మీకు అది చాలా ఈజీగా అనిపించింది. ఆవిడకి చెప్పండి.",
      },
      options: ["It was a piece of cake.", "It was a piece of cake only.", "It was easier said than done."],
      answer: 0,
      why: {
        en: "A piece of cake already means very easy, so it needs no only at the end. The other idiom means hard.",
        te: "a piece of cake అంటేనే చాలా ఈజీ, అందుకే చివర only అక్కర్లేదు. మరో idiom అర్థం కష్టం అని.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "Giving up sugar is easier said than ___.",
      te: "చక్కెర మానేయడం చెప్పినంత ఈజీ కాదు.",
      options: ["done", "did", "doing"],
      answer: 0,
      why: {
        en: "This idiom never changes: done goes with said, so did and doing don't fit.",
        te: "ఈ idiom మారదు: said తో పాటు done వస్తుంది, did, doing రావు.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "duration",
      prompt: {
        en: "A friend asks how long you have used a smartphone. You started five years ago.",
        te: "ఎన్నేళ్ళుగా smartphone వాడుతున్నారని స్నేహితులు అడిగారు. మీరు ఐదేళ్ళ క్రితం మొదలుపెట్టారు.",
      },
      options: ["I've used one for five years.", "I'm using one for five years.", "I've used one since five years."],
      answer: 0,
      why: {
        en: "For a time up to now, English uses have with for. Since needs a starting point, like since twenty twenty.",
        te: "ఇప్పటి వరకూ ఉన్న కాలానికి have, for వాడాలి. since తర్వాత మొదలైన సమయం రావాలి, since 2020 లాగా.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "he-she-s",
      sentence: "My friend Suresh find online forms a piece of cake.",
      wrongIndex: 3,
      fix: "My friend Suresh finds online forms a piece of cake.",
      why: {
        en: "One person, like he or Suresh, adds s to the verb. Telugu has no such s.",
        te: "ఒక్కరి గురించి (he, Suresh లాగా) అయితే verb కి s చేర్చాలి. తెలుగులో ఇలాంటి s ఉండదు.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "be",
      situation: {
        en: "A friend is worried about her first video call with the doctor. Tell her it is easy.",
        te: "doctor తో మొదటి video call గురించి స్నేహితురాలు కంగారు పడుతున్నారు. అది ఈజీ అని ఆవిడకి చెప్పండి.",
      },
      expected: ["Don't worry, it's a piece of cake.", "Don't worry, it's no big deal.", "It's a piece of cake.", "It's very easy. Don't worry."],
      options: ["Don't worry, it's a piece of cake.", "Don't worry, it a piece of cake.", "Don't worry, it's easier said than done."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      situation: {
        en: "Your cousin says: Just stop eating sweets, that's all! You know it is hard to do.",
        te: "మీ కజిన్ 'స్వీట్లు తినడం మానేయండి, అంతే!' అన్నారు. అది చేయడం కష్టమని మీకు తెలుసు.",
      },
      expected: ["That's easier said than done.", "It's easier said than done.", "Easier said than done!"],
      options: ["That's easier said than done.", "That's easy said than done.", "That's a piece of cake."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "How did the passport go?", te: "Passport పని ఎలా అయింది?" },
    scene: {
      en: "You renewed your passport yesterday. Your friend Geetha meets you at the vegetable market.",
      te: "నిన్న మీరు passport renew చేయించుకున్నారు. కూరగాయల మార్కెట్‌లో మీ స్నేహితురాలు గీత గారు కలిశారు.",
    },
    partner: { en: "Geetha (a friend)", te: "గీత (స్నేహితురాలు)" },
    skills: [
      { id: "idioms", label: { en: "Idioms for easy and hard", te: "ఈజీ, కష్టం idioms" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Hello! You went to the passport office yesterday, didn't you?",
        te: "హలో! నిన్న మీరు passport office కి వెళ్ళారు కదా?",
        hint: { en: "Say yes, and say it was very easy, with an idiom.", te: "అవును అని చెప్పి, చాలా ఈజీగా అయిందని ఒక idiom తో చెప్పండి." },
        replies: [
          { say: "Yes, I did. It was a piece of cake!", good: true, skill: "idioms" },
          { say: "Yes, I did. It was piece of cake!", good: false, skill: "idioms", fixIt: "article" },
        ],
      },
      {
        partner: "Really? I'm scared of the online form. Was it hard?",
        te: "నిజమా? online form అంటే నాకు భయం. కష్టంగా ఉందా?",
        hint: { en: "Say it was a little hard at first, but you learned it quickly.", te: "మొదట్లో కొంచెం కష్టంగా ఉందని, కానీ త్వరగా అలవాటైందని చెప్పండి." },
        replies: [
          { say: "A little at first, but I soon got the hang of it.", good: true, skill: "idioms" },
          {
            say: "No, it's very easy. Only you find everything hard.",
            good: false,
            skill: "polite",
            react: { en: "Well, I'm not very good with computers!", te: "అదేంటండీ, నాకు computer అంత బాగా రాదు, అంతే!" },
          },
        ],
      },
      {
        partner: "My passport expires next year. Will you help me with the form?",
        te: "నా passport వచ్చే ఏడాది expire అవుతుంది. form నింపడంలో నాకు సాయం చేస్తారా?",
        hint: { en: "Agree happily, and tell her not to worry.", te: "సంతోషంగా ఒప్పుకుని, కంగారు పడొద్దని చెప్పండి." },
        replies: [
          { say: "Of course! Don't worry, it's no big deal.", good: true, skill: "idioms" },
          { say: "Sure! I'll help you. It's easier than you think.", good: true, skill: "idioms" },
          { say: "Of course! Don't worry, it no big deal.", good: false, skill: "idioms", fixIt: "be" },
        ],
      },
      {
        partner: "Thank you so much! Shall we do it on Sunday morning?",
        te: "చాలా థాంక్స్! ఆదివారం పొద్దున చేద్దామా?",
        hint: { en: "Agree, and say goodbye in a friendly way.", te: "ఒప్పుకుని, స్నేహంగా బై చెప్పండి." },
        replies: [
          { say: "Sunday morning is fine. See you then!", good: true, skill: "polite" },
          { say: "Sunday morning is fine. I will do the needful.", good: false, skill: "polite", fixIt: "indian-english" },
        ],
      },
    ],
  },
};
