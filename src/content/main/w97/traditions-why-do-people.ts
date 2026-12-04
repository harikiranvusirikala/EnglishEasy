import type { Lesson } from "../../types";

/** Week 97, Day 3 (CURRICULUM §6): asking about customs respectfully; It's believed that, It's a way of — Why do people break a coconut before starting something new? It's believed to bring good luck. */
export const day: Lesson = {
  id: "traditions-why-do-people",
  kind: "lesson",
  title: { en: "Why Do People Do That?", te: "అలా ఎందుకు చేస్తారు?" },
  subtitle: "It's believed to, it's a way of",
  summary: {
    en: "Ask about a custom politely and explain it: Why do people break a coconut before starting something new? It's believed to bring good luck.",
    te: "ఒక ఆచారం గురించి మర్యాదగా అడగడం, వివరించడం నేర్చుకుందాం: Why do people break a coconut before starting something new? It's believed to bring good luck.",
  },
  seo: {
    title: "Asking About Customs in English for Telugu Speakers",
    description:
      "Ask Why do people break a coconut? and answer It's believed to bring good luck or It's a way of showing respect. Lessons for Telugu speakers.",
  },
  pattern: [
    { text: "It's", role: "who" },
    { text: "believed", role: "action" },
    { text: "to bring good luck", role: "what" },
  ],
  core: [
    { en: "It's a way of showing respect.", te: "అది గౌరవం చూపించే పద్ధతి.", extra: ["show"] },
    { en: "Why do people break a coconut before starting something new?", te: "కొత్త పని మొదలుపెట్టే ముందు కొబ్బరికాయ ఎందుకు కొడతారు?", extra: ["are"] },
    { en: "It's believed to bring good luck.", te: "అది శుభం కలిగిస్తుందని నమ్ముతారు.", extra: ["believing"] },
    { en: "May I ask why people remove their footwear here?", te: "ఇక్కడ చెప్పులు ఎందుకు విడుస్తారో అడగొచ్చా?", extra: ["do"] },
    { en: "Every guest is offered water and something sweet.", te: "ఇంటికి వచ్చిన ప్రతి అతిథికి మంచినీళ్ళు, ఏదైనా తీపి ఇస్తారు.", extra: ["offer"] },
    {
      en: "It's believed that a new house should be entered with the right foot first.",
      te: "కొత్త ఇంట్లోకి కుడికాలు ముందు పెట్టి అడుగుపెట్టాలని నమ్ముతారు.",
      extra: ["enter"],
    },
    { en: "Is there a special reason for this custom?", te: "ఈ ఆచారానికి ఏదైనా ప్రత్యేక కారణం ఉందా?", extra: ["are"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Ask someone politely about one custom you have always wondered about. Start with May I ask why.",
    te: "మీకు ఎప్పటినుంచో తెలుసుకోవాలనిపించిన ఒక ఆచారం గురించి ఎవరినైనా మర్యాదగా అడగండి. May I ask why తో మొదలుపెట్టండి.",
  },
  words: [
    { en: "custom", te: "ఆచారం" },
    { en: "it's believed", te: "అని నమ్ముతారు" },
    { en: "a way of", te: "ఒక పద్ధతి, ఏదైనా చూపించే విధానం" },
    { en: "coconut", te: "కొబ్బరికాయ" },
    { en: "good luck", te: "అదృష్టం, శుభం" },
  ],
  grammar: ["question-words", "passive-voice", "politeness-softening"],
  topics: ["festivals", "people", "travel"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Asking about a custom, and explaining it", te: "ఆచారం గురించి అడగడం, చెప్పడం" },
      body: {
        en: "Ask with Why do people and the verb. To explain, say It's believed to bring luck, or It's a way of showing respect. You tell what people think, not that it is true.",
        te: "Why do people తో అడగండి. వివరించేటప్పుడు It's believed to లేదా It's a way of + -ing అనండి. అది నిజమని కాదు, జనం ఏమనుకుంటారో చెప్తున్నాం.",
      },
      bridge: {
        te: ["అది", "శుభం కలిగిస్తుందని", "నమ్ముతారు"],
        en: [
          { text: "It's", role: "who" },
          { text: "believed", role: "action" },
          { text: "to bring good luck", role: "what" },
        ],
      },
      examples: [
        { en: "Why do people break a coconut before starting something new?", te: "కొత్త పని మొదలుపెట్టే ముందు కొబ్బరికాయ ఎందుకు కొడతారు?" },
        { en: "It's believed to bring good luck.", te: "అది శుభం కలిగిస్తుందని నమ్ముతారు." },
        { en: "It's a way of showing respect.", te: "అది గౌరవం చూపించే పద్ధతి." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Which answer fits?", te: "ఏ జవాబు సరిపోతుంది?" },
      items: [
        {
          form: "It's believed to + verb",
          useFor: { en: "What many people think the custom does.", te: "ఆ ఆచారం ఏం చేస్తుందని చాలామంది అనుకుంటారో." },
          example: { en: "It's believed to bring good luck.", te: "అది శుభం కలిగిస్తుందని నమ్ముతారు." },
        },
        {
          form: "It's believed that + a sentence",
          useFor: { en: "The same, with a whole sentence after it.", te: "అదే అర్థం, తర్వాత పూర్తి వాక్యం వస్తుంది." },
          example: {
            en: "It's believed that a new house should be entered with the right foot first.",
            te: "కొత్త ఇంట్లోకి కుడికాలు ముందు పెట్టి అడుగుపెట్టాలని నమ్ముతారు.",
          },
        },
        {
          form: "It's a way of + -ing",
          useFor: { en: "What the custom shows: respect, thanks, welcome.", te: "ఆచారం ఏం చూపిస్తుందో: గౌరవం, కృతజ్ఞత, స్వాగతం." },
          example: { en: "It's a way of showing respect.", te: "అది గౌరవం చూపించే పద్ధతి." },
        },
        {
          form: "May I ask why",
          useFor: { en: "A softer way to ask strangers and elders.", te: "కొత్తవాళ్ళని, పెద్దవాళ్ళని అడగడానికి మెత్తని పద్ధతి." },
          example: { en: "May I ask why people remove their footwear here?", te: "ఇక్కడ చెప్పులు ఎందుకు విడుస్తారో అడగొచ్చా?" },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "state-ing",
      wrong: "Many people are believing it brings good luck.",
      right: "Many people believe it brings good luck.",
      why: {
        en: "Believe is a thinking word, so it does not take -ing, even for now.",
        te: "believe ఆలోచనకి సంబంధించిన మాట; అందుకే ఇప్పటి గురించి చెప్పినా దానికి -ing రాదు.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "question",
      wrong: "May I ask why do people remove their footwear?",
      right: "May I ask why people remove their footwear?",
      why: {
        en: "After May I ask why, use the order of a telling sentence, with no do.",
        te: "May I ask why తర్వాత do రాదు; మామూలుగా చెప్పే వాక్యంలాగే ఉండాలి.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "be",
      prompt: {
        en: "A visitor sees people breaking a coconut in front of a new car and asks why. Explain.",
        te: "కొత్త కారు ముందు కొబ్బరికాయ కొట్టడం చూసి ఒక అతిథి ఎందుకని అడిగారు. వివరించండి.",
      },
      options: ["It's believed to bring good luck.", "It's believing to bring good luck.", "It believed to bring good luck."],
      answer: 0,
      why: {
        en: "It's believed needs is, shortened to 's, and then the done form; -ing does not fit here.",
        te: "It's believed లో is ('s) తప్పనిసరి, తర్వాత done form; ఇక్కడ -ing రాదు.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "It's a way of ___ respect.",
      te: "అది గౌరవం చూపించే పద్ధతి.",
      options: ["showing", "show", "to show"],
      answer: 0,
      why: {
        en: "After of, a verb takes -ing, so of show and of to show are both wrong.",
        te: "of తర్వాత verb కి -ing రావాలి; of show, of to show రెండూ తప్పు.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "article",
      prompt: {
        en: "At a housewarming, a visitor asks why everyone stepped in with the right foot. Explain.",
        te: "గృహప్రవేశంలో అందరూ కుడికాలు ముందు పెట్టడం చూసి ఒక అతిథి ఎందుకని అడిగారు. వివరించండి.",
      },
      options: [
        "It's believed a new house should be entered with the right foot.",
        "It's believed a new house should be entered with right foot.",
        "It's believing a new house should be entered with the right foot.",
      ],
      answer: 0,
      why: {
        en: "Right and left, like first and last, take the before them; Telugu needs no such word.",
        te: "right, left ముందు (first, last లాగే) the కావాలి; తెలుగులో అలాంటి పదం అవసరం లేదు.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      sentence: "Every guest are offered water and something sweet.",
      wrongIndex: 2,
      fix: "Every guest is offered water and something sweet.",
      why: {
        en: "Every guest means each one, so it takes is, even though it feels like many people.",
        te: "every guest అంటే ఒక్కొక్కరు; చాలామంది అనిపించినా are కాదు, is వాడాలి.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "article",
      situation: {
        en: "A tourist asks why people take off their footwear before going into a temple. Explain.",
        te: "గుడిలోకి వెళ్ళే ముందు చెప్పులు ఎందుకు విడుస్తారని ఒక టూరిస్ట్ అడిగారు. వివరించండి.",
      },
      expected: ["It's a way of showing respect.", "It's a way of showing respect to the holy place.", "It shows respect."],
      options: ["It's a way of showing respect.", "It's a way of show respect.", "It's way of showing respect."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "indian-english",
      situation: {
        en: "You want to ask the temple priest about a custom. Start politely.",
        te: "ఒక ఆచారం గురించి గుడి పూజారి గారిని అడగాలనుకుంటున్నారు. మర్యాదగా మొదలుపెట్టండి.",
      },
      expected: ["Excuse me, I have a question.", "Excuse me, may I ask a question?", "Sorry to trouble you, may I ask something?"],
      options: ["Excuse me, I have a question.", "Excuse me, I am having one doubt.", "Excuse me, one question is there."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "A tourist at Srikalahasti", te: "శ్రీకాళహస్తిలో ఒక టూరిస్ట్" },
    scene: {
      en: "You are at the Srikalahasti temple near Tirupati. A tourist from Canada looks a little lost and comes up to you.",
      te: "మీరు తిరుపతి దగ్గర శ్రీకాళహస్తి గుడిలో ఉన్నారు. కెనడా నుంచి వచ్చిన ఒక టూరిస్ట్ కొంచెం దారి తెలియనట్టు మీ దగ్గరికి వచ్చారు.",
    },
    partner: { en: "Grace (a tourist from Canada)", te: "గ్రేస్ (కెనడా నుంచి వచ్చిన టూరిస్ట్)" },
    skills: [
      { id: "explain", label: { en: "Explaining customs", te: "ఆచారాలు వివరించడం" } },
      { id: "polite", label: { en: "Speaking with respect", te: "గౌరవంగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Excuse me, do you speak English? I'm Grace, from Canada.",
        te: "ఎక్స్‌క్యూజ్ మీ, మీకు ఇంగ్లీష్ వచ్చా? నా పేరు గ్రేస్, కెనడా నుంచి వచ్చాను.",
        hint: { en: "Say yes, give your name, and offer to help.", te: "అవును అని చెప్పి, మీ పేరు చెప్పి, సాయం చేస్తానని అనండి." },
        replies: [
          { say: "Yes, I do. I'm Sai. Can I help you?", good: true, skill: "polite" },
          { say: "Yes, I do. Myself Sai. Can I help you?", good: false, skill: "polite", fixIt: "indian-english" },
        ],
      },
      {
        partner: "Thank you! Why is everyone leaving their shoes at that counter?",
        te: "థాంక్యూ! అందరూ ఆ కౌంటర్ దగ్గర చెప్పులు ఎందుకు వదిలేస్తున్నారు?",
        hint: { en: "Say footwear isn't allowed inside, and give the reason.", te: "లోపలికి చెప్పులు అనుమతించరని చెప్పి, కారణం చెప్పండి." },
        replies: [
          { say: "Footwear isn't allowed inside. It's a way of showing respect.", good: true, skill: "explain" },
          { say: "Footwear isn't allowed inside. It's a way of show respect.", good: false, skill: "explain" },
        ],
      },
      {
        partner: "I see. And why did that man break a coconut at the gate?",
        te: "అలాగా. మరి గేట్ దగ్గర ఆయన కొబ్బరికాయ ఎందుకు కొట్టారు?",
        hint: { en: "Explain the custom as what people believe, and say when it is done.", te: "జనం ఏమని నమ్ముతారో చెప్పి, అది ఎప్పుడు చేస్తారో చెప్పండి." },
        replies: [
          { say: "It's believed to bring good luck. People do it before something important.", good: true, skill: "explain" },
          {
            say: "Those are old beliefs. Educated people don't do that.",
            good: false,
            skill: "polite",
            react: { en: "Oh, I think it's a lovely custom, actually.", te: "అలా అనకండి, నాకు అది చాలా మంచి ఆచారంలా అనిపిస్తోంది." },
          },
        ],
      },
      {
        partner: "That's lovely. Thank you so much for explaining!",
        te: "చాలా బాగుంది. వివరించినందుకు చాలా థాంక్స్!",
        hint: { en: "Say it was a pleasure, and wish her a nice visit.", te: "సంతోషం అని చెప్పి, ఆవిడ యాత్ర బాగా జరగాలని చెప్పండి." },
        replies: [
          { say: "My pleasure. Enjoy your visit to Srikalahasti!", good: true, skill: "polite" },
          { say: "My pleasure. Enjoy your visit to the Srikalahasti!", good: false, skill: "polite", fixIt: "article" },
        ],
      },
    ],
  },
};
