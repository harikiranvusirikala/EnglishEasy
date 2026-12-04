import type { Lesson } from "../../types";

/** Week 93, Day 1 (CURRICULUM §6): putting a choice to a group with Should we …? and Shall we …? — Should we collect money for a new water filter? Shall we vote on it at the next meeting? */
export const day: Lesson = {
  id: "decide-together-should-we",
  kind: "lesson",
  title: { en: "Should We or Shouldn't We?", te: "చేద్దామా, వద్దా?" },
  subtitle: "Should we …? Shall we …?",
  summary: {
    en: "Learn to put a choice to a group: Should we collect money for a new water filter? Shall we vote on it at the next meeting?",
    te: "ఒక విషయాన్ని గ్రూప్ ముందు పెట్టడం నేర్చుకుందాం: Should we collect money for a new water filter? Shall we vote on it at the next meeting?",
  },
  seo: {
    title: "Should We and Shall We in English for Telugu Speakers",
    description:
      "Ask a group Should we collect money for a water filter? and Shall we vote on it? Simple lessons for Telugu speakers on group decisions.",
  },
  pattern: [
    { text: "Should", role: "action" },
    { text: "we", role: "who" },
    { text: "collect money", role: "action" },
    { text: "for a new water filter?", role: "what" },
  ],
  core: [
    { en: "Should we collect money for a new water filter?", te: "కొత్త water filter కోసం మనం డబ్బులు వసూలు చేయాలా?", extra: ["to"] },
    { en: "Shall we vote on it at the next meeting?", te: "వచ్చే మీటింగ్‌లో దీని మీద ఓటింగ్ పెడదామా?", extra: ["about"] },
    { en: "Should we ask everyone before we decide?", te: "నిర్ణయించే ముందు అందరినీ అడగాలా?", extra: ["are"] },
    { en: "Shall we put up a poll in the WhatsApp group?", te: "WhatsApp గ్రూప్‌లో ఒక poll పెడదామా?", extra: ["at"] },
    { en: "Should we wait until the rains are over?", te: "వర్షాలు తగ్గేదాకా ఆగాలా?", extra: ["will"] },
    { en: "Most of us agree, so shall we go ahead with the proposal?", te: "మనలో చాలామంది ఒప్పుకుంటున్నారు, కాబట్టి ఈ proposal తో ముందుకు వెళ్దామా?", extra: ["agreeing"] },
    { en: "Shall we put the water filter on the agenda for Sunday?", te: "ఆదివారం మీటింగ్ agenda లో water filter విషయం పెడదామా?", extra: ["in"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Think of one small thing your neighbours or friends could do together, and say it aloud as a Should we …? question.",
    te: "ఇరుగుపొరుగు లేదా స్నేహితులు కలిసి చేయగల ఒక చిన్న పని ఆలోచించి, దాన్ని Should we …? ప్రశ్నగా గట్టిగా అనండి.",
  },
  words: [
    { en: "proposal", te: "ప్రతిపాదన, proposal" },
    { en: "poll", te: "poll (అందరి అభిప్రాయం అడిగే చిన్న ఓటింగ్)" },
    { en: "majority", te: "ఎక్కువమంది, మెజారిటీ" },
    { en: "agenda", te: "మీటింగ్‌లో మాట్లాడే విషయాల లిస్ట్, agenda" },
    { en: "fund", te: "అందరూ కలిపి పెట్టిన డబ్బు, నిధి" },
  ],
  grammar: ["should-must-have-to", "yes-no-questions", "politeness-softening"],
  topics: ["neighbours", "people", "money"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Putting a choice to the group", te: "గ్రూప్ ముందు ఒక విషయం పెట్టడం" },
      body: {
        en: "Telugu puts కొనాలా? or కొందామా? at the end. English starts the question: Should we …? asks if it is a good idea. Shall we …? suggests doing it.",
        te: "తెలుగులో 'కొనాలా?', 'కొందామా?' చివర్లో వస్తాయి. ఇంగ్లీష్‌లో ప్రశ్న మొదట్లోనే: Should we …? మంచిదా అని అడుగుతుంది, Shall we …? చేద్దామని సూచిస్తుంది.",
      },
      bridge: {
        te: ["కొత్త water filter కోసం", "మనం", "డబ్బులు", "వసూలు చేయాలా?"],
        en: [
          { text: "Should", role: "action" },
          { text: "we", role: "who" },
          { text: "collect money", role: "action" },
          { text: "for a new water filter?", role: "what" },
        ],
      },
      examples: [
        { en: "Should we collect money for a new water filter?", te: "కొత్త water filter కోసం మనం డబ్బులు వసూలు చేయాలా?" },
        { en: "Shall we vote on it at the next meeting?", te: "వచ్చే మీటింగ్‌లో దీని మీద ఓటింగ్ పెడదామా?" },
        { en: "Should we ask everyone before we decide?", te: "నిర్ణయించే ముందు అందరినీ అడగాలా?" },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Should we, Shall we or Let's?", te: "Should we నా, Shall we నా, Let's నా?" },
      items: [
        {
          form: "Should we …?",
          useFor: { en: "You ask if it is a good idea; the group can say no.", te: "అది మంచిదా కాదా అని అడుగుతున్నారు; గ్రూప్ వద్దనొచ్చు." },
          example: { en: "Should we collect money for a new water filter?", te: "కొత్త water filter కోసం మనం డబ్బులు వసూలు చేయాలా?" },
        },
        {
          form: "Shall we …?",
          useFor: { en: "You suggest doing it, and you expect a yes.", te: "చేద్దామని సూచిస్తున్నారు; అందరూ ఒప్పుకుంటారని అనుకుంటున్నారు." },
          example: { en: "Shall we vote on it at the next meeting?", te: "వచ్చే మీటింగ్‌లో దీని మీద ఓటింగ్ పెడదామా?" },
        },
        {
          form: "Let's …",
          useFor: { en: "Everyone already agrees; you only say it.", te: "అందరూ ఇప్పటికే ఒప్పుకున్నారు; మీరు మాటల్లో చెప్తున్నారు అంతే." },
          example: { en: "Let's vote on it at the next meeting.", te: "వచ్చే మీటింగ్‌లో దీని మీద ఓటింగ్ పెడదాం." },
        },
        {
          form: "Should we … or …?",
          useFor: { en: "You give the group two choices.", te: "గ్రూప్‌కి రెండు దారులు చూపిస్తున్నారు." },
          example: { en: "Should we buy a new filter or repair the old one?", te: "కొత్త filter కొనాలా, పాతదే రిపేర్ చేయించాలా?" },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "question",
      wrong: "When we should hold the meeting?",
      right: "When should we hold the meeting?",
      why: {
        en: "In a question with when, should comes before we; Telugu keeps the order of a plain sentence.",
        te: "when ప్రశ్నలో should, we కంటే ముందు వస్తుంది; తెలుగులో వాక్యం వరుస మారదు, అందుకే ఈ తప్పు.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "indian-english",
      wrong: "Shall we prepone the meeting to Saturday?",
      right: "Shall we bring the meeting forward to Saturday?",
      why: {
        en: "Prepone is used only in India; people everywhere understand bring forward.",
        te: "prepone మన దేశంలోనే వాడతారు; bring forward అంటే ఎక్కడివాళ్ళకైనా అర్థమవుతుంది.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "be",
      prompt: {
        en: "You want to raise the old water filter at the colony meeting. What do you say?",
        te: "కాలనీ మీటింగ్‌లో పాత water filter విషయం లేవనెత్తాలనుకుంటున్నారు. ఏమంటారు?",
      },
      options: [
        "The filter is very old. Should we buy a new one?",
        "The filter very old. Should we buy a new one?",
        "The filter is very old. Should we to buy a new one?",
      ],
      answer: 0,
      why: {
        en: "English needs is before very old, which Telugu leaves out, and should takes the verb with no to.",
        te: "very old ముందు is కావాలి, తెలుగులో ఆ పదం ఉండదు; should తర్వాత to లేకుండా verb వస్తుంది.",
      },
    },
    {
      id: "p2",
      type: "readIt",
      kind: "message",
      heading: "Sai Nagar Colony",
      lines: [
        "POLL: Should we buy a new water filter for the common tap?",
        "Yes, buy a new one: 18 votes",
        "No, repair the old one: 7 votes",
        "The poll closes on Friday at 8 pm.",
      ],
      prompt: {
        en: "This poll is in your colony's WhatsApp group. What does the majority want?",
        te: "ఈ poll మీ కాలనీ WhatsApp గ్రూప్‌లో ఉంది. ఎక్కువమంది ఏం కోరుకుంటున్నారు?",
      },
      options: ["A new filter", "A repair of the old filter", "No filter at all"],
      answer: 0,
      why: {
        en: "Eighteen people voted to buy one, and only seven voted for the repair.",
        te: "కొనాలని పద్దెనిమిది మంది ఓటు వేశారు, రిపేర్‌కి ఏడుగురే వేశారు.",
      },
      say: "Should we buy a new water filter for the common tap?",
    },
    {
      id: "p3",
      type: "fillBlank",
      sentence: "___ we vote on it now, or wait for Sunday?",
      te: "ఇప్పుడే ఓటింగ్ పెడదామా, ఆదివారం దాకా ఆగుదామా?",
      options: ["Shall", "Are", "Let's"],
      answer: 0,
      why: {
        en: "Shall we makes a suggestion and takes the plain verb; a question never starts with Let's.",
        te: "Shall we సూచన, తర్వాత verb నేరుగా వస్తుంది; Let's తో ప్రశ్న ఎప్పుడూ మొదలవదు.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "article",
      sentence: "Should we ask the secretary to call plumber?",
      wrongIndex: 7,
      fix: "Should we ask the secretary to call a plumber?",
      why: {
        en: "Any one plumber needs a before the word; Telugu has no word like a.",
        te: "ఎవరో ఒక ప్లంబర్ కాబట్టి ముందు a కావాలి; తెలుగులో a లాంటి పదం లేదు.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "question",
      situation: {
        en: "The walkers' club wants a short trip, but nobody has said where. Ask the group.",
        te: "వాకర్స్ క్లబ్ ఒక చిన్న ట్రిప్ వెళ్ళాలనుకుంటోంది, కానీ ఎక్కడికో ఎవరూ చెప్పలేదు. గ్రూప్‌ని అడగండి.",
      },
      expected: ["Where should we go for the trip?", "Where shall we go for the trip?", "Where should we go?"],
      options: ["Where should we go for the trip?", "Where we should go for the trip?", "Where should we going for the trip?"],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "preposition",
      situation: {
        en: "Most members like the idea of a common fund for emergencies. Suggest voting on it this Sunday.",
        te: "అత్యవసరాల కోసం అందరూ కలిపి ఒక fund పెట్టుకోవడం ఎక్కువమందికి నచ్చింది. ఈ ఆదివారం దాని మీద ఓటింగ్ పెడదామని సూచించండి.",
      },
      expected: ["Shall we vote on it on Sunday?", "Shall we vote on it this Sunday?", "Let's vote on it on Sunday."],
      options: ["Shall we vote on it on Sunday?", "Shall we vote on it in Sunday?", "Shall we voting on it on Sunday?"],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "An idea at the walkers' club", te: "వాకర్స్ క్లబ్‌లో ఒక ఆలోచన" },
    scene: {
      en: "The walkers' club meets on Saturday after the walk. Sarala, the club's president, asks for new ideas.",
      te: "శనివారం నడక తర్వాత వాకర్స్ క్లబ్ మీటింగ్. క్లబ్ ప్రెసిడెంట్ సరళ గారు కొత్త ఆలోచనలు అడుగుతున్నారు.",
    },
    partner: { en: "Sarala (the club's president)", te: "సరళ (క్లబ్ ప్రెసిడెంట్)" },
    skills: [
      { id: "suggest", label: { en: "Putting an idea to the group", te: "గ్రూప్ ముందు ఆలోచన పెట్టడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Good morning, everyone. Before we go home, does anyone have something to say?",
        te: "అందరికీ గుడ్ మార్నింగ్. ఇంటికి వెళ్ళే ముందు, ఎవరైనా ఏమైనా చెప్పాలనుకుంటున్నారా?",
        hint: { en: "Say you have an idea, and ask if the club should keep a first-aid box at the park.", te: "మీకు ఒక ఆలోచన ఉందని చెప్పి, క్లబ్ పార్క్‌లో first-aid box పెట్టుకోవాలా అని అడగండి." },
        replies: [
          { say: "Yes, I have an idea. Should we keep a first-aid box at the park?", good: true, skill: "suggest" },
          { say: "Yes, I have an idea. Should we to keep a first-aid box at the park?", good: false, skill: "suggest" },
        ],
      },
      {
        partner: "Nice idea. But who will pay for it? The club has no money right now.",
        te: "మంచి ఆలోచన. కానీ దానికి డబ్బు ఎవరు ఇస్తారు? ఇప్పుడు క్లబ్ దగ్గర డబ్బుల్లేవు.",
        hint: { en: "Suggest that each member gives a little money. Ask it as a question.", te: "ఒక్కో మెంబర్ కొంచెం డబ్బు ఇవ్వాలని ప్రశ్నలాగా సూచించండి." },
        replies: [
          { say: "Shall we each give one hundred rupees? That should be enough.", good: true, skill: "suggest" },
          { say: "Why we don't each give one hundred rupees?", good: false, skill: "suggest", fixIt: "question" },
          {
            say: "Everyone here has money. Don't be so stingy!",
            good: false,
            skill: "polite",
            react: { en: "Stingy? I'm only asking how we will pay for it.", te: "పిసినారితనమా? దానికి డబ్బు ఎలా అని మాత్రమే అడుగుతున్నానండీ." },
          },
        ],
      },
      {
        partner: "That's fair. But some members are not here today.",
        te: "అది సబబే. కానీ ఈ రోజు కొంతమంది మెంబర్లు రాలేదు.",
        hint: { en: "Suggest a vote in the WhatsApp group, so everyone can take part.", te: "అందరూ పాల్గొనేలా WhatsApp గ్రూప్‌లో ఓటింగ్ పెడదామని సూచించండి." },
        replies: [
          { say: "Then shall we put up a poll in the WhatsApp group?", good: true, skill: "suggest" },
          { say: "Shall we put a poll in the group, so everyone can vote?", good: true, skill: "suggest" },
          { say: "Then shall we put up poll in the WhatsApp group?", good: false, skill: "suggest", fixIt: "article" },
        ],
      },
      {
        partner: "Good idea. I'll put up the poll tonight. If the majority agrees, we'll buy the box.",
        te: "మంచి ఆలోచన. ఈ రాత్రి poll పెడతాను. ఎక్కువమంది ఒప్పుకుంటే box కొందాం.",
        hint: { en: "Thank her, and say you will see her next Saturday.", te: "ఆవిడకి థాంక్స్ చెప్పి, వచ్చే శనివారం కలుద్దామని చెప్పండి." },
        replies: [
          { say: "Thank you, Sarala. See you next Saturday!", good: true, skill: "polite" },
          { say: "Thank you, Sarala. See you on next Saturday!", good: false, skill: "polite", fixIt: "preposition" },
        ],
      },
    ],
  },
};
