import type { Lesson } from "../../types";

/** Week 92, Day 1 (CURRICULUM §6): asking about cover — Is cataract surgery covered under my policy? What does my policy cover? */
export const day: Lesson = {
  id: "insurance-am-i-covered",
  kind: "lesson",
  title: { en: "Am I Covered?", te: "నాకు వర్తిస్తుందా?" },
  subtitle: "Is it covered? What does it cover?",
  summary: {
    en: "Learn to ask what your health policy pays for: Is cataract surgery covered under my policy? The policy covers hospital stays, but not regular check-ups.",
    te: "మీ health policy వేటికి డబ్బు కడుతుందో అడగడం నేర్చుకుందాం: Is cataract surgery covered under my policy? The policy covers hospital stays, but not regular check-ups.",
  },
  seo: {
    title: "Asking About Health Insurance Cover in English for Telugu Speakers",
    description:
      "Ask Is cataract surgery covered under my policy? and What does my policy cover? Simple lessons for Telugu speakers on health insurance.",
  },
  pattern: [
    { text: "Is", role: "action" },
    { text: "cataract surgery", role: "who" },
    { text: "covered", role: "action" },
    { text: "under my policy?", role: "what" },
  ],
  core: [
    { en: "Is cataract surgery covered under my policy?", te: "నా policy కింద cataract surgery కవర్ అవుతుందా?", extra: ["does"] },
    { en: "What does my policy cover?", te: "నా policy వేటిని కవర్ చేస్తుంది?", extra: ["covers"] },
    {
      en: "The policy covers hospital stays, but not regular check-ups.",
      te: "ఈ policy ఆసుపత్రిలో ఉండే ఖర్చుని కవర్ చేస్తుంది, కానీ మామూలు check-up లని కవర్ చేయదు.",
      extra: ["cover"],
    },
    { en: "Are medicines after the operation covered too?", te: "operation తర్వాత మందులు కూడా కవర్ అవుతాయా?", extra: ["Is"] },
    { en: "My policy number is on the health card.", te: "నా policy number health card మీద ఉంది.", extra: ["in"] },
    { en: "Is the room covered too, or only the treatment?", te: "రూమ్ ఖర్చు కూడా కవర్ అవుతుందా, లేక treatment ఒక్కటేనా?", extra: ["are"] },
    { en: "I've had this policy for ten years, but I've never made a claim.", te: "ఈ policy నా దగ్గర పదేళ్ళుగా ఉంది, కానీ ఎప్పుడూ claim చేయలేదు.", extra: ["since"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Find a health card or a scheme card at home, and read its number and the valid till date. If you have none, ask to see a neighbour's.",
    te: "ఇంట్లో ఉన్న health card గానీ scheme card గానీ తీసి, దాని number, valid till తేదీ చదవండి. మీ దగ్గర లేకపోతే పక్కింటివారి card చూపించమని అడగండి.",
  },
  words: [
    { en: "health insurance", te: "ఆరోగ్య బీమా, హెల్త్ ఇన్సూరెన్స్" },
    { en: "policy", te: "బీమా పాలసీ" },
    { en: "claim", te: "బీమా డబ్బు కోసం అడగడం, క్లెయిమ్" },
    { en: "cover", te: "policy దేనికి డబ్బు కడుతుందో అది, కవర్" },
    { en: "valid till", te: "… వరకు చెల్లుతుంది" },
  ],
  grammar: ["passive-voice", "question-words", "present-simple"],
  topics: ["health", "phone", "money"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Asking about cover", te: "కవర్ అవుతుందా అని అడగడం" },
      body: {
        en: "Telugu asks కవర్ అవుతుందా? English uses is and covered: Is it covered? To hear everything the policy pays for, ask: What does it cover?",
        te: "తెలుగులో 'కవర్ అవుతుందా?' అంటాం; ఇంగ్లీష్‌లో is, covered వాడతారు: Is it covered? policy వేటికి కడుతుందో అన్నీ వినాలంటే What does it cover? అనండి.",
      },
      bridge: {
        te: ["నా policy కింద", "cataract surgery", "కవర్ అవుతుందా?"],
        en: [
          { text: "Is", role: "action" },
          { text: "cataract surgery", role: "who" },
          { text: "covered", role: "action" },
          { text: "under my policy?", role: "what" },
        ],
      },
      examples: [
        { en: "Is cataract surgery covered under my policy?", te: "నా policy కింద cataract surgery కవర్ అవుతుందా?" },
        { en: "What does my policy cover?", te: "నా policy వేటిని కవర్ చేస్తుంది?" },
        {
          en: "The policy covers hospital stays, but not regular check-ups.",
          te: "ఈ policy ఆసుపత్రిలో ఉండే ఖర్చుని కవర్ చేస్తుంది, కానీ మామూలు check-up లని కవర్ చేయదు.",
        },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Which question?", te: "ఏ ప్రశ్న ఎప్పుడు?" },
      items: [
        {
          form: "Is … covered?",
          useFor: { en: "To ask about one thing: yes or no.", te: "ఒక్క దాని గురించి, అవునా లేదా అని అడగడానికి." },
          example: { en: "Is cataract surgery covered under my policy?", te: "నా policy కింద cataract surgery కవర్ అవుతుందా?" },
        },
        {
          form: "Are … covered?",
          useFor: { en: "To ask about more than one thing.", te: "ఒకటి కంటే ఎక్కువ వాటి గురించి అడగడానికి." },
          example: { en: "Are medicines after the operation covered too?", te: "operation తర్వాత మందులు కూడా కవర్ అవుతాయా?" },
        },
        {
          form: "What does it cover?",
          useFor: { en: "To hear the full list.", te: "పూర్తి list వినడానికి." },
          example: { en: "What does my policy cover?", te: "నా policy వేటిని కవర్ చేస్తుంది?" },
        },
        {
          form: "It covers …, but not …",
          useFor: { en: "The answer: what is paid for and what is not.", te: "జవాబు: దేనికి కడతారు, దేనికి కట్టరు." },
          example: {
            en: "The policy covers hospital stays, but not regular check-ups.",
            te: "ఈ policy ఆసుపత్రిలో ఉండే ఖర్చుని కవర్ చేస్తుంది, కానీ మామూలు check-up లని కవర్ చేయదు.",
          },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "question",
      wrong: "What my policy covers?",
      right: "What does my policy cover?",
      why: {
        en: "Telugu asks in the same order as a plain sentence, but an English what question needs does before my policy.",
        te: "తెలుగులో ప్రశ్నకీ మామూలు వాక్యానికీ ఒకే క్రమం; ఇంగ్లీష్‌లో what ప్రశ్నలో my policy ముందు does రావాలి.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "duration",
      wrong: "I have this policy for ten years.",
      right: "I've had this policy for ten years.",
      why: {
        en: "For something from the past till now, English uses have had; the Telugu ఉంది makes us say have.",
        te: "గతం నుంచి ఇప్పటి వరకు ఉన్నదానికి have had వాడాలి; తెలుగు 'ఉంది' వల్ల have అనేస్తాం.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "readIt",
      kind: "label",
      heading: "Suraksha Health Insurance",
      lines: [
        "HEALTH CARD",
        "Name: V. Kiran",
        "Policy number: SHI 4471 2093",
        "Valid from: 1 April 2026",
        "Valid till: 31 March 2027",
        "Show this card at the hospital's insurance desk.",
      ],
      prompt: { en: "This is your health card. Till which date can you use it?", te: "ఇది మీ health card. దీన్ని ఏ తేదీ వరకు వాడొచ్చు?" },
      options: ["31 March 2027", "1 April 2026", "31 March 2026"],
      answer: 0,
      why: {
        en: "Valid till gives the last day of the policy; valid from is only its first day.",
        te: "valid till అంటే policy చివరి రోజు; valid from మొదటి రోజు మాత్రమే.",
      },
      say: "Valid till 31 March, two thousand twenty-seven.",
    },
    {
      id: "p2",
      type: "fillBlank",
      fixIt: "he-she-s",
      sentence: "My brother's policy ___ eye operations too.",
      te: "మా అన్నయ్య policy కంటి operation లని కూడా కవర్ చేస్తుంది.",
      options: ["covers", "cover", "covering"],
      answer: 0,
      why: {
        en: "One policy is like it, so the verb takes s; without s it sounds like many policies.",
        te: "ఒక్క policy (it లాగా), అందుకే verb కి s; s లేకపోతే చాలా policies అన్నట్టు ఉంటుంది.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "article",
      prompt: {
        en: "You are on the phone with the helpline. Ask if you need a letter from your doctor.",
        te: "మీరు helpline తో ఫోన్‌లో మాట్లాడుతున్నారు. doctor దగ్గర నుంచి letter కావాలా అని అడగండి.",
      },
      options: ["Do I need a letter from my doctor?", "Do I need letter from my doctor?", "Am I need a letter from my doctor?"],
      answer: 0,
      why: {
        en: "One letter needs a before it, and need takes do in a question, not am.",
        te: "ఒక్క letter కాబట్టి ముందు a కావాలి; need ప్రశ్నలో am కాదు, do వస్తుంది.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      sentence: "Are regular check-ups covers under this policy?",
      wrongIndex: 3,
      fix: "Are regular check-ups covered under this policy?",
      why: {
        en: "After is or are in these questions, use covered; covers is only for plain sentences.",
        te: "ఇలాంటి ప్రశ్నల్లో is, are తర్వాత covered రావాలి; covers మామూలు వాక్యాలకి మాత్రమే.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "question",
      situation: {
        en: "You want the full list of what your policy pays for. Ask the helpline.",
        te: "మీ policy వేటికి డబ్బు కడుతుందో పూర్తి list కావాలి. helpline లో అడగండి.",
      },
      expected: ["What does my policy cover?", "What does my policy cover, please?", "Could you tell me what my policy covers?"],
      options: ["What does my policy cover?", "What my policy covers?", "What does my policy covers?"],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "preposition",
      situation: {
        en: "Your friend Jyothi asks where she can find her policy number. It is printed on her health card. Tell her.",
        te: "policy number ఎక్కడ దొరుకుతుందని మీ స్నేహితురాలు జ్యోతి గారు అడిగారు. అది ఆవిడ health card మీద ఉంటుంది. చెప్పండి.",
      },
      expected: ["It's on your health card.", "It's on the health card.", "Your policy number is on your health card."],
      options: ["It's on your health card.", "It's in your health card.", "It's at your health card."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Calling an insurance helpline", te: "ఇన్సూరెన్స్ helpline కి ఫోన్" },
    scene: {
      en: "Your eye doctor says you need a cataract operation. You call your insurance helpline with your health card in your hand.",
      te: "మీకు cataract operation కావాలని కంటి doctor చెప్పారు. health card చేతిలో పట్టుకుని ఇన్సూరెన్స్ helpline కి ఫోన్ చేశారు.",
    },
    partner: { en: "Grace (helpline agent)", te: "గ్రేస్ (helpline లో మాట్లాడేవారు)" },
    skills: [
      { id: "cover", label: { en: "Asking about cover", te: "కవర్ గురించి అడగడం" } },
      { id: "polite", label: { en: "Speaking politely", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Thank you for calling Suraksha Health Insurance. This is Grace. How may I help you?",
        te: "సురక్ష హెల్త్ ఇన్సూరెన్స్‌కి ఫోన్ చేసినందుకు థాంక్స్. నేను గ్రేస్. మీకు ఏం సహాయం కావాలి?",
        hint: { en: "Greet her, and say you have a question about your policy.", te: "నమస్కారం చెప్పి, మీ policy గురించి ఒక ప్రశ్న ఉందని చెప్పండి." },
        replies: [
          { say: "Good morning. I have a question about my health policy.", good: true, skill: "polite" },
          { say: "Good morning. I have question about my health policy.", good: false, skill: "polite", fixIt: "article" },
        ],
      },
      {
        partner: "Sure. May I have your policy number, please?",
        te: "తప్పకుండా. మీ policy number చెప్తారా?",
        hint: { en: "Read the number on your card slowly.", te: "card మీద ఉన్న number నెమ్మదిగా చదివి చెప్పండి." },
        replies: [
          { say: "Yes. It's S H I, four four seven one, two zero nine three.", good: true, skill: "polite" },
          {
            say: "It's on the card. Can't you see it on your computer?",
            good: false,
            skill: "polite",
            react: { en: "Sorry, I can only find your policy once you tell me the number.", te: "sorry అండీ, మీరు number చెప్తేనే మీ policy నాకు కనిపిస్తుంది." },
          },
        ],
      },
      {
        partner: "Thank you. Your policy is active. What would you like to know?",
        te: "థాంక్యూ. మీ policy అమల్లో ఉంది. మీకు ఏం తెలుసుకోవాలి?",
        hint: { en: "Ask about the eye operation your doctor has suggested.", te: "doctor చెప్పిన కంటి operation గురించి అడగండి." },
        replies: [
          { say: "Is cataract surgery covered under my policy?", good: true, skill: "cover" },
          { say: "Does cataract surgery covered under my policy?", good: false, skill: "cover", fixIt: "question" },
        ],
      },
      {
        partner: "Yes, it is. But regular check-ups are not covered. Is there anything else?",
        te: "అవునండి, కవర్ అవుతుంది. కానీ మామూలు check-up లు కవర్ అవ్వవు. ఇంకేమైనా కావాలా?",
        hint: { en: "Say that's all, and thank her for her help.", te: "అంతే అని చెప్పి, ఆవిడ సహాయానికి థాంక్స్ చెప్పండి." },
        replies: [
          { say: "No, that's all. Thank you for your help.", good: true, skill: "polite" },
          { say: "No, that's all. Thank you for help.", good: false, skill: "polite" },
        ],
      },
    ],
  },
};
