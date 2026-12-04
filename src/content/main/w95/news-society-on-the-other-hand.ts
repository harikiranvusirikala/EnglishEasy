import type { Lesson } from "../../types";

/** Week 95, Day 3 (CURRICULUM §6): contrast — Online services save time, but many people find them hard. Prices have gone up, while pensions have stayed the same. */
export const day: Lesson = {
  id: "news-society-on-the-other-hand",
  kind: "lesson",
  title: { en: "But On the Other Hand", te: "కానీ మరోవైపు" },
  subtitle: "but, while, whereas, on the other hand",
  summary: {
    en: "Show both sides of a change: Online services save time, but many people find them hard. Prices have gone up, while pensions have stayed the same.",
    te: "ఒక మార్పుకి ఉన్న రెండు వైపులూ చెప్పండి: Online services save time, but many people find them hard. Prices have gone up, while pensions have stayed the same.",
  },
  seo: {
    title: "But, While and On the Other Hand in English for Telugu Speakers",
    description:
      "Join two sides with but, while, whereas and on the other hand. Simple spoken English lessons for Telugu speakers about news and changes.",
  },
  pattern: [
    { text: "Prices", role: "who" },
    { text: "have gone up,", role: "action" },
    { text: "while", role: "what" },
    { text: "pensions have stayed the same", role: "what" },
  ],
  core: [
    { en: "Online services save time, but many people find them hard.", te: "ఆన్‌లైన్ సేవలతో టైమ్ ఆదా అవుతుంది, కానీ చాలామందికి అవి కష్టంగా ఉంటాయి.", extra: ["finds"] },
    { en: "Prices have gone up, while pensions have stayed the same.", te: "ధరలు పెరిగాయి, పెన్షన్లు మాత్రం అలాగే ఉన్నాయి.", extra: ["stay"] },
    { en: "On the other hand, the new road is much safer.", te: "మరోవైపు, కొత్త రోడ్డు చాలా సురక్షితంగా ఉంది.", extra: ["In"] },
    { en: "The parking fee is high, but the area is cleaner now.", te: "పార్కింగ్ ఫీజు ఎక్కువే, కానీ ఇప్పుడు ఆ ప్రాంతం ముందుకంటే శుభ్రంగా ఉంది.", extra: ["more"] },
    { en: "My cousin pays the bill online, whereas I go in person.", te: "మా కజిన్ బిల్లు ఆన్‌లైన్‌లో కడతారు, నేను మాత్రం స్వయంగా వెళ్తాను.", extra: ["pay"] },
    {
      en: "Online forms are quick. On the other hand, one small mistake can cause trouble.",
      te: "ఆన్‌లైన్ ఫారాలు త్వరగా అయిపోతాయి. మరోవైపు, ఒక్క చిన్న తప్పు జరిగినా ఇబ్బందే.",
      extra: ["causes"],
    },
    { en: "Young people like the new app, while many elders prefer the counter.", te: "కొత్త app యువతకి నచ్చుతోంది, చాలామంది పెద్దవాళ్ళు మాత్రం counter నే ఇష్టపడతారు.", extra: ["prefers"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Think of one change in your area, like a new road or an app. Say one good side and one bad side, joined with but.",
    te: "మీ ప్రాంతంలో ఒక మార్పు (కొత్త రోడ్డు, కొత్త app లాంటిది) గుర్తు చేసుకోండి. ఒక మంచి వైపు, ఒక చెడ్డ వైపు but తో కలిపి చెప్పండి.",
  },
  words: [
    { en: "on the other hand", te: "మరోవైపు" },
    { en: "whereas", te: "కానీ, మాత్రం (రెండిటిని పోల్చి చెప్పేటప్పుడు)" },
    { en: "parking fee", te: "పార్కింగ్ ఫీజు, బండి పెట్టడానికి కట్టే డబ్బు" },
    { en: "online services", te: "ఆన్‌లైన్ సేవలు (బిల్లులు, బుకింగ్‌లు)" },
    { en: "save time", te: "టైమ్ ఆదా చేయడం" },
  ],
  grammar: ["connectors", "present-perfect", "comparatives-superlatives"],
  topics: ["money", "technology", "offices"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Two sides of the news", te: "వార్తకి రెండు వైపులు" },
      body: {
        en: "Telugu adds మాత్రం to the second part. English puts but or while between the two parts. For a new sentence, start with On the other hand.",
        te: "తెలుగులో రెండో భాగానికి 'మాత్రం' చేరుస్తాం; ఇంగ్లీష్‌లో రెండు భాగాల మధ్య but లేదా while వస్తుంది. కొత్త వాక్యం అయితే On the other hand తో మొదలుపెట్టండి.",
      },
      bridge: {
        te: ["ధరలు పెరిగాయి,", "పెన్షన్లు మాత్రం", "అలాగే ఉన్నాయి"],
        en: [
          { text: "Prices have gone up,", role: "what" },
          { text: "while", role: "action" },
          { text: "pensions have stayed the same", role: "what" },
        ],
      },
      examples: [
        { en: "Prices have gone up, while pensions have stayed the same.", te: "ధరలు పెరిగాయి, పెన్షన్లు మాత్రం అలాగే ఉన్నాయి." },
        { en: "Online services save time, but many people find them hard.", te: "ఆన్‌లైన్ సేవలతో టైమ్ ఆదా అవుతుంది, కానీ చాలామందికి అవి కష్టంగా ఉంటాయి." },
        {
          en: "Online forms are quick. On the other hand, one small mistake can cause trouble.",
          te: "ఆన్‌లైన్ ఫారాలు త్వరగా అయిపోతాయి. మరోవైపు, ఒక్క చిన్న తప్పు జరిగినా ఇబ్బందే.",
        },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "but, while, whereas or on the other hand?", te: "but, while, whereas, on the other hand: ఏది?" },
      items: [
        {
          form: "…, but …",
          useFor: { en: "The everyday word for two sides, in talk.", te: "మాట్లాడేటప్పుడు రెండు వైపులకి మామూలు పదం." },
          example: { en: "The parking fee is high, but the area is cleaner now.", te: "పార్కింగ్ ఫీజు ఎక్కువే, కానీ ఇప్పుడు ఆ ప్రాంతం ముందుకంటే శుభ్రంగా ఉంది." },
        },
        {
          form: "…, while …",
          useFor: { en: "Two different facts, side by side.", te: "వేరువేరుగా ఉన్న రెండు విషయాలు పక్కపక్కన చెప్పడానికి." },
          example: {
            en: "Young people like the new app, while many elders prefer the counter.",
            te: "కొత్త app యువతకి నచ్చుతోంది, చాలామంది పెద్దవాళ్ళు మాత్రం counter నే ఇష్టపడతారు.",
          },
        },
        {
          form: "…, whereas …",
          useFor: { en: "Like while, a little more formal; good for comparing people.", te: "while లాంటిదే, కొంచెం ఫార్మల్; ఇద్దరు మనుషుల్ని పోల్చడానికి బాగుంటుంది." },
          example: { en: "My cousin pays the bill online, whereas I go in person.", te: "మా కజిన్ బిల్లు ఆన్‌లైన్‌లో కడతారు, నేను మాత్రం స్వయంగా వెళ్తాను." },
        },
        {
          form: "On the other hand, …",
          useFor: { en: "To start a new sentence with the other side.", te: "రెండో వైపుని కొత్త వాక్యంగా మొదలుపెట్టడానికి." },
          example: { en: "On the other hand, the new road is much safer.", te: "మరోవైపు, కొత్త రోడ్డు చాలా సురక్షితంగా ఉంది." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "article",
      wrong: "On other hand, the new road is safer.",
      right: "On the other hand, the new road is safer.",
      why: {
        en: "This fixed phrase always keeps the before other hand; never drop it.",
        te: "ఈ మాటలో other hand ముందు the ఎప్పుడూ ఉంటుంది; దాన్ని వదిలేయకండి.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "duration",
      wrong: "Pensions are the same since five years.",
      right: "Pensions have stayed the same for five years.",
      why: {
        en: "For a time that runs up to now, use have and for; Telugu ఐదేళ్ళుగా uses the present, but English does not.",
        te: "ఇప్పటిదాకా కొనసాగే కాలానికి have, for వాడాలి; తెలుగులో 'ఐదేళ్ళుగా' ప్రస్తుత కాలంలో చెప్తాం, ఇంగ్లీష్‌లో అలా కాదు.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "he-she-s",
      prompt: {
        en: "Your friend says paying bills online is easy. Agree that it saves time, but say your neighbour finds it hard.",
        te: "ఆన్‌లైన్‌లో బిల్లులు కట్టడం సులువని మీ స్నేహితులు అంటున్నారు. టైమ్ ఆదా అవుతుందని ఒప్పుకుని, మీ పక్కింటివారికి కష్టంగా ఉందని చెప్పండి.",
      },
      options: [
        "It saves time, but my neighbour finds it hard.",
        "It saves time, but my neighbour find it hard.",
        "It saves time, so my neighbour finds it hard.",
      ],
      answer: 0,
      why: {
        en: "But joins two different sides, and one neighbour, like he or she, takes finds with s.",
        te: "but రెండు వేరు వైపుల్ని కలుపుతుంది; ఒక్క పక్కింటివారు (he, she లాగా), అందుకే finds, s తో.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "Vegetables are cheaper this week, ___ fruit is still costly.",
      te: "ఈ వారం కూరగాయలు చవకగా ఉన్నాయి, పండ్లు మాత్రం ఇంకా ఖరీదుగానే ఉన్నాయి.",
      options: ["while", "because", "so"],
      answer: 0,
      why: {
        en: "The two parts are different facts, so join them with while; because and so need a reason.",
        te: "రెండు భాగాలూ వేరువేరు విషయాలు, అందుకే while; because, so అయితే కారణం కావాలి.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "article",
      prompt: {
        en: "The new parking fee costs money, but the road near the market is clear now. Say both sides.",
        te: "కొత్త పార్కింగ్ ఫీజుతో డబ్బు ఖర్చవుతోంది, కానీ మార్కెట్ దగ్గర రోడ్డు ఇప్పుడు ఖాళీగా ఉంది. రెండు వైపులూ చెప్పండి.",
      },
      options: [
        "The fee is a problem. On the other hand, the road is clear now.",
        "The fee is a problem. On the other hand, road is clear now.",
        "The fee is a problem. In the other hand, the road is clear now.",
      ],
      answer: 0,
      why: {
        en: "The fixed phrase starts with On, and the road you both know needs the in front.",
        te: "ఈ మాట On తో మొదలవుతుంది; ఇద్దరికీ తెలిసిన రోడ్డు కాబట్టి ముందు the కావాలి.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "state-ing",
      sentence: "I am knowing many elders who find the app hard.",
      wrongIndex: 2,
      fix: "I know many elders who find the app hard.",
      why: {
        en: "Know is a state, not an action, so it takes no am and no -ing.",
        te: "know ఒక స్థితి, action కాదు; అందుకే am గానీ -ing గానీ రావు.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "preposition",
      situation: {
        en: "A friend says the new market is very clean. You agree, but it is far from the bus stop. Say both sides.",
        te: "కొత్త మార్కెట్ చాలా శుభ్రంగా ఉందని స్నేహితులు అంటున్నారు. మీరూ ఒప్పుకుంటారు, కానీ అది బస్ స్టాప్‌కి దూరం. రెండు వైపులూ చెప్పండి.",
      },
      expected: [
        "It's clean, but it's far from the bus stop.",
        "It's very clean, but it's far from the bus stop.",
        "It's clean. On the other hand, it's far from the bus stop.",
      ],
      options: ["It's clean, but it's far from the bus stop.", "It's clean, but it's far to the bus stop.", "It's clean, because it's far from the bus stop."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "duration",
      situation: {
        en: "Your neighbour says everything costs more now. Agree, and say pensions have not changed for three years.",
        te: "ఇప్పుడు అన్నీ ఖరీదైపోయాయని పక్కింటివారు అంటున్నారు. ఒప్పుకుని, మూడేళ్ళుగా పెన్షన్లు మారలేదని చెప్పండి.",
      },
      expected: [
        "Yes, but pensions have stayed the same for three years.",
        "True, but pensions haven't changed for three years.",
        "Prices have gone up, while pensions have stayed the same.",
      ],
      options: [
        "Yes, but pensions have stayed the same for three years.",
        "Yes, but pensions are the same since three years.",
        "Yes, so pensions have stayed the same for three years.",
      ],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "The new parking fee", te: "కొత్త పార్కింగ్ ఫీజు" },
    scene: {
      en: "You are buying groceries at Padma's kirana shop. Last week, the town started a parking fee on this street.",
      te: "పద్మ గారి కిరాణా షాపులో సరుకులు కొంటున్నారు. పోయిన వారం నుంచి ఈ వీధిలో పార్కింగ్ ఫీజు పెట్టారు.",
    },
    partner: { en: "Padma (a shopkeeper)", te: "పద్మ (షాపు యజమాని)" },
    skills: [
      { id: "sides", label: { en: "Both sides", te: "రెండు వైపులు" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Namaste! Did you hear? Now there's a parking fee of 20 rupees on this street.",
        te: "నమస్తే! విన్నారా? ఇప్పుడు ఈ వీధిలో పార్కింగ్‌కి 20 రూపాయలు ఫీజు.",
        hint: { en: "Say you read about it, and give one good side.", te: "దాని గురించి చదివానని చెప్పి, ఒక మంచి వైపు చెప్పండి." },
        replies: [
          { say: "Yes, I read about it. The street is less crowded now.", good: true, skill: "sides" },
          { say: "Yes, I read about it. The street less crowded now.", good: false, skill: "sides", fixIt: "be" },
        ],
      },
      {
        partner: "That's true. But my customers don't stop here anymore.",
        te: "నిజమే. కానీ నా కస్టమర్లు ఇప్పుడు ఇక్కడ ఆగట్లేదు.",
        hint: { en: "Show you understand, then give the other side: walking here is safer now.", te: "అర్థమైందని చూపించి, రెండో వైపు చెప్పండి: ఇప్పుడు ఇక్కడ నడవడం సురక్షితం." },
        replies: [
          { say: "I understand. On the other hand, people can walk here safely now.", good: true, skill: "sides" },
          { say: "I understand. In the other hand, people can walk here safely now.", good: false, skill: "sides" },
          {
            say: "Well, that's your problem, not mine.",
            good: false,
            skill: "polite",
            react: { en: "Oh. I was only sharing my worry with you.", te: "అయ్యో. నా బాధ మీతో చెప్పుకుంటున్నాను అంతే." },
          },
        ],
      },
      {
        partner: "Yes, the old people in our street are happy about that.",
        te: "అవును, మా వీధిలో పెద్దవాళ్ళు దాని గురించి సంతోషంగా ఉన్నారు.",
        hint: { en: "Suggest a fair idea: a few free minutes for shoppers.", te: "అందరికీ న్యాయంగా ఉండే ఆలోచన చెప్పండి: సరుకులు కొనేవాళ్ళకి కొన్ని నిమిషాలు ఉచితం." },
        replies: [
          { say: "Maybe the first ten minutes should be free for shoppers.", good: true, skill: "sides" },
          { say: "Maybe the first ten minute should be free for shoppers.", good: false, skill: "sides", fixIt: "plural" },
        ],
      },
      {
        partner: "That's a good idea! I'll tell the traders' association. Here's your change.",
        te: "మంచి ఆలోచన! వ్యాపారుల సంఘానికి చెప్తాను. ఇదిగోండి మీ చిల్లర.",
        hint: { en: "Thank her, and say goodbye until next week.", te: "థాంక్స్ చెప్పి, వచ్చే వారం కలుద్దామని చెప్పండి." },
        replies: [
          { say: "Thank you, Padma. See you next week.", good: true, skill: "polite" },
          { say: "Thank you, Padma. See you on next week.", good: false, skill: "polite", fixIt: "preposition" },
        ],
      },
    ],
  },
};
