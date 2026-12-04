import type { Lesson } from "../../types";

/** Week 116, Day 3 (CURRICULUM §6): a short personal story as advice — When I was your age …, I learned the hard way that … — money talk with a young bank trainee. */
export const day: Lesson = {
  id: "sharing-experience-at-your-age",
  kind: "lesson",
  title: { en: "When I Was Your Age", te: "మీ వయసులో ఉన్నప్పుడు" },
  subtitle: "When I was your age … I learned the hard way that …",
  summary: {
    en: "Turn a story from your life into advice: When I was your age, I spent money on things I didn't need. I learned the hard way that health comes first.",
    te: "మీ జీవితంలోని ఒక చిన్న కథని సలహాగా మార్చడం నేర్చుకుందాం: When I was your age, I spent money on things I didn't need. I learned the hard way that health comes first.",
  },
  seo: {
    title: "When I Was Your Age: Advice from Life in English for Telugu Speakers",
    description:
      "Say When I was your age and I learned the hard way that health comes first. Simple lessons for Telugu speakers on advice stories.",
  },
  pattern: [
    { text: "When I was your age,", role: "when" },
    { text: "I", role: "who" },
    { text: "spent", role: "action" },
    { text: "money on things I didn't need", role: "what" },
  ],
  core: [
    { en: "I learned the hard way that health comes first.", te: "ఆరోగ్యమే ముందు అని దెబ్బ తిన్నాకే నేర్చుకున్నాను.", extra: ["come"] },
    { en: "When I was your age, I spent money on things I didn't need.", te: "మీ వయసులో ఉన్నప్పుడు, అవసరం లేని వస్తువుల మీద డబ్బు ఖర్చు పెట్టాను.", extra: ["in"] },
    { en: "I didn't have an emergency fund at that time.", te: "ఆ రోజుల్లో నా దగ్గర emergency fund లేదు.", extra: ["a"] },
    { en: "Try not to make the same costly mistake.", te: "అదే ఖరీదైన తప్పు మీరు చేయకుండా చూసుకోండి.", extra: ["making"] },
    { en: "I wanted to show off to my friends.", te: "నా స్నేహితుల ముందు గొప్పగా కనిపించాలనుకున్నాను.", extra: ["for"] },
    { en: "Now I live within my means and sleep well.", te: "ఇప్పుడు నా సంపాదనకి తగ్గట్టు బతుకుతాను, హాయిగా నిద్రపోతాను.", extra: ["living"] },
    { en: "When I was your age, nobody told me this.", te: "మీ వయసులో ఉన్నప్పుడు, ఈ మాట నాకు ఎవరూ చెప్పలేదు.", extra: ["didn't"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Think of one lesson you learned the hard way. Say it aloud in two sentences: When I was young, … I learned the hard way that …",
    te: "మీరు దెబ్బ తిని నేర్చుకున్న ఒక పాఠం గుర్తు చేసుకోండి. దాన్ని రెండు వాక్యాల్లో బయటికి చెప్పండి: When I was young, … I learned the hard way that …",
  },
  words: [
    { en: "at your age", te: "మీ వయసులో" },
    { en: "show off", te: "గొప్పలు చూపించుకోవడం" },
    { en: "costly mistake", te: "ఖరీదైన తప్పు" },
    { en: "emergency fund", te: "అత్యవసరాల కోసం దాచిన డబ్బు" },
    { en: "live within your means", te: "సంపాదనకి తగ్గట్టు ఖర్చు పెట్టడం" },
  ],
  grammar: ["past-simple", "used-to-would", "politeness-softening"],
  topics: ["money", "bank", "people"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "A story that teaches", te: "పాఠం నేర్పే చిన్న కథ" },
      body: {
        en: "A short story from your life is softer than an order. Start with When I was your age, tell what happened in the past, and end with the lesson.",
        te: "ఆజ్ఞ కంటే మీ జీవితంలోని చిన్న కథ మెత్తగా ఉంటుంది. When I was your age తో మొదలుపెట్టి, జరిగింది past లో చెప్పి, చివర పాఠం చెప్పండి.",
      },
      bridge: {
        te: ["మీ వయసులో ఉన్నప్పుడు,", "అవసరం లేని వస్తువుల మీద డబ్బు", "ఖర్చు పెట్టాను"],
        en: [
          { text: "When I was your age,", role: "when" },
          { text: "I", role: "who" },
          { text: "spent", role: "action" },
          { text: "money on things I didn't need", role: "what" },
        ],
      },
      examples: [
        { en: "When I was your age, I spent money on things I didn't need.", te: "మీ వయసులో ఉన్నప్పుడు, అవసరం లేని వస్తువుల మీద డబ్బు ఖర్చు పెట్టాను." },
        { en: "I didn't have an emergency fund at that time.", te: "ఆ రోజుల్లో నా దగ్గర emergency fund లేదు." },
        { en: "I learned the hard way that health comes first.", te: "ఆరోగ్యమే ముందు అని దెబ్బ తిన్నాకే నేర్చుకున్నాను." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "The parts of the story", te: "కథలో భాగాలు" },
      items: [
        {
          form: "When I was your age, …",
          useFor: { en: "The start: take them back to your young days.", te: "మొదలు: మీ చిన్నతనం రోజులకి తీసుకెళ్ళండి." },
          example: { en: "When I was your age, nobody told me this.", te: "మీ వయసులో ఉన్నప్పుడు, ఈ మాట నాకు ఎవరూ చెప్పలేదు." },
        },
        {
          form: "I wanted to … / I didn't …",
          useFor: { en: "The middle: what you did then, in the past.", te: "మధ్యలో: అప్పుడు మీరు ఏం చేశారో, past లో." },
          example: { en: "I wanted to show off to my friends.", te: "నా స్నేహితుల ముందు గొప్పగా కనిపించాలనుకున్నాను." },
        },
        {
          form: "I learned the hard way that …",
          useFor: { en: "The end: the lesson, after a bad experience.", te: "చివర: దెబ్బ తిన్నాక నేర్చుకున్న పాఠం." },
          example: { en: "I learned the hard way that health comes first.", te: "ఆరోగ్యమే ముందు అని దెబ్బ తిన్నాకే నేర్చుకున్నాను." },
        },
        {
          form: "Now I …",
          useFor: { en: "How you live today because of it.", te: "దాని వల్ల ఇప్పుడు మీరు ఎలా ఉంటారో." },
          example: { en: "Now I live within my means and sleep well.", te: "ఇప్పుడు నా సంపాదనకి తగ్గట్టు బతుకుతాను, హాయిగా నిద్రపోతాను." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "preposition",
      wrong: "I spent all my money for clothes and parties.",
      right: "I spent all my money on clothes and parties.",
      why: {
        en: "Spend money takes on, not for; Telugu కోసం makes us say for.",
        te: "spend money తర్వాత on వస్తుంది, for కాదు; తెలుగు 'కోసం' వల్ల for అనేస్తాం.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "preposition",
      wrong: "When I was in your age, I didn't save at all.",
      right: "When I was your age, I didn't save at all.",
      why: {
        en: "English says I was your age, with no in; Telugu వయసులో has లో, but English doesn't need it.",
        te: "ఇంగ్లీష్‌లో I was your age అంటారు, in లేకుండా; తెలుగు 'వయసులో' లో 'లో' ఉన్నా ఇంగ్లీష్‌కి అక్కర్లేదు.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "plural",
      prompt: {
        en: "A young colleague has three credit cards. Tell him that at his age you had two, and no savings.",
        te: "ఒక యువ సహోద్యోగి దగ్గర మూడు credit cards ఉన్నాయి. ఆయన వయసులో మీ దగ్గర రెండు ఉండేవని, savings లేవని చెప్పండి.",
      },
      options: [
        "At your age, I had two credit cards and no savings.",
        "At your age, I had two credit card and no savings.",
        "At your age, I was having two credit cards and no savings.",
      ],
      answer: 0,
      why: {
        en: "After two, card takes s; and had is a state, so it never takes -ing for owning things.",
        te: "two తర్వాత card కి s కావాలి; had అంటే ఉండటం, ఇది పని కాదు, అందుకే -ing రాదు.",
      },
    },
    {
      id: "p2",
      type: "readIt",
      kind: "message",
      heading: "Money Matters: Your Questions",
      lines: [
        "Dear Madam,",
        "I am 24, and I started my first job last year.",
        "I earn well, but my salary is gone by the 20th.",
        "My friends buy new phones, so I buy them too.",
        "How can I save a little every month?",
        "Satish, Guntur",
      ],
      prompt: {
        en: "A reader sent this question to a newspaper. What is Satish's problem?",
        te: "ఒక పాఠకుడు ఈ ప్రశ్నని పేపర్‌కి పంపారు. సతీష్ గారి సమస్య ఏంటి?",
      },
      options: ["He can't save any money.", "He can't find a job.", "His friends don't help him."],
      answer: 0,
      why: {
        en: "He says his pay is finished before the month ends, and he asks how to keep some back.",
        te: "నెల పూర్తి కాకముందే జీతం అయిపోతుందని, కొంచెం ఎలా మిగుల్చుకోవాలని అడుగుతున్నారు.",
      },
      say: "I earn well, but my salary is gone by the 20th.",
    },
    {
      id: "p3",
      type: "fillBlank",
      sentence: "I learned the hard way ___ an emergency fund comes first.",
      te: "emergency fund ముందు అని దెబ్బ తిన్నాకే నేర్చుకున్నాను.",
      options: ["that", "what", "which"],
      answer: 0,
      why: {
        en: "After learned, that joins the lesson to the sentence; what and which don't fit before a full idea here.",
        te: "learned తర్వాత పాఠాన్ని that తో కలుపుతాం; ఇక్కడ పూర్తి ఆలోచన ముందు what, which సరిపోవు.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "he-she-s",
      sentence: "My friend Mohan still spend money on things he doesn't need.",
      wrongIndex: 4,
      fix: "My friend Mohan still spends money on things he doesn't need.",
      why: {
        en: "One person, like he, takes s on the verb in the present, so spend becomes spends.",
        te: "ఒక్కరి గురించి (he లాగా) present లో verb కి s; spend కాదు, spends.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "article",
      situation: {
        en: "A young trainee asks why you always keep some money aside. Say that at her age, you had no emergency fund.",
        te: "ఒక యువ trainee మీరు ఎప్పుడూ కొంత డబ్బు ఎందుకు పక్కన పెడతారని అడిగారు. ఆవిడ వయసులో మీ దగ్గర emergency fund లేదని చెప్పండి.",
      },
      expected: [
        "When I was your age, I didn't have an emergency fund.",
        "When I was your age, I had no emergency fund.",
        "At your age, I had no emergency fund.",
      ],
      options: [
        "When I was your age, I didn't have an emergency fund.",
        "When I was your age, I didn't have emergency fund.",
        "When I was your age, I don't have an emergency fund.",
      ],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      situation: {
        en: "Your friend's son wants a costly bike to impress his friends. Gently tell him you did the same at his age.",
        te: "మీ స్నేహితుల అబ్బాయి తన స్నేహితుల ముందు గొప్పగా కనిపించడానికి ఖరీదైన bike కొనాలనుకుంటున్నారు. ఆయన వయసులో మీరూ అలాగే చేశారని మెత్తగా చెప్పండి.",
      },
      expected: [
        "When I was your age, I wanted to show off too.",
        "At your age, I made the same costly mistake.",
        "When I was your age, I also wanted to show off.",
      ],
      options: [
        "When I was your age, I wanted to show off too.",
        "When I was your age, I wanted to show up too.",
        "You are just showing off. Stop it.",
      ],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Money talk with a trainee", te: "trainee తో డబ్బు గురించి" },
    scene: {
      en: "You are at your bank branch. Fatima, a young trainee, is updating your passbook. She starts chatting with you.",
      te: "మీరు మీ bank branch లో ఉన్నారు. యువ trainee ఫాతిమా గారు మీ passbook update చేస్తున్నారు. ఆవిడ మీతో మాటలు మొదలుపెట్టారు.",
    },
    partner: { en: "Fatima (a bank trainee)", te: "ఫాతిమా (bank trainee)" },
    skills: [
      { id: "story", label: { en: "A story as advice", te: "కథతో సలహా" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Here's your passbook. You don't miss a single month, do you?",
        te: "ఇదిగోండి మీ passbook. మీరు ఒక్క నెల కూడా మిస్ చేయరు కదా?",
        hint: {
          en: "Agree that you put money in every month, answering the English way.",
          te: "ప్రతి నెలా డబ్బు వేస్తారని ఒప్పుకోండి, ఇంగ్లీష్ పద్ధతిలో జవాబు చెప్పండి.",
        },
        replies: [
          { say: "No, I don't. I save something every month.", good: true, skill: "story" },
          { say: "Yes, I don't. I save something every month.", good: false, skill: "story", fixIt: "negative-answer" },
        ],
      },
      {
        partner: "I wish I could save like you. My salary is gone in two weeks.",
        te: "మీలాగా నేనూ దాచుకోగలిగితే బాగుండు. నా జీతం రెండు వారాల్లో అయిపోతుంది.",
        hint: { en: "Tell her kindly that you had the same problem at her age.", te: "ఆవిడ వయసులో మీకూ ఇదే సమస్య ఉండేదని మర్యాదగా చెప్పండి." },
        replies: [
          { say: "When I was your age, I had the same problem.", good: true, skill: "story" },
          {
            say: "That's because young people waste everything.",
            good: false,
            skill: "polite",
            react: { en: "Oh, not all of us! I'm really trying.", te: "అయ్యో, అందరూ అలా కాదండీ! నేను నిజంగా ప్రయత్నిస్తున్నాను." },
          },
        ],
      },
      {
        partner: "Really? What happened?",
        te: "నిజమా? ఏమైంది?",
        hint: { en: "Tell her what you used to spend on, and what you learned.", te: "అప్పట్లో దేని మీద ఖర్చు పెట్టేవారో, ఏం నేర్చుకున్నారో చెప్పండి." },
        replies: [
          { say: "I used to spend a lot on clothes. I learned the hard way that saving comes first.", good: true, skill: "story" },
          { say: "I used to spend a lot for clothes. I learned the hard way that saving comes first.", good: false, skill: "story", fixIt: "preposition" },
        ],
      },
      {
        partner: "So what should I do now?",
        te: "అయితే ఇప్పుడు నేనేం చేయాలి?",
        hint: { en: "Advise her gently to keep a little aside before she spends.", te: "ఖర్చు పెట్టే ముందు కొంచెం పక్కన పెట్టమని మెత్తగా సలహా ఇవ్వండి." },
        replies: [
          { say: "If I were you, I'd save a small amount first, then spend.", good: true, skill: "story" },
          { say: "If I were you, I'd save small amount first, then spend.", good: false, skill: "story", fixIt: "article" },
        ],
      },
      {
        partner: "Thank you. That's really useful advice.",
        te: "థాంక్స్ అండీ. చాలా ఉపయోగపడే సలహా.",
        hint: { en: "Say you are happy to help, and wish her well.", te: "సాయం చేయడం సంతోషం అని చెప్పి, ఆవిడకి all the best చెప్పండి." },
        replies: [
          { say: "You're welcome. All the best, Fatima!", good: true, skill: "polite" },
          { say: "Mention not. All the best, Fatima!", good: false, skill: "polite", fixIt: "indian-english" },
        ],
      },
    ],
  },
};
