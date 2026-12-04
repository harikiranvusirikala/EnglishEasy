import type { Lesson } from "../../types";

/** Week 114, Day 1 (CURRICULUM §6): yes or no questions go up at the end, where, when and which questions go down — Is this the bus to Guntur? Where does it stop in Tenali? */
export const day: Lesson = {
  id: "tone-of-voice-up-or-down",
  kind: "lesson",
  title: { en: "Up or Down?", te: "గొంతు పైకా, కిందికా?" },
  subtitle: "Is this the bus to Guntur? Where does it stop?",
  summary: {
    en: "Learn where your voice goes at the end of a question: up for yes or no, down for where, when and which. Is this the bus to Guntur? Where does it stop in Tenali?",
    te: "ప్రశ్న చివర గొంతు ఎటు వెళ్ళాలో నేర్చుకుందాం: అవునా కాదా అయితే పైకి, ఎక్కడ, ఎప్పుడు, ఏ అయితే కిందికి. Is this the bus to Guntur? Where does it stop in Tenali?",
  },
  seo: {
    title: "Question Intonation in English for Telugu Speakers",
    description:
      "Let your voice go up for yes or no questions and down for where, when and which questions. Simple lessons for Telugu speakers at the bus stand.",
  },
  pattern: [
    { text: "Is", role: "action" },
    { text: "this", role: "who" },
    { text: "the bus to Guntur?", role: "what" },
  ],
  core: [
    { en: "Is this the bus to Guntur?", te: "ఇది గుంటూరు వెళ్ళే బస్సేనా?", extra: ["Does"] },
    { en: "Where does it stop in Tenali?", te: "ఇది తెనాలిలో ఎక్కడ ఆగుతుంది?", extra: ["stops"] },
    { en: "Does it go via Tenali?", te: "ఇది తెనాలి మీదుగా వెళ్తుందా?", extra: ["Is"] },
    { en: "Which platform does it leave from?", te: "ఇది ఏ platform నుంచి బయలుదేరుతుంది?", extra: ["leaves"] },
    { en: "How long does it take to reach Guntur?", te: "గుంటూరు చేరడానికి ఎంత సేపు పడుతుంది?", extra: ["takes"] },
    { en: "Excuse me, is this seat free?", te: "ఎక్స్‌క్యూజ్ మీ, ఈ సీటు ఖాళీగా ఉందా?", extra: ["are"] },
    { en: "What time does the last bus leave?", te: "చివరి బస్సు ఎన్నింటికి బయలుదేరుతుంది?", extra: ["is"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Ask one yes or no question today at a shop or a bus stop, and let your voice go up at the end: Is this the bus to the market?",
    te: "ఈ రోజు షాప్‌లో గానీ బస్ స్టాప్‌లో గానీ ఒక అవునా కాదా ప్రశ్న అడగండి, చివర గొంతు పైకి లేపండి: Is this the bus to the market?",
  },
  words: [
    { en: "intonation", te: "గొంతు ఎక్కి దిగడం, intonation" },
    { en: "rise", te: "(గొంతు) పైకి లేవడం" },
    { en: "fall", te: "(గొంతు) కిందికి దిగడం" },
    { en: "enquiry counter", te: "విచారణ కౌంటర్, enquiry" },
    { en: "platform number", te: "platform నంబర్" },
  ],
  grammar: ["yes-no-questions", "question-words", "pronunciation"],
  topics: ["transport", "travel", "directions"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Yes or no: up. Where or which: down", te: "అవునా కాదా: పైకి. ఎక్కడ, ఏ: కిందికి" },
      body: {
        en: "A yes or no question goes up at the end. A question with where, when, which or how goes down at the end. Telugu questions end the same way, so English can come out flat.",
        te: "అవునా కాదా అని అడిగితే చివర గొంతు పైకి లేస్తుంది. ఎక్కడ, ఎప్పుడు, ఏ, ఎలా అని అడిగితే చివర కిందికి దిగుతుంది.",
      },
      bridge: {
        te: ["ఇది", "గుంటూరు బస్సేనా?"],
        en: [
          { text: "Is", role: "action" },
          { text: "this", role: "who" },
          { text: "the bus to Guntur?", role: "what" },
        ],
      },
      examples: [
        { en: "Is this the bus to Guntur?", te: "ఇది గుంటూరు వెళ్ళే బస్సేనా?" },
        { en: "Where does it stop in Tenali?", te: "ఇది తెనాలిలో ఎక్కడ ఆగుతుంది?" },
        { en: "Does it go via Tenali?", te: "ఇది తెనాలి మీదుగా వెళ్తుందా?" },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Which way does your voice go?", te: "గొంతు ఎటు వెళ్ళాలి?" },
      items: [
        {
          form: "Is …? Does …? Can …? up",
          useFor: { en: "You want a yes or a no.", te: "మీకు అవునా కాదా జవాబు కావాలి." },
          example: { en: "Is this the bus to Guntur?", te: "ఇది గుంటూరు వెళ్ళే బస్సేనా?" },
        },
        {
          form: "Where …? When …? Which …? down",
          useFor: { en: "You want a place, a time or a thing.", te: "మీకు ఒక చోటు, టైమ్, లేదా వస్తువు కావాలి." },
          example: { en: "Which platform does it leave from?", te: "ఇది ఏ platform నుంచి బయలుదేరుతుంది?" },
        },
        {
          form: "How long …? What time …? down",
          useFor: { en: "You want a time or an amount.", te: "మీకు టైమ్ గానీ, ఎంత అనేది గానీ కావాలి." },
          example: { en: "How long does it take to reach Guntur?", te: "గుంటూరు చేరడానికి ఎంత సేపు పడుతుంది?" },
        },
        {
          form: "Excuse me first",
          useFor: { en: "A stranger hears a kind start before the question.", te: "ప్రశ్నకి ముందు ఎక్స్‌క్యూజ్ మీ అంటే తెలియనివాళ్ళకి మర్యాదగా వినిపిస్తుంది." },
          example: { en: "Excuse me, is this seat free?", te: "ఎక్స్‌క్యూజ్ మీ, ఈ సీటు ఖాళీగా ఉందా?" },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "question",
      wrong: "Where it stops in Tenali?",
      right: "Where does it stop in Tenali?",
      why: {
        en: "After where, English puts does before it, and stop loses its s; Telugu ఎక్కడ ఆగుతుంది? needs no extra word.",
        te: "where తర్వాత it కంటే ముందు does వస్తుంది, stop కి s ఉండదు; తెలుగు 'ఎక్కడ ఆగుతుంది?' లో అలాంటి అదనపు పదం లేదు.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "preposition",
      wrong: "How long does it take to reach to Guntur?",
      right: "How long does it take to reach Guntur?",
      why: {
        en: "Reach takes no to after it; Telugu గుంటూరుకి makes people add one.",
        te: "reach తర్వాత to రాదు; తెలుగులో 'గుంటూరుకి' అనడం వల్ల to చేర్చేస్తాం.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "You ask a stranger: Is this the bus to Guntur? Where does your voice go at the end?",
        te: "మీరు ఒకరిని Is this the bus to Guntur? అని అడుగుతున్నారు. చివర మీ గొంతు ఎటు వెళ్ళాలి?",
      },
      options: ["Up, because the answer is yes or no.", "Down, because every question goes down.", "Nowhere: it stays flat, as in Telugu."],
      answer: 0,
      why: {
        en: "A question that waits for yes or no rises at the end; a flat voice can sound bored or cold.",
        te: "అవునా కాదా జవాబు కోసం అడిగే ప్రశ్న చివర గొంతు పైకి లేస్తుంది; ఒకే స్వరంలో అంటే విసుగ్గా, చల్లగా వినిపిస్తుంది.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "___ does the bus to Ongole leave?",
      te: "ఒంగోలు బస్సు ఎన్నింటికి బయలుదేరుతుంది?",
      options: ["What time", "Is", "What"],
      answer: 0,
      why: {
        en: "To ask for a time, start with what time or when, and let the voice go down at the end.",
        te: "టైమ్ అడగాలంటే what time లేదా when తో మొదలుపెట్టి, చివర గొంతు కిందికి దించండి.",
      },
    },
    {
      id: "p3",
      type: "choose",
      prompt: { en: "Which question goes down at the end?", te: "ఏ ప్రశ్న చివర గొంతు కిందికి దిగుతుంది?" },
      options: ["Which platform does it leave from?", "Does it go via Tenali?", "Is this seat free?"],
      answer: 0,
      why: {
        en: "Questions with which, where or when fall at the end; the other two wait for a yes or a no.",
        te: "which, where, when ప్రశ్నలు చివర కిందికి దిగుతాయి; మిగతా రెండూ అవునా కాదా జవాబు కోసం అడుగుతాయి.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "question",
      sentence: "Does it stops near the market?",
      wrongIndex: 2,
      fix: "Does it stop near the market?",
      why: {
        en: "Does already shows one thing, so the verb after it stays plain, with no s.",
        te: "does ఇప్పటికే ఒక్కదాన్ని చూపిస్తుంది, అందుకే దాని తర్వాత verb కి s రాదు.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "preposition",
      situation: {
        en: "At the bus stand, you want to know if this bus goes to Vijayawada. Ask the conductor.",
        te: "బస్ స్టాండ్‌లో ఈ బస్సు విజయవాడ వెళ్తుందో లేదో తెలుసుకోవాలి. కండక్టర్ గారిని అడగండి.",
      },
      expected: ["Is this the bus to Vijayawada?", "Does this bus go to Vijayawada?", "Excuse me, is this the bus to Vijayawada?"],
      options: ["Is this the bus to Vijayawada?", "Is this the bus at Vijayawada?", "This bus Vijayawada?"],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "question",
      situation: {
        en: "You want to know where the bus stops in Guntur. Ask the passenger next to you.",
        te: "బస్సు గుంటూరులో ఎక్కడ ఆగుతుందో తెలుసుకోవాలి. పక్కన కూర్చున్న ప్రయాణికులని అడగండి.",
      },
      expected: ["Where does it stop in Guntur?", "Excuse me, where does it stop in Guntur?", "Where does this bus stop in Guntur?"],
      options: ["Excuse me, where does it stop in Guntur?", "Excuse me, where it stops in Guntur?", "Excuse me, it stops in Guntur where?"],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "At a bus stand in a new town", te: "కొత్త ఊరి బస్ స్టాండ్‌లో" },
    scene: {
      en: "You came to Repalle for a friend's function. Now you want to go to Guntur. Prasad is at the enquiry counter.",
      te: "స్నేహితుల ఫంక్షన్ కోసం మీరు రేపల్లె వచ్చారు. ఇప్పుడు గుంటూరు వెళ్ళాలి. ఎంక్వైరీ కౌంటర్‌లో ప్రసాద్ గారు ఉన్నారు.",
    },
    partner: { en: "Prasad (at the enquiry counter)", te: "ప్రసాద్ (ఎంక్వైరీ కౌంటర్‌లో)" },
    voice: "b",
    skills: [
      { id: "ask", label: { en: "Asking questions clearly", te: "స్పష్టంగా ప్రశ్నలు అడగడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Good morning. How can I help you?",
        te: "గుడ్ మార్నింగ్. చెప్పండి, ఏం కావాలి?",
        hint: { en: "Greet him, and ask if this is the platform for the Guntur bus.", te: "నమస్కారం చెప్పి, గుంటూరు బస్సు platform ఇదేనా అని అడగండి." },
        replies: [
          { say: "Good morning. Is this the platform for the Guntur bus?", good: true, skill: "ask" },
          { say: "Good morning. Is this platform for Guntur bus?", good: false, skill: "ask", fixIt: "article" },
        ],
      },
      {
        partner: "Yes, platform three. The next bus leaves at 10:30.",
        te: "అవునండీ, మూడో platform. తర్వాతి బస్సు 10:30 కి బయలుదేరుతుంది.",
        hint: { en: "Thank him, and ask if it goes via Tenali.", te: "థాంక్స్ చెప్పి, అది తెనాలి మీదుగా వెళ్తుందా అని అడగండి." },
        replies: [
          { say: "Thank you. Does it go via Tenali?", good: true, skill: "ask" },
          { say: "Thank you. Is it go via Tenali?", good: false, skill: "ask", fixIt: "question" },
        ],
      },
      {
        partner: "Yes, it does. It stops at the Tenali bus stand for five minutes.",
        te: "అవును. తెనాలి బస్ స్టాండ్‌లో ఐదు నిమిషాలు ఆగుతుంది.",
        hint: { en: "Ask how long it takes to reach Guntur.", te: "గుంటూరు చేరడానికి ఎంత సేపు పడుతుందో అడగండి." },
        replies: [
          { say: "How long does it take to reach Guntur?", good: true, skill: "ask" },
          {
            say: "Why so late? Ten-thirty is too late for me!",
            good: false,
            skill: "polite",
            react: { en: "Sorry, that's the timetable. I can't change it.", te: "sorry అండీ, టైమ్‌టేబుల్ అలాగే ఉంది. నేను మార్చలేను." },
          },
        ],
      },
      {
        partner: "About one and a half hours.",
        te: "సుమారు గంటన్నర పడుతుంది.",
        hint: { en: "Thank him for his help, and say goodbye.", te: "సాయం చేసినందుకు థాంక్స్ చెప్పి, వెళ్ళొస్తానని చెప్పండి." },
        replies: [
          { say: "Thanks for your help. Have a nice day.", good: true, skill: "polite" },
          { say: "Thanks for your helps. Have a nice day.", good: false, skill: "polite", fixIt: "plural" },
        ],
      },
    ],
  },
};
