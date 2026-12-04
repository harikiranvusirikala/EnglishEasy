import type { Lesson } from "../../types";

/** Week 110, Day 5 (CURRICULUM §6): longer hopes and blessings for young people and friends — I hope the young people in our town find good jobs close to home. May you live long and stay healthy. */
export const day: Lesson = {
  id: "hope-wish-hopes-for-others",
  kind: "lesson",
  title: { en: "May You Do Well", te: "బాగుండాలని ఆశీస్సులు" },
  subtitle: "May you … · I hope you …",
  summary: {
    en: "Learn to bless young people and friends: May you live long and stay healthy. I hope the young people in our town find good jobs close to home.",
    te: "యువతనీ, స్నేహితులనీ ఆశీర్వదించడం నేర్చుకుందాం: May you live long and stay healthy. I hope the young people in our town find good jobs close to home.",
  },
  seo: {
    title: "Blessings With May You in English for Telugu Speakers",
    description:
      "Say May you live long and stay healthy, and I hope you do well in your studies. Simple lessons for Telugu speakers on blessings.",
  },
  pattern: [
    { text: "May", role: "action" },
    { text: "you", role: "who" },
    { text: "live long", role: "action" },
    { text: "and stay healthy", role: "what" },
  ],
  core: [
    { en: "May you live long and stay healthy.", te: "మీరు నిండు నూరేళ్ళు ఆరోగ్యంగా ఉండాలి.", extra: ["lives"] },
    { en: "I hope you do well in your studies.", te: "మీరు చదువులో బాగా రాణించాలని కోరుకుంటున్నాను.", extra: ["does"] },
    { en: "May all your dreams come true.", te: "మీ కలలన్నీ నిజం కావాలి.", extra: ["dream"] },
    { en: "I hope the young people in our town find good jobs close to home.", te: "మన ఊరి యువతకి ఇంటికి దగ్గర్లోనే మంచి ఉద్యోగాలు దొరకాలని ఆశిస్తున్నాను.", extra: ["peoples"] },
    { en: "Thank you for all your help at the library.", te: "లైబ్రరీలో మీరు చేసిన సాయానికి థాంక్స్.", extra: ["helps"] },
    { en: "We will miss you, but we hope you visit often.", te: "మీరు మాకు గుర్తొస్తారు, కానీ మీరు ఎక్కువగా వచ్చి కలవాలని కోరుకుంటున్నాం.", extra: ["visits"] },
    { en: "May you always be as kind as you are today.", te: "మీరు ఎప్పుడూ ఇప్పటిలాగే మంచి మనసుతో ఉండాలి.", extra: ["is"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Think of a young person you know, a neighbour or a shop helper. Say one blessing for them aloud: May you …",
    te: "మీకు తెలిసిన ఒక యువకుడినో యువతినో గుర్తు చేసుకోండి: పొరుగువారు, షాప్‌లో పనిచేసేవారు. వాళ్ళ కోసం ఒక ఆశీర్వాదం గట్టిగా చెప్పండి: May you …",
  },
  words: [
    { en: "may you", te: "మీకు … కలగాలి (ఆశీర్వాదం)" },
    { en: "do well", te: "బాగా రాణించడం" },
    { en: "live long", te: "నిండు నూరేళ్ళు బతకడం" },
    { en: "farewell", te: "వీడ్కోలు" },
    { en: "close to home", te: "ఇంటికి దగ్గర్లో" },
  ],
  grammar: ["wish-hope-regret", "might-may", "plurals-countable"],
  topics: ["people", "feelings", "neighbours"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Blessings with May", te: "May తో ఆశీర్వాదం" },
      body: {
        en: "Elders bless with May you + a plain verb, with no s and no past: May you live long. I hope you … is warm and less formal.",
        te: "పెద్దవాళ్ళు May you + verb తో దీవిస్తారు; verb కి s గానీ past గానీ రాదు: May you live long. I hope you … కొంచెం మామూలుగా, ఆప్యాయంగా ఉంటుంది.",
      },
      bridge: {
        te: ["మీరు", "నిండు నూరేళ్ళు", "ఆరోగ్యంగా", "ఉండాలి"],
        en: [
          { text: "May", role: "action" },
          { text: "you", role: "who" },
          { text: "live long", role: "action" },
          { text: "and stay healthy", role: "what" },
        ],
      },
      examples: [
        { en: "May you live long and stay healthy.", te: "మీరు నిండు నూరేళ్ళు ఆరోగ్యంగా ఉండాలి." },
        { en: "We will miss you, but we hope you visit often.", te: "మీరు మాకు గుర్తొస్తారు, కానీ మీరు ఎక్కువగా వచ్చి కలవాలని కోరుకుంటున్నాం." },
        { en: "May you always be as kind as you are today.", te: "మీరు ఎప్పుడూ ఇప్పటిలాగే మంచి మనసుతో ఉండాలి." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "May you or I hope you?", te: "May you ఆ, I hope you ఆ?" },
      items: [
        {
          form: "May you + verb",
          useFor: { en: "A blessing from an elder, at a farewell or a birthday.", te: "పెద్దవాళ్ళ ఆశీర్వాదం; వీడ్కోలు, పుట్టినరోజు లాంటప్పుడు." },
          example: { en: "May all your dreams come true.", te: "మీ కలలన్నీ నిజం కావాలి." },
        },
        {
          form: "I hope you + verb",
          useFor: { en: "A warm hope for a friend or a young person.", te: "స్నేహితులకీ, యువతకీ ఆప్యాయంగా చెప్పే మాట." },
          example: { en: "I hope you do well in your studies.", te: "మీరు చదువులో బాగా రాణించాలని కోరుకుంటున్నాను." },
        },
        {
          form: "I hope + they, people",
          useFor: { en: "A hope for others, not only the person in front of you.", te: "ఎదురుగా ఉన్నవాళ్ళకే కాదు, ఇతరుల గురించి కూడా." },
          example: {
            en: "I hope the young people in our town find good jobs close to home.",
            te: "మన ఊరి యువతకి ఇంటికి దగ్గర్లోనే మంచి ఉద్యోగాలు దొరకాలని ఆశిస్తున్నాను.",
          },
        },
        {
          form: "Thank you for …, then the blessing",
          useFor: { en: "At a farewell, thank the person first.", te: "వీడ్కోలులో ముందు థాంక్స్ చెప్పండి, తర్వాత ఆశీర్వాదం." },
          example: { en: "Thank you for all your help at the library.", te: "లైబ్రరీలో మీరు చేసిన సాయానికి థాంక్స్." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "article",
      wrong: "Wish you long and happy life.",
      right: "I wish you a long and happy life.",
      why: {
        en: "Say I first, and put a before long and happy life; Telugu needs neither word.",
        te: "ముందు I చెప్పాలి, long and happy life ముందు a కావాలి; తెలుగులో ఈ రెండూ అక్కర్లేదు.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "plural",
      wrong: "I hope the young peoples find good jobs.",
      right: "I hope the young people find good jobs.",
      why: {
        en: "People already means more than one person, so it never takes s.",
        te: "people అంటేనే చాలామంది, అందుకే దానికి s రాదు.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "An elder blesses a young man at his farewell. What does she say?",
        te: "వీడ్కోలు సభలో ఒక పెద్దావిడ ఒక యువకుడిని ఆశీర్వదిస్తున్నారు. ఆవిడ ఏమంటారు?",
      },
      options: ["May you do well wherever you go.", "May you does well wherever you go.", "May you will do well wherever you go."],
      answer: 0,
      why: {
        en: "After May, use the plain verb, with no s and no will.",
        te: "May తర్వాత verb మామూలు రూపంలో; s గానీ will గానీ రావు.",
      },
    },
    {
      id: "p2",
      type: "passage",
      kind: "notice",
      heading: "Saraswathi Public Library, Kurnool",
      lines: [
        "Dear members,",
        "Our volunteer Grace is leaving us at the end of this month.",
        "For three years, she read stories to children every Sunday.",
        "She also helped many senior citizens to use the computer.",
        "Now she is going to Visakhapatnam for higher studies.",
        "We will have a small farewell for her on Saturday at 5 pm.",
        "Please come and share a few kind words.",
        "We wish her success and a bright future.",
        "Tea and snacks will be served.",
        "Librarian, Saraswathi Public Library",
      ],
      questions: [
        {
          prompt: { en: "Why is Grace leaving?", te: "గ్రేస్ గారు ఎందుకు వెళ్ళిపోతున్నారు?" },
          options: ["She is going for higher studies.", "She got a job in Kurnool.", "She is moving to Hyderabad."],
          answer: 0,
          why: {
            en: "The fifth line says she is going to Visakhapatnam to study further.",
            te: "ఐదో లైన్ ప్రకారం ఆవిడ పై చదువుల కోసం విశాఖపట్నం వెళ్తున్నారు.",
          },
        },
        {
          prompt: { en: "When is the farewell?", te: "వీడ్కోలు ఎప్పుడు?" },
          options: ["Saturday at 5 pm", "Sunday at 5 pm", "At the end of the month"],
          answer: 0,
          why: {
            en: "The sixth line gives the day and the time of the small function.",
            te: "ఆరో లైన్‌లో చిన్న ఫంక్షన్ రోజు, టైమ్ ఉన్నాయి.",
          },
        },
        {
          prompt: { en: "What did Grace do every Sunday?", te: "గ్రేస్ గారు ప్రతి ఆదివారం ఏం చేశారు?" },
          options: ["She read stories to children.", "She served tea and snacks.", "She taught computers to children."],
          answer: 0,
          why: {
            en: "The third line tells us about her Sunday work for three years.",
            te: "మూడో లైన్‌లో మూడేళ్ళుగా ఆదివారాలు ఆవిడ చేసిన పని ఉంది.",
          },
        },
      ],
    },
    {
      id: "p3",
      type: "choose",
      prompt: {
        en: "Rani, a young woman from your street, is leaving for college in Warangal. Say a hope for her.",
        te: "మీ వీధిలో ఉండే రాణి గారు చదువు కోసం వరంగల్ వెళ్తున్నారు. ఆవిడ కోసం ఒక మంచి మాట చెప్పండి.",
      },
      options: ["I hope you make good friends there.", "I wish you make good friends there.", "I hope you made good friends there."],
      answer: 0,
      why: {
        en: "Making friends can really happen, so use hope with the present.",
        te: "స్నేహితులు దొరికే అవకాశం నిజంగా ఉంది, అందుకే hope + present.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "he-she-s",
      sentence: "I hope your brother find a good job soon.",
      wrongIndex: 4,
      fix: "I hope your brother finds a good job soon.",
      why: {
        en: "Your brother is one person, he, so the verb after hope takes s.",
        te: "your brother ఒక్కరు (he), అందుకే hope తర్వాత verb కి s.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "indian-english",
      situation: {
        en: "Your old friend Satish turns seventy today. Bless him.",
        te: "ఈ రోజు మీ పాత స్నేహితుడు సతీష్ గారికి డెబ్బై ఏళ్ళు నిండాయి. ఆయన్ని ఆశీర్వదించండి.",
      },
      expected: ["Happy birthday! May you live long.", "May you live long and stay healthy.", "Many happy returns! I wish you good health."],
      options: ["Happy birthday! May you live long.", "Happy birthday! Wish you long life.", "Advance happy birthday! May you live long."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      situation: {
        en: "A young man in your street got into a college in Hyderabad. Say a warm hope for him.",
        te: "మీ వీధిలో ఒక కుర్రాడికి హైదరాబాద్‌లో కాలేజీ సీటు వచ్చింది. ఆయనకి ఆప్యాయంగా ఒక మంచి మాట చెప్పండి.",
      },
      expected: ["I hope you do well in your studies.", "Congratulations! I hope you do well.", "All the best! I hope you do well in college."],
      options: ["I hope you do well in your studies.", "I hope you do good in your studies.", "I wish you do well in your studies."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Goodbye to a volunteer", te: "వాలంటీర్‌కి వీడ్కోలు" },
    scene: {
      en: "Grace, a young volunteer at your library, is leaving today. You meet her at the counter.",
      te: "మీ లైబ్రరీలో యువ వాలంటీర్ గ్రేస్ గారు ఈ రోజు వెళ్ళిపోతున్నారు. కౌంటర్ దగ్గర ఆవిడని కలిశారు.",
    },
    partner: { en: "Grace (a library volunteer)", te: "గ్రేస్ (లైబ్రరీ వాలంటీర్)" },
    skills: [
      { id: "bless", label: { en: "Blessings and hopes", te: "ఆశీర్వాదాలు, మంచి మాటలు" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Hello! Today is my last day at the library.",
        te: "హలో! ఈ రోజు లైబ్రరీలో నా చివరి రోజు.",
        hint: { en: "Say you heard, and thank her for her help.", te: "విన్నానని చెప్పి, ఆవిడ సాయానికి థాంక్స్ చెప్పండి." },
        replies: [
          { say: "Yes, I heard. Thank you for all your help here.", good: true, skill: "polite" },
          { say: "Yes, I heard. Thank you for all your helps here.", good: false, skill: "polite", fixIt: "plural" },
        ],
      },
      {
        partner: "It was my pleasure. You helped me too, with the old Telugu books.",
        te: "అది నా సంతోషం. పాత తెలుగు పుస్తకాల విషయంలో మీరు కూడా నాకు సాయం చేశారు.",
        hint: { en: "Ask her politely where she is going next.", te: "తర్వాత ఎక్కడికి వెళ్తున్నారో మర్యాదగా అడగండి." },
        replies: [
          { say: "Where are you going next, if I may ask?", good: true, skill: "polite" },
          { say: "Where you are going next, if I may ask?", good: false, skill: "polite", fixIt: "question" },
        ],
      },
      {
        partner: "To Visakhapatnam, for my master's degree.",
        te: "విశాఖపట్నం, master's degree కోసం.",
        hint: { en: "Bless her for her studies, the way an elder does.", te: "పెద్దవాళ్ళలాగా ఆవిడ చదువుకి ఆశీర్వదించండి." },
        replies: [
          { say: "That's wonderful. May you do well and make us proud.", good: true, skill: "bless" },
          {
            say: "Why study more? You should get married first.",
            good: false,
            skill: "polite",
            react: { en: "Well, my studies matter a lot to me.", te: "నాకు నా చదువు చాలా ముఖ్యం అండీ." },
          },
          { say: "That's wonderful. May you does well and make us proud.", good: false, skill: "bless" },
        ],
      },
      {
        partner: "Thank you so much. I'll miss everyone here.",
        te: "చాలా థాంక్స్ అండీ. ఇక్కడ అందరూ గుర్తొస్తారు.",
        hint: { en: "Say you will all miss her too, and hope she comes back to see you.", te: "మీరంతా కూడా ఆవిడని మిస్ అవుతారని చెప్పి, మళ్ళీ వచ్చి కలవాలని అనండి." },
        replies: [
          { say: "We'll miss you too. I hope you visit us often.", good: true, skill: "bless" },
          { say: "We'll miss you too. I wish you visit us often.", good: false, skill: "bless" },
        ],
      },
    ],
  },
};
