import type { Lesson } from "../../types";

/** Week 113, Day 5 (CURRICULUM §6): clear phone speech — slower pace, pauses, the key word, spelling with words. My name is Sai, S for sugar, A for apple, I for India. */
export const day: Lesson = {
  id: "clear-speech-slow-and-clear",
  kind: "lesson",
  title: { en: "Slow and Clear", te: "మెల్లగా, స్పష్టంగా" },
  subtitle: "pace, pauses, the key word, spelling with words",
  summary: {
    en: "Speak clearly on the phone: slow down, pause, stress the key word and spell with words. My name is Sai, S for sugar, A for apple, I for India.",
    te: "ఫోన్‌లో స్పష్టంగా మాట్లాడటం నేర్చుకుందాం: మెల్లగా, మధ్యలో ఆగుతూ, ముఖ్యమైన పదాన్ని ఒత్తి, పదాలతో spell చేస్తూ. My name is Sai, S for sugar, A for apple, I for India.",
  },
  seo: {
    title: "Speaking Clearly on the Phone in English for Telugu Speakers",
    description: "Slow down, pause, stress the key word and spell with words: S for sugar, A for apple. Simple phone lessons for Telugu speakers.",
  },
  pattern: [
    { text: "The appointment", role: "who" },
    { text: "is", role: "action" },
    { text: "on the thirteenth,", role: "when" },
    { text: "not the thirtieth", role: "when" },
  ],
  core: [
    { en: "My name is Sai, S for sugar, A for apple, I for India.", te: "నా పేరు సాయి: sugar లో S, apple లో A, India లో I.", extra: ["of"] },
    { en: "The appointment is on the thirteenth, not the thirtieth.", te: "appointment పదమూడో తేదీన, ముప్పయ్యో తేదీన కాదు.", extra: ["at"] },
    { en: "Sorry, could you say the last part again?", te: "సారీ, చివరి భాగం మళ్ళీ చెప్తారా?", extra: ["tell"] },
    { en: "Let me read it back to you.", te: "మీకు మళ్ళీ చదివి వినిపిస్తాను.", extra: ["for"] },
    { en: "I'll say it again, one letter at a time.", te: "ఒక్కో అక్షరం విడిగా మళ్ళీ చెప్తాను.", extra: ["by"] },
    { en: "The line is bad, so I'll speak slowly.", te: "లైన్ సరిగ్గా లేదు, అందుకే మెల్లగా మాట్లాడతాను.", extra: ["because"] },
    { en: "Was that fourteen or forty?", te: "అది పద్నాలుగా, నలభయ్యా?", extra: ["Is"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Spell your own name out loud with a word for each letter, like S for sugar, A for apple.",
    te: "మీ పేరుని ప్రతి అక్షరానికి ఒక పదంతో పైకి spell చేయండి: S for sugar, A for apple లాగా.",
  },
  words: [
    { en: "pace", te: "మాట్లాడే వేగం" },
    { en: "bad line", te: "సరిగ్గా వినిపించని ఫోన్ లైన్" },
    { en: "spell out", te: "అక్షరం అక్షరం విడిగా చెప్పడం" },
    { en: "booking reference", te: "బుకింగ్ నంబర్, రిఫరెన్స్" },
    { en: "read back", te: "విన్నది మళ్ళీ చదివి వినిపించడం" },
  ],
  grammar: ["pronunciation", "can-could", "will"],
  topics: ["phone", "travel", "doctor"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Slow down, pause, stress the key word", te: "మెల్లగా, ఆగుతూ, ముఖ్యమైన పదం ఒత్తి" },
      body: {
        en: "On a bad line, people catch less. Slow your pace, pause between groups of words, and make the key word strong: thirteenth, not thirtieth.",
        te: "లైన్ సరిగ్గా లేనప్పుడు అవతలివాళ్ళకి తక్కువ వినిపిస్తుంది. మెల్లగా, మాటల గుంపుల మధ్య ఆగుతూ, ముఖ్యమైన పదాన్ని గట్టిగా అనండి: thirteenth, thirtieth కాదు.",
      },
      bridge: {
        te: ["appointment", "పదమూడో తేదీన,", "ముప్పయ్యో తేదీన కాదు"],
        en: [
          { text: "The appointment", role: "who" },
          { text: "is", role: "action" },
          { text: "on the thirteenth,", role: "when" },
          { text: "not the thirtieth", role: "when" },
        ],
      },
      examples: [
        { en: "The appointment is on the thirteenth, not the thirtieth.", te: "appointment పదమూడో తేదీన, ముప్పయ్యో తేదీన కాదు." },
        { en: "Sorry, could you say the last part again?", te: "సారీ, చివరి భాగం మళ్ళీ చెప్తారా?" },
        { en: "My name is Sai, S for sugar, A for apple, I for India.", te: "నా పేరు సాయి: sugar లో S, apple లో A, India లో I." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Spell it out, check it back", te: "spell చేయడం, మళ్ళీ చదివి చూసుకోవడం" },
      items: [
        {
          form: "S for sugar",
          useFor: { en: "For letters that sound alike: S and F, M and N, B and V.", te: "ఒకేలా వినిపించే అక్షరాలకి: S, F; M, N; B, V." },
          example: { en: "My name is Sai, S for sugar, A for apple, I for India.", te: "నా పేరు సాయి: sugar లో S, apple లో A, India లో I." },
        },
        {
          form: "one, three",
          useFor: { en: "Say a number again, one digit at a time.", te: "నంబర్‌ని ఒక్కో అంకె విడిగా మళ్ళీ చెప్పండి." },
          example: { en: "Thirteen. One, three.", te: "పదమూడు. ఒకటి, మూడు." },
        },
        {
          form: "read it back",
          useFor: { en: "Repeat what you heard, so both of you are sure.", te: "విన్నది మళ్ళీ చెప్పండి, ఇద్దరికీ నమ్మకంగా ఉంటుంది." },
          example: { en: "Let me read it back to you.", te: "మీకు మళ్ళీ చదివి వినిపిస్తాను." },
        },
        {
          form: "say the last part again",
          useFor: { en: "When you missed only a piece of it.", te: "కొంచెం భాగమే వినిపించనప్పుడు." },
          example: { en: "Sorry, could you say the last part again?", te: "సారీ, చివరి భాగం మళ్ళీ చెప్తారా?" },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "indian-english",
      wrong: "I booked the ticket today morning.",
      right: "I booked the ticket this morning.",
      why: {
        en: "English says this morning for today. Today morning copies Telugu ఈరోజు పొద్దున word for word.",
        te: "ఇంగ్లీష్‌లో this morning అంటారు. today morning అంటే తెలుగు 'ఈరోజు పొద్దున' ని పదానికి పదం మార్చినట్టు.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "he-she-s",
      wrong: "The agent speak too fast for me.",
      right: "The agent speaks too fast for me.",
      why: {
        en: "One agent is like he or she, so the verb takes s, even on a quick phone call.",
        te: "ఒక్క ఏజెంట్ (he లేదా she లాగా), అందుకే verb కి s; ఫోన్‌లో త్వరగా మాట్లాడినా అది మారదు.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "On a bad line, the agent keeps asking you to repeat. What helps most?",
        te: "లైన్ సరిగ్గా లేదు, ఏజెంట్ మళ్ళీ మళ్ళీ అడుగుతున్నారు. ఏది ఎక్కువ సహాయపడుతుంది?",
      },
      options: ["Speak slowly, with short pauses.", "Speak louder and faster.", "Say the same thing quickly again."],
      answer: 0,
      why: {
        en: "A slower pace with pauses gives the listener time to catch each word. Shouting does not fix a bad line.",
        te: "మెల్లగా, మధ్యలో ఆగుతూ మాట్లాడితే వినేవాళ్ళకి ప్రతి పదం అందుతుంది. గట్టిగా అరిస్తే లైన్ బాగుపడదు.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      fixIt: "preposition",
      sentence: "The appointment is ___ the thirteenth, at ten thirty.",
      te: "appointment పదమూడో తేదీన, పదిన్నరకి.",
      options: ["on", "at", "in"],
      answer: 0,
      why: {
        en: "Dates take on, and clock times take at. In is for months and years, like in March.",
        te: "తేదీలకి on, గడియారం టైమ్‌కి at. నెలలకి, సంవత్సరాలకి in: in March లాగా.",
      },
    },
    {
      id: "p3",
      type: "readIt",
      kind: "message",
      heading: "Sri Sai Travels",
      lines: ["Your bus ticket is booked.", "Booking ID: VW2051", "Hyderabad to Tirupati, 12 Dec, 9:30 pm, Seat 14.", "Show this SMS while boarding."],
      prompt: {
        en: "You call to change the date. How do you read the booking ID clearly?",
        te: "తేదీ మార్చడానికి ఫోన్ చేశారు. Booking ID ని స్పష్టంగా ఎలా చదువుతారు?",
      },
      options: ["V for village, W for water, two zero five one", "W for water, V for village, two zero five one", "V for village, W for water, two five zero one"],
      answer: 0,
      why: {
        en: "The ID starts with V, then W. A word for each letter stops the two from mixing up.",
        te: "ID లో ముందు V, తర్వాత W. ఒక్కో అక్షరానికి ఒక పదం చెప్తే రెండూ కలిసిపోవు.",
      },
      say: "V for village, W for water, two zero five one.",
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "question",
      sentence: "Sorry, did you said fifteen or fifty?",
      wrongIndex: 3,
      fix: "Sorry, did you say fifteen or fifty?",
      why: {
        en: "After did, the verb stays plain. Did already shows the past, so say does not change.",
        te: "did తర్వాత verb మామూలుగానే ఉంటుంది. గతం అని did ఇప్పటికే చూపిస్తుంది, అందుకే say మారదు.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "duration",
      situation: {
        en: "The agent asks how long you have had this phone number. Say since two thousand ten.",
        te: "ఈ ఫోన్ నంబర్ ఎప్పటి నుంచి ఉందని ఏజెంట్ అడిగారు. 2010 నుంచి అని చెప్పండి.",
      },
      expected: ["I've had it since two thousand ten.", "I have had this number since two thousand ten.", "Since two thousand ten."],
      options: ["I've had it since two thousand ten.", "I'm having it since two thousand ten.", "I have it from two thousand ten."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "be",
      situation: {
        en: "The agent did not catch the date. Say again that the appointment is on the thirteenth, digit by digit.",
        te: "ఏజెంట్‌కి తేదీ సరిగ్గా వినిపించలేదు. appointment పదమూడున అని, ఒక్కో అంకె విడిగా మళ్ళీ చెప్పండి.",
      },
      expected: ["It's on the thirteenth. One, three.", "The appointment is on the thirteenth. One, three.", "The thirteenth. One, three."],
      options: ["It's on the thirteenth. One, three.", "It on the thirteenth. One, three.", "It's on the thirtieth. Three, zero."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "A bad line", te: "సరిగ్గా వినిపించని లైన్" },
    scene: {
      en: "You call the bus company to change your trip date. Your booking reference is V W two zero five one. The line keeps breaking. Venkat answers.",
      te: "ప్రయాణం తేదీ మార్చడానికి బస్ కంపెనీకి ఫోన్ చేశారు. మీ booking reference V W రెండు సున్నా ఐదు ఒకటి. లైన్ మధ్యమధ్యలో కట్ అవుతోంది. వెంకట్ గారు మాట్లాడుతున్నారు.",
    },
    partner: { en: "Venkat (bus company staff)", te: "వెంకట్ (బస్ కంపెనీ సిబ్బంది)" },
    voice: "b",
    skills: [
      { id: "clear", label: { en: "Slow and clear", te: "మెల్లగా, స్పష్టంగా" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Hello, Sri Sai Travels. Sorry, the line is not clear. Who is this?",
        te: "హలో, శ్రీ సాయి ట్రావెల్స్. సారీ, లైన్ సరిగ్గా లేదు. ఎవరు మాట్లాడుతున్నారు?",
        hint: { en: "Give your name, and spell it with a word for each letter.", te: "మీ పేరు చెప్పి, ప్రతి అక్షరానికి ఒక పదంతో spell చేయండి." },
        replies: [
          { say: "This is Sai. S for sugar, A for apple, I for India.", good: true, skill: "clear" },
          { say: "Myself Sai. S for sugar, A for apple, I for India.", good: false, skill: "clear", fixIt: "indian-english" },
        ],
      },
      {
        partner: "Thank you. What's your booking reference?",
        te: "థాంక్స్ అండీ. మీ booking reference ఏంటి?",
        hint: { en: "Read your booking reference slowly, with a word for each letter.", te: "మీ booking reference ని మెల్లగా, ఒక్కో అక్షరానికి ఒక పదంతో చదవండి." },
        replies: [
          { say: "It's V for village, W for water, two zero five one.", good: true, skill: "clear" },
          {
            say: "It's on the SMS. Can't you check it yourself?",
            good: false,
            skill: "polite",
            react: { en: "I'm sorry, but I need it from you to find the booking.", te: "సారీ అండీ, booking కనుక్కోవాలంటే మీరే చెప్పాలి." },
          },
        ],
      },
      {
        partner: "V W two zero five one. Hyderabad to Tirupati on the twelfth. What would you like to change?",
        te: "V W రెండు సున్నా ఐదు ఒకటి. పన్నెండున హైదరాబాద్ నుంచి తిరుపతి. ఏం మార్చాలి?",
        hint: { en: "Say you want to travel a day later, on the thirteenth, and make that word strong.", te: "ఒక రోజు తర్వాత, పదమూడున వెళ్ళాలని చెప్పండి; ఆ పదాన్ని ఒత్తి చెప్పండి." },
        replies: [
          { say: "I'd like to travel on the thirteenth instead. One, three.", good: true, skill: "clear" },
          { say: "I'd like to travel on thirteenth instead. One, three.", good: false, skill: "clear", fixIt: "article" },
        ],
      },
      {
        partner: "Done. The thirteenth, same time, same seat. Anything else?",
        te: "అయిపోయింది. పదమూడున, అదే టైమ్, అదే సీట్. ఇంకేమైనా?",
        hint: { en: "Read the new date back to check it, and thank him.", te: "కొత్త తేదీని మళ్ళీ చెప్పి నిర్ధారించుకుని, థాంక్స్ చెప్పండి." },
        replies: [
          { say: "The thirteenth, same time. Thank you very much.", good: true, skill: "clear" },
          { say: "The thirtieth, same time. Thank you very much.", good: false, skill: "clear" },
        ],
      },
    ],
  },
};
