import type { Lesson } from "../../types";

/** Week 82, Day 3 (CURRICULUM §6): ordering two past events — The bus had left before I arrived. After I bought the ticket, I found a seat; by the time and by then need had. */
export const day: Lesson = {
  id: "train-before-after-by-the-time",
  kind: "lesson",
  title: { en: "Before, After, By the Time", te: "ముందు, తర్వాత, అప్పటికి" },
  subtitle: "Before and after already show the order.",
  summary: {
    en: "Learn to put two past events in order: The bus had left before I arrived. After I bought the ticket, I found a seat near the window.",
    te: "గతంలో జరిగిన రెండు పనుల్ని వరుసగా చెప్పడం నేర్చుకుందాం: The bus had left before I arrived. After I bought the ticket, I found a seat near the window.",
  },
  seo: {
    title: "Before, After and By the Time in English for Telugu Speakers",
    description:
      "Say The bus had left before I arrived and By the time we reached, it was morning. Simple lessons for Telugu speakers on ordering past events.",
  },
  pattern: [
    { text: "The bus", role: "who" },
    { text: "had left", role: "action" },
    { text: "before I arrived.", role: "when" },
  ],
  core: [
    { en: "The bus had left before I arrived.", te: "నేను వచ్చేలోపే బస్సు వెళ్లిపోయింది.", extra: ["has"] },
    { en: "After I bought the ticket, I found a seat near the window.", te: "టికెట్ కొన్న తర్వాత, కిటికీ దగ్గర సీటు దొరికింది.", extra: ["buy"] },
    { en: "Before the bus started, I called my brother.", te: "బస్సు బయలుదేరే ముందు మా అన్నయ్యకి ఫోన్ చేశాను.", extra: ["calling"] },
    { en: "By the time we reached Hyderabad, the sun had come up.", te: "మేము హైదరాబాద్ చేరేసరికి తెల్లారిపోయింది.", extra: ["to"] },
    { en: "I dozed off after we left Vijayawada.", te: "విజయవాడ దాటాక నాకు కునుకు పట్టేసింది.", extra: ["sleep"] },
    { en: "We boarded the night bus at ten, after we had eaten dinner.", te: "రాత్రి భోజనం చేశాక, పది గంటలకి నైట్ బస్సు ఎక్కాం.", extra: ["in"] },
    { en: "By then, the shops near the bus stand had closed.", te: "అప్పటికి బస్ స్టాండ్ దగ్గర షాపులు మూసేశారు.", extra: ["has"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Tell someone two things you did this morning, in order, with after: After I had my coffee, I went for a walk.",
    te: "ఈ రోజు పొద్దున మీరు చేసిన రెండు పనుల్ని after తో వరుసగా ఎవరికైనా చెప్పండి: After I had my coffee, I went for a walk.",
  },
  words: [
    { en: "night bus", te: "రాత్రి బస్సు" },
    { en: "by then", te: "అప్పటికి" },
    { en: "boarded", te: "ఎక్కారు (బస్సు, రైలు)" },
    { en: "dozed off", te: "కునుకు తీశారు" },
    { en: "at dawn", te: "తెల్లవారుజామున" },
  ],
  grammar: ["past-perfect", "past-simple", "connectors"],
  topics: ["travel", "transport", "time"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Before and after already show the order", te: "before, after తోనే వరుస తెలిసిపోతుంది" },
      body: {
        en: "Before and after already tell us which came first, so the simple past is enough. By the time does not show the order, so it needs had.",
        te: "before, after ఏది ముందో చెప్పేస్తాయి, అందుకే మామూలు past చాలు. by the time వరుస చెప్పదు, అందుకే దానితో had కావాలి.",
      },
      bridge: {
        te: ["నేను వచ్చేలోపే", "బస్సు", "వెళ్లిపోయింది"],
        en: [
          { text: "The bus", role: "who" },
          { text: "had left", role: "action" },
          { text: "before I arrived.", role: "when" },
        ],
      },
      examples: [
        { en: "After I bought the ticket, I found a seat near the window.", te: "టికెట్ కొన్న తర్వాత, కిటికీ దగ్గర సీటు దొరికింది." },
        { en: "Before the bus started, I called my brother.", te: "బస్సు బయలుదేరే ముందు మా అన్నయ్యకి ఫోన్ చేశాను." },
        { en: "By the time we reached Hyderabad, the sun had come up.", te: "మేము హైదరాబాద్ చేరేసరికి తెల్లారిపోయింది." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "before, after, by the time, by then", te: "before, after, by the time, by then వాడకం" },
      items: [
        {
          form: "After I bought …, I …",
          useFor: { en: "The simple past is enough; had is also fine.", te: "మామూలు past చాలు; had వాడినా తప్పు లేదు." },
          example: { en: "After I bought the ticket, I found a seat near the window.", te: "టికెట్ కొన్న తర్వాత, కిటికీ దగ్గర సీటు దొరికింది." },
        },
        {
          form: "… before I arrived.",
          useFor: { en: "Left or had left: both are right here.", te: "left అన్నా, had left అన్నా ఇక్కడ రెండూ సరైనవే." },
          example: { en: "The bus had left before I arrived.", te: "నేను వచ్చేలోపే బస్సు వెళ్లిపోయింది." },
        },
        {
          form: "By the time …, … had …",
          useFor: { en: "When you got there, it was already over: use had.", te: "మీరు చేరేసరికి అది అయిపోయింది: had వాడాలి." },
          example: { en: "By the time we reached Hyderabad, the sun had come up.", te: "మేము హైదరాబాద్ చేరేసరికి తెల్లారిపోయింది." },
        },
        {
          form: "By then, … had …",
          useFor: { en: "By then means by that time; it is followed by had.", te: "by then అంటే 'అప్పటికి'; దాని తర్వాత had వస్తుంది." },
          example: { en: "By then, the shops near the bus stand had closed.", te: "అప్పటికి బస్ స్టాండ్ దగ్గర షాపులు మూసేశారు." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "preposition",
      wrong: "We boarded in the night bus at ten.",
      right: "We boarded the night bus at ten.",
      why: {
        en: "Board takes no in after it; Telugu బస్సులో ఎక్కాం makes us add in.",
        te: "board తర్వాత in రాదు; తెలుగులో 'బస్సులో ఎక్కాం' అంటాం కాబట్టి in చేర్చేస్తాం.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      wrong: "After I bought the ticket, then I found a seat.",
      right: "After I bought the ticket, I found a seat.",
      why: {
        en: "After already gives the order, so don't add then; Telugu repeats it with ఆ తర్వాత.",
        te: "after తోనే వరుస తెలుస్తుంది, then అక్కర్లేదు; తెలుగులో 'ఆ తర్వాత' అని మళ్ళీ అంటాం కాబట్టి చేర్చేస్తాం.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "preposition",
      prompt: {
        en: "Your friend asks what you did when the bus reached Hyderabad. Tell her you took an auto home.",
        te: "బస్సు హైదరాబాద్ చేరాక ఏం చేశారని స్నేహితురాలు అడిగారు. ఆటోలో ఇంటికి వెళ్ళారని చెప్పండి.",
      },
      options: [
        "After I got off the bus, I took an auto home.",
        "After I got off from the bus, I took an auto home.",
        "After I get off the bus, I took an auto home.",
      ],
      answer: 0,
      why: {
        en: "Get off needs no from, and both events are past, so say got off.",
        te: "get off తర్వాత from రాదు; రెండు పనులూ గతంలోవే, అందుకే got off.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "By the time we reached Hyderabad, the sun ___ come up.",
      te: "మేము హైదరాబాద్ చేరేసరికి తెల్లారిపోయింది.",
      options: ["had", "has", "was"],
      answer: 0,
      why: {
        en: "By the time shows the sun came up first, before we reached, so use had.",
        te: "by the time అంటే మేము చేరకముందే సూర్యుడు వచ్చేశాడు; అందుకే had.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "question",
      prompt: {
        en: "Your friend came back from Hyderabad by the night bus. Ask her what time she reached.",
        te: "మీ స్నేహితురాలు నైట్ బస్సులో హైదరాబాద్ నుంచి వచ్చారు. ఎన్నింటికి చేరారో అడగండి.",
      },
      options: ["What time did you reach?", "What time you reached?", "What time did you reached?"],
      answer: 0,
      why: {
        en: "A past question needs did before you, and then the verb goes back to reach.",
        te: "గతం ప్రశ్నలో you ముందు did వస్తుంది; దాని తర్వాత verb reach గానే ఉంటుంది.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "plural",
      sentence: "The night bus stopped for twenty minute at a dhaba.",
      wrongIndex: 6,
      fix: "The night bus stopped for twenty minutes at a dhaba.",
      why: {
        en: "After a number above one, add s; Telugu నిమిషాలు shows more than one too.",
        te: "ఒకటి కంటే ఎక్కువ సంఖ్య తర్వాత s చేర్చాలి; తెలుగులో కూడా 'నిమిషాలు' అంటాం.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "article",
      situation: {
        en: "You had dinner first, and then you got on the night bus at ten. Tell your friend.",
        te: "ముందు రాత్రి భోజనం చేశారు, తర్వాత పది గంటలకి నైట్ బస్సు ఎక్కారు. స్నేహితులకి చెప్పండి.",
      },
      expected: [
        "After I had dinner, I boarded the night bus at ten.",
        "I boarded the night bus at ten, after dinner.",
        "After we had eaten dinner, we boarded the night bus at ten.",
      ],
      options: [
        "After I had dinner, I boarded the night bus at ten.",
        "After I had dinner, I boarded night bus at ten.",
        "After I had dinner, I boarded in the night bus at ten.",
      ],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "negative-answer",
      situation: {
        en: "Your friend asks: You didn't sleep on the bus, did you? You slept after Vijayawada.",
        te: "స్నేహితులు You didn't sleep on the bus, did you? అని అడిగారు. విజయవాడ దాటాక మీరు నిద్రపోయారు.",
      },
      expected: ["Yes, I did. I dozed off after Vijayawada.", "Yes, I did.", "Yes, I did. I slept well."],
      options: [
        "Yes, I did. I dozed off after Vijayawada.",
        "No, I did. I dozed off after Vijayawada.",
        "Yes, I didn't. I dozed off after Vijayawada.",
      ],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "How was the night bus?", te: "నైట్ బస్సు ప్రయాణం ఎలా ఉంది?" },
    scene: {
      en: "You took the night bus from Guntur to Hyderabad. In the morning, your friend Rani calls to ask about the journey.",
      te: "మీరు గుంటూరు నుంచి హైదరాబాద్‌కి నైట్ బస్సులో వెళ్ళారు. పొద్దున మీ స్నేహితురాలు రాణి గారు ప్రయాణం గురించి అడగడానికి ఫోన్ చేశారు.",
    },
    partner: { en: "Rani (a friend in Hyderabad)", te: "రాణి (హైదరాబాద్‌లో స్నేహితురాలు)" },
    skills: [
      { id: "order", label: { en: "Telling events in order", te: "జరిగింది వరుసగా చెప్పడం" } },
      { id: "polite", label: { en: "Talking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Hello! So you reached Hyderabad! How was the night bus?",
        te: "హలో! హైదరాబాద్ చేరుకున్నారన్నమాట! నైట్ బస్సు ప్రయాణం ఎలా ఉంది?",
        hint: { en: "Say it was fine, and say you got on at ten, after dinner.", te: "బాగానే ఉందని చెప్పి, భోజనం తర్వాత పది గంటలకి ఎక్కారని చెప్పండి." },
        replies: [
          { say: "It was fine. I boarded at ten, after I had dinner.", good: true, skill: "order" },
          { say: "It was fine. After dinner, I boarded the bus at ten.", good: true, skill: "order" },
          { say: "It was fine. I boarded in the bus at ten, after dinner.", good: false, skill: "order", fixIt: "preposition" },
        ],
      },
      {
        partner: "Did you sleep on the bus?",
        te: "బస్సులో నిద్ర పట్టిందా?",
        hint: { en: "Say yes, and say when you fell asleep.", te: "పట్టింది అని చెప్పి, ఎప్పుడు నిద్ర పట్టిందో చెప్పండి." },
        replies: [
          { say: "Yes. I dozed off after we left Vijayawada.", good: true, skill: "order" },
          { say: "Yes. I dozed off after we leave Vijayawada.", good: false, skill: "order" },
        ],
      },
      {
        partner: "Good. And what time did you reach?",
        te: "మంచిది. ఎన్నింటికి చేరారు?",
        hint: { en: "Say you reached very early, and that the tea stalls were already open by that time.", te: "చాలా పొద్దున్నే చేరారని, అప్పటికే టీ కొట్లు తెరిచి ఉన్నాయని చెప్పండి." },
        replies: [
          { say: "We reached at dawn. By then, the tea stalls had opened.", good: true, skill: "order" },
          {
            say: "Why so many questions? Let me sleep.",
            good: false,
            skill: "polite",
            react: { en: "Oh, sorry! You must be tired. Rest well.", te: "అయ్యో, సారీ అండీ! బాగా అలసిపోయి ఉంటారు. విశ్రాంతి తీసుకోండి." },
          },
        ],
      },
      {
        partner: "Lovely. Come home for lunch on Sunday, okay?",
        te: "బాగుంది. ఆదివారం మా ఇంటికి భోజనానికి రండి, సరేనా?",
        hint: { en: "Thank her, and accept happily.", te: "ఆవిడకి థ్యాంక్స్ చెప్పి, సంతోషంగా ఒప్పుకోండి." },
        replies: [
          { say: "Thank you! I'll be there on Sunday.", good: true, skill: "polite" },
          { say: "Thank you! I'll be there in Sunday.", good: false, skill: "polite", fixIt: "preposition" },
        ],
      },
    ],
  },
};
