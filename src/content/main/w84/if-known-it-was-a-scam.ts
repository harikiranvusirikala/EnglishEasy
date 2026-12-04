import type { Lesson } from "../../types";

/** Week 84, Day 2 (CURRICULUM §6): I wouldn't have + the third form, about a scam — If I had known it was a scam, I wouldn't have clicked the link. */
export const day: Lesson = {
  id: "if-known-it-was-a-scam",
  kind: "lesson",
  title: { en: "If I Had Known It Was a Scam", te: "మోసం అని తెలిసుంటే" },
  subtitle: "I wouldn't have clicked the link",
  summary: {
    en: "Talk kindly about a scam: If I had known it was a scam, I wouldn't have clicked the link.",
    te: "మోసం జరిగాక దాని గురించి మర్యాదగా మాట్లాడటం నేర్చుకుందాం: If I had known it was a scam, I wouldn't have clicked the link.",
  },
  seo: {
    title: "Talking About a Scam in English for Telugu Speakers",
    description:
      "Say If I had known it was a scam, I wouldn't have clicked the link, and report a fraud at the bank. Simple lessons for Telugu speakers.",
  },
  pattern: [
    { text: "If I had known it was a scam,", role: "when" },
    { text: "I", role: "who" },
    { text: "wouldn't have clicked", role: "action" },
    { text: "the link.", role: "what" },
  ],
  core: [
    { en: "If I had known it was a scam, I wouldn't have clicked the link.", te: "అది మోసం అని ముందే తెలిసుంటే, ఆ link నొక్కను కదా.", extra: ["click"] },
    { en: "If I had known, I wouldn't have shared the OTP.", te: "ముందే తెలిసుంటే, OTP చెప్పను కదా.", extra: ["share"] },
    { en: "Mohan wouldn't have lost the money if he hadn't shared the OTP.", te: "మోహన్ గారు OTP చెప్పకపోయుంటే, డబ్బులు పోయేవి కావు.", extra: ["didn't"] },
    { en: "It wasn't your fault. These fraudsters are very clever.", te: "అది మీ తప్పు కాదు. ఈ మోసగాళ్ళు చాలా తెలివిగా మాట్లాడతారు.", extra: ["fraudster"] },
    { en: "Call one nine three zero and report it at once.", te: "వెంటనే 1930 కి ఫోన్ చేసి ఫిర్యాదు చేయండి.", extra: ["on"] },
    { en: "Please freeze my account. Someone has taken money from it.", te: "దయచేసి నా account freeze చేయండి. ఎవరో అందులోంచి డబ్బులు తీసేశారు.", extra: ["froze"] },
    { en: "If I had known, I would have called the bank first.", te: "ముందే తెలిసుంటే, ముందు బ్యాంక్‌కే ఫోన్ చేస్తాను కదా.", extra: ["call"] },
  ],
  key: [0, 2, 3, 4],
  tryToday: {
    en: "Tell one friend or neighbour today: Banks never ask for your OTP. If you lose money to a fraud, call one nine three zero at once.",
    te: "ఈ రోజు ఒక స్నేహితులకో పక్కింటివారికో చెప్పండి: బ్యాంకులు ఎప్పుడూ OTP అడగవు. మోసంలో డబ్బులు పోతే, వెంటనే 1930 కి ఫోన్ చేయాలి.",
  },
  words: [
    { en: "fraudster", te: "మోసగాడు, మోసం చేసేవాళ్ళు" },
    { en: "cyber crime", te: "సైబర్ నేరం (ఫోన్, ఇంటర్నెట్ మోసాలు)" },
    { en: "click", te: "link మీద నొక్కడం, click చేయడం" },
    { en: "freeze", te: "account ని ఆపేయడం, freeze చేయడం" },
    { en: "trap", te: "వల, ఉచ్చు" },
  ],
  grammar: ["conditionals", "past-perfect", "present-perfect"],
  topics: ["money", "bank", "phone", "technology"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "I wouldn't have …", te: "'చేయను కదా' → I wouldn't have" },
      body: {
        en: "I wouldn't have clicked means you did click, because you didn't know. Telugu says తెలిసుంటే, నొక్కను కదా.",
        te: "I wouldn't have clicked అంటే నిజానికి నొక్కాం, తెలీక. తెలుగులో 'తెలిసుంటే, నొక్కను కదా' అన్నట్టు.",
      },
      bridge: {
        te: ["మోసం అని తెలిసుంటే,", "ఆ link", "నొక్కను కదా"],
        en: [
          { text: "If I had known it was a scam,", role: "when" },
          { text: "I", role: "who" },
          { text: "wouldn't have clicked", role: "action" },
          { text: "the link.", role: "what" },
        ],
      },
      examples: [
        { en: "If I had known it was a scam, I wouldn't have clicked the link.", te: "అది మోసం అని ముందే తెలిసుంటే, ఆ link నొక్కను కదా." },
        { en: "Mohan wouldn't have lost the money if he hadn't shared the OTP.", te: "మోహన్ గారు OTP చెప్పకపోయుంటే, డబ్బులు పోయేవి కావు." },
        { en: "If I had known, I would have called the bank first.", te: "ముందే తెలిసుంటే, ముందు బ్యాంక్‌కే ఫోన్ చేస్తాను కదా." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Past, advice or promise?", te: "గతమా, సలహానా, మాటిస్తున్నారా?" },
      items: [
        {
          form: "If I had known, I wouldn't have …",
          useFor: { en: "The past: it happened, and you see the mistake now.", te: "గతం: జరిగిపోయింది, తప్పు ఇప్పుడు అర్థమైంది." },
          example: { en: "If I had known it was a scam, I wouldn't have clicked the link.", te: "అది మోసం అని ముందే తెలిసుంటే, ఆ link నొక్కను కదా." },
        },
        {
          form: "If I were you, I wouldn't …",
          useFor: { en: "Advice to someone now.", te: "ఇప్పుడు ఎవరికైనా సలహా." },
          example: { en: "If I were you, I wouldn't open that link.", te: "నేను మీ స్థానంలో ఉంటే, ఆ link తెరవను." },
        },
        {
          form: "I won't … again.",
          useFor: { en: "A promise for next time.", te: "ఇక ముందు కోసం మాట." },
          example: { en: "I won't share my OTP with anyone again.", te: "ఇక ఎప్పుడూ ఎవరికీ OTP చెప్పను." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "he-she-s",
      wrong: "Mohan don't know how the money went.",
      right: "Mohan doesn't know how the money went.",
      why: {
        en: "One person, like he, takes doesn't, not don't. Telugu verbs don't change this way.",
        te: "ఒక్కరైతే (he లాగా) don't కాదు, doesn't. తెలుగు verb ఇలా మారదు.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      wrong: "I wouldn't have click the link.",
      right: "I wouldn't have clicked the link.",
      why: {
        en: "After wouldn't have, use the third form of the verb: clicked, shared, lost.",
        te: "wouldn't have తర్వాత verb మూడో రూపం వస్తుంది: clicked, shared, lost.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "Mohan says: If I had known it was a scam, I wouldn't have shared the OTP. What happened?",
        te: "మోహన్ గారు If I had known it was a scam, I wouldn't have shared the OTP అన్నారు. ఏం జరిగింది?",
      },
      options: ["He shared the OTP. He didn't know it was a scam.", "He didn't share the OTP.", "He knew it was a scam."],
      answer: 0,
      why: {
        en: "Wouldn't have shared means he did share it; he sees the scam only now.",
        te: "wouldn't have shared అంటే నిజానికి చెప్పేశారు; మోసం అని ఇప్పుడే అర్థమైంది.",
      },
    },
    {
      id: "p2",
      type: "readIt",
      kind: "message",
      heading: "Bank Alert",
      lines: [
        "Dear customer, beware of fake KYC messages.",
        "We never send links to update your KYC.",
        "We never ask for your OTP, PIN or password.",
        "Do not click unknown links.",
        "Lost money to a fraud? Call 1930 at once.",
      ],
      prompt: { en: "Your bank sent you this SMS. What does the bank never send?", te: "మీ బ్యాంక్ ఈ SMS పంపింది. బ్యాంక్ ఎప్పుడూ ఏం పంపదు?" },
      options: ["Links to update your KYC", "Messages about fraud", "Your account balance"],
      answer: 0,
      why: {
        en: "The second line says the bank never sends KYC links, so a link like that is a trap.",
        te: "రెండో లైన్ ప్రకారం బ్యాంక్ KYC links ఎప్పుడూ పంపదు; అలాంటి link ఒక వల.",
      },
      say: "We never send links to update your KYC.",
    },
    {
      id: "p3",
      type: "fillBlank",
      fixIt: "question",
      sentence: "___ do now? Someone has taken money from my account.",
      te: "ఇప్పుడు నేను ఏం చేయాలి? ఎవరో నా account నుంచి డబ్బులు తీసేశారు.",
      options: ["What should I", "What I should", "What I can"],
      answer: 0,
      why: {
        en: "In a question, should comes before I. Telugu word order makes people say What I should.",
        te: "ప్రశ్నలో should, I కంటే ముందు వస్తుంది. తెలుగు వరుస వల్ల What I should అనేస్తాం.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "preposition",
      sentence: "Please call on one nine three zero at once.",
      wrongIndex: 2,
      fix: "Please call one nine three zero at once.",
      why: {
        en: "You call a number with no word after call. Telugu కి makes people add on.",
        te: "call తర్వాత నేరుగా నంబర్ వస్తుంది, మధ్యలో ఏ పదం రాదు. తెలుగు 'కి' వల్ల on చేరుస్తాం.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "he-she-s",
      situation: {
        en: "At the bank, tell the officer that your neighbour Mohan doesn't use online banking much.",
        te: "బ్యాంక్‌లో, మీ పక్కింటి మోహన్ గారు online banking ఎక్కువగా వాడరని ఆఫీసర్‌కి చెప్పండి.",
      },
      expected: ["Mohan doesn't use online banking much.", "He doesn't use online banking much.", "He doesn't use it much."],
      options: ["Mohan doesn't use online banking much.", "Mohan don't use online banking much.", "Mohan doesn't uses online banking much."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "plural",
      situation: {
        en: "A friend paid a fee for a fake prize and feels ashamed. Tell her kindly it wasn't her fault.",
        te: "ఒక స్నేహితురాలు నకిలీ బహుమతి కోసం ఫీజు కట్టి, సిగ్గుపడుతున్నారు. అది ఆవిడ తప్పు కాదని మృదువుగా చెప్పండి.",
      },
      expected: ["It wasn't your fault. These fraudsters are very clever.", "It wasn't your fault.", "Don't blame yourself. It wasn't your fault."],
      options: [
        "It wasn't your fault. These fraudsters are very clever.",
        "You should have known. Everyone knows these tricks.",
        "It wasn't your fault. These fraudster are very clever.",
      ],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Reporting a UPI fraud", te: "UPI మోసం గురించి ఫిర్యాదు" },
    scene: {
      en: "Your neighbour Mohan lost money in a UPI fraud this morning. He is upset, so you go with him to the bank and talk to the officer, Rani.",
      te: "మీ పక్కింటి మోహన్ గారు ఈ పొద్దున UPI మోసంలో డబ్బులు పోగొట్టుకున్నారు. ఆయన బాధలో ఉన్నారు, అందుకే ఆయనతో బ్యాంక్‌కి వెళ్ళి ఆఫీసర్ రాణి గారితో మాట్లాడుతున్నారు.",
    },
    partner: { en: "Rani (a bank officer)", te: "రాణి (బ్యాంక్ ఆఫీసర్)" },
    skills: [
      { id: "report", label: { en: "Explaining what happened", te: "జరిగింది చెప్పడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Good morning. How can I help you?",
        te: "గుడ్ మార్నింగ్. చెప్పండి, ఏం సహాయం కావాలి?",
        hint: { en: "Say your neighbour lost money in a UPI fraud this morning.", te: "మీ పక్కింటివారు ఈ పొద్దున UPI మోసంలో డబ్బులు పోగొట్టుకున్నారని చెప్పండి." },
        replies: [
          { say: "Good morning. My neighbour Mohan lost money in a UPI fraud this morning.", good: true, skill: "report" },
          { say: "Good morning. My neighbour Mohan lost money in UPI fraud this morning.", good: false, skill: "report", fixIt: "article" },
        ],
      },
      {
        partner: "I'm sorry to hear that. What happened exactly?",
        te: "అయ్యో, విని బాధగా ఉంది. అసలు ఏం జరిగింది?",
        hint: { en: "Explain that a caller said he was from the bank and asked for the OTP.", te: "ఒకరు బ్యాంక్ నుంచి అని ఫోన్ చేసి OTP అడిగారని వివరించండి." },
        replies: [
          { say: "A man called and said he was from the bank. He asked for the OTP.", good: true, skill: "report" },
          {
            say: "Mohan was very foolish. He gave the OTP to a stranger.",
            good: false,
            skill: "polite",
            react: { en: "Please don't say that. It can happen to anyone.", te: "అలా అనకండి. ఇది ఎవరికైనా జరగొచ్చు." },
          },
        ],
      },
      {
        partner: "Many careful people fall into this trap. He didn't share his PIN, did he?",
        te: "చాలా జాగ్రత్తగా ఉండేవాళ్ళు కూడా ఈ వలలో పడతారు. ఆయన PIN మాత్రం చెప్పలేదు కదా?",
        hint: { en: "Answer her question about the PIN, and say what he did give.", te: "PIN గురించి ఆవిడ అడిగినదానికి జవాబు చెప్పి, ఆయన ఏం చెప్పారో చెప్పండి." },
        replies: [
          { say: "No, he didn't. He shared only the OTP.", good: true, skill: "report" },
          {
            say: "Yes, he didn't. He shared only the OTP.",
            good: false,
            skill: "report",
            fixIt: "negative-answer",
            react: { en: "Sorry? Yes or no? Did he share it?", te: "సారీ? అవునా, కాదా? చెప్పారా?" },
          },
        ],
      },
      {
        partner: "Good. We'll freeze the account now. Please also call the cyber crime helpline, one nine three zero.",
        te: "సరే. ఇప్పుడే account freeze చేస్తాం. సైబర్ నేరాల helpline 1930 కి కూడా ఫోన్ చేయండి.",
        hint: { en: "Thank her, and say you will call that number today.", te: "ఆవిడకి థ్యాంక్స్ చెప్పి, ఈ రోజే ఆ నంబర్‌కి ఫోన్ చేస్తామని చెప్పండి." },
        replies: [
          { say: "Thank you so much. We'll call one nine three zero today.", good: true, skill: "polite" },
          { say: "Thank you. Kindly do the needful.", good: false, skill: "polite", fixIt: "indian-english" },
        ],
      },
    ],
  },
};
