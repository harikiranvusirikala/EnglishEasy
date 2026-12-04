import type { Lesson } from "../../types";

/** Week 82, Day 5 (CURRICULUM §6): telling a travel mishap in order with past simple, continuous and perfect — We were waiting on platform four when they announced a change. By the time we reached Warangal, the function had finished. */
export const day: Lesson = {
  id: "train-what-a-journey",
  kind: "lesson",
  title: { en: "What a Journey!", te: "అబ్బ, ఏం ప్రయాణం!" },
  subtitle: "was waiting, announced, had finished",
  summary: {
    en: "Learn to tell a travel mishap from start to end: We were waiting on platform four when they announced a change. By the time we reached Warangal, the function had finished.",
    te: "ప్రయాణంలో జరిగిన ఇబ్బందిని మొదటి నుంచి చివరి దాకా చెప్పడం నేర్చుకుందాం: We were waiting on platform four when they announced a change. By the time we reached Warangal, the function had finished.",
  },
  seo: {
    title: "Telling a Travel Story in English for Telugu Speakers",
    description:
      "Say We were waiting when they announced a change and By the time we reached, the function had finished. Lessons for Telugu speakers on travel stories.",
  },
  pattern: [
    { text: "We", role: "who" },
    { text: "were waiting", role: "action" },
    { text: "on platform four", role: "what" },
    { text: "when they announced a change.", role: "when" },
  ],
  core: [
    { en: "What a journey! I'm so tired.", te: "అబ్బ, ఏం ప్రయాణం! చాలా అలసిపోయాను.", extra: ["tiring"] },
    { en: "We were waiting on platform four when they announced a change.", te: "మేము నాలుగో ప్లాట్‌ఫాం మీద ఎదురుచూస్తుండగా, మార్పు ఉందని అనౌన్స్ చేశారు.", extra: ["was"] },
    { en: "By the time we reached Warangal, the function had finished.", te: "మేము వరంగల్ చేరేసరికి ఫంక్షన్ అయిపోయింది.", extra: ["has"] },
    { en: "The train was running two hours late.", te: "అప్పుడు రైలు రెండు గంటలు ఆలస్యంగా నడుస్తోంది.", extra: ["hour"] },
    { en: "At last, we reached Kurnool at midnight.", te: "చివరికి, అర్ధరాత్రి కర్నూలు చేరాం.", extra: ["to"] },
    { en: "Someone had taken our seats, so we stood for an hour.", te: "ఎవరో అప్పటికే మా సీట్లలో కూర్చున్నారు, అందుకే గంటసేపు నిలబడ్డాం.", extra: ["has"] },
    { en: "It was a small mishap, but we laugh about it now.", te: "అదొక చిన్న అనుకోని ఇబ్బంది, కానీ ఇప్పుడు తలుచుకుని నవ్వుకుంటాం.", extra: ["laughing"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Tell a friend or neighbour about one trip that went wrong, in three sentences: what was happening, what happened, and what had already happened.",
    te: "ఇబ్బంది పడిన ఒక ప్రయాణం గురించి స్నేహితులకో పక్కింటివారికో మూడు వాక్యాల్లో చెప్పండి: అప్పుడు ఏం జరుగుతోంది, ఏం జరిగింది, అప్పటికే ఏం అయిపోయింది.",
  },
  words: [
    { en: "what a journey", te: "అబ్బ, ఏం ప్రయాణం" },
    { en: "mishap", te: "అనుకోని ఇబ్బంది, చిన్న ప్రమాదం" },
    { en: "exhausted", te: "బాగా అలసిపోయి" },
    { en: "at last", te: "చివరికి, ఎట్టకేలకు" },
    { en: "never again", te: "ఇంకెప్పుడూ వద్దు" },
  ],
  grammar: ["past-perfect", "past-continuous", "past-simple"],
  topics: ["travel", "transport", "feelings"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Three pasts in one story", te: "ఒక కథలో మూడు రకాల past" },
      body: {
        en: "Were waiting sets the scene, announced is what happened next, and had finished was already over before that.",
        te: "were waiting అప్పుడు జరుగుతున్నది, announced తర్వాత జరిగింది, had finished అంతకంటే ముందే అయిపోయింది.",
      },
      bridge: {
        te: ["మేము", "నాలుగో ప్లాట్‌ఫాం మీద", "ఎదురుచూస్తుండగా", "మార్పు ఉందని అనౌన్స్ చేశారు"],
        en: [
          { text: "We", role: "who" },
          { text: "were waiting", role: "action" },
          { text: "on platform four", role: "what" },
          { text: "when they announced a change.", role: "when" },
        ],
      },
      examples: [
        { en: "We were waiting on platform four when they announced a change.", te: "మేము నాలుగో ప్లాట్‌ఫాం మీద ఎదురుచూస్తుండగా, మార్పు ఉందని అనౌన్స్ చేశారు." },
        { en: "By the time we reached Warangal, the function had finished.", te: "మేము వరంగల్ చేరేసరికి ఫంక్షన్ అయిపోయింది." },
        { en: "Someone had taken our seats, so we stood for an hour.", te: "ఎవరో అప్పటికే మా సీట్లలో కూర్చున్నారు, అందుకే గంటసేపు నిలబడ్డాం." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Which past?", te: "ఏ past వాడాలి?" },
      items: [
        {
          form: "was waiting, was running",
          useFor: { en: "The scene: what was going on at that time.", te: "ఆ సమయానికి జరుగుతూ ఉన్నది, కథ నేపథ్యం." },
          example: { en: "The train was running two hours late.", te: "అప్పుడు రైలు రెండు గంటలు ఆలస్యంగా నడుస్తోంది." },
        },
        {
          form: "announced, reached",
          useFor: { en: "The main events, one after another.", te: "కథలో ముఖ్యమైన పనులు, ఒకదాని తర్వాత ఒకటి." },
          example: { en: "At last, we reached Kurnool at midnight.", te: "చివరికి, అర్ధరాత్రి కర్నూలు చేరాం." },
        },
        {
          form: "had finished, had taken",
          useFor: { en: "Something already over before the main event.", te: "ముఖ్యమైన పని కంటే ముందే అయిపోయినది." },
          example: { en: "By the time we reached Warangal, the function had finished.", te: "మేము వరంగల్ చేరేసరికి ఫంక్షన్ అయిపోయింది." },
        },
        {
          form: "What a journey!",
          useFor: { en: "Start or end the story with how you felt.", te: "కథ మొదట్లో గానీ చివర్లో గానీ మీకు ఎలా అనిపించిందో చెప్పడానికి." },
          example: { en: "What a journey! I'm so tired.", te: "అబ్బ, ఏం ప్రయాణం! చాలా అలసిపోయాను." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      wrong: "What a journey! I'm so exhausting.",
      right: "What a journey! I'm so exhausted.",
      why: {
        en: "Exhausted is how you feel; exhausting is the journey that made you feel it.",
        te: "exhausted అంటే మీకు అలసటగా ఉంది; exhausting అంటే మిమ్మల్ని అలసిపోయేలా చేసిన ప్రయాణం.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      wrong: "We waited on platform four when they announced a change.",
      right: "We were waiting on platform four when they announced a change.",
      why: {
        en: "The waiting was going on when the news came, so use were waiting for it.",
        te: "అనౌన్స్ చేసినప్పుడు ఎదురుచూపు ఇంకా జరుగుతూనే ఉంది, అందుకే were waiting.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "Someone sat in your seats before you got on the train. Tell your friend.",
        te: "మీరు రైలు ఎక్కకముందే ఎవరో మీ సీట్లలో కూర్చున్నారు. స్నేహితులకి చెప్పండి.",
      },
      options: [
        "When we got on, someone had taken our seats.",
        "When we got on, someone has taken our seats.",
        "When we got on, someone was take our seats.",
      ],
      answer: 0,
      why: {
        en: "Taking the seats came first, before we got on, so use had taken.",
        te: "మేము ఎక్కకముందే సీట్లు ఆక్రమించారు, అందుకే had taken.",
      },
    },
    {
      id: "p2",
      type: "passage",
      kind: "letter",
      heading: "A letter from Padma",
      lines: [
        "Dear Rani,",
        "Our trip to Warangal for Geetha's wedding was quite an adventure.",
        "We were waiting at Vijayawada station when they announced a delay of three hours.",
        "By the time the train came, we had eaten all our snacks!",
        "Someone had taken our seats, but the TTE helped us.",
        "We reached Warangal at eleven at night.",
        "By then, the wedding dinner had finished, but Geetha's mother had kept food for us.",
        "It was a long day, but we laughed a lot.",
        "Next time, I will take the early morning train!",
        "With love, Padma",
      ],
      questions: [
        {
          prompt: { en: "Why did Padma reach Warangal so late?", te: "పద్మ గారు వరంగల్‌కి అంత ఆలస్యంగా ఎందుకు చేరారు?" },
          options: ["The train came three hours late.", "She missed her train.", "She took the wrong train."],
          answer: 0,
          why: {
            en: "The third line says they announced a long delay while she was waiting.",
            te: "మూడో లైన్ ప్రకారం ఆవిడ ఎదురుచూస్తుండగా పెద్ద delay అని అనౌన్స్ చేశారు.",
          },
        },
        {
          prompt: { en: "What had happened to the wedding dinner when they arrived?", te: "వాళ్ళు చేరేసరికి పెళ్ళి భోజనాలు ఏమయ్యాయి?" },
          options: ["It had finished.", "It had not started.", "It was still going on."],
          answer: 0,
          why: {
            en: "The seventh line uses had finished, so the meal was over before they came.",
            te: "ఏడో లైన్‌లో had finished ఉంది; వాళ్ళు రాకముందే భోజనాలు అయిపోయాయి.",
          },
        },
        {
          prompt: { en: "Who had kept food for them?", te: "వాళ్ళ కోసం భోజనం ఎవరు ఉంచారు?" },
          options: ["Geetha's mother", "The TTE", "Rani"],
          answer: 0,
          why: {
            en: "The same line says the bride's mother saved some food for the late guests.",
            te: "అదే లైన్ ప్రకారం పెళ్ళికూతురి అమ్మగారు ఆలస్యంగా వచ్చినవాళ్ళ కోసం భోజనం ఉంచారు.",
          },
        },
      ],
    },
    {
      id: "p3",
      type: "fillBlank",
      sentence: "We ___ waiting on platform four when they announced a change.",
      te: "మేము నాలుగో ప్లాట్‌ఫాం మీద ఎదురుచూస్తుండగా, మార్పు ఉందని అనౌన్స్ చేశారు.",
      options: ["were", "was", "had"],
      answer: 0,
      why: {
        en: "We takes were, and were with waiting shows what was going on when the news came.",
        te: "we తో were వస్తుంది; were + waiting అంటే వార్త వచ్చినప్పుడు జరుగుతూ ఉన్న పని.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "he-she-s",
      sentence: "My friend Prasad travel to Kurnool every month by train.",
      wrongIndex: 3,
      fix: "My friend Prasad travels to Kurnool every month by train.",
      why: {
        en: "One person, like he, takes s on the verb, and every month shows a habit.",
        te: "ఒక్కరైతే (he లాగా) verb కి s; every month అంటే అలవాటు.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "article",
      situation: {
        en: "Your train was late. When you got to Warangal, the function was already over. Tell a friend.",
        te: "మీ రైలు ఆలస్యమైంది. మీరు వరంగల్ చేరేసరికి ఫంక్షన్ అయిపోయింది. స్నేహితులకి చెప్పండి.",
      },
      expected: [
        "By the time we reached Warangal, the function had finished.",
        "When we reached Warangal, the function had already finished.",
        "The function had finished by the time we got there.",
      ],
      options: [
        "By the time we reached Warangal, the function had finished.",
        "By the time we reached Warangal, function had finished.",
        "By the time we reached to Warangal, the function had finished.",
      ],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "negative-answer",
      situation: {
        en: "Your friend asks: You didn't enjoy the journey, did you? You didn't enjoy it at all.",
        te: "స్నేహితులు You didn't enjoy the journey, did you? అని అడిగారు. మీకు అస్సలు నచ్చలేదు.",
      },
      expected: ["No, I didn't. What a journey!", "No, I didn't.", "No, not at all. Never again!"],
      options: ["No, I didn't. What a journey!", "Yes, I didn't. What a journey!", "No, I didn't enjoyed. What a journey!"],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "The long way to Kurnool", te: "కర్నూలుకి పెద్ద ప్రయాణం" },
    scene: {
      en: "You are back from a long, hard trip to Kurnool. Your friend Prasad drops by to see you.",
      te: "కర్నూలుకి కష్టమైన పెద్ద ప్రయాణం చేసి తిరిగి వచ్చారు. మీ స్నేహితుడు ప్రసాద్ గారు మిమ్మల్ని చూడటానికి వచ్చారు.",
    },
    partner: { en: "Prasad (a friend)", te: "ప్రసాద్ (స్నేహితుడు)" },
    voice: "b",
    skills: [
      { id: "story", label: { en: "Telling a travel story", te: "ప్రయాణం కథ చెప్పడం" } },
      { id: "polite", label: { en: "Talking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Welcome back! How was your trip to Kurnool?",
        te: "తిరిగి వచ్చేశారా! కర్నూలు ప్రయాణం ఎలా జరిగింది?",
        hint: { en: "Say how hard the journey was, and that you are very tired.", te: "ప్రయాణం ఎంత కష్టంగా జరిగిందో చెప్పి, బాగా అలసిపోయారని చెప్పండి." },
        replies: [
          { say: "What a journey! I'm exhausted.", good: true, skill: "story" },
          { say: "What a journey! I very tired.", good: false, skill: "story", fixIt: "be" },
        ],
      },
      {
        partner: "Oh no! What happened?",
        te: "అయ్యో! ఏమైంది?",
        hint: { en: "Say you were waiting at the station when they announced a delay.", te: "మీరు స్టేషన్‌లో ఎదురుచూస్తుండగా delay అని అనౌన్స్ చేశారని చెప్పండి." },
        replies: [
          { say: "We were waiting at Guntur station when they announced a two-hour delay.", good: true, skill: "story" },
          { say: "We waiting at Guntur station when they announced a two-hour delay.", good: false, skill: "story" },
        ],
      },
      {
        partner: "Two hours! Did you at least get a seat?",
        te: "రెండు గంటలా! కనీసం సీటు అయినా దొరికిందా?",
        hint: { en: "Say no: other people were already in your seats, so you stood.", te: "లేదు అని చెప్పండి: అప్పటికే మీ సీట్లలో వేరేవాళ్ళు ఉన్నారు, అందుకే నిలబడ్డారు." },
        replies: [
          { say: "No. Someone had taken our seats, so we stood for an hour.", good: true, skill: "story" },
          {
            say: "Who cares about seats? Stop asking silly questions.",
            good: false,
            skill: "polite",
            react: { en: "Sorry! I was only worried about you.", te: "సారీ అండీ! మీ గురించి కంగారు పడ్డాను, అంతే." },
          },
        ],
      },
      {
        partner: "That's terrible. So when did you reach Kurnool?",
        te: "అయ్యో, చాలా కష్టం. మరి కర్నూలు ఎప్పుడు చేరారు?",
        hint: { en: "Say you finally got there at midnight, and that you won't travel like that again.", te: "చివరికి అర్ధరాత్రి చేరారని చెప్పి, ఇంకెప్పుడూ అలా ప్రయాణం చేయనని చెప్పండి." },
        replies: [
          { say: "At last, we reached at midnight. Never again!", good: true, skill: "story" },
          { say: "At last, we reached to Kurnool at midnight. Never again!", good: false, skill: "story", fixIt: "preposition" },
        ],
      },
      {
        partner: "Next time, take the morning bus. Come, have some tea!",
        te: "ఈసారి పొద్దుటి బస్సులో వెళ్ళండి. రండి, కొంచెం టీ తాగండి!",
        hint: { en: "Thank him, and accept the tea happily.", te: "ఆయనకి థ్యాంక్స్ చెప్పి, సంతోషంగా టీ తీసుకోండి." },
        replies: [
          { say: "Thank you, Prasad. I really need a cup of tea!", good: true, skill: "polite" },
          { say: "Thank you, Prasad. I really need cup of tea!", good: false, skill: "polite", fixIt: "article" },
        ],
      },
    ],
  },
};
