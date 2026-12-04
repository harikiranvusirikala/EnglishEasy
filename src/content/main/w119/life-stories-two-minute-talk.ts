import type { Lesson } from "../../types";

/** Week 119, Day 5 (CURRICULUM §6): a two-minute talk — beginning, problem, turning point, end, lesson. Looking back, that difficult year taught me patience. That's how I ended up living in Vijayawada. */
export const day: Lesson = {
  id: "life-stories-two-minute-talk",
  kind: "lesson",
  title: { en: "My Story in Two Minutes", te: "రెండు నిమిషాల్లో నా కథ" },
  subtitle: "beginning · problem · turning point · end · lesson",
  summary: {
    en: "Tell your story in two minutes, in five parts: Looking back, that difficult year taught me patience. That's how I ended up living in Vijayawada.",
    te: "మీ కథని ఐదు భాగాల్లో, రెండు నిమిషాల్లో చెప్పండి: Looking back, that difficult year taught me patience. That's how I ended up living in Vijayawada.",
  },
  seo: {
    title: "A Two-Minute Life Story in English for Telugu Speakers",
    description:
      "Tell your story with a beginning, a problem, a turning point and a lesson: Looking back, that year taught me patience. Lessons for Telugu speakers.",
  },
  pattern: [
    { text: "Looking back,", role: "when" },
    { text: "that difficult year", role: "who" },
    { text: "taught", role: "action" },
    { text: "me patience", role: "what" },
  ],
  core: [
    { en: "Looking back, that difficult year taught me patience.", te: "ఇప్పుడు వెనక్కి తిరిగి చూస్తే, ఆ కష్టమైన సంవత్సరం నాకు ఓపిక నేర్పింది.", extra: ["teach"] },
    { en: "That's how I ended up living in Vijayawada.", te: "అలా చివరికి నేను విజయవాడలో ఉండిపోయాను.", extra: ["end"] },
    { en: "Let me start at the beginning.", te: "మొదటి నుంచి చెప్తాను.", extra: ["on"] },
    { en: "Then one day, everything changed.", te: "అప్పుడు ఒక రోజు అంతా మారిపోయింది.", extra: ["change"] },
    { en: "The problem was that I didn't know anyone in the city.", te: "సమస్య ఏంటంటే, ఆ సిటీలో నాకు ఎవరూ తెలీదు.", extra: ["knew"] },
    { en: "A kind stranger helped me find a room.", te: "తెలియని ఒక మంచి మనిషి నాకు రూమ్ వెతకడంలో సాయం చేశారు.", extra: ["finding"] },
    { en: "That hardship gave me the courage to start again.", te: "ఆ కష్టమే నాకు మళ్ళీ మొదలుపెట్టే ధైర్యం ఇచ్చింది.", extra: ["starting"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Pick one story from your own life. Say one sentence for each part aloud: the beginning, the problem, the turning point, the end and the lesson.",
    te: "మీ జీవితంలోని ఒక కథ ఎంచుకోండి. మొదలు, సమస్య, మలుపు, ముగింపు, పాఠం: ఒక్కో భాగానికి ఒక వాక్యం పైకి చెప్పండి.",
  },
  words: [
    { en: "ended up", te: "అనుకోకుండా చివరికి … అయ్యింది" },
    { en: "hardship", te: "కష్టం, కష్టకాలం" },
    { en: "courage", te: "ధైర్యం" },
    { en: "taught me", te: "నాకు నేర్పింది" },
    { en: "keep to time", te: "ఇచ్చిన టైమ్ లోపే ముగించడం" },
  ],
  grammar: ["past-simple", "connectors", "present-perfect"],
  topics: ["people", "feelings", "time"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "A story in five parts", te: "ఐదు భాగాల్లో కథ" },
      body: {
        en: "A good two-minute story has five parts: the beginning, the problem, the turning point, the end and the lesson. One or two sentences each are enough.",
        te: "మంచి రెండు నిమిషాల కథకి ఐదు భాగాలు: మొదలు, సమస్య, మలుపు, ముగింపు, పాఠం. ఒక్కోదానికి ఒకటి రెండు వాక్యాలు చాలు.",
      },
      bridge: {
        te: ["వెనక్కి తిరిగి చూస్తే", "ఆ కష్టమైన సంవత్సరం", "నాకు ఓపిక", "నేర్పింది"],
        en: [
          { text: "Looking back,", role: "when" },
          { text: "that difficult year", role: "who" },
          { text: "taught", role: "action" },
          { text: "me patience.", role: "what" },
        ],
      },
      examples: [
        { en: "Looking back, that difficult year taught me patience.", te: "ఇప్పుడు వెనక్కి తిరిగి చూస్తే, ఆ కష్టమైన సంవత్సరం నాకు ఓపిక నేర్పింది." },
        { en: "That's how I ended up living in Vijayawada.", te: "అలా చివరికి నేను విజయవాడలో ఉండిపోయాను." },
        { en: "Let me start at the beginning.", te: "మొదటి నుంచి చెప్తాను." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Which part of the story?", te: "కథలో ఏ భాగం?" },
      items: [
        {
          form: "Let me start at the beginning.",
          useFor: { en: "The beginning: where and when.", te: "మొదలు: ఎక్కడ, ఎప్పుడు." },
          example: { en: "Let me start at the beginning.", te: "మొదటి నుంచి చెప్తాను." },
        },
        {
          form: "The problem was that …",
          useFor: { en: "The problem: what went wrong.", te: "సమస్య: ఏం తప్పు జరిగింది." },
          example: { en: "The problem was that I didn't know anyone in the city.", te: "సమస్య ఏంటంటే, ఆ సిటీలో నాకు ఎవరూ తెలీదు." },
        },
        {
          form: "Then one day, everything changed.",
          useFor: { en: "The turning point: the moment things changed.", te: "మలుపు: అంతా మారిన క్షణం." },
          example: { en: "Then one day, everything changed.", te: "అప్పుడు ఒక రోజు అంతా మారిపోయింది." },
        },
        {
          form: "Looking back, … taught me …",
          useFor: { en: "The lesson, at the very end.", te: "చివర్లో, మీరు నేర్చుకున్న పాఠం." },
          example: { en: "Looking back, that difficult year taught me patience.", te: "ఇప్పుడు వెనక్కి తిరిగి చూస్తే, ఆ కష్టమైన సంవత్సరం నాకు ఓపిక నేర్పింది." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "duration",
      wrong: "I am living in Vijayawada for forty years.",
      right: "I have lived in Vijayawada for forty years.",
      why: {
        en: "From the past until now needs have + lived; Telugu ఉంటున్నాను is present, so we copy it.",
        te: "గతం నుంచి ఇప్పటి వరకు అంటే have lived కావాలి; తెలుగులో 'ఉంటున్నాను' present కాబట్టి అలాగే అనేస్తాం.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "preposition",
      wrong: "That year taught to me patience.",
      right: "That year taught me patience.",
      why: {
        en: "Teach takes the person straight after it, with no to; Telugu నాకు makes us add to.",
        te: "teach తర్వాత నేరుగా మనిషి వస్తారు, to అక్కర్లేదు; తెలుగు 'నాకు' వల్ల to చేర్చేస్తాం.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "be",
      prompt: {
        en: "Start the problem part of your story: you didn't know anyone in the city.",
        te: "కథలో సమస్య భాగం మొదలుపెట్టండి: ఆ సిటీలో మీకు ఎవరూ తెలీదు.",
      },
      options: [
        "The problem was that I didn't know anyone in the city.",
        "The problem that I didn't know anyone in the city.",
        "The problem was that I didn't knew anyone in the city.",
      ],
      answer: 0,
      why: {
        en: "The problem needs was before that, and after didn't the verb stays know.",
        te: "The problem తర్వాత was కావాలి; didn't తర్వాత verb మామూలు know గానే ఉంటుంది.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "I came for one year, but I ended ___ staying for forty.",
      te: "ఒక్క సంవత్సరం కోసం వచ్చాను, కానీ చివరికి నలభై ఏళ్ళు ఉండిపోయాను.",
      options: ["up", "in", "out"],
      answer: 0,
      why: {
        en: "End up means to finish somewhere you didn't plan; only up gives that meaning.",
        te: "end up అంటే అనుకోకుండా చివరికి అలా అవ్వడం; ఆ అర్థం up తోనే వస్తుంది.",
      },
    },
    {
      id: "p3",
      type: "passage",
      kind: "notice",
      heading: "Sri Sai Senior Citizens' Club",
      lines: [
        "Story Evening: A Day I'll Never Forget",
        "This Saturday at 5:30 pm, in the club hall.",
        "Members will share true stories from their own lives.",
        "Each storyteller gets two minutes. Please keep to time.",
        "Give your name to the secretary, Mrs Jyothi, by Thursday.",
        "You can tell your story in English or in Telugu.",
        "Tea and snacks will be served after the stories.",
        "Friends and neighbours are welcome.",
        "Club Committee",
      ],
      questions: [
        {
          prompt: { en: "How long can each storyteller speak?", te: "ఒక్కో కథ చెప్పేవారు ఎంతసేపు మాట్లాడొచ్చు?" },
          options: ["Two minutes", "Five minutes", "Half an hour"],
          answer: 0,
          why: {
            en: "The fourth line gives every speaker the same short, fixed time.",
            te: "నాలుగో లైన్ ప్రకారం ప్రతి ఒక్కరికీ ఒకే చిన్న, నిర్ణీత సమయం ఉంది.",
          },
        },
        {
          prompt: { en: "What should you do by Thursday?", te: "గురువారం లోపు మీరు ఏం చేయాలి?" },
          options: ["Give your name to the secretary", "Pay for the tea and snacks", "Write your story in English"],
          answer: 0,
          why: {
            en: "The fifth line asks speakers to tell Mrs Jyothi before the day.",
            te: "ఐదో లైన్ ప్రకారం కథ చెప్పేవారు ముందుగానే జ్యోతి గారికి చెప్పాలి.",
          },
        },
        {
          prompt: { en: "Can you tell your story in Telugu?", te: "మీ కథని తెలుగులో చెప్పొచ్చా?" },
          options: ["Yes, English or Telugu is fine", "No, only in English", "Only after the tea"],
          answer: 0,
          why: {
            en: "The sixth line says both languages are allowed at the evening.",
            te: "ఆరో లైన్ ప్రకారం రెండు భాషల్లోనూ చెప్పొచ్చు.",
          },
        },
      ],
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "article",
      sentence: "I learned the patience from that hard year.",
      wrongIndex: 2,
      fix: "I learned patience from that hard year.",
      why: {
        en: "Patience is an idea, not one thing, so it takes no the in general.",
        te: "patience ఒక భావం, ఒక వస్తువు కాదు; అందుకే మామూలుగా దానికి the రాదు.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "duration",
      situation: {
        en: "At the story evening, say you came to Vijayawada forty years ago and still live there.",
        te: "కథల సాయంత్రంలో, నలభై ఏళ్ళ క్రితం విజయవాడ వచ్చారని, ఇప్పటికీ అక్కడే ఉంటున్నారని చెప్పండి.",
      },
      expected: [
        "I've lived in Vijayawada for forty years.",
        "I have lived in Vijayawada for forty years.",
        "I've been living in Vijayawada for forty years.",
      ],
      options: ["I've lived in Vijayawada for forty years.", "I am living in Vijayawada for forty years.", "I live in Vijayawada since forty years."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      situation: {
        en: "End your story with what that hard year taught you: to be patient.",
        te: "ఆ కష్టమైన సంవత్సరం మీకు ఏం నేర్పిందో చెప్పి కథ ముగించండి: ఓపిక.",
      },
      expected: [
        "Looking back, that year taught me patience.",
        "That year taught me patience.",
        "Looking back, that hard year taught me to be patient.",
      ],
      options: ["Looking back, that year taught me patience.", "Looking back, that year teached me patience.", "Looking back, that year taught to me patience."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "The story evening", te: "కథల సాయంత్రం" },
    scene: {
      en: "It is the story evening at your senior citizens' club. Jyothi, the secretary, calls you up to tell your story.",
      te: "మీ సీనియర్ సిటిజన్స్ క్లబ్‌లో కథల సాయంత్రం జరుగుతోంది. సెక్రటరీ జ్యోతి గారు మీ కథ చెప్పమని మిమ్మల్ని పిలిచారు.",
    },
    partner: { en: "Jyothi (the club secretary)", te: "జ్యోతి (క్లబ్ సెక్రటరీ)" },
    skills: [
      { id: "talk", label: { en: "A story in five parts", te: "ఐదు భాగాల్లో కథ" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Our next storyteller is here. Please come up, the stage is yours!",
        te: "మన తర్వాతి కథ చెప్పేవారు వచ్చారు. రండి, స్టేజ్ మీదే!",
        hint: { en: "Greet everyone, and say you will begin from the start.", te: "అందరికీ నమస్కారం చెప్పి, మొదటి నుంచి చెప్తానని అనండి." },
        replies: [
          { say: "Good evening, everyone. Let me start at the beginning.", good: true, skill: "talk" },
          {
            say: "Okay, okay. I'll be quick. I have to go home.",
            good: false,
            skill: "polite",
            react: { en: "Please, take your time. We're all here to listen.", te: "అయ్యో, నెమ్మదిగా చెప్పండి. మేమంతా వినడానికే వచ్చాం." },
          },
        ],
      },
      {
        partner: "Lovely. So when was this, and where were you living?",
        te: "బాగుంది. ఇది ఎప్పుడు జరిగింది, అప్పుడు మీరు ఎక్కడ ఉంటున్నారు?",
        hint: { en: "Say when it was and where you were living. Use your own year and town.", te: "ఎప్పుడో, ఎక్కడ ఉంటున్నారో చెప్పండి. మీ సొంత సంవత్సరం, ఊరు చెప్పండి." },
        replies: [
          { say: "It was back in nineteen seventy-eight. I was living in a village near Guntur.", good: true, skill: "talk" },
          { say: "It was back in nineteen seventy-eight. I am living in a village near Guntur.", good: false, skill: "talk" },
        ],
      },
      {
        partner: "And what went wrong when you moved to the city?",
        te: "మరి సిటీకి వచ్చాక ఏం సమస్య వచ్చింది?",
        hint: { en: "Say what the problem was in the city.", te: "సిటీలో సమస్య ఏంటో చెప్పండి." },
        replies: [
          { say: "The problem was that I didn't know anyone in Vijayawada.", good: true, skill: "talk" },
          { say: "The problem that I didn't know anyone in Vijayawada.", good: false, skill: "talk", fixIt: "be" },
        ],
      },
      {
        partner: "Oh my! So what happened next?",
        te: "అయ్యో! తర్వాత ఏమైంది?",
        hint: { en: "Give the turning point: someone you didn't know helped you.", te: "మలుపు చెప్పండి: మీకు తెలియని ఒకరు సాయం చేశారు." },
        replies: [
          { say: "Then one day, everything changed. A kind stranger helped me find a room.", good: true, skill: "talk" },
          { say: "Then one day, everything changed. A kind stranger helped me find room.", good: false, skill: "talk", fixIt: "article" },
        ],
      },
      {
        partner: "What a story! And how do you see it all now?",
        te: "ఎంత మంచి కథ! ఇప్పుడు అదంతా మీకు ఎలా అనిపిస్తుంది?",
        hint: { en: "Finish with the lesson, and thank everyone for listening.", te: "నేర్చుకున్న పాఠంతో ముగించి, విన్నందుకు అందరికీ థాంక్స్ చెప్పండి." },
        replies: [
          { say: "Looking back, that year taught me patience. Thank you all for listening!", good: true, skill: "talk" },
          { say: "I am in Vijayawada since then. Thank you all for listening!", good: false, skill: "talk", fixIt: "duration" },
        ],
      },
    ],
  },
};
