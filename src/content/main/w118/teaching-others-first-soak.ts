import type { Lesson } from "../../types";

/** Week 118, Day 1 (CURRICULUM §6): imperatives and sequence for teaching a recipe — First, wash the green gram and soak it for four hours. Then grind it with a little ginger and green chilli. */
export const day: Lesson = {
  id: "teaching-others-first-soak",
  kind: "lesson",
  title: { en: "First, Soak the Green Gram", te: "ముందు పెసలు నానబెట్టండి" },
  subtitle: "First, Then, Before you, When",
  summary: {
    en: "Teach a recipe one step at a time: First, wash the green gram and soak it for four hours. When the edges turn brown, flip it over.",
    te: "ఒక వంటని ఒక్కో step గా నేర్పించడం నేర్చుకుందాం: First, wash the green gram and soak it for four hours. When the edges turn brown, flip it over.",
  },
  seo: {
    title: "Teaching a Recipe Step by Step in English for Telugu Speakers",
    description:
      "Say First, soak the green gram and When the edges turn brown, flip it over. Teach a recipe in English. Simple lessons for Telugu speakers.",
  },
  pattern: [
    { text: "First,", role: "when" },
    { text: "soak", role: "action" },
    { text: "the green gram", role: "what" },
    { text: "for four hours", role: "when" },
  ],
  core: [
    { en: "First, wash the green gram and soak it for four hours.", te: "ముందు పెసలు కడిగి, నాలుగు గంటలు నానబెట్టండి.", extra: ["since"] },
    { en: "Then grind it with a little ginger and green chilli.", te: "తర్వాత కొంచెం అల్లం, పచ్చిమిర్చి వేసి రుబ్బండి.", extra: ["few"] },
    { en: "Heat the tawa on a medium flame before you pour the batter.", te: "పిండి వేసే ముందు, పెనాన్ని మీడియం మంట మీద వేడి చేయండి.", extra: ["pouring"] },
    { en: "Sprinkle some chopped onions and cumin on top.", te: "పైన కొంచెం తరిగిన ఉల్లిపాయలు, జీలకర్ర చల్లండి.", extra: ["the"] },
    { en: "When the edges turn brown, flip it over gently.", te: "అంచులు ఎర్రగా మారగానే, మెల్లగా తిరగేయండి.", extra: ["turns"] },
    { en: "Watch me do the first one, and then you try.", te: "మొదటిది నేను చేస్తాను, చూడండి; తర్వాత మీరు చేయండి.", extra: ["to"] },
    { en: "Don't make it too thick, or it won't cook inside.", te: "మరీ మందంగా వేయకండి, లేకపోతే లోపల ఉడకదు.", extra: ["will"] },
  ],
  key: [0, 2, 4, 5],
  tryToday: {
    en: "Teach someone one small kitchen job today, like making tea. Say each step aloud with First, Then and When.",
    te: "ఈ రోజు ఎవరికైనా ఒక చిన్న వంటింటి పని నేర్పించండి, టీ పెట్టడం లాంటిది. ప్రతి step ని First, Then, When తో గట్టిగా చెప్పండి.",
  },
  words: [
    { en: "flip", te: "తిరగేయడం" },
    { en: "sprinkle", te: "పైన చల్లడం" },
    { en: "ladle", te: "గరిటె" },
    { en: "cumin", te: "జీలకర్ర" },
    { en: "medium flame", te: "మీడియం మంట (మరీ ఎక్కువా కాదు, తక్కువా కాదు)" },
  ],
  grammar: ["imperatives", "connectors", "prepositions"],
  topics: ["food", "neighbours", "home"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Teaching a recipe, one step at a time", te: "వంట నేర్పించడం: ఒక్కో step గా" },
      body: {
        en: "When you teach, start each step with the action word: wash, grind, heat. Join the steps with First, Then and When, and stop after each one.",
        te: "నేర్పించేటప్పుడు ప్రతి step ని verb తో మొదలుపెట్టండి: wash, grind, heat. First, Then, When తో కలపండి, ఒక్కో step తర్వాత కాసేపు ఆగండి.",
      },
      bridge: {
        te: ["ముందు", "పెసలు", "నాలుగు గంటలు", "నానబెట్టండి"],
        en: [
          { text: "First,", role: "when" },
          { text: "soak", role: "action" },
          { text: "the green gram", role: "what" },
          { text: "for four hours", role: "when" },
        ],
      },
      examples: [
        { en: "First, wash the green gram and soak it for four hours.", te: "ముందు పెసలు కడిగి, నాలుగు గంటలు నానబెట్టండి." },
        { en: "Then grind it with a little ginger and green chilli.", te: "తర్వాత కొంచెం అల్లం, పచ్చిమిర్చి వేసి రుబ్బండి." },
        { en: "Heat the tawa on a medium flame before you pour the batter.", te: "పిండి వేసే ముందు, పెనాన్ని మీడియం మంట మీద వేడి చేయండి." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "First, Then, Before or When?", te: "First, Then, Before, When: ఏది ఎప్పుడు?" },
      items: [
        {
          form: "First, …",
          useFor: { en: "The very first step.", te: "మొట్టమొదటి step." },
          example: { en: "First, wash the green gram and soak it for four hours.", te: "ముందు పెసలు కడిగి, నాలుగు గంటలు నానబెట్టండి." },
        },
        {
          form: "Then …",
          useFor: { en: "The next step, after the one before.", te: "ముందు step అయ్యాక వచ్చే తర్వాతి step." },
          example: { en: "Then grind it with a little ginger and green chilli.", te: "తర్వాత కొంచెం అల్లం, పచ్చిమిర్చి వేసి రుబ్బండి." },
        },
        {
          form: "… before you …",
          useFor: { en: "A step that must be done earlier.", te: "ముందే చేయాల్సిన step." },
          example: { en: "Heat the tawa on a medium flame before you pour the batter.", te: "పిండి వేసే ముందు, పెనాన్ని మీడియం మంట మీద వేడి చేయండి." },
        },
        {
          form: "When …, …",
          useFor: { en: "A step that waits for a sign, like a colour.", te: "ఏదో ఒక గుర్తు (రంగు లాంటిది) కోసం ఆగి చేసే step." },
          example: { en: "When the edges turn brown, flip it over gently.", te: "అంచులు ఎర్రగా మారగానే, మెల్లగా తిరగేయండి." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "plural",
      wrong: "Add two cup of water to the batter.",
      right: "Add two cups of water to the batter.",
      why: {
        en: "After two or more, the thing you count takes s, even in a quick recipe.",
        te: "రెండు, అంతకంటే ఎక్కువ అయితే లెక్కపెట్టే వస్తువుకి s చేర్చాలి; వంట చెప్పేటప్పుడు కూడా.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "preposition",
      wrong: "Pour one ladle of batter on the middle of the tawa.",
      right: "Pour one ladle of batter in the middle of the tawa.",
      why: {
        en: "English says in the middle. Telugu మధ్యలో has no in or on, so people guess on.",
        te: "ఇంగ్లీష్‌లో in the middle అంటారు. తెలుగు 'మధ్యలో' లో in, on తేడా ఉండదు, అందుకే on అనేస్తాం.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "article",
      prompt: {
        en: "Mr Kumar has ground the batter. Tell him to heat the tawa first.",
        te: "కుమార్ గారు పిండి రుబ్బేశారు. ముందు పెనం వేడి చేయమని చెప్పండి.",
      },
      options: [
        "Heat the tawa on a medium flame before you pour the batter.",
        "Heat tawa on a medium flame before you pour the batter.",
        "Heat the tawa on a medium flame before you will pour the batter.",
      ],
      answer: 0,
      why: {
        en: "The tawa in front of you both takes the. After before, English uses pour, not will pour, even for later.",
        te: "ఇద్దరూ చూస్తున్న పెనం కాబట్టి the కావాలి. before తర్వాత will రాదు, తర్వాత జరిగేదైనా pour చాలు.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "When the edges ___ brown, flip it over gently.",
      te: "అంచులు ఎర్రగా మారగానే, మెల్లగా తిరగేయండి.",
      options: ["turn", "turns", "turning"],
      answer: 0,
      why: {
        en: "Edges are more than one, so the verb has no s; turns is only for one thing.",
        te: "అంచులు ఒకటి కంటే ఎక్కువ, అందుకే verb కి s రాదు; turns ఒక్కదానికే.",
      },
    },
    {
      id: "p3",
      type: "choose",
      prompt: {
        en: "Mr Kumar wants to try. Tell him kindly to watch you make the first one.",
        te: "కుమార్ గారు తాను చేస్తానంటున్నారు. మొదటిది మీరు చేస్తారని, చూడమని మర్యాదగా చెప్పండి.",
      },
      options: ["Watch me do the first one, and then you try.", "Watch me to do the first one, and then you try.", "Just watch. You'll only spoil the first one."],
      answer: 0,
      why: {
        en: "After watch me, use the plain verb with no to. Keep it kind, because he is learning.",
        te: "watch me తర్వాత to లేకుండా verb వాడాలి. ఆయన నేర్చుకుంటున్నారు, అందుకే మర్యాదగా చెప్పాలి.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "preposition",
      sentence: "Soak the green gram since four hours.",
      wrongIndex: 4,
      fix: "Soak the green gram for four hours.",
      why: {
        en: "For tells how long something lasts; since needs a starting time, like since morning.",
        te: "ఎంతసేపో చెప్పడానికి for; since కి మొదలైన టైమ్ కావాలి, since morning లాగా.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "plural",
      situation: {
        en: "Mr Kumar asks how long to soak the green gram. Tell him: four hours.",
        te: "పెసలు ఎంతసేపు నానబెట్టాలని కుమార్ గారు అడుగుతున్నారు. నాలుగు గంటలు అని చెప్పండి.",
      },
      expected: ["Soak it for four hours.", "Soak the green gram for four hours.", "For four hours."],
      options: ["Soak it for four hours.", "Soak it for four hour.", "Soak it since four hours."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      situation: {
        en: "Mr Kumar asks when to turn the pesarattu over. Tell him to flip it when the edges turn brown.",
        te: "పెసరట్టు ఎప్పుడు తిరగేయాలని కుమార్ గారు అడుగుతున్నారు. అంచులు ఎర్రగా మారగానే తిరగేయమని చెప్పండి.",
      },
      expected: ["Flip it when the edges turn brown.", "When the edges turn brown, flip it over.", "Wait until the edges turn brown, then flip it."],
      options: ["Flip it when the edges turn brown.", "Flip it when the edges turns brown.", "Flip it after the edges will turn brown."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Teaching Mr Kumar to make pesarattu", te: "కుమార్ గారికి పెసరట్టు నేర్పించడం" },
    scene: {
      en: "Your new neighbour Mr Kumar, from Patna in Bihar, loved your pesarattu. He has come to your kitchen to learn it.",
      te: "బీహార్‌లోని పాట్నా నుంచి వచ్చిన కొత్త పక్కింటి కుమార్ గారికి మీ పెసరట్టు చాలా నచ్చింది. నేర్చుకోవడానికి మీ వంటింటికి వచ్చారు.",
    },
    partner: { en: "Mr Kumar (a neighbour from Bihar)", te: "కుమార్ గారు (బీహార్ నుంచి వచ్చిన పక్కింటాయన)" },
    voice: "b",
    skills: [
      { id: "steps", label: { en: "Giving steps in order", te: "steps వరుసగా చెప్పడం" } },
      { id: "polite", label: { en: "Teaching kindly", te: "ఓపికగా నేర్పించడం" } },
    ],
    turns: [
      {
        partner: "Namaste! Thank you for teaching me. Where do we start?",
        te: "నమస్తే! నేర్పిస్తున్నందుకు థాంక్స్. ఎక్కడ మొదలుపెడదాం?",
        hint: { en: "Welcome him, and say you soaked the green gram in the morning.", te: "ఆయనకి స్వాగతం చెప్పి, పొద్దున్నే పెసలు నానబెట్టారని చెప్పండి." },
        replies: [
          { say: "You're welcome. I soaked the green gram this morning.", good: true, skill: "steps" },
          { say: "You're welcome. I soaked the green gram in this morning.", good: false, skill: "steps", fixIt: "preposition" },
        ],
      },
      {
        partner: "It looks soft now. What do I do next?",
        te: "ఇప్పుడు మెత్తగా ఉంది. తర్వాత ఏం చేయాలి?",
        hint: { en: "Give him the next step, and say what goes into the mixer with it.", te: "తర్వాతి step చెప్పి, దాంతో పాటు mixer లో ఏం వేయాలో చెప్పండి." },
        replies: [
          { say: "Now grind it with a little ginger and green chilli.", good: true, skill: "steps" },
          { say: "Now grind it with a few ginger and green chilli.", good: false, skill: "steps", fixIt: "plural" },
        ],
      },
      {
        partner: "Done! Shall I pour the batter on the tawa now?",
        te: "అయిపోయింది! ఇప్పుడు పెనం మీద పిండి వేయనా?",
        hint: { en: "Tell him to heat the tawa well first, and offer to make the first one while he watches.", te: "ముందు పెనం బాగా వేడి చేయమని చెప్పి, మొదటిది మీరు చేసి చూపిస్తానని అనండి." },
        replies: [
          { say: "Heat the tawa well first. Watch me do the first one.", good: true, skill: "steps" },
          {
            say: "No, no! Move aside. You'll spoil it.",
            good: false,
            skill: "polite",
            react: { en: "Oh! Sorry, I only wanted to learn.", te: "అయ్యో! సారీ అండీ, నేర్చుకుందామనే అడిగాను." },
          },
        ],
      },
      {
        partner: "Look, my first pesarattu! Thank you so much.",
        te: "చూడండి, నా మొదటి పెసరట్టు! చాలా థాంక్స్.",
        hint: { en: "Praise his first try, and ask him to make the next one.", te: "ఆయన మొదటి ప్రయత్నాన్ని మెచ్చుకుని, తర్వాతిది ఆయన్నే చేయమనండి." },
        replies: [
          { say: "It looks perfect! Now you make the next one.", good: true, skill: "polite" },
          { say: "It looks perfect! Now you make next one.", good: false, skill: "polite", fixIt: "article" },
        ],
      },
    ],
  },
};
