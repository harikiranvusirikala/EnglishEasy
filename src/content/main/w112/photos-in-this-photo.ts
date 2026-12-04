import type { Lesson } from "../../types";

/** Week 112, Day 1 (CURRICULUM §6): there is and there are, and where things are in a photo — In this photo, there are about twenty people. On the left, you can see the old water tank. */
export const day: Lesson = {
  id: "photos-in-this-photo",
  kind: "lesson",
  title: { en: "In This Photo", te: "ఈ ఫోటోలో" },
  subtitle: "there are, in the front, on the left",
  summary: {
    en: "Learn to say what is where in a photo: In this photo, there are about twenty people in front of the temple. On the left, you can see the old water tank.",
    te: "ఫోటోలో ఏది ఎక్కడ ఉందో చెప్పడం నేర్చుకుందాం: In this photo, there are about twenty people in front of the temple. On the left, you can see the old water tank.",
  },
  seo: {
    title: "Describing a Photo in English for Telugu Speakers",
    description:
      "Say In this photo, there are about twenty people and On the left, you can see the old water tank. Simple lessons for Telugu speakers.",
  },
  pattern: [
    { text: "In this photo,", role: "what" },
    { text: "there are", role: "action" },
    { text: "about twenty people.", role: "who" },
  ],
  core: [
    { en: "In this photo, there are about twenty people.", te: "ఈ ఫోటోలో దాదాపు ఇరవై మంది ఉన్నారు.", extra: ["is"] },
    { en: "We are standing in front of the temple.", te: "మేము గుడి ముందు నిలబడి ఉన్నాం.", extra: ["on"] },
    { en: "On the left, you can see the old water tank.", te: "ఎడమ వైపు పాత వాటర్ ట్యాంక్ కనిపిస్తోంది.", extra: ["at"] },
    { en: "There is a big banyan tree in the background.", te: "వెనకాల ఒక పెద్ద మర్రిచెట్టు ఉంది.", extra: ["are"] },
    { en: "Our teachers are sitting in the front row.", te: "మా టీచర్లు ముందు వరుసలో కూర్చుని ఉన్నారు.", extra: ["is"] },
    { en: "That's me in the middle, next to Mohan.", te: "మధ్యలో మోహన్ పక్కన ఉన్నది నేనే.", extra: ["at"] },
    { en: "In the foreground, there are three bicycles.", te: "ముందు భాగంలో మూడు సైకిళ్ళు ఉన్నాయి.", extra: ["bicycle"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Pick one photo at home. Say three things about it aloud: In this photo, there are …, On the left …, and In the background ….",
    te: "ఇంట్లో ఒక ఫోటో తీసుకోండి. దాని గురించి మూడు మాటలు గట్టిగా చెప్పండి: In this photo, there are …, On the left …, In the background ….",
  },
  words: [
    { en: "group photo", te: "అందరూ కలిసి దిగిన ఫోటో" },
    { en: "front row", te: "ముందు వరుస" },
    { en: "in the background", te: "వెనకాల, ఫోటో వెనక భాగంలో" },
    { en: "in the foreground", te: "ఫోటో ముందు భాగంలో" },
    { en: "reunion", te: "పాతవాళ్ళంతా మళ్ళీ కలుసుకునే కార్యక్రమం" },
  ],
  grammar: ["there-is-are", "prepositions", "present-continuous"],
  topics: ["people", "feelings", "time"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Say what is where", te: "ఏది ఎక్కడ ఉందో చెప్పండి" },
      body: {
        en: "Start with In this photo. Use there is for one thing and there are for more. Then say where: on the left, in the background.",
        te: "In this photo తో మొదలుపెట్టండి. ఒక్కటైతే there is, ఎక్కువైతే there are. తర్వాత ఎక్కడో చెప్పండి: on the left, in the background.",
      },
      bridge: {
        te: ["ఈ ఫోటోలో", "దాదాపు ఇరవై మంది", "ఉన్నారు"],
        en: [
          { text: "In this photo,", role: "what" },
          { text: "there are", role: "action" },
          { text: "about twenty people.", role: "who" },
        ],
      },
      examples: [
        { en: "In this photo, there are about twenty people.", te: "ఈ ఫోటోలో దాదాపు ఇరవై మంది ఉన్నారు." },
        { en: "On the left, you can see the old water tank.", te: "ఎడమ వైపు పాత వాటర్ ట్యాంక్ కనిపిస్తోంది." },
        { en: "There is a big banyan tree in the background.", te: "వెనకాల ఒక పెద్ద మర్రిచెట్టు ఉంది." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Where in the photo?", te: "ఫోటోలో ఎక్కడ?" },
      items: [
        {
          form: "on the left, on the right",
          useFor: { en: "For the two sides of the photo.", te: "ఫోటోకి రెండు పక్కల కోసం." },
          example: { en: "On the left, you can see the old water tank.", te: "ఎడమ వైపు పాత వాటర్ ట్యాంక్ కనిపిస్తోంది." },
        },
        {
          form: "in the front row, in the foreground",
          useFor: { en: "For people or things nearest to you.", te: "మీకు దగ్గరగా, ముందు ఉన్న మనుషులు, వస్తువులు." },
          example: { en: "Our teachers are sitting in the front row.", te: "మా టీచర్లు ముందు వరుసలో కూర్చుని ఉన్నారు." },
        },
        {
          form: "in the background, at the back",
          useFor: { en: "For things far behind the people.", te: "మనుషుల వెనకాల, దూరంగా ఉన్నవి." },
          example: { en: "There is a big banyan tree in the background.", te: "వెనకాల ఒక పెద్ద మర్రిచెట్టు ఉంది." },
        },
        {
          form: "in the middle",
          useFor: { en: "For the centre of the photo.", te: "ఫోటో మధ్యలో ఉన్నవి." },
          example: { en: "That's me in the middle, next to Mohan.", te: "మధ్యలో మోహన్ పక్కన ఉన్నది నేనే." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "preposition",
      wrong: "At the left, you can see the old water tank.",
      right: "On the left, you can see the old water tank.",
      why: {
        en: "For the sides of a photo, English always says on: on the left, on the right.",
        te: "ఫోటో పక్కల కోసం ఇంగ్లీష్‌లో ఎప్పుడూ on: on the left, on the right. at, in రావు.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "plural",
      wrong: "In this photo, there are about twenty person.",
      right: "In this photo, there are about twenty people.",
      why: {
        en: "After a number, use the plural word; the plural of person is people.",
        te: "సంఖ్య తర్వాత ఎక్కువ అని చూపే మాట కావాలి; person కి ఎక్కువ అంటే people.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "Your friend asks about your reunion photo. Say how many people are in it.",
        te: "మీ స్నేహితులు మీ రీయూనియన్ ఫోటో గురించి అడుగుతున్నారు. అందులో ఎంత మంది ఉన్నారో చెప్పండి.",
      },
      options: [
        "In this photo, there are about twenty people.",
        "In this photo, there is about twenty people.",
        "In this photo, it has about twenty people.",
      ],
      answer: 0,
      why: {
        en: "Twenty people are more than one, so use there are; it has is not used to say what a photo shows.",
        te: "ఇరవై మంది అంటే ఎక్కువ, అందుకే there are; ఫోటోలో ఏముందో చెప్పడానికి it has వాడరు.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      fixIt: "article",
      sentence: "I'm standing in ___ middle, next to Mohan.",
      te: "నేను మధ్యలో, మోహన్ పక్కన నిలబడి ఉన్నాను.",
      options: ["the", "a", "one"],
      answer: 0,
      why: {
        en: "A photo has only one middle, so English says the middle; Telugu మధ్యలో needs no extra word.",
        te: "ఫోటోకి మధ్య ఒక్కటే, అందుకే the middle; తెలుగు 'మధ్యలో' కి వేరే మాట అక్కర్లేదు.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "be",
      prompt: {
        en: "Tell your friend that your old teachers are in the front row.",
        te: "మీ పాత టీచర్లు ముందు వరుసలో ఉన్నారని స్నేహితులకి చెప్పండి.",
      },
      options: [
        "Our teachers are sitting in the front row.",
        "Our teachers sitting in the front row.",
        "Our teachers is sitting in the front row.",
      ],
      answer: 0,
      why: {
        en: "Teachers are more than one, so use are before sitting; Telugu కూర్చుని ఉన్నారు has no separate word for are.",
        te: "టీచర్లు ఒకరి కంటే ఎక్కువ, అందుకే sitting ముందు are; తెలుగులో are కి వేరే మాట ఉండదు.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "plural",
      sentence: "In the foreground, there are three bicycle.",
      wrongIndex: 6,
      fix: "In the foreground, there are three bicycles.",
      why: {
        en: "After a number like three, the word takes s; Telugu సైకిళ్ళు also shows more than one.",
        te: "మూడు లాంటి సంఖ్య తర్వాత మాటకి s వస్తుంది; తెలుగులో 'సైకిళ్ళు' అన్నట్టే.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "plural",
      situation: {
        en: "Your friend asks: How many people are in this photo? There are about thirty.",
        te: "స్నేహితులు How many people are in this photo? అని అడిగారు. దాదాపు ముప్పై మంది ఉన్నారు.",
      },
      expected: ["There are about thirty people.", "About thirty people.", "There are about thirty people in this photo."],
      options: ["There are about thirty people.", "There is about thirty people.", "There are about thirty peoples."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "article",
      situation: {
        en: "Show your friend the big banyan tree far behind everyone in the photo.",
        te: "ఫోటోలో అందరి వెనకాల దూరంగా ఉన్న పెద్ద మర్రిచెట్టుని స్నేహితులకి చూపించండి.",
      },
      expected: [
        "There is a big banyan tree in the background.",
        "In the background, there is a big banyan tree.",
        "You can see a big banyan tree at the back.",
      ],
      options: [
        "There is a big banyan tree in the background.",
        "There is big banyan tree in the background.",
        "There is a big banyan tree on the background.",
      ],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Photos from the reunion", te: "రీయూనియన్ ఫోటోలు" },
    scene: {
      en: "Last week, your old school had a reunion. You are showing the photos on your phone to your friend Imran.",
      te: "పోయిన వారం మీ పాత స్కూల్‌లో రీయూనియన్ జరిగింది. ఆ ఫోటోలని మీ ఫోన్‌లో మీ స్నేహితుడు ఇమ్రాన్ గారికి చూపిస్తున్నారు.",
    },
    partner: { en: "Imran (your friend)", te: "ఇమ్రాన్ (మీ స్నేహితుడు)" },
    voice: "b",
    skills: [
      { id: "where", label: { en: "Saying what is where", te: "ఏది ఎక్కడ ఉందో చెప్పడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Hello! I heard you went to your school reunion. Did you take any photos?",
        te: "హలో! మీరు మీ స్కూల్ రీయూనియన్‌కి వెళ్ళారని విన్నాను. ఫోటోలు ఏమైనా తీశారా?",
        hint: { en: "Say yes, show him the group photo, and say how many people are in it.", te: "అవును అని చెప్పి, గ్రూప్ ఫోటో చూపించి, అందులో ఎంత మంది ఉన్నారో చెప్పండి." },
        replies: [
          { say: "Yes, here's the group photo. There are about twenty people in it.", good: true, skill: "where" },
          { say: "Yes, here's the group photo. There is about twenty people in it.", good: false, skill: "where" },
        ],
      },
      {
        partner: "That's a big group! Where are you all standing?",
        te: "పెద్ద గుంపే! మీరంతా ఎక్కడ నిలబడి ఉన్నారు?",
        hint: { en: "Say you are in front of the temple near your school.", te: "మీ స్కూల్ దగ్గర గుడి ముందు ఉన్నారని చెప్పండి." },
        replies: [
          { say: "We're standing in front of the temple near our school.", good: true, skill: "where" },
          { say: "We're standing in front of temple near our school.", good: false, skill: "where", fixIt: "article" },
        ],
      },
      {
        partner: "Nice. And who's that man in the front row?",
        te: "బాగుంది. ముందు వరుసలో ఉన్నాయన ఎవరు?",
        hint: { en: "Say he is your old maths teacher, and say something kind about him.", te: "ఆయన మీ పాత లెక్కల టీచర్ అని చెప్పి, ఆయన గురించి ఒక మంచి మాట చెప్పండి." },
        replies: [
          { say: "That's our maths teacher. He's eighty now, but still very active.", good: true, skill: "where" },
          {
            say: "Him? Oh, he was the worst teacher in the school.",
            good: false,
            skill: "polite",
            react: { en: "Oh! That's not a very kind thing to say.", te: "అయ్యో! అలా అనడం బాగోలేదండీ." },
          },
        ],
      },
      {
        partner: "It looks like a lovely day. Will you send me this photo?",
        te: "చాలా మంచి రోజులా ఉంది. ఈ ఫోటో నాకు పంపిస్తారా?",
        hint: { en: "Say yes, and tell him how and when you will send it.", te: "అవును అని చెప్పి, ఎలా, ఎప్పుడు పంపిస్తారో చెప్పండి." },
        replies: [
          { say: "Of course. I'll send it on WhatsApp tonight.", good: true, skill: "polite" },
          { say: "Of course. I'll send it in WhatsApp tonight.", good: false, skill: "polite", fixIt: "preposition" },
        ],
      },
    ],
  },
};
