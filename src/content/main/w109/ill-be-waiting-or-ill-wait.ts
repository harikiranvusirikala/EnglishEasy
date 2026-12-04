import type { Lesson } from "../../types";

/** Week 109, Day 4 (CURRICULUM §6): will + verb (a decision or promise) against will be + -ing; will have + past participle to recognise — Don't worry, I'll wait for you. */
export const day: Lesson = {
  id: "ill-be-waiting-or-ill-wait",
  kind: "lesson",
  title: { en: "I'll Wait or I'll Be Waiting?", te: "ఎదురుచూస్తాను, ఎదురుచూస్తుంటాను" },
  subtitle: "a promise now, or a picture of later",
  summary: {
    en: "Choose between a promise made now and a picture of later: Don't worry, I'll wait for you. I'll be waiting at arrivals.",
    te: "ఇప్పుడే ఇచ్చే మాటకీ, తర్వాత జరుగుతూ ఉండే పనికీ తేడా నేర్చుకుందాం: Don't worry, I'll wait for you. I'll be waiting at arrivals.",
  },
  seo: {
    title: "I'll Wait or I'll Be Waiting? in English for Telugu Speakers",
    description:
      "Learn when to say I'll wait for you and when to say I'll be waiting at arrivals, for a flight pickup. Simple lessons for Telugu speakers.",
  },
  pattern: [
    { text: "I", role: "who" },
    { text: "will wait", role: "action" },
    { text: "for you", role: "what" },
  ],
  core: [
    { en: "Don't worry, I'll wait for you.", te: "కంగారు పడకండి, మీ కోసం ఎదురుచూస్తాను.", extra: ["waiting"] },
    { en: "Your flight is late, so I'll come a little later.", te: "మీ flight ఆలస్యం, అందుకే నేను కొంచెం లేటుగా వస్తాను.", extra: ["coming"] },
    { en: "When you come out, I'll be waiting at arrivals.", te: "మీరు బయటికి వచ్చేటప్పటికి నేను arrivals దగ్గర ఎదురుచూస్తూ ఉంటాను.", extra: ["will"] },
    { en: "I'll check the flight status before I leave home.", te: "ఇంటి నుంచి బయలుదేరే ముందు flight status చూస్తాను.", extra: ["checking"] },
    { en: "I've been waiting here for an hour.", te: "నేను గంట నుంచి ఇక్కడ ఎదురుచూస్తున్నాను.", extra: ["since"] },
    { en: "Call me when you land. I'll be waiting in the car park.", te: "మీరు దిగగానే నాకు ఫోన్ చేయండి. నేను car park లో ఎదురుచూస్తూ ఉంటాను.", extra: ["will"] },
    { en: "The new arrival time is nine, so I'll leave home at eight.", te: "కొత్త arrival time తొమ్మిది, అందుకే ఎనిమిదింటికి ఇంటి నుంచి బయలుదేరుతాను.", extra: ["leaving"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Make one small promise today with will: Don't worry, I'll call you back in ten minutes.",
    te: "ఈ రోజు will తో ఒక చిన్న మాట ఇవ్వండి: Don't worry, I'll call you back in ten minutes.",
  },
  words: [
    { en: "land", te: "విమానం దిగడం, land అవ్వడం" },
    { en: "terminal", te: "airport లో terminal (బిల్డింగ్)" },
    { en: "baggage claim", te: "లగేజ్ తీసుకునే చోటు" },
    { en: "flight status", te: "flight ఎప్పుడు వస్తుందో చెప్పే సమాచారం" },
    { en: "arrivals", te: "airport లో దిగినవాళ్ళు బయటికి వచ్చే చోటు" },
  ],
  grammar: ["future-continuous-perfect", "will", "present-perfect-continuous"],
  topics: ["travel", "transport", "phone"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "A promise now, or a picture of later", te: "ఇప్పుడే ఇచ్చే మాటా, తర్వాత జరుగుతూ ఉండే పనా" },
      body: {
        en: "I'll wait is a decision or a promise you make right now. I'll be waiting shows you in the middle of waiting at a later time.",
        te: "I'll wait అంటే ఇప్పుడే తీసుకున్న నిర్ణయం, లేదా ఇచ్చే మాట. I'll be waiting అంటే తర్వాత ఆ టైమ్‌కి ఎదురుచూస్తూ ఉండటం.",
      },
      bridge: {
        te: ["నేను", "మీ కోసం", "ఎదురుచూస్తాను"],
        en: [
          { text: "I", role: "who" },
          { text: "will wait", role: "action" },
          { text: "for you", role: "what" },
        ],
      },
      examples: [
        { en: "Don't worry, I'll wait for you.", te: "కంగారు పడకండి, మీ కోసం ఎదురుచూస్తాను." },
        { en: "When you come out, I'll be waiting at arrivals.", te: "మీరు బయటికి వచ్చేటప్పటికి నేను arrivals దగ్గర ఎదురుచూస్తూ ఉంటాను." },
        { en: "Call me when you land. I'll be waiting in the car park.", te: "మీరు దిగగానే నాకు ఫోన్ చేయండి. నేను car park లో ఎదురుచూస్తూ ఉంటాను." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Four ways to talk about time", te: "టైమ్ గురించి నాలుగు రకాలు" },
      items: [
        {
          form: "will + verb",
          useFor: { en: "A decision or a promise, made now.", te: "ఇప్పుడే తీసుకున్న నిర్ణయం, లేదా ఇచ్చే మాట." },
          example: { en: "Don't worry, I'll wait for you.", te: "కంగారు పడకండి, మీ కోసం ఎదురుచూస్తాను." },
        },
        {
          form: "will be + -ing",
          useFor: { en: "In the middle of something at a later time.", te: "తర్వాత ఒక టైమ్‌కి ఏదో చేస్తూ ఉండటం." },
          example: { en: "When you come out, I'll be waiting at arrivals.", te: "మీరు బయటికి వచ్చేటప్పటికి నేను arrivals దగ్గర ఎదురుచూస్తూ ఉంటాను." },
        },
        {
          form: "will have + reached (just understand it)",
          useFor: { en: "Finished before a later time. Only recognise this one.", te: "తర్వాతి టైమ్ కంటే ముందే అయిపోయిన పని. ఇది గుర్తుపడితే చాలు." },
          example: { en: "By the time you land, I'll have reached the airport.", te: "మీరు దిగేటప్పటికి నేను airport చేరుకుని ఉంటాను." },
        },
        {
          form: "have been + -ing",
          useFor: { en: "From a past time until now: for an hour, since six.", te: "గతంలో మొదలై ఇప్పటిదాకా: గంట నుంచి, ఆరింటి నుంచి." },
          example: { en: "I've been waiting here for an hour.", te: "నేను గంట నుంచి ఇక్కడ ఎదురుచూస్తున్నాను." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "duration",
      wrong: "I am waiting here since six o'clock.",
      right: "I have been waiting here since six o'clock.",
      why: {
        en: "Waiting from a past time until now needs have been + -ing; Telugu ఎదురుచూస్తున్నాను uses the present.",
        te: "గతంలో మొదలై ఇప్పటికీ జరుగుతుంటే have been + -ing కావాలి; తెలుగులో 'ఎదురుచూస్తున్నాను' అని వర్తమానమే వాడతాం.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "be",
      wrong: "The flight late by two hours.",
      right: "The flight is late by two hours.",
      why: {
        en: "English needs is before late; Telugu ఆలస్యం has no word for is.",
        te: "late ముందు is తప్పకుండా ఉండాలి; తెలుగులో 'ఆలస్యం' అంటే చాలు, is లాంటి పదం ఉండదు.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "Your friend calls: My flight is two hours late! You decide right now to wait. What do you say?",
        te: "మీ స్నేహితులు ఫోన్ చేసి 'నా flight రెండు గంటలు ఆలస్యం!' అన్నారు. మీరు ఇప్పుడే ఎదురుచూడాలని నిర్ణయించుకున్నారు. ఏమంటారు?",
      },
      options: ["Don't worry, I'll wait for you.", "Don't worry, I am waiting for you since morning.", "Don't worry, I'll have waited for you."],
      answer: 0,
      why: {
        en: "A decision made at this moment takes will + verb; the other two mix up the time.",
        te: "ఈ క్షణంలో తీసుకునే నిర్ణయానికి will + verb; మిగతా రెండిట్లో టైమ్ తప్పుగా ఉంది.",
      },
    },
    {
      id: "p2",
      type: "readIt",
      kind: "message",
      heading: "CityCab",
      lines: [
        "Your cab is confirmed.",
        "Your driver Imran will arrive in 5 minutes.",
        "He will be waiting at Pillar 7, Arrivals, Terminal 1.",
        "Please call him if you cannot find the car.",
      ],
      prompt: {
        en: "You booked a cab at the airport. Where should you go to meet the driver?",
        te: "airport లో cab బుక్ చేశారు. డ్రైవర్‌ని కలవడానికి ఎక్కడికి వెళ్ళాలి?",
      },
      options: ["Pillar 7 at Arrivals", "The baggage claim area", "Terminal 1 departures"],
      answer: 0,
      why: {
        en: "The third line says where Imran will be waiting, outside the arrivals area.",
        te: "ఇమ్రాన్ గారు ఎక్కడ ఎదురుచూస్తూ ఉంటారో మూడో లైన్‌లో ఉంది: arrivals దగ్గర.",
      },
      say: "He will be waiting at Pillar 7, Arrivals, Terminal 1.",
    },
    {
      id: "p3",
      type: "fillBlank",
      sentence: "By the time you land, I ___ reached the airport.",
      te: "మీరు దిగేటప్పటికి నేను airport చేరుకుని ఉంటాను.",
      options: ["will have", "will be", "have"],
      answer: 0,
      why: {
        en: "Reached is finished before your landing, so it takes will have; will be needs an -ing verb.",
        te: "మీరు దిగక ముందే చేరడం అయిపోతుంది, అందుకే will have; will be అయితే -ing verb కావాలి.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "state-ing",
      sentence: "I am not remembering his flight number.",
      wrongIndex: 3,
      fix: "I don't remember his flight number.",
      why: {
        en: "Remember is a state of the mind, not an action, so English says don't remember, with no -ing.",
        te: "remember అనేది మనసులోని స్థితి, జరిగే పని కాదు; అందుకే -ing లేకుండా don't remember అనాలి.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "be",
      situation: {
        en: "Your friend's flight is late by an hour. On the phone, promise that you will wait.",
        te: "మీ స్నేహితుల flight గంట ఆలస్యం. ఫోన్‌లో, ఎదురుచూస్తానని మాట ఇవ్వండి.",
      },
      expected: ["Don't worry, I'll wait for you.", "No problem, I'll wait.", "Don't worry, I'll be waiting."],
      options: ["Don't worry, I'll wait for you.", "Don't worry, I waiting for you.", "Don't worry, I'll have waited for you."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "duration",
      situation: {
        en: "Your friend calls: Where are you? You came at six, and now it is seven. Say how long you've been waiting.",
        te: "మీ స్నేహితులు 'ఎక్కడ ఉన్నారు?' అని ఫోన్ చేశారు. మీరు ఆరింటికి వచ్చారు, ఇప్పుడు ఏడు. ఎంతసేపటి నుంచి ఎదురుచూస్తున్నారో చెప్పండి.",
      },
      expected: ["I've been waiting here for an hour.", "I've been waiting for an hour.", "I have been waiting here since six."],
      options: ["I've been waiting here for an hour.", "I am waiting here since one hour.", "I waiting here for an hour."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "The flight is late", te: "flight ఆలస్యం" },
    scene: {
      en: "You are going to pick up your friend Ayesha at Hyderabad airport. She calls you from Delhi.",
      te: "మీ స్నేహితురాలు ఆయేషా గారిని హైదరాబాద్ airport నుంచి తీసుకురావడానికి వెళ్తున్నారు. ఆవిడ ఢిల్లీ నుంచి ఫోన్ చేశారు.",
    },
    partner: { en: "Ayesha (a friend)", te: "ఆయేషా (స్నేహితురాలు)" },
    skills: [
      { id: "future", label: { en: "Promises and plans", te: "మాట ఇవ్వడం, ప్లాన్ చెప్పడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Hello! Bad news. My flight from Delhi is two hours late.",
        te: "హలో! ఒక చెడ్డ వార్త. ఢిల్లీ నుంచి నా flight రెండు గంటలు ఆలస్యం.",
        hint: { en: "Tell her not to worry, and promise to wait.", te: "కంగారు పడొద్దని చెప్పి, ఎదురుచూస్తానని మాట ఇవ్వండి." },
        replies: [
          { say: "Oh no! Don't worry, I'll wait for you.", good: true, skill: "future" },
          {
            say: "Oh no! Why didn't you take an earlier flight?",
            good: false,
            skill: "polite",
            react: { en: "How could I know it would be late?", te: "ఆలస్యమవుతుందని నాకెలా తెలుస్తుందండీ?" },
          },
        ],
      },
      {
        partner: "Thank you. It will land at ten now, not eight.",
        te: "థాంక్స్. ఇప్పుడు ఎనిమిదికి కాదు, పదింటికి దిగుతుంది.",
        hint: { en: "Say you'll check the flight status and leave home later.", te: "flight status చూసి, కొంచెం లేటుగా ఇంటి నుంచి బయలుదేరుతానని చెప్పండి." },
        replies: [
          { say: "Okay. I'll check the flight status and leave home at nine.", good: true, skill: "future" },
          { say: "Okay. I will checking the flight status and leave home at nine.", good: false, skill: "future", fixIt: "be" },
        ],
      },
      {
        partner: "Where will you be when I come out?",
        te: "నేను బయటికి వచ్చేటప్పటికి మీరు ఎక్కడ ఉంటారు?",
        hint: { en: "Tell her where you'll be waiting.", te: "మీరు ఎక్కడ ఎదురుచూస్తూ ఉంటారో చెప్పండి." },
        replies: [
          { say: "I'll be waiting at arrivals, near Pillar 7.", good: true, skill: "future" },
          { say: "I'll be waiting outside the terminal, near Pillar 7.", good: true, skill: "future" },
          { say: "I'll be wait at arrivals, near Pillar 7.", good: false, skill: "future" },
        ],
      },
      {
        partner: "Perfect. See you at ten, then. Bye!",
        te: "బాగుంది. అయితే పదింటికి కలుద్దాం. బై!",
        hint: { en: "Say goodbye, and ask her to call you when she lands.", te: "బై చెప్పి, దిగగానే ఫోన్ చేయమని అడగండి." },
        replies: [
          { say: "Bye! Please call me when you land.", good: true, skill: "polite" },
          { say: "Bye! Please call me when you will land.", good: false, skill: "polite" },
        ],
      },
    ],
  },
};
