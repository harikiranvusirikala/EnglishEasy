import type { Lesson } from "../../types";

/** Week 101, Day 5 (CURRICULUM §6): a long official talk: dates, changes and what citizens must do — From next month, wet and dry garbage will be collected separately. */
export const day: Lesson = {
  id: "announcements-public-meeting",
  kind: "lesson",
  title: { en: "At a Public Meeting", te: "పబ్లిక్ మీటింగ్‌లో" },
  subtitle: "what changes, from when, what to do",
  summary: {
    en: "Learn to follow a long official talk at a public meeting: what is changing, from when, and what citizens must do.",
    te: "పబ్లిక్ మీటింగ్‌లో అధికారి ప్రసంగం అర్థం చేసుకోవడం నేర్చుకుందాం: ఏం మారుతోంది, ఎప్పటి నుంచి, పౌరులు ఏం చేయాలి.",
  },
  seo: {
    title: "Following a Public Meeting in English for Telugu Speakers",
    description: "Follow an official talk: From next month, wet and dry garbage will be collected separately. Simple lessons for Telugu speakers.",
  },
  pattern: [
    { text: "From next month,", role: "when" },
    { text: "wet and dry garbage", role: "who" },
    { text: "will be collected", role: "action" },
    { text: "separately", role: "what" },
  ],
  core: [
    { en: "When does the new rule start?", te: "కొత్త నియమం ఎప్పటి నుంచి మొదలవుతుంది?", extra: ["starts"] },
    {
      en: "From next month, wet and dry garbage will be collected separately.",
      te: "వచ్చే నెల నుంచి తడి చెత్త, పొడి చెత్త విడివిడిగా తీసుకెళ్తారు.",
      extra: ["collect"],
    },
    { en: "Property tax can be paid online before the thirty-first.", te: "ఇంటి పన్ను 31వ తేదీ లోపు ఆన్‌లైన్‌లో కట్టొచ్చు.", extra: ["pay"] },
    { en: "What do residents have to do?", te: "ఇక్కడ ఉండేవాళ్ళు ఏం చేయాలి?", extra: ["has"] },
    { en: "Please keep two separate dustbins at home.", te: "దయచేసి ఇంట్లో రెండు వేర్వేరు డస్ట్‌బిన్లు పెట్టుకోండి.", extra: ["dustbin"] },
    { en: "A penalty will be charged after the deadline.", te: "గడువు దాటితే penalty వేస్తారు.", extra: ["charging"] },
    {
      en: "Water will be supplied every other day while the pipes are repaired.",
      te: "పైపుల రిపేర్ జరిగేంతవరకు రోజు విడిచి రోజు నీళ్ళు ఇస్తారు.",
      extra: ["repairing"],
    },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Think of one rule in your colony or town, about garbage, water or tax. Say aloud what citizens have to do, and from when.",
    te: "మీ కాలనీలో గానీ ఊళ్ళో గానీ ఒక నియమం గుర్తు చేసుకోండి: చెత్త, నీళ్ళు లేదా పన్ను గురించి. పౌరులు ఏం చేయాలో, ఎప్పటి నుంచో గట్టిగా చెప్పండి.",
  },
  words: [
    { en: "wet garbage", te: "తడి చెత్త (వంటింటి చెత్త)" },
    { en: "property tax", te: "ఇంటి పన్ను" },
    { en: "separately", te: "విడివిడిగా" },
    { en: "citizens", te: "పౌరులు" },
    { en: "deadline", te: "చివరి గడువు" },
  ],
  grammar: ["passive-voice", "will", "should-must-have-to"],
  topics: ["offices", "neighbours", "home"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "What changes, from when, and what to do", te: "ఏం మారుతోంది, ఎప్పటి నుంచి, ఏం చేయాలి" },
      body: {
        en: "Official talks use will be and can be, because the office does the work. Listen for three things: the change, the date, and what citizens have to do.",
        te: "అధికారుల ప్రసంగాల్లో will be, can be ఎక్కువ, ఎందుకంటే పని ఆఫీస్ వాళ్ళు చేస్తారు. మూడు విషయాలు వినండి: మార్పు, తేదీ, పౌరులు ఏం చేయాలి.",
      },
      bridge: {
        te: ["వచ్చే నెల నుంచి", "తడి చెత్త, పొడి చెత్త", "విడివిడిగా", "తీసుకెళ్తారు"],
        en: [
          { text: "From next month,", role: "when" },
          { text: "wet and dry garbage", role: "who" },
          { text: "will be collected", role: "action" },
          { text: "separately", role: "what" },
        ],
      },
      examples: [
        {
          en: "From next month, wet and dry garbage will be collected separately.",
          te: "వచ్చే నెల నుంచి తడి చెత్త, పొడి చెత్త విడివిడిగా తీసుకెళ్తారు.",
        },
        { en: "Property tax can be paid online before the thirty-first.", te: "ఇంటి పన్ను 31వ తేదీ లోపు ఆన్‌లైన్‌లో కట్టొచ్చు." },
        {
          en: "Water will be supplied every other day while the pipes are repaired.",
          te: "పైపుల రిపేర్ జరిగేంతవరకు రోజు విడిచి రోజు నీళ్ళు ఇస్తారు.",
        },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "will be, can be or have to?", te: "will be, can be, have to: ఏది?" },
      items: [
        {
          form: "will be + done word",
          useFor: { en: "The office will do it; you only wait.", te: "ఆఫీస్ వాళ్ళు చేస్తారు; మీరు ఎదురుచూస్తే చాలు." },
          example: {
            en: "From next month, wet and dry garbage will be collected separately.",
            te: "వచ్చే నెల నుంచి తడి చెత్త, పొడి చెత్త విడివిడిగా తీసుకెళ్తారు.",
          },
        },
        {
          form: "can be + done word",
          useFor: { en: "You are allowed to; it is one choice.", te: "అలా చేయొచ్చు; అది ఒక అవకాశం." },
          example: { en: "Property tax can be paid online before the thirty-first.", te: "ఇంటి పన్ను 31వ తేదీ లోపు ఆన్‌లైన్‌లో కట్టొచ్చు." },
        },
        {
          form: "have to · must",
          useFor: { en: "Citizens need to do this; it is the rule.", te: "పౌరులు తప్పకుండా చేయాలి; ఇది నియమం." },
          example: { en: "Every house has to keep two dustbins.", te: "ప్రతి ఇంట్లో రెండు డస్ట్‌బిన్లు పెట్టుకోవాలి." },
        },
        {
          form: "from · before",
          useFor: { en: "From gives the start; before gives the deadline.", te: "from మొదలయ్యే రోజు; before చివరి గడువు." },
          example: { en: "From Monday, the water timings will change.", te: "సోమవారం నుంచి నీళ్ళ టైమింగ్స్ మారతాయి." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "indian-english",
      wrong: "The meeting has been preponed to Friday.",
      right: "The meeting has been brought forward to Friday.",
      why: {
        en: "Prepone is not understood outside India; brought forward is clear everywhere.",
        te: "prepone అనే మాట ఇండియా బయట అర్థం కాదు; brought forward అందరికీ అర్థమవుతుంది.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "he-she-s",
      wrong: "The commissioner say the work will finish soon.",
      right: "The commissioner says the work will finish soon.",
      why: {
        en: "One person, like he or she, adds s to the verb in the present.",
        te: "ఒక్కరైతే (he, she లాగా) present లో verb కి s చేర్చాలి.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "listenChoose",
      say: "Good evening, everyone. I am the ward officer, and I have three announcements. First, from next month, wet and dry garbage will be collected separately. Second, property tax can be paid online before the thirty-first. A penalty will be charged after that. Finally, water will be supplied every other day while the pipes are repaired.",
      prompt: {
        en: "Listen to the officer at the colony meeting. What is the talk mainly about?",
        te: "కాలనీ మీటింగ్‌లో అధికారి మాటలు వినండి. ఇది ముఖ్యంగా దేని గురించి?",
      },
      options: ["Changes to garbage, tax and water", "Plans for a colony festival", "A new bus route"],
      answer: 0,
    },
    {
      id: "p2",
      type: "choose",
      say: "Good evening, everyone. I am the ward officer, and I have three announcements. First, from next month, wet and dry garbage will be collected separately. Second, property tax can be paid online before the thirty-first. A penalty will be charged after that. Finally, water will be supplied every other day while the pipes are repaired.",
      prompt: {
        en: "Listen again. What happens if you pay the tax after the thirty-first?",
        te: "మళ్ళీ వినండి. 31వ తేదీ తర్వాత పన్ను కడితే ఏమవుతుంది?",
      },
      options: ["You pay a penalty.", "You can't pay online.", "Your water is cut."],
      answer: 0,
      why: {
        en: "The officer says a penalty comes after the deadline, so late payers pay more.",
        te: "గడువు దాటితే penalty అని అధికారి చెప్పారు; అంటే ఆలస్యమైతే ఎక్కువ కట్టాలి.",
      },
    },
    {
      id: "p3",
      type: "fillBlank",
      fixIt: "state-ing",
      sentence: "I ___ the new rule will help everyone.",
      te: "కొత్త నియమం అందరికీ ఉపయోగపడుతుందని నేను నమ్ముతున్నాను.",
      options: ["believe", "am believing", "believing"],
      answer: 0,
      why: {
        en: "Believe is a thought, not an action, so it takes no -ing, even when Telugu says నమ్ముతున్నాను.",
        te: "believe ఒక ఆలోచన, పని కాదు; అందుకే -ing రాదు. తెలుగులో 'నమ్ముతున్నాను' అన్నా ఇంగ్లీష్‌లో I believe.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "duration",
      sentence: "We are getting water every other day since last week.",
      wrongIndex: 1,
      fix: "We have been getting water every other day since last week.",
      why: {
        en: "Since last week means it started then and goes on now, so use have been, not are.",
        te: "since last week అంటే అప్పుడు మొదలై ఇప్పటికీ జరుగుతోంది; అందుకే are కాదు, have been.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "question",
      situation: {
        en: "You missed the start of the talk. Ask the officer when the new garbage rule starts.",
        te: "ప్రసంగం మొదలు మీకు వినపడలేదు. కొత్త చెత్త నియమం ఎప్పటి నుంచో అధికారిని అడగండి.",
      },
      expected: ["When does the new garbage rule start?", "Excuse me, when does the new rule start?", "When will the new rule start?"],
      options: ["When does the new garbage rule start?", "When the new garbage rule starts?", "When does the new garbage rule starts?"],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "indian-english",
      situation: {
        en: "A neighbour asks if the next meeting is still on Monday. It has been moved two days earlier, to Saturday.",
        te: "తర్వాతి మీటింగ్ ఇంకా సోమవారమేనా అని పక్కింటివారు అడిగారు. దాన్ని రెండు రోజులు ముందుకు, శనివారానికి మార్చారు.",
      },
      expected: ["No, it has been brought forward to Saturday.", "No, it's on Saturday now.", "No, it has been moved to Saturday."],
      options: ["No, it has been brought forward to Saturday.", "No, it has been preponed to Saturday.", "No, it brought forward to Saturday."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "What did they announce?", te: "ఏం ప్రకటించారు?" },
    scene: {
      en: "Your friend Mohan missed yesterday's public meeting. He meets you at the milk booth and asks about it.",
      te: "మీ స్నేహితుడు మోహన్ గారు నిన్నటి పబ్లిక్ మీటింగ్‌కి రాలేకపోయారు. పాల బూత్ దగ్గర మిమ్మల్ని కలిసి దాని గురించి అడుగుతున్నారు.",
    },
    partner: { en: "Mohan (a friend)", te: "మోహన్ (స్నేహితుడు)" },
    voice: "b",
    skills: [
      { id: "pass", label: { en: "Passing on announcements", te: "ప్రకటనలు చెప్పడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Hi! I couldn't come to the meeting yesterday. What did they say?",
        te: "హాయ్! నిన్న మీటింగ్‌కి రాలేకపోయాను. ఏం చెప్పారు?",
        hint: { en: "Tell him the main change about garbage.", te: "చెత్త గురించిన ముఖ్యమైన మార్పు చెప్పండి." },
        replies: [
          { say: "The main news is that garbage will be collected separately from next month.", good: true, skill: "pass" },
          { say: "The main news is that garbage will collected separately from next month.", good: false, skill: "pass", fixIt: "be" },
        ],
      },
      {
        partner: "Separately? So what do we have to do?",
        te: "విడివిడిగానా? అంటే మనం ఏం చేయాలి?",
        hint: { en: "Tell him what every house has to keep.", te: "ప్రతి ఇంట్లో ఏం పెట్టుకోవాలో చెప్పండి." },
        replies: [
          { say: "Every house has to keep two dustbins, one for wet and one for dry.", good: true, skill: "pass" },
          { say: "Every house have to keep two dustbins, one for wet and one for dry.", good: false, skill: "pass", fixIt: "he-she-s" },
        ],
      },
      {
        partner: "Okay. Did they say anything about property tax?",
        te: "సరే. ఇంటి పన్ను గురించి ఏమైనా చెప్పారా?",
        hint: { en: "Say how it can be paid, and give the deadline.", te: "ఎలా కట్టొచ్చో చెప్పి, చివరి గడువు చెప్పండి." },
        replies: [
          { say: "Yes. It can be paid online before the thirty-first.", good: true, skill: "pass" },
          { say: "Yes. We can pay it online before the thirty-first.", good: true, skill: "pass" },
          {
            say: "Why didn't you come? Now I have to explain everything.",
            good: false,
            skill: "polite",
            react: { en: "Sorry, I was not well yesterday.", te: "సారీ అండీ, నిన్న నాకు ఒంట్లో బాలేదు." },
          },
        ],
      },
      {
        partner: "Thanks a lot. You explained it very clearly.",
        te: "చాలా థాంక్స్. చాలా స్పష్టంగా చెప్పారు.",
        hint: { en: "Reply kindly, and offer to share the written notice with him.", te: "మర్యాదగా జవాబిచ్చి, రాసిన నోటీసు ఆయనకి పంపిస్తానని చెప్పండి." },
        replies: [
          { say: "My pleasure. I'll send you the notice on WhatsApp.", good: true, skill: "polite" },
          { say: "My pleasure. I'll send you the notice in WhatsApp.", good: false, skill: "polite", fixIt: "preposition" },
        ],
      },
    ],
  },
};
