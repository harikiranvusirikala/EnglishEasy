import type { Lesson } from "../../types";

/** Week 117, Day 5 (CURRICULUM §6): a whole tale with pauses, voices and an ending — Paramanandayya's disciples; narrative tenses and reported speech. */
export const day: Lesson = {
  id: "folk-tales-your-way",
  kind: "lesson",
  title: { en: "Telling a Tale Your Way", te: "మీ పద్ధతిలో కథ" },
  subtitle: "start, problem, pause, funny end",
  summary: {
    en: "Learn to tell a whole tale with pauses and voices: The disciples crossed the river and counted themselves. Each of them had forgotten to count himself.",
    te: "ఆగుతూ, గొంతులు మారుస్తూ పూర్తి కథ చెప్పడం నేర్చుకుందాం: The disciples crossed the river and counted themselves. Each of them had forgotten to count himself.",
  },
  seo: {
    title: "Telling a Whole Folk Tale in English for Telugu Speakers",
    description:
      "Tell Paramanandayya's disciples in English with the past, had forgotten and reported speech. Simple lessons for Telugu speakers on telling a tale.",
  },
  pattern: [
    { text: "Each of them", role: "who" },
    { text: "had forgotten", role: "action" },
    { text: "to count himself.", role: "what" },
  ],
  core: [
    { en: "Let me tell you a funny story.", te: "మీకు ఒక సరదా కథ చెప్తాను.", extra: ["say"] },
    { en: "The disciples crossed the river and counted themselves.", te: "శిష్యులు నది దాటి, తమని తాము లెక్కపెట్టుకున్నారు.", extra: ["theirselves"] },
    { en: "Each of them had forgotten to count himself.", te: "ప్రతి ఒక్కరూ తమని తాము లెక్కపెట్టుకోవడం మర్చిపోయారు.", extra: ["have"] },
    { en: "They counted again and again, but they found only nine.", te: "మళ్ళీ మళ్ళీ లెక్కపెట్టారు, కానీ తొమ్మిది మందే కనిపించారు.", extra: ["count"] },
    { en: "A traveller counted them and found all ten.", te: "ఒక బాటసారి వాళ్ళని లెక్కపెట్టి, పది మందీ ఉన్నారని చూపించారు.", extra: ["was"] },
    {
      en: "The guru had told them to cross the river carefully.",
      te: "నదిని జాగ్రత్తగా దాటమని గురువు గారు వాళ్ళకి ముందే చెప్పారు.",
      extra: ["has"],
    },
    {
      en: "They thanked the traveller and went back to their guru, laughing.",
      te: "వాళ్ళు బాటసారికి థాంక్స్ చెప్పి, నవ్వుకుంటూ గురువు గారి దగ్గరికి వెళ్ళారు.",
      extra: ["go"],
    },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Tell a short tale you know to a friend or a neighbour today. Pause once, just before the funny part.",
    te: "ఈ రోజు మీకు తెలిసిన ఒక చిన్న కథని స్నేహితులకో, పక్కింటివాళ్ళకో చెప్పండి. నవ్వొచ్చే చోటుకి ముందు ఒక్కసారి ఆగండి.",
  },
  words: [
    { en: "disciple", te: "శిష్యుడు" },
    { en: "guru", te: "గురువు" },
    { en: "foolish", te: "తెలివితక్కువ, అమాయకపు" },
    { en: "storyteller", te: "కథకులు, కథ చెప్పేవాళ్ళు" },
    { en: "act out", te: "నటించి చూపించడం" },
  ],
  grammar: ["past-perfect", "past-simple", "reported-speech"],
  topics: ["people", "feelings"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "A whole tale, told your way", te: "పూర్తి కథ, మీ పద్ధతిలో" },
      body: {
        en: "A good tale has a start, a problem and an end. Use the past for events, had with the past form for something earlier, and pause before the funny part.",
        te: "మంచి కథకి మొదలు, ఒక సమస్య, ముగింపు ఉంటాయి. జరిగింది past లో, అంతకుముందు జరిగింది had తో చెప్పి, నవ్వొచ్చే చోటుకి ముందు ఆగండి.",
      },
      bridge: {
        te: ["ప్రతి ఒక్కరూ", "తమని తాము లెక్కపెట్టుకోవడం", "మర్చిపోయారు"],
        en: [
          { text: "Each of them", role: "who" },
          { text: "had forgotten", role: "action" },
          { text: "to count himself.", role: "what" },
        ],
      },
      examples: [
        { en: "The disciples crossed the river and counted themselves.", te: "శిష్యులు నది దాటి, తమని తాము లెక్కపెట్టుకున్నారు." },
        { en: "Each of them had forgotten to count himself.", te: "ప్రతి ఒక్కరూ తమని తాము లెక్కపెట్టుకోవడం మర్చిపోయారు." },
        { en: "A traveller counted them and found all ten.", te: "ఒక బాటసారి వాళ్ళని లెక్కపెట్టి, పది మందీ ఉన్నారని చూపించారు." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Tools of a good storyteller", te: "మంచి కథకుల పనిముట్లు" },
      items: [
        {
          form: "First, then, after that",
          useFor: { en: "Keep the order of events clear.", te: "ఏది ముందు, ఏది తర్వాత అనేది స్పష్టంగా ఉంచడానికి." },
          example: { en: "First, they crossed the river. Then they counted themselves.", te: "ముందు వాళ్ళు నది దాటారు. తర్వాత తమని తాము లెక్కపెట్టుకున్నారు." },
        },
        {
          form: "had + past form",
          useFor: { en: "Something that happened before the main events.", te: "అసలు సంఘటనల కంటే ముందే జరిగినది." },
          example: { en: "The guru had told them to cross the river carefully.", te: "నదిని జాగ్రత్తగా దాటమని గురువు గారు వాళ్ళకి ముందే చెప్పారు." },
        },
        {
          form: "Guess what?",
          useFor: { en: "Stop for a moment before the funny part, so people lean in.", te: "నవ్వొచ్చే చోటుకి ముందు కాసేపు ఆగడానికి; వినేవాళ్ళు ఆసక్తిగా ఎదురుచూస్తారు." },
          example: { en: "And guess what? All ten were there!", te: "ఇంకేముంది? పది మందీ అక్కడే ఉన్నారు!" },
        },
        {
          form: "act out the voices",
          useFor: { en: "Change your voice for each person, and show it with your hands.", te: "ఒక్కో పాత్రకి గొంతు మార్చి, చేతులతో చూపించడానికి." },
          example: { en: "The disciples cried, One of us is missing!", te: "మనలో ఒకరు కనిపించట్లేదు! అని శిష్యులు ఏడ్చారు." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "he-she-s",
      wrong: "The guru always get angry with them in these stories.",
      right: "The guru always gets angry with them in these stories.",
      why: {
        en: "One guru is like he, so a verb about what always happens takes s.",
        te: "ఒక్క గురువు (he లాగా), అందుకే ఎప్పుడూ జరిగేదాన్ని చెప్పే verb కి s వస్తుంది.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "indian-english",
      wrong: "Yesterday night, I told this story at the club.",
      right: "Last night, I told this story at the club.",
      why: {
        en: "English says last night; yesterday goes with morning or evening, never with night. Telugu నిన్న రాత్రి leads to the slip.",
        te: "ఇంగ్లీష్‌లో last night అంటారు; yesterday ని morning, evening తో వాడతారు, night తో కాదు. 'నిన్న రాత్రి' వల్ల ఈ తప్పు వస్తుంది.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: { en: "Which sentence shows that the forgetting came before the counting?", te: "లెక్కపెట్టడానికి ముందే మర్చిపోయారని ఏ వాక్యం చూపిస్తుంది?" },
      options: [
        "They counted, but each of them had forgotten to count himself.",
        "They counted, but each of them forgets to count himself.",
        "They counted, but each of them is forgetting to count himself.",
      ],
      answer: 0,
      why: {
        en: "Had with the past form shows the earlier mistake behind what happened next.",
        te: "had + past form తర్వాత జరిగినదాని వెనక ఉన్న ముందటి పొరపాటుని చూపిస్తుంది.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "They counted again and again, ___ they still found only nine.",
      te: "మళ్ళీ మళ్ళీ లెక్కపెట్టారు, అయినా తొమ్మిది మందే కనిపించారు.",
      options: ["but", "so", "because"],
      answer: 0,
      why: {
        en: "But joins two ideas that go against each other: they tried hard, yet the answer stayed wrong.",
        te: "ఒకదానికొకటి వ్యతిరేకంగా ఉన్న రెండు మాటల్ని but కలుపుతుంది: బాగా ప్రయత్నించారు, అయినా జవాబు తప్పే.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "be",
      prompt: { en: "Which is the best way to end this tale?", te: "ఈ కథని ముగించడానికి ఏది సరైనది?" },
      options: [
        "They were all safe, and they laughed at their mistake.",
        "They all safe, and they laughed at their mistake.",
        "They were all safe, and they laughed on their mistake.",
      ],
      answer: 0,
      why: {
        en: "Safe tells how they were, so English needs were; Telugu needs no such word. We laugh at something, never on it.",
        te: "safe వాళ్ళ స్థితి చెప్తుంది, అందుకే were కావాలి; తెలుగులో అలాంటి పదం అక్కర్లేదు. నవ్వడం laugh at, on కాదు.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "plural",
      sentence: "The traveller counted them and found all ten disciple.",
      wrongIndex: 8,
      fix: "The traveller counted them and found all ten disciples.",
      why: {
        en: "After a number above one, the word takes s, just as Telugu says శిష్యులు.",
        te: "ఒకటి కంటే ఎక్కువ అయితే పదానికి s రావాలి; తెలుగులో 'శిష్యులు' అన్నట్టే.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "article",
      situation: {
        en: "At the senior citizens' club, start your tale in a friendly way.",
        te: "సీనియర్ సిటిజన్స్ క్లబ్‌లో, స్నేహంగా మీ కథ మొదలుపెట్టండి.",
      },
      expected: [
        "Let me tell you a funny story.",
        "Let me tell you a funny story about some foolish disciples.",
        "I'd like to tell you a funny story.",
      ],
      options: ["Let me tell you a funny story.", "Let me say you a funny story.", "Let me tell you funny story."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "he-she-s",
      situation: {
        en: "Your listeners ask why the disciples found only nine. Tell them.",
        te: "శిష్యులకి తొమ్మిది మందే ఎందుకు కనిపించారని వినేవాళ్ళు అడిగారు. చెప్పండి.",
      },
      expected: [
        "Each of them had forgotten to count himself.",
        "Each one had forgotten to count himself.",
        "They had forgotten to count themselves.",
      ],
      options: [
        "Each of them had forgotten to count himself.",
        "Each of them have forgotten to count himself.",
        "Each of them had forgotten to count him.",
      ],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "A tale at the club", te: "క్లబ్‌లో ఒక కథ" },
    scene: {
      en: "It is story evening at the senior citizens' club. Narayana, the club secretary, calls you to the front.",
      te: "సీనియర్ సిటిజన్స్ క్లబ్‌లో కథల సాయంత్రం. క్లబ్ సెక్రటరీ నారాయణ గారు మిమ్మల్ని ముందుకు పిలిచారు.",
    },
    partner: { en: "Narayana (the club secretary)", te: "నారాయణ (క్లబ్ సెక్రటరీ)" },
    voice: "b",
    skills: [
      { id: "tale", label: { en: "Telling a whole tale", te: "పూర్తి కథ చెప్పడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Friends, our next storyteller is ready. Over to you!",
        te: "మిత్రులారా, మన తర్వాతి కథకులు రెడీగా ఉన్నారు. ఇక మీరే!",
        hint: { en: "Thank him, and say which tale you will tell.", te: "ఆయనకి థాంక్స్ చెప్పి, ఏ కథ చెప్తారో చెప్పండి." },
        replies: [
          { say: "Thank you. Today, I'll tell you a story about Paramanandayya's disciples.", good: true, skill: "tale" },
          { say: "Thank you. Today, I'll tell you story about Paramanandayya's disciples.", good: false, skill: "tale", fixIt: "article" },
        ],
      },
      {
        partner: "Oh, those foolish disciples! What did they do this time?",
        te: "ఓ, ఆ అమాయకపు శిష్యులా! ఈసారి వాళ్ళు ఏం చేశారు?",
        hint: { en: "Say what they did at the river, and what they found when they counted.", te: "నది దగ్గర వాళ్ళు ఏం చేశారో, లెక్కపెట్టినప్పుడు ఏం తెలిసిందో చెప్పండి." },
        replies: [
          { say: "They crossed a river, counted themselves and found only nine!", good: true, skill: "tale" },
          { say: "They crossed a river, count themselves and found only nine!", good: false, skill: "tale" },
        ],
      },
      {
        partner: "Only nine? So where was the tenth one?",
        te: "తొమ్మిది మందేనా? మరి పదో వాడు ఎక్కడ?",
        hint: { en: "Pause for a moment, then give the funny reason.", te: "కాసేపు ఆగి, నవ్వొచ్చే కారణం చెప్పండి." },
        replies: [
          { say: "Well, guess what? Each of them had forgotten to count himself!", good: true, skill: "tale" },
          {
            say: "Please don't interrupt me. Let me finish first.",
            good: false,
            skill: "polite",
            react: { en: "Sorry, sorry! Please go on.", te: "సారీ, సారీ అండీ! కానివ్వండి." },
          },
        ],
      },
      {
        partner: "Ha ha! Wonderful! Thank you for that lovely story.",
        te: "హహ్హా! అద్భుతం! మంచి కథ చెప్పినందుకు థాంక్స్.",
        hint: { en: "Thank everyone for listening, and say you hope they enjoyed it.", te: "విన్నందుకు అందరికీ థాంక్స్ చెప్పి, అందరికీ నచ్చిందని ఆశిస్తున్నట్టు చెప్పండి." },
        replies: [
          { say: "Thank you all for listening. I hope everyone liked it!", good: true, skill: "polite" },
          { say: "Thank you all for listening. I hope you enjoyed it!", good: true, skill: "polite" },
          { say: "Thank you all for listening. I hope everyone like it!", good: false, skill: "polite", fixIt: "he-she-s" },
        ],
      },
    ],
  },
};
