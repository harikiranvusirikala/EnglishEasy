import type { Lesson } from "../../types";

/** Week 109, Day 5 (CURRICULUM §6): all the future forms in planning a day of travel with times — We'll be leaving at five, so we'll have breakfast on the way. */
export const day: Lesson = {
  id: "ill-be-waiting-travel-day-plan",
  kind: "lesson",
  title: { en: "A Travel Day Plan", te: "ప్రయాణ రోజు ప్లాన్" },
  subtitle: "the future forms together, hour by hour",
  summary: {
    en: "Plan a day of travel with times: We'll be leaving at five, so we'll have breakfast on the way.",
    te: "టైమ్‌లతో ఒక ప్రయాణ రోజుని ప్లాన్ చేయడం నేర్చుకుందాం: We'll be leaving at five, so we'll have breakfast on the way.",
  },
  seo: {
    title: "Planning a Travel Day in English for Telugu Speakers",
    description:
      "Plan a day trip hour by hour: We'll be leaving at five, and by noon we'll probably be driving through the forest. Simple lessons for Telugu speakers.",
  },
  pattern: [
    { text: "By noon,", role: "when" },
    { text: "we", role: "who" },
    { text: "will probably be driving", role: "action" },
    { text: "through the forest", role: "what" },
  ],
  core: [
    { en: "We'll be leaving at five, so we'll have breakfast on the way.", te: "మనం ఐదింటికి బయలుదేరుతాం, అందుకే దారిలో బ్రేక్‌ఫాస్ట్ చేస్తాం.", extra: ["in"] },
    { en: "By noon, we'll probably be driving through the forest.", te: "మధ్యాహ్నానికల్లా బహుశా అడవిలో నుంచి వెళ్తూ ఉంటాం.", extra: ["drive"] },
    { en: "We'll stop at the viewpoint for photos.", te: "ఫోటోల కోసం viewpoint దగ్గర ఆగుతాం.", extra: ["stopping"] },
    { en: "Let's carry a packed lunch and some water.", te: "packed lunch, కొన్ని నీళ్ళు తీసుకెళ్దాం.", extra: ["carrying"] },
    { en: "The road has many hairpin bends, so we'll go slowly.", te: "రోడ్డు మీద చాలా hairpin bends ఉన్నాయి, అందుకే నెమ్మదిగా వెళ్తాం.", extra: ["have"] },
    { en: "At four, we'll be driving back, so we'll reach home by nine.", te: "నాలుగింటికి తిరిగి వస్తూ ఉంటాం, అందుకే తొమ్మిదికల్లా ఇంటికి చేరుకుంటాం.", extra: ["to"] },
    { en: "The road goes through a tiger reserve, so we must drive carefully.", te: "ఆ రోడ్డు tiger reserve గుండా వెళ్తుంది, అందుకే జాగ్రత్తగా నడపాలి.", extra: ["go"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Plan tomorrow in three lines: At seven, I'll be walking. At ten, I'll be shopping. By six, I'll be home.",
    te: "రేపటి ప్లాన్ మూడు లైన్లలో చెప్పండి: At seven, I'll be walking. At ten, I'll be shopping. By six, I'll be home.",
  },
  words: [
    { en: "day trip", te: "ఒక్క రోజు ట్రిప్" },
    { en: "viewpoint", te: "దూరం వరకు అందంగా కనిపించే చోటు, viewpoint" },
    { en: "hairpin bend", te: "కొండ దారిలో గట్టి మలుపు" },
    { en: "sunrise", te: "పొద్దు పొడవడం, సూర్యోదయం" },
    { en: "tiger reserve", te: "పులుల అభయారణ్యం" },
  ],
  grammar: ["future-continuous-perfect", "will", "going-to"],
  topics: ["travel", "transport", "time"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Planning a day, hour by hour", te: "ఒక రోజు ప్లాన్, గంట గంటకి" },
      body: {
        en: "Use will be + -ing for where you'll be at each time, and will for what you decide. Probably goes after will.",
        te: "ఒక్కో టైమ్‌కి ఎక్కడ ఉంటామో చెప్పడానికి will be + -ing, నిర్ణయాలకి will. probably ని will తర్వాత పెట్టండి.",
      },
      bridge: {
        te: ["మధ్యాహ్నానికల్లా", "మనం", "బహుశా అడవిలో నుంచి", "వెళ్తూ ఉంటాం"],
        en: [
          { text: "By noon,", role: "when" },
          { text: "we", role: "who" },
          { text: "will probably be driving", role: "action" },
          { text: "through the forest", role: "what" },
        ],
      },
      examples: [
        { en: "By noon, we'll probably be driving through the forest.", te: "మధ్యాహ్నానికల్లా బహుశా అడవిలో నుంచి వెళ్తూ ఉంటాం." },
        { en: "At four, we'll be driving back, so we'll reach home by nine.", te: "నాలుగింటికి తిరిగి వస్తూ ఉంటాం, అందుకే తొమ్మిదికల్లా ఇంటికి చేరుకుంటాం." },
        { en: "The road goes through a tiger reserve, so we must drive carefully.", te: "ఆ రోడ్డు tiger reserve గుండా వెళ్తుంది, అందుకే జాగ్రత్తగా నడపాలి." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "All the future forms together", te: "భవిష్యత్తు రూపాలు అన్నీ కలిపి" },
      items: [
        {
          form: "will be + -ing",
          useFor: { en: "Where you will be at a time in the plan.", te: "ప్లాన్‌లో ఒక టైమ్‌కి ఎక్కడ ఉంటారో." },
          example: { en: "By noon, we'll probably be driving through the forest.", te: "మధ్యాహ్నానికల్లా బహుశా అడవిలో నుంచి వెళ్తూ ఉంటాం." },
        },
        {
          form: "will + verb",
          useFor: { en: "A decision about the plan.", te: "ప్లాన్ గురించి ఒక నిర్ణయం." },
          example: { en: "We'll stop at the viewpoint for photos.", te: "ఫోటోల కోసం viewpoint దగ్గర ఆగుతాం." },
        },
        {
          form: "going to",
          useFor: { en: "A plan you made before, as in Week 72.", te: "ముందే అనుకున్న ప్లాన్, 72వ వారంలో లాగా." },
          example: { en: "We're going to visit the temple first.", te: "ముందు గుడికి వెళ్ళబోతున్నాం." },
        },
        {
          form: "will have + seen (just understand it)",
          useFor: { en: "Finished before a time. Only recognise this one.", te: "ఒక టైమ్ కంటే ముందే అయిపోయే పని. ఇది గుర్తుపడితే చాలు." },
          example: { en: "By evening, we'll have seen the dam and the temple.", te: "సాయంత్రానికల్లా డ్యామ్, గుడి చూసేసి ఉంటాం." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "indian-english",
      wrong: "We'll be back by nine today night.",
      right: "We'll be back by nine tonight.",
      why: {
        en: "Say tonight, like this morning and this evening; today night is an Indian habit that others find odd.",
        te: "today night కాదు, tonight అనాలి; this morning, this evening లాగా. today night మన అలవాటు మాత్రమే.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "he-she-s",
      wrong: "Kumar drive very carefully on the ghat road.",
      right: "Kumar drives very carefully on the ghat road.",
      why: {
        en: "Kumar is one person, so the verb for his habit takes s.",
        te: "కుమార్ గారు ఒక్కరు, ఆయన అలవాటు చెప్పేటప్పుడు verb కి s వస్తుంది.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "The plan says: 8 am, breakfast at a hotel on the way. A friend asks: What will we be doing at eight?",
        te: "ప్లాన్‌లో 'పొద్దున 8, దారిలో హోటల్‌లో బ్రేక్‌ఫాస్ట్' అని ఉంది. 'ఎనిమిదింటికి మనం ఏం చేస్తూ ఉంటాం?' అని ఒక స్నేహితులు అడిగారు.",
      },
      options: ["At eight, we'll be having breakfast on the way.", "At eight, we'll be have breakfast on the way.", "At eight, we having breakfast on the way."],
      answer: 0,
      why: {
        en: "Have meaning eat is an action, so having breakfast is right after will be.",
        te: "ఇక్కడ have అంటే తినడం, అది జరిగే పని; అందుకే will be తర్వాత having breakfast సరైనది.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      fixIt: "preposition",
      sentence: "We'll have breakfast ___ the way.",
      te: "దారిలో బ్రేక్‌ఫాస్ట్ చేస్తాం.",
      options: ["on", "in", "by"],
      answer: 0,
      why: {
        en: "On the way means during the journey; in the way means blocking someone's path.",
        te: "on the way అంటే ప్రయాణం మధ్యలో, దారిలో; in the way అంటే ఎవరికైనా అడ్డంగా ఉండటం.",
      },
    },
    {
      id: "p3",
      type: "choose",
      prompt: {
        en: "Srinivas says: By six, we'll have reached Srisailam. What does he mean?",
        te: "శ్రీనివాస్ గారు 'By six, we'll have reached Srisailam' అన్నారు. ఆయన ఉద్దేశం ఏంటి?",
      },
      options: ["They will arrive some time before six.", "They will leave Srisailam at six.", "They will start the trip at six."],
      answer: 0,
      why: {
        en: "Will have reached means the arriving is finished before that time, so at six they are there.",
        te: "will have reached అంటే ఆ టైమ్ కంటే ముందే చేరడం అయిపోతుంది; ఆరింటికి వాళ్ళు అక్కడే ఉంటారు.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "be",
      sentence: "The forest road very narrow, so we'll go slowly.",
      wrongIndex: 3,
      fix: "The forest road is very narrow, so we'll go slowly.",
      why: {
        en: "English needs is between road and narrow; Telugu ఇరుకు needs no such word.",
        te: "road కి narrow కి మధ్య is తప్పకుండా ఉండాలి; తెలుగులో 'ఇరుకు' అంటే చాలు.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      situation: {
        en: "Your friends ask where you'll all be at noon on the trip. Say you'll probably be driving through the forest.",
        te: "ట్రిప్‌లో మధ్యాహ్నానికి ఎక్కడ ఉంటామని మీ స్నేహితులు అడిగారు. బహుశా అడవిలో నుంచి వెళ్తూ ఉంటామని చెప్పండి.",
      },
      expected: [
        "We'll probably be driving through the forest.",
        "By noon, we'll probably be driving through the forest.",
        "We'll be driving through the forest.",
      ],
      options: [
        "We'll probably be driving through the forest.",
        "We'll be probably drive through the forest.",
        "We probably driving through the forest.",
      ],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "article",
      situation: {
        en: "Suggest to your friends that you all carry a packed lunch and some water.",
        te: "అందరం packed lunch, కొన్ని నీళ్ళు తీసుకెళ్దామని మీ స్నేహితులకి సలహా ఇవ్వండి.",
      },
      expected: ["Let's carry a packed lunch and some water.", "Let's take a packed lunch and some water.", "Shall we carry a packed lunch and water?"],
      options: ["Let's carry a packed lunch and some water.", "Let's carry packed lunch and some water.", "Let us to carry a packed lunch and some water."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "A day trip to Srisailam", te: "శ్రీశైలానికి ఒక్క రోజు ట్రిప్" },
    scene: {
      en: "You and your friends are going to Srisailam on Sunday. Your friend Imran calls to go over the plan.",
      te: "మీరు, మీ స్నేహితులు ఆదివారం శ్రీశైలం వెళ్తున్నారు. ప్లాన్ మాట్లాడుకోవడానికి మీ స్నేహితుడు ఇమ్రాన్ గారు ఫోన్ చేశారు.",
    },
    partner: { en: "Imran (a friend)", te: "ఇమ్రాన్ (స్నేహితుడు)" },
    voice: "b",
    skills: [
      { id: "plan", label: { en: "Planning with times", te: "టైమ్‌లతో ప్లాన్ చెప్పడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Hello! So, are we all set for Sunday's trip to Srisailam?",
        te: "హలో! ఆదివారం శ్రీశైలం ట్రిప్‌కి అంతా సిద్ధమేనా?",
        hint: { en: "Say yes, and say what time you'll be leaving.", te: "అవును అని చెప్పి, ఎన్నింటికి బయలుదేరుతున్నారో చెప్పండి." },
        replies: [
          { say: "Yes! We'll be leaving at five, before sunrise.", good: true, skill: "plan" },
          { say: "Yes! We leaving at five, before sunrise.", good: false, skill: "plan", fixIt: "be" },
        ],
      },
      {
        partner: "Five? That's early! What about breakfast?",
        te: "ఐదింటికా? చాలా పొద్దున్నే! మరి బ్రేక్‌ఫాస్ట్?",
        hint: { en: "Say you'll have it at a hotel on the way.", te: "దారిలో ఒక హోటల్‌లో చేస్తామని చెప్పండి." },
        replies: [
          { say: "We'll have breakfast at a hotel on the way.", good: true, skill: "plan" },
          {
            say: "Breakfast? You always think about food!",
            good: false,
            skill: "polite",
            react: { en: "Well, a long drive needs a good breakfast!", te: "అదేంటండీ, పెద్ద ప్రయాణానికి మంచి బ్రేక్‌ఫాస్ట్ కావాలి కదా!" },
          },
        ],
      },
      {
        partner: "Good idea. And where will we be at lunch time?",
        te: "మంచి ఆలోచన. మరి భోజనం టైమ్‌కి ఎక్కడ ఉంటాం?",
        hint: { en: "Say where you'll probably be, and suggest carrying lunch.", te: "బహుశా ఎక్కడ ఉంటారో చెప్పి, భోజనం కట్టుకెళ్దామని సలహా ఇవ్వండి." },
        replies: [
          { say: "We'll probably be at the viewpoint. Let's carry a packed lunch.", good: true, skill: "plan" },
          { say: "We'll probably be at the viewpoint. Let's carry packed lunch.", good: false, skill: "plan", fixIt: "article" },
        ],
      },
      {
        partner: "Perfect. I'll bring the water bottles. See you on Sunday!",
        te: "బాగుంది. నేను water bottles తెస్తాను. ఆదివారం కలుద్దాం!",
        hint: { en: "Thank him, and say goodbye with the day and time.", te: "థాంక్స్ చెప్పి, రోజు, టైమ్ చెప్తూ బై చెప్పండి." },
        replies: [
          { say: "Thanks, Imran. See you on Sunday at five!", good: true, skill: "polite" },
          { say: "Thanks, Imran. See you in Sunday at five!", good: false, skill: "polite", fixIt: "preposition" },
        ],
      },
    ],
  },
};
