import type { Lesson } from "../../types";

/** Week 90, Day 5 (CURRICULUM §6): all the week's collocations in a day of errands — I made an appointment, did some banking and had lunch with Rani. I took a lot of photos at the book fair. */
export const day: Lesson = {
  id: "make-do-a-busy-saturday",
  kind: "lesson",
  title: { en: "A Busy Saturday", te: "పనుల శనివారం" },
  subtitle: "made, did, took, had: telling someone about your day",
  summary: {
    en: "Tell a friend about a day of errands with make, do, take and have: I did some banking and had lunch with Rani. I took a lot of photos at the book fair.",
    te: "make, do, take, have తో ఒక రోజు పనుల గురించి స్నేహితులకి చెప్పండి: I did some banking and had lunch with Rani. I took a lot of photos at the book fair.",
  },
  seo: {
    title: "Talking About a Busy Day of Errands in English for Telugu Speakers",
    description:
      "Say I made an appointment, did some banking and had lunch with a friend. Simple lessons for Telugu speakers on make, do, take and have.",
  },
  pattern: [
    { text: "I", role: "who" },
    { text: "did", role: "action" },
    { text: "some banking", role: "what" },
    { text: "on Saturday.", role: "when" },
  ],
  core: [
    { en: "What did you do on Saturday?", te: "శనివారం మీరు ఏం చేశారు?", extra: ["done"] },
    { en: "I made an appointment at the eye hospital.", te: "కంటి ఆసుపత్రిలో appointment తీసుకున్నాను.", extra: ["took"] },
    { en: "Then I did some banking and had lunch with Rani.", te: "తర్వాత బ్యాంక్ పనులు చూసుకుని, రాణి గారితో కలిసి భోజనం చేశాను.", extra: ["took"] },
    { en: "I took a lot of photos at the book fair.", te: "బుక్ ఫెయిర్‌లో చాలా ఫోటోలు తీశాను.", extra: ["made"] },
    { en: "By evening, I had done everything on my list.", te: "సాయంత్రానికల్లా నా లిస్ట్‌లో ఉన్నవన్నీ చేసేశాను.", extra: ["made"] },
    { en: "I got my watch repaired and made a few phone calls.", te: "వాచ్ రిపేర్ చేయించి, కొన్ని ఫోన్లు చేశాను.", extra: ["did"] },
    { en: "On Sunday, I took it easy at home.", te: "ఆదివారం ఇంట్లోనే హాయిగా గడిపాను.", extra: ["made"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Write three errands to run tomorrow. Cross off each one when it's done, and say it in English: I did some banking.",
    te: "రేపు చేయాల్సిన మూడు బయటి పనులు రాసుకోండి. ఒక్కొక్కటి అయిపోగానే కొట్టేసి, ఇంగ్లీష్‌లో చెప్పండి: I did some banking.",
  },
  words: [
    { en: "do some banking", te: "బ్యాంక్ పనులు చూసుకోవడం" },
    { en: "book fair", te: "పుస్తకాల ప్రదర్శన, బుక్ ఫెయిర్" },
    { en: "run errands", te: "బయటి చిన్న చిన్న పనులు చూసుకోవడం" },
    { en: "cross off", te: "లిస్ట్‌లో కొట్టేయడం" },
    { en: "take it easy", te: "హాయిగా, తీరిగ్గా ఉండటం" },
  ],
  grammar: ["idioms-collocations", "past-simple", "past-perfect"],
  topics: ["bank", "time", "people"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "One day, many pairs", te: "ఒక రోజు, ఎన్నో జంట మాటలు" },
      body: {
        en: "When you tell someone about your day, the pairs come in the past: made, did, took and had.",
        te: "మీ రోజు గురించి ఎవరికైనా చెప్పేటప్పుడు ఈ జంటలు past లో వస్తాయి: made, did, took, had.",
      },
      bridge: {
        te: ["నేను", "కంటి ఆసుపత్రిలో", "appointment", "తీసుకున్నాను"],
        en: [
          { text: "I", role: "who" },
          { text: "made", role: "action" },
          { text: "an appointment", role: "what" },
          { text: "at the eye hospital.", role: "what" },
        ],
      },
      examples: [
        { en: "I made an appointment at the eye hospital.", te: "కంటి ఆసుపత్రిలో appointment తీసుకున్నాను." },
        { en: "Then I did some banking and had lunch with Rani.", te: "తర్వాత బ్యాంక్ పనులు చూసుకుని, రాణి గారితో కలిసి భోజనం చేశాను." },
        { en: "I took a lot of photos at the book fair.", te: "బుక్ ఫెయిర్‌లో చాలా ఫోటోలు తీశాను." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "The past of the four verbs", te: "నాలుగు verb ల past" },
      items: [
        {
          form: "make, made",
          useFor: { en: "An appointment, a few calls, a list.", te: "appointment, ఫోన్లు, లిస్ట్." },
          example: { en: "I got my watch repaired and made a few phone calls.", te: "వాచ్ రిపేర్ చేయించి, కొన్ని ఫోన్లు చేశాను." },
        },
        {
          form: "do, did",
          useFor: { en: "Some banking, the shopping, everything on the list.", te: "బ్యాంక్ పనులు, షాపింగ్, లిస్ట్‌లో ఉన్నవన్నీ." },
          example: { en: "By evening, I had done everything on my list.", te: "సాయంత్రానికల్లా నా లిస్ట్‌లో ఉన్నవన్నీ చేసేశాను." },
        },
        {
          form: "take, took",
          useFor: { en: "Photos, a bus, an auto, a break.", te: "ఫోటోలు, బస్సు, ఆటో, విరామం." },
          example: { en: "I took a lot of photos at the book fair.", te: "బుక్ ఫెయిర్‌లో చాలా ఫోటోలు తీశాను." },
        },
        {
          form: "have, had",
          useFor: { en: "Lunch, tea, a bath, a busy day.", te: "భోజనం, టీ, స్నానం, బిజీ రోజు." },
          example: { en: "I had a really busy day on Saturday.", te: "శనివారం నాకు చాలా బిజీగా గడిచింది." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "question",
      wrong: "What you did on Saturday?",
      right: "What did you do on Saturday?",
      why: {
        en: "A past question puts did before you, and the verb goes back to do; Telugu keeps the order of a statement.",
        te: "past ప్రశ్నలో you కి ముందు did, verb మళ్ళీ do అవుతుంది; తెలుగులో మామూలు వాక్యం క్రమమే ఉంటుంది.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "he-she-s",
      wrong: "Rani do her banking on her phone now.",
      right: "Rani does her banking on her phone now.",
      why: {
        en: "One person in the present takes does; only the past did is the same for everyone.",
        te: "ఇప్పటి గురించి ఒక్కరైతే does; past లో did మాత్రమే అందరికీ ఒకటే.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "A friend asks about your weekend. Which answer uses the pairs correctly?",
        te: "మీ వీకెండ్ గురించి ఒక స్నేహితులు అడిగారు. ఏ జవాబులో జంట మాటలు సరిగ్గా ఉన్నాయి?",
      },
      options: ["I did some banking and made a few calls.", "I made some banking and did a few calls.", "I did some banking and done a few calls."],
      answer: 0,
      why: {
        en: "Banking is a job, so it takes do; calls are made, never done.",
        te: "బ్యాంక్ పని ఒక పని కాబట్టి do; ఫోన్ కాల్స్ కి make, do ఎప్పుడూ రాదు.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      fixIt: "preposition",
      sentence: "I did some banking ___ Saturday morning.",
      te: "శనివారం పొద్దున బ్యాంక్ పనులు చూసుకున్నాను.",
      options: ["on", "in", "at"],
      answer: 0,
      why: {
        en: "With a day's name, morning takes on; on its own, English says in the morning.",
        te: "రోజు పేరుతో morning, evening వస్తే on; morning ఒక్కటే అయితే in the morning.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "article",
      prompt: {
        en: "You tell a friend where you had lunch with Rani. Which sentence is right?",
        te: "రాణి గారితో ఎక్కడ భోజనం చేశారో స్నేహితులకి చెప్తున్నారు. ఏ వాక్యం సరైనది?",
      },
      options: [
        "We had lunch at a new restaurant near the bank.",
        "We had lunch at new restaurant near the bank.",
        "We made lunch at a new restaurant near the bank.",
      ],
      answer: 0,
      why: {
        en: "One restaurant you haven't named needs a; and eating a meal is had, not made.",
        te: "పేరు చెప్పని ఒక restaurant కి ముందు a కావాలి; భోజనం చేయడం had, made కాదు.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      sentence: "By evening, I had made everything on my list.",
      wrongIndex: 4,
      fix: "By evening, I had done everything on my list.",
      why: {
        en: "Everything, anything and nothing go with do; Telugu చేయడం hides the difference.",
        te: "everything, anything, nothing కి do; తెలుగు 'చేయడం' వల్ల తేడా తెలీదు.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "preposition",
      situation: {
        en: "A friend calls on Saturday evening and asks what you did today. You went to the bank in the morning.",
        te: "శనివారం సాయంత్రం ఒక స్నేహితులు ఫోన్ చేసి ఈ రోజు ఏం చేశారని అడిగారు. మీరు పొద్దున బ్యాంక్‌కి వెళ్ళారు.",
      },
      expected: ["I did some banking this morning.", "I went to the bank and did some banking.", "This morning I did some banking."],
      options: ["I did some banking this morning.", "I made some banking this morning.", "I did some banking in this morning."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "he-she-s",
      situation: {
        en: "Your friend Rani always writes a list before she goes out. Tell another friend about her habit.",
        te: "మీ స్నేహితురాలు రాణి గారు బయటికి వెళ్ళే ముందు ఎప్పుడూ లిస్ట్ రాసుకుంటారు. ఆవిడ అలవాటు గురించి ఇంకో స్నేహితులకి చెప్పండి.",
      },
      expected: ["Rani always makes a list before she goes out.", "Rani makes a list before she goes out.", "Rani always makes a list first."],
      options: ["Rani always makes a list before she goes out.", "Rani always make a list before she goes out.", "Rani always does a list before she goes out."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "My busy Saturday", te: "నా బిజీ శనివారం" },
    scene: {
      en: "It's Sunday morning. Your friend Satish meets you at the milk booth.",
      te: "ఆదివారం పొద్దున. మీ స్నేహితుడు సతీష్ గారు పాల బూత్ దగ్గర కలిశారు.",
    },
    partner: { en: "Satish (your friend)", te: "సతీష్ (మీ స్నేహితుడు)" },
    voice: "b",
    skills: [
      { id: "day", label: { en: "Telling about your day", te: "మీ రోజు గురించి చెప్పడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Hello! I called you yesterday, but you didn't pick up.",
        te: "హలో! నిన్న ఫోన్ చేశాను, మీరు ఎత్తలేదు.",
        hint: { en: "Say sorry, and say you were busy all day.", te: "సారీ చెప్పి, రోజంతా బిజీగా ఉన్నారని చెప్పండి." },
        replies: [
          { say: "Sorry, Satish! I was busy all day yesterday.", good: true, skill: "polite" },
          { say: "Sorry, Satish! I was busy whole day yesterday.", good: false, skill: "day", fixIt: "article" },
        ],
      },
      {
        partner: "Oh! Were you running errands all day? What did you do?",
        te: "అవునా! రోజంతా బయటి పనుల మీద తిరిగారా? ఏం చేశారు?",
        hint: { en: "Start with the eye hospital and your check-up date.", te: "కంటి ఆసుపత్రి, మీ check-up తేదీతో మొదలుపెట్టండి." },
        replies: [
          { say: "First I made an appointment at the eye hospital.", good: true, skill: "day" },
          { say: "First I took an appointment at the eye hospital.", good: false, skill: "day", fixIt: "indian-english" },
        ],
      },
      {
        partner: "And then?",
        te: "తర్వాత?",
        hint: { en: "Say what you did next: the bank, and lunch with a friend.", te: "తర్వాత ఏం చేశారో చెప్పండి: బ్యాంక్, స్నేహితురాలితో భోజనం." },
        replies: [
          { say: "Then I did some banking and had lunch with Rani.", good: true, skill: "day" },
          {
            say: "Why do you want to know everything?",
            good: false,
            skill: "polite",
            react: { en: "Sorry! I was only asking.", te: "సారీ అండీ! ఊరికే అడిగాను, అంతే." },
          },
        ],
      },
      {
        partner: "What a day! I hope you got some rest in the evening.",
        te: "ఎంత బిజీ రోజు! సాయంత్రమైనా కొంచెం విశ్రాంతి దొరికిందనుకుంటా.",
        hint: { en: "Say you did, and that today you are relaxing.", te: "దొరికిందని చెప్పి, ఈ రోజు హాయిగా ఉన్నారని చెప్పండి." },
        replies: [
          { say: "Yes, I did. And today I'm taking it easy.", good: true, skill: "day" },
          { say: "Yes, I did. And today I'm taking rest.", good: false, skill: "day", fixIt: "indian-english" },
        ],
      },
    ],
  },
};
