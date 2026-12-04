import type { Lesson } from "../../types";

/** Week 119, Day 1 (CURRICULUM §6): opening a life story — I'll never forget the day I got my first job. It was back in 1985, and I was living in Warangal. */
export const day: Lesson = {
  id: "life-stories-never-forget",
  kind: "lesson",
  title: { en: "A Day I'll Never Forget", te: "మర్చిపోలేని రోజు" },
  subtitle: "I'll never forget the day … It was back in …",
  summary: {
    en: "Open a story from your life: I'll never forget the day I got my first job. It was back in 1985, and I was living in Warangal.",
    te: "మీ జీవితంలోని ఒక సంఘటనని ఇలా మొదలుపెట్టండి: I'll never forget the day I got my first job. It was back in 1985, and I was living in Warangal.",
  },
  seo: {
    title: "Starting a Life Story in English for Telugu Speakers",
    description:
      "Say I'll never forget the day I got my first job and It was back in 1985. Simple lessons for Telugu speakers on telling stories from life.",
  },
  pattern: [
    { text: "I'll", role: "who" },
    { text: "never forget", role: "action" },
    { text: "the day I got my first job", role: "what" },
  ],
  core: [
    { en: "I'll never forget the day I got my first job.", te: "నాకు మొదటి ఉద్యోగం వచ్చిన రోజుని ఎప్పటికీ మర్చిపోలేను.", extra: ["get"] },
    { en: "It was back in nineteen eighty-five.", te: "అది 1985 నాటి మాట.", extra: ["on"] },
    { en: "I was living in Warangal at that time.", te: "అప్పట్లో నేను వరంగల్‌లో ఉంటున్నాను.", extra: ["am"] },
    { en: "I remember it like it was yesterday.", te: "నిన్ననే జరిగినట్టు నాకు గుర్తుంది.", extra: ["remembering"] },
    { en: "My first posting was in a small town near Khammam.", te: "నా మొదటి పోస్టింగ్ ఖమ్మం దగ్గర ఒక చిన్న టౌన్‌లో.", extra: ["is"] },
    { en: "I gave my whole first salary to my mother.", te: "నా మొదటి జీతం మొత్తం అమ్మకి ఇచ్చాను.", extra: ["give"] },
    { en: "I can still see that day vividly.", te: "ఆ రోజు ఇప్పటికీ నా కళ్ళకు కట్టినట్టు కనిపిస్తుంది.", extra: ["saw"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Think of one day you will never forget. Say two sentences about it aloud: I'll never forget the day … It was back in …",
    te: "మీరు ఎప్పటికీ మర్చిపోలేని ఒక రోజుని గుర్తు చేసుకోండి. దాని గురించి రెండు వాక్యాలు పైకి చెప్పండి: I'll never forget the day … It was back in …",
  },
  words: [
    { en: "back in", te: "ఎప్పుడో … లో (back in 1985: ఎప్పుడో 1985 లో)" },
    { en: "first salary", te: "మొదటి జీతం" },
    { en: "appointment letter", te: "ఉద్యోగంలో చేరమని ఇచ్చే ఉత్తరం, appointment letter" },
    { en: "posting", te: "ఉద్యోగంలో పంపిన ఊరు, పోస్టింగ్" },
    { en: "vividly", te: "కళ్ళకు కట్టినట్టు, స్పష్టంగా" },
  ],
  grammar: ["past-simple", "past-continuous", "present-perfect"],
  topics: ["people", "time", "feelings"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Opening a life story", te: "జీవిత సంఘటనని మొదలుపెట్టడం" },
      body: {
        en: "Start with I'll never forget the day … so people want to listen. Then say when with It was back in …, and set the scene with was + -ing.",
        te: "I'll never forget the day … తో మొదలుపెడితే వినాలనిపిస్తుంది. తర్వాత It was back in … తో ఎప్పుడో, was + -ing తో అప్పటి పరిస్థితి చెప్పండి.",
      },
      bridge: {
        te: ["నాకు", "మొదటి ఉద్యోగం వచ్చిన రోజుని", "ఎప్పటికీ మర్చిపోలేను"],
        en: [
          { text: "I'll", role: "who" },
          { text: "never forget", role: "action" },
          { text: "the day I got my first job.", role: "what" },
        ],
      },
      examples: [
        { en: "I'll never forget the day I got my first job.", te: "నాకు మొదటి ఉద్యోగం వచ్చిన రోజుని ఎప్పటికీ మర్చిపోలేను." },
        { en: "It was back in nineteen eighty-five.", te: "అది 1985 నాటి మాట." },
        { en: "I was living in Warangal at that time.", te: "అప్పట్లో నేను వరంగల్‌లో ఉంటున్నాను." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Four ways into a story", te: "కథ మొదలుపెట్టే నాలుగు మాటలు" },
      items: [
        {
          form: "I'll never forget the day …",
          useFor: { en: "To open with a day that matters to you.", te: "మీకు ముఖ్యమైన ఒక రోజుతో కథ మొదలుపెట్టడానికి." },
          example: { en: "I'll never forget the day I got my first job.", te: "నాకు మొదటి ఉద్యోగం వచ్చిన రోజుని ఎప్పటికీ మర్చిపోలేను." },
        },
        {
          form: "It was back in …",
          useFor: { en: "To say the year, long ago.", te: "ఎప్పుడో, ఏ సంవత్సరంలోనో చెప్పడానికి." },
          example: { en: "It was back in nineteen eighty-five.", te: "అది 1985 నాటి మాట." },
        },
        {
          form: "I was living … / I was working …",
          useFor: { en: "To set the scene: your life at that time.", te: "అప్పట్లో మీ జీవితం ఎలా ఉండేదో, నేపథ్యం చెప్పడానికి." },
          example: { en: "I was living in Warangal at that time.", te: "అప్పట్లో నేను వరంగల్‌లో ఉంటున్నాను." },
        },
        {
          form: "I remember it like it was yesterday.",
          useFor: { en: "To show the memory is still fresh.", te: "ఆ జ్ఞాపకం ఇంకా తాజాగా ఉందని చెప్పడానికి." },
          example: { en: "I remember it like it was yesterday.", te: "నిన్ననే జరిగినట్టు నాకు గుర్తుంది." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "indian-english",
      wrong: "That day morning, I reached the office at nine.",
      right: "That morning, I reached the office at nine.",
      why: {
        en: "English says that morning, like this morning; Telugu ఆ రోజు పొద్దున adds an extra day.",
        te: "ఇంగ్లీష్‌లో this morning లాగే that morning చాలు; తెలుగు 'ఆ రోజు పొద్దున' వల్ల day ఎక్కువ వస్తుంది.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "duration",
      wrong: "I know Ramesh since my first job.",
      right: "I have known Ramesh since my first job.",
      why: {
        en: "From then until now needs have + known; Telugu says తెలుసు in the present, so we copy it.",
        te: "అప్పటి నుంచి ఇప్పటి వరకు అంటే have known కావాలి; తెలుగులో 'తెలుసు' అని present లో అంటాం, అందుకే ఈ తప్పు.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "A friend asks about your first job. Open your story so that she wants to hear more.",
        te: "మీ మొదటి ఉద్యోగం గురించి స్నేహితురాలు అడిగారు. ఆవిడకి ఇంకా వినాలనిపించేలా కథ మొదలుపెట్టండి.",
      },
      options: [
        "I'll never forget the day I got my first job.",
        "I'll never forget the day I get my first job.",
        "I'll never forgot the day I got my first job.",
      ],
      answer: 0,
      why: {
        en: "The job came long ago, so got is past; after I'll, the verb stays plain forget.",
        te: "ఉద్యోగం ఎప్పుడో వచ్చింది కాబట్టి got (past); I'll తర్వాత మాత్రం మామూలు forget.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      fixIt: "preposition",
      sentence: "It was back ___ nineteen eighty-five, and I was living in Warangal.",
      te: "అది 1985 నాటి మాట, అప్పట్లో నేను వరంగల్‌లో ఉంటున్నాను.",
      options: ["in", "on", "at"],
      answer: 0,
      why: {
        en: "Years take in, like months; on is for days and dates, and at is for clock times.",
        te: "సంవత్సరాలకి in, నెలలకి లాగే; రోజులు, తేదీలకి on, టైమ్‌కి at.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "be",
      prompt: {
        en: "Set the scene: back then, you were working in a small bank.",
        te: "నేపథ్యం చెప్పండి: అప్పట్లో మీరు ఒక చిన్న బ్యాంక్‌లో పనిచేస్తున్నారు.",
      },
      options: [
        "At that time, I was working in a small bank.",
        "At that time, I working in a small bank.",
        "At that time, I am working in a small bank.",
      ],
      answer: 0,
      why: {
        en: "The scene is in the past, so use was + -ing; Telugu needs no was, but English does.",
        te: "ఇది గతంలోని నేపథ్యం, అందుకే was + -ing; తెలుగులో was లాంటి పదం అక్కర్లేదు, ఇంగ్లీష్‌లో కావాలి.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "state-ing",
      sentence: "That day, I was knowing nobody in the office.",
      wrongIndex: 4,
      fix: "That day, I knew nobody in the office.",
      why: {
        en: "Know is a state, not an action, so it takes no -ing, even in a story.",
        te: "know జరిగే పని కాదు, ఒక స్థితి; అందుకే కథలో కూడా -ing రాదు.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      situation: {
        en: "Your friend asks: When was this? It happened in nineteen eighty-five. Tell her.",
        te: "మీ స్నేహితురాలు When was this? అని అడిగారు. ఇది 1985 లో జరిగింది. ఆవిడకి చెప్పండి.",
      },
      expected: ["It was back in nineteen eighty-five.", "It was in nineteen eighty-five.", "Back in nineteen eighty-five."],
      options: ["It was back in nineteen eighty-five.", "It was back on nineteen eighty-five.", "It is back in nineteen eighty-five."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "duration",
      situation: {
        en: "You met Ramesh at your first job, and you are still friends. Tell a neighbour.",
        te: "రమేష్ గారిని మీ మొదటి ఉద్యోగంలో కలిశారు, ఇప్పటికీ స్నేహితులే. ఈ విషయం పక్కింటివారికి చెప్పండి.",
      },
      expected: [
        "I've known Ramesh since my first job.",
        "I have known Ramesh since my first job.",
        "Ramesh and I have been friends since my first job.",
      ],
      options: ["I've known Ramesh since my first job.", "I know Ramesh since my first job.", "I am knowing Ramesh since my first job."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "A day I'll never forget", te: "మర్చిపోలేని రోజు" },
    scene: {
      en: "Your old friend Narayana has come over for evening tea. You have just found an old letter in a drawer.",
      te: "మీ పాత స్నేహితుడు నారాయణ గారు సాయంత్రం టీకి వచ్చారు. ఇప్పుడే సొరుగులో మీకు ఒక పాత ఉత్తరం దొరికింది.",
    },
    partner: { en: "Narayana (an old friend)", te: "నారాయణ (పాత స్నేహితుడు)" },
    voice: "b",
    skills: [
      { id: "story", label: { en: "Opening a story", te: "కథ మొదలుపెట్టడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "You're smiling at that old paper! What is it?",
        te: "ఆ పాత కాగితం చూసి నవ్వుతున్నారే! ఏంటది?",
        hint: { en: "Say it is your old appointment letter, and that you will never forget that day.", te: "అది మీ పాత appointment letter అని, ఆ రోజుని ఎప్పటికీ మర్చిపోలేరని చెప్పండి." },
        replies: [
          { say: "It's my old appointment letter. I'll never forget that day.", good: true, skill: "story" },
          { say: "It's my old appointment letter. I'll never forgot that day.", good: false, skill: "story" },
        ],
      },
      {
        partner: "Your first job? When was that?",
        te: "మీ మొదటి ఉద్యోగమా? అది ఎప్పుడు?",
        hint: { en: "Say the year, and where you were living then. Use your own year and town.", te: "ఏ సంవత్సరమో, అప్పట్లో ఎక్కడ ఉంటున్నారో చెప్పండి. మీ సొంత సంవత్సరం, ఊరు చెప్పండి." },
        replies: [
          { say: "It was back in nineteen eighty-five. I was living in Warangal.", good: true, skill: "story" },
          { say: "It was back in nineteen eighty-five. I am living in Warangal.", good: false, skill: "story" },
        ],
      },
      {
        partner: "Were you nervous on your first day?",
        te: "మొదటి రోజు మీకు టెన్షన్‌గా అనిపించిందా?",
        hint: { en: "Say yes, and that you didn't know anyone in the office.", te: "అవును అని చెప్పి, ఆఫీస్‌లో మీకు ఎవరూ తెలియదని చెప్పండి." },
        replies: [
          { say: "Yes, very. I didn't know anyone in the office.", good: true, skill: "story" },
          { say: "Yes, very. I knew nobody in the office.", good: true, skill: "story" },
          { say: "Yes, very. I was knowing nobody in the office.", good: false, skill: "story", fixIt: "state-ing" },
        ],
      },
      {
        partner: "And what did you do with your first salary?",
        te: "మరి మీ మొదటి జీతంతో ఏం చేశారు?",
        hint: { en: "Say what you did with it.", te: "దానితో ఏం చేశారో చెప్పండి." },
        replies: [
          { say: "I gave it all to my mother. She was so happy.", good: true, skill: "story" },
          {
            say: "Why do you want to know about my money?",
            good: false,
            skill: "polite",
            react: { en: "Sorry, sorry! I was only curious.", te: "సారీ అండీ! ఏదో ఆసక్తితో అడిగాను, అంతే." },
          },
        ],
      },
      {
        partner: "What a lovely memory! Thank you for telling me.",
        te: "ఎంత మంచి జ్ఞాపకం! చెప్పినందుకు థాంక్స్.",
        hint: { en: "Thank him for listening, and ask to hear one of his stories next time.", te: "విన్నందుకు ఆయనకి థాంక్స్ చెప్పి, వచ్చేసారి ఆయన కథ ఒకటి వినాలని ఉందని చెప్పండి." },
        replies: [
          { say: "Thank you for listening. Next time, you must tell me yours!", good: true, skill: "polite" },
          { say: "Thank you for listening. Next time, you'll tell me yours, isn't it?", good: false, skill: "polite", fixIt: "indian-english" },
        ],
      },
    ],
  },
};
