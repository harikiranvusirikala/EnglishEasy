import type { Lesson } from "../../types";

/** Week 111, Day 2 (CURRICULUM §6): either, either … or, not … either — fixing an appointment at a clinic. */
export const day: Lesson = {
  id: "both-either-either-day-is-fine",
  kind: "lesson",
  title: { en: "Either Day Is Fine", te: "ఏ రోజైనా పర్వాలేదు" },
  subtitle: "either, either … or, not … either",
  summary: {
    en: "Learn to say any one of two is okay: Either day is fine for me. You can pay either by UPI or in cash.",
    te: "రెండిట్లో ఏదైనా పర్వాలేదని చెప్పడం నేర్చుకుందాం: Either day is fine for me. You can pay either by UPI or in cash.",
  },
  seo: {
    title: "Using Either in English for Telugu Speakers",
    description:
      "Say Either day is fine for me and You can pay either by UPI or in cash. Simple lessons for Telugu speakers on either and not … either.",
  },
  pattern: [
    { text: "Either day", role: "who" },
    { text: "is", role: "action" },
    { text: "fine for me.", role: "what" },
  ],
  core: [
    { en: "Either day is fine for me.", te: "నాకు ఏ రోజైనా పర్వాలేదు.", extra: ["are"] },
    { en: "You can pay either by UPI or in cash.", te: "UPI తో గానీ, cash తో గానీ కట్టొచ్చు.", extra: ["nor"] },
    { en: "Either time suits me.", te: "ఏ టైమ్ అయినా నాకు కుదురుతుంది.", extra: ["suit"] },
    { en: "I can't come on Monday, and my cousin can't either.", te: "సోమవారం నేను రాలేను, మా కజిన్ కూడా రాలేరు.", extra: ["too"] },
    { en: "You can see either doctor on Saturday.", te: "శనివారం ఇద్దరు doctors లో ఎవరినైనా కలవొచ్చు.", extra: ["doctors"] },
    { en: "Either way, I'll reach the clinic by ten.", te: "ఎలాగైనా సరే, పది లోపు క్లినిక్‌కి చేరుకుంటాను.", extra: ["neither"] },
    { en: "Either the morning or the evening session is fine.", te: "పొద్దుటి session అయినా, సాయంత్రం session అయినా పర్వాలేదు.", extra: ["and"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "When someone asks you to choose a day or a time today, and both are okay, say: Either is fine for me.",
    te: "ఈ రోజు ఎవరైనా రోజు గానీ టైమ్ గానీ ఎంచుకోమంటే, రెండూ కుదిరితే ఇలా చెప్పండి: Either is fine for me.",
  },
  words: [
    { en: "either", te: "రెండిట్లో ఏదైనా ఒకటి" },
    { en: "either way", te: "ఎలాగైనా సరే" },
    { en: "whichever", te: "ఏది అయినా" },
    { en: "session", te: "పూట, session (పొద్దున, సాయంత్రం)" },
    { en: "receptionist", te: "రిసెప్షన్‌లో ఉండేవారు, receptionist" },
  ],
  grammar: ["plurals-countable", "can-could", "politeness-softening"],
  topics: ["doctor", "health", "time"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Either: any one of the two", te: "Either: రెండిట్లో ఏదో ఒకటి" },
      body: {
        en: "Either means one of two, and it does not matter which. It takes one thing and is. For two choices, say either this or that.",
        te: "Either అంటే రెండిట్లో ఏదో ఒకటి, ఏదైనా పర్వాలేదు. దాని తర్వాత ఒక్కటే, verb is. రెండు ఎంపికలు చెప్పాలంటే either … or.",
      },
      bridge: {
        te: ["నాకు", "ఏ రోజైనా", "పర్వాలేదు"],
        en: [
          { text: "Either day", role: "who" },
          { text: "is", role: "action" },
          { text: "fine for me.", role: "what" },
        ],
      },
      examples: [
        { en: "Either day is fine for me.", te: "నాకు ఏ రోజైనా పర్వాలేదు." },
        { en: "Either way, I'll reach the clinic by ten.", te: "ఎలాగైనా సరే, పది లోపు క్లినిక్‌కి చేరుకుంటాను." },
        { en: "Either the morning or the evening session is fine.", te: "పొద్దుటి session అయినా, సాయంత్రం session అయినా పర్వాలేదు." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Four ways to use either", te: "Either నాలుగు రకాలుగా" },
      items: [
        {
          form: "either + one thing",
          useFor: { en: "Any one of the two is okay.", te: "రెండిట్లో ఏదైనా సరే." },
          example: { en: "Either day is fine for me.", te: "నాకు ఏ రోజైనా పర్వాలేదు." },
        },
        {
          form: "either … or",
          useFor: { en: "Give the two choices.", te: "రెండు ఎంపికలూ చెప్పడానికి." },
          example: { en: "You can pay either by UPI or in cash.", te: "UPI తో గానీ, cash తో గానీ కట్టొచ్చు." },
        },
        {
          form: "not … either",
          useFor: { en: "Someone else can't or doesn't too: either goes at the end.", te: "ఇంకొకరు కూడా చేయలేరు, చేయరు: either చివర్లో." },
          example: { en: "I can't come on Monday, and my cousin can't either.", te: "సోమవారం నేను రాలేను, మా కజిన్ కూడా రాలేరు." },
        },
        {
          form: "whichever",
          useFor: { en: "Let the other person choose.", te: "ఎంపిక ఎదుటివారికే వదిలేయడానికి." },
          example: { en: "Please come on whichever day suits you.", te: "మీకు ఏ రోజు కుదిరితే ఆ రోజు రండి." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      wrong: "I can't come on Monday, and my cousin can't too.",
      right: "I can't come on Monday, and my cousin can't either.",
      why: {
        en: "Too is only for yes sentences; after can't or don't, English ends with either.",
        te: "too అనేది 'అవును' వాక్యాలకే; can't, don't తర్వాత చివర either వాడాలి.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "indian-english",
      wrong: "Can you prepone my appointment to Monday?",
      right: "Can you bring my appointment forward to Monday?",
      why: {
        en: "Prepone is heard only in India; others say bring forward, the opposite of postpone.",
        te: "prepone అనేది మన దగ్గరే వినిపిస్తుంది; బయటివాళ్ళు bring forward అంటారు, postpone కి వ్యతిరేకం.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "fillBlank",
      sentence: "My cousin doesn't like crowded buses, and I don't ___.",
      te: "మా కజిన్‌కి రద్దీ బస్సులు నచ్చవు, నాకు కూడా నచ్చవు.",
      options: ["either", "too", "also"],
      answer: 0,
      why: {
        en: "After don't, the word at the end is either; too and also go in yes sentences.",
        te: "don't తర్వాత చివర్లో either వస్తుంది; too, also 'అవును' వాక్యాల్లో వస్తాయి.",
      },
    },
    {
      id: "p2",
      type: "choose",
      prompt: {
        en: "The receptionist asks: Morning or evening? The two times suit you. What do you say?",
        te: "receptionist పొద్దునా, సాయంత్రమా అని అడిగారు. మీకు రెండు టైమ్‌లూ కుదురుతాయి. ఏం చెప్తారు?",
      },
      options: ["Either is fine for me.", "Neither is fine for me.", "Either are fine for me."],
      answer: 0,
      why: {
        en: "Either says any one of the two is okay and takes is; neither would mean no to the two times.",
        te: "Either అంటే రెండిట్లో ఏదైనా సరే, దానికి is; neither అంటే రెండూ వద్దని అర్థం.",
      },
    },
    {
      id: "p3",
      type: "choose",
      prompt: {
        en: "A board at the clinic says you can pay by UPI or with cash. Which sentence is right?",
        te: "UPI తో గానీ cash తో గానీ కట్టొచ్చని క్లినిక్‌లో ఒక బోర్డ్ ఉంది. ఏ వాక్యం సరైనది?",
      },
      options: ["You can pay either by UPI or in cash.", "You can pay either by UPI nor in cash.", "You can pay either by UPI and in cash."],
      answer: 0,
      why: {
        en: "Either always pairs with or; nor is the partner of neither, and and joins things together.",
        te: "Either కి జోడీ ఎప్పుడూ or; nor అనేది neither కి జోడీ, and రెండిటినీ కలుపుతుంది.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "duration",
      sentence: "I am coming to this clinic since two thousand fifteen.",
      wrongIndex: 1,
      fix: "I have been coming to this clinic since two thousand fifteen.",
      why: {
        en: "With since, English uses have been, not am; Telugu వస్తున్నాను looks like the present.",
        te: "since ఉంటే am కాదు, have been వాడాలి; తెలుగు 'వస్తున్నాను' ఇప్పటి కాలంలా అనిపిస్తుంది.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "plural",
      situation: {
        en: "The receptionist asks: Tuesday or Friday? The two days suit you.",
        te: "receptionist మంగళవారమా, శుక్రవారమా అని అడిగారు. మీకు రెండు రోజులూ కుదురుతాయి.",
      },
      expected: ["Either day is fine for me.", "Either day is fine.", "Either is fine for me."],
      options: ["Either day is fine for me.", "Either days are fine for me.", "Neither day is fine for me."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      situation: {
        en: "The receptionist asks how you will pay. UPI and cash are both okay for you.",
        te: "మీరు ఎలా కడతారని receptionist అడిగారు. మీకు UPI అయినా, cash అయినా పర్వాలేదు.",
      },
      expected: ["I can pay either by UPI or in cash.", "Either way is fine.", "Either is fine for me."],
      options: ["I can pay either by UPI or in cash.", "I can pay neither by UPI or in cash.", "I can pay either by UPI nor in cash."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Booking an eye check-up", te: "కంటి check-up కి appointment" },
    scene: {
      en: "You call Green Valley Clinic for an appointment with the eye doctor. Satish, the receptionist, picks up.",
      te: "కంటి doctor దగ్గర appointment కోసం Green Valley Clinic కి phone చేశారు. receptionist సతీష్ గారు phone ఎత్తారు.",
    },
    partner: { en: "Satish (the clinic receptionist)", te: "సతీష్ (క్లినిక్ receptionist)" },
    voice: "b",
    skills: [
      { id: "either", label: { en: "Saying either is fine", te: "ఏదైనా పర్వాలేదని చెప్పడం" } },
      { id: "polite", label: { en: "Polite phone English", te: "phone లో మర్యాదగా" } },
    ],
    turns: [
      {
        partner: "Good morning, Green Valley Clinic. How can I help you?",
        te: "గుడ్ మార్నింగ్, Green Valley Clinic. చెప్పండి, ఏం కావాలి?",
        hint: { en: "Greet him, say who you are, and ask for an eye appointment.", te: "నమస్కారం చెప్పి, మీరెవరో చెప్పి, కంటి doctor appointment అడగండి." },
        replies: [
          { say: "Good morning. This is Kiran. I need an appointment with the eye doctor.", good: true, skill: "polite" },
          { say: "Good morning. Myself Kiran. I need an appointment with the eye doctor.", good: false, skill: "polite", fixIt: "indian-english" },
        ],
      },
      {
        partner: "Dr Rahim is free on Tuesday or Thursday. Which day suits you?",
        te: "Dr రహీమ్ గారు మంగళవారం గానీ గురువారం గానీ ఖాళీగా ఉన్నారు. మీకు ఏ రోజు కుదురుతుంది?",
        hint: { en: "Say any one of the two days is okay for you.", te: "రెండు రోజుల్లో ఏదైనా మీకు సరే అని చెప్పండి." },
        replies: [
          { say: "Either day is fine for me.", good: true, skill: "either" },
          { say: "Either is fine. Tuesday, maybe.", good: true, skill: "either" },
          { say: "Either days are fine for me.", good: false, skill: "either" },
        ],
      },
      {
        partner: "Then Tuesday at eleven. Do you have your old file number?",
        te: "అయితే మంగళవారం పదకొండింటికి. మీ పాత file number ఉందా?",
        hint: { en: "Say you don't have it, and offer your phone number instead.", te: "అది లేదని చెప్పి, బదులుగా మీ phone number ఇస్తారా అని అడగండి." },
        replies: [
          { say: "No, I don't. Can I give my phone number instead?", good: true, skill: "polite" },
          {
            say: "No. Why do you need all these details?",
            good: false,
            skill: "polite",
            react: { en: "Sorry, it only helps us find your old reports.", te: "సారీ అండీ, మీ పాత reports వెతకడానికే అడిగాను." },
          },
        ],
      },
      {
        partner: "Yes, that's fine. You can pay either by UPI or in cash. See you on Tuesday.",
        te: "సరే, పర్వాలేదు. UPI తో గానీ cash తో గానీ కట్టొచ్చు. మంగళవారం కలుద్దాం.",
        hint: { en: "Thank him, and say goodbye.", te: "థాంక్స్ చెప్పి, బై చెప్పండి." },
        replies: [
          { say: "Thank you very much. See you on Tuesday. Bye.", good: true, skill: "polite" },
          { say: "Thank you very much. See you in Tuesday. Bye.", good: false, skill: "polite", fixIt: "preposition" },
        ],
      },
    ],
  },
};
