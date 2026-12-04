import type { Lesson } from "../../types";

/** Week 103, Day 3 (CURRICULUM §6): formal phone English — I'm calling regarding …, May I speak to …?, Thank you for your time. */
export const day: Lesson = {
  id: "formal-informal-calling-regarding",
  kind: "lesson",
  title: { en: "I'm Calling Regarding …", te: "ఆఫీసుకి ఫార్మల్ కాల్" },
  subtitle: "I'm calling regarding, Thank you for your time",
  summary: {
    en: "Learn how to make a formal call to an office: Good morning. I'm calling regarding my application. Thank you for your time. Have a good day.",
    te: "ఆఫీసుకి ఫార్మల్‌గా ఫోన్ చేయడం నేర్చుకుందాం: Good morning. I'm calling regarding my application. Thank you for your time. Have a good day.",
  },
  seo: {
    title: "Formal Phone Calls in English for Telugu Speakers",
    description:
      "Say I'm calling regarding my application and Thank you for your time on a call to an office. Simple lessons for Telugu speakers.",
  },
  pattern: [
    { text: "I'm", role: "who" },
    { text: "calling regarding", role: "action" },
    { text: "my application.", role: "what" },
  ],
  core: [
    { en: "Good morning. I'm calling regarding my application.", te: "గుడ్ మార్నింగ్. నా అప్లికేషన్ గురించి ఫోన్ చేస్తున్నాను.", extra: ["of"] },
    { en: "Thank you for your time. Have a good day.", te: "మీ టైమ్ ఇచ్చినందుకు ధన్యవాదాలు. మీ రోజు బాగా గడవాలి.", extra: ["giving"] },
    { en: "May I speak to the officer in charge, please?", te: "ఇన్‌చార్జ్ ఆఫీసర్ గారితో మాట్లాడొచ్చా, ప్లీజ్?", extra: ["at"] },
    { en: "Could you tell me the status of my land record?", te: "నా land record స్టేటస్ ఏంటో చెప్తారా?", extra: ["what"] },
    { en: "Could you give me a reference number for this call?", te: "ఈ కాల్‌కి ఒక reference number ఇస్తారా?", extra: ["an"] },
    { en: "I applied in March to correct my name in the land record.", te: "land record లో నా పేరు సరిచేయడానికి మార్చిలో అప్లై చేశాను.", extra: ["on"] },
    { en: "I have been waiting for two months now.", te: "రెండు నెలలుగా ఎదురుచూస్తున్నాను.", extra: ["since"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Before your next call to an office, say your first two lines aloud: Good morning, and I'm calling regarding …",
    te: "ఆఫీసుకి తర్వాత చేసే కాల్ ముందు, మొదటి రెండు లైన్లు పైకి అనుకోండి: Good morning, I'm calling regarding …",
  },
  words: [
    { en: "Thank you for your time", te: "టైమ్ ఇచ్చినందుకు ధన్యవాదాలు" },
    { en: "tahsildar", te: "తహసీల్దార్ (MRO)" },
    { en: "land record", te: "భూమి రికార్డు, పట్టా వివరాలు" },
    { en: "May I speak to", te: "… గారితో మాట్లాడొచ్చా" },
    { en: "Have a good day", te: "మీ రోజు బాగా గడవాలి (కాల్ చివర)" },
  ],
  grammar: ["present-continuous", "present-perfect-continuous", "can-could"],
  topics: ["offices", "phone"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "A formal call, start to end", te: "ఫార్మల్ కాల్: మొదలు నుంచి చివరి వరకు" },
      body: {
        en: "A formal call has three parts. Greet and say why you are calling. Ask clearly. Then thank them for their time.",
        te: "ఫార్మల్ కాల్‌లో మూడు భాగాలు: పలకరించి ఎందుకు ఫోన్ చేశారో చెప్పడం, స్పష్టంగా అడగడం, చివర టైమ్ ఇచ్చినందుకు థాంక్స్ చెప్పడం.",
      },
      bridge: {
        te: ["నా అప్లికేషన్", "గురించి ఫోన్ చేస్తున్నాను"],
        en: [
          { text: "I'm", role: "who" },
          { text: "calling regarding", role: "action" },
          { text: "my application.", role: "what" },
        ],
      },
      examples: [
        { en: "Good morning. I'm calling regarding my application.", te: "గుడ్ మార్నింగ్. నా అప్లికేషన్ గురించి ఫోన్ చేస్తున్నాను." },
        { en: "May I speak to the officer in charge, please?", te: "ఇన్‌చార్జ్ ఆఫీసర్ గారితో మాట్లాడొచ్చా, ప్లీజ్?" },
        { en: "Thank you for your time. Have a good day.", te: "మీ టైమ్ ఇచ్చినందుకు ధన్యవాదాలు. మీ రోజు బాగా గడవాలి." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Office call or friend's call?", te: "ఆఫీసు కాలా, స్నేహితుల కాలా?" },
      items: [
        {
          form: "I'm calling regarding …",
          useFor: { en: "Offices, banks, hospitals: say why at once.", te: "ఆఫీసులు, బ్యాంకులు, హాస్పిటల్స్: ఎందుకు ఫోన్ చేశారో వెంటనే చెప్పండి." },
          example: { en: "Good morning. I'm calling regarding my application.", te: "గుడ్ మార్నింగ్. నా అప్లికేషన్ గురించి ఫోన్ చేస్తున్నాను." },
        },
        {
          form: "May I speak to …?",
          useFor: { en: "Asking for a person at an office.", te: "ఆఫీసులో ఒక మనిషి కావాలని అడగడం." },
          example: { en: "May I speak to the officer in charge, please?", te: "ఇన్‌చార్జ్ ఆఫీసర్ గారితో మాట్లాడొచ్చా, ప్లీజ్?" },
        },
        {
          form: "Thank you for your time.",
          useFor: { en: "Ending a formal call.", te: "ఫార్మల్ కాల్ ముగించడం." },
          example: { en: "Thank you for your time. Have a good day.", te: "మీ టైమ్ ఇచ్చినందుకు ధన్యవాదాలు. మీ రోజు బాగా గడవాలి." },
        },
        {
          form: "Hi, it's me! Just calling to …",
          useFor: { en: "Friends and cousins.", te: "స్నేహితులు, కజిన్స్." },
          example: { en: "Hi Geetha, it's Kiran! Just calling to say hello.", te: "హాయ్ గీతా, నేను కిరణ్‌ని! ఊరికే పలకరిద్దామని ఫోన్ చేశాను." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "indian-english",
      wrong: "Please revert back to me by Monday.",
      right: "Please get back to me by Monday.",
      why: {
        en: "Revert already means go back, so back is extra; get back to me is clear everywhere.",
        te: "revert అంటేనే తిరిగి రావడం, back అదనం; get back to me అంటే ఎక్కడైనా అర్థమవుతుంది.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "duration",
      wrong: "I am waiting for two months.",
      right: "I have been waiting for two months.",
      why: {
        en: "A wait that started in the past and still goes on takes have been; Telugu uses the present here.",
        te: "గతంలో మొదలై ఇంకా కొనసాగుతుంటే have been వాడాలి; తెలుగులో ఇక్కడ వర్తమానమే వాడతాం, అందుకే ఈ తప్పు.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "preposition",
      prompt: {
        en: "An officer at the tahsildar's office answers your call. Say why you are calling.",
        te: "తహసీల్దార్ ఆఫీసులో ఒక ఆఫీసర్ మీ కాల్ ఎత్తారు. ఎందుకు ఫోన్ చేశారో చెప్పండి.",
      },
      options: [
        "Good morning. I'm calling regarding my land record.",
        "Good morning. I'm calling regarding of my land record.",
        "Hello, who is this? I want my land record.",
      ],
      answer: 0,
      why: {
        en: "Regarding already means about, so no of follows it; a polite caller greets first and then says why.",
        te: "regarding అంటేనే 'గురించి', తర్వాత of రాదు; మర్యాదగా ముందు పలకరించి, తర్వాత ఎందుకో చెప్పాలి.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      fixIt: "he-she-s",
      sentence: "The clerk says the officer usually ___ in after eleven.",
      te: "ఆఫీసర్ గారు మామూలుగా పదకొండు తర్వాత వస్తారని clerk గారు చెప్తున్నారు.",
      options: ["comes", "come", "coming"],
      answer: 0,
      why: {
        en: "One officer is he or she, so the verb takes s, even though Telugu says వస్తారు for respect.",
        te: "ఒక్క ఆఫీసర్ అంటే he లేదా she, అందుకే verb కి s; తెలుగులో గౌరవానికి 'వస్తారు' అన్నా ఇంగ్లీష్‌లో ఒక్కరే.",
      },
    },
    {
      id: "p3",
      type: "choose",
      prompt: {
        en: "The officer has helped you, and the call is over. End it politely.",
        te: "ఆఫీసర్ గారు సాయం చేశారు, కాల్ అయిపోయింది. మర్యాదగా ముగించండి.",
      },
      options: ["Thank you for your time. Have a good day.", "Okay, okay. Bye.", "Thank you for your time. Take care, dear."],
      answer: 0,
      why: {
        en: "A formal call ends with thanks for their time; Okay, bye sounds rushed, and dear is too familiar.",
        te: "ఫార్మల్ కాల్ టైమ్ ఇచ్చినందుకు థాంక్స్‌తో ముగుస్తుంది; Okay, bye తొందరపాటులా, dear మరీ చనువుగా ఉంటాయి.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "duration",
      sentence: "I am waiting for my land record since January.",
      wrongIndex: 1,
      fix: "I have been waiting for my land record since January.",
      why: {
        en: "Since January shows a wait that is still going on, so it needs have been, not am.",
        te: "since January అంటే ఇంకా కొనసాగుతున్న ఎదురుచూపు, అందుకే am కాదు, have been కావాలి.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "indian-english",
      situation: {
        en: "The clerk says the officer will call you. Ask her to have him call you back by Friday.",
        te: "ఆఫీసర్ గారు ఫోన్ చేస్తారని clerk గారు చెప్పారు. శుక్రవారం లోపు ఆయన మీకు తిరిగి ఫోన్ చేసేలా చూడమని అడగండి.",
      },
      expected: ["Could you ask him to call me back by Friday?", "Please ask him to call me back by Friday.", "Could he call me back by Friday, please?"],
      options: [
        "Could you ask him to call me back by Friday?",
        "Please ask him to revert back by Friday.",
        "Could you ask him to call back me by Friday?",
      ],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "question",
      situation: {
        en: "You want to talk to the revenue inspector. Ask the person who answers the phone.",
        te: "మీరు revenue inspector గారితో మాట్లాడాలి. ఫోన్ ఎత్తినవారిని అడగండి.",
      },
      expected: ["May I speak to the revenue inspector, please?", "Could I speak to the revenue inspector, please?", "Can I speak to the revenue inspector, please?"],
      options: [
        "May I speak to the revenue inspector, please?",
        "I may speak to the revenue inspector, please?",
        "Give the phone to the revenue inspector.",
      ],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Calling about a land record", te: "land record గురించి ఫోన్" },
    scene: {
      en: "Your name is spelt wrongly in your land record. You applied for a correction and call the tahsildar's office.",
      te: "మీ land record లో మీ పేరు తప్పుగా ఉంది. సరిచేయమని అప్లై చేశారు, ఇప్పుడు తహసీల్దార్ ఆఫీసుకి ఫోన్ చేశారు.",
    },
    partner: { en: "Ruth (the office assistant)", te: "రూత్ (ఆఫీసు అసిస్టెంట్)" },
    skills: [
      { id: "call", label: { en: "Formal phone English", te: "ఫోన్‌లో ఫార్మల్ ఇంగ్లీష్" } },
      { id: "polite", label: { en: "Staying polite", te: "మర్యాదగా ఉండటం" } },
    ],
    turns: [
      {
        partner: "Tahsildar's office, Nellore. Good morning.",
        te: "తహసీల్దార్ ఆఫీసు, నెల్లూరు. గుడ్ మార్నింగ్.",
        hint: { en: "Greet her, and say you are calling about your land record.", te: "ఆవిడని పలకరించి, మీ land record గురించి ఫోన్ చేశారని చెప్పండి." },
        replies: [
          { say: "Good morning. I'm calling regarding my land record.", good: true, skill: "call" },
          { say: "Good morning. I'm calling regarding of my land record.", good: false, skill: "call", fixIt: "preposition" },
        ],
      },
      {
        partner: "Yes, please tell me. What is the problem?",
        te: "చెప్పండి. సమస్య ఏంటి?",
        hint: { en: "Say your name is spelt wrongly in it, and that you applied in March.", te: "అందులో మీ పేరు తప్పుగా ఉందని, మార్చిలో అప్లై చేశారని చెప్పండి." },
        replies: [
          { say: "My name is spelt wrongly. I applied for a correction in March.", good: true, skill: "call" },
          { say: "My name is spelt wrongly. I applied for correction in March.", good: false, skill: "call", fixIt: "article" },
        ],
      },
      {
        partner: "I see. Corrections take time, you know.",
        te: "అలాగా. corrections కి టైమ్ పడుతుంది కదండీ.",
        hint: { en: "Say politely how long you have been waiting, and ask about the status.", te: "ఎంత కాలంగా ఎదురుచూస్తున్నారో మర్యాదగా చెప్పి, స్టేటస్ అడగండి." },
        replies: [
          { say: "I understand, but I have been waiting for two months. Could you check the status?", good: true, skill: "polite" },
          {
            say: "I am waiting two months! Nobody does any work here!",
            good: false,
            skill: "polite",
            fixIt: "duration",
            react: { en: "Please don't shout. I am trying to help you.", te: "అరవకండి ప్లీజ్. మీకు సాయం చేయడానికే ప్రయత్నిస్తున్నాను." },
          },
        ],
      },
      {
        partner: "Let me check. Yes, it's approved. You can collect it next week.",
        te: "చూస్తానుండండి. ఆ, approve అయింది. వచ్చే వారం వచ్చి తీసుకోవచ్చు.",
        hint: { en: "Thank her for her time, and end the call politely.", te: "టైమ్ ఇచ్చినందుకు ఆవిడకి థాంక్స్ చెప్పి, మర్యాదగా కాల్ ముగించండి." },
        replies: [
          { say: "That's good news. Thank you for your time. Have a good day.", good: true, skill: "polite" },
          { say: "Okay, okay. Bye.", good: false, skill: "polite" },
        ],
      },
    ],
  },
};
