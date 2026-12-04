import type { Lesson } from "../../types";

/**
 * Week 107, Day 5 (CURRICULUM §6): the speaking mission lesson — a two-minute talk at the residents' association:
 * an opening, three points with signposts (Week 102), a real example and a close, about safety on the street.
 */
export const day: Lesson = {
  id: "speaking-up-at-the-meeting",
  kind: "lesson",
  title: { en: "Speaking at the Meeting", te: "మీటింగ్‌లో మాట్లాడటం" },
  subtitle: "a two-minute talk: open, three points, an example, a close",
  summary: {
    en: "Get ready to speak for two minutes at a meeting: greet everyone, give your topic, make three points with an example, and close with To sum up.",
    te: "మీటింగ్‌లో రెండు నిమిషాలు మాట్లాడటానికి సిద్ధమవుదాం: అందరినీ పలకరించి, విషయం చెప్పి, ఒక ఉదాహరణతో మూడు పాయింట్లు, చివర్లో To sum up.",
  },
  seo: {
    title: "Speaking at a Meeting in English for Telugu Speakers",
    description:
      "Say Good evening, everyone. I'd like to talk about safety on our street. A lesson for Telugu speakers on giving a two-minute talk at a meeting.",
  },
  pattern: [
    { text: "I", role: "who" },
    { text: "would like to talk", role: "action" },
    { text: "about safety", role: "what" },
    { text: "on our street", role: "what" },
  ],
  core: [
    { en: "Good evening, everyone. I'd like to talk about safety on our street.", te: "అందరికీ నమస్కారం. మన వీధి భద్రత గురించి మాట్లాడాలనుకుంటున్నాను.", extra: ["Respected"] },
    { en: "First, the lane behind the temple is dimly lit.", te: "మొదటిది, గుడి వెనక సందులో వెలుతురు సరిగ్గా లేదు.", extra: ["are"] },
    { en: "Second, bikes speed past the school every morning.", te: "రెండోది, ప్రతి పొద్దున స్కూల్ పక్కనుంచి బైకులు వేగంగా దూసుకెళ్తున్నాయి.", extra: ["speeds"] },
    { en: "For example, last month a child was nearly hit by a bike.", te: "ఉదాహరణకి, పోయిన నెల ఒక పిల్లవాడికి బైక్ దాదాపు తగలబోయింది.", extra: ["hitted"] },
    { en: "To sum up, if we act together, we can fix this before summer.", te: "మొత్తం మీద, మనమందరం కలిసి పని చేస్తే, ఎండాకాలం లోపే దీన్ని సరిచేయొచ్చు.", extra: ["will"] },
    { en: "Finally, a night patrol would make elderly people feel safer.", te: "చివరగా, రాత్రి పూట గస్తీ ఉంటే పెద్దవాళ్ళకి ఇంకా ధైర్యంగా ఉంటుంది.", extra: ["safe"] },
    { en: "Thank you for listening. I'm happy to take any questions.", te: "విన్నందుకు థాంక్స్. ఏమైనా ప్రశ్నలుంటే అడగండి.", extra: ["listen"] },
  ],
  key: [0, 1, 3, 4],
  tryToday: {
    en: "Give a two-minute talk aloud, with a clock, about one problem on your street: open, three points, one example, then To sum up.",
    te: "గడియారం చూసుకుంటూ, మీ వీధిలోని ఒక సమస్య గురించి రెండు నిమిషాలు గట్టిగా మాట్లాడండి: మొదలు, మూడు పాయింట్లు, ఒక ఉదాహరణ, తర్వాత To sum up.",
  },
  words: [
    { en: "dimly lit", te: "వెలుతురు సరిగ్గా లేని, మసక వెలుతురు ఉన్న" },
    { en: "rash driving", te: "అజాగ్రత్తగా, వేగంగా బండి నడపడం" },
    { en: "night patrol", te: "రాత్రి పూట గస్తీ" },
    { en: "CCTV camera", te: "సీసీటీవీ కెమెరా" },
    { en: "raise an issue", te: "ఒక సమస్యని లేవనెత్తడం, ప్రస్తావించడం" },
  ],
  grammar: ["connectors", "passive-voice", "conditionals", "politeness-softening"],
  topics: ["neighbours", "people", "home"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "A two-minute talk in four parts", te: "నాలుగు భాగాల్లో రెండు నిమిషాల ప్రసంగం" },
      body: {
        en: "Open: greet everyone and give your topic. Then make three points with First, Second and Finally. Give one real example. Close with To sum up and Thank you.",
        te: "మొదలు: అందరినీ పలకరించి, విషయం చెప్పండి. తర్వాత First, Second, Finally తో మూడు పాయింట్లు, ఒక నిజమైన ఉదాహరణ. చివర To sum up, Thank you.",
      },
      bridge: {
        te: ["నేను", "మన వీధి", "భద్రత గురించి", "మాట్లాడాలనుకుంటున్నాను"],
        en: [
          { text: "I", role: "who" },
          { text: "would like to talk", role: "action" },
          { text: "about safety", role: "what" },
          { text: "on our street", role: "what" },
        ],
      },
      examples: [
        { en: "Good evening, everyone. I'd like to talk about safety on our street.", te: "అందరికీ నమస్కారం. మన వీధి భద్రత గురించి మాట్లాడాలనుకుంటున్నాను." },
        { en: "First, the lane behind the temple is dimly lit.", te: "మొదటిది, గుడి వెనక సందులో వెలుతురు సరిగ్గా లేదు." },
        { en: "For example, last month a child was nearly hit by a bike.", te: "ఉదాహరణకి, పోయిన నెల ఒక పిల్లవాడికి బైక్ దాదాపు తగలబోయింది." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "The signposts of a talk", te: "ప్రసంగంలో దారి చూపే మాటలు" },
      items: [
        {
          form: "Good evening, everyone. I'd like to …",
          useFor: { en: "The opening: greet everyone, then name your topic.", te: "మొదలు: అందరినీ పలకరించి, విషయం చెప్పండి." },
          example: { en: "Good evening, everyone. I'd like to raise an issue about our lane.", te: "అందరికీ నమస్కారం. మన సందు గురించి ఒక సమస్య ప్రస్తావించాలనుకుంటున్నాను." },
        },
        {
          form: "First, Second, Finally",
          useFor: { en: "Your three points, one by one.", te: "మీ మూడు పాయింట్లు, ఒకదాని తర్వాత ఒకటి." },
          example: { en: "First, we need two CCTV cameras near the gate.", te: "మొదటిది, గేటు దగ్గర రెండు సీసీటీవీ కెమెరాలు కావాలి." },
        },
        {
          form: "For example, …",
          useFor: { en: "One real event that proves your point.", te: "మీ పాయింట్ నిజమని చూపించే ఒక సంఘటన." },
          example: { en: "For example, two scooters were stolen in March.", te: "ఉదాహరణకి, మార్చిలో రెండు స్కూటర్లు దొంగతనం అయ్యాయి." },
        },
        {
          form: "To sum up, …",
          useFor: { en: "The close: your main idea again, in one line.", te: "ముగింపు: మీ ముఖ్యమైన మాట మళ్ళీ ఒక్క లైన్‌లో." },
          example: { en: "To sum up, a safer street helps everyone.", te: "మొత్తం మీద, వీధి భద్రంగా ఉంటే అందరికీ మంచిది." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "indian-english",
      wrong: "Kindly do the needful about the lights.",
      right: "Could the committee please fix the lights this month?",
      why: {
        en: "Do the needful is unclear outside India; say exactly what you want, and by when.",
        te: "do the needful అనే మాట ఇండియా బయట అర్థం కాదు; ఏం కావాలో, ఎప్పటిలోగానో సూటిగా చెప్పండి.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "article",
      wrong: "Bikes speed past school every morning.",
      right: "Bikes speed past the school every morning.",
      why: {
        en: "Everyone knows which school, the one on your street, so it takes the; Telugu has no word like the.",
        te: "ఏ స్కూలో అందరికీ తెలుసు, మీ వీధిలోదే; అందుకే the. తెలుగులో the లాంటి పదం లేదు.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "You are opening your talk at the residents' meeting. Choose the best opening.",
        te: "కాలనీ మీటింగ్‌లో మీ ప్రసంగం మొదలుపెడుతున్నారు. సరైన మొదలు ఎంచుకోండి.",
      },
      options: [
        "Good evening, everyone. I'd like to talk about the dark lane.",
        "Respected sir and madam, myself talking about the dark lane.",
        "Okay, listen, all of you. The lane is dark.",
      ],
      answer: 0,
      why: {
        en: "A talk opens with a greeting for everyone and the topic; myself is Indian English, and Okay, listen sounds rude.",
        te: "ప్రసంగం అందరికీ పలకరింపు, విషయంతో మొదలవుతుంది; myself అనేది ఇండియన్ ఇంగ్లీష్, Okay, listen మొరటుగా ఉంటుంది.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      fixIt: "preposition",
      sentence: "The lane is very dark ___ night, so people are scared.",
      te: "రాత్రి పూట సందు చాలా చీకటిగా ఉంటుంది, అందుకే జనం భయపడుతున్నారు.",
      options: ["at", "in", "on"],
      answer: 0,
      why: {
        en: "English says at night, but in the morning and in the evening; Telugu రాత్రి పూట gives no clue.",
        te: "ఇంగ్లీష్‌లో at night, కానీ in the morning, in the evening; తెలుగు 'రాత్రి పూట' లో ఏ సూచనా ఉండదు.",
      },
    },
    {
      id: "p3",
      type: "readIt",
      kind: "message",
      heading: "Sri Venkateswara Colony Residents' Association",
      lines: [
        "Dear members, our AGM is on Sunday at 6 pm in the community hall.",
        "Members who wish to speak, please send your name and topic by Friday.",
        "Each speaker will get two minutes.",
        "Please keep to the time, so that everyone gets a chance.",
        "Tea and snacks will be served after the meeting.",
        "Regards, Ruth, President",
      ],
      prompt: { en: "What should you do by Friday if you want to speak?", te: "మీరు మాట్లాడాలనుకుంటే శుక్రవారం లోగా ఏం చేయాలి?" },
      options: ["Send your name and topic", "Come to the hall at 6 pm", "Bring tea and snacks"],
      answer: 0,
      why: {
        en: "The second line asks speakers for their name and topic two days before the meeting.",
        te: "రెండో లైన్ ప్రకారం మాట్లాడేవాళ్ళు మీటింగ్‌కి రెండు రోజుల ముందే పేరు, విషయం పంపాలి.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "plural",
      sentence: "Last year, three scooter were stolen from our lane.",
      wrongIndex: 3,
      fix: "Last year, three scooters were stolen from our lane.",
      why: {
        en: "After a number above one, the word takes s; were already shows there is more than one.",
        te: "ఒకటి కంటే ఎక్కువ సంఖ్య తర్వాత పదానికి s కావాలి; were కూడా ఒకటి కంటే ఎక్కువే అని చెప్తోంది.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "be",
      situation: {
        en: "A member asks why the lane behind the temple is unsafe. Say it is very dark at night.",
        te: "గుడి వెనక సందు ఎందుకు ప్రమాదం అని ఒక మెంబర్ అడుగుతున్నారు. రాత్రి పూట చాలా చీకటిగా ఉంటుందని చెప్పండి.",
      },
      expected: ["The lane is very dark at night.", "It's dimly lit at night.", "Because it's very dark at night."],
      options: ["The lane is very dark at night.", "The lane very dark at night.", "The lane is very darkness at night."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      situation: {
        en: "The president says your two minutes are nearly over. Close your talk in one line.",
        te: "మీ రెండు నిమిషాలు దాదాపు అయిపోయాయని ప్రెసిడెంట్ గారు చెప్తున్నారు. ఒక్క లైన్‌లో ముగించండి.",
      },
      expected: [
        "To sum up, if we act together, we can fix this before summer.",
        "To sum up, let's act together. Thank you for listening.",
        "Thank you for listening.",
      ],
      options: [
        "To sum up, if we act together, we can fix this before summer.",
        "To sum up, if we will act together, we can fix this before summer.",
        "That's all. Now you people decide.",
      ],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Your two minutes at the meeting", te: "మీటింగ్‌లో మీ రెండు నిమిషాలు" },
    scene: {
      en: "It's the residents' association meeting. Ruth, the president, calls you up to speak about safety on your street.",
      te: "కాలనీ అసోసియేషన్ మీటింగ్ జరుగుతోంది. మీ వీధి భద్రత గురించి మాట్లాడమని ప్రెసిడెంట్ రూత్ గారు మిమ్మల్ని పిలిచారు.",
    },
    partner: { en: "Ruth (the president)", te: "రూత్ (ప్రెసిడెంట్)" },
    skills: [
      { id: "talk", label: { en: "Giving a talk", te: "ప్రసంగం ఇవ్వడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Our next speaker is from Lane Four. Please go ahead; you have two minutes.",
        te: "తర్వాత మాట్లాడేవాళ్ళు నాలుగో లైన్ నుంచి. మొదలుపెట్టండి; మీకు రెండు నిమిషాలు ఉన్నాయి.",
        hint: { en: "Greet everyone, and give your topic.", te: "అందరినీ పలకరించి, మీ విషయం చెప్పండి." },
        replies: [
          { say: "Good evening, everyone. I'd like to talk about safety on our street.", good: true, skill: "talk" },
          { say: "Respected madam, myself from Lane Four, talking about safety.", good: false, skill: "talk", fixIt: "indian-english" },
        ],
      },
      {
        partner: "Please go on. What are your main points?",
        te: "చెప్పండి. మీ ముఖ్యమైన పాయింట్లు ఏంటి?",
        hint: { en: "Give your first two points: the dark lane and the speeding bikes.", te: "మొదటి రెండు పాయింట్లు చెప్పండి: చీకటి సందు, వేగంగా వెళ్ళే బైకులు." },
        replies: [
          { say: "First, the lane behind the temple is dimly lit. Second, bikes speed past the school.", good: true, skill: "talk" },
          { say: "First, lane behind temple is dimly lit. Second, bikes speed past school.", good: false, skill: "talk", fixIt: "article" },
        ],
      },
      {
        partner: "Can you give us an example?",
        te: "ఒక ఉదాహరణ చెప్తారా?",
        hint: { en: "Give one real example from last month.", te: "పోయిన నెల జరిగిన ఒక సంఘటన చెప్పండి." },
        replies: [
          { say: "Yes. Last month, a child was nearly hit by a bike near the school.", good: true, skill: "talk" },
          { say: "Yes. Last month, a child nearly hit by a bike near the school.", good: false, skill: "talk", fixIt: "be" },
          {
            say: "Why do you need an example? Just believe me.",
            good: false,
            skill: "polite",
            react: { en: "We do believe you. An example just helps everyone understand.", te: "మేము నమ్ముతున్నామండీ. ఉదాహరణ ఉంటే అందరికీ బాగా అర్థమవుతుంది, అంతే." },
          },
        ],
      },
      {
        partner: "Thank you. Your time is almost up. What do you suggest?",
        te: "థాంక్స్. మీ టైమ్ దాదాపు అయిపోయింది. మీ సూచన ఏంటి?",
        hint: { en: "Give your last point, a night patrol, and close your talk.", te: "చివరి పాయింట్, రాత్రి గస్తీ, చెప్పి ప్రసంగం ముగించండి." },
        replies: [
          { say: "Finally, a night patrol would help. To sum up, let's act together. Thank you.", good: true, skill: "talk" },
          { say: "Finally, a night patrol would help. To sum up, let's acting together. Thank you.", good: false, skill: "talk" },
        ],
      },
      {
        partner: "That was clear and useful. We'll take it up at the next committee meeting.",
        te: "స్పష్టంగా, ఉపయోగపడేలా చెప్పారు. తర్వాతి కమిటీ మీటింగ్‌లో దీని గురించి చర్చిస్తాం.",
        hint: { en: "Thank her for the chance, and offer to help with the patrol.", te: "అవకాశం ఇచ్చినందుకు థాంక్స్ చెప్పి, గస్తీలో సాయం చేస్తానని అనండి." },
        replies: [
          { say: "Thank you for the chance. I'm happy to help with the night patrol.", good: true, skill: "polite" },
          { say: "Thank you for the chance. I'm happy to helping with the night patrol.", good: false, skill: "polite" },
        ],
      },
    ],
  },
};
