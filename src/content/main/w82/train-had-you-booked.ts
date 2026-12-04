import type { Lesson } from "../../types";

/** Week 82, Day 4 (CURRICULUM §6): past perfect questions and negatives — Had you booked a lower berth? We hadn't checked the platform, so we went to the wrong one. */
export const day: Lesson = {
  id: "train-had-you-booked",
  kind: "lesson",
  title: { en: "Had You Booked a Seat?", te: "సీటు ముందే బుక్ చేశారా?" },
  subtitle: "Had you …? We hadn't …",
  summary: {
    en: "Learn to ask and say no with had: Had you booked a lower berth? We hadn't checked the platform, so we went to the wrong one.",
    te: "had తో ప్రశ్న అడగడం, 'లేదు' చెప్పడం నేర్చుకుందాం: Had you booked a lower berth? We hadn't checked the platform, so we went to the wrong one.",
  },
  seo: {
    title: "Had You Booked? Past Perfect Questions in English for Telugu Speakers",
    description:
      "Say Had you booked a lower berth? and We hadn't checked the platform. Simple lessons for Telugu speakers on past perfect questions.",
  },
  pattern: [
    { text: "Had", role: "action" },
    { text: "you", role: "who" },
    { text: "booked", role: "action" },
    { text: "a lower berth?", role: "what" },
  ],
  core: [
    { en: "Had you booked a lower berth?", te: "లోయర్ బెర్త్ ముందే బుక్ చేశారా?", extra: ["Did"] },
    { en: "We hadn't checked the platform, so we went to the wrong one.", te: "మేము ప్లాట్‌ఫాం నంబర్ చూసుకోలేదు, అందుకే తప్పు ప్లాట్‌ఫాం కి వెళ్ళాం.", extra: ["didn't"] },
    { en: "I had booked a room, but the hotel had no record of it.", te: "నేను రూమ్ బుక్ చేశాను, కానీ హోటల్ వాళ్ళ దగ్గర దాని వివరాలే లేవు.", extra: ["have"] },
    { en: "No, I hadn't. The ticket was still waitlisted.", te: "లేదండీ. టికెట్ అప్పటికి ఇంకా waiting list లోనే ఉంది.", extra: ["Yes,"] },
    { en: "The money was deducted, but the booking hadn't gone through.", te: "డబ్బులు కట్ అయ్యాయి, కానీ బుకింగ్ పూర్తవలేదు.", extra: ["haven't"] },
    { en: "Had you received a confirmation message?", te: "మీకు కన్ఫర్మేషన్ మెసేజ్ వచ్చిందా?", extra: ["Did"] },
    { en: "I had paid online before I left Vijayawada.", te: "విజయవాడ నుంచి బయలుదేరకముందే online లో డబ్బు కట్టాను.", extra: ["pay"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Think of a trip you made. Ask yourself aloud: Had I booked my seat before the trip? Then answer: Yes, I had, or No, I hadn't.",
    te: "మీరు చేసిన ఒక ప్రయాణం గుర్తు చేసుకోండి. గట్టిగా అడగండి: Had I booked my seat before the trip? తర్వాత జవాబు చెప్పండి: Yes, I had లేదా No, I hadn't.",
  },
  words: [
    { en: "middle berth", te: "మధ్య బెర్త్" },
    { en: "waitlisted", te: "waiting list లో ఉన్న" },
    { en: "booking ID", te: "బుకింగ్ నంబర్" },
    { en: "gone through", te: "పూర్తయింది (బుకింగ్, పేమెంట్)" },
    { en: "confirmation", te: "కన్ఫర్మ్ అయిందనే సమాచారం" },
  ],
  grammar: ["past-perfect", "yes-no-questions", "past-simple"],
  topics: ["travel", "transport", "money"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Questions and no with had", te: "had తో ప్రశ్న, had తో 'లేదు'" },
      body: {
        en: "For a question, put had first: Had you booked? For no, say hadn't: We hadn't checked. With had, you never need did.",
        te: "ప్రశ్నకి had ముందు పెట్టండి: Had you booked? 'లేదు' కి hadn't: We hadn't checked. had ఉంటే did అక్కర్లేదు.",
      },
      bridge: {
        te: ["మీరు", "లోయర్ బెర్త్", "ముందే బుక్ చేశారా?"],
        en: [
          { text: "Had", role: "action" },
          { text: "you", role: "who" },
          { text: "booked", role: "action" },
          { text: "a lower berth?", role: "what" },
        ],
      },
      examples: [
        { en: "Had you booked a lower berth?", te: "లోయర్ బెర్త్ ముందే బుక్ చేశారా?" },
        { en: "We hadn't checked the platform, so we went to the wrong one.", te: "మేము ప్లాట్‌ఫాం నంబర్ చూసుకోలేదు, అందుకే తప్పు ప్లాట్‌ఫాం కి వెళ్ళాం." },
        { en: "Had you received a confirmation message?", te: "మీకు కన్ఫర్మేషన్ మెసేజ్ వచ్చిందా?" },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Did you or had you?", te: "Did you ఆ, Had you ఆ?" },
      items: [
        {
          form: "Did you book …?",
          useFor: { en: "A simple question about one past event.", te: "గతంలో ఒక్క పని గురించి మామూలు ప్రశ్న." },
          example: { en: "Did you book the tickets online?", te: "టికెట్లు online లో బుక్ చేశారా?" },
        },
        {
          form: "Had you booked … before …?",
          useFor: { en: "Ask if it happened before another past event.", te: "గతంలో ఇంకో పని కంటే ముందే జరిగిందా అని అడగడానికి." },
          example: { en: "Had you booked a room before you reached Tirupati?", te: "తిరుపతి చేరకముందే రూమ్ బుక్ చేశారా?" },
        },
        {
          form: "We hadn't …",
          useFor: { en: "Something was not done before a later past moment.", te: "తర్వాతి ఒక సమయానికి ముందు ఒక పని చేయలేదని చెప్పడానికి." },
          example: { en: "We hadn't checked the platform, so we went to the wrong one.", te: "మేము ప్లాట్‌ఫాం నంబర్ చూసుకోలేదు, అందుకే తప్పు ప్లాట్‌ఫాం కి వెళ్ళాం." },
        },
        {
          form: "Yes, I had. / No, I hadn't.",
          useFor: { en: "Short answers to a had question.", te: "had ప్రశ్నకి చిన్న జవాబులు." },
          example: { en: "No, I hadn't. The ticket was still waitlisted.", te: "లేదండీ. టికెట్ అప్పటికి ఇంకా waiting list లోనే ఉంది." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "question",
      wrong: "We didn't had checked the platform.",
      right: "We hadn't checked the platform.",
      why: {
        en: "Had takes not by itself, as hadn't; never put did or didn't before had.",
        te: "had కే not చేరుతుంది: hadn't; had ముందు did గానీ didn't గానీ రావు.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "plural",
      wrong: "I had booked two berth for us.",
      right: "I had booked two berths for us.",
      why: {
        en: "After two, the word needs s; Telugu రెండు బెర్త్‌లు is plural too.",
        te: "two తర్వాత పదానికి s కావాలి; తెలుగులో కూడా 'రెండు బెర్త్‌లు' అంటాం.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "Your friend says the hotel had no room for her. Ask if she booked it before she went.",
        te: "హోటల్‌లో తనకి రూమ్ దొరకలేదని మీ స్నేహితురాలు చెప్పారు. వెళ్ళకముందే బుక్ చేశారా అని అడగండి.",
      },
      options: [
        "Had you booked the room before you went?",
        "Had you book the room before you went?",
        "Have you booked the room before you went?",
      ],
      answer: 0,
      why: {
        en: "The booking was before a past trip, so use had with booked; have is only for now.",
        te: "బుకింగ్ గతంలోని ప్రయాణం కంటే ముందు జరిగింది, అందుకే had + booked; have ఇప్పటి విషయాలకి.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      fixIt: "negative-answer",
      sentence: "Hadn't you received a confirmation? ___, I hadn't.",
      te: "మీకు కన్ఫర్మేషన్ రాలేదా? లేదండీ, రాలేదు.",
      options: ["No", "Yes", "Not"],
      answer: 0,
      why: {
        en: "It did not come, so English says No; Telugu అవును, రాలేదు makes us say Yes.",
        te: "మెసేజ్ రాలేదు, అందుకే ఇంగ్లీష్‌లో No; తెలుగులో 'అవును, రాలేదు' అంటాం కాబట్టి Yes అనేస్తాం.",
      },
    },
    {
      id: "p3",
      type: "readIt",
      kind: "message",
      heading: "PNR Status",
      lines: ["PNR 4728156390", "Vijayawada to Tirupati, 18 December", "Booked: WL 9", "Now: CNF, Coach S6, Berth 42, Middle", "Have a happy journey."],
      prompt: {
        en: "You booked a ticket last week, and this message came today. What is your ticket now?",
        te: "పోయిన వారం టికెట్ బుక్ చేశారు, ఈ రోజు ఈ మెసేజ్ వచ్చింది. ఇప్పుడు మీ టికెట్ ఎలా ఉంది?",
      },
      options: ["Confirmed, a middle berth in S6", "Still on the waiting list", "Confirmed, a lower berth in S6"],
      answer: 0,
      why: {
        en: "Booked shows the old status, WL, and Now shows CNF with a coach and a middle berth.",
        te: "Booked పక్కన పాత స్థితి WL ఉంది; Now పక్కన CNF, కోచ్, మధ్య బెర్త్ ఉన్నాయి.",
      },
      say: "Your ticket was waitlisted, but now it is confirmed.",
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "article",
      sentence: "Sorry, we had gone to wrong platform.",
      wrongIndex: 5,
      fix: "Sorry, we had gone to the wrong platform.",
      why: {
        en: "Wrong platform needs the before it, as it is one known place; Telugu has no word for the.",
        te: "wrong platform ముందు the కావాలి; తెలుగులో the లాంటి పదం లేదు, అందుకే వదిలేస్తాం.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      situation: {
        en: "At the hotel, the clerk says your booking is not there. Tell her you booked it online last week, before the trip.",
        te: "హోటల్‌లో మీ బుకింగ్ లేదని క్లర్క్ గారు చెప్పారు. ప్రయాణానికి ముందే, పోయిన వారం online లో బుక్ చేశారని చెప్పండి.",
      },
      expected: ["I had booked it online last week.", "But I booked it online last week.", "I had booked this room online last week."],
      options: ["I had booked it online last week.", "I have booked it online last week.", "I had book it online last week."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "he-she-s",
      situation: {
        en: "The clerk asks if your friend Mohan will stay too. Say yes, and that he comes tomorrow by train.",
        te: "మీ స్నేహితుడు మోహన్ గారు కూడా ఉంటారా అని క్లర్క్ అడిగారు. ఉంటారని, ఆయన రేపు రైలులో వస్తారని చెప్పండి.",
      },
      expected: ["Yes, he comes tomorrow by train.", "Yes, he's coming tomorrow by train.", "Yes, he arrives tomorrow."],
      options: ["Yes, he comes tomorrow by train.", "Yes, he come tomorrow by train.", "Yes, he coming tomorrow by train."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "A booking that didn't go through", te: "పూర్తవని బుకింగ్" },
    scene: {
      en: "You have reached a hotel in Tirupati in the evening. You had booked a room online. The clerk at the desk greets you.",
      te: "సాయంత్రం తిరుపతిలో ఒక హోటల్‌కి చేరారు. online లో రూమ్ బుక్ చేశారు. డెస్క్ దగ్గర క్లర్క్ గారు పలకరించారు.",
    },
    partner: { en: "Ramesh (the hotel clerk)", te: "రమేష్ (హోటల్ క్లర్క్)" },
    voice: "b",
    skills: [
      { id: "had", label: { en: "Questions and answers with had", te: "had తో ప్రశ్నలు, జవాబులు" } },
      { id: "polite", label: { en: "Staying calm and polite", te: "ప్రశాంతంగా, మర్యాదగా ఉండటం" } },
    ],
    turns: [
      {
        partner: "Good evening. Welcome to Hotel Padmavathi. How can I help you?",
        te: "గుడ్ ఈవెనింగ్. హోటల్ పద్మావతికి స్వాగతం. చెప్పండి, ఏం సహాయం కావాలి?",
        hint: { en: "Greet him, and say you booked a double room online for two nights.", te: "ఆయనకి నమస్కారం చెప్పి, రెండు రాత్రులకి online లో double room బుక్ చేశారని చెప్పండి." },
        replies: [
          { say: "Good evening. I had booked a double room online for two nights.", good: true, skill: "had" },
          { say: "Good evening. I had booked a double room online for two night.", good: false, skill: "had", fixIt: "plural" },
        ],
      },
      {
        partner: "I'm sorry, I can't find your name. Had you received a confirmation message?",
        te: "సారీ అండీ, మీ పేరు కనిపించట్లేదు. మీకు కన్ఫర్మేషన్ మెసేజ్ వచ్చిందా?",
        hint: { en: "Say you hadn't, but the money went from your account.", te: "రాలేదని చెప్పి, కానీ మీ ఖాతా నుంచి డబ్బులు కట్ అయ్యాయని చెప్పండి." },
        replies: [
          { say: "No, I hadn't. But the money was deducted from my account.", good: true, skill: "had" },
          { say: "Yes, I hadn't. But the money was deducted from my account.", good: false, skill: "had", fixIt: "negative-answer" },
        ],
      },
      {
        partner: "I see. The booking hadn't gone through. That happens sometimes with online payments.",
        te: "అలాగా. బుకింగ్ పూర్తవలేదు. online పేమెంట్లలో అప్పుడప్పుడు ఇలా జరుగుతుంది.",
        hint: { en: "Ask politely if a room is free for tonight.", te: "ఈ రాత్రికి ఏదైనా రూమ్ ఖాళీగా ఉందా అని మర్యాదగా అడగండి." },
        replies: [
          { say: "I understand. Do you have a room free for tonight?", good: true, skill: "polite" },
          { say: "Is there any room available for tonight, please?", good: true, skill: "polite" },
          {
            say: "Your hotel cheated me! Give me a room now.",
            good: false,
            skill: "polite",
            react: { en: "Please don't say that. The money will come back. Let me check the rooms.", te: "అలా అనకండి. డబ్బులు తిరిగి వస్తాయి. రూమ్‌లు ఉన్నాయేమో చూస్తాను." },
          },
        ],
      },
      {
        partner: "Yes, we have one double room. The money will come back to your account in a few days.",
        te: "ఉందండీ, ఒక double room ఉంది. మీ డబ్బులు కొన్ని రోజుల్లో మీ ఖాతాలోకి తిరిగి వస్తాయి.",
        hint: { en: "Thank him, and say you will take the room.", te: "ఆయనకి థ్యాంక్స్ చెప్పి, ఆ రూమ్ తీసుకుంటానని చెప్పండి." },
        replies: [
          { say: "Thank you so much. I'll take it.", good: true, skill: "polite" },
          { say: "Thank you so much. I'll taking it.", good: false, skill: "polite" },
        ],
      },
    ],
  },
};
