import type { Lesson } from "../../types";

/** Week 116, Day 1 (CURRICULUM §6): If I were you, I'd …; I wouldn't … — advising a young neighbour from your own life. */
export const day: Lesson = {
  id: "sharing-experience-if-i-were-you",
  kind: "lesson",
  title: { en: "If I Were You", te: "నేనైతే" },
  subtitle: "If I were you, I'd … I wouldn't …",
  summary: {
    en: "Give kind advice from your own life: If I were you, I'd save a little every month. If I were you, I wouldn't take a big loan for a function.",
    te: "మీ అనుభవంతో మర్యాదగా సలహా ఇవ్వడం నేర్చుకుందాం: If I were you, I'd save a little every month. If I were you, I wouldn't take a big loan for a function.",
  },
  seo: {
    title: "Giving Advice with If I Were You in English for Telugu Speakers",
    description:
      "Say If I were you, I'd save a little every month. Simple lessons for Telugu speakers on giving kind advice to young people.",
  },
  pattern: [
    { text: "If I were you,", role: "when" },
    { text: "I'd", role: "who" },
    { text: "save", role: "action" },
    { text: "a little every month", role: "what" },
  ],
  core: [
    { en: "If I were you, I'd save a little every month.", te: "నేనైతే, ప్రతి నెలా కొంచెం డబ్బు దాచుకుంటాను.", extra: ["will"] },
    { en: "If I were you, I wouldn't take a big loan for a function.", te: "నేనైతే, ఒక function కోసం పెద్ద loan తీసుకోను.", extra: ["don't"] },
    { en: "If I were you, I'd accept the job offer.", te: "నేనైతే, ఆ job offer ఒప్పుకుంటాను.", extra: ["was"] },
    { en: "If I were you, I'd sleep on it tonight.", te: "నేనైతే, ఈ రాత్రి బాగా ఆలోచించుకుని రేపు నిర్ణయిస్తాను.", extra: ["sleeping"] },
    { en: "If I were you, I'd visit the city first.", te: "నేనైతే, ముందు ఆ ఊరికి ఒకసారి వెళ్ళి చూస్తాను.", extra: ["visited"] },
    { en: "A big decision like this needs time.", te: "ఇలాంటి పెద్ద నిర్ణయానికి టైమ్ కావాలి.", extra: ["need"] },
    { en: "If I were you, I'd clear the debt first.", te: "నేనైతే, ముందు ఆ అప్పు తీర్చేస్తాను.", extra: ["cleared"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Think of one young person you know. Say one piece of advice for them aloud, starting with If I were you.",
    te: "మీకు తెలిసిన చిన్నవయసు వాళ్ళు ఒకరిని గుర్తు చేసుకోండి. వాళ్ళకి ఒక సలహా If I were you తో మొదలుపెట్టి బయటికి చెప్పండి.",
  },
  words: [
    { en: "job offer", te: "ఉద్యోగం ఇస్తామని వచ్చిన offer" },
    { en: "relocate", te: "వేరే ఊరికి మారడం" },
    { en: "big decision", te: "పెద్ద నిర్ణయం" },
    { en: "sleep on it", te: "తొందరపడకుండా ఒక రాత్రి ఆలోచించుకోవడం" },
    { en: "debt", te: "అప్పు" },
  ],
  grammar: ["conditionals", "should-must-have-to", "politeness-softening"],
  topics: ["people", "neighbours", "money"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Advice from your own life", te: "మీ అనుభవంతో సలహా" },
      body: {
        en: "To advise a younger person kindly, say If I were you, then I'd and the verb. For something to avoid, say I wouldn't and the verb.",
        te: "చిన్నవాళ్ళకి మర్యాదగా సలహా ఇవ్వాలంటే If I were you, తర్వాత I'd + verb. వద్దని చెప్పాలంటే I wouldn't + verb.",
      },
      bridge: {
        te: ["నేనైతే,", "ప్రతి నెలా కొంచెం", "దాచుకుంటాను"],
        en: [
          { text: "If I were you,", role: "when" },
          { text: "I'd", role: "who" },
          { text: "save", role: "action" },
          { text: "a little every month", role: "what" },
        ],
      },
      examples: [
        { en: "If I were you, I'd save a little every month.", te: "నేనైతే, ప్రతి నెలా కొంచెం డబ్బు దాచుకుంటాను." },
        { en: "If I were you, I wouldn't take a big loan for a function.", te: "నేనైతే, ఒక function కోసం పెద్ద loan తీసుకోను." },
        { en: "If I were you, I'd accept the job offer.", te: "నేనైతే, ఆ job offer ఒప్పుకుంటాను." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "I'd or I wouldn't?", te: "I'd ఆ, I wouldn't ఆ?" },
      items: [
        {
          form: "If I were you, I'd …",
          useFor: { en: "Something you think they should do.", te: "వాళ్ళు చేస్తే మంచిదని మీకు అనిపించే పని." },
          example: { en: "If I were you, I'd accept the job offer.", te: "నేనైతే, ఆ job offer ఒప్పుకుంటాను." },
        },
        {
          form: "If I were you, I wouldn't …",
          useFor: { en: "Something you think they should not do.", te: "చేయకపోతే మంచిదని మీకు అనిపించే పని." },
          example: { en: "If I were you, I wouldn't take a big loan for a function.", te: "నేనైతే, ఒక function కోసం పెద్ద loan తీసుకోను." },
        },
        {
          form: "If I were you, I'd … first.",
          useFor: { en: "To say what to do before everything else.", te: "మిగతా పనులకంటే ముందు ఏం చేయాలో చెప్పడానికి." },
          example: { en: "If I were you, I'd clear the debt first.", te: "నేనైతే, ముందు ఆ అప్పు తీర్చేస్తాను." },
        },
        {
          form: "You should …",
          useFor: { en: "Plain advice to a friend; If I were you sounds softer.", te: "స్నేహితులకి నేరుగా సలహా; If I were you ఇంకా మెత్తగా ఉంటుంది." },
          example: { en: "You should talk to your manager first.", te: "ముందు మీ manager తో మాట్లాడితే మంచిది." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "article",
      wrong: "If I were you, I wouldn't take big loan.",
      right: "If I were you, I wouldn't take a big loan.",
      why: {
        en: "One loan needs a before it; Telugu has no word like a, so we often drop it.",
        te: "ఒక loan కాబట్టి ముందు a కావాలి; తెలుగులో a లాంటి పదం లేదు, అందుకే మర్చిపోతాం.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      wrong: "If I am you, I will save a little.",
      right: "If I were you, I'd save a little.",
      why: {
        en: "You are not really them; it is only imagined, so use were and I'd, not am and will.",
        te: "మీరు నిజంగా వాళ్ళు కాదు, ఇది ఊహ మాత్రమే; అందుకే am, will కాదు, were, I'd వాడాలి.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "question",
      prompt: {
        en: "Your young neighbour Venkat can't decide about a new job. He wants your view. What does he ask you?",
        te: "పక్కింటి వెంకట్ కొత్త ఉద్యోగం గురించి నిర్ణయించుకోలేకపోతున్నారు. మీ అభిప్రాయం కావాలి. ఆయన మిమ్మల్ని ఏమని అడుగుతారు?",
      },
      options: ["What would you do in my place?", "What you would do in my place?", "If you are me, what will you do?"],
      answer: 0,
      why: {
        en: "In an English question, would comes before you, and imagined cases take were and would, never are and will.",
        te: "ఇంగ్లీష్ ప్రశ్నలో would, you కంటే ముందు వస్తుంది; ఊహించే విషయాలకి are, will కాదు, were, would.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "If I were you, I ___ sign anything today.",
      te: "నేనైతే, ఈ రోజు ఏ కాగితం మీదా సంతకం పెట్టను.",
      options: ["wouldn't", "won't", "don't"],
      answer: 0,
      why: {
        en: "Advice with If I were you takes wouldn't for no; won't and don't are for real plans and habits.",
        te: "If I were you తో వద్దని చెప్పేటప్పుడు wouldn't; won't, don't నిజమైన పనులకి, అలవాట్లకి.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "plural",
      prompt: {
        en: "Your friend's son wants an expensive phone on EMI. Advise him to save for a few months first.",
        te: "మీ స్నేహితుల అబ్బాయి EMI మీద ఖరీదైన phone కొనాలనుకుంటున్నారు. ముందు కొన్ని నెలలు దాచుకోమని సలహా ఇవ్వండి.",
      },
      options: [
        "If I were you, I'd save for a few months first.",
        "If I were you, I'd save for a few month first.",
        "If I were you, I'll save for a few months first.",
      ],
      answer: 0,
      why: {
        en: "After a few, the word takes s, like months; and were goes with I'd, not I'll.",
        te: "a few తర్వాత months లాగా s కావాలి; were తో I'd వస్తుంది, I'll కాదు.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "he-she-s",
      sentence: "Krishna want to relocate to Bengaluru for a new job.",
      wrongIndex: 1,
      fix: "Krishna wants to relocate to Bengaluru for a new job.",
      why: {
        en: "One person, like he or she, takes s on the verb in the present.",
        te: "ఒక్కరి గురించి (he, she లాగా) present లో verb కి s చేర్చాలి.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "plural",
      situation: {
        en: "A young neighbour wants to spend all her savings on a grand birthday party. Advise her gently not to.",
        te: "పక్కింటి అమ్మాయి తన savings అన్నీ ఒక పెద్ద birthday party కి ఖర్చు పెట్టాలనుకుంటున్నారు. వద్దని మెత్తగా సలహా ఇవ్వండి.",
      },
      expected: [
        "If I were you, I wouldn't spend all your savings on a party.",
        "If I were you, I wouldn't spend all your savings.",
        "I wouldn't spend all your savings on one party.",
      ],
      options: [
        "If I were you, I wouldn't spend all your savings on a party.",
        "If I were you, I won't spend all your savings on a party.",
        "If I were you, I wouldn't spend all your saving on a party.",
      ],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "preposition",
      situation: {
        en: "Your friend's daughter has two job offers and wants to answer today. Tell her to take a night to think.",
        te: "మీ స్నేహితుల అమ్మాయికి రెండు job offers వచ్చాయి, ఈ రోజే జవాబు చెప్పాలనుకుంటున్నారు. ఒక రాత్రి ఆలోచించుకోమని చెప్పండి.",
      },
      expected: ["If I were you, I'd sleep on it.", "If I were you, I'd sleep on it tonight.", "Why don't you sleep on it?"],
      options: ["If I were you, I'd sleep on it.", "If I were you, I'd sleep over it.", "If I were you, I'd decide now itself."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "A job in another city", te: "వేరే ఊరిలో ఉద్యోగం" },
    scene: {
      en: "It is evening. Krishna, a young man from the next house, knocks on your door. He looks worried.",
      te: "సాయంత్రం అయింది. పక్కింటి యువకుడు కృష్ణ మీ తలుపు తట్టారు. ఆయన కొంచెం కంగారుగా ఉన్నారు.",
    },
    partner: { en: "Krishna (a young neighbour)", te: "కృష్ణ (పక్కింటి యువకుడు)" },
    voice: "b",
    skills: [
      { id: "advice", label: { en: "If I were you", te: "నేనైతే అని సలహా" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Good evening! Do you have a minute? I need some advice.",
        te: "గుడ్ ఈవెనింగ్! మీకు ఒక్క నిమిషం ఉందా? నాకు ఒక సలహా కావాలి.",
        hint: { en: "Welcome him in, and tell him to sit down.", te: "ఆయన్ని లోపలికి ఆహ్వానించి, కూర్చోమని చెప్పండి." },
        replies: [
          { say: "Of course, Krishna. Come in and sit down.", good: true, skill: "polite" },
          {
            say: "Not now, Krishna. Come some other day.",
            good: false,
            skill: "polite",
            react: { en: "Oh, sorry to disturb you. It's a bit urgent, actually.", te: "అయ్యో, ఇబ్బంది పెట్టినందుకు sorry అండీ. కొంచెం అర్జెంట్ విషయం." },
          },
        ],
      },
      {
        partner: "I've got a job offer in Bengaluru. The salary is much higher, but I'm worried.",
        te: "నాకు బెంగళూరులో ఒక job offer వచ్చింది. జీతం చాలా ఎక్కువ, కానీ కంగారుగా ఉంది.",
        hint: { en: "Congratulate him, and ask what is worrying him.", te: "అభినందించి, ఆయన్ని ఏం కంగారు పెడుతోందో అడగండి." },
        replies: [
          { say: "Congratulations! What are you worried about?", good: true, skill: "polite" },
          { say: "Congratulations! Why you are worried?", good: false, skill: "polite", fixIt: "question" },
        ],
      },
      {
        partner: "My parents are alone here. And I don't know anyone in Bengaluru.",
        te: "ఇక్కడ మా అమ్మానాన్న ఒంటరిగా ఉంటారు. బెంగళూరులో నాకు ఎవరూ తెలీదు.",
        hint: { en: "Give one piece of advice about seeing the new place before he decides.", te: "నిర్ణయించే ముందు కొత్త ఊరిని చూడటం గురించి ఒక సలహా ఇవ్వండి." },
        replies: [
          { say: "If I were you, I'd visit the city first and meet the team.", good: true, skill: "advice" },
          { say: "If I am you, I will visit the city first and meet the team.", good: false, skill: "advice" },
        ],
      },
      {
        partner: "That's a good idea. Should I tell them yes today?",
        te: "మంచి ఆలోచన. ఈ రోజే వాళ్ళకి సరే అని చెప్పేయాలా?",
        hint: { en: "Tell him not to rush, and to take a night to think.", te: "తొందరపడొద్దని, ఒక రాత్రి ఆలోచించుకోమని చెప్పండి." },
        replies: [
          { say: "If I were you, I wouldn't rush. Sleep on it tonight.", good: true, skill: "advice" },
          { say: "If I were you, I wouldn't rush. Sleep over it tonight.", good: false, skill: "advice", fixIt: "preposition" },
        ],
      },
      {
        partner: "Thank you so much. I feel much better now.",
        te: "చాలా థాంక్స్ అండీ. ఇప్పుడు మనసు చాలా తేలికగా ఉంది.",
        hint: { en: "Say you are glad you could help, and wish him luck.", te: "సాయం చేయగలిగినందుకు సంతోషం అని చెప్పి, ఆయనకి all the best చెప్పండి." },
        replies: [
          { say: "I'm glad I could help. All the best, Krishna!", good: true, skill: "polite" },
          { say: "I glad I could help. All the best, Krishna!", good: false, skill: "polite", fixIt: "be" },
        ],
      },
    ],
  },
};
