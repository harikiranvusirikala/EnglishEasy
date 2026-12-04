import type { Lesson } from "../../types";

/** Week 118, Day 3 (CURRICULUM §6): tips and warnings — Make sure the oil is hot before you add the mustard seeds. The trick is to keep stirring so it doesn't stick. */
export const day: Lesson = {
  id: "teaching-others-make-sure-you",
  kind: "lesson",
  title: { en: "Make Sure You …", te: "… జాగ్రత్తగా చూసుకోండి" },
  subtitle: "Make sure …, Be careful not to …, The trick is to …",
  summary: {
    en: "Give tips and warnings while you teach: Make sure the oil is hot before you add the mustard seeds. The trick is to keep stirring.",
    te: "నేర్పించేటప్పుడు చిట్కాలు, జాగ్రత్తలు చెప్పడం నేర్చుకుందాం: Make sure the oil is hot before you add the mustard seeds. The trick is to keep stirring.",
  },
  seo: {
    title: "Giving Tips and Warnings in English for Telugu Speakers",
    description:
      "Say Make sure the oil is hot and The trick is to keep stirring. Give tips and warnings in English. Simple lessons for Telugu speakers.",
  },
  pattern: [
    { text: "Make sure", role: "action" },
    { text: "the oil is hot", role: "what" },
    { text: "before you add the mustard seeds", role: "when" },
  ],
  core: [
    { en: "Make sure the oil is hot before you add the mustard seeds.", te: "ఆవాలు వేసే ముందు నూనె బాగా కాగిందో లేదో చూసుకోండి.", extra: ["adding"] },
    { en: "The trick is to keep stirring so it doesn't stick.", te: "అడుగంటకుండా కలుపుతూ ఉండటమే అసలు కిటుకు.", extra: ["don't"] },
    { en: "Be careful not to touch the hot pan.", te: "వేడి బాణలిని ముట్టుకోకుండా జాగ్రత్తగా ఉండండి.", extra: ["don't"] },
    { en: "Make sure the dots are in straight rows.", te: "చుక్కలు సరిగ్గా వరుసల్లో ఉండేలా చూసుకోండి.", extra: ["is"] },
    { en: "Be careful not to smudge the lines when you move.", te: "మీరు కదిలేటప్పుడు గీతలు చెరిగిపోకుండా జాగ్రత్త.", extra: ["moving"] },
    { en: "The trick is to keep your hand steady and move slowly.", te: "చేయి కదలకుండా స్థిరంగా ఉంచి, మెల్లగా జరపడమే కిటుకు.", extra: ["keeping"] },
    { en: "If a line goes wrong, don't worry; just draw it again.", te: "గీత తప్పుగా వస్తే కంగారు పడకండి; మళ్ళీ గీయండి, అంతే.", extra: ["will"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Give someone one tip today about something you do well. Start with The trick is to …",
    te: "మీకు బాగా వచ్చిన ఒక పని గురించి ఈ రోజు ఎవరికైనా ఒక చిట్కా చెప్పండి. The trick is to … తో మొదలుపెట్టండి.",
  },
  words: [
    { en: "the trick is", te: "అసలు కిటుకు ఏంటంటే" },
    { en: "be careful not to", te: "… చేయకుండా జాగ్రత్తగా ఉండండి" },
    { en: "splutter", te: "చిటపటలాడటం (పోపులో ఆవాలు)" },
    { en: "steady", te: "కదలకుండా, స్థిరంగా" },
    { en: "smudge", te: "చెరిగిపోవడం, అలుక్కుపోవడం" },
  ],
  grammar: ["imperatives", "gerunds-infinitives", "should-must-have-to"],
  topics: ["food", "festivals", "neighbours"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Tips and warnings", te: "చిట్కాలు, జాగ్రత్తలు" },
      body: {
        en: "Use Make sure for what must happen, and Be careful not to for a danger. The trick is to gives the secret that makes it easy.",
        te: "తప్పకుండా జరగాల్సినదానికి Make sure, ప్రమాదానికి Be careful not to. పని సులువయ్యే కిటుకు చెప్పడానికి The trick is to.",
      },
      bridge: {
        te: ["ఆవాలు వేసే ముందు", "నూనె కాగిందో", "చూసుకోండి"],
        en: [
          { text: "Make sure", role: "action" },
          { text: "the oil is hot", role: "what" },
          { text: "before you add the mustard seeds", role: "when" },
        ],
      },
      examples: [
        { en: "Make sure the oil is hot before you add the mustard seeds.", te: "ఆవాలు వేసే ముందు నూనె బాగా కాగిందో లేదో చూసుకోండి." },
        { en: "The trick is to keep stirring so it doesn't stick.", te: "అడుగంటకుండా కలుపుతూ ఉండటమే అసలు కిటుకు." },
        { en: "Be careful not to touch the hot pan.", te: "వేడి బాణలిని ముట్టుకోకుండా జాగ్రత్తగా ఉండండి." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Make sure, be careful or the trick?", te: "Make sure, Be careful, The trick: ఏది?" },
      items: [
        {
          form: "Make sure …",
          useFor: { en: "Something must be right before the next step.", te: "తర్వాతి step ముందు ఇది సరిగ్గా ఉండాలి." },
          example: { en: "Make sure the dots are in straight rows.", te: "చుక్కలు సరిగ్గా వరుసల్లో ఉండేలా చూసుకోండి." },
        },
        {
          form: "Wait until …",
          useFor: { en: "Wait for a sign: a sound or a colour.", te: "ఒక గుర్తు కోసం ఆగండి: ఒక శబ్దం, ఒక రంగు." },
          example: { en: "Wait until the mustard seeds splutter.", te: "ఆవాలు చిటపటలాడే వరకు ఆగండి." },
        },
        {
          form: "Be careful not to …",
          useFor: { en: "A warning: something could go wrong or hurt.", te: "హెచ్చరిక: ఏదైనా పాడవ్వొచ్చు, దెబ్బ తగలొచ్చు." },
          example: { en: "Be careful not to smudge the lines when you move.", te: "మీరు కదిలేటప్పుడు గీతలు చెరిగిపోకుండా జాగ్రత్త." },
        },
        {
          form: "The trick is to …",
          useFor: { en: "The secret that makes the job easy.", te: "పనిని సులువు చేసే కిటుకు." },
          example: { en: "The trick is to keep your hand steady and move slowly.", te: "చేయి కదలకుండా స్థిరంగా ఉంచి, మెల్లగా జరపడమే కిటుకు." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      wrong: "Be careful don't touch the hot pan.",
      right: "Be careful not to touch the hot pan.",
      why: {
        en: "After be careful, English uses not to and a verb. Telugu ముట్టుకోకండి makes people say don't.",
        te: "be careful తర్వాత not to + verb వస్తుంది. తెలుగు 'ముట్టుకోకండి' వల్ల don't అనేస్తాం.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "be",
      wrong: "Make sure the oil hot before you add the mustard seeds.",
      right: "Make sure the oil is hot before you add the mustard seeds.",
      why: {
        en: "Hot describes the oil, so English needs is between them. Telugu నూనె వేడిగా needs no such word.",
        te: "hot నూనె గురించి చెప్తుంది, అందుకే మధ్యలో is కావాలి. తెలుగులో 'నూనె వేడిగా' అనడానికి అలాంటి పదం అక్కర్లేదు.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "be",
      prompt: {
        en: "Your friend is making the tempering for dal. Tell her what to check before she adds the mustard seeds.",
        te: "మీ స్నేహితురాలు పప్పుకి పోపు వేస్తున్నారు. ఆవాలు వేసే ముందు ఏం చూసుకోవాలో చెప్పండి.",
      },
      options: [
        "Make sure the oil is hot before you add the mustard seeds.",
        "Make sure the oil hot before you add the mustard seeds.",
        "Make sure the oil is hot before you will add the mustard seeds.",
      ],
      answer: 0,
      why: {
        en: "Oil needs is before hot. After before, English uses add, not will add, even for later.",
        te: "oil తర్వాత hot ముందు is కావాలి. before తర్వాత will రాదు, తర్వాత జరిగేదైనా add చాలు.",
      },
    },
    {
      id: "p2",
      type: "passage",
      kind: "recipe",
      heading: "Lemon Rice: Tips for Beginners",
      lines: [
        "You need two cups of cooked rice, one lemon and a little oil.",
        "Make sure the rice is cool, or it will turn soft and sticky.",
        "Heat two spoons of oil in a pan on a medium flame.",
        "Add the mustard seeds, and wait until they splutter.",
        "Then add peanuts, curry leaves, green chilli and a pinch of turmeric.",
        "Be careful not to burn the peanuts. Keep stirring.",
        "Switch off the stove, and mix in the rice and salt.",
        "The trick is to add the lemon juice at the very end.",
        "Lemon juice cooked on the stove can make the rice taste bitter.",
      ],
      questions: [
        {
          prompt: { en: "Why should the rice be cool?", te: "అన్నం ఎందుకు చల్లారి ఉండాలి?" },
          options: ["So that it doesn't turn sticky", "So that the lemon tastes sweet", "So that it cooks faster"],
          answer: 0,
          why: {
            en: "The second line says warm rice turns soft and sticky when you mix it.",
            te: "వేడి అన్నం కలిపితే మెత్తగా, ముద్దగా అవుతుందని రెండో లైన్‌లో ఉంది.",
          },
        },
        {
          prompt: { en: "When do you add the lemon juice?", te: "నిమ్మరసం ఎప్పుడు వేయాలి?" },
          options: ["At the very end, after the stove is off", "With the mustard seeds", "Before you cook the rice"],
          answer: 0,
          why: {
            en: "Lines seven and eight say switch off the stove first, and add it last.",
            te: "ముందు స్టవ్ ఆపేసి, అది చివర్లో వేయమని ఏడో, ఎనిమిదో లైన్లలో ఉంది.",
          },
        },
        {
          prompt: { en: "What does the recipe warn you about?", te: "ఈ recipe దేని గురించి హెచ్చరిస్తోంది?" },
          options: ["Burning the peanuts", "Adding too much salt", "Using cold oil"],
          answer: 0,
          why: {
            en: "The sixth line gives the warning and says to keep stirring all the time.",
            te: "ఆరో లైన్‌లో ఆ హెచ్చరిక ఉంది; ఎప్పుడూ కలుపుతూ ఉండమని కూడా ఉంది.",
          },
        },
      ],
    },
    {
      id: "p3",
      type: "fillBlank",
      fixIt: "he-she-s",
      sentence: "The trick is to keep stirring so it ___ stick.",
      te: "అడుగంటకుండా కలుపుతూ ఉండటమే అసలు కిటుకు.",
      options: ["doesn't", "don't", "isn't"],
      answer: 0,
      why: {
        en: "It is one thing, like he or she, so it takes doesn't; don't is for I, you, we and they.",
        te: "it ఒక్క వస్తువు (he, she లాగా), అందుకే doesn't; don't అనేది I, you, we, they కి.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      sentence: "Be careful don't smudge the lines when you move.",
      wrongIndex: 2,
      fix: "Be careful not to smudge the lines when you move.",
      why: {
        en: "After be careful, use not to and a verb; don't starts a new order of its own.",
        te: "be careful తర్వాత not to + verb వాడాలి; don't అయితే వేరే ఆజ్ఞ లాగా వినిపిస్తుంది.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      situation: {
        en: "Swapna is drawing a muggu. Warn her not to smudge the lines when she moves.",
        te: "స్వప్న గారు ముగ్గు వేస్తున్నారు. కదిలేటప్పుడు గీతలు చెరిగిపోకుండా చూసుకోమని హెచ్చరించండి.",
      },
      expected: ["Be careful not to smudge the lines when you move.", "Be careful not to smudge the lines.", "Careful, don't smudge the lines."],
      options: ["Be careful not to smudge the lines when you move.", "Be careful don't smudge the lines when you move.", "Don't spoil my lines with your big feet!"],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "plural",
      situation: {
        en: "Swapna asks how many dots to put. Tell her: nine rows, with nine dots in each.",
        te: "ఎన్ని చుక్కలు పెట్టాలని స్వప్న గారు అడుగుతున్నారు. తొమ్మిది వరుసలు, ఒక్కో వరుసలో తొమ్మిది చుక్కలు అని చెప్పండి.",
      },
      expected: ["Put nine rows of nine dots each.", "Nine rows, with nine dots in each row.", "Make nine rows of nine dots."],
      options: ["Put nine rows of nine dots each.", "Put nine row of nine dot each.", "Put nine rows of nine dot each."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "A muggu for Sankranti", te: "సంక్రాంతి ముగ్గు" },
    scene: {
      en: "It is the morning before Sankranti. Your young neighbour Swapna wants to learn to draw a muggu in front of her door.",
      te: "సంక్రాంతి ముందు రోజు పొద్దున. పక్కింటి స్వప్న గారు తమ ఇంటి ముందు ముగ్గు వేయడం నేర్చుకోవాలనుకుంటున్నారు.",
    },
    partner: { en: "Swapna (a young neighbour)", te: "స్వప్న (పక్కింటి అమ్మాయి)" },
    skills: [
      { id: "tips", label: { en: "Tips and warnings", te: "చిట్కాలు, జాగ్రత్తలు" } },
      { id: "polite", label: { en: "Teaching kindly", te: "ఓపికగా నేర్పించడం" } },
    ],
    turns: [
      {
        partner: "Good morning! Can you teach me a simple muggu for tomorrow?",
        te: "గుడ్ మార్నింగ్! రేపటికి ఒక చిన్న ముగ్గు నేర్పిస్తారా?",
        hint: { en: "Say yes happily, and tell her to start with the dots in straight rows.", te: "సంతోషంగా సరే అని, ముందు చుక్కల్ని సరైన వరుసల్లో పెట్టమని చెప్పండి." },
        replies: [
          { say: "Of course! First, put the dots in straight rows.", good: true, skill: "tips" },
          { say: "Of course! First, put the dots on straight rows.", good: false, skill: "tips", fixIt: "preposition" },
        ],
      },
      {
        partner: "Like this? My lines keep going crooked.",
        te: "ఇలానా? నా గీతలు వంకరగా వస్తున్నాయి.",
        hint: { en: "Tell her the trick for straight lines.", te: "గీతలు సరిగ్గా రావడానికి కిటుకు చెప్పండి." },
        replies: [
          { say: "The trick is to keep your hand steady and move slowly.", good: true, skill: "tips" },
          {
            say: "Crooked lines? Even a child can draw better!",
            good: false,
            skill: "polite",
            react: { en: "Oh! I'm only learning, you know.", te: "అయ్యో! నేను ఇప్పుడే నేర్చుకుంటున్నానండీ." },
          },
        ],
      },
      {
        partner: "Oh, that's better! Can I step in to finish the middle?",
        te: "ఓ, ఇప్పుడు బాగుంది! మధ్య భాగం పూర్తి చేయడానికి లోపలికి అడుగు పెట్టొచ్చా?",
        hint: { en: "Say yes, but warn her about the lines.", te: "సరే అని చెప్పి, గీతల గురించి హెచ్చరించండి." },
        replies: [
          { say: "Yes, but be careful not to smudge the lines.", good: true, skill: "tips" },
          { say: "Yes, but be careful don't smudge the lines.", good: false, skill: "tips" },
        ],
      },
      {
        partner: "Done! It's my first muggu. Does it look nice?",
        te: "అయిపోయింది! ఇది నా మొదటి ముగ్గు. బాగుందా?",
        hint: { en: "Praise her work, and wish her a happy Sankranti.", te: "ఆవిడ ముగ్గుని మెచ్చుకుని, సంక్రాంతి శుభాకాంక్షలు చెప్పండి." },
        replies: [
          { say: "It looks beautiful! Happy Sankranti, Swapna.", good: true, skill: "polite" },
          { say: "It look beautiful! Happy Sankranti, Swapna.", good: false, skill: "polite", fixIt: "he-she-s" },
        ],
      },
    ],
  },
};
