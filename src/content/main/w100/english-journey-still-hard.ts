import type { Lesson } from "../../types";

/** Week 100, Day 3 (CURRICULUM §6): honest difficulties — I still find fast speakers hard to follow. I keep mixing up said and told. */
export const day: Lesson = {
  id: "english-journey-still-hard",
  kind: "lesson",
  title: { en: "What's Still Hard", te: "ఇంకా కష్టంగా ఉన్నవి" },
  subtitle: "I still find … hard. I keep …ing.",
  summary: {
    en: "Say honestly what is still difficult: I still find fast speakers hard to follow. I keep mixing up said and told.",
    te: "ఇంకా ఏది కష్టంగా ఉందో నిజాయితీగా చెప్పండి: I still find fast speakers hard to follow. I keep mixing up said and told.",
  },
  seo: {
    title: "Saying What Is Still Hard in English for Telugu Speakers",
    description:
      "Say I still find fast speakers hard to follow and I keep mixing up said and told. Simple lessons for Telugu speakers on difficulties.",
  },
  pattern: [
    { text: "I", role: "who" },
    { text: "still find", role: "action" },
    { text: "fast speakers", role: "what" },
    { text: "hard to follow.", role: "what" },
  ],
  core: [
    { en: "I still find fast speakers hard to follow.", te: "వేగంగా మాట్లాడేవారి మాటలు అర్థం చేసుకోవడం నాకు ఇంకా కష్టమే.", extra: ["feel"] },
    { en: "I keep mixing up said and told.", te: "said, told మధ్య ఇప్పటికీ తికమక పడుతుంటాను.", extra: ["keeping"] },
    { en: "Phone calls are still a little tricky for me.", te: "ఫోన్ కాల్స్ నాకు ఇంకా కొంచెం కష్టంగానే ఉంటాయి.", extra: ["is"] },
    { en: "I keep forgetting new words.", te: "కొత్త పదాలు మర్చిపోతూనే ఉంటాను.", extra: ["forget"] },
    { en: "Sometimes my mind goes blank when someone asks me a question.", te: "ఎవరైనా ప్రశ్న అడిగితే ఒక్కోసారి నా మైండ్ బ్లాంక్ అయిపోతుంది.", extra: ["go"] },
    { en: "I still struggle with a and the.", te: "a, the ఎక్కడ వాడాలో ఇంకా తడబడుతుంటాను." },
    { en: "Grammar is my weak point, but I'm working on it.", te: "grammar నాకు కొంచెం వీక్, కానీ దాని మీద కష్టపడుతున్నాను." },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Think of one thing in English that is still hard for you. Say it aloud: I still find … hard, or I keep …",
    te: "ఇంగ్లీష్‌లో మీకు ఇంకా కష్టంగా ఉన్న ఒక విషయం ఆలోచించండి. I still find … hard, లేదా I keep … అని గట్టిగా చెప్పండి.",
  },
  words: [
    { en: "tricky", te: "కొంచెం కష్టమైన, చిక్కుగా ఉండే" },
    { en: "mix up", te: "ఒకదానికొకటి కలిపేయడం, తికమక పడటం" },
    { en: "go blank", te: "మైండ్ బ్లాంక్ అవ్వడం, ఏమీ గుర్తు రాకపోవడం" },
    { en: "struggle with", te: "దేనితోనైనా కష్టపడటం, తడబడటం" },
    { en: "weak point", te: "బలహీనమైన విషయం, వీక్ పాయింట్" },
  ],
  grammar: ["present-simple", "gerunds-infinitives", "adverbs-frequency"],
  topics: ["people", "feelings", "phone"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Saying what is still hard", te: "ఇంకా కష్టంగా ఉన్నవి చెప్పడం" },
      body: {
        en: "For a difficulty that has not gone away, say I still find … hard. For a mistake that comes back again and again, say I keep with an -ing verb.",
        te: "ఇంకా పోని కష్టానికి I still find … hard. మళ్ళీ మళ్ళీ జరిగే తప్పుకి I keep + -ing verb.",
      },
      bridge: {
        te: ["నాకు", "వేగంగా మాట్లాడేవారి మాటలు", "అర్థం చేసుకోవడం", "ఇంకా కష్టమే"],
        en: [
          { text: "I", role: "who" },
          { text: "still find", role: "action" },
          { text: "fast speakers", role: "what" },
          { text: "hard to follow.", role: "what" },
        ],
      },
      examples: [
        { en: "I still find fast speakers hard to follow.", te: "వేగంగా మాట్లాడేవారి మాటలు అర్థం చేసుకోవడం నాకు ఇంకా కష్టమే." },
        { en: "I keep mixing up said and told.", te: "said, told మధ్య ఇప్పటికీ తికమక పడుతుంటాను." },
        { en: "Phone calls are still a little tricky for me.", te: "ఫోన్ కాల్స్ నాకు ఇంకా కొంచెం కష్టంగానే ఉంటాయి." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Find it hard, keep, or struggle?", te: "find it hard, keep, struggle: ఏది?" },
      items: [
        {
          form: "I still find … hard to …",
          useFor: { en: "Someone or something that is still difficult for you.", te: "మీకు ఇంకా కష్టంగా ఉన్న మనిషి, విషయం." },
          example: { en: "I still find fast speakers hard to follow.", te: "వేగంగా మాట్లాడేవారి మాటలు అర్థం చేసుకోవడం నాకు ఇంకా కష్టమే." },
        },
        {
          form: "I still find it hard to …",
          useFor: { en: "With an action after it: to speak, to follow.", te: "తర్వాత ఒక పని వస్తే: to speak, to follow." },
          example: { en: "I still find it hard to speak on the phone.", te: "ఫోన్‌లో మాట్లాడటం నాకు ఇంకా కష్టంగానే ఉంది." },
        },
        {
          form: "I keep …ing",
          useFor: { en: "A mistake you make again and again.", te: "మళ్ళీ మళ్ళీ చేసే తప్పు." },
          example: { en: "I keep forgetting new words.", te: "కొత్త పదాలు మర్చిపోతూనే ఉంటాను." },
        },
        {
          form: "I struggle with …",
          useFor: { en: "A part of English you are working hard on.", te: "ఇంగ్లీష్‌లో మీరు కష్టపడి నేర్చుకుంటున్న భాగం." },
          example: { en: "I still struggle with a and the.", te: "a, the ఎక్కడ వాడాలో ఇంకా తడబడుతుంటాను." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      wrong: "I feel hard to follow fast speakers.",
      right: "I find it hard to follow fast speakers.",
      why: {
        en: "Telugu says కష్టంగా అనిపిస్తుంది, but English says I find it hard. Feel hard means something else.",
        te: "తెలుగులో 'కష్టంగా అనిపిస్తుంది' అంటాం, కానీ ఇంగ్లీష్‌లో I find it hard. I feel hard అనరు.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "article",
      wrong: "Grammar is my weak point, so I make lot of mistakes.",
      right: "Grammar is my weak point, so I make a lot of mistakes.",
      why: {
        en: "Lot always needs a before it: a lot of, never lot of alone.",
        te: "lot ముందు ఎప్పుడూ a ఉండాలి: a lot of; ఒట్టి lot of అనకూడదు.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "question",
      prompt: {
        en: "You see a picture of something, but you don't know its English word. Ask the volunteer teacher.",
        te: "ఒక బొమ్మలో ఉన్న వస్తువుకి ఇంగ్లీష్ పదం మీకు తెలీదు. volunteer టీచర్ని అడగండి.",
      },
      options: ["What do you call this in English?", "What you call this in English?", "What is this called as in English?"],
      answer: 0,
      why: {
        en: "A question with what needs do before you. Telugu ఏమంటారు? has no such word, so people drop it.",
        te: "what తో అడిగే ప్రశ్నలో you ముందు do కావాలి. తెలుగు 'ఏమంటారు?' లో అలాంటి పదం లేదు, అందుకే వదిలేస్తాం.",
      },
    },
    {
      id: "p2",
      type: "passage",
      kind: "notice",
      heading: "District Library, Warangal",
      lines: [
        "English Speaking Circle for adults",
        "Do you find English hard to speak? Come and practice with us.",
        "We meet every Saturday from 4 pm to 5:30 pm in the reading room.",
        "Volunteer teachers help with speaking, listening and new words.",
        "Beginners are welcome. You don't need to bring any books.",
        "There is no fee, but please register at the front desk first.",
        "Seats are limited to twenty people.",
        "Please keep your mobile phone on silent.",
        "Librarian, District Library",
      ],
      questions: [
        {
          prompt: { en: "When does the Speaking Circle meet?", te: "Speaking Circle ఎప్పుడు జరుగుతుంది?" },
          options: ["Every Saturday afternoon", "Every Sunday morning", "Every evening at 5:30"],
          answer: 0,
          why: {
            en: "The third line gives one day of the week and the hours after lunch.",
            te: "మూడో లైన్‌లో వారంలో ఒక రోజు, మధ్యాహ్నం తర్వాతి టైమ్ ఉన్నాయి.",
          },
        },
        {
          prompt: { en: "What should you do before you join?", te: "చేరే ముందు ఏం చేయాలి?" },
          options: ["Register at the front desk", "Pay a small fee", "Buy an English book"],
          answer: 0,
          why: {
            en: "The sixth line says it costs nothing, but you must give your name at the desk first.",
            te: "ఆరో లైన్ ప్రకారం డబ్బులు అక్కర్లేదు, కానీ ముందు desk దగ్గర పేరు ఇవ్వాలి.",
          },
        },
        {
          prompt: { en: "Who can join the circle?", te: "ఈ circle లో ఎవరు చేరవచ్చు?" },
          options: ["Adults, even complete beginners", "Only school students", "Only people who speak well"],
          answer: 0,
          why: {
            en: "The first line is for grown-ups, and the fifth line says people who are just starting are welcome.",
            te: "మొదటి లైన్ పెద్దవాళ్ళ కోసం; ఐదో లైన్ ఇప్పుడే మొదలుపెట్టినవారికి కూడా స్వాగతం అంటోంది.",
          },
        },
      ],
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "negative-answer",
      prompt: {
        en: "The teacher asks: You don't find reading hard, do you? Reading is easy for you.",
        te: "టీచర్ You don't find reading hard, do you? అని అడిగారు. మీకు చదవడం సులభమే.",
      },
      options: ["No, I don't. Reading is easy for me.", "Yes, I don't. Reading is easy for me.", "No, I do. Reading is easy for me."],
      answer: 0,
      why: {
        en: "Answer the fact, not the question: reading is not hard for you, so No goes with don't.",
        te: "ప్రశ్నకి కాదు, నిజానికి జవాబు చెప్పండి: మీకు కష్టం లేదు, కాబట్టి No తో don't.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      sentence: "I keep forget new words, so I write them down.",
      wrongIndex: 2,
      fix: "I keep forgetting new words, so I write them down.",
      why: {
        en: "After keep, the verb takes -ing, because keep means it happens again and again.",
        te: "keep తర్వాత verb కి -ing వస్తుంది; మళ్ళీ మళ్ళీ జరుగుతుంది అని దాని అర్థం.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "plural",
      situation: {
        en: "The volunteer teacher asks what is still hard for you. Say long English words are still tricky.",
        te: "ఇంకా ఏది కష్టంగా ఉందని volunteer టీచర్ అడిగారు. పెద్ద ఇంగ్లీష్ పదాలు ఇంకా కష్టంగానే ఉన్నాయని చెప్పండి.",
      },
      expected: ["Long English words are still tricky for me.", "Long words are still tricky for me.", "I still find long words tricky."],
      options: ["Long English words are still tricky for me.", "Long English word are still tricky for me.", "Long English words is still tricky for me."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "question",
      situation: {
        en: "A man on the phone is speaking too fast for you. Ask him politely to slow down.",
        te: "ఫోన్‌లో ఒకాయన మీకు అర్థం కానంత వేగంగా మాట్లాడుతున్నారు. కొంచెం నెమ్మదిగా మాట్లాడమని మర్యాదగా అడగండి.",
      },
      expected: [
        "Could you speak a little more slowly, please?",
        "Could you speak more slowly, please?",
        "Sorry, could you please slow down?",
      ],
      options: ["Could you speak a little more slowly, please?", "You can speak slowly?", "Speak slowly. I am not understanding."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "At the Speaking Circle", te: "Speaking Circle లో" },
    scene: {
      en: "You have joined the English Speaking Circle at the library. Grace, a volunteer teacher, talks to you before it starts.",
      te: "లైబ్రరీలో English Speaking Circle లో చేరారు. మొదలయ్యే ముందు volunteer టీచర్ గ్రేస్ గారు మీతో మాట్లాడుతున్నారు.",
    },
    partner: { en: "Grace (a volunteer teacher)", te: "గ్రేస్ (volunteer టీచర్)" },
    skills: [
      { id: "hard", label: { en: "Saying what is hard", te: "కష్టమైనవి చెప్పడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Welcome! I'm Grace. What would you like to work on?",
        te: "స్వాగతం! నా పేరు గ్రేస్. మీరు దేని మీద పని చేయాలనుకుంటున్నారు?",
        hint: { en: "Greet her, and say what is still difficult for you.", te: "ఆవిడని పలకరించి, మీకు ఇంకా ఏది కష్టంగా ఉందో చెప్పండి." },
        replies: [
          { say: "Nice to meet you. I still find fast speakers hard to follow.", good: true, skill: "hard" },
          { say: "Thank you. Phone calls are still a little tricky for me.", good: true, skill: "hard" },
          { say: "Nice to meet you. I feel hard to follow fast speakers.", good: false, skill: "hard" },
        ],
      },
      {
        partner: "That's very common. What else do you find difficult?",
        te: "అది చాలా మందికి ఉంటుంది. ఇంకా ఏం కష్టంగా అనిపిస్తుంది?",
        hint: { en: "Tell her about a mistake you make again and again.", te: "మీరు మళ్ళీ మళ్ళీ చేసే ఒక తప్పు గురించి చెప్పండి." },
        replies: [
          { say: "I keep mixing up said and told.", good: true, skill: "hard" },
          { say: "I keep forgetting new words.", good: true, skill: "hard" },
          { say: "I keep mix up said and told.", good: false, skill: "hard" },
        ],
      },
      {
        partner: "Don't worry. Do you watch English films with subtitles?",
        te: "కంగారు పడకండి. ఇంగ్లీష్ సినిమాలు subtitles తో చూస్తారా?",
        hint: { en: "Say not yet, and ask her if it helps.", te: "ఇంకా లేదని చెప్పి, అది ఉపయోగపడుతుందా అని అడగండి." },
        replies: [
          { say: "No, not yet. Does it really help?", good: true, skill: "hard" },
          { say: "No, not yet. It really helps?", good: false, skill: "hard", fixIt: "question" },
          {
            say: "No. Films are a waste of time.",
            good: false,
            skill: "polite",
            react: { en: "Oh! Even a short film can teach you a lot.", te: "అయ్యో! చిన్న సినిమా నుంచి కూడా చాలా నేర్చుకోవచ్చు." },
          },
        ],
      },
      {
        partner: "Yes, it helps a lot. Shall we start the circle now?",
        te: "అవును, చాలా ఉపయోగపడుతుంది. ఇక circle మొదలుపెడదామా?",
        hint: { en: "Agree, and thank her for her help.", te: "ఒప్పుకుని, ఆవిడ సాయానికి థాంక్స్ చెప్పండి." },
        replies: [
          { say: "Yes, let's start. Thank you for your help, Grace.", good: true, skill: "polite" },
          { say: "Yes, let's start. Thank you for your helps, Grace.", good: false, skill: "polite", fixIt: "plural" },
        ],
      },
    ],
  },
};
