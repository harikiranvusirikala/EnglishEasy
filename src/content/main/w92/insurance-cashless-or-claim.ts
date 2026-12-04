import type { Lesson } from "../../types";

/** Week 92, Day 4 (CURRICULUM §6): cashless (the insurer pays the hospital) or reimbursement (you pay, then claim) — With cashless, the bill is paid directly by the insurance company. */
export const day: Lesson = {
  id: "insurance-cashless-or-claim",
  kind: "lesson",
  title: { en: "Cashless or Claim Later?", te: "క్యాష్‌లెస్ ఆ, తర్వాత క్లెయిమా?" },
  subtitle: "cashless or reimbursement",
  summary: {
    en: "Learn the two ways insurance pays: With cashless, the bill is paid directly by the insurance company. If it's not a network hospital, you pay first and claim later.",
    te: "insurance డబ్బు కట్టే రెండు దారులు నేర్చుకుందాం: With cashless, the bill is paid directly by the insurance company. If it's not a network hospital, you pay first and claim later.",
  },
  seo: {
    title: "Cashless or Reimbursement Claims in English for Telugu Speakers",
    description:
      "Say With cashless, the bill is paid by the insurance company, and You pay first and claim later. Simple lessons for Telugu speakers.",
  },
  pattern: [
    { text: "If it's not a network hospital,", role: "when" },
    { text: "you", role: "who" },
    { text: "pay first", role: "action" },
    { text: "and claim later.", role: "what" },
  ],
  core: [
    { en: "Is this a network hospital?", te: "ఇది network hospital ఆ?", extra: ["an"] },
    { en: "With cashless, the bill is paid directly by the insurance company.", te: "cashless అయితే, bill ని insurance company నేరుగా కడుతుంది.", extra: ["pays"] },
    { en: "If it's not a network hospital, you pay first and claim later.", te: "network hospital కాకపోతే, ముందు మీరు కట్టి, తర్వాత claim చేయాలి.", extra: ["will"] },
    { en: "Where is the insurance desk, please?", te: "insurance desk ఎక్కడ ఉందండీ?", extra: ["Which"] },
    { en: "The hospital sends the papers to the insurance company.", te: "ఆసుపత్రివాళ్ళే పేపర్లు insurance company కి పంపిస్తారు.", extra: ["send"] },
    { en: "Reimbursement takes longer, because the company checks every bill.", te: "reimbursement కి ఎక్కువ టైమ్ పడుతుంది, ఎందుకంటే company ప్రతి bill చూస్తుంది.", extra: ["check"] },
    { en: "Cashless is easier, as long as the approval comes in time.", te: "approval టైమ్‌కి వస్తే చాలు, cashless తేలిక.", extra: ["will"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Next time you pass a big hospital, look for a board that says cashless or insurance desk. Or ask a friend which hospital near you is a network hospital.",
    te: "ఈసారి ఏదైనా పెద్ద ఆసుపత్రి దగ్గర నుంచి వెళ్ళేటప్పుడు cashless లేదా insurance desk అని ఉన్న board చూడండి. లేదా మీ దగ్గర్లో ఏది network hospital అని స్నేహితులని అడగండి.",
  },
  words: [
    { en: "cashless", te: "మీరు డబ్బు కట్టనవసరం లేకుండా, క్యాష్‌లెస్" },
    { en: "reimbursement", te: "ముందు కట్టిన డబ్బు తిరిగి రావడం" },
    { en: "network hospital", te: "insurance తో ఒప్పందం ఉన్న ఆసుపత్రి" },
    { en: "insurance desk", te: "ఆసుపత్రిలో insurance పనులు చూసే కౌంటర్" },
    { en: "insurance company", te: "బీమా కంపెనీ" },
  ],
  grammar: ["conditionals", "passive-voice", "connectors"],
  topics: ["health", "money", "offices"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Two ways insurance pays", te: "insurance కట్టే రెండు దారులు" },
      body: {
        en: "Cashless: the company pays the hospital for you. Reimbursement: you pay first, then send the bills and get the money back.",
        te: "cashless: మీ తరపున company నేరుగా ఆసుపత్రికి కడుతుంది. reimbursement: ముందు మీరు కట్టి, తర్వాత bills పంపి డబ్బు తిరిగి తీసుకుంటారు.",
      },
      bridge: {
        te: ["network hospital కాకపోతే,", "ముందు మీరు కట్టి,", "తర్వాత claim చేయాలి"],
        en: [
          { text: "If it's not a network hospital,", role: "when" },
          { text: "you", role: "who" },
          { text: "pay first", role: "action" },
          { text: "and claim later.", role: "what" },
        ],
      },
      examples: [
        { en: "With cashless, the bill is paid directly by the insurance company.", te: "cashless అయితే, bill ని insurance company నేరుగా కడుతుంది." },
        { en: "If it's not a network hospital, you pay first and claim later.", te: "network hospital కాకపోతే, ముందు మీరు కట్టి, తర్వాత claim చేయాలి." },
        { en: "Reimbursement takes longer, because the company checks every bill.", te: "reimbursement కి ఎక్కువ టైమ్ పడుతుంది, ఎందుకంటే company ప్రతి bill చూస్తుంది." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Cashless or claim later?", te: "cashless ఆ, తర్వాత claim ఆ?" },
      items: [
        {
          form: "cashless",
          useFor: { en: "At a network hospital: the company pays the hospital.", te: "network hospital లో: company నేరుగా ఆసుపత్రికి కడుతుంది." },
          example: { en: "With cashless, the bill is paid directly by the insurance company.", te: "cashless అయితే, bill ని insurance company నేరుగా కడుతుంది." },
        },
        {
          form: "reimbursement",
          useFor: { en: "At any other hospital: you pay, then claim.", te: "వేరే ఏ ఆసుపత్రిలో అయినా: మీరు కట్టి, తర్వాత claim." },
          example: { en: "If it's not a network hospital, you pay first and claim later.", te: "network hospital కాకపోతే, ముందు మీరు కట్టి, తర్వాత claim చేయాలి." },
        },
        {
          form: "is paid by …",
          useFor: { en: "When the bill matters more, and you add who pays.", te: "bill ముఖ్యం అయినప్పుడు, ఎవరు కడతారో చివర చెప్పడానికి." },
          example: { en: "The bill was paid by the insurance company.", te: "bill ని insurance company కట్టింది." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "article",
      wrong: "Is this network hospital?",
      right: "Is this a network hospital?",
      why: {
        en: "One hospital needs a before it; the Telugu question has no such word.",
        te: "ఒక్క hospital కాబట్టి ముందు a కావాలి; తెలుగు ప్రశ్నలో అలాంటి పదం ఉండదు.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "preposition",
      wrong: "The bill is paid from the insurance company.",
      right: "The bill is paid by the insurance company.",
      why: {
        en: "After is paid, the one who pays comes after by; the Telugu నుంచి makes people say from.",
        te: "is paid తర్వాత కట్టేవారి ముందు by రావాలి; తెలుగు 'నుంచి' వల్ల from అనేస్తాం.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "question",
      prompt: {
        en: "You are at a big hospital in Vijayawada. Ask the desk if they have cashless here.",
        te: "మీరు విజయవాడలో ఒక పెద్ద ఆసుపత్రిలో ఉన్నారు. ఇక్కడ cashless ఉందా అని desk లో అడగండి.",
      },
      options: ["Do you have cashless here?", "Does you have cashless here?", "Are you having cashless here?"],
      answer: 0,
      why: {
        en: "With you, the question starts with do, and have here is not an action, so no -ing.",
        te: "you తో ప్రశ్న do తో మొదలవుతుంది; ఇక్కడ have ఒక పని కాదు, అందుకే -ing రాదు.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      fixIt: "he-she-s",
      sentence: "With cashless, the insurance company ___ the hospital directly.",
      te: "cashless లో insurance company నేరుగా ఆసుపత్రికి కడుతుంది.",
      options: ["pays", "pay", "paying"],
      answer: 0,
      why: {
        en: "One company is like it, so pay takes s; paying alone needs is before it.",
        te: "ఒక్క company (it లాగా), అందుకే pay కి s; paying ఒక్కటే వాడాలంటే ముందు is కావాలి.",
      },
    },
    {
      id: "p3",
      type: "choose",
      prompt: {
        en: "Usha says: My hospital wasn't a network hospital, so I paid the bill myself. What does she have to do now?",
        te: "ఉష గారు My hospital wasn't a network hospital, so I paid the bill myself అన్నారు. ఇప్పుడు ఆవిడ ఏం చేయాలి?",
      },
      options: ["Send her bills and claim the money", "Ask the hospital for cashless", "Pay the insurance company"],
      answer: 0,
      why: {
        en: "At other hospitals you pay first; reimbursement means you send the bills and get your money back.",
        te: "వేరే ఆసుపత్రుల్లో ముందు మీరే కడతారు; reimbursement అంటే bills పంపి డబ్బు తిరిగి తీసుకోవడం.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "plural",
      sentence: "My cousin paid sixty thousand rupee and claimed it later.",
      wrongIndex: 5,
      fix: "My cousin paid sixty thousand rupees and claimed it later.",
      why: {
        en: "After a number above one, rupee needs s, even with thousand or lakh before it.",
        te: "ఒకటి కంటే ఎక్కువ అయితే rupee కి s కావాలి; ముందు thousand, lakh ఉన్నా కూడా.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "negative-answer",
      situation: {
        en: "The clerk at the insurance desk asks: You don't have a health card, do you? You do have one.",
        te: "insurance desk లో clerk గారు You don't have a health card, do you? అని అడిగారు. మీ దగ్గర card ఉంది.",
      },
      expected: ["Yes, I do. Here it is.", "Yes, I do.", "Yes, I have one. Here it is."],
      options: ["Yes, I do. Here it is.", "No, I do. Here it is.", "Yes, I don't. Here it is."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "preposition",
      situation: {
        en: "Your friend Fatima asks how cashless works. Tell her the company pays the hospital directly.",
        te: "cashless ఎలా పనిచేస్తుందని మీ స్నేహితురాలు ఫాతిమా గారు అడిగారు. company నేరుగా ఆసుపత్రికి కడుతుందని చెప్పండి.",
      },
      expected: ["The company pays the hospital directly.", "The insurance company pays the hospital directly.", "The bill is paid by the insurance company."],
      options: ["The company pays the hospital directly.", "The company pays to the hospital directly.", "The company pay the hospital directly."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Which hospital should I choose?", te: "ఏ ఆసుపత్రి ఎంచుకోవాలి?" },
    scene: {
      en: "Your doctor says you need a small operation next month. Your friend Usha used her health insurance last year, so you visit her to ask.",
      te: "వచ్చే నెల మీకు ఒక చిన్న operation కావాలని doctor చెప్పారు. మీ స్నేహితురాలు ఉష గారు పోయిన ఏడాది health insurance వాడారు, అందుకే ఆవిడని అడగడానికి వెళ్ళారు.",
    },
    partner: { en: "Usha (a friend)", te: "ఉష (స్నేహితురాలు)" },
    skills: [
      { id: "insurance", label: { en: "Cashless or claim", te: "cashless ఆ, claim ఆ" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Come in, come in! You said you wanted to ask me something?",
        te: "రండి, రండి! నన్ను ఏదో అడగాలన్నారు కదా?",
        hint: { en: "Say you need an operation, and ask which hospital she went to last year.", te: "మీకు operation కావాలని చెప్పి, పోయిన ఏడాది ఆవిడ ఏ ఆసుపత్రికి వెళ్ళారో అడగండి." },
        replies: [
          { say: "Yes. I need a small operation. Which hospital did you go to last year?", good: true, skill: "insurance" },
          { say: "Yes. I need a small operation. Which hospital you went to last year?", good: false, skill: "insurance", fixIt: "question" },
        ],
      },
      {
        partner: "City Care Hospital. It's a network hospital, so it was cashless.",
        te: "సిటీ కేర్ హాస్పిటల్. అది network hospital, అందుకే cashless అయింది.",
        hint: { en: "Ask who pays the bill with cashless.", te: "cashless లో bill ఎవరు కడతారో అడగండి." },
        replies: [
          { say: "What does cashless mean? Who pays the bill?", good: true, skill: "insurance" },
          { say: "So who pays the bill with cashless?", good: true, skill: "insurance" },
          {
            say: "Cashless? Nothing is free. Hospitals always cheat.",
            good: false,
            skill: "polite",
            react: { en: "Not this one! They looked after me very well.", te: "అదేంటండీ! వాళ్ళు నన్ను చాలా బాగా చూసుకున్నారు." },
          },
        ],
      },
      {
        partner: "The bill is paid directly by the insurance company. I only paid for a few small things.",
        te: "bill ని insurance company నేరుగా కడుతుంది. నేను కొన్ని చిన్న వాటికి మాత్రమే కట్టాను.",
        hint: { en: "Ask about hospitals that are not on the list.", te: "list లో లేని ఆసుపత్రుల గురించి అడగండి." },
        replies: [
          { say: "And if the hospital isn't a network hospital?", good: true, skill: "insurance" },
          { say: "What if the hospital isn't on the list?", good: true, skill: "insurance" },
          { say: "And if the hospital won't be a network hospital?", good: false, skill: "insurance" },
        ],
      },
      {
        partner: "Then you pay first and claim later. It takes longer, so choose a network hospital.",
        te: "అప్పుడు ముందు మీరు కట్టి, తర్వాత claim చేయాలి. దానికి ఎక్కువ టైమ్ పడుతుంది, అందుకే network hospital నే ఎంచుకోండి.",
        hint: { en: "Say you will, and thank her for the advice.", te: "అలాగే అని చెప్పి, సలహాకి థాంక్స్ చెప్పండి." },
        replies: [
          { say: "I will. Thank you, Usha. That's very useful advice.", good: true, skill: "polite" },
          { say: "I will. Thank you, Usha, for all your advices.", good: false, skill: "polite", fixIt: "plural" },
        ],
      },
    ],
  },
};
