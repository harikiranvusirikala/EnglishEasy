import type { Lesson } from "../../types";

/** Week 102, Day 4 (CURRICULUM §6): a talk is not a chat — full sentences, pauses, looking at people, a few notes instead of reading (To put it simply, we need more volunteers.). */
export const day: Lesson = {
  id: "one-minute-talk-not-chat",
  kind: "lesson",
  title: { en: "A Talk, Not a Chat", te: "కబుర్లు కాదు, ప్రసంగం" },
  subtitle: "full sentences, pauses, eyes on people",
  summary: {
    en: "Learn how a short talk differs from a chat: full sentences, a pause after each point, and eyes on people, not on paper. Let me give you an example. To put it simply, we need more volunteers.",
    te: "చిన్న ప్రసంగం కబుర్లకి ఎలా వేరో నేర్చుకుందాం: పూర్తి వాక్యాలు, ప్రతి పాయింట్ తర్వాత చిన్న ఆగడం, కాగితం వైపు కాదు మనుషుల వైపు చూపు. Let me give you an example. To put it simply, we need more volunteers.",
  },
  seo: {
    title: "Giving a Talk, Not a Chat, in English for Telugu Speakers",
    description:
      "Use full sentences, pause after each point and look at people. Say To put it simply, we need more volunteers. Lessons for Telugu speakers.",
  },
  pattern: [
    { text: "To put it simply,", role: "when" },
    { text: "we", role: "who" },
    { text: "need", role: "action" },
    { text: "more volunteers", role: "what" },
  ],
  core: [
    { en: "Let me give you an example.", te: "మీకు ఒక ఉదాహరణ చెప్తాను.", extra: ["to"] },
    { en: "To put it simply, we need more volunteers.", te: "సింపుల్‌గా చెప్పాలంటే, మనకి ఇంకా ఎక్కువ మంది volunteers కావాలి.", extra: ["volunteer"] },
    { en: "Let me say that again.", te: "అది మళ్ళీ చెప్తాను.", extra: ["tell"] },
    { en: "Look at the people, not at your paper.", te: "కాగితం వైపు కాదు, మనుషుల వైపు చూడండి.", extra: ["on"] },
    { en: "Speak slowly, and stop for a second after each point.", te: "నెమ్మదిగా మాట్లాడండి, ప్రతి పాయింట్ తర్వాత ఒక క్షణం ఆగండి.", extra: ["stopping"] },
    { en: "In a talk, use full sentences, not just one or two words.", te: "ప్రసంగంలో ఒకటి రెండు మాటలు కాదు, పూర్తి వాక్యాలు చెప్పండి.", extra: ["sentence"] },
    { en: "Don't read every word; just keep a few notes.", te: "ప్రతి మాటా చదవకండి; కొన్ని నోట్స్ మాత్రం దగ్గర పెట్టుకోండి.", extra: ["reading"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Say one point aloud in front of a mirror, in a full sentence. Look up at yourself, and pause at the end.",
    te: "అద్దం ముందు ఒక పాయింట్ పూర్తి వాక్యంలో గట్టిగా చెప్పండి. తల ఎత్తి మిమ్మల్ని మీరు చూసుకోండి, చివర్లో కాసేపు ఆగండి.",
  },
  words: [
    { en: "notes", te: "చిన్న చిన్న నోట్స్" },
    { en: "eye contact", te: "కళ్ళలోకి చూసి మాట్లాడటం" },
    { en: "to put it simply", te: "సింపుల్‌గా చెప్పాలంటే" },
    { en: "slow down", te: "వేగం తగ్గించడం, నెమ్మదిగా మాట్లాడటం" },
    { en: "mumble", te: "గొణగడం, నోట్లోనే మాట్లాడటం" },
  ],
  grammar: ["imperatives", "politeness-softening", "question-words"],
  topics: ["people", "neighbours", "feelings"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "A talk is not a chat", te: "ప్రసంగం అంటే కబుర్లు కాదు" },
      body: {
        en: "In a chat, short bits are fine. In a talk, use full sentences, stop after each point, and look at people, not at your paper.",
        te: "కబుర్లలో చిన్న మాటలు చాలు. ప్రసంగంలో పూర్తి వాక్యాలు చెప్పండి, ప్రతి పాయింట్ తర్వాత ఆగండి, కాగితం వైపు కాదు మనుషుల వైపు చూడండి.",
      },
      bridge: {
        te: ["సింపుల్‌గా చెప్పాలంటే,", "మనకి", "ఎక్కువ మంది volunteers", "కావాలి"],
        en: [
          { text: "To put it simply,", role: "when" },
          { text: "we", role: "who" },
          { text: "need", role: "action" },
          { text: "more volunteers.", role: "what" },
        ],
      },
      examples: [
        { en: "Let me give you an example.", te: "మీకు ఒక ఉదాహరణ చెప్తాను." },
        { en: "To put it simply, we need more volunteers.", te: "సింపుల్‌గా చెప్పాలంటే, మనకి ఇంకా ఎక్కువ మంది volunteers కావాలి." },
        { en: "Let me say that again.", te: "అది మళ్ళీ చెప్తాను." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Chat or talk?", te: "కబుర్లా, ప్రసంగమా?" },
      items: [
        {
          form: "chat: short bits",
          useFor: { en: "With one friend, a few words are enough.", te: "ఒక స్నేహితులతో అయితే రెండు మూడు మాటలు చాలు." },
          example: { en: "The lights? Still not working!", te: "లైట్లా? ఇంకా పనిచేయట్లేదు!" },
        },
        {
          form: "talk: full sentences",
          useFor: { en: "In front of a group, say the whole sentence clearly; don't mumble.", te: "నలుగురి ముందు పూర్తి వాక్యం స్పష్టంగా చెప్పండి; గొణగకండి." },
          example: { en: "The lights in the park still don't work.", te: "పార్క్‌లో లైట్లు ఇంకా పనిచేయట్లేదు." },
        },
        {
          form: "talk: slow down and pause",
          useFor: { en: "Stop for a second after each point, so people can follow.", te: "ప్రతి పాయింట్ తర్వాత ఒక క్షణం ఆగండి; అప్పుడు అందరికీ అర్థమవుతుంది." },
          example: { en: "Speak slowly, and stop for a second after each point.", te: "నెమ్మదిగా మాట్లాడండి, ప్రతి పాయింట్ తర్వాత ఒక క్షణం ఆగండి." },
        },
        {
          form: "talk: eye contact",
          useFor: { en: "Keep a few notes, but look up at the faces.", te: "కొన్ని నోట్స్ పెట్టుకోండి, కానీ తల ఎత్తి మనుషుల ముఖాలు చూడండి." },
          example: { en: "Don't read every word; just keep a few notes.", te: "ప్రతి మాటా చదవకండి; కొన్ని నోట్స్ మాత్రం దగ్గర పెట్టుకోండి." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "indian-english",
      wrong: "With your kind permission, I will now read my speech from this paper.",
      right: "Let me tell you my three points.",
      why: {
        en: "Reading a speech from paper sounds like a letter, and people stop listening; your own words sound natural.",
        te: "కాగితం మీద నుంచి చదివితే లెటర్ చదివినట్టు ఉంటుంది, వినేవాళ్ళు వినడం మానేస్తారు; మీ సొంత మాటలు సహజంగా ఉంటాయి.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "question",
      wrong: "So what we can do about this?",
      right: "So what can we do about this?",
      why: {
        en: "In a question, can comes before we; Telugu keeps the normal order, so people forget to swap.",
        te: "ప్రశ్నలో can, we కంటే ముందు వస్తుంది; తెలుగులో వరుస మారదు కాబట్టి మార్చడం మర్చిపోతాం.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "Your friend reads every word of his talk from a paper, with his eyes down. What tip do you give?",
        te: "మీ స్నేహితులు తల దించుకుని ప్రసంగంలో ప్రతి మాటా కాగితం మీద నుంచి చదువుతున్నారు. మీరు ఏ సలహా ఇస్తారు?",
      },
      options: ["Keep a few notes and look at the people.", "Read faster, so it finishes soon.", "Hold the paper higher and read louder."],
      answer: 0,
      why: {
        en: "People listen when the speaker looks at them; reading every word from paper loses them.",
        te: "మాట్లాడేవాళ్ళు తమ వైపు చూస్తేనే జనం వింటారు; ప్రతి మాటా కాగితం మీద చదివితే వినడం మానేస్తారు.",
      },
    },
    {
      id: "p2",
      type: "passage",
      kind: "notice",
      heading: "Senior Citizens' Club, Guntur",
      lines: [
        "One-Minute Talk Evening",
        "Every Saturday at 5 pm in the club hall.",
        "Any member can speak for one minute on any topic.",
        "Please give your name to the secretary by Thursday.",
        "Tips for speakers:",
        "Use your own words. Please do not read from paper.",
        "Look at the people, and speak slowly.",
        "Tea will be served after the talks.",
        "All members are welcome.",
      ],
      questions: [
        {
          prompt: { en: "How long can each member speak?", te: "ఒక్కో మెంబర్ ఎంతసేపు మాట్లాడొచ్చు?" },
          options: ["One minute", "Five minutes", "As long as they like"],
          answer: 0,
          why: {
            en: "The third line gives every member the same short time, on any topic.",
            te: "మూడో లైన్ ప్రకారం ప్రతి మెంబర్‌కి ఒకే చిన్న టైమ్, ఏ విషయం మీదైనా.",
          },
        },
        {
          prompt: { en: "When should you give your name to the secretary?", te: "సెక్రటరీ గారికి మీ పేరు ఎప్పటిలోగా ఇవ్వాలి?" },
          options: ["By Thursday", "On Saturday at 5 pm", "After the tea"],
          answer: 0,
          why: {
            en: "The fourth line asks for names two days before the talks.",
            te: "నాలుగో లైన్ ప్రకారం ప్రసంగాలకి రెండు రోజుల ముందే పేర్లు ఇవ్వాలి.",
          },
        },
        {
          prompt: { en: "What does the notice say about paper?", te: "కాగితం గురించి నోటీస్ ఏం చెప్తోంది?" },
          options: ["Do not read from it", "Bring your talk on paper", "Give it to the secretary"],
          answer: 0,
          why: {
            en: "The sixth line asks speakers to use their own words instead.",
            te: "ఆరో లైన్ ప్రకారం మాట్లాడేవాళ్ళు సొంత మాటలు వాడాలి.",
          },
        },
      ],
    },
    {
      id: "p3",
      type: "fillBlank",
      fixIt: "preposition",
      sentence: "Look ___ the people, not at your paper.",
      te: "కాగితం వైపు కాదు, మనుషుల వైపు చూడండి.",
      options: ["at", "on", "to"],
      answer: 0,
      why: {
        en: "Where your eyes go takes look at; Telugu వైపు చూడండి makes people try on or to.",
        te: "చూపు ఎక్కడికి వెళ్తుందో చెప్పాలంటే look at; తెలుగు 'వైపు' వల్ల on, to అనేస్తాం.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "plural",
      sentence: "To put it simply, we need more volunteer.",
      wrongIndex: 7,
      fix: "To put it simply, we need more volunteers.",
      why: {
        en: "More with a thing you can count needs s, like more benches; Telugu volunteer కావాలి often drops it.",
        te: "లెక్కపెట్టగలిగే వాటికి more తో పాటు s రావాలి, more benches లాగా; తెలుగులో 'volunteer కావాలి' అని s వదిలేస్తాం.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "negative-answer",
      situation: {
        en: "Your friend finishes trying out his talk and asks: It wasn't too long, was it? It was just right.",
        te: "మీ స్నేహితులు తమ ప్రసంగం ప్రాక్టీస్ చేసి It wasn't too long, was it? అని అడిగారు. సరిగ్గా సరిపోయింది.",
      },
      expected: ["No, it wasn't. It was just right.", "No, it wasn't.", "No, not at all. It was just right."],
      options: ["No, it wasn't. It was just right.", "Yes, it wasn't. It was just right.", "No, it was. It was just right."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      situation: {
        en: "People look lost after your point. Say it again in a simpler way: we need more volunteers.",
        te: "మీ పాయింట్ తర్వాత అందరూ అయోమయంగా చూస్తున్నారు. సింపుల్‌గా మళ్ళీ చెప్పండి: మనకి ఎక్కువ మంది volunteers కావాలి.",
      },
      expected: [
        "To put it simply, we need more volunteers.",
        "Let me say that again. We need more volunteers.",
        "Let me put it simply. We need more volunteers.",
      ],
      options: [
        "To put it simply, we need more volunteers.",
        "To put it simple, we need more volunteers.",
        "Simply putting, we need more volunteers.",
      ],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Tips for a friend's talk", te: "స్నేహితుల ప్రసంగానికి సలహాలు" },
    scene: {
      en: "Your friend Ramana has to speak at Sunday's meeting. He wants to try out his talk on you first.",
      te: "మీ స్నేహితుడు రమణ గారు ఆదివారం మీటింగ్‌లో మాట్లాడాలి. ముందు మీ ముందు ప్రాక్టీస్ చేయాలనుకుంటున్నారు.",
    },
    partner: { en: "Ramana (your friend)", te: "రమణ (మీ స్నేహితుడు)" },
    voice: "b",
    skills: [
      { id: "tips", label: { en: "Giving kind tips", te: "మర్యాదగా సలహా ఇవ్వడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Hello! Can I try out my talk for Sunday on you?",
        te: "హలో! ఆదివారం ప్రసంగం మీ ముందు ఒకసారి ప్రాక్టీస్ చేయొచ్చా?",
        hint: { en: "Say yes happily, and ask him to begin.", te: "సంతోషంగా సరే అని, మొదలుపెట్టమని చెప్పండి." },
        replies: [
          { say: "Of course! Go ahead, I'm listening.", good: true, skill: "polite" },
          {
            say: "Again? I'm very busy, you know.",
            good: false,
            skill: "polite",
            react: { en: "Oh. Sorry, I'll ask someone else then.", te: "ఓ. సారీ అండీ, అయితే వేరే ఎవరినైనా అడుగుతాను." },
          },
        ],
      },
      {
        partner: "Okay. Lights, not working. Gate, broken. Bench, needed. That's all.",
        te: "సరే. లైట్లు, పనిచేయట్లేదు. గేట్, విరిగింది. బెంచ్, కావాలి. అంతే.",
        hint: { en: "Praise his start, and tell him kindly to use full sentences.", te: "మొదలు బాగుందని చెప్పి, పూర్తి వాక్యాలు చెప్పమని మర్యాదగా చెప్పండి." },
        replies: [
          { say: "Good start! But please say full sentences, not just words.", good: true, skill: "tips" },
          { say: "Good start! But please say full sentence, not just words.", good: false, skill: "tips", fixIt: "plural" },
        ],
      },
      {
        partner: "Right. And I'll read it all from this paper, so I don't forget.",
        te: "సరే. మర్చిపోకుండా మొత్తం ఈ కాగితం మీద నుంచి చదువుతాను.",
        hint: { en: "Tell him to keep a few notes and look at the people.", te: "కొన్ని నోట్స్ పెట్టుకుని, మనుషుల వైపు చూడమని చెప్పండి." },
        replies: [
          { say: "Just keep a few notes, and look at the people, not the paper.", good: true, skill: "tips" },
          { say: "Just keep a few notes, and look on the people, not the paper.", good: false, skill: "tips", fixIt: "preposition" },
        ],
      },
      {
        partner: "Thanks! That really helps. I'll practice again tonight.",
        te: "థాంక్స్! చాలా ఉపయోగపడింది. ఈ రాత్రి మళ్ళీ ప్రాక్టీస్ చేస్తాను.",
        hint: { en: "Wish him luck for Sunday, and tell him to slow down a little.", te: "ఆదివారానికి ఆల్ ది బెస్ట్ చెప్పి, కొంచెం నెమ్మదిగా మాట్లాడమని చెప్పండి." },
        replies: [
          { say: "Good luck on Sunday! Just slow down a little, and you'll do well.", good: true, skill: "tips" },
          { say: "Good luck in Sunday! Just slow down a little, and you'll do well.", good: false, skill: "tips" },
        ],
      },
    ],
  },
};
