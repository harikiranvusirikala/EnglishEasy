import type { Lesson } from "../../types";

/** Week 81, Day 1 (CURRICULUM §6): present continuous for these days vs present simple for routines — What are you doing these days? I usually walk in the morning, but these days I walk in the evening. */
export const day: Lesson = {
  id: "old-friend-these-days",
  kind: "lesson",
  title: { en: "What Are You Doing These Days?", te: "ఈ మధ్య ఏం చేస్తున్నారు?" },
  subtitle: "these days, nowadays, usually",
  summary: {
    en: "Talk about life now with an old friend: What are you doing these days? I usually walk in the morning, but these days I walk in the evening.",
    te: "పాత స్నేహితులతో ఇప్పటి జీవితం గురించి మాట్లాడుదాం: What are you doing these days? I usually walk in the morning, but these days I walk in the evening.",
  },
  seo: {
    title: "Talking About These Days in English for Telugu Speakers",
    description:
      "Ask What are you doing these days? and say I usually walk, but these days … Simple lessons for Telugu speakers meeting old friends.",
  },
  pattern: [
    { text: "What", role: "what" },
    { text: "are you doing", role: "action" },
    { text: "these days?", role: "when" },
  ],
  core: [
    { en: "What are you doing these days?", te: "ఈ మధ్య ఏం చేస్తున్నారు?", extra: ["do"] },
    { en: "I'm learning English these days.", te: "ఈ మధ్య ఇంగ్లీష్ నేర్చుకుంటున్నాను.", extra: ["learn"] },
    { en: "How is your health these days?", te: "ఈ మధ్య మీ ఆరోగ్యం ఎలా ఉంది?", extra: ["are"] },
    {
      en: "I usually walk in the morning, but these days I walk in the evening.",
      te: "మామూలుగా పొద్దున నడుస్తాను, కానీ ఈ మధ్య సాయంత్రం నడుస్తున్నాను.",
      extra: ["walking"],
    },
    { en: "He's staying with his son in Hyderabad at the moment.", te: "ప్రస్తుతం ఆయన హైదరాబాద్‌లో వాళ్ళ అబ్బాయి దగ్గర ఉంటున్నారు.", extra: ["lives"] },
    { en: "Nowadays I take the bus everywhere.", te: "ఈ మధ్య ఎక్కడికైనా బస్‌లోనే వెళ్తున్నాను.", extra: ["taking"] },
    { en: "I've been sleeping much better lately.", te: "ఈ మధ్య నాకు నిద్ర చాలా బాగా పడుతోంది.", extra: ["since"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Call or message one old friend today and ask: What are you doing these days?",
    te: "ఈ రోజు ఒక పాత స్నేహితులకి ఫోన్ చేసి గానీ మెసేజ్ పంపి గానీ What are you doing these days? అని అడగండి.",
  },
  words: [
    { en: "lately", te: "ఈ మధ్య, ఇటీవల" },
    { en: "bump into", te: "అనుకోకుండా కలవడం" },
    { en: "at the moment", te: "ప్రస్తుతం, ఇప్పుడు" },
    { en: "It's been ages", te: "చాలా కాలం అయింది" },
    { en: "How's life?", te: "జీవితం ఎలా ఉంది? ఏంటి సంగతులు?" },
  ],
  grammar: ["present-continuous", "present-simple", "adverbs-frequency"],
  topics: ["people", "time"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "For a while, or always?", te: "కొంత కాలానికా, ఎప్పుడూనా?" },
      body: {
        en: "For a habit that stays, use the plain verb: I walk. For something going on for a while, use am, is or are with -ing: I'm learning English these days.",
        te: "ఎప్పుడూ ఉండే అలవాటుకి మామూలు verb: I walk. ఈ మధ్య కొంత కాలంగా జరుగుతున్నదానికి am, is, are తో -ing: I'm learning English these days.",
      },
      bridge: {
        te: ["ఈ మధ్య", "ఏం", "చేస్తున్నారు?"],
        en: [
          { text: "What", role: "what" },
          { text: "are you doing", role: "action" },
          { text: "these days?", role: "when" },
        ],
      },
      examples: [
        { en: "What are you doing these days?", te: "ఈ మధ్య ఏం చేస్తున్నారు?" },
        { en: "I'm learning English these days.", te: "ఈ మధ్య ఇంగ్లీష్ నేర్చుకుంటున్నాను." },
        {
          en: "I usually walk in the morning, but these days I walk in the evening.",
          te: "మామూలుగా పొద్దున నడుస్తాను, కానీ ఈ మధ్య సాయంత్రం నడుస్తున్నాను.",
        },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Which form?", te: "ఏ form వాడాలి?" },
      items: [
        {
          form: "I usually walk …",
          useFor: { en: "A habit or a fact that stays: usually, every day.", te: "ఎప్పుడూ ఉండే అలవాటు, నిజం: usually, every day." },
          example: { en: "I usually walk in the morning.", te: "నేను మామూలుగా పొద్దున నడుస్తాను." },
        },
        {
          form: "I'm learning … these days",
          useFor: { en: "Something going on for a while, not forever: these days, at the moment.", te: "కొంత కాలంగా జరుగుతున్నది, ఎప్పటికీ కాదు: these days, at the moment." },
          example: { en: "He's staying with his son in Hyderabad at the moment.", te: "ప్రస్తుతం ఆయన హైదరాబాద్‌లో వాళ్ళ అబ్బాయి దగ్గర ఉంటున్నారు." },
        },
        {
          form: "Nowadays I take …",
          useFor: { en: "A new habit, not like before; the plain verb is fine here.", te: "ఇంతకుముందు లేని కొత్త అలవాటు; ఇక్కడ మామూలు verb సరిపోతుంది." },
          example: { en: "Nowadays I take the bus everywhere.", te: "ఈ మధ్య ఎక్కడికైనా బస్‌లోనే వెళ్తున్నాను." },
        },
        {
          form: "Right now I'm …",
          useFor: { en: "This very minute.", te: "సరిగ్గా ఈ క్షణం." },
          example: { en: "Right now I'm waiting for the Guntur bus.", te: "ఇప్పుడు గుంటూరు బస్ కోసం ఎదురుచూస్తున్నాను." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "state-ing",
      wrong: "I am walking daily in the morning.",
      right: "I walk every morning.",
      why: {
        en: "A daily habit takes the plain verb. Telugu నడుస్తున్నాను pulls in -ing, but English keeps -ing for what is going on now.",
        te: "రోజూ చేసే అలవాటుకి మామూలు verb. తెలుగు 'నడుస్తున్నాను' వల్ల -ing వాడేస్తాం, కానీ ఇంగ్లీష్‌లో -ing ఇప్పుడు జరుగుతున్నదానికే.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "be",
      wrong: "What you doing these days?",
      right: "What are you doing these days?",
      why: {
        en: "A question with -ing needs are before you; Telugu ఏం చేస్తున్నారు? has no separate word for it.",
        te: "-ing ప్రశ్నలో you ముందు are కావాలి; తెలుగు 'ఏం చేస్తున్నారు?' లో అలాంటి పదం విడిగా ఉండదు.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "question",
      prompt: {
        en: "You meet Gopal after many years. Ask about his life now.",
        te: "చాలా ఏళ్ళ తర్వాత గోపాల్ గారిని కలిశారు. ఇప్పుడు ఆయన జీవితం ఎలా ఉందో అడగండి.",
      },
      options: ["What are you doing these days?", "What you are doing these days?", "What did you do these days?"],
      answer: 0,
      why: {
        en: "In a question, are comes before you, and these days is about now, so no did.",
        te: "ప్రశ్నలో you కంటే ముందే are; these days అంటే ఇప్పటి సంగతి, అందుకే did రాదు.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      fixIt: "be",
      sentence: "These days my brother ___ with me.",
      te: "ఈ మధ్య మా అన్నయ్య నా దగ్గర ఉంటున్నారు.",
      options: ["is staying", "staying", "are staying"],
      answer: 0,
      why: {
        en: "For something going on for a while, use is with -ing; one person takes is, not are.",
        te: "కొంత కాలంగా జరుగుతున్నదానికి is తో -ing; ఒక్కరైతే is, are కాదు.",
      },
    },
    {
      id: "p3",
      type: "readIt",
      kind: "message",
      heading: "Swapna",
      lines: [
        "Hi! This is Swapna from ZP High School, Tenali.",
        "We sat on the same bench in Class 7. It's been ages!",
        "Geetha gave me your number.",
        "I'm living in Vijayawada these days. Are you still in Guntur?",
        "Let's meet soon. Call me after 6 pm.",
      ],
      prompt: {
        en: "An old classmate sent you this on WhatsApp. Where is she living now?",
        te: "పాత క్లాస్‌మేట్ WhatsApp లో ఇది పంపారు. ఇప్పుడు ఆవిడ ఎక్కడ ఉంటున్నారు?",
      },
      options: ["In Vijayawada", "In Tenali", "In Guntur"],
      answer: 0,
      why: {
        en: "The fourth line says where she lives for now; Guntur is where she thinks you live.",
        te: "నాలుగో లైన్‌లో ఆవిడ ప్రస్తుతం ఎక్కడ ఉంటున్నారో ఉంది; గుంటూరు మీరు ఉంటారని ఆవిడ అనుకుంటున్న ఊరు.",
      },
      say: "I'm living in Vijayawada these days.",
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "state-ing",
      sentence: "I am usually getting up at five.",
      wrongIndex: 1,
      fix: "I usually get up at five.",
      why: {
        en: "Usually marks a habit, so drop am and -ing and use the plain verb.",
        te: "usually అలవాటుని చూపిస్తుంది; am, -ing తీసేసి మామూలు verb వాడాలి.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "be",
      situation: {
        en: "Gopal asks: What are you doing these days? You are learning English.",
        te: "గోపాల్ గారు What are you doing these days? అని అడిగారు. మీరు ఇంగ్లీష్ నేర్చుకుంటున్నారు.",
      },
      expected: ["I'm learning English these days.", "These days I'm learning English.", "I am learning English."],
      options: ["I'm learning English these days.", "I learning English these days.", "I'm learn English these days."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "article",
      situation: {
        en: "A friend asks about your mornings. Say you usually go for a walk.",
        te: "మీ పొద్దుటి అలవాటు గురించి ఒక స్నేహితులు అడిగారు. మామూలుగా వాకింగ్‌కి వెళ్తారని చెప్పండి.",
      },
      expected: ["I usually go for a walk in the morning.", "I usually go for a walk.", "I go for a walk every morning."],
      options: ["I usually go for a walk in the morning.", "I am usually going for a walk in the morning.", "I usually go for walk in the morning."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "An old friend at the bus stand", te: "బస్ స్టాండ్‌లో పాత స్నేహితుడు" },
    scene: {
      en: "You are waiting at the Vijayawada bus stand. You bump into Gopal, a friend from school.",
      te: "విజయవాడ బస్ స్టాండ్‌లో బస్ కోసం ఎదురుచూస్తున్నారు. స్కూల్ స్నేహితుడు గోపాల్ గారు అనుకోకుండా కనిపించారు.",
    },
    partner: { en: "Gopal (a school friend)", te: "గోపాల్ (స్కూల్ స్నేహితుడు)" },
    voice: "b",
    skills: [
      { id: "now", label: { en: "These days and usually", te: "ఈ మధ్య, మామూలుగా" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Excuse me, aren't you from ZP High School, Tenali? I'm Gopal!",
        te: "ఎక్స్‌క్యూజ్ మీ, మీరు తెనాలి ZP హైస్కూల్ వారు కదా? నేను గోపాల్‌ని!",
        hint: { en: "Show you are surprised and happy, and say it has been a long time.", te: "ఆశ్చర్యంగా, సంతోషంగా స్పందించి, చాలా కాలం అయిందని చెప్పండి." },
        replies: [
          { say: "Gopal! What a surprise! It's been ages!", good: true, skill: "polite" },
          {
            say: "Gopal? You look so old now!",
            good: false,
            skill: "polite",
            react: { en: "Well, forty years will do that to anyone!", te: "మరి, నలభై ఏళ్ళు అయింది కదండీ!" },
          },
        ],
      },
      {
        partner: "Forty years! How's life? What are you doing these days?",
        te: "నలభై ఏళ్ళు! జీవితం ఎలా ఉంది? ఈ మధ్య ఏం చేస్తున్నారు?",
        hint: { en: "Say what you are learning these days.", te: "ఈ మధ్య ఏం నేర్చుకుంటున్నారో చెప్పండి." },
        replies: [
          { say: "I'm learning English these days. It's fun!", good: true, skill: "now" },
          { say: "I learning English these days. It's fun!", good: false, skill: "now", fixIt: "be" },
        ],
      },
      {
        partner: "Wonderful! Do you still walk every morning, like in school?",
        te: "భలే! స్కూల్ రోజుల్లో లాగే ఇప్పుడు కూడా రోజూ పొద్దున నడుస్తున్నారా?",
        hint: { en: "Say your usual time, and the time you walk these days.", te: "మామూలుగా ఏ టైమ్‌కి నడుస్తారో, ఈ మధ్య ఏ టైమ్‌కి నడుస్తున్నారో చెప్పండి." },
        replies: [
          { say: "I usually walk in the morning, but these days I walk in the evening.", good: true, skill: "now" },
          { say: "I am usually walking in the morning, but these days in the evening.", good: false, skill: "now", fixIt: "state-ing" },
        ],
      },
      {
        partner: "That's my bus to Eluru! Let's meet again soon.",
        te: "అదిగో నా ఏలూరు బస్! మళ్ళీ త్వరలో కలుద్దాం.",
        hint: { en: "Agree, and ask for his number politely.", te: "ఒప్పుకుని, ఆయన ఫోన్ నంబర్ మర్యాదగా అడగండి." },
        replies: [
          { say: "Yes, let's! Can I have your number, please?", good: true, skill: "polite" },
          { say: "Yes, let's! Give me your number.", good: false, skill: "polite" },
        ],
      },
    ],
  },
};
