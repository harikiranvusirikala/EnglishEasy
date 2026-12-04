import type { Lesson } from "../../types";

/** Week 103, Day 2 (CURRICULUM §6): a scale of requests — Can you, Could you, Would you be able to, I would be grateful if you could … */
export const day: Lesson = {
  id: "formal-informal-could-you-possibly",
  kind: "lesson",
  title: { en: "Could You Possibly …?", te: "ఎంత మర్యాదగా అడగాలి?" },
  subtitle: "Can you, Could you, Would you be able to, I would be grateful if",
  summary: {
    en: "Learn how polite a request should be for each person: Could you send me the form, please? I would be grateful if you could send me the form by Friday.",
    te: "ఎవరిని ఎంత మర్యాదగా అడగాలో నేర్చుకుందాం: Could you send me the form, please? I would be grateful if you could send me the form by Friday.",
  },
  seo: {
    title: "Polite and Formal Requests in English for Telugu Speakers",
    description:
      "Go from Can you to Could you, Would you be able to and I would be grateful if. Simple lessons for Telugu speakers on polite requests.",
  },
  pattern: [
    { text: "I would be grateful", role: "who" },
    { text: "if you could send me", role: "action" },
    { text: "the form", role: "what" },
    { text: "by Friday.", role: "when" },
  ],
  core: [
    { en: "Could you send me the form, please?", te: "ఆ form నాకు పంపిస్తారా, ప్లీజ్?", extra: ["to"] },
    { en: "I would be grateful if you could send me the form by Friday.", te: "శుక్రవారం లోపు ఆ form నాకు పంపిస్తే చాలా ఉపకారం అవుతుంది.", extra: ["will"] },
    { en: "Can you lend me your umbrella for a day?", te: "మీ గొడుగు ఒక రోజుకి ఇస్తారా?", extra: ["borrow"] },
    { en: "Would you be able to check my old records?", te: "నా పాత రికార్డులు కొంచెం చూస్తారా అండీ?", extra: ["checking"] },
    { en: "Would you be able to post it to my address?", te: "దాన్ని నా అడ్రస్‌కి పోస్ట్‌లో పంపిస్తారా?", extra: ["at"] },
    { en: "I studied here from nineteen seventy-six to nineteen seventy-nine.", te: "నేను ఇక్కడ 1976 నుంచి 1979 వరకు చదువుకున్నాను.", extra: ["since"] },
    { en: "I need my transfer certificate as proof of my date of birth.", te: "నా పుట్టిన తేదీకి రుజువుగా నా transfer certificate కావాలి.", extra: ["for"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Make one request today to someone you don't know well, like a shopkeeper or a clerk, and start it with Could you.",
    te: "ఈ రోజు బాగా తెలీనివారిని, ఉదాహరణకి షాప్‌వారిని లేదా clerk ని, ఒకటి అడగండి; Could you తో మొదలుపెట్టండి.",
  },
  words: [
    { en: "would you be able to", te: "చేస్తారా అండీ (చాలా మర్యాదగా అడగడం)" },
    { en: "written request", te: "రాతపూర్వక రిక్వెస్ట్, రాసి ఇచ్చే అర్జీ" },
    { en: "transfer certificate", te: "టీసీ, బదిలీ సర్టిఫికెట్" },
    { en: "too direct", te: "మరీ నేరుగా, మొహం మీద అన్నట్టు" },
    { en: "old student", te: "పూర్వ విద్యార్థి" },
  ],
  grammar: ["can-could", "politeness-softening", "would-like"],
  topics: ["offices", "phone", "people"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "From friendly to very polite", te: "స్నేహంగా నుంచి చాలా మర్యాదగా" },
      body: {
        en: "Requests go up like steps. Use Can you with friends and Could you with most people. Use Would you be able to and I would be grateful if with offices and in letters.",
        te: "అడగడం మెట్లు మెట్లుగా పెరుగుతుంది. స్నేహితులకి Can you, చాలామందికి Could you. ఆఫీసులకి, లెటర్లలో Would you be able to, I would be grateful if.",
      },
      bridge: {
        te: ["శుక్రవారం లోపు", "ఆ form నాకు", "పంపిస్తే", "చాలా ఉపకారం"],
        en: [
          { text: "I would be grateful", role: "who" },
          { text: "if you could send me", role: "action" },
          { text: "the form", role: "what" },
          { text: "by Friday.", role: "when" },
        ],
      },
      examples: [
        { en: "Could you send me the form, please?", te: "ఆ form నాకు పంపిస్తారా, ప్లీజ్?" },
        { en: "I would be grateful if you could send me the form by Friday.", te: "శుక్రవారం లోపు ఆ form నాకు పంపిస్తే చాలా ఉపకారం అవుతుంది." },
        { en: "Would you be able to check my old records?", te: "నా పాత రికార్డులు కొంచెం చూస్తారా అండీ?" },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "How polite?", te: "ఎంత మర్యాదగా?" },
      items: [
        {
          form: "Can you …?",
          useFor: { en: "Friends and neighbours you know well.", te: "బాగా తెలిసిన స్నేహితులు, ఇరుగుపొరుగువారు." },
          example: { en: "Can you lend me your umbrella for a day?", te: "మీ గొడుగు ఒక రోజుకి ఇస్తారా?" },
        },
        {
          form: "Could you …?",
          useFor: { en: "Most people: shops, offices, people you don't know.", te: "చాలామందికి: షాపులు, ఆఫీసులు, తెలీనివారు." },
          example: { en: "Could you send me the form, please?", te: "ఆ form నాకు పంపిస్తారా, ప్లీజ్?" },
        },
        {
          form: "Would you be able to …?",
          useFor: { en: "A bigger favour, or an office on the phone.", te: "కొంచెం పెద్ద సాయం, లేదా ఫోన్‌లో ఆఫీసువారిని." },
          example: { en: "Would you be able to post it to my address?", te: "దాన్ని నా అడ్రస్‌కి పోస్ట్‌లో పంపిస్తారా?" },
        },
        {
          form: "I would be grateful if you could …",
          useFor: { en: "Letters, emails and very formal calls.", te: "లెటర్లు, email లు, చాలా ఫార్మల్ కాల్స్." },
          example: { en: "I would be grateful if you could send me the form by Friday.", te: "శుక్రవారం లోపు ఆ form నాకు పంపిస్తే చాలా ఉపకారం అవుతుంది." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "indian-english",
      wrong: "Kindly do the needful by Friday.",
      right: "Could you please send me the certificate by Friday?",
      why: {
        en: "Kindly is fine in a letter, but do the needful hides what you want. Name the action clearly.",
        te: "లెటర్‌లో kindly పర్వాలేదు, కానీ do the needful తో మీకేం కావాలో తెలీదు. ఏం చేయాలో స్పష్టంగా చెప్పండి.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      wrong: "Give me the form.",
      right: "Could you give me the form, please?",
      why: {
        en: "Telugu ఇవ్వండి is already polite, but a bare Give me sounds too direct to a stranger, like an order.",
        te: "తెలుగులో 'ఇవ్వండి' మర్యాదగానే ఉంటుంది, కానీ ఇంగ్లీష్‌లో ఒట్టి Give me తెలీనివారికి ఆజ్ఞలా వినిపిస్తుంది.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "question",
      prompt: {
        en: "You are calling a college office. Ask them politely to send you the form.",
        te: "మీరు ఒక కాలేజీ ఆఫీసుకి ఫోన్ చేశారు. form పంపించమని మర్యాదగా అడగండి.",
      },
      options: ["Could you send me the form, please?", "You could send me the form, please?", "Could you send to me the form, please?"],
      answer: 0,
      why: {
        en: "A request starts with Could you; Telugu keeps the statement order and only lifts the voice.",
        te: "అడగడం Could you తో మొదలవుతుంది; తెలుగులో మామూలు వాక్యం క్రమమే ఉంచి స్వరం మాత్రం పెంచుతాం.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "___ you be able to check my old records?",
      te: "నా పాత రికార్డులు కొంచెం చూస్తారా అండీ?",
      options: ["Would", "Could", "Do"],
      answer: 0,
      why: {
        en: "Be able to already means can, so it follows would; could with be able says can twice.",
        te: "be able to అంటేనే can; అందుకే ముందు would వస్తుంది. could తో కలిపితే can రెండుసార్లు అన్నట్టు.",
      },
    },
    {
      id: "p3",
      type: "choose",
      prompt: {
        en: "You are writing a letter to the college principal. Which request fits a letter best?",
        te: "మీరు కాలేజీ principal గారికి లెటర్ రాస్తున్నారు. లెటర్‌కి ఏ రిక్వెస్ట్ బాగా సరిపోతుంది?",
      },
      options: [
        "I would be grateful if you could send me the certificate.",
        "Send me the certificate quickly.",
        "You send me the certificate, okay?",
      ],
      answer: 0,
      why: {
        en: "A letter to a principal needs the politest step; the other two sound like orders.",
        te: "principal గారికి లెటర్ అంటే అన్నిటికంటే మర్యాదైన మెట్టు కావాలి; మిగతా రెండూ ఆజ్ఞల్లా ఉన్నాయి.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "be",
      sentence: "I know you busy, but could you check my records today?",
      wrongIndex: 3,
      fix: "I know you are busy, but could you check my records today?",
      why: {
        en: "Busy describes you, so English needs are before it; Telugu మీరు బిజీ can drop that word.",
        te: "busy అనేది మీ గురించి, అందుకే ముందు are కావాలి; తెలుగులో 'మీరు బిజీ' అని ఆ పదం లేకుండానే అంటాం.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "question",
      situation: {
        en: "At the post office, ask the clerk politely to weigh your parcel.",
        te: "పోస్ట్ ఆఫీస్‌లో మీ parcel బరువు చూడమని clerk గారిని మర్యాదగా అడగండి.",
      },
      expected: ["Could you weigh this parcel, please?", "Could you please weigh this parcel?", "Would you weigh this parcel, please?"],
      options: ["Could you weigh this parcel, please?", "You can weigh this parcel?", "Weigh this parcel."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "indian-english",
      situation: {
        en: "You are writing an email to the college principal. Ask her to send your transfer certificate by post.",
        te: "మీరు కాలేజీ principal గారికి email రాస్తున్నారు. మీ transfer certificate పోస్ట్‌లో పంపించమని ఆవిడని అడగండి.",
      },
      expected: [
        "I would be grateful if you could send my transfer certificate by post.",
        "I'd be grateful if you could send my transfer certificate by post.",
        "Would you be able to send my transfer certificate by post?",
      ],
      options: [
        "I would be grateful if you could send my transfer certificate by post.",
        "Kindly do the needful regarding my transfer certificate.",
        "You send my transfer certificate by post, okay?",
      ],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "An old certificate", te: "పాత సర్టిఫికెట్" },
    scene: {
      en: "You need your old transfer certificate. You call the college where you studied many years ago.",
      te: "మీకు మీ పాత transfer certificate కావాలి. చాలా ఏళ్ళ క్రితం చదువుకున్న కాలేజీకి ఫోన్ చేశారు.",
    },
    partner: { en: "Krishna (the college office clerk)", te: "కృష్ణ (కాలేజీ ఆఫీసు clerk)" },
    voice: "b",
    skills: [
      { id: "request", label: { en: "Polite requests", te: "మర్యాదగా అడగడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Good morning, Government Degree College, Rajahmundry. How can I help you?",
        te: "గుడ్ మార్నింగ్, గవర్నమెంట్ డిగ్రీ కాలేజీ, రాజమండ్రి. చెప్పండి, ఏం కావాలి?",
        hint: { en: "Greet him, and say you are an old student who needs a certificate.", te: "నమస్కారం చెప్పి, మీరు పూర్వ విద్యార్థి అని, ఒక సర్టిఫికెట్ కావాలని చెప్పండి." },
        replies: [
          { say: "Good morning. I'm an old student, and I need my transfer certificate.", good: true, skill: "request" },
          { say: "Good morning. Myself Kiran, old student. I need my certificate.", good: false, skill: "request", fixIt: "indian-english" },
        ],
      },
      {
        partner: "Which years did you study here?",
        te: "మీరు ఇక్కడ ఏ సంవత్సరాల్లో చదువుకున్నారు?",
        hint: { en: "Give the years you studied there.", te: "మీరు అక్కడ చదువుకున్న సంవత్సరాలు చెప్పండి." },
        replies: [
          { say: "I studied here from nineteen seventy-six to nineteen seventy-nine.", good: true, skill: "request" },
          { say: "I study here from nineteen seventy-six to nineteen seventy-nine.", good: false, skill: "request" },
        ],
      },
      {
        partner: "Those records are in the old building. It will take some time.",
        te: "ఆ రికార్డులు పాత బిల్డింగ్‌లో ఉన్నాయి. కొంచెం టైమ్ పడుతుంది.",
        hint: { en: "Ask very politely if he can find it and post it to you.", te: "దాన్ని వెతికి మీకు పోస్ట్‌లో పంపగలరేమో చాలా మర్యాదగా అడగండి." },
        replies: [
          { say: "Would you be able to find it and post it to me?", good: true, skill: "request" },
          { say: "I would be grateful if you could post it to me.", good: true, skill: "request" },
          {
            say: "Time? Just find it today. It's your job.",
            good: false,
            skill: "polite",
            react: { en: "Sir, I'm doing my best. These files are forty years old.", te: "సర్, నా వంతు ప్రయత్నం చేస్తున్నాను. ఈ ఫైళ్ళు నలభై ఏళ్ళ నాటివి." },
          },
        ],
      },
      {
        partner: "All right, I'll try. Please send a written request with your details.",
        te: "సరే, ప్రయత్నిస్తాను. మీ వివరాలతో ఒక రాతపూర్వక రిక్వెస్ట్ పంపించండి.",
        hint: { en: "Agree, thank him, and end the call.", te: "ఒప్పుకుని, ఆయనకి థాంక్స్ చెప్పి, కాల్ ముగించండి." },
        replies: [
          { say: "Sure, I'll send it today. Thank you very much for your help.", good: true, skill: "polite" },
          { say: "Sure, I'll sending it today. Thank you very much for your help.", good: false, skill: "polite" },
        ],
      },
    ],
  },
};
