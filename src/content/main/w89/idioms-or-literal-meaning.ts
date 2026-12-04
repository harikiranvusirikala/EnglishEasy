import type { Lesson } from "../../types";

/** Week 89, Day 5 (CURRICULUM §6): idiom or plain meaning, and idioms for friendly talk, not formal letters — Don't worry, it's not the end of the world. I'll keep an eye on your house while you're away. */
export const day: Lesson = {
  id: "idioms-or-literal-meaning",
  kind: "lesson",
  title: { en: "Idiom or Not?", te: "మాట అర్థమా, భావమా?" },
  subtitle: "not the end of the world, pull my leg, call it a day",
  summary: {
    en: "Tell an idiom from plain words, and use idioms with friends, not in formal letters: Don't worry, it's not the end of the world.",
    te: "Idiom కీ మామూలు మాటలకీ తేడా తెలుసుకుందాం; idioms స్నేహితులతో వాడాలి, ఫార్మల్ లెటర్లలో కాదు: Don't worry, it's not the end of the world.",
  },
  seo: {
    title: "Idioms or Plain Meaning in English for Telugu Speakers",
    description:
      "Learn not the end of the world, pull my leg and call it a day, and when to use idioms. Simple lessons for Telugu speakers.",
  },
  pattern: [
    { text: "It", role: "who" },
    { text: "is not", role: "action" },
    { text: "the end of the world.", role: "what" },
  ],
  core: [
    { en: "Don't worry, it's not the end of the world.", te: "కంగారు పడకండి, దానికి కొంపలేమీ మునిగిపోవు.", extra: ["a"] },
    { en: "I'll keep an eye on your house while you're away.", te: "మీరు ఊరిలో లేనప్పుడు మీ ఇంటిని నేను ఓ కంట కనిపెడతాను.", extra: ["in"] },
    { en: "Are you pulling my leg?", te: "మీరు నన్ను ఆట పట్టిస్తున్నారా?", extra: ["pull"] },
    { en: "It's late, so let's call it a day.", te: "లేటైంది, ఈ రోజుకి ఇక చాలు.", extra: ["calls"] },
    { en: "Ramesh got cold feet and didn't sing at the function.", te: "రమేష్ గారు చివరి నిమిషంలో భయపడి function లో పాడలేదు.", extra: ["get"] },
    { en: "Please don't spill the beans about the surprise party.", te: "surprise party గురించి గుట్టు బయటపెట్టకండి." },
    { en: "Idioms are fine with friends, but not in an office letter.", te: "Idioms స్నేహితులతో మాట్లాడేటప్పుడు సరే, కానీ office letter లో వద్దు.", extra: ["idiom"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "When a friend is upset about something small today, tell them kindly: Don't worry, it's not the end of the world.",
    te: "ఈ రోజు ఎవరైనా స్నేహితులు చిన్న విషయానికి బాధపడితే, మర్యాదగా Don't worry, it's not the end of the world అని చెప్పండి.",
  },
  words: [
    { en: "not the end of the world", te: "కొంపలేమీ మునిగిపోవు, పెద్ద సమస్య కాదు" },
    { en: "pull someone's leg", te: "ఆట పట్టించడం" },
    { en: "call it a day", te: "ఈ రోజుకి పని ఆపేయడం" },
    { en: "get cold feet", te: "చివరి నిమిషంలో భయపడి వెనక్కి తగ్గడం" },
    { en: "spill the beans", te: "గుట్టు బయటపెట్టడం" },
  ],
  grammar: ["idioms-collocations", "present-continuous", "will"],
  topics: ["people", "neighbours", "feelings"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Idiom or plain meaning?", te: "Idiom ఆ, మామూలు అర్థమా?" },
      body: {
        en: "Some words can be an idiom or plain words. Pulling my leg means joking, and the scene tells you which meaning it is.",
        te: "కొన్ని మాటలు idiom గానూ, మామూలు అర్థంలోనూ వస్తాయి. Pulling my leg అంటే ఆట పట్టించడం; ఏ అర్థమో సందర్భమే చెప్తుంది.",
      },
      bridge: {
        te: ["ఇది", "ప్రపంచం అంతం", "కాదు"],
        en: [
          { text: "It", role: "who" },
          { text: "is not", role: "action" },
          { text: "the end of the world.", role: "what" },
        ],
      },
      examples: [
        { en: "Don't worry, it's not the end of the world.", te: "కంగారు పడకండి, దానికి కొంపలేమీ మునిగిపోవు." },
        { en: "I'll keep an eye on your house while you're away.", te: "మీరు ఊరిలో లేనప్పుడు మీ ఇంటిని నేను ఓ కంట కనిపెడతాను." },
        { en: "Are you pulling my leg?", te: "మీరు నన్ను ఆట పట్టిస్తున్నారా?" },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Friendly talk or formal?", te: "స్నేహంగానా, ఫార్మల్‌గానా?" },
      items: [
        {
          form: "it's not the end of the world",
          useFor: { en: "Friends, neighbours, chats and messages.", te: "స్నేహితులు, ఇరుగుపొరుగు, కబుర్లు, మెసేజ్‌లు." },
          example: { en: "Don't worry, it's not the end of the world.", te: "కంగారు పడకండి, దానికి కొంపలేమీ మునిగిపోవు." },
        },
        {
          form: "it is not a serious problem",
          useFor: { en: "Office letters, banks and forms: plain words.", te: "office letters, bank, forms: మామూలు మాటలు." },
          example: { en: "The delay is not a serious problem.", te: "ఆలస్యం పెద్ద సమస్య కాదు." },
        },
        {
          form: "let's call it a day",
          useFor: { en: "To stop work for today, with friends or at work.", te: "స్నేహితులతో, పనిలో: ఈ రోజుకి ఆపేద్దాం అనడానికి." },
          example: { en: "It's late, so let's call it a day.", te: "లేటైంది, ఈ రోజుకి ఇక చాలు." },
        },
        {
          form: "keep an eye on",
          useFor: { en: "Watch something for someone; fine with anyone.", te: "ఎవరి కోసమైనా దేన్నైనా కనిపెట్టుకోవడం; ఎవరితోనైనా వాడొచ్చు." },
          example: { en: "I'll keep an eye on your house while you're away.", te: "మీరు ఊరిలో లేనప్పుడు మీ ఇంటిని నేను ఓ కంట కనిపెడతాను." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "question",
      wrong: "What means this idiom?",
      right: "What does this idiom mean?",
      why: {
        en: "A what question with a verb like mean needs does, and mean moves to the end.",
        te: "mean లాంటి verb తో What ప్రశ్నకి does కావాలి, mean చివరికి వెళ్తుంది.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "indian-english",
      wrong: "Kindly keep an eye on my house.",
      right: "Could you please keep an eye on my house?",
      why: {
        en: "Kindly sounds like an old office letter. With a neighbour, could you please is warm and polite.",
        te: "kindly పాత office letter లా వినిపిస్తుంది. పక్కింటివాళ్ళతో could you please అంటే ఆప్యాయంగా, మర్యాదగా ఉంటుంది.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "Your friend laughs and says: I'm just pulling your leg! What does she mean?",
        te: "మీ స్నేహితురాలు నవ్వి I'm just pulling your leg! అన్నారు. ఆవిడ ఉద్దేశం ఏంటి?",
      },
      options: ["She is only joking.", "She wants to hold your leg.", "She is angry with you."],
      answer: 0,
      why: {
        en: "Pulling someone's leg is an idiom for joking, and nobody touches a leg.",
        te: "pulling someone's leg అంటే ఆట పట్టించడం అనే idiom; ఎవరూ కాలు పట్టుకోరు.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "Ramesh got cold ___ and didn't sing at the function.",
      te: "రమేష్ గారు చివరి నిమిషంలో భయపడి function లో పాడలేదు.",
      options: ["feet", "foot", "legs"],
      answer: 0,
      why: {
        en: "The idiom is always cold feet, both feet, never one foot or legs.",
        te: "ఈ idiom ఎప్పుడూ cold feet, రెండు పాదాలు; foot గానీ legs గానీ రావు.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "he-she-s",
      prompt: {
        en: "A friend asks who looks after Fatima's house while she is away. Ramana does.",
        te: "ఫాతిమా గారు ఊరిలో లేనప్పుడు వాళ్ళ ఇంటిని ఎవరు చూసుకుంటారని స్నేహితులు అడిగారు. రమణ గారు చూసుకుంటారు.",
      },
      options: ["Ramana keeps an eye on it.", "Ramana keep an eye on it.", "Ramana keeps an eye in it."],
      answer: 0,
      why: {
        en: "One person takes s on the verb, and this idiom always uses on.",
        te: "ఒక్కరి గురించి అయితే verb కి s వస్తుంది; ఈ idiom లో ఎప్పుడూ on.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "article",
      sentence: "We're tired, so let's call it the day.",
      wrongIndex: 6,
      fix: "We're tired, so let's call it a day.",
      why: {
        en: "The idiom is fixed with a, and it means stop work for today.",
        te: "ఈ idiom లో a నే వస్తుంది; దాని అర్థం ఈ రోజుకి పని ఆపేద్దాం.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "indian-english",
      situation: {
        en: "You are going to Tirupati for a week. Tell your neighbour, and ask her to watch your house.",
        te: "మీరు ఒక వారం తిరుపతి వెళ్తున్నారు. పక్కింటావిడకి చెప్పి, మీ ఇంటిని కనిపెట్టమని అడగండి.",
      },
      expected: [
        "I'll be out of town for a week. Could you keep an eye on my house?",
        "Could you please keep an eye on my house?",
        "I'm going to Tirupati for a week. Could you keep an eye on my house?",
      ],
      options: [
        "I'll be out of town for a week. Could you keep an eye on my house?",
        "I'll be out of station for a week. Could you keep an eye on my house?",
        "I'll be out of town for a week. Could you keep an eye in my house?",
      ],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      situation: {
        en: "Your friend broke a glass at your house and is very upset. Tell her it is not a big problem.",
        te: "మీ ఇంట్లో మీ స్నేహితురాలి చేతిలో గ్లాసు పగిలింది, ఆవిడ చాలా బాధపడుతున్నారు. పరవాలేదు, పెద్ద సమస్యేమీ లేదని చెప్పండి.",
      },
      expected: ["Don't worry, it's not the end of the world.", "It's not the end of the world.", "Don't worry, it's no big deal."],
      options: ["Don't worry, it's not the end of the world.", "Don't worry, it cost an arm and a leg.", "Don't worry, it's easier said than done."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "A line from an English film", te: "ఇంగ్లీష్ సినిమాలో ఒక మాట" },
    scene: {
      en: "Your friend Mohan watched an English film last night. He calls you with a question.",
      te: "మీ స్నేహితుడు మోహన్ గారు నిన్న రాత్రి ఒక ఇంగ్లీష్ సినిమా చూశారు. ఒక సందేహంతో మీకు phone చేశారు.",
    },
    partner: { en: "Mohan (a friend)", te: "మోహన్ (స్నేహితులు)" },
    voice: "b",
    skills: [
      { id: "idioms", label: { en: "Explaining idioms", te: "idioms వివరించడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Hello! I watched an English film last night. I didn't understand one line.",
        te: "హలో! నిన్న రాత్రి ఒక ఇంగ్లీష్ సినిమా చూశాను. ఒక మాట అర్థం కాలేదు.",
        hint: { en: "Ask him politely which line it was.", te: "అది ఏ మాటో మర్యాదగా అడగండి." },
        replies: [
          { say: "Oh? Which line didn't you understand?", good: true, skill: "polite" },
          { say: "Oh? Which line you didn't understand?", good: false, skill: "polite", fixIt: "question" },
        ],
      },
      {
        partner: "A man says to his friend: Are you pulling my leg? But nobody touched his leg!",
        te: "ఒకాయన తన స్నేహితుడితో Are you pulling my leg? అంటారు. కానీ ఎవరూ ఆయన కాలు ముట్టుకోలేదు!",
        hint: { en: "Tell him it is an idiom, and say what it means.", te: "అది idiom అని చెప్పి, దాని అర్థం చెప్పండి." },
        replies: [
          { say: "It's an idiom. It means Are you joking with me?", good: true, skill: "idioms" },
          {
            say: "Ha! You don't even know that? It's so simple.",
            good: false,
            skill: "polite",
            react: { en: "Well, I'm still learning, like everyone!", te: "అదేంటండీ, అందరిలాగే నేనూ ఇంకా నేర్చుకుంటున్నాను!" },
          },
        ],
      },
      {
        partner: "Oh! So can I write it in my letter to the bank?",
        te: "ఓ! అయితే bank కి రాసే letter లో అది రాయొచ్చా?",
        hint: { en: "Say no, and tell him where idioms are used.", te: "వద్దని చెప్పి, idioms ఎక్కడ వాడతారో చెప్పండి." },
        replies: [
          { say: "No. Idioms are for friendly talk, not for formal letters.", good: true, skill: "idioms" },
          { say: "No. Idiom is for friendly talk, not for formal letters.", good: false, skill: "idioms", fixIt: "article" },
        ],
      },
      {
        partner: "That makes sense. Thanks! You explain things very well.",
        te: "అర్థమైంది. థాంక్స్! మీరు చాలా బాగా వివరిస్తారు.",
        hint: { en: "Reply to his thanks, and say goodbye in a friendly way.", te: "ఆయన థాంక్స్‌కి జవాబు ఇచ్చి, స్నేహంగా బై చెప్పండి." },
        replies: [
          { say: "You're welcome! Enjoy your next film.", good: true, skill: "polite" },
          { say: "Welcome! Enjoy your next film.", good: false, skill: "polite", fixIt: "indian-english" },
        ],
      },
    ],
  },
};
