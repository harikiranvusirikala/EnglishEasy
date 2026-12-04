import type { Lesson } from "../../types";

/** Week 112, Day 3 (CURRICULUM §6): guessing from a photo with must be, might be, looks like and seems to be — It must be early morning, because the light is soft. */
export const day: Lesson = {
  id: "photos-it-must-be-morning",
  kind: "lesson",
  title: { en: "It Must Be Early Morning", te: "పొద్దున్నే అయ్యుంటుంది" },
  subtitle: "must be, might be, looks like",
  summary: {
    en: "Learn to guess from a photo: It must be early morning, because the light is soft. This looks like a wedding; they might be waiting for the bride.",
    te: "ఫోటో చూసి ఊహించి చెప్పడం నేర్చుకుందాం: It must be early morning, because the light is soft. This looks like a wedding; they might be waiting for the bride.",
  },
  seo: {
    title: "Guessing From a Photo in English for Telugu Speakers",
    description:
      "Say It must be early morning and They might be waiting for the bride. Simple lessons for Telugu speakers on guessing from a photo.",
  },
  pattern: [
    { text: "It", role: "who" },
    { text: "must be", role: "action" },
    { text: "early morning.", role: "when" },
  ],
  core: [
    { en: "It must be early morning, because the light is soft.", te: "వెలుతురు మెత్తగా ఉంది, అందుకే పొద్దున్నే అయ్యుంటుంది.", extra: ["can"] },
    { en: "This looks like a wedding.", te: "ఇది పెళ్ళి లాగా కనిపిస్తోంది.", extra: ["look"] },
    { en: "They might be waiting for the bride.", te: "వాళ్ళు పెళ్ళికూతురి కోసం ఎదురుచూస్తుండొచ్చు.", extra: ["waits"] },
    { en: "He seems to be the bride's father.", te: "ఆయన పెళ్ళికూతురి నాన్నగారిలా ఉన్నారు.", extra: ["seem"] },
    { en: "Judging by the clothes, this must be an old photo.", te: "బట్టలు చూస్తే, ఇది పాత ఫోటో అయ్యుంటుంది.", extra: ["was"] },
    { en: "That can't be Suresh; he wasn't born then.", te: "అది సురేష్ గారు అయ్యుండరు; అప్పటికి ఆయన పుట్టనేలేదు.", extra: ["mustn't"] },
    { en: "The shadows are long, so it might be evening.", te: "నీడలు పొడుగ్గా ఉన్నాయి, అందుకే సాయంత్రం అయ్యుండొచ్చు.", extra: ["can"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Look at any old photo today and make two guesses aloud: It must be …, because …, and They might be ….",
    te: "ఈ రోజు ఏదైనా పాత ఫోటో చూసి, రెండు ఊహలు గట్టిగా చెప్పండి: It must be …, because …, They might be ….",
  },
  words: [
    { en: "judging by", te: "… చూస్తే, … ని బట్టి" },
    { en: "shadow", te: "నీడ" },
    { en: "I'd say", te: "నాకు అనిపిస్తుంది, నా ఉద్దేశంలో" },
    { en: "blurry", te: "మసకగా, స్పష్టంగా లేని" },
    { en: "in the distance", te: "దూరంగా" },
  ],
  grammar: ["might-may", "present-continuous", "connectors"],
  topics: ["people", "time", "feelings"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Guessing from what you see", te: "కనిపించేదాన్ని బట్టి ఊహించడం" },
      body: {
        en: "When you are almost sure, say must be. When it is only possible, say might be. Then give your reason with because.",
        te: "దాదాపు ఖచ్చితంగా అనిపిస్తే must be; అయ్యుండొచ్చు అనిపిస్తే might be. తర్వాత because తో కారణం చెప్పండి.",
      },
      bridge: {
        te: ["పొద్దున్నే", "అయ్యుంటుంది"],
        en: [
          { text: "It", role: "who" },
          { text: "must be", role: "action" },
          { text: "early morning.", role: "when" },
        ],
      },
      examples: [
        { en: "It must be early morning, because the light is soft.", te: "వెలుతురు మెత్తగా ఉంది, అందుకే పొద్దున్నే అయ్యుంటుంది." },
        { en: "This looks like a wedding.", te: "ఇది పెళ్ళి లాగా కనిపిస్తోంది." },
        { en: "They might be waiting for the bride.", te: "వాళ్ళు పెళ్ళికూతురి కోసం ఎదురుచూస్తుండొచ్చు." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "How sure are you?", te: "మీకు ఎంత ఖచ్చితంగా తెలుసు?" },
      items: [
        {
          form: "must be",
          useFor: { en: "You are almost sure, from what you see.", te: "చూసినదాన్ని బట్టి దాదాపు ఖచ్చితంగా తెలుసు." },
          example: { en: "It must be early morning, because the light is soft.", te: "వెలుతురు మెత్తగా ఉంది, అందుకే పొద్దున్నే అయ్యుంటుంది." },
        },
        {
          form: "might be, I'd say",
          useFor: { en: "It is possible, but you are not sure.", te: "అలా అయ్యుండొచ్చు, కానీ ఖచ్చితంగా తెలీదు." },
          example: { en: "They might be waiting for the bride.", te: "వాళ్ళు పెళ్ళికూతురి కోసం ఎదురుచూస్తుండొచ్చు." },
        },
        {
          form: "looks like, seems to be",
          useFor: { en: "Say how something looks to you.", te: "మీకు ఎలా కనిపిస్తోందో చెప్పడానికి." },
          example: { en: "He seems to be the bride's father.", te: "ఆయన పెళ్ళికూతురి నాన్నగారిలా ఉన్నారు." },
        },
        {
          form: "can't be",
          useFor: { en: "You are sure it is not true.", te: "అది నిజం కాదని ఖచ్చితంగా తెలుసు." },
          example: { en: "That can't be Suresh; he wasn't born then.", te: "అది సురేష్ గారు అయ్యుండరు; అప్పటికి ఆయన పుట్టనేలేదు." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "question",
      wrong: "Where this photo was taken?",
      right: "Where was this photo taken?",
      why: {
        en: "In a question, was comes before this photo; Telugu keeps the same order for a question and a sentence.",
        te: "ప్రశ్నలో was ముందు, తర్వాత this photo వస్తాయి; తెలుగులో ప్రశ్నకీ మామూలు వాక్యానికీ వరుస ఒకటే.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      wrong: "It can be early morning, because the light is soft.",
      right: "It must be early morning, because the light is soft.",
      why: {
        en: "For a strong guess, English uses must be; can be means something happens only sometimes.",
        te: "బలమైన ఊహకి must be; can be అంటే అప్పుడప్పుడు అలా జరుగుతుందని అర్థం.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "In an old photo, everyone is wearing new clothes and there are flowers everywhere. Make a strong guess.",
        te: "ఒక పాత ఫోటోలో అందరూ కొత్త బట్టలు వేసుకున్నారు, ఎక్కడ చూసినా పూలే. బలంగా ఊహించి చెప్పండి.",
      },
      options: ["It must be a festival.", "It can be a festival.", "It must a festival."],
      answer: 0,
      why: {
        en: "A strong guess from clues takes must be; must always needs be before a word like festival.",
        te: "ఆధారాలతో బలమైన ఊహకి must be; festival లాంటి మాట ముందు must తో పాటు be తప్పనిసరి.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "I'm not sure, but they ___ be waiting for the bride.",
      te: "నాకు ఖచ్చితంగా తెలీదు, కానీ వాళ్ళు పెళ్ళికూతురి కోసం ఎదురుచూస్తుండొచ్చు.",
      options: ["might", "must", "are"],
      answer: 0,
      why: {
        en: "You are not sure, so use might; must is only for a strong guess.",
        te: "మీకు ఖచ్చితంగా తెలీదు, అందుకే might; must బలమైన ఊహకి మాత్రమే.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "negative-answer",
      prompt: {
        en: "Your friend asks: This isn't your uncle, is it? It isn't him; it's his brother.",
        te: "స్నేహితులు This isn't your uncle, is it? అని అడిగారు. ఆయన కాదు; ఆయన తమ్ముడు.",
      },
      options: ["No, it isn't. It's his brother.", "Yes, it isn't. It's his brother.", "Yes. It's his brother."],
      answer: 0,
      why: {
        en: "It is not your uncle, so start with No; English answers the fact, but Telugu అవును agrees with the question.",
        te: "ఆయన మీ బాబాయ్ కాదు, అందుకే No; ఇంగ్లీష్ జరిగినదానికి జవాబు చెప్తుంది, తెలుగు 'అవును' ప్రశ్నతో ఒప్పుకుంటుంది.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "he-she-s",
      sentence: "He seem to be the bride's father.",
      wrongIndex: 1,
      fix: "He seems to be the bride's father.",
      why: {
        en: "One person, like he, adds s to the verb; Telugu shows the person in a different way.",
        te: "ఒక్కరైతే (he లాగా) verb కి s చేర్చాలి; తెలుగులో మనిషిని వేరే విధంగా చూపిస్తాం.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "question",
      situation: {
        en: "In your friend's old photo, there is a lady in a yellow saree. Ask who she is.",
        te: "మీ స్నేహితుల పాత ఫోటోలో పసుపు చీర కట్టుకున్న ఒకావిడ ఉన్నారు. ఆవిడ ఎవరని అడగండి.",
      },
      expected: ["Who is the lady in the yellow saree?", "Who's that lady in the yellow saree?", "Who might the lady in the yellow saree be?"],
      options: ["Who is the lady in the yellow saree?", "Who the lady in the yellow saree is?", "Who is lady in the yellow saree?"],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      situation: {
        en: "In an old photo, the sun is low and the shadows are long. Guess the time of day.",
        te: "ఒక పాత ఫోటోలో ఎండ వాలిపోయింది, నీడలు పొడుగ్గా ఉన్నాయి. రోజులో ఏ టైమ్ అయ్యుంటుందో ఊహించండి.",
      },
      expected: ["It might be evening.", "It must be evening, because the shadows are long.", "I'd say it's evening."],
      options: ["It might be evening.", "It can be evening.", "It might evening."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "The story behind an old photo", te: "పాత ఫోటో వెనక కథ" },
    scene: {
      en: "You are visiting your friend Satish. On his wall, there is an old black and white photo of a crowd outside a house.",
      te: "మీరు మీ స్నేహితుడు సతీష్ గారి ఇంటికి వెళ్ళారు. గోడ మీద ఒక ఇంటి బయట గుంపుగా ఉన్న పాత black and white ఫోటో ఉంది.",
    },
    partner: { en: "Satish (your friend)", te: "సతీష్ (మీ స్నేహితుడు)" },
    voice: "b",
    skills: [
      { id: "guess", label: { en: "Guessing from a photo", te: "ఫోటో చూసి ఊహించడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "You're looking at that old photo, aren't you? Can you guess what it is?",
        te: "మీరు ఆ పాత ఫోటో చూస్తున్నారు కదా? అది ఏంటో ఊహించి చెప్పగలరా?",
        hint: { en: "Guess what kind of function it is, and give a reason.", te: "అది ఎలాంటి ఫంక్షనో ఊహించి, కారణం చెప్పండి." },
        replies: [
          { say: "It looks like a wedding. There's a big pandal and lots of flowers.", good: true, skill: "guess" },
          { say: "It can be a wedding. There's a big pandal and lots of flowers.", good: false, skill: "guess" },
        ],
      },
      {
        partner: "You're right! It's my uncle's wedding. Why are those people in the distance standing at the gate?",
        te: "కరెక్ట్! అది మా బాబాయ్ పెళ్ళి. దూరంగా గేట్ దగ్గర ఆ మనుషులు ఎందుకు నిలబడి ఉన్నారు?",
        hint: { en: "Say you are not sure, and make a guess about who they are waiting for.", te: "మీకు ఖచ్చితంగా తెలీదని చెప్పి, వాళ్ళు ఎవరి కోసం ఎదురుచూస్తున్నారో ఊహించండి." },
        replies: [
          { say: "I'm not sure. They might be waiting for the bride.", good: true, skill: "guess" },
          { say: "I'm not sure. They must be waiting for the bride.", good: false, skill: "guess" },
          {
            say: "Who cares? It's just an old photo.",
            good: false,
            skill: "polite",
            react: { en: "Well, it means a lot to me.", te: "అదేంటండీ, అది నాకు చాలా విలువైనది." },
          },
        ],
      },
      {
        partner: "Yes, they were! And the little boy in the front, who do you think he is?",
        te: "అవును, అందుకే! ముందు ఉన్న చిన్న అబ్బాయి ఎవరనుకుంటున్నారు?",
        hint: { en: "Make a strong guess that the boy is Satish, and give a reason.", te: "ఆ అబ్బాయి సతీష్ గారే అని బలంగా ఊహించి, కారణం చెప్పండి." },
        replies: [
          { say: "That must be you! You have the same smile.", good: true, skill: "guess" },
          { say: "That must be you! You are having the same smile.", good: false, skill: "guess", fixIt: "state-ing" },
        ],
      },
      {
        partner: "Ha! You guessed it. The photo is a bit blurry, but I love it.",
        te: "హహ! కనిపెట్టేశారు. ఫోటో కొంచెం మసకగా ఉంది, కానీ నాకు చాలా ఇష్టం.",
        hint: { en: "Say something kind about the photo, and thank him for showing it.", te: "ఫోటో గురించి ఒక మంచి మాట చెప్పి, చూపించినందుకు థాంక్స్ చెప్పండి." },
        replies: [
          { say: "It's a lovely photo. Thank you for showing it to me.", good: true, skill: "polite" },
          { say: "It's lovely photo. Thank you for showing it to me.", good: false, skill: "polite", fixIt: "article" },
        ],
      },
    ],
  },
};
