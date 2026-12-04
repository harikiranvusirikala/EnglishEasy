import type { Lesson } from "../../types";

/** Week 106, Day 1 (CURRICULUM §6): defining a problem clearly — The problem is that the tanker comes at a different time every day. It's been happening since … */
export const day: Lesson = {
  id: "solve-together-whats-the-problem",
  kind: "lesson",
  title: { en: "What Exactly Is the Problem?", te: "అసలు సమస్య ఏంటి?" },
  subtitle: "The problem is that … It's been happening since …",
  summary: {
    en: "Learn to say a problem clearly, and since when: The problem is that the tanker comes at a different time every day. It's been happening since the pipeline work started.",
    te: "సమస్యని, అది ఎప్పటి నుంచో స్పష్టంగా చెప్పడం నేర్చుకుందాం: The problem is that the tanker comes at a different time every day. It's been happening since the pipeline work started.",
  },
  seo: {
    title: "Explaining a Problem Clearly in English for Telugu Speakers",
    description:
      "Say The problem is that … and It's been happening since … to explain a colony problem. Simple lessons for Telugu speakers.",
  },
  pattern: [
    { text: "The problem is that", role: "what" },
    { text: "the tanker", role: "who" },
    { text: "comes", role: "action" },
    { text: "at a different time", role: "when" },
  ],
  core: [
    { en: "The problem is that the tanker comes at a different time every day.", te: "సమస్య ఏంటంటే, tanker రోజూ ఒక్కో టైమ్‌కి వస్తోంది.", extra: ["in"] },
    { en: "It's been happening since the pipeline work started.", te: "pipeline పని మొదలైనప్పటి నుంచి ఇలా జరుగుతోంది.", extra: ["from"] },
    { en: "The water supply has been irregular for two weeks.", te: "రెండు వారాలుగా నీళ్ళు ఒక పద్ధతి లేకుండా వస్తున్నాయి.", extra: ["since"] },
    { en: "Since when has this been happening?", te: "ఇది ఎప్పటి నుంచి జరుగుతోంది?", extra: ["from"] },
    { en: "Nobody knows when the tanker will come.", te: "tanker ఎప్పుడు వస్తుందో ఎవరికీ తెలీదు.", extra: ["does"] },
    { en: "The root cause is the broken valve near the main road.", te: "అసలు కారణం మెయిన్ రోడ్డు దగ్గర పాడైపోయిన valve.", extra: ["causes"] },
    { en: "Because of the shortage, we get water only twice a week.", te: "నీళ్ళ కొరత వల్ల వారానికి రెండుసార్లే నీళ్ళు వస్తున్నాయి.", extra: ["weeks"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Think of one small problem in your street. Say it aloud in two sentences: The problem is that … It's been happening since …",
    te: "మీ వీధిలో ఒక చిన్న సమస్య గుర్తు చేసుకోండి. దాన్ని రెండు వాక్యాల్లో గట్టిగా చెప్పండి: The problem is that … It's been happening since …",
  },
  words: [
    { en: "the problem is that", te: "సమస్య ఏంటంటే" },
    { en: "root cause", te: "అసలు కారణం, మూల కారణం" },
    { en: "pipeline", te: "నీళ్ళ పైపు లైన్, pipeline" },
    { en: "irregular", te: "ఒక పద్ధతి లేకుండా, ఒక్కోసారి ఒక్కోలా" },
    { en: "shortage", te: "కొరత" },
  ],
  grammar: ["present-perfect-continuous", "present-perfect", "prepositions"],
  topics: ["neighbours", "home", "time"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Say the problem clearly", te: "సమస్యని స్పష్టంగా చెప్పండి" },
      body: {
        en: "Start with The problem is that, and say what happens. Then say since when: It's been happening since the pipeline work started.",
        te: "ముందు The problem is that అని, ఏం జరుగుతోందో చెప్పండి. తర్వాత ఎప్పటి నుంచో: It's been happening since …",
      },
      bridge: {
        te: ["సమస్య ఏంటంటే,", "tanker", "రోజూ ఒక్కో టైమ్‌కి", "వస్తోంది"],
        en: [
          { text: "The problem is that", role: "what" },
          { text: "the tanker", role: "who" },
          { text: "comes", role: "action" },
          { text: "at a different time", role: "when" },
        ],
      },
      examples: [
        { en: "The problem is that the tanker comes at a different time every day.", te: "సమస్య ఏంటంటే, tanker రోజూ ఒక్కో టైమ్‌కి వస్తోంది." },
        { en: "It's been happening since the pipeline work started.", te: "pipeline పని మొదలైనప్పటి నుంచి ఇలా జరుగుతోంది." },
        { en: "The water supply has been irregular for two weeks.", te: "రెండు వారాలుగా నీళ్ళు ఒక పద్ధతి లేకుండా వస్తున్నాయి." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "The parts of a clear problem", te: "స్పష్టమైన సమస్యలో భాగాలు" },
      items: [
        {
          form: "The problem is that …",
          useFor: { en: "Say what goes wrong.", te: "ఏం తప్పు జరుగుతోందో చెప్పడానికి." },
          example: { en: "The problem is that the tanker comes at a different time every day.", te: "సమస్య ఏంటంటే, tanker రోజూ ఒక్కో టైమ్‌కి వస్తోంది." },
        },
        {
          form: "since + a day or an event",
          useFor: { en: "Say when it started.", te: "ఎప్పుడు మొదలైందో చెప్పడానికి." },
          example: { en: "It's been happening since the pipeline work started.", te: "pipeline పని మొదలైనప్పటి నుంచి ఇలా జరుగుతోంది." },
        },
        {
          form: "for + a length of time",
          useFor: { en: "Say how long it has gone on.", te: "ఎంత కాలంగా జరుగుతోందో చెప్పడానికి." },
          example: { en: "The water supply has been irregular for two weeks.", te: "రెండు వారాలుగా నీళ్ళు ఒక పద్ధతి లేకుండా వస్తున్నాయి." },
        },
        {
          form: "The root cause is …",
          useFor: { en: "Say the reason behind it all.", te: "అన్నిటి వెనక ఉన్న కారణం చెప్పడానికి." },
          example: { en: "The root cause is the broken valve near the main road.", te: "అసలు కారణం మెయిన్ రోడ్డు దగ్గర పాడైపోయిన valve." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "question",
      wrong: "Nobody knows when will the tanker come.",
      right: "Nobody knows when the tanker will come.",
      why: {
        en: "A question inside a sentence keeps the normal order: who first, then will.",
        te: "వాక్యం మధ్యలో ప్రశ్న వస్తే మామూలు వరుసే: ముందు ఎవరు, తర్వాత will.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "preposition",
      wrong: "It's been happening from last Monday.",
      right: "It's been happening since last Monday.",
      why: {
        en: "For the day it started, English says since; Telugu నుంచి makes people say from.",
        te: "మొదలైన రోజు చెప్పాలంటే since; తెలుగు 'నుంచి' వల్ల from అనేస్తాం.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "article",
      prompt: {
        en: "A neighbour asks what is wrong with the water. Say the problem clearly.",
        te: "నీళ్ళకి ఏమైందని పక్కింటివారు అడుగుతున్నారు. సమస్యని స్పష్టంగా చెప్పండి.",
      },
      options: [
        "The problem is that the tanker comes late every day.",
        "Problem is that tanker comes late every day.",
        "The problem is that the tanker come late every day.",
      ],
      answer: 0,
      why: {
        en: "Both problem and tanker need the in front, and one tanker takes comes, with s.",
        te: "problem, tanker రెండిటి ముందూ the కావాలి; ఒక్క tanker కాబట్టి come కాదు, s తో comes.",
      },
    },
    {
      id: "p2",
      type: "readIt",
      kind: "sign",
      heading: "Sri Sai Nagar Colony: Notice",
      lines: [
        "Water tanker timings from 10 June",
        "Lanes 1 to 4: 6 am to 8 am",
        "Lanes 5 to 8: 4 pm to 6 pm",
        "Please keep your drums ready on time.",
        "The tanker will wait only 10 minutes in each lane.",
        "Colony Committee",
      ],
      prompt: { en: "You live in Lane 6. When does the tanker come to your lane?", te: "మీరు ఆరో లైన్‌లో ఉంటారు. మీ లైన్‌కి tanker ఎప్పుడు వస్తుంది?" },
      options: ["4 pm to 6 pm", "6 am to 8 am", "For 10 minutes at 6 am"],
      answer: 0,
      why: {
        en: "The third line gives the evening time for lanes five to eight.",
        te: "మూడో లైన్‌లో ఐదు నుంచి ఎనిమిది లైన్లకి సాయంత్రం టైమ్ ఉంది.",
      },
      say: "Lanes 5 to 8, 4 pm to 6 pm.",
    },
    {
      id: "p3",
      type: "fillBlank",
      fixIt: "preposition",
      sentence: "The supply has been irregular ___ two weeks.",
      te: "రెండు వారాలుగా నీళ్ళు ఒక పద్ధతి లేకుండా వస్తున్నాయి.",
      options: ["for", "since", "from"],
      answer: 0,
      why: {
        en: "With a length of time, use for; since needs a starting point, like Monday.",
        te: "ఎంత కాలమో చెప్తే for; since తర్వాత మొదలైన రోజు రావాలి, Monday లాగా.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "he-she-s",
      sentence: "The tanker driver come at a different time every day.",
      wrongIndex: 3,
      fix: "The tanker driver comes at a different time every day.",
      why: {
        en: "One person, like he, adds s to the verb for a habit; Telugu verbs don't change this way.",
        te: "ఒక్కరైతే (he లాగా) రోజూ జరిగేదానికి verb కి s; తెలుగులో verb ఇలా మారదు.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "plural",
      situation: {
        en: "The committee asks how long the water has been irregular. It's three weeks.",
        te: "నీళ్ళు ఎన్నాళ్ళుగా సరిగ్గా రావట్లేదని కమిటీ అడుగుతోంది. మూడు వారాలు అయింది.",
      },
      expected: ["It's been happening for three weeks.", "For three weeks.", "It's been irregular for three weeks."],
      options: ["It's been happening for three weeks.", "It's been happening for three week.", "It's happening since three weeks."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "question",
      situation: {
        en: "A neighbour says her tap has been dry for days. Ask since when.",
        te: "తన కుళాయి కొన్ని రోజులుగా ఎండిపోయిందని పక్కింటావిడ చెప్తున్నారు. ఎప్పటి నుంచో అడగండి.",
      },
      expected: ["Since when has this been happening?", "Since when has it been dry?", "How long has this been happening?"],
      options: ["Since when has this been happening?", "Since when this has been happening?", "From when this is happening?"],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Talking about the water timings", te: "నీళ్ళ టైమింగ్స్ గురించి మాట్లాడటం" },
    scene: {
      en: "It is morning in your lane. Your neighbour Rani is standing at her gate with empty water drums.",
      te: "మీ సందులో పొద్దున. పక్కింటి రాణి గారు ఖాళీ నీళ్ళ డ్రమ్ములతో తమ గేట్ దగ్గర నిలబడి ఉన్నారు.",
    },
    partner: { en: "Rani (a neighbour)", te: "రాణి (పక్కింటావిడ)" },
    skills: [
      { id: "problem", label: { en: "Saying the problem clearly", te: "సమస్యని స్పష్టంగా చెప్పడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Good morning! Did you get water today? I waited till eleven.",
        te: "గుడ్ మార్నింగ్! ఈ రోజు మీకు నీళ్ళు వచ్చాయా? నేను పదకొండు దాకా ఎదురుచూశాను.",
        hint: { en: "Say no, and say what the problem with the tanker is.", te: "రాలేదని చెప్పి, tanker తో సమస్య ఏంటో చెప్పండి." },
        replies: [
          { say: "No, I didn't. The problem is that the tanker comes at a different time every day.", good: true, skill: "problem" },
          { say: "No, I didn't. The problem is that the tanker come at a different time every day.", good: false, skill: "problem", fixIt: "he-she-s" },
        ],
      },
      {
        partner: "Yes, it's so confusing. Since when has this been happening?",
        te: "అవును, చాలా గందరగోళంగా ఉంది. ఇది ఎప్పటి నుంచి జరుగుతోంది?",
        hint: { en: "Say it started with the pipeline work.", te: "pipeline పని మొదలైనప్పుడు మొదలైందని చెప్పండి." },
        replies: [
          { say: "It's been happening since the pipeline work started.", good: true, skill: "problem" },
          { say: "It's happening from the pipeline work started.", good: false, skill: "problem", fixIt: "preposition" },
        ],
      },
      {
        partner: "I saw a pipe leaking near the main road yesterday.",
        te: "నిన్న మెయిన్ రోడ్డు దగ్గర ఒక పైపు లీక్ అవుతుంటే చూశాను.",
        hint: { en: "Say calmly that this may be the root cause.", te: "అదే అసలు కారణం కావచ్చని ప్రశాంతంగా చెప్పండి." },
        replies: [
          { say: "Oh! Maybe that's the root cause of the problem.", good: true, skill: "problem" },
          {
            say: "Then why are you only telling me now?",
            good: false,
            skill: "polite",
            react: { en: "Sorry, I thought someone had already called them.", te: "సారీ అండీ, ఇప్పటికే ఎవరో ఫోన్ చేశారనుకున్నాను." },
          },
        ],
      },
      {
        partner: "Shall we tell the colony secretary together this evening?",
        te: "ఈ సాయంత్రం ఇద్దరం కలిసి colony secretary గారికి చెప్దామా?",
        hint: { en: "Agree, and say where and when to meet.", te: "ఒప్పుకుని, ఎక్కడ, ఎన్నింటికి కలవాలో చెప్పండి." },
        replies: [
          { say: "Yes, let's. I'll meet you at the gate at six.", good: true, skill: "polite" },
          { say: "Good idea. Let's meet near the gate at six.", good: true, skill: "polite" },
          { say: "Yes, let's. I'll meet you at gate at six.", good: false, skill: "polite", fixIt: "article" },
        ],
      },
    ],
  },
};
