import type { Lesson } from "../../types";

/** Week 109, Day 1 (CURRICULUM §6): will be + -ing for being in the middle of something at a future time — I'll be waiting near the main gate at seven. */
export const day: Lesson = {
  id: "ill-be-waiting-at-the-gate",
  kind: "lesson",
  title: { en: "I'll Be Waiting at the Gate", te: "గేట్ దగ్గర ఎదురుచూస్తుంటాను" },
  subtitle: "will be + -ing for a time later",
  summary: {
    en: "Tell a friend where you'll be and what you'll be doing when they arrive: I'll be waiting near the main gate at seven.",
    te: "మీ స్నేహితులు వచ్చే టైమ్‌కి మీరు ఎక్కడ ఉంటారో, ఏం చేస్తూ ఉంటారో చెప్పడం నేర్చుకుందాం: I'll be waiting near the main gate at seven.",
  },
  seo: {
    title: "Future Continuous: I'll Be Waiting in English for Telugu Speakers",
    description:
      "Say I'll be waiting near the main gate at seven and I'll be wearing a blue shirt when you meet someone. Simple lessons for Telugu speakers.",
  },
  pattern: [
    { text: "I", role: "who" },
    { text: "will be waiting", role: "action" },
    { text: "near the main gate", role: "what" },
    { text: "at seven", role: "when" },
  ],
  core: [
    { en: "I'll be waiting near the main gate at seven.", te: "నేను ఏడింటికి మెయిన్ గేట్ దగ్గర ఎదురుచూస్తూ ఉంటాను.", extra: ["wait"] },
    { en: "Look for me. I'll be wearing a blue shirt.", te: "నా కోసం చూడండి. నేను బ్లూ షర్ట్ వేసుకుని ఉంటాను.", extra: ["wear"] },
    { en: "I'll be standing near the ticket counter.", te: "నేను టికెట్ కౌంటర్ దగ్గర నిలబడి ఉంటాను.", extra: ["stand"] },
    { en: "We'll be waiting outside, under the big signboard.", te: "మేము బయట, పెద్ద బోర్డు కింద ఎదురుచూస్తూ ఉంటాం.", extra: ["on"] },
    { en: "I'll be sitting on the bench near pillar five.", te: "నేను ఐదో నంబర్ pillar దగ్గర బెంచ్ మీద కూర్చుని ఉంటాను.", extra: ["sit"] },
    { en: "If the train is late, don't worry. I'll be waiting.", te: "train ఆలస్యమైనా కంగారు పడకండి. నేను ఎదురుచూస్తూ ఉంటాను.", extra: ["will"] },
    { en: "Joseph's train arrives at seven, so I'm going to pick him up.", te: "జోసెఫ్ గారి train ఏడింటికి వస్తుంది, అందుకే ఆయన్ని తీసుకురావడానికి వెళ్తున్నాను.", extra: ["arrive"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Tell someone where you'll be at a time today: At six, I'll be walking in the park.",
    te: "ఈ రోజు ఒక టైమ్‌కి మీరు ఎక్కడ ఉంటారో ఎవరికైనా చెప్పండి: At six, I'll be walking in the park.",
  },
  words: [
    { en: "meeting point", te: "కలుసుకునే చోటు" },
    { en: "pillar", te: "స్తంభం, pillar" },
    { en: "signboard", te: "పేరు బోర్డు, signboard" },
    { en: "ticket counter", te: "టికెట్ కౌంటర్" },
    { en: "cap", te: "టోపీ, cap" },
  ],
  grammar: ["future-continuous-perfect", "going-to", "articles"],
  topics: ["travel", "transport", "people"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "In the middle of something, later", te: "తర్వాత ఒక టైమ్‌కి, చేస్తూ ఉండే పని" },
      body: {
        en: "Use will be + -ing for what you will be in the middle of at a later time. It helps people find you: I'll be waiting, I'll be wearing.",
        te: "తర్వాత ఒక టైమ్‌కి మీరు చేస్తూ ఉండే పనికి will be + -ing వాడండి. 'ఎదురుచూస్తూ ఉంటాను', 'వేసుకుని ఉంటాను' లాంటివి.",
      },
      bridge: {
        te: ["నేను", "ఏడింటికి", "మెయిన్ గేట్ దగ్గర", "ఎదురుచూస్తూ ఉంటాను"],
        en: [
          { text: "I", role: "who" },
          { text: "will be waiting", role: "action" },
          { text: "near the main gate", role: "what" },
          { text: "at seven", role: "when" },
        ],
      },
      examples: [
        { en: "I'll be waiting near the main gate at seven.", te: "నేను ఏడింటికి మెయిన్ గేట్ దగ్గర ఎదురుచూస్తూ ఉంటాను." },
        { en: "I'll be sitting on the bench near pillar five.", te: "నేను ఐదో నంబర్ pillar దగ్గర బెంచ్ మీద కూర్చుని ఉంటాను." },
        { en: "If the train is late, don't worry. I'll be waiting.", te: "train ఆలస్యమైనా కంగారు పడకండి. నేను ఎదురుచూస్తూ ఉంటాను." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Helping someone find you", te: "మిమ్మల్ని కనిపెట్టడానికి సాయం" },
      items: [
        {
          form: "I'll be waiting …",
          useFor: { en: "Where you will be when they arrive.", te: "వాళ్ళు వచ్చేటప్పటికి మీరు ఎక్కడ ఉంటారో." },
          example: { en: "I'll be waiting near the main gate at seven.", te: "నేను ఏడింటికి మెయిన్ గేట్ దగ్గర ఎదురుచూస్తూ ఉంటాను." },
        },
        {
          form: "I'll be wearing …",
          useFor: { en: "What you will have on, so they can spot you.", te: "మీ ఒంటిమీద ఏ బట్టలు ఉంటాయో, గుర్తుపట్టడానికి." },
          example: { en: "Look for me. I'll be wearing a blue shirt.", te: "నా కోసం చూడండి. నేను బ్లూ షర్ట్ వేసుకుని ఉంటాను." },
        },
        {
          form: "I'll be standing / sitting …",
          useFor: { en: "Exactly where to look.", te: "సరిగ్గా ఎక్కడ చూడాలో." },
          example: { en: "I'll be standing near the ticket counter.", te: "నేను టికెట్ కౌంటర్ దగ్గర నిలబడి ఉంటాను." },
        },
        {
          form: "I'm meeting … (a fixed plan)",
          useFor: { en: "A plan you have already made, as in Week 38.", te: "ముందే చేసుకున్న ప్లాన్, 38వ వారంలో లాగా." },
          example: { en: "I'm meeting Joseph at the station at seven.", te: "ఏడింటికి స్టేషన్‌లో జోసెఫ్ గారిని కలుస్తున్నాను." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "be",
      wrong: "I'll waiting near the main gate.",
      right: "I'll be waiting near the main gate.",
      why: {
        en: "After will, an -ing verb needs be in the middle; Telugu ఉంటాను hides this be.",
        te: "will తర్వాత -ing verb రావాలంటే మధ్యలో be తప్పకుండా ఉండాలి; తెలుగులో 'ఉంటాను' లోనే అది దాగి ఉంటుంది.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "article",
      wrong: "I'll be standing near ticket counter.",
      right: "I'll be standing near the ticket counter.",
      why: {
        en: "You both know which counter at that station, so say the; Telugu has no word like the.",
        te: "ఆ స్టేషన్‌లో ఏ కౌంటరో ఇద్దరికీ తెలుసు, అందుకే the కావాలి; తెలుగులో the లాంటి పదం లేదు.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "Your friend asks: Where exactly should I look for you? Pick the best answer.",
        te: "మీ స్నేహితులు 'మీ కోసం సరిగ్గా ఎక్కడ చూడాలి?' అని అడిగారు. సరైన జవాబు ఎంచుకోండి.",
      },
      options: ["I'll be standing near the ticket counter.", "I'll be stand near the ticket counter.", "I standing near the ticket counter."],
      answer: 0,
      why: {
        en: "Will be is always followed by the -ing form, and I needs will or am before it.",
        te: "will be తర్వాత verb కి ఎప్పుడూ -ing వస్తుంది; I ముందు will లేదా am లేకుండా -ing రాదు.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "At seven, I'll be ___ for you near Platform 1.",
      te: "ఏడింటికి ప్లాట్‌ఫామ్ 1 దగ్గర మీ కోసం ఎదురుచూస్తూ ఉంటాను.",
      options: ["waiting", "wait", "waited"],
      answer: 0,
      why: {
        en: "After will be, the verb takes -ing to show you are in the middle of it then.",
        te: "will be తర్వాత verb కి -ing వస్తుంది; ఆ టైమ్‌కి ఆ పని చేస్తూ ఉంటారని చూపిస్తుంది.",
      },
    },
    {
      id: "p3",
      type: "choose",
      prompt: {
        en: "Kiran texts: I'll be waiting at the meeting point. What does this mean?",
        te: "కిరణ్ 'I'll be waiting at the meeting point' అని మెసేజ్ పంపారు. దీని అర్థం ఏంటి?",
      },
      options: [
        "Kiran will already be there, waiting, when you arrive.",
        "Kiran is waiting there right now, at this moment.",
        "Kiran waited there yesterday and then left.",
      ],
      answer: 0,
      why: {
        en: "Will be + -ing is about a later time, and it shows Kiran there and waiting at that time.",
        te: "will be + -ing తర్వాతి టైమ్ గురించి; ఆ టైమ్‌కి కిరణ్ అక్కడే ఎదురుచూస్తూ ఉంటారని చూపిస్తుంది.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "state-ing",
      sentence: "I'll be knowing the platform number by six.",
      wrongIndex: 2,
      fix: "I'll know the platform number by six.",
      why: {
        en: "Know is a state, not an action, so English never puts it in the -ing form.",
        te: "know అనేది జరిగే పని కాదు, ఒక స్థితి; అందుకే will తో కూడా దానికి -ing రాదు.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "article",
      situation: {
        en: "Your friend asks where you'll be when the train comes in. Say you'll be waiting near the main gate.",
        te: "train వచ్చేటప్పటికి మీరు ఎక్కడ ఉంటారని మీ స్నేహితులు అడిగారు. మెయిన్ గేట్ దగ్గర ఎదురుచూస్తూ ఉంటానని చెప్పండి.",
      },
      expected: ["I'll be waiting near the main gate.", "I'll be waiting at the main gate.", "I'll be near the main gate."],
      options: ["I'll be waiting near the main gate.", "I'll be waiting near main gate.", "I'll be wait near the main gate."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      situation: {
        en: "Tell your friend what you'll be wearing: a white cap and a blue shirt.",
        te: "మీరు ఏం వేసుకుని ఉంటారో మీ స్నేహితులకి చెప్పండి: తెల్ల cap, బ్లూ షర్ట్.",
      },
      expected: ["I'll be wearing a white cap and a blue shirt.", "I'll be wearing a blue shirt and a white cap."],
      options: ["I'll be wearing a white cap and a blue shirt.", "I'll be putting a white cap and a blue shirt.", "I'll be wearing white cap and a blue shirt."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Picking up Joseph at the station", te: "స్టేషన్‌లో జోసెఫ్ గారిని తీసుకురావడం" },
    scene: {
      en: "Your friend Joseph is coming to Hyderabad by train tomorrow. You call him to plan the pickup at Secunderabad station.",
      te: "మీ స్నేహితుడు జోసెఫ్ గారు రేపు train లో హైదరాబాద్ వస్తున్నారు. సికింద్రాబాద్ స్టేషన్‌లో ఎక్కడ కలవాలో ప్లాన్ చేయడానికి ఆయనకి ఫోన్ చేశారు.",
    },
    partner: { en: "Joseph (a friend)", te: "జోసెఫ్ (స్నేహితుడు)" },
    voice: "b",
    skills: [
      { id: "future", label: { en: "Saying where you'll be", te: "మీరు ఎక్కడ ఉంటారో చెప్పడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Hello! My train reaches Secunderabad at seven tomorrow morning.",
        te: "హలో! నా train రేపు పొద్దున ఏడింటికి సికింద్రాబాద్ చేరుతుంది.",
        hint: { en: "Say hello, and tell him where you'll be waiting.", te: "హలో చెప్పి, మీరు ఎక్కడ ఎదురుచూస్తూ ఉంటారో చెప్పండి." },
        replies: [
          { say: "Hello, Joseph! I'll be waiting near the main gate, Platform 1 side.", good: true, skill: "future" },
          { say: "Hello, Joseph! I'll be waiting near main gate, Platform 1 side.", good: false, skill: "future", fixIt: "article" },
        ],
      },
      {
        partner: "Great. But it will be very crowded. How will I find you?",
        te: "బాగుంది. కానీ చాలా రద్దీగా ఉంటుంది. మిమ్మల్ని ఎలా కనిపెట్టాలి?",
        hint: { en: "Tell him what you'll be wearing.", te: "మీరు ఏం వేసుకుని ఉంటారో చెప్పండి." },
        replies: [
          { say: "I'll be wearing a white cap and a blue shirt.", good: true, skill: "future" },
          {
            say: "Find me yourself. I can't explain everything!",
            good: false,
            skill: "polite",
            react: { en: "Oh, sorry. I only wanted to find you quickly.", te: "ఓ, సారీ అండీ. మిమ్మల్ని త్వరగా కనిపెట్టాలనే అడిగాను." },
          },
        ],
      },
      {
        partner: "A white cap, okay. And what if the train is late?",
        te: "తెల్ల cap, సరే. మరి train ఆలస్యమైతే?",
        hint: { en: "Tell him not to worry, and say where you'll be sitting.", te: "కంగారు పడొద్దని చెప్పి, మీరు ఎక్కడ కూర్చుని ఉంటారో చెప్పండి." },
        replies: [
          { say: "Don't worry. I'll be sitting at the meeting point under the signboard.", good: true, skill: "future" },
          { say: "No problem. I'll be waiting at the meeting point.", good: true, skill: "future" },
          { say: "Don't worry. I sitting at the meeting point.", good: false, skill: "future", fixIt: "be" },
        ],
      },
      {
        partner: "Thank you so much. See you tomorrow, then!",
        te: "చాలా థాంక్స్. అయితే రేపు కలుద్దాం!",
        hint: { en: "Say goodbye, and wish him a safe journey.", te: "బై చెప్పి, ప్రయాణం బాగా జరగాలని చెప్పండి." },
        replies: [
          { say: "See you tomorrow, Joseph. Have a safe journey!", good: true, skill: "polite" },
          { say: "See you tomorrow, Joseph. Have safe journey!", good: false, skill: "polite" },
        ],
      },
    ],
  },
};
