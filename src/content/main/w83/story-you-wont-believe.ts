import type { Lesson } from "../../types";

/** Week 83, Day 4 (CURRICULUM §6): teller and listener — You won't believe what happened at the bank today. Oh no! So what did you do? Really? Then what happened? */
export const day: Lesson = {
  id: "story-you-wont-believe",
  kind: "lesson",
  title: { en: "You Won't Believe What Happened", te: "ఏం జరిగిందో తెలుసా?" },
  subtitle: "Really? Then what happened?",
  summary: {
    en: "Tell a story and listen to one: start with You won't believe what happened, and keep a story going with Really? Then what happened?",
    te: "కథ చెప్పడం, వినడం రెండూ నేర్చుకుందాం: You won't believe what happened తో మొదలుపెట్టండి; Really? Then what happened? తో కథని కొనసాగించండి.",
  },
  seo: {
    title: "Telling and Listening to Stories in English for Telugu Speakers",
    description:
      "Say You won't believe what happened! and Oh no! So what did you do? Simple lessons for Telugu speakers on keeping a story going.",
  },
  pattern: [
    { text: "You", role: "who" },
    { text: "won't believe", role: "action" },
    { text: "what happened", role: "what" },
    { text: "today", role: "when" },
  ],
  core: [
    { en: "You won't believe what happened at the bank today.", te: "ఈ రోజు బ్యాంక్‌లో ఏం జరిగిందో మీరు నమ్మరు.", extra: ["happen"] },
    { en: "Oh no! So what did you do?", te: "అయ్యో! మరి మీరు ఏం చేశారు?", extra: ["are"] },
    { en: "Really? Then what happened?", te: "నిజమా? తర్వాత ఏమైంది?", extra: ["did"] },
    { en: "Wait, let me tell you from the beginning.", te: "ఆగండి, మొదటి నుంచి చెప్తాను.", extra: ["on"] },
    { en: "I can imagine how worried you were.", te: "మీకు ఎంత కంగారుగా ఉందో నేను అర్థం చేసుకోగలను.", extra: ["was"] },
    { en: "Sorry to interrupt, but where were you standing?", te: "మధ్యలో ఆపుతున్నందుకు సారీ, కానీ మీరు ఎక్కడ నిలబడి ఉన్నారు?", extra: ["interrupting"] },
    { en: "What a relief! I'm glad it ended well.", te: "హమ్మయ్య! బాగా ముగిసింది, సంతోషం.", extra: ["end"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "When someone tells you a story today, keep it going: say Really? and ask Then what happened?",
    te: "ఈ రోజు ఎవరైనా మీకు కథ చెప్తే, దాన్ని కొనసాగించండి: Really? అని, Then what happened? అని అడగండి.",
  },
  words: [
    { en: "you won't believe", te: "మీరు నమ్మరు (ఆశ్చర్యం చెప్పే మాట)" },
    { en: "then what happened", te: "తర్వాత ఏమైంది" },
    { en: "interrupt", te: "మధ్యలో ఆపడం, అడ్డు తగలడం" },
    { en: "what a relief", te: "హమ్మయ్య" },
    { en: "I can imagine", te: "అర్థం చేసుకోగలను, ఊహించగలను" },
  ],
  grammar: ["past-simple", "question-words", "past-continuous"],
  topics: ["bank", "people", "feelings"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Teller and listener", te: "చెప్పేవారు, వినేవారు" },
      body: {
        en: "The teller pulls you in: You won't believe what happened! The listener keeps the story going: Really? Then what happened? So what did you do?",
        te: "చెప్పేవారు You won't believe what happened! అని ఆసక్తి పెంచుతారు. వినేవారు Really? Then what happened? So what did you do? అంటూ కథని కొనసాగిస్తారు.",
      },
      bridge: {
        te: ["ఈ రోజు బ్యాంక్‌లో", "ఏం జరిగిందో", "మీరు", "నమ్మరు"],
        en: [
          { text: "You", role: "who" },
          { text: "won't believe", role: "action" },
          { text: "what happened", role: "what" },
          { text: "at the bank today", role: "when" },
        ],
      },
      examples: [
        { en: "You won't believe what happened at the bank today.", te: "ఈ రోజు బ్యాంక్‌లో ఏం జరిగిందో మీరు నమ్మరు." },
        { en: "Oh no! So what did you do?", te: "అయ్యో! మరి మీరు ఏం చేశారు?" },
        { en: "Really? Then what happened?", te: "నిజమా? తర్వాత ఏమైంది?" },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "What does the listener say?", te: "వినేవారు ఏమంటారు?" },
      items: [
        {
          form: "Really? Oh no!",
          useFor: { en: "Show surprise or worry at once.", te: "వెంటనే ఆశ్చర్యం, కంగారు చూపించడం." },
          example: { en: "Oh no! So what did you do?", te: "అయ్యో! మరి మీరు ఏం చేశారు?" },
        },
        {
          form: "Then what happened?",
          useFor: { en: "Ask for the next part of the story.", te: "కథలో తర్వాతి భాగం అడగడం." },
          example: { en: "Really? Then what happened?", te: "నిజమా? తర్వాత ఏమైంది?" },
        },
        {
          form: "Sorry to interrupt, but …",
          useFor: { en: "Ask a small question in the middle, politely.", te: "మధ్యలో మర్యాదగా ఒక చిన్న ప్రశ్న అడగడం." },
          example: { en: "Sorry to interrupt, but where were you standing?", te: "మధ్యలో ఆపుతున్నందుకు సారీ, కానీ మీరు ఎక్కడ నిలబడి ఉన్నారు?" },
        },
        {
          form: "What a relief!",
          useFor: { en: "The story ends well, and you feel glad.", te: "కథ బాగా ముగిసింది, మీకు సంతోషం." },
          example: { en: "What a relief! I'm glad it ended well.", te: "హమ్మయ్య! బాగా ముగిసింది, సంతోషం." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "indian-english",
      wrong: "You won't believe what happened yesterday night.",
      right: "You won't believe what happened last night.",
      why: {
        en: "English says last night, never yesterday night. Telugu నిన్న రాత్రి leads to the mix-up.",
        te: "ఇంగ్లీష్‌లో yesterday night అనరు, last night అంటారు. తెలుగు 'నిన్న రాత్రి' వల్ల ఈ పొరపాటు.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "question",
      wrong: "Then what did happen?",
      right: "Then what happened?",
      why: {
        en: "When what is the thing that happened, the question needs no did; the verb simply goes into the past.",
        te: "జరిగింది ఏంటో what అడిగితే did రాదు; verb నేరుగా past లోకి వెళ్తుంది.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "question",
      prompt: {
        en: "Your friend says: A man near the ATM asked for my PIN! What do you say next?",
        te: "మీ స్నేహితులు 'ATM దగ్గర ఒకాయన నా PIN అడిగారు!' అన్నారు. తర్వాత మీరు ఏమంటారు?",
      },
      options: ["Oh no! So what did you do?", "Oh no! So what you did?", "Okay. Tell me some other time."],
      answer: 0,
      why: {
        en: "A question about the past needs did before you, and the verb stays plain after it.",
        te: "గతం గురించి ప్రశ్నకి you ముందు did రావాలి; దాని తర్వాత verb మామూలు రూపంలోనే.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "Sorry to ___, but where were you standing?",
      te: "మధ్యలో ఆపుతున్నందుకు సారీ, కానీ మీరు ఎక్కడ నిలబడి ఉన్నారు?",
      options: ["interrupt", "interrupting", "interrupted"],
      answer: 0,
      why: {
        en: "After sorry to, the verb stays in its plain form, with no -ing and no -ed.",
        te: "sorry to తర్వాత verb అసలు రూపంలోనే ఉంటుంది; -ing, -ed రావు.",
      },
    },
    {
      id: "p3",
      type: "readIt",
      kind: "message",
      heading: "Geetha",
      lines: [
        "You won't believe what happened at the ATM this morning!",
        "A man was standing behind me. He offered to help and asked for my PIN.",
        "I said no and called the guard at once.",
        "Banks never ask for a PIN. Please be careful too!",
      ],
      prompt: {
        en: "Your friend Geetha sent you this. What did she do when the man asked for her PIN?",
        te: "మీ స్నేహితురాలు గీత గారు మీకు ఇది పంపారు. ఆ మనిషి PIN అడిగినప్పుడు ఆవిడ ఏం చేశారు?",
      },
      options: ["She said no and called the guard.", "She told him her PIN.", "She went home at once."],
      answer: 0,
      why: {
        en: "The third line says she refused at once and got help from the guard.",
        te: "మూడో లైన్ ప్రకారం ఆవిడ వెంటనే ఒప్పుకోలేదు, గార్డ్‌ని పిలిచారు.",
      },
      say: "I said no and called the guard at once.",
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "he-she-s",
      sentence: "My friend Geetha always tell the funniest stories.",
      wrongIndex: 4,
      fix: "My friend Geetha always tells the funniest stories.",
      why: {
        en: "With one person like Geetha, an everyday verb ends in s; Telugu verbs show no such s.",
        te: "గీత గారి లాంటి ఒక్కరి గురించి రోజూ జరిగేది చెప్తే verb కి s; తెలుగు verbs లో ఇలాంటి s ఉండదు.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      situation: {
        en: "Your friend Rani stops in the middle of her story. Ask her for the next part.",
        te: "మీ స్నేహితురాలు రాణి గారు కథ మధ్యలో ఆగారు. తర్వాతి భాగం అడగండి.",
      },
      expected: ["Then what happened?", "Really? Then what happened?", "What happened next?"],
      options: ["Then what happened?", "Then what was happened?", "Then what happen?"],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      situation: {
        en: "A neighbour tells you her lost bag came back. Show you are glad.",
        te: "పోయిన బ్యాగ్ తిరిగి దొరికిందని పక్కింటావిడ చెప్పారు. మీకు సంతోషంగా ఉందని చూపించండి.",
      },
      expected: ["What a relief! I'm glad it ended well.", "What a relief!", "Oh, what a relief! I'm so glad."],
      options: ["What a relief! I'm glad it ended well.", "What a relief! I'm glad it is ended well.", "So what? Bags get lost every day."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Ramesh's journey to Tirupati", te: "రమేష్ గారి తిరుపతి ప్రయాణం" },
    scene: {
      en: "You meet your friend Ramesh at the tea stall. He has just come back from Tirupati, and he has a story to tell.",
      te: "టీ స్టాల్ దగ్గర మీ స్నేహితుడు రమేష్ గారు కలిశారు. ఆయన ఇప్పుడే తిరుపతి నుంచి వచ్చారు; ఆయన దగ్గర ఒక కథ ఉంది.",
    },
    partner: { en: "Ramesh (your friend)", te: "రమేష్ (మీ స్నేహితులు)" },
    voice: "b",
    skills: [
      { id: "listen", label: { en: "Keeping a story going", te: "కథని కొనసాగించడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "You won't believe what happened on my trip to Tirupati!",
        te: "నా తిరుపతి ప్రయాణంలో ఏం జరిగిందో మీరు నమ్మరు!",
        hint: { en: "Show interest, and ask him what happened.", te: "ఆసక్తి చూపించి, ఏం జరిగిందో అడగండి." },
        replies: [
          { say: "Really? What happened?", good: true, skill: "listen" },
          { say: "Oh, tell me! What happened?", good: true, skill: "listen" },
          {
            say: "Really? Did you lose your purse again?",
            good: false,
            skill: "polite",
            react: { en: "No, no! Nothing like that. Just listen.", te: "అయ్యో, అదేం కాదు! ముందు వినండి." },
          },
        ],
      },
      {
        partner: "I was sleeping on the bus. When I woke up, I saw a board for Chennai!",
        te: "నేను బస్సులో నిద్రపోతున్నాను. లేచేసరికి చెన్నై బోర్డు కనిపించింది!",
        hint: { en: "Show you are worried, and ask what he did.", te: "కంగారు చూపించి, ఆయన ఏం చేశారో అడగండి." },
        replies: [
          { say: "Oh no! So what did you do?", good: true, skill: "listen" },
          {
            say: "Ha ha! You always sleep everywhere!",
            good: false,
            skill: "polite",
            react: { en: "Well, it was a long night! Anyway, listen.", te: "ఏం చేస్తాం, రాత్రంతా ప్రయాణం కదా! సరే, వినండి." },
          },
        ],
      },
      {
        partner: "I had got on the wrong bus! The conductor kindly put me on a bus back.",
        te: "నేను తప్పు బస్ ఎక్కేశాను! కండక్టర్ గారు దయతో నన్ను తిరిగి వెళ్ళే బస్ ఎక్కించారు.",
        hint: { en: "Say you understand his worry. Then politely ask a small question in the middle.", te: "ఆయన కంగారు అర్థమైందని చెప్పండి. తర్వాత మధ్యలో మర్యాదగా ఒక చిన్న ప్రశ్న అడగండి." },
        replies: [
          { say: "I can imagine! Sorry to interrupt, but did you reach the temple in time?", good: true, skill: "listen" },
          { say: "I can imagine! Sorry to interrupt, but did you reached the temple in time?", good: false, skill: "listen" },
        ],
      },
      {
        partner: "Yes, just in time! I had darshan in the evening.",
        te: "అవును, సరిగ్గా టైమ్‌కి! సాయంత్రం దర్శనం కూడా అయింది.",
        hint: { en: "Show you are glad it ended well, and say goodbye for now.", te: "బాగా ముగిసినందుకు సంతోషం చూపించి, ఇప్పటికి బై చెప్పండి." },
        replies: [
          { say: "What a relief! I'm glad it ended well. See you tomorrow!", good: true, skill: "listen" },
          { say: "What relief! I'm glad it ended well. See you tomorrow!", good: false, skill: "listen", fixIt: "article" },
        ],
      },
    ],
  },
};
