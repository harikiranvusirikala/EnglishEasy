import type { Lesson } from "../../types";

/** Week 86, Day 5 (CURRICULUM §6): retelling an interview, questions and requests together — They asked why I wanted the job and when I could start. */
export const day: Lesson = {
  id: "they-asked-at-the-interview",
  kind: "lesson",
  title: { en: "At the Interview", te: "ఇంటర్వ్యూలో ఏం అడిగారంటే" },
  subtitle: "They asked why I wanted the job.",
  summary: {
    en: "Learn to retell an interview, with questions and requests together: They asked why I wanted the job and when I could start.",
    te: "ఇంటర్వ్యూలో అడిగిన ప్రశ్నలు, చెప్పిన పనులు కలిపి ఇంకొకరికి చెప్పడం నేర్చుకుందాం: They asked why I wanted the job and when I could start.",
  },
  seo: {
    title: "Retelling an Interview in English for Telugu Speakers",
    description:
      "Say They asked why I wanted the job and They asked me to send my certificates. Simple lessons for Telugu speakers on retelling an interview.",
  },
  pattern: [
    { text: "They", role: "who" },
    { text: "asked", role: "action" },
    { text: "why", role: "what" },
    { text: "I wanted the job.", role: "what" },
  ],
  core: [
    { en: "They asked why I wanted the job.", te: "నాకు ఈ ఉద్యోగం ఎందుకు కావాలని వాళ్ళు అడిగారు.", extra: ["did"] },
    { en: "They asked me when I could start.", te: "నేను ఎప్పటి నుంచి చేరగలనని వాళ్ళు అడిగారు.", extra: ["can"] },
    { en: "The librarian asked if I had any experience.", te: "నాకు ఏమైనా అనుభవం ఉందా అని లైబ్రేరియన్ అడిగారు.", extra: ["do"] },
    { en: "They asked me to send my certificates by email.", te: "నా సర్టిఫికెట్లు email లో పంపమని వాళ్ళు అడిగారు.", extra: ["certificate"] },
    { en: "She asked how many hours I could work in a week.", te: "వారానికి నేను ఎన్ని గంటలు పని చేయగలనని ఆవిడ అడిగారు.", extra: ["hour"] },
    { en: "In the end, they said they would call me on Monday.", te: "చివరికి, సోమవారం ఫోన్ చేస్తామని వాళ్ళు చెప్పారు.", extra: ["will"] },
    { en: "I told them I had worked as a clerk for thirty years.", te: "ముప్పై ఏళ్ళు clerk గా పని చేశానని వాళ్ళకి చెప్పాను.", extra: ["have"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Remember any interview or form from your life. Say aloud two things they asked you: They asked where I lived. They asked if I had a phone.",
    te: "మీ జీవితంలో ఏదైనా ఇంటర్వ్యూ గానీ form గానీ గుర్తు చేసుకోండి. వాళ్ళు అడిగిన రెండు విషయాలు గట్టిగా చెప్పండి: They asked where I lived. They asked if I had a phone.",
  },
  words: [
    { en: "interview", te: "ఇంటర్వ్యూ, ఉద్యోగానికి ముందు అడిగే ప్రశ్నలు" },
    { en: "part-time", te: "రోజంతా కాకుండా కొన్ని గంటలు" },
    { en: "librarian", te: "లైబ్రరీ చూసుకునేవారు" },
    { en: "selected", te: "ఎంపిక అయ్యారు" },
    { en: "joining date", te: "ఉద్యోగంలో చేరే తేదీ" },
  ],
  grammar: ["reported-speech", "question-words", "can-could"],
  topics: ["offices", "people", "feelings"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Retelling an interview", te: "ఇంటర్వ్యూ గురించి చెప్పడం" },
      body: {
        en: "Retelling an interview mixes everything: asked why, asked if and asked me to. After the question word, keep normal order, and can becomes could.",
        te: "ఇంటర్వ్యూ గురించి చెప్పేటప్పుడు అన్నీ కలుస్తాయి: asked why, asked if, asked me to. ప్రశ్న పదం తర్వాత మామూలు వరుసే; can అనేది could అవుతుంది.",
      },
      bridge: {
        te: ["నాకు ఈ ఉద్యోగం", "ఎందుకు కావాలని", "వాళ్ళు అడిగారు"],
        en: [
          { text: "They", role: "who" },
          { text: "asked", role: "action" },
          { text: "why", role: "what" },
          { text: "I wanted the job.", role: "what" },
        ],
      },
      examples: [
        { en: "They asked why I wanted the job.", te: "నాకు ఈ ఉద్యోగం ఎందుకు కావాలని వాళ్ళు అడిగారు." },
        { en: "They asked me when I could start.", te: "నేను ఎప్పటి నుంచి చేరగలనని వాళ్ళు అడిగారు." },
        { en: "The librarian asked if I had any experience.", te: "నాకు ఏమైనా అనుభవం ఉందా అని లైబ్రేరియన్ అడిగారు." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Four ways to pass it on", te: "చెప్పడానికి నాలుగు దారులు" },
      items: [
        {
          form: "asked why, when, how many …",
          useFor: { en: "A question with a question word: normal order, no did.", te: "ప్రశ్న పదం ఉన్న ప్రశ్న: మామూలు వరుస, did రాదు." },
          example: { en: "They asked why I wanted the job.", te: "నాకు ఈ ఉద్యోగం ఎందుకు కావాలని వాళ్ళు అడిగారు." },
        },
        {
          form: "asked if …",
          useFor: { en: "A yes or no question.", te: "అవునా, లేదా ప్రశ్న." },
          example: { en: "The librarian asked if I had any experience.", te: "నాకు ఏమైనా అనుభవం ఉందా అని లైబ్రేరియన్ అడిగారు." },
        },
        {
          form: "asked me to …",
          useFor: { en: "A request: the plain action after to.", te: "అడిగిన పని: to తర్వాత మామూలు verb." },
          example: { en: "They asked me to send my certificates by email.", te: "నా సర్టిఫికెట్లు email లో పంపమని వాళ్ళు అడిగారు." },
        },
        {
          form: "said they would …",
          useFor: { en: "A promise: will becomes would.", te: "మాట ఇచ్చినప్పుడు: will అనేది would అవుతుంది." },
          example: { en: "In the end, they said they would call me on Monday.", te: "చివరికి, సోమవారం ఫోన్ చేస్తామని వాళ్ళు చెప్పారు." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "question",
      wrong: "They asked me when can I start.",
      right: "They asked me when I could start.",
      why: {
        en: "Pass it on in normal order, I first and then could; can moves back to could.",
        te: "మామూలు వరుసలో చెప్పండి: ముందు I, తర్వాత could; can గతంలోకి వెళ్ళి could అవుతుంది.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "plural",
      wrong: "They asked for some informations about my work.",
      right: "They asked for some information about my work.",
      why: {
        en: "Information never takes s in English, even for many facts; Telugu వివరాలు is plural, so people add s.",
        te: "ఇంగ్లీష్‌లో information కి ఎప్పుడూ s రాదు, ఎన్ని విషయాలైనా; తెలుగులో 'వివరాలు' బహువచనం కాబట్టి s చేర్చేస్తాం.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "question",
      prompt: {
        en: "The interviewer asked you: Why do you want this job? Tell your friend what she asked.",
        te: "ఇంటర్వ్యూ చేసిన ఆవిడ మిమ్మల్ని Why do you want this job? అని అడిగారు. ఆవిడ ఏం అడిగారో స్నేహితులకి చెప్పండి.",
      },
      options: ["She asked why I wanted the job.", "She asked why do I want the job.", "She asked that why I wanted the job."],
      answer: 0,
      why: {
        en: "Keep normal order with no do, and never put that before why.",
        te: "do లేకుండా మామూలు వరుసే; why ముందు that ఎప్పుడూ రాదు.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "She asked how many hours I ___ work in a week.",
      te: "వారానికి నేను ఎన్ని గంటలు పని చేయగలనని ఆవిడ అడిగారు.",
      options: ["could", "can I", "did"],
      answer: 0,
      why: {
        en: "After I comes could, in normal order; can I is the order of the real question.",
        te: "I తర్వాత could, మామూలు వరుసలో; can I అనేది అసలు ప్రశ్నలోని వరుస.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "article",
      prompt: {
        en: "Your friend asks what kind of job it is. It's for three mornings a week.",
        te: "అది ఎలాంటి ఉద్యోగం అని స్నేహితులు అడుగుతున్నారు. వారానికి మూడు రోజులు, పొద్దున పూట మాత్రమే.",
      },
      options: ["It's a part-time job.", "It's part-time job.", "It's one part-time job."],
      answer: 0,
      why: {
        en: "One job you describe takes a; one sounds like counting, from Telugu ఒక.",
        te: "ఒక ఉద్యోగం గురించి వివరిస్తే a వాడాలి; one అంటే లెక్క పెట్టినట్టు, తెలుగు 'ఒక' నుంచి వచ్చే అలవాటు.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "question",
      sentence: "The librarian asked me where did I work before.",
      wrongIndex: 5,
      fix: "The librarian asked me where I had worked before.",
      why: {
        en: "A passed-on question has no did; the action moves back to had worked.",
        te: "చెప్పే ప్రశ్నలో did రాదు; పని గతంలోకి వెళ్ళి had worked అవుతుంది.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "preposition",
      situation: {
        en: "The interviewer asked you: Can you work on Saturdays? Tell your friend what she asked.",
        te: "ఇంటర్వ్యూ చేసిన ఆవిడ Can you work on Saturdays? అని అడిగారు. ఆవిడ ఏం అడిగారో స్నేహితులకి చెప్పండి.",
      },
      expected: ["She asked if I could work on Saturdays.", "She asked whether I could work on Saturdays.", "She asked me if I could work on Saturdays."],
      options: ["She asked if I could work on Saturdays.", "She asked could I work on Saturdays.", "She asked if I could work in Saturdays."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      situation: {
        en: "Your friend asks how the interview ended. They promised to call you on Monday about the joining date.",
        te: "ఇంటర్వ్యూ ఎలా ముగిసిందని స్నేహితులు అడుగుతున్నారు. joining date గురించి సోమవారం ఫోన్ చేస్తామని వాళ్ళు మాట ఇచ్చారు.",
      },
      expected: ["They said they would call me on Monday.", "They told me they would call on Monday.", "They said they'd call me on Monday."],
      options: ["They said they would call me on Monday.", "They said me they would call on Monday.", "They said they would calling me on Monday."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "How was the interview?", te: "ఇంటర్వ్యూ ఎలా జరిగింది?" },
    scene: {
      en: "This morning you had an interview for a part-time job at the town library. Your friend Swapna meets you at the vegetable shop.",
      te: "ఈ రోజు పొద్దున ఊరి లైబ్రరీలో part-time ఉద్యోగానికి మీకు ఇంటర్వ్యూ జరిగింది. కూరగాయల షాప్ దగ్గర మీ స్నేహితురాలు స్వప్న గారు కలిశారు.",
    },
    partner: { en: "Swapna (a friend)", te: "స్వప్న (స్నేహితురాలు)" },
    skills: [
      { id: "report", label: { en: "Retelling questions and requests", te: "ప్రశ్నలు, పనులు చెప్పడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Hello! How was your interview at the library?",
        te: "హలో! లైబ్రరీలో మీ ఇంటర్వ్యూ ఎలా జరిగింది?",
        hint: { en: "Say it went well, and pass on their first question, about your reason.", te: "బాగా జరిగిందని చెప్పి, మీ కారణం గురించి వాళ్ళు మొదట అడిగిన ప్రశ్న చెప్పండి." },
        replies: [
          { say: "It went well, thank you. First they asked why I wanted the job.", good: true, skill: "report" },
          { say: "It went well, thank you. First they asked why did I want the job.", good: false, skill: "report", fixIt: "question" },
        ],
      },
      {
        partner: "That's a good question. What did you tell them?",
        te: "మంచి ప్రశ్న. మీరు ఏం చెప్పారు?",
        hint: { en: "Say what you told them: you love books, and you have free time now.", te: "మీరు ఏం చెప్పారో చెప్పండి: మీకు పుస్తకాలు ఇష్టం, ఇప్పుడు ఖాళీ టైమ్ ఉంది." },
        replies: [
          { say: "I told them I loved books and had free time now.", good: true, skill: "report" },
          { say: "I said I love books and I have free time now.", good: true, skill: "report" },
          {
            say: "That's my business. Why do you ask?",
            good: false,
            skill: "polite",
            react: { en: "Sorry! I was just happy for you.", te: "సారీ అండీ! మీ కోసం సంతోషపడ్డానంతే." },
          },
        ],
      },
      {
        partner: "Did they ask about your experience?",
        te: "మీ అనుభవం గురించి అడిగారా?",
        hint: { en: "Say yes, and pass on what you told them about your thirty years as a clerk.", te: "అవును అని చెప్పి, clerk గా మీ ముప్పై ఏళ్ళ గురించి వాళ్ళకి ఏం చెప్పారో చెప్పండి." },
        replies: [
          { say: "Yes. I told them I had worked as a clerk for thirty years.", good: true, skill: "report" },
          { say: "Yes. I told them I am working as a clerk since thirty years.", good: false, skill: "report", fixIt: "duration" },
        ],
      },
      {
        partner: "Wonderful! When will you know if you are selected?",
        te: "చాలా బాగుంది! మీరు ఎంపిక అయ్యారో లేదో ఎప్పుడు తెలుస్తుంది?",
        hint: { en: "Pass on their promise about Monday, and say you are hopeful.", te: "సోమవారం గురించి వాళ్ళు ఇచ్చిన మాట చెప్పి, మీకు ఆశగా ఉందని చెప్పండి." },
        replies: [
          { say: "They said they would call me on Monday. Let's hope!", good: true, skill: "report" },
          { say: "They told they would call me on Monday. Let's hope!", good: false, skill: "report" },
        ],
      },
    ],
  },
};
