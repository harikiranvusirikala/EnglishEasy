import type { Lesson } from "../../types";

/** Week 83, Day 5 (CURRICULUM §6): a full story from your town, with a beginning, a middle and an end — Years ago, a huge banyan tree fell across the main road in our village. */
export const day: Lesson = {
  id: "story-from-my-town",
  kind: "lesson",
  title: { en: "A Story from My Town", te: "మా ఊరి కథ" },
  subtitle: "beginning, middle and end",
  summary: {
    en: "Tell a full story from your town, with a beginning, a middle and an end: Years ago, a huge banyan tree fell across the main road.",
    te: "మీ ఊరి కథని మొదలు, మధ్య, ముగింపుతో పూర్తిగా చెప్పండి: Years ago, a huge banyan tree fell across the main road.",
  },
  seo: {
    title: "Telling a Story from Your Town in English for Telugu Speakers",
    description:
      "Tell a true story from your town with a beginning, a middle and an end. Simple lessons for Telugu speakers on telling longer stories.",
  },
  pattern: [
    { text: "Years ago,", role: "when" },
    { text: "a huge banyan tree", role: "who" },
    { text: "fell across", role: "action" },
    { text: "the main road", role: "what" },
  ],
  core: [
    { en: "Years ago, a huge banyan tree fell across the main road.", te: "చాలా ఏళ్ళ క్రితం ఒక పెద్ద మర్రిచెట్టు మెయిన్ రోడ్డుకి అడ్డంగా పడిపోయింది.", extra: ["an"] },
    { en: "The whole village worked together and cleared it by evening.", te: "ఊరంతా కలిసి పనిచేసి సాయంత్రానికల్లా దాన్ని తొలగించారు.", extra: ["clear"] },
    { en: "Nobody could go to the town that morning.", te: "ఆ రోజు పొద్దున ఎవరూ టౌన్‌కి వెళ్ళలేకపోయారు.", extra: ["can"] },
    { en: "The villagers brought ropes, axes and two tractors.", te: "ఊరివాళ్ళు తాళ్ళు, గొడ్డళ్ళు, రెండు ట్రాక్టర్లు తెచ్చారు.", extra: ["tractor"] },
    { en: "The tree had stood there for more than a hundred years.", te: "ఆ చెట్టు వందేళ్ళకు పైగా అక్కడే నిలబడి ఉంది.", extra: ["since"] },
    { en: "The wind had been very strong the night before.", te: "ముందు రోజు రాత్రి గాలి చాలా బలంగా వీచింది.", extra: ["was"] },
    { en: "People in our village still talk about that day.", te: "మా ఊరిలో జనం ఇప్పటికీ ఆ రోజు గురించి మాట్లాడుకుంటారు.", extra: ["talks"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Think of one true story from your town. Say three sentences aloud: how it began, what happened and how it ended.",
    te: "మీ ఊరిలో జరిగిన ఒక నిజమైన కథ గుర్తు చేసుకోండి. మూడు వాక్యాలు గట్టిగా చెప్పండి: ఎలా మొదలైంది, ఏం జరిగింది, ఎలా ముగిసింది.",
  },
  words: [
    { en: "banyan tree", te: "మర్రిచెట్టు" },
    { en: "fall across", te: "అడ్డంగా పడటం" },
    { en: "villagers", te: "ఊరివాళ్ళు, గ్రామస్తులు" },
    { en: "rope", te: "తాడు" },
    { en: "axe", te: "గొడ్డలి" },
  ],
  grammar: ["past-simple", "past-perfect", "past-continuous", "connectors"],
  topics: ["people", "neighbours", "weather"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Beginning, middle and end", te: "మొదలు, మధ్య, ముగింపు" },
      body: {
        en: "Beginning: say when and where, with was and were. Middle: say what happened, in the past. End: say how it finished and why people remember it.",
        te: "మొదలు: ఎప్పుడు, ఎక్కడ (was, were తో). మధ్య: ఏం జరిగింది (past లో). ముగింపు: ఎలా ముగిసింది, జనానికి ఎందుకు గుర్తుంది.",
      },
      bridge: {
        te: ["చాలా ఏళ్ళ క్రితం", "ఒక పెద్ద మర్రిచెట్టు", "మెయిన్ రోడ్డుకి", "అడ్డంగా పడిపోయింది"],
        en: [
          { text: "Years ago,", role: "when" },
          { text: "a huge banyan tree", role: "who" },
          { text: "fell across", role: "action" },
          { text: "the main road", role: "what" },
        ],
      },
      examples: [
        { en: "Years ago, a huge banyan tree fell across the main road.", te: "చాలా ఏళ్ళ క్రితం ఒక పెద్ద మర్రిచెట్టు మెయిన్ రోడ్డుకి అడ్డంగా పడిపోయింది." },
        { en: "The villagers brought ropes, axes and two tractors.", te: "ఊరివాళ్ళు తాళ్ళు, గొడ్డళ్ళు, రెండు ట్రాక్టర్లు తెచ్చారు." },
        { en: "The whole village worked together and cleared it by evening.", te: "ఊరంతా కలిసి పనిచేసి సాయంత్రానికల్లా దాన్ని తొలగించారు." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Which part of the story?", te: "కథలో ఏ భాగం?" },
      items: [
        {
          form: "Beginning: Years ago, …",
          useFor: { en: "Say when it was, and set the scene.", te: "ఎప్పుడో చెప్పి, నేపథ్యం చెప్పండి." },
          example: { en: "Years ago, a huge banyan tree fell across the main road.", te: "చాలా ఏళ్ళ క్రితం ఒక పెద్ద మర్రిచెట్టు మెయిన్ రోడ్డుకి అడ్డంగా పడిపోయింది." },
        },
        {
          form: "Back story: had + stood, been",
          useFor: { en: "Something from before the story began.", te: "కథ మొదలవక ముందు సంగతి." },
          example: { en: "The wind had been very strong the night before.", te: "ముందు రోజు రాత్రి గాలి చాలా బలంగా వీచింది." },
        },
        {
          form: "Middle: then, just then, after that",
          useFor: { en: "The events, one after another.", te: "ఒకదాని తర్వాత ఒకటి జరిగిన సంఘటనలు." },
          example: { en: "The villagers brought ropes, axes and two tractors.", te: "ఊరివాళ్ళు తాళ్ళు, గొడ్డళ్ళు, రెండు ట్రాక్టర్లు తెచ్చారు." },
        },
        {
          form: "End: in the end, still",
          useFor: { en: "How it finished, and why people remember it.", te: "ఎలా ముగిసింది, ఇప్పటికీ ఎందుకు గుర్తుంది." },
          example: { en: "People in our village still talk about that day.", te: "మా ఊరిలో జనం ఇప్పటికీ ఆ రోజు గురించి మాట్లాడుకుంటారు." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "duration",
      wrong: "The temple is in our village since two hundred years.",
      right: "The temple has been in our village for two hundred years.",
      why: {
        en: "For something true from long ago until now, use has been, and for with a length of time. Telugu uses the present here.",
        te: "చాలా కాలం నుంచి ఇప్పటి వరకు ఉన్నదానికి has been, కాలం పొడవుకి for వాడాలి. తెలుగులో 'ఉంది' అని present లో అంటాం.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "state-ing",
      wrong: "Our village is having a famous old temple.",
      right: "Our village has a famous old temple.",
      why: {
        en: "Have for owning is a state, not an action, so it takes no -ing.",
        te: "ఉండటం (own చేయడం) అనే అర్థంలో have ఒక స్థితి, జరిగే పని కాదు; అందుకే దానికి -ing రాదు.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "article",
      prompt: {
        en: "A visitor asks about the empty space by the road. Begin the story well.",
        te: "రోడ్డు పక్కన ఉన్న ఖాళీ స్థలం గురించి ఒక అతిథి అడిగారు. కథని బాగా మొదలుపెట్టండి.",
      },
      options: [
        "Years ago, a huge banyan tree fell across the main road.",
        "Years ago, a huge banyan tree falls across the main road.",
        "Years ago, huge banyan tree fell across main road.",
      ],
      answer: 0,
      why: {
        en: "A story begins with when it was, then stays in the past, and one tree needs a in front.",
        te: "కథ ఎప్పుడో చెప్పి మొదలవుతుంది, తర్వాత past లోనే ఉంటుంది; ఒక్క చెట్టు ముందు a కావాలి.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      fixIt: "duration",
      sentence: "Before it fell, the tree ___ there for more than a hundred years.",
      te: "పడిపోక ముందు, ఆ చెట్టు వందేళ్ళకు పైగా అక్కడే ఉంది.",
      options: ["had stood", "is standing", "stand"],
      answer: 0,
      why: {
        en: "The tree stood there until it fell, a time before the story, so use had with stood.",
        te: "చెట్టు పడిపోయే వరకు అక్కడే ఉంది; కథ కంటే ముందటి కాలం కాబట్టి had తో stood.",
      },
    },
    {
      id: "p3",
      type: "choose",
      prompt: {
        en: "Which part of the story is this: The whole village worked together and cleared it by evening.",
        te: "ఇది కథలో ఏ భాగం: The whole village worked together and cleared it by evening.",
      },
      options: ["The end: how it finished", "The beginning: when and where", "The back story: what came before"],
      answer: 0,
      why: {
        en: "It tells how the problem was solved, so it closes the story.",
        te: "సమస్య ఎలా తీరిందో చెప్తోంది, అందుకే అది కథ ముగింపు.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "plural",
      sentence: "The villagers brought ropes, axes and two tractor.",
      wrongIndex: 7,
      fix: "The villagers brought ropes, axes and two tractors.",
      why: {
        en: "After two, the noun takes s. Telugu adds a plural ending too, as in ట్రాక్టర్లు.",
        te: "two తర్వాత పదానికి s కావాలి. తెలుగులో కూడా 'ట్రాక్టర్లు' అని బహువచనం వాడతాం.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "article",
      situation: {
        en: "A visitor asks what happened to the big tree. Say it fell across the main road years ago.",
        te: "ఆ పెద్ద చెట్టుకి ఏమైందని ఒక అతిథి అడిగారు. చాలా ఏళ్ళ క్రితం అది మెయిన్ రోడ్డుకి అడ్డంగా పడిపోయిందని చెప్పండి.",
      },
      expected: ["It fell across the main road years ago.", "Years ago, it fell across the main road.", "It fell across the road many years ago."],
      options: ["It fell across the main road years ago.", "It fell across main road years ago.", "It fell across the main road before years."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      situation: {
        en: "The visitor asks how the village cleared the road. Say everyone worked together.",
        te: "ఊరివాళ్ళు రోడ్డు ఎలా ఖాళీ చేశారని అతిథి అడిగారు. అందరూ కలిసి పనిచేశారని చెప్పండి.",
      },
      expected: [
        "The whole village worked together and cleared it by evening.",
        "Everyone worked together and cleared it.",
        "The whole village worked together.",
      ],
      options: [
        "The whole village worked together and cleared it by evening.",
        "The whole village was worked together and cleared it by evening.",
        "The whole village worked together and cleared it until evening.",
      ],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "The story of the old banyan tree", te: "పాత మర్రిచెట్టు కథ" },
    scene: {
      en: "Grace, a visitor from Kochi, is staying with a friend in your village. She points at a big empty space near the main road.",
      te: "కొచ్చి నుంచి వచ్చిన గ్రేస్ గారు మీ ఊరిలో ఒక స్నేహితుల ఇంట్లో ఉన్నారు. మెయిన్ రోడ్డు దగ్గర ఒక పెద్ద ఖాళీ స్థలం చూపిస్తున్నారు.",
    },
    partner: { en: "Grace (a visitor from Kochi)", te: "గ్రేస్ (కొచ్చి నుంచి వచ్చిన అతిథి)" },
    skills: [
      { id: "story", label: { en: "Telling a full story", te: "కథ పూర్తిగా చెప్పడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Hello! I'm Grace. Why is there such a big empty space here?",
        te: "హలో! నేను గ్రేస్. ఇక్కడ ఇంత పెద్ద ఖాళీ స్థలం ఎందుకు ఉంది?",
        hint: { en: "Give your name, and begin the story: a big tree once stood here.", te: "మీ పేరు చెప్పి, కథ మొదలుపెట్టండి: ఒకప్పుడు ఇక్కడ ఒక పెద్ద చెట్టు ఉండేది." },
        replies: [
          { say: "I'm Kiran. There's a story behind it. Years ago, a huge tree stood here.", good: true, skill: "story" },
          { say: "Myself Kiran. There's a story behind it. Years ago, a huge tree stood here.", good: false, skill: "story", fixIt: "indian-english" },
        ],
      },
      {
        partner: "A tree? What happened to it?",
        te: "చెట్టా? దానికి ఏమైంది?",
        hint: { en: "Give the back story about the wind, and say what the tree did.", te: "ముందు రోజు గాలి గురించి చెప్పి, చెట్టుకి ఏమైందో చెప్పండి." },
        replies: [
          { say: "The wind had been very strong all night, and the tree fell across the road.", good: true, skill: "story" },
          { say: "The wind had been very strong all night, and the tree fall across the road.", good: false, skill: "story" },
        ],
      },
      {
        partner: "Oh no! Was anybody hurt?",
        te: "అయ్యో! ఎవరికైనా దెబ్బలు తగిలాయా?",
        hint: { en: "Say that it hurt nobody, and what the villagers did.", te: "ఎవరికీ ఏమీ కాలేదని చెప్పి, ఊరివాళ్ళు ఏం చేశారో చెప్పండి." },
        replies: [
          { say: "Luckily, nobody was hurt. The villagers came with ropes and axes.", good: true, skill: "story" },
          {
            say: "Why do you ask so many questions? Just listen.",
            good: false,
            skill: "polite",
            react: { en: "Oh, sorry! I'm just curious about your village.", te: "అయ్యో, సారీ అండీ! మీ ఊరి గురించి తెలుసుకోవాలని, అంతే." },
          },
        ],
      },
      {
        partner: "How long did it take to clear the road?",
        te: "రోడ్డు ఖాళీ చేయడానికి ఎంత టైమ్ పట్టింది?",
        hint: { en: "Say how long it took, and how people feel about that day now.", te: "ఎంత టైమ్ పట్టిందో, ఆ రోజు గురించి ఇప్పుడు జనం ఏమనుకుంటారో చెప్పండి." },
        replies: [
          { say: "Just one day. The whole village cleared it by evening. We're still proud of it.", good: true, skill: "story" },
          { say: "Just one day. Whole village cleared it by evening. We're still proud of it.", good: false, skill: "story", fixIt: "article" },
        ],
      },
      {
        partner: "What a lovely story! Thank you for telling me.",
        te: "ఎంత మంచి కథ! చెప్పినందుకు థాంక్స్.",
        hint: { en: "Say you are happy she liked it, and offer to show her the young tree you planted.", te: "ఆవిడకి నచ్చినందుకు సంతోషం అని చెప్పి, మీరు నాటిన చిన్న చెట్టు చూపిస్తామని చెప్పండి." },
        replies: [
          { say: "I'm glad you liked it. Come, let me show you the new tree we planted.", good: true, skill: "polite" },
          { say: "I'm glad you liked. Come, let me show you the new tree we planted.", good: false, skill: "polite" },
        ],
      },
    ],
  },
};
