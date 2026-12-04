import type { Lesson } from "../../types";

/** Week 116, Day 2 (CURRICULUM §6): What worked for me was …; In my experience … — sharing what helped you with a new walker. */
export const day: Lesson = {
  id: "sharing-experience-what-worked",
  kind: "lesson",
  title: { en: "What Worked for Me", te: "నాకు పనికొచ్చింది" },
  subtitle: "What worked for me was … In my experience …",
  summary: {
    en: "Share what helped you, without giving orders: What worked for me was walking every morning. In my experience, it's better to ask than to guess.",
    te: "ఆజ్ఞాపించకుండా, మీకు ఏది సాయపడిందో చెప్పడం నేర్చుకుందాం: What worked for me was walking every morning. In my experience, it's better to ask than to guess.",
  },
  seo: {
    title: "What Worked for Me and In My Experience in English for Telugu Speakers",
    description:
      "Say What worked for me was walking every morning. Simple lessons for Telugu speakers on sharing advice from experience.",
  },
  pattern: [
    { text: "What worked for me", role: "who" },
    { text: "was", role: "action" },
    { text: "walking every morning", role: "what" },
  ],
  core: [
    { en: "What worked for me was walking every morning.", te: "నాకు పనికొచ్చింది రోజూ పొద్దున నడవడం.", extra: ["walk"] },
    { en: "In my experience, it's better to ask than to guess.", te: "నా అనుభవంలో, ఊహించుకోవడం కంటే అడగడమే మంచిది.", extra: ["guessing"] },
    { en: "What worked for me was less salt and more vegetables.", te: "నాకు పనికొచ్చింది ఉప్పు తగ్గించి, కూరగాయలు ఎక్కువ తినడం.", extra: ["fewer"] },
    { en: "In my experience, starting small is the best way.", te: "నా అనుభవంలో, చిన్నగా మొదలుపెట్టడమే మంచి పద్ధతి.", extra: ["start"] },
    { en: "I walked every morning, rain or shine.", te: "వాన పడినా, ఎండ కాసినా, రోజూ పొద్దున నడిచాను.", extra: ["walk"] },
    { en: "It took me three months to see a change.", te: "తేడా కనిపించడానికి నాకు మూడు నెలలు పట్టింది.", extra: ["month"] },
    { en: "Keep at it, and don't give up after a week.", te: "అలాగే కొనసాగించండి, ఒక్క వారానికే వదిలేయకండి.", extra: ["giving"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Tell a friend or a neighbour one thing that worked for you, starting with What worked for me was.",
    te: "ఒక స్నేహితులకో, పక్కింటివాళ్ళకో మీకు పనికొచ్చిన ఒక విషయం What worked for me was తో మొదలుపెట్టి చెప్పండి.",
  },
  words: [
    { en: "what worked for me", te: "నాకు పనికొచ్చింది" },
    { en: "in my experience", te: "నా అనుభవంలో" },
    { en: "rain or shine", te: "వాన పడినా, ఎండ కాసినా" },
    { en: "start small", te: "చిన్నగా మొదలుపెట్టడం" },
    { en: "keep at it", te: "ఆపకుండా కొనసాగించడం" },
  ],
  grammar: ["gerunds-infinitives", "past-simple", "should-must-have-to"],
  topics: ["health", "people", "neighbours"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Share what helped you", te: "మీకు ఏది పనికొచ్చిందో చెప్పండి" },
      body: {
        en: "To give advice without orders, talk about yourself: What worked for me was walking. In my experience, it's better to ask. Then the listener chooses.",
        te: "ఆజ్ఞాపించకుండా సలహా ఇవ్వాలంటే మీ గురించే చెప్పండి: What worked for me was …, In my experience, … . నిర్ణయం వినేవాళ్ళదే.",
      },
      bridge: {
        te: ["నాకు పనికొచ్చింది", "రోజూ పొద్దున నడవడం"],
        en: [
          { text: "What worked for me", role: "who" },
          { text: "was", role: "action" },
          { text: "walking every morning", role: "what" },
        ],
      },
      examples: [
        { en: "What worked for me was walking every morning.", te: "నాకు పనికొచ్చింది రోజూ పొద్దున నడవడం." },
        { en: "In my experience, it's better to ask than to guess.", te: "నా అనుభవంలో, ఊహించుకోవడం కంటే అడగడమే మంచిది." },
        { en: "In my experience, starting small is the best way.", te: "నా అనుభవంలో, చిన్నగా మొదలుపెట్టడమే మంచి పద్ధతి." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Which opener?", te: "ఎలా మొదలుపెట్టాలి?" },
      items: [
        {
          form: "What worked for me was + -ing",
          useFor: { en: "One thing that helped you.", te: "మీకు సాయపడిన ఒక పని." },
          example: { en: "What worked for me was walking every morning.", te: "నాకు పనికొచ్చింది రోజూ పొద్దున నడవడం." },
        },
        {
          form: "In my experience, …",
          useFor: { en: "A lesson from many years of life.", te: "చాలా ఏళ్ళ అనుభవంతో తెలిసిన విషయం." },
          example: { en: "In my experience, it's better to ask than to guess.", te: "నా అనుభవంలో, ఊహించుకోవడం కంటే అడగడమే మంచిది." },
        },
        {
          form: "It took me … to …",
          useFor: { en: "How long something took you.", te: "ఏదైనా జరగడానికి మీకు ఎంత కాలం పట్టిందో." },
          example: { en: "It took me three months to see a change.", te: "తేడా కనిపించడానికి నాకు మూడు నెలలు పట్టింది." },
        },
        {
          form: "Keep at it.",
          useFor: { en: "To encourage someone not to stop.", te: "ఆపకుండా కొనసాగించమని ప్రోత్సహించడానికి." },
          example: { en: "Keep at it, and don't give up after a week.", te: "అలాగే కొనసాగించండి, ఒక్క వారానికే వదిలేయకండి." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "state-ing",
      wrong: "I am liking the morning walk very much.",
      right: "I like the morning walk very much.",
      why: {
        en: "Like is a feeling, not an action, so it does not take -ing here.",
        te: "like ఒక ఇష్టం, చేసే పని కాదు; అందుకే ఇక్కడ -ing రాదు.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      wrong: "What worked for me was walk every morning.",
      right: "What worked for me was walking every morning.",
      why: {
        en: "After What worked for me was, the action takes -ing, like walking or eating.",
        te: "What worked for me was తర్వాత verb కి -ing చేర్చాలి: walking, eating లాగా.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "A new walker asks how you brought your sugar down. Share what helped you.",
        te: "కొత్తగా వచ్చిన వాకర్ మీ sugar ఎలా తగ్గిందని అడిగారు. మీకు ఏది సాయపడిందో చెప్పండి.",
      },
      options: [
        "What worked for me was walking every evening.",
        "What worked for me was walk every evening.",
        "You must walk every evening. That's all.",
      ],
      answer: 0,
      why: {
        en: "Talking about yourself sounds kind, not bossy, and after was the action takes -ing.",
        te: "మీ గురించి చెప్తే ఆజ్ఞలా కాకుండా మర్యాదగా ఉంటుంది; was తర్వాత verb కి -ing.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      fixIt: "plural",
      sentence: "I lost four ___ in six months.",
      te: "ఆరు నెలల్లో నాలుగు కిలోలు తగ్గాను.",
      options: ["kilos", "kilo", "kilogram"],
      answer: 0,
      why: {
        en: "After four, the word takes s; Telugu says నాలుగు కిలో, but English needs kilos.",
        te: "four తర్వాత s కావాలి; తెలుగులో 'నాలుగు కిలో' అన్నా, ఇంగ్లీష్‌లో kilos అనాలి.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "he-she-s",
      prompt: {
        en: "Tell the new walker that your friend Prasad comes with you every day.",
        te: "మీ స్నేహితుడు ప్రసాద్ గారు రోజూ మీతో కలిసి నడుస్తారని కొత్త వాకర్‌కి చెప్పండి.",
      },
      options: [
        "My friend Prasad walks with me every day.",
        "My friend Prasad walk with me every day.",
        "My friend Prasad walking with me every day.",
      ],
      answer: 0,
      why: {
        en: "One person, like he, takes s in the present; walking alone is not a full verb.",
        te: "ఒక్కరైతే (he లాగా) present లో verb కి s; ఒట్టి walking పూర్తి verb కాదు.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      sentence: "What worked for me was eat less rice at night.",
      wrongIndex: 5,
      fix: "What worked for me was eating less rice at night.",
      why: {
        en: "After What worked for me was, the verb needs -ing, so eat becomes eating.",
        te: "What worked for me was తర్వాత verb కి -ing కావాలి; eat కాదు, eating.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      situation: {
        en: "A new member says she can't walk for a whole hour. Tell her what worked for you: ten minutes a day at first.",
        te: "కొత్తగా చేరినావిడ గంటసేపు నడవలేనని అంటున్నారు. మీకు ఏది పనికొచ్చిందో చెప్పండి: మొదట్లో రోజుకి పది నిమిషాలు.",
      },
      expected: [
        "What worked for me was ten minutes a day at first.",
        "What worked for me was walking ten minutes a day.",
        "Start small. Ten minutes a day is enough at first.",
      ],
      options: [
        "What worked for me was ten minutes a day at first.",
        "What worked for me was ten minute a day at first.",
        "Walk one hour daily. Otherwise there is no use.",
      ],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "plural",
      situation: {
        en: "She asks if the rainy season stopped you. Say you walked every morning in any weather.",
        te: "వానాకాలంలో నడక ఆగిపోయిందా అని ఆవిడ అడిగారు. ఏ వాతావరణంలోనైనా రోజూ పొద్దున నడిచారని చెప్పండి.",
      },
      expected: ["I walked every morning, rain or shine.", "I walked every day, rain or shine.", "Rain or shine, I walked every morning."],
      options: ["I walked every morning, rain or shine.", "I walked every mornings, rain or shine.", "In the rain, nobody walks. I stayed home."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "A new member of the walking group", te: "వాకింగ్ గ్రూప్‌లో కొత్తవారు" },
    scene: {
      en: "It is early morning at the colony park. Geetha has just moved to your colony and joined your walking group. She walks next to you.",
      te: "పొద్దున్నే కాలనీ పార్క్‌లో ఉన్నారు. గీత గారు ఈ మధ్యే మీ కాలనీకి వచ్చి, మీ వాకింగ్ గ్రూప్‌లో చేరారు. ఆవిడ మీ పక్కనే నడుస్తున్నారు.",
    },
    partner: { en: "Geetha (a new walker)", te: "గీత (కొత్త వాకర్)" },
    skills: [
      { id: "share", label: { en: "Sharing what worked", te: "మీకు పనికొచ్చింది చెప్పడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Good morning! I'm Geetha. It's my first day with the group.",
        te: "గుడ్ మార్నింగ్! నేను గీత. గ్రూప్‌తో ఇది నా మొదటి రోజు.",
        hint: { en: "Welcome her warmly, and give your name.", te: "ఆవిడకి ఆప్యాయంగా స్వాగతం చెప్పి, మీ పేరు చెప్పండి." },
        replies: [
          { say: "Welcome, Geetha! I'm Sai. Nice to meet you.", good: true, skill: "polite" },
          { say: "Myself Sai. Welcome to the group.", good: false, skill: "polite", fixIt: "indian-english" },
        ],
      },
      {
        partner: "The doctor says I must walk, but I get tired after ten minutes.",
        te: "నడవాలని డాక్టర్ చెప్పారు, కానీ పది నిమిషాలకే అలిసిపోతున్నాను.",
        hint: { en: "Share what helped you when you began.", te: "మీరు మొదలుపెట్టినప్పుడు మీకు ఏది సాయపడిందో చెప్పండి." },
        replies: [
          { say: "In my experience, starting small is best. I began with ten minutes.", good: true, skill: "share" },
          {
            say: "Ten minutes? That's nothing! You're just lazy.",
            good: false,
            skill: "polite",
            react: { en: "Oh. I'm trying my best, you know.", te: "అయ్యో. నా వంతు ప్రయత్నం చేస్తున్నానండీ." },
          },
        ],
      },
      {
        partner: "Really? Did you find it hard at first?",
        te: "నిజమా? మొదట్లో మీకూ కష్టంగా అనిపించిందా?",
        hint: { en: "Say yes, and say how long it took you to feel better.", te: "అవును అని చెప్పి, మీకు నయం అనిపించడానికి ఎంత కాలం పట్టిందో చెప్పండి." },
        replies: [
          { say: "Yes, very hard. It took me three months to feel better.", good: true, skill: "share" },
          { say: "Yes, very hard. It took me three month to feel better.", good: false, skill: "share", fixIt: "plural" },
        ],
      },
      {
        partner: "And what about the rainy season? Do you still walk?",
        te: "మరి వానాకాలంలో? అప్పుడు కూడా నడుస్తారా?",
        hint: { en: "Say you never miss a day, whatever the weather, and say where you walk on wet days.", te: "వాతావరణం ఎలా ఉన్నా ఒక్క రోజు కూడా మానరని చెప్పి, వాన రోజుల్లో ఎక్కడ నడుస్తారో చెప్పండి." },
        replies: [
          { say: "Yes, rain or shine. On rainy days, I walk in the community hall.", good: true, skill: "share" },
          { say: "Yes, rain or shine. In rainy days, I walk in the community hall.", good: false, skill: "share", fixIt: "preposition" },
        ],
      },
      {
        partner: "That's very helpful. Thank you! I'll come again tomorrow.",
        te: "చాలా ఉపయోగపడింది. థాంక్స్! రేపు కూడా వస్తాను.",
        hint: { en: "Encourage her not to stop, and say goodbye.", te: "ఆపకుండా కొనసాగించమని ప్రోత్సహించి, బై చెప్పండి." },
        replies: [
          { say: "Keep at it, Geetha! See you tomorrow.", good: true, skill: "polite" },
          { say: "Good. Tomorrow come early, okay? Don't be late.", good: false, skill: "polite" },
        ],
      },
    ],
  },
};
