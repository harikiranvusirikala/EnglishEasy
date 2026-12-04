import type { Lesson } from "../../types";

/** Week 90, Day 4 (CURRICULUM §6): have for meals and a bath, get some rest (not take breakfast, take rest) — Have you had lunch? You should get some rest this afternoon. */
export const day: Lesson = {
  id: "make-do-have-lunch-get-rest",
  kind: "lesson",
  title: { en: "Have Lunch, Get Some Rest", te: "have, get వాడకం" },
  subtitle: "have lunch, have a bath, get some rest, not take rest",
  summary: {
    en: "Use have for meals, drinks and a bath, and get for rest: Have you had lunch? You should get some rest this afternoon.",
    te: "భోజనం, టీ, స్నానానికి have, విశ్రాంతికి get వాడటం నేర్చుకుందాం: Have you had lunch? You should get some rest this afternoon.",
  },
  seo: {
    title: "Have Lunch and Get Some Rest in English for Telugu Speakers",
    description:
      "Say have breakfast and get some rest, not take breakfast or take rest. Simple lessons for Telugu speakers on have and get.",
  },
  pattern: [
    { text: "Have you", role: "who" },
    { text: "had", role: "action" },
    { text: "lunch?", role: "what" },
  ],
  core: [
    { en: "Have you had lunch?", te: "భోజనం చేశారా?", extra: ["taken"] },
    { en: "You should get some rest this afternoon.", te: "ఈ మధ్యాహ్నం మీరు కొంచెం విశ్రాంతి తీసుకోవాలి.", extra: ["take"] },
    { en: "I usually have breakfast at eight.", te: "నేను మామూలుగా ఎనిమిదింటికి టిఫిన్ చేస్తాను.", extra: ["take"] },
    { en: "I have a bath before my pooja.", te: "పూజకి ముందు స్నానం చేస్తాను.", extra: ["do"] },
    { en: "Let's have a cup of tea and talk.", te: "ఒక కప్పు టీ తాగుతూ మాట్లాడుకుందాం.", extra: ["do"] },
    { en: "Have a light meal tonight and drink plenty of water.", te: "ఈ రాత్రి తేలికగా భోజనం చేసి, నీళ్ళు బాగా తాగండి.", extra: ["take"] },
    { en: "Did you get enough sleep last night?", te: "రాత్రి సరిగ్గా నిద్రపోయారా?", extra: ["take"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Ask a friend or neighbour in English today if they have had lunch or tea.",
    te: "ఈ రోజు ఒక స్నేహితులనో, పక్కింటివాళ్ళనో భోజనం చేశారా, టీ తాగారా అని ఇంగ్లీష్‌లో అడగండి.",
  },
  words: [
    { en: "have lunch", te: "మధ్యాహ్నం భోజనం చేయడం" },
    { en: "have a bath", te: "స్నానం చేయడం" },
    { en: "get some rest", te: "కొంచెం విశ్రాంతి తీసుకోవడం" },
    { en: "light meal", te: "తేలికపాటి భోజనం" },
    { en: "have a look", te: "ఒకసారి చూడటం" },
  ],
  grammar: ["idioms-collocations", "present-perfect", "should-must-have-to"],
  topics: ["health", "doctor", "food"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Have for meals, get for rest", te: "భోజనానికి have, విశ్రాంతికి get" },
      body: {
        en: "For meals, drinks and a bath, English uses have. For rest and sleep, say get some rest.",
        te: "భోజనం, టీ, స్నానానికి have. విశ్రాంతికి, నిద్రకి get some rest అనాలి, take rest కాదు.",
      },
      bridge: {
        te: ["మీరు", "భోజనం", "చేశారా?"],
        en: [
          { text: "Have you", role: "who" },
          { text: "had", role: "action" },
          { text: "lunch?", role: "what" },
        ],
      },
      examples: [
        { en: "Have you had lunch?", te: "భోజనం చేశారా?" },
        { en: "You should get some rest this afternoon.", te: "ఈ మధ్యాహ్నం మీరు కొంచెం విశ్రాంతి తీసుకోవాలి." },
        { en: "I usually have breakfast at eight.", te: "నేను మామూలుగా ఎనిమిదింటికి టిఫిన్ చేస్తాను." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Have or get?", te: "have ఆ, get ఆ?" },
      items: [
        {
          form: "have + a meal",
          useFor: { en: "Breakfast, lunch, dinner or a snack.", te: "టిఫిన్, భోజనం, రాత్రి భోజనం, చిరుతిండి." },
          example: { en: "I usually have breakfast at eight.", te: "నేను మామూలుగా ఎనిమిదింటికి టిఫిన్ చేస్తాను." },
        },
        {
          form: "have + a drink",
          useFor: { en: "Tea, coffee or a glass of water.", te: "టీ, కాఫీ, ఒక గ్లాసు నీళ్ళు." },
          example: { en: "Let's have a cup of tea and talk.", te: "ఒక కప్పు టీ తాగుతూ మాట్లాడుకుందాం." },
        },
        {
          form: "have a bath",
          useFor: { en: "Telugu says చేయడం, but English never says do a bath.", te: "తెలుగులో 'స్నానం చేయడం' అంటాం, కానీ ఇంగ్లీష్‌లో do a bath అనరు." },
          example: { en: "I have a bath before my pooja.", te: "పూజకి ముందు స్నానం చేస్తాను." },
        },
        {
          form: "get some rest, get enough sleep",
          useFor: { en: "When the body needs a break.", te: "శరీరానికి విశ్రాంతి కావలసినప్పుడు." },
          example: { en: "Did you get enough sleep last night?", te: "రాత్రి సరిగ్గా నిద్రపోయారా?" },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "indian-english",
      wrong: "Doctor, should I take rest after lunch?",
      right: "Doctor, should I rest after lunch?",
      why: {
        en: "Rest works alone as a verb, or say get some rest; take rest sounds Indian to others.",
        te: "rest ఒక్కటే verb గా సరిపోతుంది, లేదా get some rest; take rest బయటివాళ్ళకి మన మాటలా వినిపిస్తుంది.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      wrong: "I take breakfast at eight every day.",
      right: "I have breakfast at eight every day.",
      why: {
        en: "Meals go with have; take breakfast is old Indian English that others find strange.",
        te: "భోజనాలకి have; take breakfast పాత మాట, బయటివాళ్ళకి వింతగా వినిపిస్తుంది.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "article",
      prompt: {
        en: "Your neighbour Mohan looks tired at noon. You want to know if he has eaten. What do you ask?",
        te: "మధ్యాహ్నం పక్కింటి మోహన్ గారు అలసిపోయినట్టున్నారు. ఆయన భోజనం చేశారో లేదో తెలుసుకోవాలి. ఏమని అడుగుతారు?",
      },
      options: ["Have you had lunch, Mohan?", "Have you taken lunch, Mohan?", "Have you had a lunch, Mohan?"],
      answer: 0,
      why: {
        en: "Meals go with have, not take, and meal names like lunch need no a.",
        te: "భోజనాలకి take కాదు, have; lunch లాంటి పేర్లకి ముందు a రాదు.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "You've got a fever. Please go home and ___ some rest.",
      te: "మీకు జ్వరం వచ్చింది. ఇంటికి వెళ్ళి కొంచెం విశ్రాంతి తీసుకోండి.",
      options: ["get", "take", "make"],
      answer: 0,
      why: {
        en: "With some rest, English uses get; take comes from Telugu విశ్రాంతి తీసుకోవడం.",
        te: "some rest కి get; take అనేది 'విశ్రాంతి తీసుకోవడం' నుంచి వచ్చిన అలవాటు.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "he-she-s",
      prompt: {
        en: "Your friend Fatima bathes early every day. Which sentence is right?",
        te: "మీ స్నేహితురాలు ఫాతిమా గారు రోజూ పొద్దున్నే స్నానం చేస్తారు. ఏ వాక్యం సరైనది?",
      },
      options: ["Fatima has a bath at six every morning.", "Fatima have a bath at six every morning.", "Fatima does a bath at six every morning."],
      answer: 0,
      why: {
        en: "For one person, have becomes has; and a bath goes with have, never do.",
        te: "ఒక్కరి గురించి have కాదు, has; bath కి have, do ఎప్పుడూ రాదు.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "preposition",
      sentence: "I have lunch in one o'clock every day.",
      wrongIndex: 3,
      fix: "I have lunch at one o'clock every day.",
      why: {
        en: "Clock times take at; Telugu ఒంటిగంటకి has no separate word, so people guess in.",
        te: "గడియారం టైమ్‌కి at; తెలుగు 'ఒంటిగంటకి' లో విడిగా పదం లేదు, అందుకే in అనేస్తాం.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "negative-answer",
      situation: {
        en: "The doctor asks: You didn't sleep well last night, did you? You hardly slept.",
        te: "డాక్టర్ గారు You didn't sleep well last night, did you? అని అడిగారు. మీకు రాత్రి సరిగ్గా నిద్ర పట్టలేదు.",
      },
      expected: ["No, I didn't. I couldn't sleep.", "No, I didn't.", "No, I didn't get much sleep."],
      options: ["No, I didn't. I couldn't sleep.", "Yes, I didn't. I couldn't sleep.", "No, I did. I couldn't sleep."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      situation: {
        en: "A friend has walked to your house in the hot sun. Offer her some cold buttermilk.",
        te: "ఒక స్నేహితురాలు ఎండలో నడిచి మీ ఇంటికి వచ్చారు. చల్లటి మజ్జిగ ఇవ్వండి.",
      },
      expected: ["Please have a glass of cold buttermilk.", "Would you like some cold buttermilk?", "Have some buttermilk. It's very hot today."],
      options: ["Please have a glass of cold buttermilk.", "Please having a glass of cold buttermilk.", "Please have glass of cold buttermilk."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "The doctor's advice", te: "డాక్టర్ గారి సలహా" },
    scene: {
      en: "You had a fever for two days. Today you feel better, and you are back at Dr Venkat's clinic.",
      te: "రెండు రోజులు జ్వరం వచ్చింది. ఈ రోజు కొంచెం నయంగా ఉంది; మళ్ళీ డాక్టర్ వెంకట్ గారి క్లినిక్‌కి వచ్చారు.",
    },
    partner: { en: "Dr Venkat (your doctor)", te: "డాక్టర్ వెంకట్ (మీ డాక్టర్)" },
    voice: "b",
    skills: [
      { id: "haveget", label: { en: "Using have and get", te: "have, get వాడటం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Good morning. Please sit down. How are you feeling today?",
        te: "గుడ్ మార్నింగ్. కూర్చోండి. ఈ రోజు ఎలా ఉంది?",
        hint: { en: "Say you feel better, but you are still weak.", te: "నయంగా ఉంది కానీ ఇంకా నీరసంగా ఉందని చెప్పండి." },
        replies: [
          { say: "Good morning, Doctor. I feel better, but I'm still a bit weak.", good: true, skill: "polite" },
          { say: "Good morning, Doctor. I feeling better, but still weak.", good: false, skill: "polite", fixIt: "be" },
        ],
      },
      {
        partner: "That's normal after a fever. Let me have a look. Are you eating properly?",
        te: "జ్వరం తర్వాత అలాగే ఉంటుంది. ఒకసారి చూస్తాను. సరిగ్గా తింటున్నారా?",
        hint: { en: "Say you eat in the morning, but you don't feel like eating at noon.", te: "పొద్దున తింటున్నారు కానీ మధ్యాహ్నం తినాలనిపించట్లేదని చెప్పండి." },
        replies: [
          { say: "I have breakfast, but I don't feel like lunch.", good: true, skill: "haveget" },
          { say: "I take breakfast, but I don't feel like lunch.", good: false, skill: "haveget", fixIt: "indian-english" },
        ],
      },
      {
        partner: "Try to have a light lunch, like curd rice. And get some rest after it.",
        te: "పెరుగన్నం లాంటి తేలికపాటి భోజనం చేయండి. తర్వాత కొంచెం విశ్రాంతి తీసుకోండి.",
        hint: { en: "Ask if you can go for your evening walk.", te: "సాయంత్రం walk కి వెళ్ళొచ్చా అని అడగండి." },
        replies: [
          { say: "Can I go for my evening walk?", good: true, skill: "polite" },
          {
            say: "Just give me a strong tablet. I have no time to rest.",
            good: false,
            skill: "polite",
            react: { en: "Tablets can't do everything. Your body needs rest.", te: "మాత్రలే అన్నీ చేయలేవండీ. మీ శరీరానికి విశ్రాంతి కావాలి." },
          },
        ],
      },
      {
        partner: "Not this week. From next Monday, a short walk is fine.",
        te: "ఈ వారం వద్దు. వచ్చే సోమవారం నుంచి కాసేపు నడవొచ్చు.",
        hint: { en: "Thank him, and promise to do what he says.", te: "ఆయనకి థాంక్స్ చెప్పి, ఆయన చెప్పినట్టే చేస్తానని మాట ఇవ్వండి." },
        replies: [
          { say: "Thank you, Doctor. I'll follow your advice.", good: true, skill: "polite" },
          { say: "Thank you, Doctor. I'll follow your advices.", good: false, skill: "polite", fixIt: "plural" },
        ],
      },
    ],
  },
};
