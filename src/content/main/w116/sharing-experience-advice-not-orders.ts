import type { Lesson } from "../../types";

/** Week 116, Day 4 (CURRICULUM §6): bossy (You must, Do this) or gentle (You might want to, It might help to) — advising a young club member without sounding bossy. */
export const day: Lesson = {
  id: "sharing-experience-advice-not-orders",
  kind: "lesson",
  title: { en: "Advice, Not Orders", te: "సలహా, ఆజ్ఞ కాదు" },
  subtitle: "You might want to … It might help to …",
  summary: {
    en: "Give advice that leaves the choice to them: You might want to talk to a doctor first. It's your decision, of course, but think about it.",
    te: "నిర్ణయం వాళ్ళకే వదిలేసే సలహా ఇవ్వడం నేర్చుకుందాం: You might want to talk to a doctor first. It's your decision, of course, but think about it.",
  },
  seo: {
    title: "Gentle Advice, Not Orders, in English for Telugu Speakers",
    description:
      "Say You might want to talk to a doctor first, not You must. Simple lessons for Telugu speakers on giving advice without sounding bossy.",
  },
  pattern: [
    { text: "You", role: "who" },
    { text: "might want to talk", role: "action" },
    { text: "to a doctor", role: "what" },
    { text: "first", role: "when" },
  ],
  core: [
    { en: "You might want to talk to a doctor first.", te: "ముందు ఒకసారి doctor తో మాట్లాడితే మంచిదేమో.", extra: ["must"] },
    { en: "It's your decision, of course, but think about it.", te: "నిర్ణయం మీదే అనుకోండి, కానీ ఒకసారి ఆలోచించండి.", extra: ["yours"] },
    { en: "It might help to make a list first.", te: "ముందు ఒక లిస్ట్ రాసుకుంటే ఉపయోగపడొచ్చు.", extra: ["making"] },
    { en: "It's up to you, but I'd ask for help.", te: "మీ ఇష్టం, కానీ నేనైతే సాయం అడుగుతాను.", extra: ["will"] },
    { en: "Have you thought about asking the members first?", te: "ముందు సభ్యుల్ని అడగడం గురించి ఆలోచించారా?", extra: ["ask"] },
    { en: "Just a word of advice, if you don't mind.", te: "మీకు అభ్యంతరం లేకపోతే, ఒక చిన్న సలహా.", extra: ["minding"] },
    { en: "I don't want to lecture you, but please be careful.", te: "మీకు నీతులు చెప్పాలని కాదు, కానీ కొంచెం జాగ్రత్తగా ఉండండి.", extra: ["lecturing"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Today, when you give someone advice, start with You might want to, instead of You must.",
    te: "ఈ రోజు ఎవరికైనా సలహా ఇచ్చేటప్పుడు You must బదులు You might want to తో మొదలుపెట్టండి.",
  },
  words: [
    { en: "bossy", te: "అధికారం చూపించేలా, ఆజ్ఞాపించేలా" },
    { en: "might want to", te: "… చేస్తే మంచిదేమో" },
    { en: "up to you", te: "మీ ఇష్టం, మీ నిర్ణయం" },
    { en: "lecture", te: "పెద్ద పెద్ద నీతులు చెప్పడం" },
    { en: "word of advice", te: "చిన్న సలహా" },
  ],
  grammar: ["politeness-softening", "might-may", "imperatives"],
  topics: ["people", "feelings", "neighbours"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Gentle, not bossy", te: "ఆజ్ఞలా కాదు, మెత్తగా" },
      body: {
        en: "You must and Do this sound like orders, even when you mean well. Gentle advice leaves the choice to them: You might want to …, It might help to …",
        te: "You must, Do this అంటే మంచి ఉద్దేశంతో అన్నా ఆజ్ఞలా వినిపిస్తుంది. You might want to …, It might help to … అంటే నిర్ణయం వాళ్ళకే వదిలేస్తాం.",
      },
      bridge: {
        te: ["ముందు", "doctor తో", "మాట్లాడితే మంచిదేమో"],
        en: [
          { text: "You", role: "who" },
          { text: "might want to talk", role: "action" },
          { text: "to a doctor", role: "what" },
          { text: "first", role: "when" },
        ],
      },
      examples: [
        { en: "You might want to talk to a doctor first.", te: "ముందు ఒకసారి doctor తో మాట్లాడితే మంచిదేమో." },
        { en: "It might help to make a list first.", te: "ముందు ఒక లిస్ట్ రాసుకుంటే ఉపయోగపడొచ్చు." },
        { en: "It's your decision, of course, but think about it.", te: "నిర్ణయం మీదే అనుకోండి, కానీ ఒకసారి ఆలోచించండి." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Bossy or gentle?", te: "ఆజ్ఞా, సలహా?" },
      items: [
        {
          form: "You might want to …",
          useFor: { en: "A soft suggestion to a younger person.", te: "చిన్నవాళ్ళకి మెత్తని సలహా." },
          example: { en: "You might want to talk to a doctor first.", te: "ముందు ఒకసారి doctor తో మాట్లాడితే మంచిదేమో." },
        },
        {
          form: "It might help to …",
          useFor: { en: "An idea, not about the person.", te: "మనిషి గురించి కాకుండా, ఒక ఆలోచనగా." },
          example: { en: "It might help to make a list first.", te: "ముందు ఒక లిస్ట్ రాసుకుంటే ఉపయోగపడొచ్చు." },
        },
        {
          form: "Have you thought about + -ing?",
          useFor: { en: "A question that lets them think for themselves.", te: "వాళ్ళే సొంతంగా ఆలోచించేలా ఒక ప్రశ్న." },
          example: { en: "Have you thought about asking the members first?", te: "ముందు సభ్యుల్ని అడగడం గురించి ఆలోచించారా?" },
        },
        {
          form: "You must … / Do this.",
          useFor: { en: "Only for safety or a real emergency.", te: "భద్రత, నిజమైన అత్యవసరం అయితేనే." },
          example: { en: "You must call one zero eight now.", te: "వెంటనే 108 కి ఫోన్ చేయాలి." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "question",
      wrong: "You have thought about asking the members?",
      right: "Have you thought about asking the members?",
      why: {
        en: "In a question, have comes before you; Telugu ఆలోచించారా? only changes the ending, so we keep the order.",
        te: "ప్రశ్నలో have, you కంటే ముందు వస్తుంది; తెలుగులో 'ఆలోచించారా?' అని చివర మాత్రమే మారుతుంది, అందుకే వరుస మార్చం.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "indian-english",
      wrong: "You must do like this only.",
      right: "You might want to try it this way.",
      why: {
        en: "Must and only sound like an order; might want to leaves the choice with them.",
        te: "must, only అంటే ఆజ్ఞలా వినిపిస్తుంది; might want to అంటే నిర్ణయం వాళ్ళదే.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "A young club member wants to run a long race next week with no practice. Advise her without sounding bossy.",
        te: "క్లబ్‌లోని ఒక యువ సభ్యురాలు ఏ practice లేకుండా వచ్చే వారం ఒక పెద్ద పరుగు పందెంలో పరిగెత్తాలనుకుంటున్నారు. ఆజ్ఞలా కాకుండా సలహా ఇవ్వండి.",
      },
      options: [
        "You might want to talk to a doctor first.",
        "You must talk to a doctor first. Understood?",
        "You might want talk to a doctor first.",
      ],
      answer: 0,
      why: {
        en: "Might want to keeps it gentle, and want always takes to before the next verb.",
        te: "might want to అంటే మెత్తగా ఉంటుంది; want తర్వాత verb ముందు ఎప్పుడూ to కావాలి.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      fixIt: "negative-answer",
      sentence: "You haven't asked the members yet, have you? ___, not yet. I'll ask them today.",
      te: "మీరు ఇంకా సభ్యుల్ని అడగలేదు కదా? లేదు, ఇంకా లేదు. ఈ రోజు అడుగుతాను.",
      options: ["No", "Yes", "Not"],
      answer: 0,
      why: {
        en: "They have not asked, so the answer starts with No; Telugu అవును pushes us to say Yes.",
        te: "వాళ్ళు అడగలేదు, అందుకే No తో మొదలవుతుంది; తెలుగు 'అవును' వల్ల Yes అనేస్తాం.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "article",
      prompt: {
        en: "Before giving advice to a young member, ask politely if it's all right.",
        te: "ఒక యువ సభ్యులకి సలహా ఇచ్చే ముందు, ఫర్వాలేదా అని మర్యాదగా అడగండి.",
      },
      options: [
        "Just a word of advice, if you don't mind.",
        "Just word of advice, if you don't mind.",
        "Listen to me carefully. I'm telling you.",
      ],
      answer: 0,
      why: {
        en: "Word of advice needs a before it, and if you don't mind asks permission softly.",
        te: "word of advice ముందు a కావాలి; if you don't mind అంటే మెత్తగా అనుమతి అడగడం.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      sentence: "It might helps to make a list first.",
      wrongIndex: 2,
      fix: "It might help to make a list first.",
      why: {
        en: "After might, the verb stays plain, with no s, even with it.",
        te: "might తర్వాత verb కి s రాదు, it ఉన్నా సరే.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      situation: {
        en: "A young neighbour wants to leave his job tomorrow. Tell him it's his choice, but he should think first.",
        te: "పక్కింటి యువకుడు రేపే ఉద్యోగం మానేయాలనుకుంటున్నారు. నిర్ణయం ఆయనదే, కానీ ముందు ఆలోచించమని చెప్పండి.",
      },
      expected: [
        "It's your decision, of course, but think about it.",
        "It's up to you, but please think about it first.",
        "It's your decision, but please think it over.",
      ],
      options: [
        "It's your decision, of course, but think about it.",
        "It's yours decision, of course, but think about it.",
        "Don't be foolish. You must not leave.",
      ],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "question",
      situation: {
        en: "A young club member is nervous about her first speech. Ask if she has thought of practicing in front of a mirror.",
        te: "క్లబ్‌లోని ఒక యువ సభ్యురాలు తన మొదటి speech గురించి కంగారు పడుతున్నారు. అద్దం ముందు practice చేయడం గురించి ఆలోచించారా అని అడగండి.",
      },
      expected: [
        "Have you thought about practicing in front of a mirror?",
        "It might help to practice in front of a mirror.",
        "You might want to practice in front of a mirror.",
      ],
      options: [
        "Have you thought about practicing in front of a mirror?",
        "Did you thought about practicing in front of a mirror?",
        "Practice in front of a mirror. Do it daily.",
      ],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Advice at the club", te: "క్లబ్‌లో సలహా" },
    scene: {
      en: "You are at the colony club. Imran, the young new secretary, is planning the club's annual day and wants your opinion.",
      te: "మీరు కాలనీ క్లబ్‌లో ఉన్నారు. కొత్త యువ కార్యదర్శి ఇమ్రాన్ క్లబ్ annual day ప్లాన్ చేస్తున్నారు, మీ అభిప్రాయం అడగాలనుకుంటున్నారు.",
    },
    partner: { en: "Imran (the club secretary)", te: "ఇమ్రాన్ (క్లబ్ కార్యదర్శి)" },
    voice: "b",
    skills: [
      { id: "gentle", label: { en: "Gentle advice", te: "మెత్తని సలహా" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Namaste! You've been in this club for years. Can I ask your opinion?",
        te: "నమస్తే! మీరు చాలా ఏళ్ళుగా ఈ క్లబ్‌లో ఉన్నారు. మీ అభిప్రాయం అడగొచ్చా?",
        hint: { en: "Say yes happily, and ask what it is about.", te: "సంతోషంగా సరే అని, విషయం ఏంటో అడగండి." },
        replies: [
          { say: "Of course, Imran. What is it about?", good: true, skill: "polite" },
          { say: "Of course, Imran. What it is about?", good: false, skill: "polite", fixIt: "question" },
        ],
      },
      {
        partner: "I want to hold the annual day on a Sunday afternoon in May.",
        te: "annual day ని మే నెలలో ఒక ఆదివారం మధ్యాహ్నం పెట్టాలనుకుంటున్నాను.",
        hint: { en: "Gently suggest a cooler time of day, and give the reason.", te: "రోజులో చల్లగా ఉండే వేళ పెట్టమని మెత్తగా సూచించి, కారణం చెప్పండి." },
        replies: [
          { say: "You might want to have it in the evening. May afternoons are very hot.", good: true, skill: "gentle" },
          {
            say: "No, no. Afternoon is a silly idea. Do it in the evening.",
            good: false,
            skill: "gentle",
            react: { en: "Oh. I only asked for your opinion, not a scolding.", te: "అయ్యో. నేను మీ అభిప్రాయం మాత్రమే అడిగాను, తిట్టమని కాదండీ." },
          },
        ],
      },
      {
        partner: "That's true. And I'm planning to do all the work myself.",
        te: "నిజమే. అన్ని పనులూ నేనే చేయాలనుకుంటున్నాను.",
        hint: { en: "Ask him, as a question, whether he has thought of sharing the work.", te: "పని పంచుకోవడం గురించి ఆలోచించారా అని ఆయన్ని ఒక ప్రశ్నలా అడగండి." },
        replies: [
          { say: "Have you thought about asking the members to help?", good: true, skill: "gentle" },
          { say: "You must not do everything alone. Listen to me.", good: false, skill: "gentle" },
        ],
      },
      {
        partner: "Good idea! But will they say yes?",
        te: "మంచి ఆలోచన! కానీ వాళ్ళు ఒప్పుకుంటారా?",
        hint: { en: "Say you think most will, and suggest one small job for every person.", te: "చాలామంది ఒప్పుకుంటారని అనిపిస్తుందని చెప్పి, ఒక్కొక్కరికి ఒక చిన్న పని ఇవ్వమని సూచించండి." },
        replies: [
          { say: "I think most will. It might help to give each person one small job.", good: true, skill: "gentle" },
          { say: "I think most will. It might help to give each persons one small job.", good: false, skill: "gentle", fixIt: "plural" },
        ],
      },
      {
        partner: "Thank you! Your advice really helps.",
        te: "థాంక్స్ అండీ! మీ సలహా చాలా ఉపయోగపడుతుంది.",
        hint: { en: "Say the decision is his in the end, and wish him luck.", te: "చివరికి నిర్ణయం ఆయనదే అని చెప్పి, all the best చెప్పండి." },
        replies: [
          { say: "It's your decision, of course. Good luck with the annual day!", good: true, skill: "polite" },
          { say: "It's your decision, of course. Good luck with annual day!", good: false, skill: "polite", fixIt: "article" },
        ],
      },
    ],
  },
};
