import type { Lesson } from "../../types";

/** Week 87, Day 2 (CURRICULUM §6): the future passive — Your income certificate will be issued on Friday. The new meter will be installed next week. */
export const day: Lesson = {
  id: "has-been-sent-will-be-ready",
  kind: "lesson",
  title: { en: "It Will Be Ready on Friday", te: "శుక్రవారానికి రెడీ అవుతుంది" },
  subtitle: "will be issued, will be installed",
  summary: {
    en: "Say and ask what will be done later: Your income certificate will be issued on Friday. The new meter will be installed next week.",
    te: "తర్వాత జరిగే పని గురించి చెప్పడం, అడగడం నేర్చుకుందాం: Your income certificate will be issued on Friday. The new meter will be installed next week.",
  },
  seo: {
    title: "Will Be Issued in English for Telugu Speakers",
    description:
      "Say Your certificate will be issued on Friday and ask When will it be ready? Simple lessons for Telugu speakers on will be.",
  },
  pattern: [
    { text: "Your certificate", role: "who" },
    { text: "will be issued", role: "action" },
    { text: "on Friday", role: "when" },
  ],
  core: [
    { en: "When will my certificate be issued?", te: "నా సర్టిఫికెట్ ఎప్పుడు ఇస్తారు?", extra: ["is"] },
    { en: "Your income certificate will be issued on Friday.", te: "మీ ఇన్‌కమ్ సర్టిఫికెట్ శుక్రవారం ఇస్తారు.", extra: ["issue"] },
    { en: "The new meter will be installed next week.", te: "కొత్త మీటర్ వచ్చే వారం బిగిస్తారు.", extra: ["on"] },
    { en: "You will be informed by SMS.", te: "మీకు SMS ద్వారా తెలియజేస్తారు.", extra: ["inform"] },
    { en: "Will it be sent to my house by post?", te: "దాన్ని పోస్ట్‌లో మా ఇంటికి పంపిస్తారా?", extra: ["send"] },
    { en: "Your application won't be accepted without a photo.", te: "ఫోటో లేకుండా మీ అప్లికేషన్ తీసుకోరు.", extra: ["don't"] },
    { en: "The certificate will be signed by the officer tomorrow.", te: "రేపు ఆఫీసర్ గారు సర్టిఫికెట్ మీద సంతకం చేస్తారు.", extra: ["sign"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Think of one thing that will be done for you this week: a delivery, a bill or a repair. Say it aloud with will be.",
    te: "ఈ వారం మీ కోసం జరిగే ఒక పని గుర్తు చేసుకోండి: డెలివరీ, బిల్లు, రిపేర్. దాన్ని will be తో గట్టిగా చెప్పండి.",
  },
  words: [
    { en: "issued", te: "ఇచ్చారు, జారీ చేశారు (సర్టిఫికెట్, కార్డు)" },
    { en: "installed", te: "బిగించారు, పెట్టారు (మీటర్, మెషిన్)" },
    { en: "smart meter", te: "కొత్త రకం కరెంట్ మీటర్" },
    { en: "ready for collection", te: "తీసుకెళ్ళడానికి రెడీ" },
    { en: "processing time", te: "పని పూర్తవడానికి పట్టే సమయం" },
  ],
  grammar: ["passive-voice", "will"],
  topics: ["offices", "home"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "will be + a done word", te: "will be + done word: తర్వాత జరిగే పని" },
      body: {
        en: "For work someone will do later, say will be and a done word: It will be issued on Friday. To ask, put will first: When will it be issued?",
        te: "తర్వాత ఎవరో చేసే పనికి will be తో పాటు done word: It will be issued on Friday. అడగాలంటే will ముందుకి వస్తుంది: When will it be issued?",
      },
      bridge: {
        te: ["మీ సర్టిఫికెట్", "శుక్రవారం", "ఇస్తారు"],
        en: [
          { text: "Your certificate", role: "who" },
          { text: "will be issued", role: "action" },
          { text: "on Friday", role: "when" },
        ],
      },
      examples: [
        { en: "Your income certificate will be issued on Friday.", te: "మీ ఇన్‌కమ్ సర్టిఫికెట్ శుక్రవారం ఇస్తారు." },
        { en: "The new meter will be installed next week.", te: "కొత్త మీటర్ వచ్చే వారం బిగిస్తారు." },
        { en: "When will my certificate be issued?", te: "నా సర్టిఫికెట్ ఎప్పుడు ఇస్తారు?" },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "will be, won't be, When will …?", te: "will be, won't be, When will …? తేడా" },
      items: [
        {
          form: "It will be installed.",
          useFor: { en: "Someone will do it later.", te: "ఎవరో తర్వాత చేస్తారు." },
          example: { en: "The new meter will be installed next week.", te: "కొత్త మీటర్ వచ్చే వారం బిగిస్తారు." },
        },
        {
          form: "It won't be accepted.",
          useFor: { en: "It will not be done.", te: "ఆ పని జరగదు." },
          example: { en: "Your application won't be accepted without a photo.", te: "ఫోటో లేకుండా మీ అప్లికేషన్ తీసుకోరు." },
        },
        {
          form: "When will it be issued?",
          useFor: { en: "To ask the day or the time.", te: "ఏ రోజు, ఏ టైమ్ అని అడగడానికి." },
          example: { en: "When will my certificate be issued?", te: "నా సర్టిఫికెట్ ఎప్పుడు ఇస్తారు?" },
        },
        {
          form: "It will be ready.",
          useFor: { en: "When it will be finished: no done word.", te: "ఎప్పుడు పూర్తవుతుందో: done word అక్కర్లేదు." },
          example: { en: "It will be ready for collection on Friday.", te: "శుక్రవారం తీసుకెళ్ళడానికి రెడీగా ఉంటుంది." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "be",
      wrong: "Your certificate will issued on Friday.",
      right: "Your certificate will be issued on Friday.",
      why: {
        en: "The certificate doesn't issue itself; an officer issues it. So put be between will and issued.",
        te: "సర్టిఫికెట్ తనంతట తానే రాదు; ఆఫీసర్ ఇస్తారు. అందుకే will, issued మధ్యలో be రావాలి.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "article",
      wrong: "New meter will be installed next week.",
      right: "The new meter will be installed next week.",
      why: {
        en: "A meter you both know needs the in front. Telugu has no the, so it slips away.",
        te: "ఇద్దరికీ తెలిసిన మీటర్ ముందు the కావాలి. తెలుగులో the లేదు, అందుకే మర్చిపోతాం.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "question",
      prompt: {
        en: "The Mee Seva clerk says your certificate isn't ready. Ask on which day you will get it.",
        te: "మీ సర్టిఫికెట్ ఇంకా రెడీ కాలేదని మీ సేవ క్లర్క్ చెప్పారు. ఏ రోజు ఇస్తారో అడగండి.",
      },
      options: ["When will my certificate be issued?", "When my certificate will be issued?", "When will my certificate issue?"],
      answer: 0,
      why: {
        en: "A question puts will before the thing, and the certificate needs be issued, as someone gives it.",
        te: "ప్రశ్నలో will ముందుకి వస్తుంది; సర్టిఫికెట్‌ని ఎవరో ఇస్తారు కాబట్టి be issued కావాలి.",
      },
    },
    {
      id: "p2",
      type: "passage",
      kind: "notice",
      heading: "Electricity Department Notice",
      lines: [
        "Dear residents,",
        "New smart meters will be installed in Ward 12 next week.",
        "The work will be done from Monday to Saturday, 9 am to 5 pm.",
        "Power will be switched off for about thirty minutes in each house.",
        "Please keep the area near your meter clear.",
        "Each meter will be checked by an engineer after it is fitted.",
        "Our staff will carry ID cards. Please ask to see them.",
        "Do not pay any money to anyone at your door.",
        "Assistant Engineer, Ward 12 Office",
      ],
      questions: [
        {
          prompt: { en: "What will happen in Ward 12 next week?", te: "వచ్చే వారం వార్డ్ 12 లో ఏం జరుగుతుంది?" },
          options: ["New meters will be installed", "Power will be off all week", "Old bills will be checked"],
          answer: 0,
          why: {
            en: "The second line says smart meters will be fitted in every house of the ward.",
            te: "రెండో లైన్ ప్రకారం వార్డ్‌లో smart meters బిగిస్తారు.",
          },
        },
        {
          prompt: { en: "How long will the power be off in each house?", te: "ఒక్కో ఇంట్లో కరెంట్ ఎంతసేపు ఉండదు?" },
          options: ["About thirty minutes", "From 9 am to 5 pm", "One full day"],
          answer: 0,
          why: {
            en: "The fourth line gives the time for one house; 9 to 5 is for the whole work.",
            te: "నాలుగో లైన్‌లో ఒక్కో ఇంటికి పట్టే టైమ్ ఉంది; 9 నుంచి 5 వరకు మొత్తం పని జరిగే టైమ్.",
          },
        },
        {
          prompt: { en: "What should you do when the staff come?", te: "సిబ్బంది వచ్చినప్పుడు మీరు ఏం చేయాలి?" },
          options: ["Ask to see their ID cards", "Pay them for the new meter", "Switch off the power yourself"],
          answer: 0,
          why: {
            en: "The seventh line says the workers carry ID cards, and you may check them.",
            te: "ఏడో లైన్ ప్రకారం సిబ్బంది దగ్గర ID కార్డులు ఉంటాయి, మీరు చూపించమని అడగొచ్చు.",
          },
        },
      ],
    },
    {
      id: "p3",
      type: "fillBlank",
      sentence: "Your ration card will be ___ to your house by post.",
      te: "మీ రేషన్ కార్డు పోస్ట్‌లో మీ ఇంటికి పంపిస్తారు.",
      options: ["sent", "send", "sending"],
      answer: 0,
      why: {
        en: "After will be, use the done word: sent, never send or sending.",
        te: "will be తర్వాత done word రావాలి: sent; send, sending కాదు.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "he-she-s",
      sentence: "The clerk say the certificate will be ready on Friday.",
      wrongIndex: 2,
      fix: "The clerk says the certificate will be ready on Friday.",
      why: {
        en: "One person, like he or she, needs s on the verb; Telugu verbs don't change this way.",
        te: "ఒక్కరైతే (he, she లాగా) verb కి s కావాలి; తెలుగు verb ఇలా మారదు.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "preposition",
      situation: {
        en: "Your neighbour Kamala asks when the new meters will come. The notice said next week.",
        te: "కొత్త మీటర్లు ఎప్పుడు బిగిస్తారని పక్కింటి కమల గారు అడిగారు. వచ్చే వారం అని నోటీసులో ఉంది.",
      },
      expected: ["They will be installed next week.", "The new meters will be installed next week.", "Next week, I think."],
      options: ["They will be installed next week.", "They will installed next week.", "They will be installed on next week."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "indian-english",
      situation: {
        en: "The clerk says your certificate will be ready on Friday. You need it on Thursday. Ask politely if it can be earlier.",
        te: "సర్టిఫికెట్ శుక్రవారం రెడీ అవుతుందని క్లర్క్ చెప్పారు. మీకు గురువారమే కావాలి. ముందే ఇవ్వొచ్చా అని మర్యాదగా అడగండి.",
      },
      expected: ["Could it be ready by Thursday, please?", "Can it be ready by Thursday?", "Could I get it by Thursday, please?"],
      options: ["Could it be ready by Thursday, please?", "Can you prepone it to Thursday?", "It will ready by Thursday?"],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "When will it be issued?", te: "ఎప్పుడు ఇస్తారు?" },
    scene: {
      en: "You applied for an income certificate at Mee Seva last week. The processing time was seven days, so today you go back to ask about it.",
      te: "పోయిన వారం మీ సేవలో ఇన్‌కమ్ సర్టిఫికెట్‌కి అప్లై చేశారు. పని అవ్వడానికి ఏడు రోజులు పడుతుందన్నారు, అందుకే ఈ రోజు అడగడానికి మళ్ళీ వెళ్ళారు.",
    },
    partner: { en: "Venkat (Mee Seva operator)", te: "వెంకట్ (మీ సేవ ఆపరేటర్)" },
    voice: "b",
    skills: [
      { id: "passive", label: { en: "will be issued", te: "will be తో తర్వాత పని" } },
      { id: "polite", label: { en: "Speaking politely", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Good morning. Next, please. What can I do for you?",
        te: "గుడ్ మార్నింగ్. తర్వాత ఎవరు? చెప్పండి, ఏం కావాలి?",
        hint: { en: "Greet him, and say what you applied for and when.", te: "పలకరించి, దేనికి, ఎప్పుడు అప్లై చేశారో చెప్పండి." },
        replies: [
          { say: "Good morning. I applied for an income certificate last week.", good: true, skill: "passive" },
          { say: "Good morning. I applied for income certificate last week.", good: false, skill: "passive", fixIt: "article" },
        ],
      },
      {
        partner: "Please tell me the application number.",
        te: "అప్లికేషన్ నంబర్ చెప్పండి.",
        hint: { en: "Give the number, one digit at a time.", te: "నంబర్‌ని ఒక్కో అంకె చెప్పండి." },
        replies: [
          { say: "It's three one zero eight, six five two.", good: true, skill: "polite" },
          {
            say: "It's on the slip. Read it yourself.",
            good: false,
            skill: "polite",
            react: { en: "There's no need to be rude. Please show me the slip.", te: "అంత కోపం ఎందుకండీ? ఆ slip చూపించండి." },
          },
        ],
      },
      {
        partner: "Thank you. It has been approved. It will be issued on Friday.",
        te: "థాంక్యూ. approve అయింది. శుక్రవారం ఇస్తారు.",
        hint: { en: "Ask how they will tell you that it is ready.", te: "రెడీ అయ్యిందని మీకు ఎలా తెలియజేస్తారో అడగండి." },
        replies: [
          { say: "Will I be informed by SMS?", good: true, skill: "passive" },
          { say: "How will I be informed?", good: true, skill: "passive" },
          { say: "Will I inform by SMS?", good: false, skill: "passive" },
        ],
      },
      {
        partner: "Yes, you'll get an SMS. Then you can collect it here.",
        te: "అవును, మీకు SMS వస్తుంది. తర్వాత ఇక్కడికి వచ్చి తీసుకోవచ్చు.",
        hint: { en: "Thank him, and say on which day you will come to collect it.", te: "థాంక్స్ చెప్పి, తీసుకోవడానికి ఏ రోజు వస్తారో చెప్పండి." },
        replies: [
          { say: "Thank you. I'll come on Friday to collect it.", good: true, skill: "polite" },
          { say: "Thank you. I'll come in Friday to collect it.", good: false, skill: "polite", fixIt: "preposition" },
        ],
      },
    ],
  },
};
