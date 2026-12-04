import type { Lesson } from "../../types";

/** Week 90, Day 1 (CURRICULUM §6): do for jobs, make for creating — I do the shopping on Saturdays. I make a list the night before. Who's making the tea today? */
export const day: Lesson = {
  id: "make-do-the-shopping",
  kind: "lesson",
  title: { en: "Do the Shopping, Make a List", te: "do, make తేడా" },
  subtitle: "do the shopping, do the dishes, make tea, make a list",
  summary: {
    en: "Use do for jobs and make for things you create: I do the shopping on Saturdays. I make a list the night before.",
    te: "పనులకి do, కొత్తగా తయారు చేసేవాటికి make వాడటం నేర్చుకుందాం: I do the shopping on Saturdays. I make a list the night before.",
  },
  seo: {
    title: "Do or Make for Housework in English for Telugu Speakers",
    description:
      "Say I do the shopping and I make a list, not make the shopping. Simple lessons for Telugu speakers on do and make with jobs at home.",
  },
  pattern: [
    { text: "I", role: "who" },
    { text: "do", role: "action" },
    { text: "the shopping", role: "what" },
    { text: "on Saturdays.", role: "when" },
  ],
  core: [
    { en: "I do the shopping on Saturdays.", te: "నేను శనివారాలు షాపింగ్ చేస్తాను.", extra: ["make"] },
    { en: "I make a list the night before.", te: "ముందు రోజు రాత్రే లిస్ట్ రాసుకుంటాను.", extra: ["do"] },
    { en: "Who's making the tea today?", te: "ఈ రోజు టీ ఎవరు పెడుతున్నారు?", extra: ["doing"] },
    { en: "Suresh does the dishes after dinner.", te: "రాత్రి భోజనం తర్వాత సురేష్ గారు గిన్నెలు కడుగుతారు.", extra: ["makes"] },
    { en: "Can you make some coffee for the guests?", te: "అతిథుల కోసం కొంచెం కాఫీ పెడతారా?", extra: ["do"] },
    { en: "I do the laundry on Mondays and the ironing on Tuesdays.", te: "సోమవారాలు బట్టలు ఉతుకుతాను, మంగళవారాలు ఇస్త్రీ చేస్తాను.", extra: ["make"] },
    { en: "Let's make a plan and do the cleaning together.", te: "ఒక ప్లాన్ వేసుకుని, కలిసి శుభ్రం చేద్దాం.", extra: ["doing"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Make your next shopping list in English today. Then say aloud when you do the shopping, like this: I do the shopping on Saturdays.",
    te: "ఈ రోజు మీ తర్వాతి షాపింగ్ లిస్ట్ ఇంగ్లీష్‌లో రాయండి. తర్వాత మీరు షాపింగ్ ఎప్పుడు చేస్తారో గట్టిగా చెప్పండి: I do the shopping on Saturdays.",
  },
  words: [
    { en: "do the shopping", te: "సరుకులు కొనడం, షాపింగ్ చేయడం" },
    { en: "do the dishes", te: "గిన్నెలు కడగడం" },
    { en: "do the laundry", te: "బట్టలు ఉతకడం" },
    { en: "make a list", te: "లిస్ట్ రాసుకోవడం" },
    { en: "chores", te: "ఇంటి పనులు" },
  ],
  grammar: ["idioms-collocations", "present-simple", "present-continuous"],
  topics: ["home", "shopping", "food"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Do for jobs, make for new things", te: "పనికి do, తయారీకి make" },
      body: {
        en: "Use do for jobs, like the shopping or the dishes. Use make when you create something, like tea or a list.",
        te: "తెలుగులో రెండిటికీ 'చేయడం' అంటాం. ఇంగ్లీష్‌లో షాపింగ్ లాంటి పనులకి do, టీ, లిస్ట్ లాంటివి తయారు చేస్తే make.",
      },
      bridge: {
        te: ["నేను", "శనివారాలు", "షాపింగ్", "చేస్తాను"],
        en: [
          { text: "I", role: "who" },
          { text: "do", role: "action" },
          { text: "the shopping", role: "what" },
          { text: "on Saturdays.", role: "when" },
        ],
      },
      examples: [
        { en: "I do the shopping on Saturdays.", te: "నేను శనివారాలు షాపింగ్ చేస్తాను." },
        { en: "I make a list the night before.", te: "ముందు రోజు రాత్రే లిస్ట్ రాసుకుంటాను." },
        { en: "Who's making the tea today?", te: "ఈ రోజు టీ ఎవరు పెడుతున్నారు?" },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Do or make?", te: "do నా, make ఆ?" },
      items: [
        {
          form: "do + a job",
          useFor: { en: "Chores and other jobs you finish.", te: "పూర్తి చేసే ఇంటి పనులు (chores), మిగతా పనులు." },
          example: { en: "Suresh does the dishes after dinner.", te: "రాత్రి భోజనం తర్వాత సురేష్ గారు గిన్నెలు కడుగుతారు." },
        },
        {
          form: "do the + -ing word",
          useFor: { en: "Jobs said with -ing: the cooking, the cleaning, the ironing.", te: "-ing తో చెప్పే పనులు: the cooking, the cleaning, the ironing." },
          example: { en: "Ramesh does the cooking on Sundays.", te: "ఆదివారాలు వంట రమేష్ గారు చేస్తారు." },
        },
        {
          form: "make + food or drink",
          useFor: { en: "Something you prepare: tea, coffee, dosa.", te: "మీరు తయారు చేసేవి: టీ, కాఫీ, దోశ." },
          example: { en: "Can you make some coffee for the guests?", te: "అతిథుల కోసం కొంచెం కాఫీ పెడతారా?" },
        },
        {
          form: "make + a list or a plan",
          useFor: { en: "Something you create on paper or in your head.", te: "కాగితం మీద గానీ, మనసులో గానీ తయారు చేసేది." },
          example: { en: "Let's make a plan and do the cleaning together.", te: "ఒక ప్లాన్ వేసుకుని, కలిసి శుభ్రం చేద్దాం." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      wrong: "I make the shopping on Saturdays.",
      right: "I do the shopping on Saturdays.",
      why: {
        en: "Shopping is a job, so English uses do. Telugu చేయడం covers both, so people mix them up.",
        te: "షాపింగ్ ఒక పని, అందుకే do. తెలుగులో 'చేయడం' రెండిటికీ సరిపోతుంది కాబట్టి ఈ తప్పు వస్తుంది.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "he-she-s",
      wrong: "Suresh do the dishes after dinner.",
      right: "Suresh does the dishes after dinner.",
      why: {
        en: "For one person, do becomes does, just as go becomes goes.",
        te: "ఒక్కరి గురించి చెప్తే do కాదు, does; go కి goes లాగా.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "be",
      prompt: {
        en: "Imran is leaving for the market with a big bag. What does he say?",
        te: "ఇమ్రాన్ గారు పెద్ద సంచి పట్టుకుని మార్కెట్‌కి బయలుదేరుతున్నారు. ఆయన ఏమంటారు?",
      },
      options: ["I'm going to do the shopping.", "I'm going to make the shopping.", "I going to do the shopping."],
      answer: 0,
      why: {
        en: "Shopping is a job, so it takes do; and I needs am before going.",
        te: "షాపింగ్ పని కాబట్టి do; I తర్వాత going కి ముందు am కావాలి.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      fixIt: "plural",
      sentence: "Please get two ___ of onions when you do the shopping.",
      te: "షాపింగ్‌కి వెళ్ళినప్పుడు రెండు కిలోల ఉల్లిపాయలు తీసుకురండి.",
      options: ["kilos", "kilo", "kilogram"],
      answer: 0,
      why: {
        en: "After two or more, kilo takes s; Telugu కిలో stays the same, so people forget it.",
        te: "రెండు, మూడు అంటే kilo కి s కావాలి; తెలుగులో 'కిలో' మారదు కాబట్టి మర్చిపోతాం.",
      },
    },
    {
      id: "p3",
      type: "readIt",
      kind: "message",
      heading: "On the fridge door",
      lines: [
        "Saturday: things to do",
        "Do the laundry before 10",
        "Do the shopping: rice, dal, onions",
        "Make coffee for Gopal at 4",
        "Make a list for Sunday's get-together",
      ],
      prompt: {
        en: "You stuck this note on your fridge door. What must you do first, before ten?",
        te: "ఈ కాగితం మీరే ఫ్రిజ్ డోర్‌కి అతికించారు. పది లోపల ముందుగా ఏం చేయాలి?",
      },
      options: ["Do the laundry", "Do the shopping", "Make coffee for Gopal"],
      answer: 0,
      why: {
        en: "The second line puts the washing first, before ten in the morning.",
        te: "రెండో లైన్ ప్రకారం పొద్దున పది లోపల బట్టలు ఉతకడం ముందు.",
      },
      say: "Do the laundry before 10.",
    },
    {
      id: "p4",
      type: "findMistake",
      sentence: "Who is doing the tea today?",
      wrongIndex: 2,
      fix: "Who is making the tea today?",
      why: {
        en: "You prepare tea, so English uses make; do is for jobs like the dishes.",
        te: "టీ తయారు చేస్తాం, అందుకే make; do అనేది గిన్నెలు కడగడం లాంటి పనులకి.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "preposition",
      situation: {
        en: "A friend asks what you do on Saturdays. You buy the vegetables for the week.",
        te: "శనివారాలు ఏం చేస్తారని ఒక స్నేహితులు అడిగారు. మీరు వారానికి సరిపడా కూరగాయలు కొంటారు.",
      },
      expected: ["I do the shopping on Saturdays.", "On Saturdays, I do the shopping.", "I do the weekly shopping on Saturdays."],
      options: ["I do the shopping on Saturdays.", "I make the shopping on Saturdays.", "I do the shopping in Saturdays."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      situation: {
        en: "Your guests have just sat down. Offer to prepare some coffee.",
        te: "అతిథులు ఇప్పుడే కూర్చున్నారు. కాఫీ పెడతానని అడగండి.",
      },
      expected: ["Shall I make some coffee?", "Let me make some coffee for you.", "I'll make some coffee."],
      options: ["Shall I make some coffee?", "Shall I do some coffee?", "Shall I making some coffee?"],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Sharing the jobs", te: "పనులు పంచుకోవడం" },
    scene: {
      en: "Six old classmates are coming to your house on Sunday. Your friend Geetha has come over to help you plan.",
      te: "ఆదివారం ఆరుగురు పాత క్లాస్‌మేట్స్ మీ ఇంటికి వస్తున్నారు. ప్లాన్ చేయడంలో సాయం చేయడానికి మీ స్నేహితురాలు గీత గారు వచ్చారు.",
    },
    partner: { en: "Geetha (your friend)", te: "గీత (మీ స్నేహితురాలు)" },
    skills: [
      { id: "makedo", label: { en: "Using do and make", te: "do, make వాడటం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Hi! So, six people on Sunday. Where shall we start?",
        te: "హాయ్! ఆదివారం ఆరుగురు వస్తున్నారు. ఎక్కడి నుంచి మొదలుపెడదాం?",
        hint: { en: "Suggest writing down everything you need first.", te: "ముందు కావలసినవన్నీ రాసుకుందామని చెప్పండి." },
        replies: [
          { say: "Let's make a list first.", good: true, skill: "makedo" },
          { say: "Let's do a list first.", good: false, skill: "makedo" },
        ],
      },
      {
        partner: "Good idea. Who's doing the shopping?",
        te: "మంచి ఆలోచన. షాపింగ్ ఎవరు చేస్తారు?",
        hint: { en: "Say you will go to the market tomorrow morning.", te: "రేపు పొద్దున మీరే మార్కెట్‌కి వెళ్తానని చెప్పండి." },
        replies: [
          { say: "I'll do the shopping tomorrow morning.", good: true, skill: "makedo" },
          { say: "I'll make the shopping tomorrow morning.", good: false, skill: "makedo" },
          {
            say: "You do it. I'm too busy.",
            good: false,
            skill: "polite",
            react: { en: "Oh! I thought we were doing this together.", te: "అయ్యో! మనం కలిసి చేస్తున్నాం అనుకున్నానండీ." },
          },
        ],
      },
      {
        partner: "Fine. I can make the payasam. My payasam is famous!",
        te: "సరే. పాయసం నేను చేస్తాను. నా పాయసం చాలా ఫేమస్!",
        hint: { en: "Thank her, and offer to wash up after the party.", te: "ఆవిడకి థాంక్స్ చెప్పి, పార్టీ అయ్యాక గిన్నెలు మీరు కడుగుతానని చెప్పండి." },
        replies: [
          { say: "Thank you! And I'll do the dishes afterwards.", good: true, skill: "makedo" },
          { say: "Thank you! And I'll make the dishes afterwards.", good: false, skill: "makedo" },
        ],
      },
      {
        partner: "Perfect. Let's tidy up the living room on Saturday.",
        te: "బాగుంది. శనివారం హాల్ సర్దేద్దాం.",
        hint: { en: "Agree, and say goodbye until Saturday.", te: "ఒప్పుకుని, శనివారం కలుద్దామని బై చెప్పండి." },
        replies: [
          { say: "Sure. See you on Saturday, Geetha!", good: true, skill: "polite" },
          { say: "Sure. See you in Saturday, Geetha!", good: false, skill: "polite", fixIt: "preposition" },
        ],
      },
    ],
  },
};
