import type { Lesson } from "../../types";

/** Week 112, Day 5 (CURRICULUM §6): describing one photo fully, what, who, where and how you feel — This is my favourite photo because it reminds me of my first trip to the sea. */
export const day: Lesson = {
  id: "photos-my-favourite-photo",
  kind: "lesson",
  title: { en: "My Favourite Photo", te: "నాకు బాగా నచ్చిన ఫోటో" },
  subtitle: "It reminds me of …",
  summary: {
    en: "Learn to describe one photo fully and say how you feel: This is my favourite photo because it reminds me of my first trip to the sea. Everyone looks so happy, even though it was raining.",
    te: "ఒక ఫోటో గురించి పూర్తిగా చెప్పి, మీ భావం చెప్పడం నేర్చుకుందాం: This is my favourite photo because it reminds me of my first trip to the sea. Everyone looks so happy, even though it was raining.",
  },
  seo: {
    title: "Describing Your Favourite Photo in English for Telugu Speakers",
    description:
      "Say This is my favourite photo because it reminds me of my first trip to the sea. Simple lessons for Telugu speakers on describing a photo.",
  },
  pattern: [
    { text: "It", role: "who" },
    { text: "reminds me of", role: "action" },
    { text: "my first trip to the sea.", role: "what" },
  ],
  core: [
    { en: "This is my favourite photo.", te: "ఇది నాకు బాగా నచ్చిన ఫోటో.", extra: ["are"] },
    { en: "It reminds me of my first trip to the sea.", te: "ఇది చూస్తే మొదటిసారి సముద్రం చూడటానికి వెళ్ళిన ట్రిప్ గుర్తొస్తుంది.", extra: ["remind"] },
    { en: "Everyone looks so happy, even though it was raining.", te: "వర్షం పడుతున్నా అందరూ చాలా సంతోషంగా కనిపిస్తున్నారు.", extra: ["look"] },
    { en: "It was taken at RK Beach in Visakhapatnam.", te: "దీన్ని విశాఖపట్నంలో RK బీచ్ దగ్గర తీశారు.", extra: ["on"] },
    { en: "We are all standing in the waves, holding hands.", te: "మేమంతా చేతులు పట్టుకుని అలల్లో నిలబడి ఉన్నాం.", extra: ["hand"] },
    { en: "It brings back lovely memories every time I see it.", te: "చూసిన ప్రతిసారీ మంచి జ్ఞాపకాలు గుర్తొస్తాయి.", extra: ["bring"] },
    { en: "This photo is very close to my heart.", te: "ఈ ఫోటో నా మనసుకి చాలా దగ్గర.", extra: ["near"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Choose your favourite photo. Say four things about it aloud: what it is, who is in it, where it was taken, and how it makes you feel.",
    te: "మీకు బాగా నచ్చిన ఫోటో ఒకటి ఎంచుకోండి. దాని గురించి నాలుగు మాటలు గట్టిగా చెప్పండి: అది ఏంటి, అందులో ఎవరున్నారు, ఎక్కడ తీశారు, చూస్తే మీకు ఎలా అనిపిస్తుంది.",
  },
  words: [
    { en: "reminds me of", te: "… ని గుర్తు చేస్తుంది" },
    { en: "bring back memories", te: "పాత జ్ఞాపకాలు గుర్తుకు తేవడం" },
    { en: "precious", te: "చాలా విలువైన, అపురూపమైన" },
    { en: "close to my heart", te: "నా మనసుకి దగ్గరైన" },
    { en: "treasure", te: "అపురూపంగా దాచుకునే వస్తువు" },
  ],
  grammar: ["present-simple", "present-continuous", "passive-voice", "connectors"],
  topics: ["travel", "feelings", "people"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "What, who, where, and how you feel", te: "ఏంటి, ఎవరు, ఎక్కడ, మీకు ఎలా అనిపిస్తుంది" },
      body: {
        en: "Say what the photo is, who is in it and where it was taken. End with your feeling: it reminds me of …, it is close to my heart.",
        te: "ఫోటో ఏంటో, అందులో ఎవరున్నారో, ఎక్కడ తీశారో చెప్పండి. చివర మీ భావం చెప్పండి: it reminds me of …, it is close to my heart.",
      },
      bridge: {
        te: ["ఇది చూస్తే", "నా మొదటి సముద్రం ట్రిప్", "గుర్తొస్తుంది"],
        en: [
          { text: "It", role: "who" },
          { text: "reminds me of", role: "action" },
          { text: "my first trip to the sea.", role: "what" },
        ],
      },
      examples: [
        { en: "This is my favourite photo.", te: "ఇది నాకు బాగా నచ్చిన ఫోటో." },
        { en: "It reminds me of my first trip to the sea.", te: "ఇది చూస్తే మొదటిసారి సముద్రం చూడటానికి వెళ్ళిన ట్రిప్ గుర్తొస్తుంది." },
        { en: "Everyone looks so happy, even though it was raining.", te: "వర్షం పడుతున్నా అందరూ చాలా సంతోషంగా కనిపిస్తున్నారు." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Four parts of a good description", te: "ఫోటో గురించి బాగా చెప్పడానికి నాలుగు భాగాలు" },
      items: [
        {
          form: "What it is",
          useFor: { en: "Start by saying what the photo is.", te: "ముందు ఫోటో ఏంటో చెప్పండి." },
          example: { en: "This is my favourite photo.", te: "ఇది నాకు బాగా నచ్చిన ఫోటో." },
        },
        {
          form: "Where it was taken",
          useFor: { en: "Say the place, with was taken.", te: "was taken తో చోటు చెప్పండి." },
          example: { en: "It was taken at RK Beach in Visakhapatnam.", te: "దీన్ని విశాఖపట్నంలో RK బీచ్ దగ్గర తీశారు." },
        },
        {
          form: "Who and what they are doing",
          useFor: { en: "Say who is in it, with is or are and -ing.", te: "అందులో ఎవరున్నారో, ఏం చేస్తున్నారో is, are, -ing తో చెప్పండి." },
          example: { en: "We are all standing in the waves, holding hands.", te: "మేమంతా చేతులు పట్టుకుని అలల్లో నిలబడి ఉన్నాం." },
        },
        {
          form: "How you feel",
          useFor: { en: "End with what the photo means to you.", te: "ఆ ఫోటో మీకు ఎంత ముఖ్యమో చెప్పి ముగించండి." },
          example: { en: "It brings back lovely memories every time I see it.", te: "చూసిన ప్రతిసారీ మంచి జ్ఞాపకాలు గుర్తొస్తాయి." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "state-ing",
      wrong: "I am liking this photo very much.",
      right: "I like this photo very much.",
      why: {
        en: "Like is a feeling, not an action, so it takes no -ing.",
        te: "like ఒక భావం, పని కాదు; అందుకే దానికి -ing రాదు.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "article",
      wrong: "It reminds me of my first trip to sea.",
      right: "It reminds me of my first trip to the sea.",
      why: {
        en: "English says the sea and the beach, because there is one sea everyone knows.",
        te: "ఇంగ్లీష్‌లో the sea, the beach అంటారు; అందరికీ తెలిసిన సముద్రం కాబట్టి the.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "he-she-s",
      prompt: {
        en: "Tell your friend why you love this photo of your first trip to Araku.",
        te: "మొదటిసారి అరకు వెళ్ళినప్పటి ఈ ఫోటో మీకు ఎందుకు ఇష్టమో స్నేహితులకి చెప్పండి.",
      },
      options: [
        "It reminds me of my first trip to Araku.",
        "It remind me of my first trip to Araku.",
        "It reminds my first trip to Araku.",
      ],
      answer: 0,
      why: {
        en: "It is one thing, so the verb takes s, and reminds needs me of after it.",
        te: "it ఒక్కటే, అందుకే verb కి s; reminds తర్వాత me of తప్పనిసరి.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "Everyone looks so happy, ___ it was raining.",
      te: "వర్షం పడుతున్నా అందరూ చాలా సంతోషంగా కనిపిస్తున్నారు.",
      options: ["even though", "despite", "in spite"],
      answer: 0,
      why: {
        en: "Before a full sentence like it was raining, use even though; despite needs a word like the rain.",
        te: "it was raining లాంటి పూర్తి వాక్యం ముందు even though; despite తర్వాత the rain లాంటి మాట మాత్రమే.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "negative-answer",
      prompt: {
        en: "Mary asks: You didn't take this photo yourself, did you? Your cousin took it.",
        te: "మేరీ గారు You didn't take this photo yourself, did you? అని అడిగారు. మీ కజిన్ తీశారు.",
      },
      options: ["No, I didn't. My cousin took it.", "Yes, I didn't. My cousin took it.", "Yes. My cousin took it."],
      answer: 0,
      why: {
        en: "You did not take it, so start with No; Telugu అవును agrees with the question instead.",
        te: "మీరు తీయలేదు, అందుకే No తో మొదలుపెట్టాలి; తెలుగు 'అవును' ప్రశ్నతో ఒప్పుకుంటుంది.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "preposition",
      sentence: "It was taken in RK Beach in Visakhapatnam.",
      wrongIndex: 3,
      fix: "It was taken at RK Beach in Visakhapatnam.",
      why: {
        en: "A place like a beach takes at; in is for a town or a city.",
        te: "బీచ్ లాంటి చోటుకి at; in ఊరికి, సిటీకి.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "plural",
      situation: {
        en: "Mary asks how you feel when you see this photo. It brings back happy memories.",
        te: "ఈ ఫోటో చూస్తే మీకు ఎలా అనిపిస్తుందని మేరీ గారు అడిగారు. సంతోషకరమైన జ్ఞాపకాలు గుర్తొస్తాయి.",
      },
      expected: ["It brings back happy memories.", "It brings back lovely memories every time I see it.", "It makes me very happy."],
      options: ["It brings back happy memories.", "It bring back happy memories.", "It brings back happy memory."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "be",
      situation: {
        en: "Tell Mary that everyone in the photo is standing in the waves.",
        te: "ఫోటోలో అందరూ అలల్లో నిలబడి ఉన్నారని మేరీ గారికి చెప్పండి.",
      },
      expected: ["We are all standing in the waves.", "Everyone is standing in the waves.", "We're all standing in the waves, holding hands."],
      options: ["We are all standing in the waves.", "We all standing in the waves.", "We are all stand in the waves."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "My favourite photo", te: "నాకు బాగా నచ్చిన ఫోటో" },
    scene: {
      en: "Your friend Mary has come over for tea. She sees a photo in a frame on your table.",
      te: "మీ స్నేహితురాలు మేరీ గారు టీ తాగడానికి వచ్చారు. మీ టేబుల్ మీద ఫ్రేమ్‌లో ఉన్న ఒక ఫోటో చూశారు.",
    },
    partner: { en: "Mary (your friend)", te: "మేరీ (మీ స్నేహితురాలు)" },
    skills: [
      { id: "describe", label: { en: "Describing a photo fully", te: "ఫోటో గురించి పూర్తిగా చెప్పడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "What a lovely photo! Is this you, at the beach?",
        te: "ఎంత బాగుందో ఫోటో! బీచ్ దగ్గర ఉన్నది మీరేనా?",
        hint: { en: "Say yes, it is your favourite photo, and say where it was taken.", te: "అవును, ఇది మీకు బాగా నచ్చిన ఫోటో అని చెప్పి, ఎక్కడ తీశారో చెప్పండి." },
        replies: [
          { say: "Yes! It's my favourite photo. It was taken at RK Beach.", good: true, skill: "describe" },
          { say: "Yes! It's my favourite photo. It was taken in RK Beach.", good: false, skill: "describe", fixIt: "preposition" },
        ],
      },
      {
        partner: "Why is it your favourite?",
        te: "ఇదే ఎందుకు బాగా నచ్చింది?",
        hint: { en: "Give the reason: say what the photo makes you remember.", te: "కారణం చెప్పండి: ఆ ఫోటో చూస్తే మీకు ఏం గుర్తొస్తుందో." },
        replies: [
          { say: "Because it reminds me of my first trip to the sea.", good: true, skill: "describe" },
          { say: "Because it reminds me my first trip to the sea.", good: false, skill: "describe" },
        ],
      },
      {
        partner: "Everyone looks wet! Was it raining?",
        te: "అందరూ తడిసిపోయినట్టున్నారు! వర్షం పడుతోందా?",
        hint: { en: "Say yes, but say you all had a wonderful time anyway.", te: "అవును అని చెప్పి, అయినా అందరూ బాగా ఆనందించారని చెప్పండి." },
        replies: [
          { say: "Yes. Even though it was raining, we had a wonderful time.", good: true, skill: "describe" },
          {
            say: "Obviously. Can't you see the clouds?",
            good: false,
            skill: "polite",
            react: { en: "Oh, I was only asking!", te: "అయ్యో, ఊరికే అడిగానండీ!" },
          },
        ],
      },
      {
        partner: "It's a precious photo. You must treasure it! Thanks for telling me about it.",
        te: "ఇది చాలా విలువైన ఫోటో. అపురూపంగా దాచుకోండి! దాని గురించి చెప్పినందుకు థాంక్స్.",
        hint: { en: "Say how much the photo means to you, and offer her more tea.", te: "ఆ ఫోటో మీకు ఎంత దగ్గరో చెప్పి, ఇంకొంచెం టీ కావాలా అని అడగండి." },
        replies: [
          { say: "It's very close to my heart. Would you like some more tea?", good: true, skill: "polite" },
          { say: "It's very close to my heart. You want more tea?", good: false, skill: "polite", fixIt: "question" },
        ],
      },
    ],
  },
};
