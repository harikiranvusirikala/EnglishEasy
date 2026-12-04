import type { Lesson } from "../../types";

/** Week 99, Day 2 (CURRICULUM §6): a present perfect question, then past simple details — Have you been to Hampi? Yes, I went there with friends in 2019. */
export const day: Lesson = {
  id: "travel-have-you-been-to-hampi",
  kind: "lesson",
  title: { en: "Have You Been to Hampi?", te: "హంపి వెళ్ళారా?" },
  subtitle: "Ask with have, tell with the past.",
  summary: {
    en: "Learn to ask about a trip and give the details: Have you been to Hampi? Yes, I went there with friends in 2019, and I loved the stone chariot.",
    te: "ఒక ట్రిప్ గురించి అడిగి, వివరాలు చెప్పడం నేర్చుకుందాం: Have you been to Hampi? Yes, I went there with friends in 2019, and I loved the stone chariot.",
  },
  seo: {
    title: "Have You Been to Hampi? Talking About Trips in English for Telugu Speakers",
    description:
      "Ask Have you been to Hampi? and answer Yes, I went there in 2019. Simple lessons for Telugu speakers on have been and went.",
  },
  pattern: [
    { text: "Have", role: "action" },
    { text: "you", role: "who" },
    { text: "been", role: "action" },
    { text: "to Hampi?", role: "what" },
  ],
  core: [
    { en: "Have you been to Hampi?", te: "మీరు హంపి వెళ్ళారా?", extra: ["went"] },
    { en: "Yes, I went there with friends in two thousand nineteen.", te: "అవును, 2019 లో స్నేహితులతో కలిసి వెళ్ళాను.", extra: ["have"] },
    { en: "I loved the stone chariot.", te: "నాకు రాతి రథం చాలా నచ్చింది.", extra: ["have"] },
    { en: "How long did you stay there?", te: "అక్కడ ఎన్ని రోజులు ఉన్నారు?", extra: ["do"] },
    { en: "We stayed for two days near the river.", te: "నది దగ్గర రెండు రోజులు ఉన్నాం.", extra: ["day"] },
    { en: "Hampi has huge boulders and old temple ruins everywhere.", te: "హంపిలో ఎక్కడ చూసినా పెద్ద పెద్ద బండరాళ్ళు, పాత గుడుల శిథిలాలే.", extra: ["have"] },
    { en: "The carvings on the pillars are amazing.", te: "స్తంభాల మీద చెక్కిన శిల్పాలు అద్భుతంగా ఉంటాయి.", extra: ["is"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Ask someone today about a place they have visited, then one detail: Have you been to Srisailam? When did you go?",
    te: "ఈ రోజు ఎవరినైనా వాళ్ళు వెళ్ళిన ఒక చోటు గురించి అడిగి, తర్వాత ఒక వివరం అడగండి: Have you been to Srisailam? When did you go?",
  },
  words: [
    { en: "ruins", te: "శిథిలాలు" },
    { en: "stone chariot", te: "రాతి రథం" },
    { en: "boulder", te: "పెద్ద బండరాయి" },
    { en: "carving", te: "చెక్కిన శిల్పం" },
    { en: "heritage site", te: "వారసత్వ ప్రదేశం" },
  ],
  grammar: ["present-perfect", "past-simple", "question-words"],
  topics: ["travel", "neighbours", "people"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Ask with have, tell with the past", te: "have తో అడగండి, past తో చెప్పండి" },
      body: {
        en: "Ask about a trip with Have you been to …? It has no time in it. The details have a finished time, so use the past: I went, we stayed.",
        te: "ట్రిప్ గురించి Have you been to …? అని అడగండి; దాంట్లో టైమ్ ఉండదు. వివరాల్లో అయిపోయిన టైమ్ ఉంటుంది, అందుకే past: I went, we stayed.",
      },
      bridge: {
        te: ["మీరు", "హంపి", "వెళ్ళారా?"],
        en: [
          { text: "Have", role: "action" },
          { text: "you", role: "who" },
          { text: "been", role: "action" },
          { text: "to Hampi?", role: "what" },
        ],
      },
      examples: [
        { en: "Have you been to Hampi?", te: "మీరు హంపి వెళ్ళారా?" },
        { en: "Yes, I went there with friends in two thousand nineteen.", te: "అవును, 2019 లో స్నేహితులతో కలిసి వెళ్ళాను." },
        { en: "How long did you stay there?", te: "అక్కడ ఎన్ని రోజులు ఉన్నారు?" },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "First the question, then the details", te: "ముందు ప్రశ్న, తర్వాత వివరాలు" },
      items: [
        {
          form: "Have you been to …?",
          useFor: { en: "Ask if someone has visited a place at any time.", te: "ఎప్పుడైనా ఆ చోటుకి వెళ్ళారా అని అడగడానికి." },
          example: { en: "Have you been to Hampi?", te: "మీరు హంపి వెళ్ళారా?" },
        },
        {
          form: "Yes, I have. / No, I haven't.",
          useFor: { en: "A short answer first, with have.", te: "ముందు have తో చిన్న జవాబు." },
          example: { en: "Have you been to Hampi? Yes, I have.", te: "మీరు హంపి వెళ్ళారా? అవును, వెళ్ళాను." },
        },
        {
          form: "When did you go? How long did you stay?",
          useFor: { en: "Ask for details with did; the trip is over.", te: "వివరాలు did తో అడగండి; ట్రిప్ అయిపోయింది." },
          example: { en: "How long did you stay there?", te: "అక్కడ ఎన్ని రోజులు ఉన్నారు?" },
        },
        {
          form: "I went … in two thousand nineteen.",
          useFor: { en: "A finished time takes the past.", te: "అయిపోయిన టైమ్ ఉంటే past వాడాలి." },
          example: { en: "Yes, I went there with friends in two thousand nineteen.", te: "అవును, 2019 లో స్నేహితులతో కలిసి వెళ్ళాను." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "preposition",
      wrong: "Yes, I went to there with friends.",
      right: "Yes, I went there with friends.",
      why: {
        en: "There already means to that place, so don't add to; Telugu అక్కడికి has the to inside it.",
        te: "there అంటేనే 'అక్కడికి'; దాని ముందు to రాదు. తెలుగు 'అక్కడికి' లోనే to అర్థం ఉంది.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      wrong: "Yes, I have gone there in two thousand nineteen.",
      right: "Yes, I went there in two thousand nineteen.",
      why: {
        en: "A year is a finished time, so use went; have gone never takes a past date.",
        te: "సంవత్సరం చెప్తే అది అయిపోయిన టైమ్, అందుకే went; have gone తో గతం తేదీ రాదు.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "Your neighbour asks: Have you been to Hampi? You went there last winter.",
        te: "పక్కింటివాళ్ళు Have you been to Hampi? అని అడిగారు. మీరు పోయిన చలికాలం వెళ్ళారు.",
      },
      options: ["Yes, I have. I went there last winter.", "Yes, I have. I have gone there last winter.", "Yes, I did. I go there last winter."],
      answer: 0,
      why: {
        en: "Answer have with have, then a finished time like last winter takes the past.",
        te: "have ప్రశ్నకి have తో జవాబు; తర్వాత last winter లాంటి అయిపోయిన టైమ్‌కి past.",
      },
    },
    {
      id: "p2",
      type: "passage",
      kind: "letter",
      heading: "A letter from Padma",
      lines: [
        "Dear Sarala,",
        "I have just come back from Hampi, and I want to tell you all about it.",
        "We went there by bus from Hyderabad last week and stayed for three days.",
        "Have you ever been there? It is full of huge boulders and old temple ruins.",
        "The stone chariot at the Vittala temple is even more beautiful than in the photos.",
        "In the evening, we sat by the Tungabhadra river and watched the sun go down.",
        "The only problem was the heat. Please go in winter, not in May!",
        "I have bought a small stone elephant for you.",
        "With love, Padma",
      ],
      questions: [
        {
          prompt: { en: "How long did Padma stay in Hampi?", te: "పద్మ గారు హంపిలో ఎన్ని రోజులు ఉన్నారు?" },
          options: ["Three days", "One week", "One day"],
          answer: 0,
          why: {
            en: "The third line gives the length of the stay; last week is only when they went.",
            te: "మూడో లైన్‌లో ఎన్ని రోజులు ఉన్నారో ఉంది; last week అనేది వెళ్ళిన టైమ్ మాత్రమే.",
          },
        },
        {
          prompt: { en: "What looked better than in the photos?", te: "ఫోటోల్లో కంటే ఏది ఇంకా బాగుంది?" },
          options: ["The stone chariot", "The river", "The bus"],
          answer: 0,
          why: {
            en: "The fifth line says the chariot at the Vittala temple is even more beautiful in real life.",
            te: "ఐదో లైన్ ప్రకారం విఠల గుడి దగ్గర రథం నిజంగా చూస్తే ఇంకా అందంగా ఉంది.",
          },
        },
        {
          prompt: { en: "When does Padma say Sarala should go?", te: "సరళ గారు ఎప్పుడు వెళ్ళాలని పద్మ గారు చెప్పారు?" },
          options: ["In winter", "In May", "Next week"],
          answer: 0,
          why: {
            en: "The seventh line warns about the heat and asks her to avoid the summer month.",
            te: "ఏడో లైన్‌లో ఎండ గురించి హెచ్చరించి, వేసవి నెలలో వెళ్ళొద్దని చెప్పారు.",
          },
        },
      ],
    },
    {
      id: "p3",
      type: "fillBlank",
      sentence: "___ you been to the Vittala temple in Hampi?",
      te: "మీరు హంపిలో విఠల గుడికి వెళ్ళారా?",
      options: ["Have", "Did", "Are"],
      answer: 0,
      why: {
        en: "Been always goes with have; did needs a plain verb like go, and are does not fit.",
        te: "been ఎప్పుడూ have తోనే; did తో go లాంటి మామూలు verb రావాలి, are సరిపోదు.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "state-ing",
      sentence: "I am knowing a good guide in Hampi.",
      wrongIndex: 2,
      fix: "I know a good guide in Hampi.",
      why: {
        en: "Know is a state, not an action, so English never puts am and -ing with it.",
        te: "know పని కాదు, తెలిసి ఉండటం అనే స్థితి; దానికి am, -ing ఎప్పుడూ రావు.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      situation: {
        en: "Your friend asks if you have been to Hampi. You went there two years ago.",
        te: "మీరు హంపి వెళ్ళారా అని మీ స్నేహితులు అడిగారు. మీరు రెండేళ్ళ క్రితం వెళ్ళారు.",
      },
      expected: ["Yes, I have. I went there two years ago.", "Yes, I went there two years ago.", "Yes, I have. I went two years ago."],
      options: ["Yes, I have. I went there two years ago.", "Yes, I have. I have gone there two years ago.", "Yes, I have. I go there two years ago."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "question",
      situation: {
        en: "Ask a friend if she has visited Hampi, and then ask when she went.",
        te: "మీ స్నేహితురాలిని హంపి వెళ్ళారా అని అడిగి, తర్వాత ఎప్పుడు వెళ్ళారో అడగండి.",
      },
      expected: ["Have you been to Hampi? When did you go?", "Have you ever been to Hampi? When did you go?", "Have you been to Hampi? When did you go there?"],
      options: ["Have you been to Hampi? When did you go?", "Have you been to Hampi? When you went?", "Did you been to Hampi? When did you go?"],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Back from Hampi", te: "హంపి నుంచి తిరిగొచ్చాక" },
    scene: {
      en: "You came back from Hampi last week. Your neighbour Kamala sees you at the gate.",
      te: "మీరు పోయిన వారం హంపి నుంచి తిరిగొచ్చారు. పక్కింటి కమల గారు గేట్ దగ్గర కనిపించారు.",
    },
    partner: { en: "Kamala (your neighbour)", te: "కమల (పక్కింటావిడ)" },
    skills: [
      { id: "trip", label: { en: "Asking and telling about a trip", te: "ట్రిప్ గురించి అడగడం, చెప్పడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Hello! I heard you went on a trip. Where did you go?",
        te: "హలో! మీరు ఏదో ట్రిప్ వెళ్ళారని విన్నాను. ఎక్కడికి వెళ్ళారు?",
        hint: { en: "Say where you went, when, and with whom.", te: "ఎక్కడికి, ఎప్పుడు, ఎవరితో వెళ్ళారో చెప్పండి." },
        replies: [
          { say: "Yes, I went to Hampi last week with my friends.", good: true, skill: "trip" },
          { say: "Yes, I have been to Hampi last week with my friends.", good: false, skill: "trip" },
        ],
      },
      {
        partner: "Hampi! I've never been there. It's in Karnataka, isn't it?",
        te: "హంపినా! నేను ఎప్పుడూ వెళ్ళలేదు. అది కర్ణాటకలో ఉంది కదా?",
        hint: { en: "Agree, and say it is a famous heritage site.", te: "ఒప్పుకుని, అది పేరున్న వారసత్వ ప్రదేశం అని చెప్పండి." },
        replies: [
          { say: "Yes, it is. It's a famous heritage site.", good: true, skill: "trip" },
          { say: "Yes, it is. It's famous heritage site.", good: false, skill: "trip", fixIt: "article" },
        ],
      },
      {
        partner: "What did you like the most?",
        te: "మీకు ఏది బాగా నచ్చింది?",
        hint: { en: "Name two things you loved there.", te: "అక్కడ మీకు బాగా నచ్చిన రెండు విషయాలు చెప్పండి." },
        replies: [
          { say: "The stone chariot, and the carvings on the pillars.", good: true, skill: "trip" },
          {
            say: "Why do you ask? You never go anywhere.",
            good: false,
            skill: "polite",
            react: { en: "Well, I'd like to start! That's why I'm asking.", te: "అందుకేనండీ, మొదలుపెడదామని అడుగుతున్నాను!" },
          },
        ],
      },
      {
        partner: "How lovely! When is a good time to go?",
        te: "ఎంత బాగుందో! వెళ్ళడానికి ఏ టైమ్ బాగుంటుంది?",
        hint: { en: "Say winter, because summer there is very hot, and wish her a good trip.", te: "చలికాలం అని, అక్కడ వేసవి చాలా వేడి అని చెప్పి, ట్రిప్ బాగా జరగాలని చెప్పండి." },
        replies: [
          { say: "Winter. Summer is very hot there. Have a good trip!", good: true, skill: "polite" },
          { say: "Winter. Summer very hot there. Have a good trip!", good: false, skill: "polite", fixIt: "be" },
        ],
      },
    ],
  },
};
