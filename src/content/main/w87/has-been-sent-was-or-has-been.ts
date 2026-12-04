import type { Lesson } from "../../types";

/** Week 87, Day 4 (CURRICULUM §6): past simple passive with a time vs present perfect passive for news — The cheque was deposited on Monday. Has the amount been credited yet? */
export const day: Lesson = {
  id: "has-been-sent-was-or-has-been",
  kind: "lesson",
  title: { en: "Was Sent or Has Been Sent?", te: "ఎప్పుడు పంపారు, పంపారా?" },
  subtitle: "was deposited on Monday, has been credited",
  summary: {
    en: "Choose was with a time and has been for news: The cheque was deposited on Monday. Has the amount been credited yet?",
    te: "సమయం చెప్తే was, వార్త మాత్రమే అయితే has been: The cheque was deposited on Monday. Has the amount been credited yet?",
  },
  seo: {
    title: "Was Sent or Has Been Sent in English for Telugu Speakers",
    description:
      "Say The cheque was deposited on Monday and Has the amount been credited yet? Simple lessons for Telugu speakers on was and has been.",
  },
  pattern: [
    { text: "The cheque", role: "who" },
    { text: "was deposited", role: "action" },
    { text: "on Monday", role: "when" },
  ],
  core: [
    { en: "The cheque was deposited on Monday.", te: "చెక్కు సోమవారం డిపాజిట్ అయింది.", extra: ["has"] },
    { en: "Has the amount been credited yet?", te: "డబ్బు ఇంకా ఖాతాలో పడిందా?", extra: ["was"] },
    { en: "The refund was processed on the fifth.", te: "రీఫండ్ ఐదో తేదీన process చేశారు.", extra: ["has"] },
    { en: "The money was deducted from my account last Tuesday.", te: "పోయిన మంగళవారం నా ఖాతా నుంచి డబ్బులు కట్ అయ్యాయి.", extra: ["in"] },
    { en: "The amount has been reversed to your account.", te: "ఆ డబ్బు మీ ఖాతాలోకి తిరిగి వచ్చేసింది.", extra: ["was"] },
    { en: "The cheque was cleared yesterday, so the money has come.", te: "నిన్న చెక్కు clear అయింది, అందుకే డబ్బులు వచ్చేశాయి.", extra: ["has"] },
    { en: "When was the payment made?", te: "payment ఎప్పుడు చేశారు?", extra: ["did"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Look at a bank SMS or your passbook. Say one thing that was done on a day, and one thing that has been done.",
    te: "ఒక బ్యాంక్ SMS లేదా పాస్‌బుక్ చూడండి. ఒక రోజున జరిగిన ఒక పనిని was తో, అయిపోయిన ఒక పనిని has been తో చెప్పండి.",
  },
  words: [
    { en: "cheque", te: "చెక్కు" },
    { en: "cleared", te: "చెక్కు డబ్బు ఖాతాలో పడింది" },
    { en: "reversed", te: "డబ్బు తిరిగి ఖాతాలోకి వచ్చింది" },
    { en: "transferred", te: "ఒక ఖాతా నుంచి ఇంకో ఖాతాకి పంపారు" },
    { en: "failed transaction", te: "fail అయిన payment" },
  ],
  grammar: ["passive-voice", "past-simple", "present-perfect"],
  topics: ["bank", "money"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "A time? Use was. News? Use has been.", te: "సమయం ఉంటే was, వార్తకి has been" },
      body: {
        en: "With a time like on Monday or yesterday, use was or were: It was sent on Monday. For news with no time, use has been: It has been sent.",
        te: "on Monday, yesterday లాంటి సమయం చెప్తే was లేదా were: It was sent on Monday. సమయం లేకుండా వార్త మాత్రమే అయితే has been: It has been sent.",
      },
      bridge: {
        te: ["చెక్కు", "సోమవారం", "డిపాజిట్ అయింది"],
        en: [
          { text: "The cheque", role: "who" },
          { text: "was deposited", role: "action" },
          { text: "on Monday", role: "when" },
        ],
      },
      examples: [
        { en: "The cheque was deposited on Monday.", te: "చెక్కు సోమవారం డిపాజిట్ అయింది." },
        { en: "Has the amount been credited yet?", te: "డబ్బు ఇంకా ఖాతాలో పడిందా?" },
        { en: "The cheque was cleared yesterday, so the money has come.", te: "నిన్న చెక్కు clear అయింది, అందుకే డబ్బులు వచ్చేశాయి." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "was or has been?", te: "was ఆ, has been ఆ?" },
      items: [
        {
          form: "It was deducted last Tuesday.",
          useFor: { en: "A finished time: yesterday, on Monday, last week.", te: "అయిపోయిన సమయం: yesterday, on Monday, last week." },
          example: { en: "The money was deducted from my account last Tuesday.", te: "పోయిన మంగళవారం నా ఖాతా నుంచి డబ్బులు కట్ అయ్యాయి." },
        },
        {
          form: "It has been reversed.",
          useFor: { en: "News now, with no time.", te: "ఇప్పటి వార్త, సమయం లేకుండా." },
          example: { en: "The amount has been reversed to your account.", te: "ఆ డబ్బు మీ ఖాతాలోకి తిరిగి వచ్చేసింది." },
        },
        {
          form: "When was it made?",
          useFor: { en: "To ask the time: always was.", te: "ఎప్పుడు అని అడిగితే: ఎప్పుడూ was." },
          example: { en: "When was the payment made?", te: "payment ఎప్పుడు చేశారు?" },
        },
        {
          form: "Has it been … yet?",
          useFor: { en: "To ask if it is done till now.", te: "ఇప్పటివరకు అయిందా అని అడగడానికి." },
          example: { en: "Has the amount been credited yet?", te: "డబ్బు ఇంకా ఖాతాలో పడిందా?" },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      wrong: "The cheque has been deposited on Monday.",
      right: "The cheque was deposited on Monday.",
      why: {
        en: "A finished day like Monday takes was. Has been never goes with a past time.",
        te: "Monday లాంటి అయిపోయిన రోజుకి was. has been గతంలోని సమయంతో ఎప్పుడూ రాదు.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "indian-english",
      wrong: "Please revert back about my refund.",
      right: "Please get back to me about my refund.",
      why: {
        en: "Revert back is office English that others find odd. Say get back to me instead.",
        te: "revert back అనేది మన ఆఫీసుల్లో మాత్రమే వాడే మాట, బయటివాళ్ళకి వింతగా ఉంటుంది. get back to me అనండి.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "Your friend asks when you put the cheque in the bank. It was on Monday.",
        te: "చెక్కు బ్యాంక్‌లో ఎప్పుడు వేశారని మీ స్నేహితులు అడిగారు. సోమవారం వేశారు.",
      },
      options: ["It was deposited on Monday.", "It has been deposited on Monday.", "It deposited on Monday."],
      answer: 0,
      why: {
        en: "On Monday is a finished time, so use was; has been is for news with no time.",
        te: "on Monday అయిపోయిన సమయం, అందుకే was; has been సమయం లేని వార్తకి.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "The amount ___ been credited yet.",
      te: "డబ్బు ఇంకా ఖాతాలో పడలేదు.",
      options: ["hasn't", "wasn't", "didn't"],
      answer: 0,
      why: {
        en: "Yet goes with has or hasn't, the news form; was and did need a finished time.",
        te: "yet తో has, hasn't వస్తాయి; was, did కి అయిపోయిన సమయం కావాలి.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "be",
      prompt: {
        en: "Tell the bank officer that your UPI payment failed, but the money left your account.",
        te: "మీ UPI payment fail అయింది, కానీ ఖాతా నుంచి డబ్బులు కట్ అయ్యాయని బ్యాంక్ ఆఫీసర్ గారికి చెప్పండి.",
      },
      options: [
        "My payment failed, but the money was deducted.",
        "My payment failed, but the money deducted.",
        "My payment was failed, but the money was deducted.",
      ],
      answer: 0,
      why: {
        en: "Money doesn't cut itself, so it needs was deducted; failed works alone, with no was.",
        te: "డబ్బు తనంతట తానే కట్ అవ్వదు, అందుకే was deducted; failed కి was అక్కర్లేదు.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "duration",
      sentence: "I am waiting for this refund since last month.",
      wrongIndex: 1,
      fix: "I have been waiting for this refund since last month.",
      why: {
        en: "With since, use have been waiting, not am waiting; Telugu ఎదురుచూస్తున్నాను covers both.",
        te: "since ఉంటే am waiting కాదు, have been waiting; తెలుగులో 'ఎదురుచూస్తున్నాను' రెండింటికీ ఒకటే.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      situation: {
        en: "The bank officer asks when your pension came into your account. It came on the first of the month.",
        te: "మీ పెన్షన్ ఖాతాలో ఎప్పుడు పడిందని బ్యాంక్ ఆఫీసర్ గారు అడిగారు. నెల మొదటి తేదీన పడింది.",
      },
      expected: ["It was credited on the first of the month.", "It was credited on the first.", "On the first of the month."],
      options: [
        "It was credited on the first of the month.",
        "It has been credited on the first of the month.",
        "It was credit on the first of the month.",
      ],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "state-ing",
      situation: {
        en: "The officer asks if you remember the date of the failed transaction. You do: it was the tenth.",
        te: "fail అయిన payment తేదీ గుర్తుందా అని ఆఫీసర్ గారు అడిగారు. గుర్తుంది: పదో తేదీ.",
      },
      expected: ["Yes, I remember. It was on the tenth.", "Yes, it was on the tenth.", "It was the tenth."],
      options: ["Yes, I remember. It was on the tenth.", "Yes, I am remembering. It was on the tenth.", "Yes, I remember. It has been on the tenth."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "A refund that hasn't come", te: "రాని రీఫండ్" },
    scene: {
      en: "A shop says it sent your money back last Thursday, but you can't see it in your account. You go to your bank.",
      te: "పోయిన గురువారం డబ్బులు తిరిగి పంపామని ఒక షాప్ వాళ్ళు చెప్పారు, కానీ ఖాతాలో కనిపించట్లేదు. మీ బ్యాంక్‌కి వెళ్ళారు.",
    },
    partner: { en: "Kumar (a bank officer)", te: "కుమార్ (బ్యాంక్ ఆఫీసర్)" },
    voice: "b",
    skills: [
      { id: "passive", label: { en: "was or has been", te: "was, has been తేడా" } },
      { id: "polite", label: { en: "Staying polite", te: "మర్యాదగా ఉండటం" } },
    ],
    turns: [
      {
        partner: "Good morning. Please sit down. How can I help you?",
        te: "గుడ్ మార్నింగ్. కూర్చోండి. చెప్పండి, ఏం కావాలి?",
        hint: { en: "Greet him, and say a refund has not come into your account.", te: "పలకరించి, ఒక రీఫండ్ మీ ఖాతాలో పడలేదని చెప్పండి." },
        replies: [
          { say: "Good morning. A refund hasn't been credited to my account.", good: true, skill: "passive" },
          { say: "Good morning. A refund didn't been credited to my account.", good: false, skill: "passive" },
        ],
      },
      {
        partner: "I see. When was the refund sent?",
        te: "అలాగా. రీఫండ్ ఎప్పుడు పంపారు?",
        hint: { en: "Tell him on which day the shop sent it.", te: "షాప్ వాళ్ళు ఏ రోజు పంపారో చెప్పండి." },
        replies: [
          { say: "It was transferred last Thursday. The shop told me.", good: true, skill: "passive" },
          { say: "The shop sent it last Thursday.", good: true, skill: "passive" },
          { say: "It has been sent last Thursday.", good: false, skill: "passive" },
        ],
      },
      {
        partner: "Let me check. Yes, it was received, but it hasn't been processed yet.",
        te: "చూస్తాను. అవును, వచ్చింది, కానీ ఇంకా process చేయలేదు.",
        hint: { en: "Ask on which day it will reach your account.", te: "అది ఏ రోజు మీ ఖాతాలో పడుతుందో అడగండి." },
        replies: [
          { say: "When will it be credited, please?", good: true, skill: "passive" },
          {
            say: "This bank is always so slow!",
            good: false,
            skill: "polite",
            react: { en: "I'm sorry for the delay. I'll do my best.", te: "ఆలస్యానికి సారీ అండీ. నా వంతు ప్రయత్నం చేస్తాను." },
          },
        ],
      },
      {
        partner: "It will be credited by tomorrow evening. You'll get an SMS.",
        te: "రేపు సాయంత్రానికి ఖాతాలో పడుతుంది. మీకు SMS వస్తుంది.",
        hint: { en: "Thank him, and say you will check your account tomorrow.", te: "థాంక్స్ చెప్పి, రేపు ఖాతా చూసుకుంటానని చెప్పండి." },
        replies: [
          { say: "Thank you. I'll check my account tomorrow.", good: true, skill: "polite" },
          { say: "Thank you. I'll check my account on tomorrow.", good: false, skill: "polite", fixIt: "preposition" },
        ],
      },
    ],
  },
};
