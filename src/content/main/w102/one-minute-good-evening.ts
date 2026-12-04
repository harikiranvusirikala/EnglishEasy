import type { Lesson } from "../../types";

/** Week 102, Day 1 (CURRICULUM §6): opening a short talk — greet everyone, say who you are, say your topic (Good evening, everyone. I'd like to talk about our park.). */
export const day: Lesson = {
  id: "one-minute-good-evening",
  kind: "lesson",
  title: { en: "Good Evening, Everyone", te: "అందరికీ నమస్కారం" },
  subtitle: "greet, say who you are, say your topic",
  summary: {
    en: "Learn to open a short talk at a meeting: Good evening, everyone. I'd like to talk about our park. My name is Kiran, and I've lived in this colony for twenty years.",
    te: "మీటింగ్‌లో చిన్న ప్రసంగం ఎలా మొదలుపెట్టాలో నేర్చుకుందాం: Good evening, everyone. I'd like to talk about our park. My name is Kiran, and I've lived in this colony for twenty years.",
  },
  seo: {
    title: "Opening a Short Talk in English for Telugu Speakers",
    description:
      "Say Good evening, everyone. I'd like to talk about our park. Simple lessons for Telugu speakers on opening a short talk at a meeting.",
  },
  pattern: [
    { text: "I", role: "who" },
    { text: "would like to talk", role: "action" },
    { text: "about our park", role: "what" },
    { text: "this evening", role: "when" },
  ],
  core: [
    { en: "Good evening, everyone. I'd like to talk about our park.", te: "అందరికీ నమస్కారం. మన పార్క్ గురించి కొంచెం మాట్లాడాలనుకుంటున్నాను.", extra: ["tell"] },
    { en: "My name is Kiran, and I've lived in this colony for twenty years.", te: "నా పేరు కిరణ్, నేను ఈ కాలనీలో ఇరవై ఏళ్ళుగా ఉంటున్నాను.", extra: ["since"] },
    { en: "I'll speak for just one minute.", te: "నేను ఒక్క నిమిషం మాత్రమే మాట్లాడతాను.", extra: ["minutes"] },
    { en: "My topic today is safety in our park.", te: "ఈ రోజు నా విషయం మన పార్క్‌లో భద్రత.", extra: ["topics"] },
    { en: "I'll keep it short, because I know you are all busy.", te: "మీరందరూ బిజీగా ఉంటారని నాకు తెలుసు, అందుకే క్లుప్తంగా చెప్తాను.", extra: ["knowing"] },
    { en: "Many of you know me from the morning walkers' group.", te: "మీలో చాలా మందికి నేను పొద్దుటి walkers' group నుంచి తెలుసు.", extra: ["knows"] },
    { en: "Thank you for giving me this chance to speak.", te: "మాట్లాడటానికి నాకు ఈ అవకాశం ఇచ్చినందుకు థాంక్స్.", extra: ["chances"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Say the opening of a short talk aloud once today, in front of a mirror: greet everyone, say your name, and say your topic.",
    te: "ఈ రోజు అద్దం ముందు ఒక చిన్న ప్రసంగం మొదలుపెట్టే మాటలు ఒకసారి గట్టిగా చెప్పండి: అందరికీ నమస్కారం, మీ పేరు, మీ విషయం.",
  },
  words: [
    { en: "greet", te: "పలకరించడం" },
    { en: "topic", te: "విషయం, అంశం" },
    { en: "over to you", te: "ఇక మీ వంతు, చెప్పండి" },
    { en: "microphone", te: "మైక్" },
    { en: "a few words", te: "రెండు మాటలు, కొన్ని మాటలు" },
  ],
  grammar: ["would-like", "present-perfect", "politeness-softening"],
  topics: ["neighbours", "people"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Three things to open a talk", te: "ప్రసంగం మొదలుపెట్టడానికి మూడు విషయాలు" },
      body: {
        en: "Open a short talk with three things: greet everyone, say who you are, and say your topic. Keep each part to one short sentence.",
        te: "చిన్న ప్రసంగం మూడు విషయాలతో మొదలుపెట్టండి: అందరికీ నమస్కారం, మీరెవరో, దేని గురించి మాట్లాడతారో. ఒక్కోదానికి ఒక చిన్న వాక్యం చాలు.",
      },
      bridge: {
        te: ["మన", "పార్క్", "గురించి", "మాట్లాడాలనుకుంటున్నాను"],
        en: [
          { text: "I", role: "who" },
          { text: "would like to talk", role: "action" },
          { text: "about our park.", role: "what" },
        ],
      },
      examples: [
        { en: "Good evening, everyone. I'd like to talk about our park.", te: "అందరికీ నమస్కారం. మన పార్క్ గురించి కొంచెం మాట్లాడాలనుకుంటున్నాను." },
        { en: "My name is Kiran, and I've lived in this colony for twenty years.", te: "నా పేరు కిరణ్, నేను ఈ కాలనీలో ఇరవై ఏళ్ళుగా ఉంటున్నాను." },
        { en: "My topic today is safety in our park.", te: "ఈ రోజు నా విషయం మన పార్క్‌లో భద్రత." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "The opening, step by step", te: "మొదలుపెట్టడం, ఒక్కో అడుగు" },
      items: [
        {
          form: "greet everyone",
          useFor: { en: "Greet the whole room first, with a smile.", te: "ముందు నవ్వుతూ సభలో అందరినీ పలకరించండి." },
          example: { en: "Good evening, everyone.", te: "అందరికీ నమస్కారం." },
        },
        {
          form: "say who you are",
          useFor: { en: "Your name and one fact, so people know you.", te: "మీ పేరు, మీ గురించి ఒక మాట; అప్పుడు మీరెవరో అందరికీ తెలుస్తుంది." },
          example: { en: "Many of you know me from the morning walkers' group.", te: "మీలో చాలా మందికి నేను పొద్దుటి walkers' group నుంచి తెలుసు." },
        },
        {
          form: "say your topic",
          useFor: { en: "One sentence that says what your talk is about.", te: "మీ ప్రసంగం దేని గురించో ఒక్క వాక్యంలో చెప్పండి." },
          example: { en: "My topic today is safety in our park.", te: "ఈ రోజు నా విషయం మన పార్క్‌లో భద్రత." },
        },
        {
          form: "say it will be short",
          useFor: { en: "People listen better when they know you will be short.", te: "క్లుప్తంగా చెప్తారని తెలిస్తే అందరూ బాగా వింటారు." },
          example: { en: "I'll speak for just one minute.", te: "నేను ఒక్క నిమిషం మాత్రమే మాట్లాడతాను." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "indian-english",
      wrong: "Respected sir, respected madam, and my dear friends.",
      right: "Good evening, everyone.",
      why: {
        en: "Respected sir sounds like an old school speech; Good evening, everyone greets the whole room warmly.",
        te: "Respected sir అనడం పాత స్కూల్ స్పీచ్ లాగా ఉంటుంది; Good evening, everyone అంటే అందరినీ ఆప్యాయంగా పలకరించినట్టు.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "duration",
      wrong: "I am living in this colony for twenty years.",
      right: "I've lived in this colony for twenty years.",
      why: {
        en: "From the past until now, English uses have lived; Telugu ఉంటున్నాను makes people say am living.",
        te: "గతం నుంచి ఇప్పటి దాకా అంటే have lived; తెలుగు 'ఉంటున్నాను' వల్ల am living అనేస్తాం.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "readIt",
      kind: "message",
      heading: "Green Park Colony Residents",
      lines: [
        "Monthly meeting: Sunday 15 June, 6 pm, community hall",
        "Agenda",
        "Welcome by the president, Fatima",
        "Cleaning of the water tank: Satish",
        "Safety in the park: Kiran, one minute",
        "Any other points, then tea and snacks",
      ],
      prompt: { en: "This agenda came in the colony group. What will Kiran speak about?", te: "కాలనీ గ్రూప్‌లో ఈ agenda వచ్చింది. కిరణ్ దేని గురించి మాట్లాడతారు?" },
      options: ["Safety in the park", "Cleaning of the water tank", "Tea and snacks"],
      answer: 0,
      why: {
        en: "The fifth line puts Kiran's name next to the park, with one minute to speak.",
        te: "ఐదో లైన్‌లో కిరణ్ పేరు పార్క్ పక్కన ఉంది, మాట్లాడటానికి ఒక్క నిమిషం.",
      },
      say: "Safety in the park: Kiran, one minute.",
    },
    {
      id: "p2",
      type: "fillBlank",
      fixIt: "preposition",
      sentence: "Good evening, everyone. I'd like to talk ___ the lights in our park.",
      te: "అందరికీ నమస్కారం. మన పార్క్‌లో లైట్ల గురించి మాట్లాడాలనుకుంటున్నాను.",
      options: ["about", "with", "to"],
      answer: 0,
      why: {
        en: "Talk about gives your topic; talk to and talk with are only for people.",
        te: "విషయం చెప్పాలంటే talk about; talk to, talk with మనుషులతో మాట్లాడేటప్పుడే.",
      },
    },
    {
      id: "p3",
      type: "choose",
      prompt: {
        en: "The president calls your name, and you stand up to speak. What is the best way to begin?",
        te: "ప్రెసిడెంట్ గారు మీ పేరు పిలిచారు, మీరు మాట్లాడటానికి లేచారు. ఎలా మొదలుపెడితే బాగుంటుంది?",
      },
      options: ["Good evening, everyone. My name is Kiran.", "Myself Kiran. I am telling about the park.", "Hello. So, the park. It is bad."],
      answer: 0,
      why: {
        en: "A greeting and your name in full sentences sound calm and polite; half sentences sound rushed.",
        te: "పలకరింపు, మీ పేరు పూర్తి వాక్యాల్లో చెప్తే ప్రశాంతంగా, మర్యాదగా ఉంటుంది; సగం మాటలు హడావుడిగా వినిపిస్తాయి.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "be",
      sentence: "I sure many of you know this problem.",
      wrongIndex: 0,
      fix: "I'm sure many of you know this problem.",
      why: {
        en: "Sure is not an action, so English needs am before it; Telugu నాకు తెలుసు has no am.",
        te: "sure అనేది పని కాదు, అందుకే దాని ముందు am కావాలి; తెలుగులో 'నాకు తెలుసు' లో am లాంటి పదం ఉండదు.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "indian-english",
      situation: {
        en: "The president asks you to begin your talk. Greet everyone and say your name.",
        te: "ప్రెసిడెంట్ గారు మిమ్మల్ని ప్రసంగం మొదలుపెట్టమన్నారు. అందరినీ పలకరించి, మీ పేరు చెప్పండి.",
      },
      expected: ["Good evening, everyone. My name is Kiran.", "Good evening, everyone. I'm Kiran.", "Good evening, everyone. I'm Sai."],
      options: ["Good evening, everyone. My name is Kiran.", "Good evening to all. Myself Kiran.", "Respected sir and madam, I am Kiran."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "preposition",
      situation: {
        en: "Now say your topic: the broken lights in the park.",
        te: "ఇప్పుడు మీ విషయం చెప్పండి: పార్క్‌లో పాడైపోయిన లైట్లు.",
      },
      expected: [
        "I'd like to talk about the lights in the park.",
        "I'd like to say a few words about the park lights.",
        "Today I'll talk about the broken lights in the park.",
      ],
      options: [
        "I'd like to talk about the lights in the park.",
        "I'd like to discuss about the lights in the park.",
        "I'd like to talk about the lights on the park.",
      ],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Opening your talk", te: "మీ ప్రసంగం మొదలుపెట్టడం" },
    scene: {
      en: "It is the monthly meeting of the residents' association. Fatima, the president, calls you to the front to speak.",
      te: "రెసిడెంట్స్ అసోసియేషన్ నెలవారీ మీటింగ్ జరుగుతోంది. ప్రెసిడెంట్ ఫాతిమా గారు మిమ్మల్ని మాట్లాడటానికి ముందుకు పిలిచారు.",
    },
    partner: { en: "Fatima (the association president)", te: "ఫాతిమా (అసోసియేషన్ ప్రెసిడెంట్)" },
    skills: [
      { id: "open", label: { en: "Opening a talk", te: "ప్రసంగం మొదలుపెట్టడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Next is safety in the park. Here's the microphone. Over to you.",
        te: "తర్వాతి విషయం పార్క్‌లో భద్రత. ఇదిగోండి మైక్. ఇక మీ వంతు.",
        hint: { en: "Thank her, and greet everyone in the room.", te: "ఆవిడకి థాంక్స్ చెప్పి, సభలో అందరినీ పలకరించండి." },
        replies: [
          { say: "Thank you, madam. Good evening, everyone.", good: true, skill: "open" },
          {
            say: "Give it quickly. I don't have much time.",
            good: false,
            skill: "polite",
            react: { en: "Here you are. There's no need to rush.", te: "ఇదిగోండి. అంత తొందర అక్కర్లేదండీ." },
          },
        ],
      },
      {
        partner: "Some people here are new. Please tell them who you are.",
        te: "ఇక్కడ కొంతమంది కొత్తవాళ్ళు ఉన్నారు. మీరెవరో వాళ్ళకి చెప్పండి.",
        hint: { en: "Say your name, and how long you have lived in the colony.", te: "మీ పేరు, ఈ కాలనీలో ఎన్నాళ్ళుగా ఉంటున్నారో చెప్పండి." },
        replies: [
          { say: "My name is Kiran, and I've lived here for twenty years.", good: true, skill: "open" },
          { say: "Myself Kiran, and I've lived here for twenty years.", good: false, skill: "open", fixIt: "indian-english" },
        ],
      },
      {
        partner: "Thank you. And what would you like to talk about?",
        te: "థాంక్స్. మీరు దేని గురించి మాట్లాడాలనుకుంటున్నారు?",
        hint: { en: "Say your topic, and say you will speak for only one minute.", te: "మీ విషయం చెప్పి, ఒక్క నిమిషమే మాట్లాడతానని చెప్పండి." },
        replies: [
          { say: "I'd like to talk about safety in our park. I'll take just one minute.", good: true, skill: "open" },
          { say: "I'd like to talk about safety in our park. I'll take just one minutes.", good: false, skill: "open", fixIt: "plural" },
        ],
      },
      {
        partner: "Please go ahead. We're all listening.",
        te: "చెప్పండి. మేమంతా వింటున్నాం.",
        hint: { en: "Thank everyone, and say you will begin with the lights.", te: "అందరికీ థాంక్స్ చెప్పి, లైట్లతో మొదలుపెడతానని చెప్పండి." },
        replies: [
          { say: "Thank you all. Let me begin with the lights.", good: true, skill: "open" },
          { say: "Thank you all. Let me to begin with the lights.", good: false, skill: "open" },
        ],
      },
    ],
  },
};
