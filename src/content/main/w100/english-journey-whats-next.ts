import type { Lesson } from "../../types";

/** Week 100, Day 5 (CURRICULUM §6): going to, hope to, plan to for the next twenty weeks — Next, I'm going to practice telling stories for two minutes. I hope to give a short speech at our colony function one day. */
export const day: Lesson = {
  id: "english-journey-whats-next",
  kind: "lesson",
  title: { en: "What's Next?", te: "తర్వాత ఏంటి?" },
  subtitle: "I'm going to … I hope to … I plan to …",
  summary: {
    en: "Make a plan for your next twenty weeks: Next, I'm going to practice telling stories. I hope to give a short speech one day.",
    te: "వచ్చే ఇరవై వారాలకి ప్లాన్ వేసుకోండి: Next, I'm going to practice telling stories. I hope to give a short speech one day.",
  },
  seo: {
    title: "Talking About Your Learning Plans in English for Telugu Speakers",
    description:
      "Say I'm going to practice telling stories and I hope to give a short speech one day. Simple lessons for Telugu speakers on plans.",
  },
  pattern: [
    { text: "Next,", role: "when" },
    { text: "I'm", role: "who" },
    { text: "going to practice", role: "action" },
    { text: "telling stories.", role: "what" },
  ],
  core: [
    { en: "Next, I'm going to practice telling stories.", te: "తర్వాత కథలు చెప్పడం practice చేయబోతున్నాను.", extra: ["tell"] },
    { en: "I hope to give a short speech one day.", te: "ఏదో ఒక రోజు చిన్న speech ఇవ్వాలని ఆశిస్తున్నాను.", extra: ["giving"] },
    { en: "I plan to read one English story every week.", te: "ప్రతి వారం ఒక ఇంగ్లీష్ కథ చదవాలని అనుకుంటున్నాను.", extra: ["planning"] },
    { en: "My aim is to speak for two minutes without stopping.", te: "ఆగకుండా రెండు నిమిషాలు మాట్లాడటం నా లక్ష్యం.", extra: ["minute"] },
    { en: "I'm going to practice with a study partner twice a week.", te: "వారానికి రెండుసార్లు ఒక study partner తో practice చేయబోతున్నాను.", extra: ["two"] },
    { en: "The next step is to speak at our colony function.", te: "తర్వాతి అడుగు మా కాలనీ function లో మాట్లాడటం." },
    { en: "My target is to finish Stage 4 in twenty weeks.", te: "ఇంకో ఇరవై వారాల్లో Stage 4 పూర్తి చేయడం నా target." },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Choose one small English goal for this week. Say it aloud with I'm going to …, and tell one friend about it.",
    te: "ఈ వారానికి ఒక చిన్న ఇంగ్లీష్ లక్ష్యం ఎంచుకోండి. I'm going to … అని గట్టిగా చెప్పి, ఒక స్నేహితులకి చెప్పండి.",
  },
  words: [
    { en: "aim", te: "లక్ష్యం, గురి" },
    { en: "study partner", te: "కలిసి చదువుకునే తోడు" },
    { en: "next step", te: "తర్వాతి అడుగు" },
    { en: "target", te: "చేరుకోవాల్సిన లక్ష్యం, target" },
    { en: "keep it up", te: "ఇలాగే కొనసాగించండి" },
  ],
  grammar: ["going-to", "wish-hope-regret", "gerunds-infinitives"],
  topics: ["people", "time", "feelings"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Talking about your plans", te: "మీ ప్లాన్ల గురించి చెప్పడం" },
      body: {
        en: "Use going to for a plan you have already made. Use hope to for something you want but are not sure of, and plan to for something you have decided.",
        te: "ముందే అనుకున్న ప్లాన్‌కి going to. జరగాలని కోరుకునేదానికి hope to, నిర్ణయించుకున్నదానికి plan to.",
      },
      bridge: {
        te: ["తర్వాత", "నేను", "కథలు చెప్పడం", "practice చేయబోతున్నాను"],
        en: [
          { text: "Next,", role: "when" },
          { text: "I'm", role: "who" },
          { text: "going to practice", role: "action" },
          { text: "telling stories.", role: "what" },
        ],
      },
      examples: [
        { en: "Next, I'm going to practice telling stories.", te: "తర్వాత కథలు చెప్పడం practice చేయబోతున్నాను." },
        { en: "I hope to give a short speech one day.", te: "ఏదో ఒక రోజు చిన్న speech ఇవ్వాలని ఆశిస్తున్నాను." },
        { en: "I plan to read one English story every week.", te: "ప్రతి వారం ఒక ఇంగ్లీష్ కథ చదవాలని అనుకుంటున్నాను." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Going to, hope to, or plan to?", te: "going to, hope to, plan to: ఏది?" },
      items: [
        {
          form: "I'm going to …",
          useFor: { en: "A plan you have made; you are ready to start.", te: "అనుకున్న ప్లాన్; మొదలుపెట్టడానికి సిద్ధం." },
          example: { en: "I'm going to practice with a study partner twice a week.", te: "వారానికి రెండుసార్లు ఒక study partner తో practice చేయబోతున్నాను." },
        },
        {
          form: "I hope to …",
          useFor: { en: "Something you want, but you are not sure yet.", te: "మీరు కోరుకునేది, కానీ ఇంకా ఖచ్చితం కాదు." },
          example: { en: "I hope to give a short speech one day.", te: "ఏదో ఒక రోజు చిన్న speech ఇవ్వాలని ఆశిస్తున్నాను." },
        },
        {
          form: "I plan to …",
          useFor: { en: "Something you have decided to do.", te: "చేయాలని నిర్ణయించుకున్నది." },
          example: { en: "I plan to read one English story every week.", te: "ప్రతి వారం ఒక ఇంగ్లీష్ కథ చదవాలని అనుకుంటున్నాను." },
        },
        {
          form: "My aim is to …",
          useFor: { en: "Your goal, said clearly and firmly.", te: "మీ లక్ష్యం, స్పష్టంగా గట్టిగా చెప్పడానికి." },
          example: { en: "My aim is to speak for two minutes without stopping.", te: "ఆగకుండా రెండు నిమిషాలు మాట్లాడటం నా లక్ష్యం." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      wrong: "I hope to giving a short speech one day.",
      right: "I hope to give a short speech one day.",
      why: {
        en: "After hope to and plan to, use the plain verb, never the -ing form.",
        te: "hope to, plan to తర్వాత మామూలు verb వస్తుంది; -ing రాదు.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "preposition",
      wrong: "We are going to discuss about our plan on Sunday.",
      right: "We are going to discuss our plan on Sunday.",
      why: {
        en: "Discuss already means talk about, so it takes no about. Telugu గురించి makes people add it.",
        te: "discuss అంటేనే 'గురించి మాట్లాడటం'; అందుకే about అక్కర్లేదు. తెలుగు 'గురించి' వల్ల చేర్చేస్తాం.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "question",
      prompt: {
        en: "You want to fix a time with your study partner. Ask her when the two of you are going to meet.",
        te: "మీ study partner తో టైమ్ ఫిక్స్ చేసుకోవాలి. మీరిద్దరూ ఎప్పుడు కలవబోతున్నారని ఆవిడని అడగండి.",
      },
      options: ["When are we going to meet?", "When we are going to meet?", "When we going to meet?"],
      answer: 0,
      why: {
        en: "In a question, are comes before we. Telugu keeps the same order, so people forget to swap.",
        te: "ప్రశ్నలో are, we కంటే ముందు వస్తుంది. తెలుగులో వరుస మారదు, అందుకే మార్చడం మర్చిపోతాం.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      fixIt: "plural",
      sentence: "My aim is to speak for two ___ without stopping.",
      te: "ఆగకుండా రెండు నిమిషాలు మాట్లాడటం నా లక్ష్యం.",
      options: ["minutes", "minute", "times"],
      answer: 0,
      why: {
        en: "After a number above one, minute takes s, just as Telugu says నిమిషాలు.",
        te: "ఒకటి కంటే ఎక్కువ అయితే minute కి s వస్తుంది; తెలుగులో కూడా 'నిమిషాలు' అంటాం.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "article",
      prompt: {
        en: "Your study partner asks about your big dream for English. Say you hope to speak at the colony function one day.",
        te: "ఇంగ్లీష్ విషయంలో మీ పెద్ద కల ఏంటని మీ study partner అడిగారు. ఏదో ఒక రోజు కాలనీ function లో మాట్లాడాలని ఆశిస్తున్నారని చెప్పండి.",
      },
      options: [
        "I hope to give a speech at the colony function one day.",
        "I hope to give speech at the colony function one day.",
        "I hope to giving a speech at the colony function one day.",
      ],
      answer: 0,
      why: {
        en: "One speech needs a before it, and hope to takes the plain verb give.",
        te: "ఒక speech కాబట్టి ముందు a కావాలి; hope to తర్వాత మామూలు verb give వస్తుంది.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      sentence: "Next month, I'm going to joining the speaking circle.",
      wrongIndex: 5,
      fix: "Next month, I'm going to join the speaking circle.",
      why: {
        en: "Going to for a plan takes the plain verb after it, never the -ing form.",
        te: "ప్లాన్ చెప్పే going to తర్వాత మామూలు verb వస్తుంది; -ing రాదు.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "be",
      situation: {
        en: "Your study partner asks what you are going to do this week. Say you will read one English story.",
        te: "ఈ వారం ఏం చేయబోతున్నారని మీ study partner అడిగారు. ఒక ఇంగ్లీష్ కథ చదవబోతున్నారని చెప్పండి.",
      },
      expected: ["I'm going to read one English story.", "I'm going to read an English story.", "This week, I'm going to read one English story."],
      options: ["I'm going to read one English story.", "I going to read one English story.", "I'm going to reading one English story."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "negative-answer",
      situation: {
        en: "A friend asks: You aren't going to stop after Week 100, are you? You plan to go on.",
        te: "ఒక స్నేహితులు You aren't going to stop after Week 100, are you? అని అడిగారు. మీరు కొనసాగించాలని అనుకుంటున్నారు.",
      },
      expected: ["No, I'm not. I'm going to keep learning.", "No, I'm not.", "No, not at all. I'm going to keep learning."],
      options: ["No, I'm not. I'm going to keep learning.", "Yes, I'm not. I'm going to keep learning.", "No, I am. I'm going to keep learning."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "A plan with a study partner", te: "study partner తో ప్లాన్" },
    scene: {
      en: "Swapna from the English club wants to be your study partner. You sit down together to make a plan.",
      te: "ఇంగ్లీష్ క్లబ్‌లోని స్వప్న గారు మీ study partner అవ్వాలనుకుంటున్నారు. ఇద్దరూ కూర్చుని ప్లాన్ వేసుకుంటున్నారు.",
    },
    partner: { en: "Swapna (a study partner)", te: "స్వప్న (study partner)" },
    skills: [
      { id: "plans", label: { en: "Talking about plans", te: "ప్లాన్ల గురించి చెప్పడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "So, what's your goal for the next twenty weeks?",
        te: "సరే, వచ్చే ఇరవై వారాలకి మీ లక్ష్యం ఏంటి?",
        hint: { en: "Tell her your main aim, in your own words.", te: "మీ ముఖ్య లక్ష్యం మీ సొంత మాటల్లో చెప్పండి." },
        replies: [
          { say: "My aim is to speak for two minutes without stopping.", good: true, skill: "plans" },
          { say: "I'm going to practice telling stories in English.", good: true, skill: "plans" },
          { say: "My aim is to speak for two minute without stopping.", good: false, skill: "plans", fixIt: "plural" },
        ],
      },
      {
        partner: "Good idea. How often shall we meet?",
        te: "మంచి ఆలోచన. ఎన్నిసార్లు కలుద్దాం?",
        hint: { en: "Suggest how many times a week, and on which days.", te: "వారానికి ఎన్నిసార్లు, ఏ రోజుల్లో అని సూచించండి." },
        replies: [
          { say: "Let's meet twice a week, on Tuesdays and Fridays.", good: true, skill: "plans" },
          { say: "Let's meet twice a week, in Tuesdays and Fridays.", good: false, skill: "plans", fixIt: "preposition" },
        ],
      },
      {
        partner: "Perfect. And what do you hope to do one day?",
        te: "బాగుంది. మరి ఏదో ఒక రోజు ఏం చేయాలని ఆశిస్తున్నారు?",
        hint: { en: "Share a dream for your English, from your own life.", te: "మీ ఇంగ్లీష్ గురించి ఒక కల, మీ సొంత జీవితం నుంచి చెప్పండి." },
        replies: [
          { say: "I hope to give a short speech at our colony function.", good: true, skill: "plans" },
          {
            say: "Why do you want to know? That's my own business.",
            good: false,
            skill: "polite",
            react: { en: "Sorry! I only wanted to help you plan.", te: "సారీ అండీ! ప్లాన్ వేయడంలో సాయం చేద్దామనే అడిగాను." },
          },
        ],
      },
      {
        partner: "That's a lovely dream. Keep it up, and you'll do it!",
        te: "చాలా మంచి కల. ఇలాగే కొనసాగించండి, తప్పకుండా సాధిస్తారు!",
        hint: { en: "Thank her, and say when you will see her next.", te: "థాంక్స్ చెప్పి, మళ్ళీ ఎప్పుడు కలుస్తారో చెప్పండి." },
        replies: [
          { say: "Thank you, Swapna. See you on Tuesday!", good: true, skill: "polite" },
          { say: "Thanks you, Swapna. See you on Tuesday!", good: false, skill: "polite" },
        ],
      },
    ],
  },
};
