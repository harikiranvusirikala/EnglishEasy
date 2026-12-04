import type { Lesson } from "../../types";

/** Week 104, Day 3 (CURRICULUM §6): firm, polite refusals to sales calls — No, thank you. I'm not interested. Please remove my number from your list. Goodbye. */
export const day: Lesson = {
  id: "saying-no-not-interested",
  kind: "lesson",
  title: { en: "No, Thank You, Not Interested", te: "అవసరం లేదండీ, థ్యాంక్స్" },
  subtitle: "Say no once, say it again, then end the call",
  summary: {
    en: "Learn to stop a sales call politely and firmly: No, thank you. I'm not interested. Please remove my number from your list. Goodbye.",
    te: "సేల్స్ కాల్‌ని మర్యాదగా, గట్టిగా ఆపడం నేర్చుకుందాం: No, thank you. I'm not interested. Please remove my number from your list. Goodbye.",
  },
  seo: {
    title: "Saying No to Sales Calls in English for Telugu Speakers",
    description:
      "Say No, thank you. I'm not interested and Please remove my number. Simple lessons for Telugu speakers on ending sales calls firmly and politely.",
  },
  pattern: [
    { text: "I'm", role: "who" },
    { text: "not interested,", role: "action" },
    { text: "thank you.", role: "what" },
  ],
  core: [
    { en: "No, thank you. I'm not interested.", te: "వద్దండీ, థ్యాంక్స్. నాకు అవసరం లేదు.", extra: ["interesting"] },
    { en: "Please remove my number from your list.", te: "మీ లిస్ట్‌లో నుంచి నా నంబర్ తీసేయండి.", extra: ["in"] },
    { en: "I've already said no. Goodbye.", te: "ఇందాకే వద్దని చెప్పాను. ఉంటాను.", extra: ["say"] },
    { en: "I don't need a credit card, thank you.", te: "నాకు క్రెడిట్ కార్డ్ అక్కర్లేదు, థ్యాంక్స్.", extra: ["doesn't"] },
    { en: "I'm going to end the call now. Goodbye.", te: "ఇప్పుడు కాల్ కట్ చేస్తున్నాను. ఉంటాను." },
    { en: "My number is on Do Not Disturb. Please don't call again.", te: "నా నంబర్ Do Not Disturb లో ఉంది. మళ్ళీ ఫోన్ చేయకండి." },
    { en: "I never share my OTP or PIN on the phone.", te: "ఫోన్‌లో నా OTP గానీ PIN గానీ ఎప్పుడూ చెప్పను." },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "If a sales call comes today, say: No, thank you. I'm not interested. If they go on, say goodbye and end the call.",
    te: "ఈ రోజు సేల్స్ కాల్ వస్తే ఇలా అనండి: No, thank you. I'm not interested. ఇంకా మాట్లాడుతూనే ఉంటే, Goodbye చెప్పి కాల్ కట్ చేయండి.",
  },
  words: [
    { en: "not interested", te: "అవసరం లేదు, ఆసక్తి లేదు" },
    { en: "sales call", te: "ఏదైనా అమ్మడానికి వచ్చే ఫోన్ కాల్" },
    { en: "pre-approved", te: "ముందే మంజూరైంది (అని చెప్పే ఆఫర్)" },
    { en: "end the call", te: "కాల్ కట్ చేయడం" },
    { en: "Do Not Disturb", te: "అమ్మకాల కాల్స్ ఆపే ఫోన్ సర్వీస్" },
  ],
  grammar: ["politeness-softening", "present-perfect", "imperatives", "going-to"],
  topics: ["phone", "money", "bank"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Short, polite, and done", te: "చిన్నగా, మర్యాదగా, అంతే" },
      body: {
        en: "A sales caller needs no reason from you. Say no politely once. If they push, say it once more, then say goodbye and end the call.",
        te: "సేల్స్ కాల్‌కి మీరు కారణం చెప్పక్కర్లేదు. ఒకసారి మర్యాదగా వద్దనండి; మళ్ళీ బలవంతం చేస్తే ఇంకోసారి చెప్పి, Goodbye అని కాల్ కట్ చేయండి.",
      },
      bridge: {
        te: ["వద్దండీ, థ్యాంక్స్.", "నాకు", "అవసరం లేదు"],
        en: [
          { text: "No, thank you.", role: "what" },
          { text: "I'm", role: "who" },
          { text: "not interested.", role: "action" },
        ],
      },
      examples: [
        { en: "No, thank you. I'm not interested.", te: "వద్దండీ, థ్యాంక్స్. నాకు అవసరం లేదు." },
        { en: "Please remove my number from your list.", te: "మీ లిస్ట్‌లో నుంచి నా నంబర్ తీసేయండి." },
        { en: "I've already said no. Goodbye.", te: "ఇందాకే వద్దని చెప్పాను. ఉంటాను." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "A sales call, step by step", te: "సేల్స్ కాల్‌లో ఒక్కో అడుగు" },
      items: [
        {
          form: "First: No, thank you.",
          useFor: { en: "Say no politely, with no long reasons.", te: "పెద్ద కారణాలు లేకుండా, మర్యాదగా వద్దనండి." },
          example: { en: "No, thank you. I'm not interested.", te: "వద్దండీ, థ్యాంక్స్. నాకు అవసరం లేదు." },
        },
        {
          form: "Again: I've already said no.",
          useFor: { en: "They push again, so say it one more time.", te: "మళ్ళీ బలవంతం చేస్తే, ఇంకొక్కసారి చెప్పండి." },
          example: { en: "I've already said no. Goodbye.", te: "ఇందాకే వద్దని చెప్పాను. ఉంటాను." },
        },
        {
          form: "Then: Goodbye.",
          useFor: { en: "End the call. You don't have to wait for them.", te: "కాల్ కట్ చేయండి. వాళ్ళ కోసం ఆగక్కర్లేదు." },
          example: { en: "I'm going to end the call now. Goodbye.", te: "ఇప్పుడు కాల్ కట్ చేస్తున్నాను. ఉంటాను." },
        },
        {
          form: "Never: OTP, PIN, card number",
          useFor: { en: "Whoever calls, never share these. A bank never asks for them.", te: "ఎవరు ఫోన్ చేసినా ఇవి ఎప్పుడూ చెప్పకండి. బ్యాంక్ ఎప్పుడూ ఇవి అడగదు." },
          example: { en: "I never share my OTP or PIN on the phone.", te: "ఫోన్‌లో నా OTP గానీ PIN గానీ ఎప్పుడూ చెప్పను." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      wrong: "No, thank you. I'm not interesting.",
      right: "No, thank you. I'm not interested.",
      why: {
        en: "Interested is how you feel, and interesting is what a thing is like; Telugu ఆసక్తి covers both.",
        te: "interested అంటే మీకు ఎలా అనిపిస్తుందో, interesting అంటే ఆ విషయం ఎలా ఉందో; తెలుగులో రెండింటికీ 'ఆసక్తి' ఒక్కటే.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      wrong: "Why are you disturbing me? Don't you have any other work?",
      right: "No, thank you. I'm not interested. Goodbye.",
      why: {
        en: "The caller is doing a job. You don't need to get angry; a short, firm no works better.",
        te: "ఫోన్ చేసినవాళ్ళు వాళ్ళ ఉద్యోగం చేస్తున్నారు. కోపం అక్కర్లేదు; చిన్నగా, గట్టిగా 'వద్దు' అంటే చాలు.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "state-ing",
      prompt: {
        en: "A caller offers you a credit card. You already have one. Tell her.",
        te: "ఫోన్‌లో ఒకావిడ క్రెడిట్ కార్డ్ ఇస్తామంటున్నారు. మీ దగ్గర ఇప్పటికే ఒకటి ఉంది. ఆవిడకి చెప్పండి.",
      },
      options: [
        "Thank you, but I already have a credit card.",
        "Thank you, but I am already having a credit card.",
        "Thank you, but I already have credit card.",
      ],
      answer: 0,
      why: {
        en: "Have for owning is a state, so no -ing; and one card needs a before it.",
        te: "సొంతంగా ఉండటాన్ని చెప్పే have ఒక స్థితి, అందుకే -ing రాదు; ఒక కార్డ్ కాబట్టి ముందు a కావాలి.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      fixIt: "negative-answer",
      sentence: "Caller: So you're not interested? You: ___, I'm not. Goodbye.",
      te: "కాలర్: అంటే మీకు అవసరం లేదా? మీరు: లేదండీ. ఉంటాను.",
      options: ["No", "Yes", "Not"],
      answer: 0,
      why: {
        en: "You are not interested, so say No; Telugu అవును agrees with the question, but English tells the fact.",
        te: "మీకు ఆసక్తి లేదు, అందుకే No; తెలుగు 'అవును' ప్రశ్నతో ఒప్పుకుంటుంది, ఇంగ్లీష్ జరిగేదాన్ని చెప్తుంది.",
      },
    },
    {
      id: "p3",
      type: "readIt",
      kind: "message",
      heading: "VM-EZLOAN",
      lines: [
        "Congratulations! You have a PRE-APPROVED loan of 5 lakh!",
        "No documents needed. Money in your account in 10 minutes.",
        "Offer ends tonight. Click here now to get it.",
      ],
      prompt: { en: "This SMS came from a number you don't know. What is the safest thing to do?", te: "తెలియని నంబర్ నుంచి ఈ SMS వచ్చింది. అన్నిటికంటే సురక్షితమైన పని ఏంటి?" },
      options: [
        "Delete it. If I need a loan, I'll ask at my bank.",
        "Click the link quickly before the offer ends.",
        "Reply with my bank details to get the money.",
      ],
      answer: 0,
      why: {
        en: "Messages like this push you to click fast. Don't open the link; for a real loan, go to your own branch.",
        te: "ఇలాంటి మెసేజ్‌లు తొందరగా క్లిక్ చేయమని తొందర పెడతాయి. లింక్ తెరవకండి; నిజంగా లోన్ కావాలంటే మీ బ్రాంచ్‌కే వెళ్ళండి.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "preposition",
      sentence: "Please remove my number in your list.",
      wrongIndex: 4,
      fix: "Please remove my number from your list.",
      why: {
        en: "You take a thing out of a list, so English uses from; Telugu లిస్ట్‌లో makes us say in.",
        te: "లిస్ట్‌లో నుంచి బయటికి తీస్తాం, అందుకే from; తెలుగు 'లిస్ట్‌లో' వల్ల in అనేస్తాం.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      situation: {
        en: "A caller is offering you a loan. You have said no once, but she goes on. Say it again and close the call.",
        te: "ఒకావిడ ఫోన్‌లో లోన్ ఇస్తామంటున్నారు. మీరు ఒకసారి వద్దన్నారు, కానీ ఆవిడ ఆపట్లేదు. మళ్ళీ చెప్పి కాల్ ముగించండి.",
      },
      expected: ["I've already said no. Goodbye.", "No, thank you. I'm not interested. Goodbye.", "I've already said no. I'm going to end the call now."],
      options: ["I've already said no. Goodbye.", "I've already say no. Goodbye.", "Okay, maybe later. Call me tomorrow."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "plural",
      situation: {
        en: "The same sales company has called you three times today. Tell the caller, and ask them to stop.",
        te: "ఒకే సేల్స్ కంపెనీ నుంచి ఈ రోజు మూడుసార్లు ఫోన్ వచ్చింది. ఫోన్ చేసినవారికి చెప్పి, ఆపమని అడగండి.",
      },
      expected: [
        "You have called me three times today. Please stop.",
        "This is the third call today. Please stop calling.",
        "You've called three times today. Please don't call again.",
      ],
      options: [
        "You have called me three times today. Please stop.",
        "You have called me three time today. Please stop.",
        "You are calling me three times today. Please stop.",
      ],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "A sales call that won't stop", te: "ఆగని సేల్స్ కాల్" },
    scene: {
      en: "Your phone rings during lunch. It is a woman selling credit cards.",
      te: "మీరు భోజనం చేస్తుండగా ఫోన్ మోగింది. క్రెడిట్ కార్డులు అమ్మే ఒకావిడ ఫోన్ చేశారు.",
    },
    partner: { en: "Anitha (a sales caller)", te: "అనిత (సేల్స్ కాల్ చేసినవారు)" },
    skills: [
      { id: "firm", label: { en: "Saying no firmly", te: "గట్టిగా వద్దనడం" } },
      { id: "polite", label: { en: "Staying polite", te: "మర్యాద తప్పకుండా ఉండటం" } },
    ],
    turns: [
      {
        partner: "Good afternoon! I'm calling from Star Bank. You have a special credit card offer today!",
        te: "గుడ్ ఆఫ్టర్‌నూన్! స్టార్ బ్యాంక్ నుంచి ఫోన్ చేస్తున్నాను. ఈ రోజు మీకు ఒక స్పెషల్ క్రెడిట్ కార్డ్ ఆఫర్ ఉంది!",
        hint: { en: "Say no politely, and say you are not interested.", te: "మర్యాదగా వద్దని, మీకు ఆసక్తి లేదని చెప్పండి." },
        replies: [
          { say: "No, thank you. I'm not interested.", good: true, skill: "firm" },
          { say: "No, thank you. I'm not interesting.", good: false, skill: "firm" },
        ],
      },
      {
        partner: "But it's free for life, with lots of rewards! Just give me two minutes.",
        te: "కానీ ఇది జీవితాంతం ఫ్రీ, బోలెడు రివార్డులు! రెండు నిమిషాలు ఇవ్వండి చాలు.",
        hint: { en: "Say no once more, and ask her to take your number off their list.", te: "ఇంకోసారి వద్దని చెప్పి, వాళ్ళ లిస్ట్ నుంచి మీ నంబర్ తీసేయమని అడగండి." },
        replies: [
          { say: "I'm not interested. Please remove my number from your list.", good: true, skill: "firm" },
          {
            say: "Are you deaf? I said no! Don't you understand?",
            good: false,
            skill: "polite",
            react: { en: "Sorry! I'm only doing my job.", te: "సారీ అండీ! నా ఉద్యోగం నేను చేస్తున్నాను, అంతే." },
          },
        ],
      },
      {
        partner: "Okay. Can I just check your date of birth and card number for our records?",
        te: "సరే. మా రికార్డుల కోసం మీ పుట్టిన తేదీ, కార్డ్ నంబర్ ఒక్కసారి చెక్ చేసుకోవచ్చా?",
        hint: { en: "Refuse to give any details. Say you never share them on calls.", te: "ఏ వివరాలూ ఇవ్వకండి. కాల్స్‌లో ఎప్పుడూ చెప్పరని చెప్పండి." },
        replies: [
          { say: "No. I never share my details on the phone.", good: true, skill: "firm" },
          {
            say: "My birthday is fifth March. But I'm still not interested.",
            good: false,
            skill: "firm",
            react: { en: "Thank you! And your card number, please?", te: "థ్యాంక్స్! ఇప్పుడు మీ కార్డ్ నంబర్ చెప్పండి?" },
          },
        ],
      },
      {
        partner: "Please, just one more minute. It's a very good offer.",
        te: "ప్లీజ్, ఇంకొక్క నిమిషం. చాలా మంచి ఆఫర్.",
        hint: { en: "Don't argue. Say you have answered already, say goodbye, and end the call.", te: "వాదించకండి. ఇందాకే చెప్పానని చెప్పి, Goodbye అని కాల్ కట్ చేయండి." },
        replies: [
          { say: "I've already said no. Goodbye.", good: true, skill: "firm" },
          { say: "Okay, okay. Tell me more about the offer.", good: false, skill: "firm" },
        ],
      },
    ],
  },
};
