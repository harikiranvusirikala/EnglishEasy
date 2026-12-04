import type { Lesson } from "../../types";

/** Week 119, Day 3 (CURRICULUM §6): feelings in a story with so … that and such a … that — I was so nervous that my hands were shaking. It was such a relief when the train finally arrived. */
export const day: Lesson = {
  id: "life-stories-so-nervous",
  kind: "lesson",
  title: { en: "I Was So Nervous", te: "చాలా టెన్షన్‌గా అనిపించింది" },
  subtitle: "so nervous that … · such a relief",
  summary: {
    en: "Say how you felt in a story: I was so nervous that my hands were shaking. It was such a relief when the train finally arrived.",
    te: "కథలో మీకు ఎలా అనిపించిందో చెప్పండి: I was so nervous that my hands were shaking. It was such a relief when the train finally arrived.",
  },
  seo: {
    title: "So … That and Such a … That in English for Telugu Speakers",
    description:
      "Say I was so nervous that my hands were shaking and It was such a relief. Simple lessons for Telugu speakers on feelings in a story.",
  },
  pattern: [
    { text: "I", role: "who" },
    { text: "was", role: "action" },
    { text: "so nervous", role: "what" },
    { text: "that my hands were shaking", role: "what" },
  ],
  core: [
    { en: "I was so nervous that my hands were shaking.", te: "నాకు ఎంత టెన్షన్‌గా అనిపించిందంటే, చేతులు వణుకుతున్నాయి.", extra: ["such"] },
    { en: "It was such a relief when the train finally arrived.", te: "చివరికి రైలు వచ్చినప్పుడు ఎంతో హమ్మయ్య అనిపించింది.", extra: ["so"] },
    { en: "I was so happy that I cried.", te: "ఎంత సంతోషం వేసిందంటే, కన్నీళ్ళు వచ్చేశాయి.", extra: ["cry"] },
    { en: "It was such a long day that I slept at eight.", te: "ఆ రోజు అంత పొడుగ్గా సాగిందంటే, ఎనిమిదింటికే నిద్రపోయాను.", extra: ["very"] },
    { en: "My heart was beating fast during the take-off.", te: "Take-off అప్పుడు నా గుండె వేగంగా కొట్టుకుంటోంది.", extra: ["beat"] },
    { en: "The flight was so smooth that I fell asleep.", te: "ఫ్లైట్ ఎంత సాఫీగా సాగిందంటే, నేను నిద్రపోయాను.", extra: ["fall"] },
    { en: "I was speechless when I first saw the sea.", te: "మొదటిసారి సముద్రాన్ని చూసినప్పుడు నోట మాట రాలేదు.", extra: ["see"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Remember a time you felt very nervous or very happy. Say one sentence about it aloud with so … that.",
    te: "మీకు చాలా టెన్షన్‌గా లేదా చాలా సంతోషంగా అనిపించిన ఒక సందర్భం గుర్తు చేసుకోండి. so … that తో దాని గురించి ఒక వాక్యం పైకి చెప్పండి.",
  },
  words: [
    { en: "trembling", te: "వణుకుతూ" },
    { en: "speechless", te: "నోట మాట రాకుండా" },
    { en: "take-off", te: "విమానం పైకి లేవడం, take-off" },
    { en: "relief", te: "హమ్మయ్య అనిపించడం, ఊరట" },
    { en: "overjoyed", te: "పట్టలేనంత సంతోషంగా" },
  ],
  grammar: ["connectors", "past-simple", "past-continuous"],
  topics: ["feelings", "travel", "people"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "So … that, such a … that", te: "So … that, such a … that వాడకం" },
      body: {
        en: "Telugu says ఎంత … అంటే. English uses so before a feeling word, and such a before a word for a thing: so nervous, such a relief.",
        te: "తెలుగులో 'ఎంత … అంటే' అంటాం. ఇంగ్లీష్‌లో feeling పదం ముందు so, ఒక విషయం ముందు such a: so nervous, such a relief.",
      },
      bridge: {
        te: ["నాకు", "ఎంత టెన్షన్‌గా అనిపించిందంటే", "చేతులు వణుకుతున్నాయి"],
        en: [
          { text: "I", role: "who" },
          { text: "was", role: "action" },
          { text: "so nervous", role: "what" },
          { text: "that my hands were shaking.", role: "what" },
        ],
      },
      examples: [
        { en: "I was so nervous that my hands were shaking.", te: "నాకు ఎంత టెన్షన్‌గా అనిపించిందంటే, చేతులు వణుకుతున్నాయి." },
        { en: "It was such a relief when the train finally arrived.", te: "చివరికి రైలు వచ్చినప్పుడు ఎంతో హమ్మయ్య అనిపించింది." },
        { en: "I was so happy that I cried.", te: "ఎంత సంతోషం వేసిందంటే, కన్నీళ్ళు వచ్చేశాయి." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "So or such a?", te: "So ఆ, such a నా?" },
      items: [
        {
          form: "so + feeling word",
          useFor: { en: "With a describing word alone: so tired, so happy.", te: "వర్ణించే పదం ఒక్కటే ఉంటే: so tired, so happy." },
          example: { en: "I was so happy that I cried.", te: "ఎంత సంతోషం వేసిందంటే, కన్నీళ్ళు వచ్చేశాయి." },
        },
        {
          form: "such a + thing",
          useFor: { en: "With a and a thing after it: such a relief, such a long day.", te: "a, దాని తర్వాత ఒక విషయం ఉంటే: such a relief, such a long day." },
          example: { en: "It was such a long day that I slept at eight.", te: "ఆ రోజు అంత పొడుగ్గా సాగిందంటే, ఎనిమిదింటికే నిద్రపోయాను." },
        },
        {
          form: "… that + what happened",
          useFor: { en: "To say the result of that strong feeling.", te: "ఆ బలమైన భావం వల్ల ఏమైందో చెప్పడానికి." },
          example: { en: "The flight was so smooth that I fell asleep.", te: "ఫ్లైట్ ఎంత సాఫీగా సాగిందంటే, నేను నిద్రపోయాను." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "article",
      wrong: "It was such relief when the bus came.",
      right: "It was such a relief when the bus came.",
      why: {
        en: "Such needs a before one thing; Telugu has no a, so it often slips out.",
        te: "such తర్వాత ఒక విషయం వస్తే a కావాలి; తెలుగులో a ఉండదు కాబట్టి మర్చిపోతుంటాం.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      wrong: "I was such nervous that I forgot my name.",
      right: "I was so nervous that I forgot my name.",
      why: {
        en: "With a describing word alone, use so; such needs a and a thing after it.",
        te: "వర్ణించే పదం ఒక్కటే ఉంటే so; such కి a, దాని తర్వాత ఒక విషయం కావాలి.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "be",
      prompt: {
        en: "Tell a friend how you felt before your first flight: you couldn't eat.",
        te: "మొదటి ఫ్లైట్ ముందు మీకు ఎలా అనిపించిందో స్నేహితులకి చెప్పండి: మీరు ఏమీ తినలేకపోయారు.",
      },
      options: ["I was so nervous that I couldn't eat.", "I so nervous that I couldn't eat.", "I was so nervous that I can't eat."],
      answer: 0,
      why: {
        en: "A feeling in the past needs was, and the result stays in the past too.",
        te: "గతంలోని భావానికి was కావాలి; దాని ఫలితం కూడా past లోనే ఉండాలి.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "It was ___ long journey that I slept for twelve hours.",
      te: "ప్రయాణం ఎంత పొడుగ్గా సాగిందంటే, పన్నెండు గంటలు నిద్రపోయాను.",
      options: ["such a", "so", "so a"],
      answer: 0,
      why: {
        en: "Before a describing word and a thing, use such a; so goes with a describing word alone.",
        te: "వర్ణించే పదం, దాని తర్వాత ఒక విషయం ఉంటే such a; so ఒంటరి వర్ణించే పదంతోనే.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "state-ing",
      prompt: {
        en: "Your friend asks about your first flight. Say you didn't understand the announcements.",
        te: "మీ మొదటి ఫ్లైట్ గురించి స్నేహితులు అడిగారు. announcements మీకు అర్థం కాలేదని చెప్పండి.",
      },
      options: [
        "I didn't understand the announcements.",
        "I was not understanding the announcements.",
        "I didn't understood the announcements.",
      ],
      answer: 0,
      why: {
        en: "Understand is a state, so it takes no -ing; after didn't, keep the plain verb.",
        te: "understand ఒక స్థితి, అందుకే -ing రాదు; didn't తర్వాత మామూలు verb.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      sentence: "The flight was so smooth that I fall asleep.",
      wrongIndex: 7,
      fix: "The flight was so smooth that I fell asleep.",
      why: {
        en: "The whole story is in the past, so the result needs fell, not fall.",
        te: "కథ మొత్తం గతంలోది, అందుకే ఫలితం కూడా fell, fall కాదు.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "article",
      situation: {
        en: "Your train was three hours late. When it finally came, you felt much better. Say this.",
        te: "మీ రైలు మూడు గంటలు ఆలస్యం. చివరికి అది వచ్చినప్పుడు హమ్మయ్య అనిపించింది. ఇది చెప్పండి.",
      },
      expected: ["It was such a relief when the train came.", "It was such a relief.", "What a relief it was!"],
      options: ["It was such a relief when the train came.", "It was such relief when the train came.", "It was so a relief when the train came."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "be",
      situation: {
        en: "You met your old school teacher after forty years. You were very happy and couldn't speak. Tell a friend.",
        te: "నలభై ఏళ్ళ తర్వాత మీ పాత స్కూల్ టీచర్‌ని కలిశారు. ఎంత సంతోషం వేసిందంటే మాట రాలేదు. స్నేహితులకి చెప్పండి.",
      },
      expected: ["I was so happy that I couldn't speak.", "I was speechless.", "I was overjoyed. I couldn't speak."],
      options: ["I was so happy that I couldn't speak.", "I so happy that I couldn't speak.", "I was such happy that I couldn't speak."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Your first flight", te: "మీ మొదటి ఫ్లైట్" },
    scene: {
      en: "Your friend Ruth has never been on a plane. Over tea, she asks how you felt on your first flight.",
      te: "మీ స్నేహితురాలు రూత్ గారు ఎప్పుడూ విమానం ఎక్కలేదు. టీ తాగుతూ, మీ మొదటి ఫ్లైట్‌లో ఎలా అనిపించిందని అడుగుతున్నారు.",
    },
    partner: { en: "Ruth (a friend)", te: "రూత్ (స్నేహితురాలు)" },
    skills: [
      { id: "feelings", label: { en: "Saying how you felt", te: "ఎలా అనిపించిందో చెప్పడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "You flew to Delhi last year, didn't you? Was it your first flight?",
        te: "పోయిన ఏడాది మీరు ఢిల్లీకి విమానంలో వెళ్ళారు కదా? అదే మీ మొదటి ఫ్లైటా?",
        hint: { en: "Say yes, and that it was your first time on a plane.", te: "అవును అని చెప్పి, విమానం ఎక్కడం అదే మొదటిసారి అని చెప్పండి." },
        replies: [
          { say: "Yes, it was. It was my first time on a plane.", good: true, skill: "feelings" },
          { say: "Yes, it was. It was my first time on plane.", good: false, skill: "feelings", fixIt: "article" },
        ],
      },
      {
        partner: "How did you feel before the take-off?",
        te: "Take-off ముందు మీకు ఎలా అనిపించింది?",
        hint: { en: "Say you were very nervous, and say what happened to your hands.", te: "చాలా టెన్షన్‌గా ఉందని చెప్పి, మీ చేతులకి ఏమైందో చెప్పండి." },
        replies: [
          { say: "I was so nervous that my hands were trembling.", good: true, skill: "feelings" },
          { say: "I was such nervous that my hands were trembling.", good: false, skill: "feelings" },
        ],
      },
      {
        partner: "Oh dear! And during the flight?",
        te: "అయ్యో! మరి ఫ్లైట్ మధ్యలో?",
        hint: { en: "Say the flight was very smooth, and you slept.", te: "ఫ్లైట్ చాలా సాఫీగా సాగిందని, మీరు నిద్రపోయారని చెప్పండి." },
        replies: [
          { say: "It was such a smooth flight that I fell asleep.", good: true, skill: "feelings" },
          { say: "The flight was so smooth that I fell asleep.", good: true, skill: "feelings" },
          { say: "It was so smooth flight that I fell asleep.", good: false, skill: "feelings" },
        ],
      },
      {
        partner: "Ha! And how did you feel when you landed?",
        te: "హ! మరి దిగినప్పుడు ఎలా అనిపించింది?",
        hint: { en: "Say you felt very relieved to land safely.", te: "క్షేమంగా దిగినందుకు చాలా హమ్మయ్య అనిపించిందని చెప్పండి." },
        replies: [
          { say: "It was such a relief to land safely.", good: true, skill: "feelings" },
          {
            say: "Why are you asking? Haven't you ever flown?",
            good: false,
            skill: "polite",
            react: { en: "No, I haven't. That's why I'm asking!", te: "లేదండీ, ఎప్పుడూ ఎక్కలేదు. అందుకే అడుగుతున్నాను!" },
          },
        ],
      },
      {
        partner: "I'd love to fly one day. Thank you for telling me!",
        te: "ఏదో ఒక రోజు విమానం ఎక్కాలని ఉంది. చెప్పినందుకు థాంక్స్!",
        hint: { en: "Encourage her, and say she will enjoy it.", te: "ఆవిడకి ధైర్యం చెప్పి, ఆవిడకి నచ్చుతుందని చెప్పండి." },
        replies: [
          { say: "You should! I'm sure you'll enjoy it.", good: true, skill: "polite" },
          { say: "You should! I'm sure you'll enjoying it.", good: false, skill: "polite" },
        ],
      },
    ],
  },
};
