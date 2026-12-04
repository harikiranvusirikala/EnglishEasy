import type { Lesson } from "../../types";

/** Week 85, Day 1 (CURRICULUM §6): in case + present for being prepared — Take an umbrella in case it rains. */
export const day: Lesson = {
  id: "just-in-case-take-an-umbrella",
  kind: "lesson",
  title: { en: "Take It Just in Case", te: "ఎందుకైనా మంచిది, తీసుకెళ్ళండి" },
  subtitle: "in case it rains",
  summary: {
    en: "Learn to get ready for what might happen: Take an umbrella in case it rains. I always carry a copy of my Aadhaar in case I need it.",
    te: "జరగొచ్చు అనుకున్నదానికి ముందే సిద్ధం అవ్వడం నేర్చుకుందాం: Take an umbrella in case it rains. I always carry a copy of my Aadhaar in case I need it.",
  },
  seo: {
    title: "In Case for Being Prepared in English for Telugu Speakers",
    description:
      "Say Take an umbrella in case it rains and I carry a copy of my Aadhaar in case I need it. Simple lessons for Telugu speakers.",
  },
  pattern: [
    { text: "Take", role: "action" },
    { text: "an umbrella", role: "what" },
    { text: "in case it rains.", role: "when" },
  ],
  core: [
    { en: "Take an umbrella in case it rains.", te: "వర్షం పడుతుందేమో, గొడుగు తీసుకెళ్ళండి.", extra: ["will"] },
    { en: "I always carry a copy of my Aadhaar in case I need it.", te: "అవసరం వస్తుందేమో అని, నేను ఎప్పుడూ నా ఆధార్ కాపీ దగ్గర ఉంచుకుంటాను.", extra: ["am"] },
    { en: "Keep some cash in case the ATM isn't working.", te: "ATM పని చేయదేమో, కొంచెం cash దగ్గర ఉంచుకోండి.", extra: ["won't"] },
    { en: "Pack a sweater in case it gets cold at night.", te: "రాత్రి చలిగా ఉంటుందేమో, బ్యాగ్‌లో ఒక sweater పెట్టుకోండి.", extra: ["get"] },
    { en: "Let's leave early in case there's traffic.", te: "ట్రాఫిక్ ఉంటుందేమో, తొందరగా బయలుదేరుదాం.", extra: ["will"] },
    { en: "Write your phone number on the bag in case it gets lost.", te: "బ్యాగ్ పోతుందేమో, దాని మీద మీ phone నంబర్ రాయండి.", extra: ["will"] },
    { en: "We should book the rooms early in case the hotel gets full.", te: "హోటల్ నిండిపోతుందేమో, రూములు ముందే బుక్ చేసుకోవాలి.", extra: ["will"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Before you go out today, check your bag. Add one thing as a precaution, and say why aloud: I'm taking this in case …",
    te: "ఈ రోజు బయటికి వెళ్ళే ముందు మీ బ్యాగ్ చూసుకోండి. ముందు జాగ్రత్తగా ఒక వస్తువు పెట్టుకుని, ఎందుకో గట్టిగా చెప్పండి: I'm taking this in case …",
  },
  words: [
    { en: "be prepared", te: "సిద్ధంగా ఉండటం" },
    { en: "precaution", te: "ముందు జాగ్రత్త" },
    { en: "on the safe side", te: "ఎందుకైనా మంచిదని" },
    { en: "travel sickness", te: "ప్రయాణంలో వాంతి వచ్చినట్టు ఉండటం" },
    { en: "warm clothes", te: "చలి బట్టలు, ఉన్ని బట్టలు" },
  ],
  grammar: ["conditionals", "imperatives", "should-must-have-to"],
  topics: ["travel", "weather"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "In case: ready before it happens", te: "In case: జరగకముందే సిద్ధం" },
      body: {
        en: "In case means because it might happen. You get ready now, before the problem. After in case, use the present: in case it rains.",
        te: "In case అంటే 'జరుగుతుందేమో అని'. సమస్య రాకముందే ఇప్పుడే సిద్ధం అవుతాం. in case తర్వాత present వాడాలి: in case it rains.",
      },
      bridge: {
        te: ["వర్షం పడుతుందేమో,", "గొడుగు", "తీసుకెళ్ళండి"],
        en: [
          { text: "Take", role: "action" },
          { text: "an umbrella", role: "what" },
          { text: "in case it rains.", role: "when" },
        ],
      },
      examples: [
        { en: "Take an umbrella in case it rains.", te: "వర్షం పడుతుందేమో, గొడుగు తీసుకెళ్ళండి." },
        { en: "I always carry a copy of my Aadhaar in case I need it.", te: "అవసరం వస్తుందేమో అని, నేను ఎప్పుడూ నా ఆధార్ కాపీ దగ్గర ఉంచుకుంటాను." },
        { en: "Keep some cash in case the ATM isn't working.", te: "ATM పని చేయదేమో, కొంచెం cash దగ్గర ఉంచుకోండి." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Ways to say it", te: "చెప్పే పద్ధతులు" },
      items: [
        {
          form: "… in case + the reason",
          useFor: { en: "Say why you get ready now.", te: "ఇప్పుడే ఎందుకు సిద్ధం అవుతున్నారో చెప్పడానికి." },
          example: { en: "Take an umbrella in case it rains.", te: "వర్షం పడుతుందేమో, గొడుగు తీసుకెళ్ళండి." },
        },
        {
          form: "I always … in case …",
          useFor: { en: "A habit that keeps you ready.", te: "మిమ్మల్ని ఎప్పుడూ సిద్ధంగా ఉంచే అలవాటు." },
          example: { en: "I always carry a copy of my Aadhaar in case I need it.", te: "అవసరం వస్తుందేమో అని, నేను ఎప్పుడూ నా ఆధార్ కాపీ దగ్గర ఉంచుకుంటాను." },
        },
        {
          form: "…, just in case.",
          useFor: { en: "At the end, when the reason is clear.", te: "కారణం అందరికీ తెలిసినప్పుడు, వాక్యం చివర." },
          example: { en: "Take some snacks for the train, just in case.", te: "ఎందుకైనా మంచిది, రైలు కోసం కొంచెం snacks తీసుకెళ్ళండి." },
        },
        {
          form: "…, to be on the safe side.",
          useFor: { en: "Another way to say just in case.", te: "just in case కి ఇంకో మాట." },
          example: { en: "Carry a little extra money, to be on the safe side.", te: "ఎందుకైనా మంచిదని, కొంచెం ఎక్కువ డబ్బు దగ్గర పెట్టుకోండి." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      wrong: "Take an umbrella in case it will rain.",
      right: "Take an umbrella in case it rains.",
      why: {
        en: "After in case, English uses the present, even for later. Telugu పడుతుందేమో sounds like the future, but there is no will.",
        te: "in case తర్వాత present వాడాలి, తర్వాత జరిగేదైనా సరే. తెలుగు 'పడుతుందేమో' future లా వినిపించినా, will రాదు.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "state-ing",
      wrong: "I am always carrying a copy of my Aadhaar.",
      right: "I always carry a copy of my Aadhaar.",
      why: {
        en: "A habit takes the simple present; am carrying means only right now.",
        te: "అలవాటుకి simple present; am carrying అంటే ఇప్పుడు ఈ క్షణం మాత్రమే.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "article",
      prompt: {
        en: "Your friend is going to the market. The sky is dark. Give her some advice.",
        te: "మీ స్నేహితురాలు మార్కెట్‌కి వెళ్తున్నారు. ఆకాశం మబ్బుగా ఉంది. ఆవిడకి ఒక సలహా ఇవ్వండి.",
      },
      options: ["Take an umbrella in case it rains.", "Take umbrella in case it rains.", "Take an umbrella in case it will rain."],
      answer: 0,
      why: {
        en: "One umbrella needs an before it, and in case takes the present, never will.",
        te: "ఒక గొడుగు కాబట్టి ముందు an కావాలి; in case తర్వాత present, will రాదు.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "Pack a sweater in case it ___ cold at night.",
      te: "రాత్రి చలిగా ఉంటుందేమో, బ్యాగ్‌లో ఒక sweater పెట్టుకోండి.",
      options: ["gets", "will get", "get"],
      answer: 0,
      why: {
        en: "After in case, use the present; it is one thing, so the verb takes s.",
        te: "in case తర్వాత present వాడాలి; it ఒక్కటే కాబట్టి verb కి s.",
      },
    },
    {
      id: "p3",
      type: "choose",
      prompt: {
        en: "Sita says: I'll carry my tablets in case the train is late. What does she mean?",
        te: "సీత గారు I'll carry my tablets in case the train is late అన్నారు. ఆవిడ ఉద్దేశం ఏంటి?",
      },
      options: [
        "She'll have them with her, ready for a delay.",
        "She'll carry them only after the train is late.",
        "The train is already late, so she is carrying them.",
      ],
      answer: 0,
      why: {
        en: "In case is a precaution: she gets ready before she knows about any delay.",
        te: "In case అంటే ముందు జాగ్రత్త: రైలు ఆలస్యం అవుతుందో లేదో తెలీకముందే ఆవిడ సిద్ధం అవుతున్నారు.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "he-she-s",
      sentence: "Ramesh always carry a torch in case the power goes.",
      wrongIndex: 2,
      fix: "Ramesh always carries a torch in case the power goes.",
      why: {
        en: "One person, like he, takes s on the verb, so carry becomes carries.",
        te: "ఒక్కరైతే (he లాగా) verb కి s చేర్చాలి; carry, carries అవుతుంది.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "article",
      situation: {
        en: "Your friend Fatima is going to Araku. It can get cold there at night. Advise her.",
        te: "మీ స్నేహితురాలు ఫాతిమా గారు అరకు వెళ్తున్నారు. అక్కడ రాత్రి చలిగా ఉండొచ్చు. ఆవిడకి సలహా ఇవ్వండి.",
      },
      expected: ["Take a sweater in case it gets cold at night.", "Take some warm clothes in case it gets cold.", "Take warm clothes, just in case."],
      options: ["Take a sweater in case it gets cold at night.", "Take a sweater in case it will get cold at night.", "Take sweater in case it gets cold at night."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "state-ing",
      situation: {
        en: "A neighbour asks why you always have a copy of your Aadhaar in your bag. Explain.",
        te: "మీ బ్యాగ్‌లో ఎప్పుడూ ఆధార్ కాపీ ఎందుకు ఉంటుందని పక్కింటివారు అడిగారు. కారణం చెప్పండి.",
      },
      expected: ["I always carry it in case I need it.", "I carry a copy in case I need it.", "Just in case I need it."],
      options: ["I always carry it in case I need it.", "I am always carrying it in case I need it.", "I always carry it in case I will need it."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Packing for Araku", te: "అరకు ప్రయాణానికి సర్దుకోవడం" },
    scene: {
      en: "You and your friend Ramesh are going to Araku by train tomorrow. He calls you while he is packing.",
      te: "మీరు, మీ స్నేహితుడు రమేష్ గారు రేపు రైల్లో అరకు వెళ్తున్నారు. బ్యాగ్ సర్దుతూ ఆయన మీకు ఫోన్ చేశారు.",
    },
    partner: { en: "Ramesh (a friend)", te: "రమేష్ (స్నేహితుడు)" },
    voice: "b",
    skills: [
      { id: "incase", label: { en: "Saying in case", te: "in case వాడటం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Hello! I'm packing for tomorrow. Do I really need a sweater? It's so hot here.",
        te: "హలో! రేపటి కోసం బ్యాగ్ సర్దుతున్నాను. sweater నిజంగా అవసరమా? ఇక్కడ చాలా ఎండగా ఉంది.",
        hint: { en: "Say yes, and give the reason: the nights there can be cold.", te: "అవును అని చెప్పి, కారణం చెప్పండి: అక్కడ రాత్రులు చలిగా ఉండొచ్చు." },
        replies: [
          { say: "Yes, take one in case it gets cold at night.", good: true, skill: "incase" },
          { say: "Yes, take one in case it will get cold at night.", good: false, skill: "incase" },
        ],
      },
      {
        partner: "Okay. My cousin says we should be prepared for the ghat road. It has so many bends.",
        te: "సరే. ఘాట్ రోడ్డుకి సిద్ధంగా ఉండాలని మా కజిన్ చెప్పారు. చాలా మలుపులు ఉంటాయట.",
        hint: { en: "Suggest his travel sickness tablets, as a precaution.", te: "ముందు జాగ్రత్తగా travel sickness tablets తీసుకెళ్ళమని సలహా ఇవ్వండి." },
        replies: [
          { say: "Then carry your travel sickness tablets, just in case.", good: true, skill: "incase" },
          { say: "Then take your tablets with you, to be on the safe side.", good: true, skill: "incase" },
          {
            say: "Oh, you always feel sick on buses. You're so weak!",
            good: false,
            skill: "polite",
            react: { en: "Weak? Please, it's only the ghat road!", te: "బలహీనుడినా? అదేంటండీ, ఘాట్ రోడ్డు వల్ల అంతే!" },
          },
        ],
      },
      {
        partner: "Good idea. Should I take any documents?",
        te: "మంచి ఆలోచన. ఏమైనా documents తీసుకెళ్ళాలా?",
        hint: { en: "Say what you always carry, and tell him to do the same.", te: "మీరు ఎప్పుడూ ఏం దగ్గర పెట్టుకుంటారో చెప్పి, ఆయన్నీ అలాగే చేయమనండి." },
        replies: [
          { say: "I always carry a copy of my Aadhaar. You should too.", good: true, skill: "incase" },
          { say: "I am always carrying a copy of my Aadhaar. You should too.", good: false, skill: "incase", fixIt: "state-ing" },
        ],
      },
      {
        partner: "Done! See you at the station at six tomorrow.",
        te: "అయిపోయింది! రేపు ఆరింటికి స్టేషన్‌లో కలుద్దాం.",
        hint: { en: "Agree, and say you will start early because the roads may be busy.", te: "ఒప్పుకుని, రోడ్లు రద్దీగా ఉండొచ్చు కాబట్టి తొందరగా బయలుదేరతానని చెప్పండి." },
        replies: [
          { say: "See you at six. I'll leave early in case there's traffic.", good: true, skill: "incase" },
          { say: "See you at six. I'll leave early in case there will be traffic.", good: false, skill: "incase" },
        ],
      },
    ],
  },
};
