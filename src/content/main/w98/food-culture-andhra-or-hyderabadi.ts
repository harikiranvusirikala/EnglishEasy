import type { Lesson } from "../../types";

/** Week 98, Day 5 (CURRICULUM §6): comparing in detail with whereas, while and compared to — Andhra meals are very spicy, whereas Hyderabadi food is richer. Compared to the north, we eat much more rice. */
export const day: Lesson = {
  id: "food-culture-andhra-or-hyderabadi",
  kind: "lesson",
  title: { en: "Andhra Food or Hyderabadi?", te: "ఆంధ్రా భోజనమా, హైదరాబాదీనా?" },
  subtitle: "whereas, while, compared to",
  summary: {
    en: "Compare food from different places: Andhra meals are very spicy, whereas Hyderabadi food is richer. Compared to the north, we eat much more rice.",
    te: "వేర్వేరు ప్రాంతాల భోజనాన్ని పోల్చి చెప్పడం నేర్చుకుందాం: Andhra meals are very spicy, whereas Hyderabadi food is richer. Compared to the north, we eat much more rice.",
  },
  seo: {
    title: "Comparing Regional Food in English for Telugu Speakers",
    description:
      "Say Andhra meals are spicy, whereas Hyderabadi food is richer, and Compared to the north, we eat more rice. Simple lessons for Telugu speakers.",
  },
  pattern: [
    { text: "Andhra meals", role: "who" },
    { text: "are", role: "action" },
    { text: "very spicy,", role: "what" },
    { text: "whereas Hyderabadi food is richer.", role: "what" },
  ],
  core: [
    { en: "Andhra meals are very spicy, whereas Hyderabadi food is richer.", te: "ఆంధ్రా భోజనం బాగా కారంగా ఉంటుంది, హైదరాబాదీ వంటలు మాత్రం ఇంకా కమ్మగా ఉంటాయి.", extra: ["more"] },
    { en: "Compared to the north, we eat much more rice.", te: "ఉత్తరాదితో పోలిస్తే మనం అన్నం చాలా ఎక్కువ తింటాం.", extra: ["many"] },
    { en: "In Punjab, people eat more rotis than rice.", te: "పంజాబ్‌లో అన్నం కంటే రొట్టెలు ఎక్కువ తింటారు.", extra: ["then"] },
    { en: "Hyderabadi biryani is less spicy than Andhra chicken curry.", te: "ఆంధ్రా చికెన్ కూర కంటే హైదరాబాదీ బిర్యానీలో కారం తక్కువ.", extra: ["lesser"] },
    { en: "Rayalaseema food is very hot, while coastal food has more fish.", te: "రాయలసీమ వంటలు బాగా కారంగా ఉంటాయి, కోస్తా వంటల్లో మాత్రం చేపలు ఎక్కువ.", extra: ["fishes"] },
    { en: "Compared to coastal Andhra, Telangana uses more jowar and millets.", te: "కోస్తా ఆంధ్రాతో పోలిస్తే తెలంగాణలో జొన్నలు, చిరుధాన్యాలు ఎక్కువ వాడతారు.", extra: ["Compare"] },
    { en: "Both are delicious, but every region has its own taste.", te: "రెండూ రుచిగానే ఉంటాయి, కానీ ఒక్కో ప్రాంతానిది ఒక్కో రుచి.", extra: ["regions"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Compare your breakfast today with one from another place, using whereas or compared to.",
    te: "ఈ రోజు మీ టిఫిన్‌ని వేరే ప్రాంతం టిఫిన్‌తో పోల్చి, whereas లేదా compared to తో ఇంగ్లీష్‌లో చెప్పండి.",
  },
  words: [
    { en: "millets", te: "చిరుధాన్యాలు (జొన్నలు, సజ్జలు, రాగులు)" },
    { en: "compared to", te: "(దానితో) పోలిస్తే" },
    { en: "regional", te: "ఒక్కో ప్రాంతానికి చెందిన" },
    { en: "staple food", te: "రోజూ తినే ముఖ్యమైన ఆహారం (అన్నం, రొట్టె)" },
    { en: "cuisine", te: "ఒక ప్రాంతం వంటల తీరు" },
  ],
  grammar: ["connectors", "comparatives-superlatives", "plurals-countable"],
  topics: ["food", "travel", "people"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Showing a difference", te: "తేడా చూపించడం" },
      body: {
        en: "Put whereas or while between two sentences to show a difference. Compared to goes before a place or a thing, often at the start.",
        te: "రెండు వాక్యాల మధ్య whereas లేదా while పెడితే తేడా తెలుస్తుంది. Compared to తర్వాత ఒక ప్రాంతం లేదా వస్తువు వస్తుంది, మామూలుగా మొదట్లో.",
      },
      bridge: {
        te: ["ఆంధ్రా భోజనం", "బాగా కారంగా ఉంటుంది,", "హైదరాబాదీ వంటలు మాత్రం ఇంకా కమ్మగా"],
        en: [
          { text: "Andhra meals", role: "who" },
          { text: "are", role: "action" },
          { text: "very spicy,", role: "what" },
          { text: "whereas Hyderabadi food is richer.", role: "what" },
        ],
      },
      examples: [
        { en: "Andhra meals are very spicy, whereas Hyderabadi food is richer.", te: "ఆంధ్రా భోజనం బాగా కారంగా ఉంటుంది, హైదరాబాదీ వంటలు మాత్రం ఇంకా కమ్మగా ఉంటాయి." },
        { en: "Compared to coastal Andhra, Telangana uses more jowar and millets.", te: "కోస్తా ఆంధ్రాతో పోలిస్తే తెలంగాణలో జొన్నలు, చిరుధాన్యాలు ఎక్కువ వాడతారు." },
        { en: "Both are delicious, but every region has its own taste.", te: "రెండూ రుచిగానే ఉంటాయి, కానీ ఒక్కో ప్రాంతానిది ఒక్కో రుచి." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Which one?", te: "ఏది వాడాలి?" },
      items: [
        {
          form: "whereas",
          useFor: { en: "Between two full sentences, in careful speech.", te: "రెండు పూర్తి వాక్యాల మధ్య, కొంచెం పద్ధతిగా మాట్లాడేటప్పుడు." },
          example: { en: "Andhra meals are very spicy, whereas Hyderabadi food is richer.", te: "ఆంధ్రా భోజనం బాగా కారంగా ఉంటుంది, హైదరాబాదీ వంటలు మాత్రం ఇంకా కమ్మగా ఉంటాయి." },
        },
        {
          form: "while",
          useFor: { en: "The same as whereas, and more common in talk.", te: "whereas లాంటిదే; మామూలు మాటల్లో ఎక్కువ వాడతారు." },
          example: { en: "Rayalaseema food is very hot, while coastal food has more fish.", te: "రాయలసీమ వంటలు బాగా కారంగా ఉంటాయి, కోస్తా వంటల్లో మాత్రం చేపలు ఎక్కువ." },
        },
        {
          form: "compared to",
          useFor: { en: "Before a place or a thing, often at the start.", te: "ఒక ప్రాంతం, వస్తువు ముందు; మామూలుగా వాక్యం మొదట్లో." },
          example: { en: "Compared to the north, we eat much more rice.", te: "ఉత్తరాదితో పోలిస్తే మనం అన్నం చాలా ఎక్కువ తింటాం." },
        },
        {
          form: "less … than, more … than",
          useFor: { en: "For one clear difference.", te: "ఒక్క తేడా స్పష్టంగా చెప్పడానికి." },
          example: { en: "Hyderabadi biryani is less spicy than Andhra chicken curry.", te: "ఆంధ్రా చికెన్ కూర కంటే హైదరాబాదీ బిర్యానీలో కారం తక్కువ." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "plural",
      wrong: "Compared to the north, we eat many more rice.",
      right: "Compared to the north, we eat much more rice.",
      why: {
        en: "Rice can't be counted, so it takes much; many is for things you count, like rotis.",
        te: "అన్నం లెక్కపెట్టలేం, అందుకే much; many లెక్కపెట్టేవాటికి, రొట్టెల లాగా.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      wrong: "Hyderabadi food is more richer than Andhra food.",
      right: "Hyderabadi food is richer than Andhra food.",
      why: {
        en: "Richer already means more rich, so don't add more; Telugu ఇంకా makes people add it.",
        te: "richer లోనే 'ఇంకా ఎక్కువ' అర్థం ఉంది, more అక్కర్లేదు; తెలుగు 'ఇంకా' వల్ల more చేర్చేస్తాం.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "be",
      prompt: {
        en: "A traveller asks how Andhra food is different from Hyderabadi food. Choose the best answer.",
        te: "ఆంధ్రా భోజనానికి, హైదరాబాదీ భోజనానికి తేడా ఏంటని ఒక ప్రయాణికులు అడుగుతున్నారు. సరైన జవాబు ఎంచుకోండి.",
      },
      options: [
        "Andhra food is spicier, whereas Hyderabadi food is richer.",
        "Andhra food is more spicier, whereas Hyderabadi food is richer.",
        "Andhra food is spicier, whereas Hyderabadi food richer.",
      ],
      answer: 0,
      why: {
        en: "Each side of whereas needs its own is, and spicier already means more spicy.",
        te: "whereas కి రెండు వైపులా is కావాలి; spicier లోనే more అర్థం ఉంది.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "___ to the north, we eat much more rice.",
      te: "ఉత్తరాదితో పోలిస్తే మనం అన్నం చాలా ఎక్కువ తింటాం.",
      options: ["Compared", "Compare", "Comparing"],
      answer: 0,
      why: {
        en: "The fixed phrase is compared to, with -ed; compare alone is an action you do.",
        te: "ఇది ఎప్పుడూ compared to, -ed తో; compare ఒక్కటే అయితే మనం చేసే పని.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "question",
      prompt: {
        en: "On the train, ask the traveller which food she likes more.",
        te: "రైల్లో, ఆ ప్రయాణికురాలికి ఏ భోజనం ఎక్కువ ఇష్టమో అడగండి.",
      },
      options: ["Which food do you like more?", "Which food you like more?", "Which food are you liking more?"],
      answer: 0,
      why: {
        en: "A question with like needs do before you; like is a feeling, so no -ing.",
        te: "like ఉన్న ప్రశ్నలో you ముందు do కావాలి; like ఒక భావన, అందుకే -ing రాదు.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      sentence: "In Punjab, people eat more rotis then rice.",
      wrongIndex: 6,
      fix: "In Punjab, people eat more rotis than rice.",
      why: {
        en: "Then means after that; to compare two things, English uses than.",
        te: "then అంటే 'ఆ తర్వాత'; రెండింటిని పోల్చాలంటే than.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "plural",
      situation: {
        en: "A traveller asks if people in Andhra eat a lot of rice. Say yes, much more than in the north.",
        te: "ఆంధ్రాలో అన్నం ఎక్కువ తింటారా అని ఒక ప్రయాణికులు అడుగుతున్నారు. అవును, ఉత్తరాది కంటే చాలా ఎక్కువ అని చెప్పండి.",
      },
      expected: ["Yes, compared to the north, we eat much more rice.", "Yes, we eat much more rice than people in the north.", "Yes, we eat a lot of rice."],
      options: ["Yes, compared to the north, we eat much more rice.", "Yes, compared to the north, we eat much more rices.", "Yes, compare to the north, we eat much more rice."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "negative-answer",
      situation: {
        en: "Your friend asks: Isn't Hyderabadi biryani very spicy? Say no, it is milder than Andhra curries.",
        te: "మీ స్నేహితులు Isn't Hyderabadi biryani very spicy? అని అడిగారు. లేదు, ఆంధ్రా కూరల కంటే కారం తక్కువ అని చెప్పండి.",
      },
      expected: ["No, it isn't. It's milder than Andhra curries.", "No, it's milder than Andhra curries.", "No, it isn't very spicy."],
      options: ["No, it isn't. It's milder than Andhra curries.", "Yes, it isn't. It's milder than Andhra curries.", "No, it isn't. It's more milder than Andhra curries."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Food talk on a train", te: "రైల్లో భోజనం కబుర్లు" },
    scene: {
      en: "You are on a long train journey to Delhi. At lunch time, the woman in the next seat, a traveller from Punjab, starts talking to you.",
      te: "మీరు ఢిల్లీకి రైల్లో వెళ్తున్నారు. భోజనం టైమ్‌లో, పక్క సీట్లో ఉన్న పంజాబ్ ప్రయాణికురాలు మీతో మాట్లాడటం మొదలుపెట్టారు.",
    },
    partner: { en: "A traveller from Punjab", te: "పంజాబ్ నుంచి వచ్చిన ప్రయాణికురాలు" },
    skills: [
      { id: "compare", label: { en: "Comparing food", te: "భోజనాన్ని పోల్చడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Your lunch smells wonderful! What is it?",
        te: "మీ భోజనం వాసన అద్భుతంగా ఉంది! అది ఏంటి?",
        hint: { en: "Tell her what it is, and how it tastes.", te: "అది ఏంటో, రుచి ఎలా ఉంటుందో చెప్పండి." },
        replies: [
          { say: "It's pulihora, tamarind rice. It's tangy and a little spicy.", good: true, skill: "compare" },
          { say: "It's pulihora, tamarind rice. It's tasting tangy and a little spicy.", good: false, skill: "compare", fixIt: "state-ing" },
        ],
      },
      {
        partner: "Lovely. In Punjab, our staple food is wheat, so we eat rotis with every meal.",
        te: "బాగుంది. పంజాబ్‌లో మా ముఖ్య ఆహారం గోధుమలు, అందుకే ప్రతి పూటా రొట్టెలు తింటాం.",
        hint: { en: "Say what people in Andhra eat with every meal, and compare.", te: "ఆంధ్రాలో ప్రతి పూటా ఏం తింటారో చెప్పి, పోల్చండి." },
        replies: [
          { say: "We eat rice with almost every meal, whereas you eat rotis.", good: true, skill: "compare" },
          { say: "We eat rices with almost every meal, whereas you eat rotis.", good: false, skill: "compare", fixIt: "plural" },
        ],
      },
      {
        partner: "Is Andhra food really very spicy? People say so.",
        te: "ఆంధ్రా భోజనం నిజంగా అంత కారంగా ఉంటుందా? అందరూ అలాగే అంటారు.",
        hint: { en: "Agree, and compare it with Hyderabadi food.", te: "ఒప్పుకుని, హైదరాబాదీ భోజనంతో పోల్చండి." },
        replies: [
          { say: "Yes, it is. Hyderabadi food is less spicy, while ours is very hot.", good: true, skill: "compare" },
          {
            say: "Yes. Your food is too plain for us.",
            good: false,
            skill: "polite",
            react: { en: "Plain? You must try my mother's chole one day!", te: "చప్పగానా? ఒకసారి మా అమ్మ చేసే ఛోలే రుచి చూడాలి మీరు!" },
          },
        ],
      },
      {
        partner: "I love regional cuisine. Next time I come south, I'll try a full Andhra meal.",
        te: "నాకు ఒక్కో ప్రాంతం వంటలు రుచి చూడటం ఇష్టం. ఈసారి దక్షిణాదికి వచ్చినప్పుడు పూర్తి ఆంధ్రా భోజనం తింటాను.",
        hint: { en: "Welcome her, and tell her one dish she must try.", te: "ఆవిడకి స్వాగతం చెప్పి, తప్పకుండా తినాల్సిన ఒక వంటకం చెప్పండి." },
        replies: [
          { say: "You're most welcome. Do try gongura pachadi with hot rice!", good: true, skill: "polite" },
          { say: "You're most welcome. Do try gongura pachadi with a hot rice!", good: false, skill: "polite", fixIt: "article" },
        ],
      },
    ],
  },
};
