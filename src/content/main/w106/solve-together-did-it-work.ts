import type { Lesson } from "../../types";

/** Week 106, Day 5 (CURRICULUM §6): reporting results with the present perfect and the passive — Since we put up the notice, the complaints have stopped. The streetlights have been fixed. */
export const day: Lesson = {
  id: "solve-together-did-it-work",
  kind: "lesson",
  title: { en: "Did It Work?", te: "పరిష్కారం పని చేసిందా?" },
  subtitle: "have stopped, have been fixed, still blocked",
  summary: {
    en: "Learn to report what has changed: Since we put up the notice, the complaints have stopped. The streetlights have been fixed, but the drain is still blocked.",
    te: "ఏం మారిందో చెప్పడం నేర్చుకుందాం: Since we put up the notice, the complaints have stopped. The streetlights have been fixed, but the drain is still blocked.",
  },
  seo: {
    title: "Reporting Results and Progress in English for Telugu Speakers",
    description:
      "Say The complaints have stopped and The lights have been fixed to report progress at a meeting. Simple lessons for Telugu speakers.",
  },
  pattern: [
    { text: "Since we put up the notice,", role: "when" },
    { text: "the complaints", role: "who" },
    { text: "have stopped.", role: "action" },
  ],
  core: [
    { en: "Since we put up the notice, the complaints have stopped.", te: "notice పెట్టినప్పటి నుంచి ఫిర్యాదులు ఆగిపోయాయి.", extra: ["has"] },
    { en: "The streetlights have been fixed, but the drain is still blocked.", te: "వీధి దీపాలు బాగు చేశారు, కానీ డ్రెయిన్ ఇంకా మూసుకుపోయే ఉంది.", extra: ["fix"] },
    { en: "The tanker has come on time every day this week.", te: "ఈ వారం రోజూ tanker టైమ్‌కి వచ్చింది.", extra: ["came"] },
    { en: "It turned out better than we expected.", te: "మనం అనుకున్నదాని కంటే బాగా జరిగింది.", extra: ["more"] },
    { en: "The garbage has been cleared from the corner.", te: "మూల దగ్గర ఉన్న చెత్త తీసేశారు.", extra: ["clear"] },
    { en: "We still need to follow up on the drain.", te: "డ్రెయిన్ విషయం ఇంకా follow up చేయాలి.", extra: ["of"] },
    { en: "There's been a big improvement since last month.", te: "పోయిన నెల నుంచి చాలా మెరుగైంది.", extra: ["from"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Think of one thing that has changed in your street this month. Say it aloud: The … has been fixed. or Since …, the … has stopped.",
    te: "ఈ నెల మీ వీధిలో మారిన ఒక విషయం గుర్తు చేసుకోండి. గట్టిగా చెప్పండి: The … has been fixed. లేదా Since …, the … has stopped.",
  },
  words: [
    { en: "improvement", te: "మెరుగుదల, బాగుపడటం" },
    { en: "outcome", te: "ఫలితం" },
    { en: "solved", te: "పరిష్కారమైంది" },
    { en: "as a result", te: "దాని ఫలితంగా, అందువల్ల" },
    { en: "better than expected", te: "అనుకున్నదానికంటే బాగా" },
  ],
  grammar: ["present-perfect", "passive-voice", "connectors"],
  topics: ["neighbours", "offices", "home"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Report what has changed", te: "ఏం మారిందో చెప్పండి" },
      body: {
        en: "For a result up to now, use have or has and a done word: have stopped. If others did the work, add been: have been fixed.",
        te: "ఇప్పటి దాకా వచ్చిన ఫలితానికి have, has తో పాటు done మాట: have stopped. పని వేరేవాళ్ళు చేస్తే been చేర్చండి: have been fixed.",
      },
      bridge: {
        te: ["notice పెట్టినప్పటి నుంచి", "ఫిర్యాదులు", "ఆగిపోయాయి"],
        en: [
          { text: "Since we put up the notice,", role: "when" },
          { text: "the complaints", role: "who" },
          { text: "have stopped.", role: "action" },
        ],
      },
      examples: [
        { en: "Since we put up the notice, the complaints have stopped.", te: "notice పెట్టినప్పటి నుంచి ఫిర్యాదులు ఆగిపోయాయి." },
        { en: "The streetlights have been fixed, but the drain is still blocked.", te: "వీధి దీపాలు బాగు చేశారు, కానీ డ్రెయిన్ ఇంకా మూసుకుపోయే ఉంది." },
        { en: "The tanker has come on time every day this week.", te: "ఈ వారం రోజూ tanker టైమ్‌కి వచ్చింది." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Done, done by others, or not yet?", te: "అయిపోయిందా, వేరేవాళ్ళు చేశారా, ఇంకా లేదా?" },
      items: [
        {
          form: "have stopped / has come",
          useFor: { en: "A result up to now.", te: "ఇప్పటి దాకా వచ్చిన ఫలితం." },
          example: { en: "Since we put up the notice, the complaints have stopped.", te: "notice పెట్టినప్పటి నుంచి ఫిర్యాదులు ఆగిపోయాయి." },
        },
        {
          form: "have been fixed / has been cleared",
          useFor: { en: "Others did the work; the thing matters more.", te: "పని వేరేవాళ్ళు చేశారు; ఆ వస్తువే ముఖ్యం." },
          example: { en: "The garbage has been cleared from the corner.", te: "మూల దగ్గర ఉన్న చెత్త తీసేశారు." },
        },
        {
          form: "still need to …",
          useFor: { en: "A job that is not done yet.", te: "ఇంకా పూర్తి కాని పని." },
          example: { en: "We still need to follow up on the drain.", te: "డ్రెయిన్ విషయం ఇంకా follow up చేయాలి." },
        },
        {
          form: "since + a time",
          useFor: { en: "Say when the change began.", te: "మార్పు ఎప్పటి నుంచో చెప్పడానికి." },
          example: { en: "There's been a big improvement since last month.", te: "పోయిన నెల నుంచి చాలా మెరుగైంది." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "plural",
      wrong: "The complaints has stopped.",
      right: "The complaints have stopped.",
      why: {
        en: "Complaints means more than one, so use have; has is for one thing.",
        te: "complaints ఒకటి కంటే ఎక్కువ, అందుకే have; has ఒక్కదానికే.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "duration",
      wrong: "The tanker is coming on time since Monday.",
      right: "The tanker has come on time since Monday.",
      why: {
        en: "With since, English uses has or have; Telugu వస్తోంది makes people say is coming.",
        te: "since ఉంటే has, have వాడాలి; తెలుగు 'వస్తోంది' వల్ల is coming అనేస్తాం.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "At the meeting, say the streetlights work now. The electricity office repaired them.",
        te: "మీటింగ్‌లో వీధి దీపాలు ఇప్పుడు పనిచేస్తున్నాయని చెప్పండి. కరెంట్ ఆఫీస్ వాళ్ళు బాగు చేశారు.",
      },
      options: ["The streetlights have been fixed.", "The streetlights have fixed.", "The streetlights are fixing."],
      answer: 0,
      why: {
        en: "The lights did not fix themselves, so add been: someone else did the work.",
        te: "లైట్లు తమంతట తాము బాగుపడలేదు, అందుకే been చేర్చాలి: పని వేరేవాళ్ళు చేశారు.",
      },
    },
    {
      id: "p2",
      type: "passage",
      kind: "letter",
      heading: "Sri Sai Nagar Colony Welfare Association",
      lines: [
        "Dear residents,",
        "Here is an update on the problems we discussed last month.",
        "Since we put up the notice, the tanker has come on time.",
        "The streetlights in Lanes 2 and 3 have been fixed.",
        "The garbage at the corner is now cleared every Monday and Thursday.",
        "However, the drain near the temple is still blocked.",
        "We have written to the municipal office again.",
        "Please join us at the meeting on Sunday at 5 pm.",
        "Anitha, Secretary",
      ],
      questions: [
        {
          prompt: { en: "What is the letter mostly about?", te: "ఈ ఉత్తరం ముఖ్యంగా దేని గురించి?" },
          options: ["What has improved and what hasn't", "A new tanker driver", "A festival on Sunday"],
          answer: 0,
          why: {
            en: "The letter lists the problems that are fixed first, then the one that remains.",
            te: "ఉత్తరంలో ముందు బాగైన సమస్యలు, తర్వాత ఇంకా మిగిలిన సమస్య ఉన్నాయి.",
          },
        },
        {
          prompt: { en: "Which problem is still not solved?", te: "ఇంకా ఏ సమస్య పరిష్కారం కాలేదు?" },
          options: ["The drain near the temple", "The streetlights in Lanes 2 and 3", "The tanker timings"],
          answer: 0,
          why: {
            en: "The sixth line, which begins with However, names the one problem left.",
            te: "However తో మొదలయ్యే ఆరో లైన్ మిగిలిన ఒక్క సమస్యని చెప్తుంది.",
          },
        },
        {
          prompt: { en: "What has the association done about it?", te: "దాని గురించి అసోసియేషన్ ఏం చేసింది?" },
          options: ["Written to the municipal office again", "Cleaned it themselves", "Called the police"],
          answer: 0,
          why: {
            en: "The seventh line tells you they have contacted the officials once more.",
            te: "ఏడో లైన్ ప్రకారం వాళ్ళు అధికారులకి ఇంకోసారి రాశారు.",
          },
        },
      ],
    },
    {
      id: "p3",
      type: "fillBlank",
      fixIt: "article",
      sentence: "There's been ___ big improvement since last month.",
      te: "పోయిన నెల నుంచి చాలా మెరుగైంది.",
      options: ["a", "the", "an"],
      answer: 0,
      why: {
        en: "Something mentioned for the first time takes a, and big starts with a consonant sound, so not an.",
        te: "మొదటిసారి చెప్తున్న విషయానికి a; big హల్లుతో మొదలవుతుంది, అందుకే an కాదు.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "question",
      sentence: "Why the drain is still blocked?",
      wrongIndex: 1,
      fix: "Why is the drain still blocked?",
      why: {
        en: "In a question, is comes before the drain; Telugu keeps the normal order, so people forget.",
        te: "ప్రశ్నలో is, the drain కంటే ముందు రావాలి; తెలుగులో వరుస మారదు కాబట్టి ఈ తప్పు వస్తుంది.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "negative-answer",
      situation: {
        en: "A neighbour asks: The drain hasn't been cleared yet, has it? It hasn't.",
        te: "పక్కింటివారు The drain hasn't been cleared yet, has it? అని అడిగారు. ఇంకా తీయలేదు.",
      },
      expected: ["No, it hasn't. We're following up.", "No, it hasn't.", "No, it hasn't been cleared yet."],
      options: ["No, it hasn't. We're following up.", "Yes, it hasn't. We're following up.", "No, it has. We're following up."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "he-she-s",
      situation: {
        en: "Tell the meeting that the tanker driver now comes at six every morning.",
        te: "tanker driver ఇప్పుడు రోజూ పొద్దున ఆరింటికి వస్తున్నారని మీటింగ్‌లో చెప్పండి.",
      },
      expected: ["The driver comes at six every morning now.", "The tanker comes at six every morning now.", "Now the driver comes at six every morning."],
      options: ["The driver comes at six every morning now.", "The driver come at six every morning now.", "The driver comes on six every morning now."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Progress at the next meeting", te: "తర్వాతి మీటింగ్‌లో ఫలితాలు" },
    scene: {
      en: "A month has passed. Suresh, the colony president, opens the meeting and asks you for an update.",
      te: "ఒక నెల గడిచింది. కాలనీ president సురేష్ గారు మీటింగ్ మొదలుపెట్టి, మిమ్మల్ని update అడుగుతున్నారు.",
    },
    partner: { en: "Suresh (the colony president)", te: "సురేష్ (కాలనీ president)" },
    voice: "b",
    skills: [
      { id: "report", label: { en: "Reporting results", te: "ఫలితాలు చెప్పడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Good evening, everyone. Let's start. What's the outcome of the tanker notice?",
        te: "అందరికీ గుడ్ ఈవెనింగ్. మొదలుపెడదాం. tanker notice వల్ల ఫలితం ఏంటి?",
        hint: { en: "Say the complaints have stopped since you put up the notice.", te: "notice పెట్టినప్పటి నుంచి ఫిర్యాదులు ఆగిపోయాయని చెప్పండి." },
        replies: [
          { say: "Since we put up the notice, the complaints have stopped.", good: true, skill: "report" },
          { say: "Since we put up the notice, the complaints has stopped.", good: false, skill: "report", fixIt: "plural" },
        ],
      },
      {
        partner: "Excellent. And the streetlights? Has anyone checked?",
        te: "చాలా బాగుంది. మరి వీధి దీపాలు? ఎవరైనా చూశారా?",
        hint: { en: "Say they have been repaired, but the drain is still a problem.", te: "అవి బాగు చేశారని, కానీ డ్రెయిన్ ఇంకా సమస్యే అని చెప్పండి." },
        replies: [
          { say: "Yes. The streetlights have been fixed, but the drain is still blocked.", good: true, skill: "report" },
          { say: "Yes. The streetlights have fixed, but the drain is still blocked.", good: false, skill: "report" },
        ],
      },
      {
        partner: "The drain again! The municipal staff never finish anything.",
        te: "మళ్ళీ డ్రెయిన్! municipal సిబ్బంది ఏ పనీ పూర్తి చేయరు.",
        hint: { en: "Stay calm, and say you will follow up with the office this week.", te: "ప్రశాంతంగా ఉండి, ఈ వారం ఆఫీస్‌తో follow up చేస్తానని చెప్పండి." },
        replies: [
          { say: "I'll follow up with the office this week. I'm sure it will be solved.", good: true, skill: "report" },
          {
            say: "Complaining won't help. You never do anything yourself!",
            good: false,
            skill: "polite",
            react: { en: "There's no need to say that. I've done my share.", te: "అలా అనాల్సిన అవసరం లేదండీ. నా వంతు పని నేను చేశాను." },
          },
        ],
      },
      {
        partner: "Thank you. So, overall, things have improved, haven't they?",
        te: "థాంక్స్. మొత్తానికి పరిస్థితి మెరుగైంది కదా?",
        hint: { en: "Agree, and say people are much happier because of it.", te: "ఒప్పుకుని, దాని వల్ల అందరూ చాలా సంతోషంగా ఉన్నారని చెప్పండి." },
        replies: [
          { say: "Yes, they have. As a result, people are much happier.", good: true, skill: "report" },
          { say: "Yes, they have. As a result, people is much happier.", good: false, skill: "report" },
        ],
      },
    ],
  },
};
