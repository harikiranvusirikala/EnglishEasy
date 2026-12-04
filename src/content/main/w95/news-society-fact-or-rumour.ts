import type { Lesson } from "../../types";

/** Week 95, Day 4 (CURRICULUM §6): fact or opinion, and checking a forward — Where did you read that? It might be a fake forward. The message says the bank is closing, but the bank says it isn't true. */
export const day: Lesson = {
  id: "news-society-fact-or-rumour",
  kind: "lesson",
  title: { en: "Is That True?", te: "నిజమేనా?" },
  subtitle: "Where did you read that? It might be …",
  summary: {
    en: "Tell a fact from an opinion, and check a forward before you share it: Where did you read that? It might be a fake forward.",
    te: "వాస్తవాన్నీ, అభిప్రాయాన్నీ వేరుచేసి చూడండి; forward ని షేర్ చేసే ముందు చెక్ చేయండి: Where did you read that? It might be a fake forward.",
  },
  seo: {
    title: "Fact or Rumour? Checking News in English for Telugu Speakers",
    description:
      "Ask Where did you read that? and say It might be a fake forward. Tell fact from opinion. Simple spoken English lessons for Telugu speakers.",
  },
  pattern: [
    { text: "Where", role: "what" },
    { text: "did you", role: "who" },
    { text: "read", role: "action" },
    { text: "that?", role: "what" },
  ],
  core: [
    { en: "Where did you read that?", te: "అది మీరు ఎక్కడ చదివారు?", extra: ["do"] },
    { en: "It might be a fake forward, so let's check first.", te: "అది fake forward అయ్యుండొచ్చు, అందుకే ముందు చెక్ చేద్దాం.", extra: ["being"] },
    {
      en: "The message says the bank is closing, but the bank says it isn't true.",
      te: "బ్యాంక్ మూసేస్తున్నారని మెసేజ్‌లో ఉంది, కానీ అది నిజం కాదని బ్యాంకే చెప్తోంది.",
      extra: ["say"],
    },
    { en: "That's a fact, not an opinion.", te: "అది వాస్తవం, అభిప్రాయం కాదు.", extra: ["opinions"] },
    { en: "Let's check the source before we share it.", te: "షేర్ చేసే ముందు అది ఎక్కడి నుంచి వచ్చిందో చూద్దాం.", extra: ["sharing"] },
    { en: "Don't panic. The bank hasn't said anything.", te: "కంగారు పడకండి. బ్యాంక్ ఏమీ చెప్పలేదు.", extra: ["told"] },
    { en: "I cross-checked it on the news channel, and it's false.", te: "న్యూస్ ఛానెల్‌లో cross-check చేశాను, అది అబద్ధం.", extra: ["cross-checking"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Look at one forward on your phone today. Ask yourself: Where did this come from? Is it a fact or an opinion?",
    te: "ఈ రోజు మీ ఫోన్‌లో ఒక forward చూడండి. మిమ్మల్ని మీరే అడగండి: Where did this come from? Is it a fact or an opinion?",
  },
  words: [
    { en: "fact", te: "వాస్తవం, నిజంగా జరిగింది" },
    { en: "opinion", te: "అభిప్రాయం, ఒకరి ఆలోచన" },
    { en: "source", te: "వార్త ఎక్కడి నుంచి వచ్చిందో ఆ మూలం" },
    { en: "cross-check", te: "ఇంకో చోట కూడా చూసి నిర్ధారించుకోవడం" },
    { en: "panic", te: "కంగారు పడిపోవడం, భయపడిపోవడం" },
  ],
  grammar: ["might-may", "question-words", "present-perfect"],
  topics: ["phone", "technology", "bank"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Fact or opinion?", te: "వాస్తవమా, అభిప్రాయమా?" },
      body: {
        en: "A fact can be checked: The bank is open today. An opinion is only what someone thinks: The bank is too slow.",
        te: "వాస్తవాన్ని చెక్ చేయొచ్చు: The bank is open today. అభిప్రాయం ఒకరి ఆలోచన మాత్రమే: The bank is too slow.",
      },
      bridge: {
        te: ["అది", "మీరు", "ఎక్కడ", "చదివారు?"],
        en: [
          { text: "Where", role: "what" },
          { text: "did you", role: "who" },
          { text: "read", role: "action" },
          { text: "that?", role: "what" },
        ],
      },
      examples: [
        { en: "Where did you read that?", te: "అది మీరు ఎక్కడ చదివారు?" },
        { en: "It might be a fake forward, so let's check first.", te: "అది fake forward అయ్యుండొచ్చు, అందుకే ముందు చెక్ చేద్దాం." },
        { en: "That's a fact, not an opinion.", te: "అది వాస్తవం, అభిప్రాయం కాదు." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Checking a forward", te: "forward ని చెక్ చేయడం" },
      items: [
        {
          form: "Where did you read that?",
          useFor: { en: "To ask kindly where the news came from.", te: "వార్త ఎక్కడి నుంచి వచ్చిందో మర్యాదగా అడగడానికి." },
          example: { en: "Where did you hear that? On the radio?", te: "అది మీరు ఎక్కడ విన్నారు? రేడియోలోనా?" },
        },
        {
          form: "It might be …",
          useFor: { en: "When you are not sure it is true.", te: "నిజమో కాదో ఖచ్చితంగా తెలియనప్పుడు." },
          example: { en: "It might be a fake forward, so let's check first.", te: "అది fake forward అయ్యుండొచ్చు, అందుకే ముందు చెక్ చేద్దాం." },
        },
        {
          form: "The message says …, but …",
          useFor: { en: "To set the forward against the real facts.", te: "forward లో ఉన్నదాన్నీ, అసలు నిజాన్నీ పక్కపక్కన పెట్టడానికి." },
          example: {
            en: "The message says the bank is closing, but the bank says it isn't true.",
            te: "బ్యాంక్ మూసేస్తున్నారని మెసేజ్‌లో ఉంది, కానీ అది నిజం కాదని బ్యాంకే చెప్తోంది.",
          },
        },
        {
          form: "That's a fact. That's just an opinion.",
          useFor: { en: "To tell what can be checked from what someone thinks.", te: "చెక్ చేయగలిగేదాన్నీ, ఒకరి ఆలోచననీ వేరుచేసి చెప్పడానికి." },
          example: { en: "Prices went up last month. That's a fact.", te: "పోయిన నెల ధరలు పెరిగాయి. అది వాస్తవం." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "question",
      wrong: "Where you read that?",
      right: "Where did you read that?",
      why: {
        en: "A past question needs did after the question word; Telugu ఎక్కడ చదివారు? has no such word.",
        te: "గతం ప్రశ్నలో question word తర్వాత did కావాలి; తెలుగు 'ఎక్కడ చదివారు?' లో అలాంటి పదం ఉండదు.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "be",
      wrong: "This forward fake. Please don't share it.",
      right: "This forward is fake. Please don't share it.",
      why: {
        en: "English needs is between a thing and what it is like; Telugu ఈ forward fake needs no verb.",
        te: "ఒక వస్తువుకీ, అది ఎలా ఉందో చెప్పే మాటకీ మధ్య ఇంగ్లీష్‌లో is కావాలి; తెలుగులో అక్కర్లేదు.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: { en: "Which sentence is a fact, not an opinion?", te: "ఏ వాక్యం అభిప్రాయం కాదు, వాస్తవం?" },
      options: ["The library opens at nine.", "The library is the best place in town.", "The library should open earlier."],
      answer: 0,
      why: {
        en: "A time can be checked on the board, while best and should show what someone thinks.",
        te: "టైమ్‌ని బోర్డు మీద చెక్ చేయొచ్చు; best, should అనేవి ఒకరి ఆలోచనని చూపిస్తాయి.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "I'm not sure. It ___ be a fake forward.",
      te: "నాకు ఖచ్చితంగా తెలీదు. అది fake forward అయ్యుండొచ్చు.",
      options: ["might", "is", "does"],
      answer: 0,
      why: {
        en: "Might shows you are not sure, and be comes straight after it with no is or does.",
        te: "ఖచ్చితంగా తెలియనప్పుడు might; దాని తర్వాత నేరుగా be వస్తుంది, is గానీ does గానీ రావు.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "question",
      prompt: {
        en: "A friend shows you a forward and wants to share it. Ask kindly where it came from.",
        te: "ఒక స్నేహితులు ఒక forward చూపించి, దాన్ని షేర్ చేయాలనుకుంటున్నారు. అది ఎక్కడి నుంచి వచ్చిందో మర్యాదగా అడగండి.",
      },
      options: ["Where did you get this message from?", "From where you got this message?", "Who told you this nonsense?"],
      answer: 0,
      why: {
        en: "Put did after where and keep the question kind; calling it nonsense hurts your friend.",
        te: "where తర్వాత did పెట్టి మర్యాదగా అడగండి; nonsense అంటే స్నేహితులు బాధపడతారు.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "duration",
      sentence: "This message is going around since Monday.",
      wrongIndex: 2,
      fix: "This message has been going around since Monday.",
      why: {
        en: "Since Monday runs up to now, so English uses has been, not is; Telugu సోమవారం నుంచి keeps the present.",
        te: "సోమవారం నుంచి ఇప్పటిదాకా, అందుకే has been వాడాలి, is కాదు; తెలుగులో ప్రస్తుత కాలంలోనే చెప్తాం.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "article",
      situation: {
        en: "A forward says the post office will close for a month. Tell your friend you are not sure it is true.",
        te: "పోస్ట్ ఆఫీస్ నెల రోజులు మూసేస్తారని ఒక forward వచ్చింది. అది నిజమో కాదో మీకు ఖచ్చితంగా తెలీదని స్నేహితులకి చెప్పండి.",
      },
      expected: ["It might be a fake forward.", "It might be fake. Let's check first.", "This might be a fake forward."],
      options: ["It might be a fake forward.", "It might be fake forward.", "It might a fake forward."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "question",
      situation: {
        en: "Your friend Mohan says bus fares will double from tomorrow. Ask him kindly where he read it.",
        te: "రేపటి నుంచి బస్ ఛార్జీలు రెట్టింపు అవుతాయని మీ స్నేహితుడు మోహన్ గారు అంటున్నారు. ఎక్కడ చదివారో మర్యాదగా అడగండి.",
      },
      expected: ["Where did you read that?", "Really? Where did you read that?", "Where did you read that, Mohan?"],
      options: ["Where did you read that?", "Where you read that?", "Why are you telling lies?"],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "A forward about free laptops", te: "ఉచిత laptops గురించి forward" },
    scene: {
      en: "Your friend Venkat calls you. He has a WhatsApp forward and wants to send it to the colony group.",
      te: "మీ స్నేహితుడు వెంకట్ గారు ఫోన్ చేశారు. ఆయనకి ఒక WhatsApp forward వచ్చింది, దాన్ని కాలనీ గ్రూప్‌కి పంపాలనుకుంటున్నారు.",
    },
    partner: { en: "Venkat (a friend)", te: "వెంకట్ (స్నేహితుడు)" },
    voice: "b",
    skills: [
      { id: "check", label: { en: "Checking the news", te: "వార్తని చెక్ చేయడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Hello! Did you see the message about free laptops for senior citizens?",
        te: "హలో! senior citizens కి ఉచిత laptops గురించి మెసేజ్ చూశారా?",
        hint: { en: "Say no, and ask where it came from.", te: "చూడలేదని చెప్పి, అది ఎక్కడి నుంచి వచ్చిందో అడగండి." },
        replies: [
          { say: "No, I didn't. Where did it come from?", good: true, skill: "check" },
          { say: "No, I didn't. From where it came?", good: false, skill: "check", fixIt: "question" },
        ],
      },
      {
        partner: "A friend forwarded it. It says we must fill in a form with our bank details.",
        te: "ఒక స్నేహితులు forward చేశారు. బ్యాంక్ వివరాలతో ఒక form నింపాలని అందులో ఉంది.",
        hint: { en: "Say it may not be real, and warn him about bank details.", te: "అది నిజం కాకపోవచ్చని చెప్పి, బ్యాంక్ వివరాల గురించి జాగ్రత్త చెప్పండి." },
        replies: [
          { say: "It might be a fake forward. Never share your bank details.", good: true, skill: "check" },
          { say: "It might be fake forward. Never share your bank details.", good: false, skill: "check", fixIt: "article" },
          {
            say: "You believe everything! How can you be so foolish?",
            good: false,
            skill: "polite",
            react: { en: "Hey, that's not nice. I only asked you!", te: "అదేంటండీ, అలా అనకూడదు. మిమ్మల్నే కదా అడిగాను!" },
          },
        ],
      },
      {
        partner: "Hmm. But it has the government's name at the top.",
        te: "హ్మ్. కానీ పైన ప్రభుత్వం పేరు ఉంది.",
        hint: { en: "Say anyone can add a name, and suggest checking the official website.", te: "ఎవరైనా పేరు పెట్టొచ్చని చెప్పి, official website చూద్దామని చెప్పండి." },
        replies: [
          { say: "Anyone can add a name. Let's check the official website first.", good: true, skill: "check" },
          { say: "Anyone can add a name. Let's check the official website at first.", good: false, skill: "check", fixIt: "preposition" },
        ],
      },
      {
        partner: "You're right. I checked. There's nothing about laptops there!",
        te: "మీరు చెప్పింది నిజమే. చెక్ చేశాను. అక్కడ laptops గురించి ఏమీ లేదు!",
        hint: { en: "Say you're glad he checked, and ask him not to send it on.", te: "చెక్ చేసినందుకు సంతోషమని చెప్పి, దాన్ని ఎవరికీ పంపొద్దని చెప్పండి." },
        replies: [
          { say: "I'm glad you checked. Please don't forward it.", good: true, skill: "polite" },
          { say: "I'm glad you checked. Please do the needful and delete it.", good: false, skill: "polite", fixIt: "indian-english" },
        ],
      },
    ],
  },
};
