import type { Lesson } from "../../types";

/**
 * Week 120, Day 3 (CURRICULUM §6): Checkpoint 9 — advice from your own life for a new learner, with If I were you
 * (Week 116), quantifiers (Week 111) and checking understanding (Week 118): If I were you, I'd practice with a friend
 * for ten minutes a day. Neither of us knew much English when we started.
 */
export const day: Lesson = {
  id: "stage4-review-advice-from-life",
  kind: "lesson",
  title: { en: "Advice from My Life", te: "నా అనుభవంతో సలహా" },
  subtitle: "If I were you, I'd practice with a friend",
  summary: {
    en: "Help a new learner with advice from your own life, then check they have understood: If I were you, I'd practice with a friend for ten minutes a day. Neither of us knew much English when we started.",
    te: "మీ అనుభవంతో కొత్తగా నేర్చుకునేవాళ్ళకి సలహా ఇవ్వండి, అర్థమైందో లేదో అడగండి: If I were you, I'd practice with a friend for ten minutes a day. Neither of us knew much English when we started.",
  },
  seo: {
    title: "Giving Advice From Your Own Life in English for Telugu Speakers",
    description:
      "Say If I were you, I'd practice with a friend and Neither of us knew much English. A lesson for Telugu speakers on kind advice.",
  },
  pattern: [
    { text: "I", role: "who" },
    { text: "would practice", role: "action" },
    { text: "with a friend", role: "what" },
    { text: "ten minutes a day", role: "when" },
  ],
  core: [
    { en: "Start with small sentences you use every day.", te: "రోజూ వాడే చిన్న చిన్న వాక్యాలతో మొదలుపెట్టండి.", extra: ["from"] },
    {
      en: "If I were you, I'd practice with a friend for ten minutes a day.",
      te: "నేను మీ స్థానంలో ఉంటే, రోజుకి పది నిమిషాలు ఎవరైనా స్నేహితులతో కలిసి ప్రాక్టీస్ చేస్తాను.",
      extra: ["will"],
    },
    { en: "Neither of us knew much English when we started.", te: "మేం మొదలుపెట్టినప్పుడు, మా ఇద్దరికీ ఇంగ్లీష్ పెద్దగా తెలీదు.", extra: ["know"] },
    { en: "A few mistakes are normal; everyone makes them.", te: "కొన్ని తప్పులు మామూలే; అందరూ చేస్తారు.", extra: ["little"] },
    { en: "Do you see what I mean?", te: "నేను చెప్పేది అర్థమవుతోందా?", extra: ["seeing"] },
    { en: "Listen to the English news for a few minutes every day.", te: "రోజూ కొన్ని నిమిషాలు ఇంగ్లీష్ వార్తలు వినండి.", extra: ["hear"] },
    { en: "Don't worry about your accent; just speak clearly and slowly.", te: "మీ accent గురించి కంగారు పడకండి; స్పష్టంగా, మెల్లగా మాట్లాడితే చాలు.", extra: ["accents"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Give one friend or neighbour a small piece of advice in English today. Start with: If I were you, I'd …",
    te: "ఈ రోజు ఒక స్నేహితులకో, పక్కింటివాళ్ళకో ఇంగ్లీష్‌లో ఒక చిన్న సలహా ఇవ్వండి. If I were you, I'd … తో మొదలుపెట్టండి.",
  },
  words: [
    { en: "newcomer", te: "కొత్తగా చేరినవాళ్ళు" },
    { en: "little by little", te: "కొంచెం కొంచెంగా" },
    { en: "rusty", te: "చాలా కాలం వాడక తుప్పు పట్టినట్టు (మర్చిపోయినట్టు)" },
    { en: "fluent", te: "తడుముకోకుండా మాట్లాడగలిగే" },
    { en: "at your own pace", te: "మీకు వీలైన వేగంలో, తొందర లేకుండా" },
  ],
  grammar: ["conditionals", "plurals-countable", "imperatives", "should-must-have-to"],
  topics: ["people", "feelings"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Advice that helps", te: "నిజంగా ఉపయోగపడే సలహా" },
      body: {
        en: "Advice from your life should be gentle. Give it with If I were you, I'd. Share your story with both, neither or a few. Then check: Do you see what I mean?",
        te: "అనుభవంతో ఇచ్చే సలహా మెత్తగా ఉండాలి: If I were you, I'd. మీ కథ both, neither, a few తో చెప్పండి. చివర Do you see what I mean? అని అడగండి.",
      },
      bridge: {
        te: ["నేను మీ స్థానంలో ఉంటే", "స్నేహితులతో", "ప్రాక్టీస్ చేస్తాను"],
        en: [
          { text: "I", role: "who" },
          { text: "would practice", role: "action" },
          { text: "with a friend", role: "what" },
        ],
      },
      examples: [
        {
          en: "If I were you, I'd practice with a friend for ten minutes a day.",
          te: "నేను మీ స్థానంలో ఉంటే, రోజుకి పది నిమిషాలు ఎవరైనా స్నేహితులతో కలిసి ప్రాక్టీస్ చేస్తాను.",
        },
        { en: "Listen to the English news for a few minutes every day.", te: "రోజూ కొన్ని నిమిషాలు ఇంగ్లీష్ వార్తలు వినండి." },
        { en: "Don't worry about your accent; just speak clearly and slowly.", te: "మీ accent గురించి కంగారు పడకండి; స్పష్టంగా, మెల్లగా మాట్లాడితే చాలు." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Both, neither, a few or a little?", te: "Both ఆ, neither ఆ, a few ఆ, a little ఆ?" },
      items: [
        {
          form: "both of us",
          useFor: { en: "Two people, and it is true for each.", te: "ఇద్దరు, ఇద్దరికీ నిజం." },
          example: { en: "Both of us were a bit rusty at first.", te: "మొదట్లో మా ఇద్దరి ఇంగ్లీష్ కొంచెం తుప్పు పట్టినట్టు ఉండేది." },
        },
        {
          form: "neither of us",
          useFor: { en: "Two people, and it is true for neither one.", te: "ఇద్దరు, ఇద్దరిలో ఎవరికీ నిజం కాదు." },
          example: { en: "Neither of us knew much English when we started.", te: "మేం మొదలుపెట్టినప్పుడు, మా ఇద్దరికీ ఇంగ్లీష్ పెద్దగా తెలీదు." },
        },
        {
          form: "a few + mistakes",
          useFor: { en: "Some things you can count.", te: "లెక్కపెట్టగలిగేవి కొన్ని." },
          example: { en: "A few mistakes are normal; everyone makes them.", te: "కొన్ని తప్పులు మామూలే; అందరూ చేస్తారు." },
        },
        {
          form: "a little + time",
          useFor: { en: "Some of a thing you can't count.", te: "లెక్కపెట్టలేనిది కొంచెం." },
          example: { en: "Even a little time each day helps.", te: "రోజూ కొంచెం టైమ్ అయినా ఉపయోగపడుతుంది." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "plural",
      wrong: "Let me give you some advices from my life.",
      right: "Let me give you some advice from my life.",
      why: {
        en: "Advice cannot be counted in English, so it never takes s; for one, say a piece of advice.",
        te: "ఇంగ్లీష్‌లో advice ని లెక్కపెట్టరు, అందుకే s ఎప్పుడూ రాదు; ఒక్కటి అంటే a piece of advice.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      wrong: "If I were you, I will join the morning group.",
      right: "If I were you, I'd join the morning group.",
      why: {
        en: "If I were you is imagined, so the second half takes I'd, which is short for I would, never I will.",
        te: "If I were you ఊహ; అందుకే రెండో భాగంలో I'd (I would) వస్తుంది, I will రాదు.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "A newcomer, Sarala, says: My English is rusty. I learned it at school fifty years ago. What does she mean?",
        te: "కొత్తగా చేరిన సరళ గారు My English is rusty. I learned it at school fifty years ago అన్నారు. ఆవిడ ఉద్దేశం ఏంటి?",
      },
      options: [
        "She knew it once, but hasn't used it for a long time.",
        "She has never learned any English at all.",
        "She speaks English every day at home.",
      ],
      answer: 0,
      why: {
        en: "Rusty means it was good once but got weak from not using it, like old iron left in the rain.",
        te: "rusty అంటే ఒకప్పుడు బాగానే వచ్చేది, వాడక బలహీనపడింది; వర్షంలో వదిలేసిన ఇనుము తుప్పు పట్టినట్టు.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "We had classes on Monday and Thursday, and I enjoyed ___ days.",
      te: "సోమవారం, గురువారం క్లాసులు ఉండేవి; రెండు రోజులూ నాకు బాగా నచ్చాయి.",
      options: ["both", "either", "neither of"],
      answer: 0,
      why: {
        en: "Two days, and you enjoyed each of them, so English uses both; either is only for one of the two.",
        te: "రెండు రోజులు, రెండూ నచ్చాయి, అందుకే both; either అంటే రెండింటిలో ఏదో ఒకటి మాత్రమే.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "indian-english",
      prompt: {
        en: "Sarala looks very tired after the long club session. What do you advise?",
        te: "పెద్ద క్లబ్ సెషన్ తర్వాత సరళ గారు చాలా అలిసిపోయినట్టు కనిపిస్తున్నారు. ఏం సలహా ఇస్తారు?",
      },
      options: ["Go home and get some rest.", "Go home and take rest.", "Go home and do rest."],
      answer: 0,
      why: {
        en: "English says get some rest or have a rest; take rest is a habit of Indian English that sounds odd elsewhere.",
        te: "ఇంగ్లీష్‌లో get some rest లేదా have a rest అంటారు; take rest అనేది మన దగ్గరి అలవాటు, బయటివాళ్ళకి వింతగా ఉంటుంది.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "duration",
      sentence: "I am coming to this club since two thousand nineteen.",
      wrongIndex: 1,
      fix: "I have been coming to this club since two thousand nineteen.",
      why: {
        en: "From a past year until now takes have been with -ing; Telugu వస్తున్నాను makes us say am coming.",
        te: "గతంలో ఒక ఏడాది నుంచి ఇప్పటి వరకు అంటే have been + -ing; తెలుగు 'వస్తున్నాను' వల్ల am coming అనేస్తాం.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      situation: {
        en: "A newcomer, Gopal, asks how he can become fluent. Advise him to speak with a friend every day.",
        te: "ఆగకుండా మాట్లాడాలంటే ఏం చేయాలని కొత్తగా చేరిన గోపాల్ గారు అడుగుతున్నారు. రోజూ ఒక స్నేహితులతో మాట్లాడమని సలహా ఇవ్వండి.",
      },
      expected: ["If I were you, I'd speak with a friend every day.", "Try to speak with a friend every day.", "Practice with a friend every day."],
      options: [
        "If I were you, I'd speak with a friend every day.",
        "If I am you, I'd speak with a friend every day.",
        "If I were you, I'd speaking with a friend every day.",
      ],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "question",
      situation: {
        en: "You have just explained how to borrow books from the club's shelf. Check that Gopal has understood.",
        te: "క్లబ్ షెల్ఫ్ నుంచి పుస్తకాలు ఎలా తీసుకోవాలో ఇప్పుడే వివరించారు. గోపాల్ గారికి అర్థమైందో లేదో అడగండి.",
      },
      expected: ["Do you see what I mean?", "Does that make sense?", "Is that clear?"],
      options: ["Do you see what I mean?", "You see what I mean or not?", "Did you understood what I mean?"],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "A newcomer at the club", te: "క్లబ్‌లో కొత్తగా చేరినవారు" },
    scene: {
      en: "Gopal has just joined your English club. He is a retired bus conductor, and he is worried that his English is too weak. Over tea, he asks you for advice.",
      te: "గోపాల్ గారు ఇప్పుడే మీ English club లో చేరారు. ఆయన రిటైర్డ్ బస్ కండక్టర్; తన ఇంగ్లీష్ మరీ బలహీనంగా ఉందని కంగారు పడుతున్నారు. టీ తాగుతూ మీ సలహా అడుగుతున్నారు.",
    },
    partner: { en: "Gopal (a newcomer at the club)", te: "గోపాల్ (క్లబ్‌లో కొత్తగా చేరినవారు)" },
    voice: "b",
    skills: [
      { id: "advise", label: { en: "Giving advice", te: "సలహా ఇవ్వడం" } },
      { id: "kind", label: { en: "Encouraging", te: "ధైర్యం చెప్పడం" } },
    ],
    turns: [
      {
        partner: "Hello, I'm Gopal. I've just joined, but I'm a bit worried. My English is very rusty.",
        te: "నమస్కారం, నేను గోపాల్. ఇప్పుడే చేరాను, కానీ కొంచెం కంగారుగా ఉంది. నా ఇంగ్లీష్ బాగా తుప్పు పట్టింది.",
        hint: { en: "Welcome him, and say you also started with very little English.", te: "ఆయనకి స్వాగతం చెప్పి, మీరు కూడా చాలా కొంచెం ఇంగ్లీష్‌తోనే మొదలుపెట్టారని చెప్పండి." },
        replies: [
          { say: "Welcome, Gopal! Don't worry. I started with very little English too.", good: true, skill: "kind" },
          { say: "Welcome, Gopal! Don't worry. I started with very less English too.", good: false, skill: "kind" },
        ],
      },
      {
        partner: "Really? So how did you become so fluent?",
        te: "అవునా? మరి మీరు ఇంత బాగా ఎలా మాట్లాడగలుగుతున్నారు?",
        hint: {
          en: "Say what worked for you: you and a friend practiced every day, and neither of you gave up.",
          te: "మీకు ఏది పనిచేసిందో చెప్పండి: మీరూ, ఒక స్నేహితులూ రోజూ ప్రాక్టీస్ చేశారు, ఇద్దరూ మధ్యలో మానలేదు.",
        },
        replies: [
          { say: "My friend Salma and I practiced every day. Neither of us gave up.", good: true, skill: "advise" },
          { say: "My friend Salma and I practiced every day. Both of us didn't give up.", good: false, skill: "advise" },
        ],
      },
      {
        partner: "But I'm too shy to speak in front of others. What should I do?",
        te: "కానీ అందరి ముందు మాట్లాడాలంటే నాకు చాలా మొహమాటం. ఏం చేయమంటారు?",
        hint: {
          en: "Give gentle advice with If I were you, then check that he understands.",
          te: "If I were you తో మెత్తగా సలహా ఇచ్చి, ఆయనకి అర్థమైందో లేదో అడగండి.",
        },
        replies: [
          { say: "If I were you, I'd start with just one friend. Do you see what I mean?", good: true, skill: "advise" },
          {
            say: "Shy at your age? Just get over it.",
            good: false,
            skill: "kind",
            react: { en: "That's easy for you to say. I'm really trying.", te: "మీకు చెప్పడం సులువే. నేను నిజంగా ప్రయత్నిస్తున్నాను." },
          },
          { say: "If I were you, I will start with just one friend. Do you see what I mean?", good: false, skill: "advise" },
        ],
      },
      {
        partner: "Yes, I see. One friend first. I think I can do that!",
        te: "ఆ, అర్థమైంది. ముందు ఒక్క స్నేహితులతో. అది నేను చేయగలననిపిస్తోంది!",
        hint: {
          en: "Encourage him, offer to be his practice partner, and tell him to go at his own pace.",
          te: "ధైర్యం చెప్పి, మీరే ఆయన ప్రాక్టీస్ పార్ట్‌నర్ అవుతానని, ఆయనకి వీలైన వేగంలో వెళ్ళమని చెప్పండి.",
        },
        replies: [
          { say: "Of course you can! I'll be your partner. Just go at your own pace.", good: true, skill: "kind" },
          { say: "That's the spirit! We'll practice together and improve little by little.", good: true, skill: "kind" },
          { say: "Of course you can! I'll be your partner. We will improving little by little.", good: false, skill: "kind" },
        ],
      },
    ],
  },
};
