import type { Lesson } from "../../types";

/** Week 102, Day 3 (CURRICULUM §6): supporting a point — for example, such as, this means (For example, last week an elderly man fell near the gate.). */
export const day: Lesson = {
  id: "one-minute-for-example",
  kind: "lesson",
  title: { en: "For Example", te: "ఉదాహరణకి" },
  subtitle: "a point, then a real example",
  summary: {
    en: "Learn to back up a point with a real example: For example, last week an elderly man fell near the gate. This means we need lights before the rainy season.",
    te: "ఒక పాయింట్‌కి నిజమైన ఉదాహరణ చెప్పడం నేర్చుకుందాం: For example, last week an elderly man fell near the gate. This means we need lights before the rainy season.",
  },
  seo: {
    title: "Giving Examples in a Short Talk in English for Telugu Speakers",
    description:
      "Say For example, last week an elderly man fell near the gate. This means we need lights. Simple lessons for Telugu speakers on giving examples.",
  },
  pattern: [
    { text: "For example,", role: "when" },
    { text: "an elderly man", role: "who" },
    { text: "fell", role: "action" },
    { text: "near the gate", role: "what" },
  ],
  core: [
    { en: "For example, last week an elderly man fell near the gate.", te: "ఉదాహరణకి, పోయిన వారం ఒక పెద్దాయన గేట్ దగ్గర పడిపోయారు.", extra: ["a"] },
    { en: "This means we need lights before the rainy season.", te: "అంటే, వర్షాకాలం లోపు మనకి లైట్లు కావాలి.", extra: ["mean"] },
    { en: "Many roads, such as Station Road, have big potholes.", te: "స్టేషన్ రోడ్ లాంటి చాలా రోడ్లలో పెద్ద గుంతలు ఉన్నాయి.", extra: ["pothole"] },
    { en: "I'll give you a real example from our street.", te: "మన వీధిలో జరిగిన ఒక నిజమైన ఉదాహరణ చెప్తాను.", extra: ["an"] },
    { en: "Last month, two people slipped in the same place.", te: "పోయిన నెల ఇద్దరు మనుషులు ఒకే చోట జారిపడ్డారు.", extra: ["person"] },
    { en: "Small things, such as a railing, can save a life.", te: "రెయిలింగ్ లాంటి చిన్న చిన్న వాటితో ఒక ప్రాణం కాపాడొచ్చు.", extra: ["saves"] },
    { en: "That's why I think this problem is urgent.", te: "అందుకే ఈ సమస్య అర్జెంట్ అని నాకు అనిపిస్తుంది.", extra: ["because"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Think of one problem in your area and one real example of it. Say both aloud, and start the example with For example.",
    te: "మీ ఏరియాలో ఒక సమస్య, దానికి ఒక నిజమైన ఉదాహరణ ఆలోచించండి. రెండూ గట్టిగా చెప్పండి; ఉదాహరణని For example తో మొదలుపెట్టండి.",
  },
  words: [
    { en: "for example", te: "ఉదాహరణకి" },
    { en: "such as", te: "లాంటి, వంటి" },
    { en: "this means", te: "అంటే, దీని అర్థం" },
    { en: "for instance", te: "ఉదాహరణకి (కొంచెం ఫార్మల్)" },
    { en: "incident", te: "సంఘటన" },
  ],
  grammar: ["connectors", "articles", "past-simple"],
  topics: ["neighbours", "people", "transport"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "A point, then an example", te: "ముందు పాయింట్, తర్వాత ఉదాహరణ" },
      body: {
        en: "A point alone is easy to forget. Add one real example with For example, then say what it shows with This means.",
        te: "పాయింట్ ఒక్కటే చెప్తే మర్చిపోతారు. For example తో ఒక నిజమైన ఉదాహరణ, This means తో అది ఏం చూపిస్తుందో చెప్పండి.",
      },
      bridge: {
        te: ["ఉదాహరణకి,", "ఒక పెద్దాయన", "గేట్ దగ్గర", "పడిపోయారు"],
        en: [
          { text: "For example,", role: "when" },
          { text: "an elderly man", role: "who" },
          { text: "fell", role: "action" },
          { text: "near the gate.", role: "what" },
        ],
      },
      examples: [
        { en: "For example, last week an elderly man fell near the gate.", te: "ఉదాహరణకి, పోయిన వారం ఒక పెద్దాయన గేట్ దగ్గర పడిపోయారు." },
        { en: "This means we need lights before the rainy season.", te: "అంటే, వర్షాకాలం లోపు మనకి లైట్లు కావాలి." },
        { en: "Many roads, such as Station Road, have big potholes.", te: "స్టేషన్ రోడ్ లాంటి చాలా రోడ్లలో పెద్ద గుంతలు ఉన్నాయి." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Which one?", te: "ఏది వాడాలి?" },
      items: [
        {
          form: "For example,",
          useFor: { en: "Tell one real incident, in a new sentence.", te: "జరిగిన ఒక నిజమైన సంఘటన, కొత్త వాక్యంలో చెప్పడానికి." },
          example: { en: "For example, last week an elderly man fell near the gate.", te: "ఉదాహరణకి, పోయిన వారం ఒక పెద్దాయన గేట్ దగ్గర పడిపోయారు." },
        },
        {
          form: "such as",
          useFor: { en: "Name one or two things inside the same sentence.", te: "అదే వాక్యం లోపల ఒకటి రెండు పేర్లు చెప్పడానికి." },
          example: { en: "Many roads, such as Station Road, have big potholes.", te: "స్టేషన్ రోడ్ లాంటి చాలా రోడ్లలో పెద్ద గుంతలు ఉన్నాయి." },
        },
        {
          form: "This means",
          useFor: { en: "Say what your example shows, or what we must do.", te: "మీ ఉదాహరణ ఏం చూపిస్తుందో, మనం ఏం చేయాలో చెప్పడానికి." },
          example: { en: "This means we need lights before the rainy season.", te: "అంటే, వర్షాకాలం లోపు మనకి లైట్లు కావాలి." },
        },
        {
          form: "For instance,",
          useFor: { en: "The same as For example, a little more formal.", te: "For example లాంటిదే, కొంచెం ఫార్మల్." },
          example: { en: "For instance, the bus stop has no shelter.", te: "ఉదాహరణకి, బస్ స్టాప్‌కి నీడ లేదు." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "article",
      wrong: "For example, last week a elderly man fell near the gate.",
      right: "For example, last week an elderly man fell near the gate.",
      why: {
        en: "Elderly starts with a vowel sound, so it takes an, not a.",
        te: "elderly అచ్చు శబ్దంతో మొదలవుతుంది, అందుకే ముందు a కాదు, an.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "he-she-s",
      wrong: "This mean we need lights before the rainy season.",
      right: "This means we need lights before the rainy season.",
      why: {
        en: "This is one thing, like he or she, so the verb takes s.",
        te: "This ఒక్కటే (he, she లాగా), అందుకే verb కి s వస్తుంది.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "Your point is: the road near the market is dangerous. Which sentence gives a real example?",
        te: "మీ పాయింట్: మార్కెట్ దగ్గర రోడ్ ప్రమాదకరంగా ఉంది. ఏ వాక్యం నిజమైన ఉదాహరణ ఇస్తుంది?",
      },
      options: [
        "For example, a scooter fell into a pothole there last week.",
        "For example, the road near the market is dangerous.",
        "For example, I think so, and everyone thinks so.",
      ],
      answer: 0,
      why: {
        en: "An example tells one real thing that happened; saying the point again proves nothing.",
        te: "ఉదాహరణ అంటే జరిగిన ఒక నిజమైన విషయం; పాయింట్‌నే మళ్ళీ చెప్తే రుజువు ఉండదు.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "Many roads, ___ Station Road, have big potholes.",
      te: "స్టేషన్ రోడ్ లాంటి చాలా రోడ్లలో పెద్ద గుంతలు ఉన్నాయి.",
      options: ["such as", "same as", "this means"],
      answer: 0,
      why: {
        en: "Such as names an example inside the sentence; same as only compares two things.",
        te: "వాక్యం లోపల ఉదాహరణ పేరు చెప్పాలంటే such as; same as రెండిటిని పోల్చడానికి మాత్రమే.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "plural",
      prompt: { en: "Which sentence is correct?", te: "ఏ వాక్యం సరైనది?" },
      options: [
        "Last month, two people slipped in the same place.",
        "Last month, two peoples slipped in the same place.",
        "Last month, two person slipped in the same place.",
      ],
      answer: 0,
      why: {
        en: "People already means more than one, so it never takes s; person is for one.",
        te: "people అంటేనే ఒకరి కంటే ఎక్కువ, అందుకే దానికి s రాదు; person ఒక్కరికే.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "preposition",
      sentence: "The bus stop is very far to the footpath.",
      wrongIndex: 6,
      fix: "The bus stop is very far from the footpath.",
      why: {
        en: "English says far from a place, just like Telugu నుంచి దూరం.",
        te: "ఇంగ్లీష్‌లో far from అంటారు, తెలుగులో 'నుంచి దూరం' అన్నట్టే.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "article",
      situation: {
        en: "Give an example for your point: last week an old man slipped near the gate.",
        te: "మీ పాయింట్‌కి ఉదాహరణ చెప్పండి: పోయిన వారం ఒక పెద్దాయన గేట్ దగ్గర జారిపడ్డారు.",
      },
      expected: [
        "For example, last week an old man slipped near the gate.",
        "For example, an old man slipped near the gate last week.",
        "For instance, last week an old man slipped near the gate.",
      ],
      options: [
        "For example, last week an old man slipped near the gate.",
        "For example, last week old man slipped near gate.",
        "For example, last week an old man slips near the gate.",
      ],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "question",
      situation: {
        en: "You have given your example. Check that everyone has understood.",
        te: "మీ ఉదాహరణ చెప్పేశారు. అందరికీ అర్థమైందో లేదో అడగండి.",
      },
      expected: ["Does that make sense?", "Is that clear?", "Do you see what I mean?"],
      options: ["Does that make sense?", "Is that make sense?", "Do that make sense?"],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "One minute about a road problem", te: "రోడ్ సమస్య మీద ఒక నిమిషం" },
    scene: {
      en: "At the senior citizens' club, members speak for one minute each. Ayesha, the club president, calls you next.",
      te: "సీనియర్ సిటిజన్స్ క్లబ్‌లో ఒక్కొక్కరు ఒక నిమిషం మాట్లాడుతున్నారు. క్లబ్ ప్రెసిడెంట్ ఆయేషా గారు తర్వాత మిమ్మల్ని పిలిచారు.",
    },
    partner: { en: "Ayesha (the club president)", te: "ఆయేషా (క్లబ్ ప్రెసిడెంట్)" },
    skills: [
      { id: "example", label: { en: "Backing up a point", te: "పాయింట్‌కి ఉదాహరణ ఇవ్వడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Our next speaker will talk about the road outside the club. Please begin.",
        te: "తర్వాత మాట్లాడేవారు క్లబ్ బయట రోడ్ గురించి చెప్తారు. మొదలుపెట్టండి.",
        hint: { en: "Greet everyone, and give your point: the road is dangerous.", te: "అందరినీ పలకరించి, మీ పాయింట్ చెప్పండి: రోడ్ ప్రమాదకరంగా ఉంది." },
        replies: [
          { say: "Good evening, everyone. The road outside our club is very dangerous.", good: true, skill: "example" },
          { say: "Good evening, everyone. Road outside our club is very dangerous.", good: false, skill: "example", fixIt: "article" },
        ],
      },
      {
        partner: "Dangerous? Can you give us an example?",
        te: "ప్రమాదకరమా? ఒక ఉదాహరణ చెప్తారా?",
        hint: { en: "Give a real example: an elderly man fell there last week.", te: "నిజమైన ఉదాహరణ చెప్పండి: పోయిన వారం అక్కడ ఒక పెద్దాయన పడిపోయారు." },
        replies: [
          { say: "Yes. For example, an elderly man fell there last week.", good: true, skill: "example" },
          {
            say: "Why? Don't you believe me?",
            good: false,
            skill: "polite",
            react: { en: "Of course I do. An example will help the others.", te: "నమ్ముతానండీ. ఉదాహరణ చెప్తే మిగతావాళ్ళకి అర్థమవుతుంది." },
          },
        ],
      },
      {
        partner: "That's terrible. So what does this mean for us?",
        te: "అయ్యో. అయితే దీని వల్ల మనం ఏం చేయాలి?",
        hint: { en: "Say what the example means: we need a speed breaker and better lights.", te: "ఉదాహరణ అర్థం చెప్పండి: speed breaker, మంచి లైట్లు కావాలి." },
        replies: [
          { say: "This means we need a speed breaker and better lights.", good: true, skill: "example" },
          { say: "This mean we need a speed breaker and better lights.", good: false, skill: "example", fixIt: "he-she-s" },
        ],
      },
      {
        partner: "Thank you. I'll write to the municipal office tomorrow.",
        te: "థాంక్స్. రేపు మున్సిపల్ ఆఫీస్‌కి లెటర్ రాస్తాను.",
        hint: { en: "Thank her, and offer to sign the letter too.", te: "ఆవిడకి థాంక్స్ చెప్పి, మీరు కూడా లెటర్ మీద సంతకం పెడతానని చెప్పండి." },
        replies: [
          { say: "Thank you. I'll be happy to sign the letter too.", good: true, skill: "example" },
          { say: "Thank you. I'll be happy to signing the letter too.", good: false, skill: "example" },
        ],
      },
    ],
  },
};
