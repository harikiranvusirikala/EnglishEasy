import type { Lesson } from "../../types";

/** Week 84, Day 4 (CURRICULUM §6): first, second and third conditionals side by side — If it rains tomorrow, I'll stay home. If it hadn't rained yesterday, we would have gone to the fair. */
export const day: Lesson = {
  id: "if-known-three-kinds-of-if",
  kind: "lesson",
  title: { en: "If It Rains, If It Had Rained", te: "మూడు రకాల If" },
  subtitle: "real, imagined now, imagined past",
  summary: {
    en: "Tell three kinds of if apart: If it rains tomorrow, I'll stay home. If it hadn't rained yesterday, we would have gone to the fair.",
    te: "మూడు రకాల if తేడా తెలుసుకుందాం: If it rains tomorrow, I'll stay home. If it hadn't rained yesterday, we would have gone to the fair.",
  },
  seo: {
    title: "Three Kinds of If in English for Telugu Speakers",
    description:
      "Tell apart If it rains, I'll stay home and If it hadn't rained, we would have gone. Simple lessons for Telugu speakers on if sentences.",
  },
  pattern: [
    { text: "If it hadn't rained,", role: "when" },
    { text: "we", role: "who" },
    { text: "would have gone", role: "action" },
    { text: "to the fair.", role: "what" },
  ],
  core: [
    { en: "If it rains tomorrow, I'll stay home.", te: "రేపు వర్షం పడితే, ఇంట్లోనే ఉంటాను.", extra: ["will"] },
    { en: "If I were younger, I would go on the giant wheel.", te: "నా వయసు ఇంకా తక్కువ ఉంటే, జెయింట్ వీల్ ఎక్కుతాను.", extra: ["will"] },
    { en: "If it hadn't rained yesterday, we would have gone to the fair.", te: "నిన్న వర్షం పడకపోయుంటే, జాతరకి వెళ్ళేవాళ్ళం.", extra: ["didn't"] },
    { en: "We had to call off the trip because of the rain.", te: "వర్షం వల్ల ట్రిప్ రద్దు చేసుకోవాల్సి వచ్చింది.", extra: ["called"] },
    { en: "Let's check the weather before we book.", te: "బుక్ చేసే ముందు వాతావరణం చూద్దాం.", extra: ["will"] },
    { en: "We were unlucky last year, but this year will be different.", te: "పోయిన ఏడాది మనకి కలిసి రాలేదు, కానీ ఈ ఏడాది వేరేలా ఉంటుంది.", extra: ["was"] },
    { en: "If we had booked earlier, we would have got better seats.", te: "ఇంకా ముందే బుక్ చేసుంటే, మంచి సీట్లు దొరికేవి.", extra: ["book"] },
  ],
  key: [0, 1, 2, 4],
  tryToday: {
    en: "Make one plan for this week with if: If it doesn't rain on Saturday, I'll go to the market.",
    te: "ఈ వారానికి if తో ఒక ప్లాన్ వేసుకోండి: If it doesn't rain on Saturday, I'll go to the market.",
  },
  words: [
    { en: "call off", te: "రద్దు చేయడం" },
    { en: "unlucky", te: "కలిసి రాకపోవడం, దురదృష్టం" },
    { en: "exhibition", te: "ఎగ్జిబిషన్, ప్రదర్శన" },
    { en: "giant wheel", te: "జెయింట్ వీల్, రంగుల రాట్నం" },
    { en: "turn out", te: "చివరికి ఎలా జరుగుతుందో అలా అవ్వడం" },
  ],
  grammar: ["conditionals", "will", "past-perfect"],
  topics: ["travel", "weather", "festivals"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Three kinds of if", te: "మూడు రకాల if" },
      body: {
        en: "If it rains: a real chance tomorrow. If I were younger: imagined, now. If it hadn't rained: the past, already over.",
        te: "If it rains: రేపు నిజంగా జరగొచ్చు. If I were younger: ఇప్పటి ఊహ. If it hadn't rained: అయిపోయిన గతం.",
      },
      bridge: {
        te: ["నిన్న వర్షం పడకపోయుంటే,", "మేము", "వెళ్ళేవాళ్ళం", "జాతరకి"],
        en: [
          { text: "If it hadn't rained,", role: "when" },
          { text: "we", role: "who" },
          { text: "would have gone", role: "action" },
          { text: "to the fair.", role: "what" },
        ],
      },
      examples: [
        { en: "If it rains tomorrow, I'll stay home.", te: "రేపు వర్షం పడితే, ఇంట్లోనే ఉంటాను." },
        { en: "If I were younger, I would go on the giant wheel.", te: "నా వయసు ఇంకా తక్కువ ఉంటే, జెయింట్ వీల్ ఎక్కుతాను." },
        { en: "If it hadn't rained yesterday, we would have gone to the fair.", te: "నిన్న వర్షం పడకపోయుంటే, జాతరకి వెళ్ళేవాళ్ళం." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Which if?", te: "ఏ if?" },
      items: [
        {
          form: "If it rains, I'll …",
          useFor: { en: "A real chance in the future.", te: "ముందు నిజంగా జరగొచ్చు." },
          example: { en: "If it rains tomorrow, I'll stay home.", te: "రేపు వర్షం పడితే, ఇంట్లోనే ఉంటాను." },
        },
        {
          form: "If I were …, I would …",
          useFor: { en: "Imagining now; it is not true.", te: "ఇప్పటి ఊహ; నిజం కాదు." },
          example: { en: "If I were younger, I would go on the giant wheel.", te: "నా వయసు ఇంకా తక్కువ ఉంటే, జెయింట్ వీల్ ఎక్కుతాను." },
        },
        {
          form: "If it had …, we would have …",
          useFor: { en: "The past; it is over and can't change.", te: "అయిపోయిన గతం; ఇక మార్చలేం." },
          example: { en: "If we had booked earlier, we would have got better seats.", te: "ఇంకా ముందే బుక్ చేసుంటే, మంచి సీట్లు దొరికేవి." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      wrong: "If it will rain tomorrow, I'll stay home.",
      right: "If it rains tomorrow, I'll stay home.",
      why: {
        en: "After if, use the present for the future. Will goes only in the other half.",
        te: "if తర్వాత రేపటి గురించైనా present వాడాలి. will రెండో భాగంలో మాత్రమే.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "article",
      wrong: "If I were younger, I would go on giant wheel.",
      right: "If I were younger, I would go on the giant wheel.",
      why: {
        en: "We mean the one giant wheel at the fair, so it needs the. Telugu has no word like the.",
        te: "జాతరలో ఉన్న ఆ ఒక్క జెయింట్ వీల్ గురించి, అందుకే the కావాలి. తెలుగులో the లాంటి పదం లేదు.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "Fatima says: If it hadn't rained, we would have gone to the fair. Did they go?",
        te: "ఫాతిమా గారు If it hadn't rained, we would have gone to the fair అన్నారు. వాళ్ళు వెళ్ళారా?",
      },
      options: ["No, because it rained.", "Yes, after the rain stopped.", "They will go if it doesn't rain."],
      answer: 0,
      why: {
        en: "Hadn't rained means it did rain, and would have gone means they did not go.",
        te: "hadn't rained అంటే వర్షం పడింది; would have gone అంటే వెళ్ళలేదు.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "If it ___ tomorrow, we'll take an auto.",
      te: "రేపు వర్షం పడితే, ఆటోలో వెళ్దాం.",
      options: ["rains", "will rain", "had rained"],
      answer: 0,
      why: {
        en: "For a real chance tomorrow, use the present after if, and will in the other half.",
        te: "రేపు నిజంగా జరగొచ్చు కాబట్టి if తర్వాత present, రెండో భాగంలో will.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "question",
      prompt: {
        en: "You want to know Fatima's plan if the buses are full. Ask her.",
        te: "బస్సులు నిండిపోతే ఫాతిమా గారి ప్లాన్ ఏంటో తెలుసుకోవాలి. ఆవిడని అడగండి.",
      },
      options: ["What will we do if the buses are full?", "What we will do if the buses are full?", "What would we have done if the buses are full?"],
      answer: 0,
      why: {
        en: "In a question, will comes before we; a real plan for later needs will.",
        te: "ప్రశ్నలో will, we కంటే ముందు వస్తుంది; ముందు జరగబోయే ప్లాన్‌కి will.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "plural",
      sentence: "If we had booked earlier, we would have got two lower berth.",
      wrongIndex: 11,
      fix: "If we had booked earlier, we would have got two lower berths.",
      why: {
        en: "After two, the noun takes s, so berth becomes berths.",
        te: "two తర్వాత పదానికి s చేర్చాలి: berth కాదు, berths.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      situation: {
        en: "A friend asks if you are coming to Sunday's picnic. Say you'll stay home if it rains.",
        te: "ఆదివారం picnic కి వస్తారా అని స్నేహితులు అడిగారు. వర్షం పడితే ఇంట్లోనే ఉంటానని చెప్పండి.",
      },
      expected: ["If it rains, I'll stay home.", "If it rains on Sunday, I'll stay home.", "I'll stay home if it rains."],
      options: ["If it rains, I'll stay home.", "If it will rain, I'll stay home.", "If it rained, I would have stayed home."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "he-she-s",
      situation: {
        en: "Tell a friend that Fatima always checks the weather before a trip.",
        te: "ఫాతిమా గారు ట్రిప్‌కి ముందు ఎప్పుడూ వాతావరణం చూస్తారని ఒక స్నేహితులకి చెప్పండి.",
      },
      expected: ["Fatima always checks the weather before a trip.", "She always checks the weather first.", "Fatima always checks the weather."],
      options: ["Fatima always checks the weather before a trip.", "Fatima always check the weather before a trip.", "Fatima always checks weather before a trip."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Trying the trip again", te: "మళ్ళీ ట్రిప్ ప్రయత్నం" },
    scene: {
      en: "Last year, heavy rain spoiled your trip to the exhibition in Hyderabad with your friend Fatima. Now she calls to plan again.",
      te: "పోయిన ఏడాది మీ స్నేహితురాలు ఫాతిమా గారితో హైదరాబాద్ ఎగ్జిబిషన్ ట్రిప్ పెద్ద వర్షం వల్ల పాడైంది. ఇప్పుడు ఆవిడ మళ్ళీ ప్లాన్ చేయడానికి ఫోన్ చేశారు.",
    },
    partner: { en: "Fatima (a friend)", te: "ఫాతిమా (స్నేహితురాలు)" },
    skills: [
      { id: "if", label: { en: "Three kinds of if", te: "మూడు రకాల if" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Hello! Shall we try the exhibition again this year?",
        te: "హలో! ఈ ఏడాది మళ్ళీ ఎగ్జిబిషన్‌కి ప్రయత్నిద్దామా?",
        hint: { en: "Say yes happily, and remember how unlucky you were last year.", te: "సంతోషంగా సరే అని, పోయిన ఏడాది ఎంత కలిసి రాలేదో గుర్తు చేయండి." },
        replies: [
          { say: "Yes, let's! We were so unlucky with the rain last year.", good: true, skill: "if" },
          { say: "Yes, let's! We was so unlucky with the rain last year.", good: false, skill: "if" },
        ],
      },
      {
        partner: "I know! If it hadn't rained, we would have seen everything.",
        te: "అవును! వర్షం పడకపోయుంటే, అన్నీ చూసేవాళ్ళం.",
        hint: { en: "Agree, and say you would have gone on the giant wheel too.", te: "ఒప్పుకుని, జెయింట్ వీల్ కూడా ఎక్కేవాళ్ళమని చెప్పండి." },
        replies: [
          { say: "True. And we would have gone on the giant wheel too!", good: true, skill: "if" },
          {
            say: "Well, it was your idea, so it was your fault.",
            good: false,
            skill: "polite",
            react: { en: "Oh, come on! Nobody knew it would rain that day.", te: "అయ్యో, అలా అనకండి! ఆ రోజు వర్షం పడుతుందని ఎవరికీ తెలీదు." },
          },
        ],
      },
      {
        partner: "This time, let's go in the first week of February. What if it rains?",
        te: "ఈసారి ఫిబ్రవరి మొదటి వారంలో వెళ్దాం. వర్షం పడితే ఏం చేద్దాం?",
        hint: { en: "Say what you will do if it rains.", te: "వర్షం పడితే ఏం చేస్తారో చెప్పండి." },
        replies: [
          { say: "If it rains, we'll go the next day.", good: true, skill: "if" },
          { say: "If it will rain, we'll go the next day.", good: false, skill: "if" },
        ],
      },
      {
        partner: "Good plan. I'll check the weather and book the bus tickets.",
        te: "మంచి ప్లాన్. నేను వాతావరణం చూసి బస్ టికెట్లు బుక్ చేస్తాను.",
        hint: { en: "Thank her, and say you hope it goes well this time.", te: "ఆవిడకి థ్యాంక్స్ చెప్పి, ఈసారి బాగా జరగాలని కోరుకుంటున్నానని చెప్పండి." },
        replies: [
          { say: "Thank you, Fatima. I hope it turns out well this time.", good: true, skill: "polite" },
          { say: "Thank you, Fatima. I hope it turn out well this time.", good: false, skill: "polite", fixIt: "he-she-s" },
        ],
      },
    ],
  },
};
