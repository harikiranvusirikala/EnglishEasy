import type { Lesson } from "../../types";

/** Week 114, Day 4 (CURRICULUM §6): the same words in a flat or sharp tone and in a warm one; Sorry? in place of What? — answering an unknown caller warmly but carefully. */
export const day: Lesson = {
  id: "tone-of-voice-same-words",
  kind: "lesson",
  title: { en: "Same Words, Different Tone", te: "అవే మాటలు, వేరే తీరు" },
  subtitle: "Sorry, could you say that again?",
  summary: {
    en: "Learn to sound warm, not sharp, even with a stranger on the phone: Sorry, could you say that again? Yes, of course. How can I help?",
    te: "ఫోన్‌లో తెలియనివాళ్ళతో కూడా కటువుగా కాకుండా ఆప్యాయంగా మాట్లాడటం నేర్చుకుందాం: Sorry, could you say that again? Yes, of course. How can I help?",
  },
  seo: {
    title: "Tone of Voice in English for Telugu Speakers",
    description:
      "Say Sorry, could you say that again? in place of What?, and answer an unknown caller warmly but carefully. Simple lessons for Telugu speakers.",
  },
  pattern: [
    { text: "Sorry,", role: "what" },
    { text: "could", role: "action" },
    { text: "you", role: "who" },
    { text: "say that again?", role: "action" },
  ],
  core: [
    { en: "Sorry, could you say that again?", te: "sorry, ఇంకోసారి చెప్తారా?", extra: ["tell"] },
    { en: "Yes, of course. How can I help?", te: "అలాగే అండీ. చెప్పండి, ఏం సాయం కావాలి?", extra: ["what"] },
    { en: "Sorry, who's calling, please?", te: "sorry, ఎవరు మాట్లాడుతున్నారు?", extra: ["are"] },
    { en: "I'm sorry, I didn't catch your name.", te: "sorry, మీ పేరు సరిగ్గా వినిపించలేదు.", extra: ["don't"] },
    { en: "I don't share my details on the phone.", te: "నేను ఫోన్‌లో నా వివరాలు చెప్పను.", extra: ["doesn't"] },
    { en: "Thank you for calling. Have a good day.", te: "ఫోన్ చేసినందుకు థాంక్స్. మంచి రోజు గడపండి.", extra: ["to"] },
    { en: "Sorry, I'm a bit busy right now. Can I call you back?", te: "sorry, ఇప్పుడు కొంచెం బిజీగా ఉన్నాను. తర్వాత నేనే ఫోన్ చేయనా?", extra: ["again"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "The next time you don't hear someone, say Sorry? with your voice going up, not What?",
    te: "ఈసారి ఎవరి మాటైనా వినిపించకపోతే What? అనకుండా, గొంతు పైకి లేపుతూ Sorry? అనండి.",
  },
  words: [
    { en: "tone of voice", te: "మాట తీరు, గొంతులో భావం" },
    { en: "sharp", te: "కటువుగా, ఘాటుగా" },
    { en: "harsh", te: "కఠినంగా" },
    { en: "rudely", te: "మొరటుగా" },
    { en: "who's calling", te: "ఎవరు మాట్లాడుతున్నారు" },
  ],
  grammar: ["politeness-softening", "pronunciation", "can-could"],
  topics: ["phone", "people", "technology"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Sorry? Not What?", te: "What? కాదు, Sorry?" },
      body: {
        en: "The same words can sound kind or sharp. Short and flat sounds harsh. Start with Sorry, let your voice go up, and it sounds warm.",
        te: "అవే మాటలు మర్యాదగానూ, కటువుగానూ వినిపించొచ్చు. చిన్నగా, ఒకే స్వరంలో అంటే కఠినంగా ఉంటుంది. Sorry తో మొదలుపెట్టి గొంతు పైకి లేపితే ఆప్యాయంగా ఉంటుంది.",
      },
      bridge: {
        te: ["sorry,", "ఇంకోసారి", "చెప్తారా?"],
        en: [
          { text: "Sorry,", role: "what" },
          { text: "could", role: "action" },
          { text: "you", role: "who" },
          { text: "say that again?", role: "action" },
        ],
      },
      examples: [
        { en: "Sorry, could you say that again?", te: "sorry, ఇంకోసారి చెప్తారా?" },
        { en: "Yes, of course. How can I help?", te: "అలాగే అండీ. చెప్పండి, ఏం సాయం కావాలి?" },
        { en: "Sorry, who's calling, please?", te: "sorry, ఎవరు మాట్లాడుతున్నారు?" },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Sharp or warm?", te: "కటువుగానా, ఆప్యాయంగానా?" },
      items: [
        {
          form: "Sorry? not What?",
          useFor: { en: "You didn't hear. What? alone sounds sharp.", te: "మాట వినిపించలేదు. What? ఒక్కటే అంటే కటువుగా ఉంటుంది." },
          example: { en: "Sorry, could you say that again?", te: "sorry, ఇంకోసారి చెప్తారా?" },
        },
        {
          form: "Yes, of course. not Okay, okay.",
          useFor: { en: "Agree warmly; okay, okay sounds impatient.", te: "ఆప్యాయంగా ఒప్పుకోండి; okay, okay అంటే విసుగ్గా ఉంటుంది." },
          example: { en: "Yes, of course. How can I help?", te: "అలాగే అండీ. చెప్పండి, ఏం సాయం కావాలి?" },
        },
        {
          form: "Sorry, who's calling?",
          useFor: { en: "An unknown number calls: be polite, but careful.", te: "తెలియని నంబర్ నుంచి ఫోన్: మర్యాదగా, కానీ జాగ్రత్తగా." },
          example: { en: "Sorry, who's calling, please?", te: "sorry, ఎవరు మాట్లాడుతున్నారు?" },
        },
        {
          form: "I don't share …",
          useFor: { en: "A caller asks for an OTP, a PIN or bank details.", te: "ఫోన్ చేసినవాళ్ళు OTP, PIN, బ్యాంక్ వివరాలు అడిగితే." },
          example: { en: "I don't share my details on the phone.", te: "నేను ఫోన్‌లో నా వివరాలు చెప్పను." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "question",
      wrong: "Who you are? What you want?",
      right: "Sorry, who's calling, please? How can I help?",
      why: {
        en: "Question words need is or can before the person; without them, the question sounds wrong and rough.",
        te: "ప్రశ్న పదం తర్వాత మనిషి కంటే ముందు is, can లాంటి పదం రావాలి; లేకపోతే తప్పుగా, మొరటుగా వినిపిస్తుంది.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "indian-english",
      wrong: "Hello, tell me.",
      right: "Hello. How can I help you?",
      why: {
        en: "Telugu చెప్పండి is polite, but Tell me alone sounds like an order in English.",
        te: "తెలుగులో 'చెప్పండి' మర్యాదగానే ఉంటుంది, కానీ ఇంగ్లీష్‌లో Tell me ఒక్కటే అంటే ఆర్డర్‌లా వినిపిస్తుంది.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "On the phone, you didn't hear the caller's name. What do you say?",
        te: "ఫోన్‌లో మాట్లాడేవాళ్ళ పేరు మీకు వినిపించలేదు. ఏమంటారు?",
      },
      options: ["I'm sorry, I didn't catch your name.", "What? Name? Say again.", "I'm sorry, I didn't caught your name."],
      answer: 0,
      why: {
        en: "Sorry and a full sentence sound warm; after didn't, the verb stays in its plain form.",
        te: "Sorry తో పూర్తి వాక్యం అంటే ఆప్యాయంగా ఉంటుంది; didn't తర్వాత verb మామూలు రూపంలోనే ఉంటుంది.",
      },
    },
    {
      id: "p2",
      type: "readIt",
      kind: "label",
      heading: "Sunrise Clinic, Guntur: Feedback Card",
      lines: [
        "Please tell us about your visit today.",
        "Staff at the desk: Very polite, Polite, Not polite",
        "Waiting time: Under 15 minutes, 15 to 30 minutes, Over 30 minutes",
        "Doctor's advice: Clear, Not clear",
        "Please drop this card in the box near the gate.",
      ],
      prompt: {
        en: "The clinic gave you this card. What does it ask about the staff at the desk?",
        te: "క్లినిక్‌లో మీకు ఈ కార్డు ఇచ్చారు. డెస్క్ దగ్గర సిబ్బంది గురించి ఏం అడుగుతోంది?",
      },
      options: ["How polite they were", "How long they have worked there", "What their names are"],
      answer: 0,
      why: {
        en: "The choices for the desk go from very polite to not polite, so it asks about their manners.",
        te: "డెస్క్ లైన్‌లో ఎంపికలు very polite నుంచి not polite వరకు ఉన్నాయి, అంటే వాళ్ళ మర్యాద గురించి అడుగుతోంది.",
      },
      say: "Staff at the desk: Very polite, Polite, Not polite.",
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "negative-answer",
      prompt: {
        en: "Your cousin asks: You didn't give that caller your OTP, did you? You didn't.",
        te: "మీ కజిన్ You didn't give that caller your OTP, did you? అని అడిగారు. మీరు ఇవ్వలేదు.",
      },
      options: ["No, I didn't. I never share it.", "Yes, I didn't. I never share it.", "No, I did. I never share it."],
      answer: 0,
      why: {
        en: "You did not give it, so start with No and keep didn't; Telugu అవును pulls people towards Yes.",
        te: "మీరు ఇవ్వలేదు, అందుకే No తో మొదలుపెట్టి didn't అనాలి; తెలుగు 'అవును' వల్ల Yes అనేస్తాం.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "he-she-s",
      sentence: "The receptionist always answer the phone warmly.",
      wrongIndex: 3,
      fix: "The receptionist always answers the phone warmly.",
      why: {
        en: "One person, like she or he, takes s on the verb, even with always in between.",
        te: "ఒక్కరైతే (she, he లాగా) verb కి s వస్తుంది, మధ్యలో always ఉన్నా సరే.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      situation: {
        en: "An unknown caller asks for your bank PIN. Answer politely, but firmly.",
        te: "తెలియని నంబర్ నుంచి ఫోన్ చేసినవాళ్ళు మీ బ్యాంక్ PIN అడుగుతున్నారు. మర్యాదగా, కానీ గట్టిగా జవాబు చెప్పండి.",
      },
      expected: ["Sorry, I don't share my details on the phone.", "I don't share my PIN on the phone.", "Sorry, I don't share that. Goodbye."],
      options: ["Sorry, I don't share my details on the phone.", "Sorry, I doesn't share my details on the phone.", "Okay, wait. Let me find it."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      situation: {
        en: "Your friend calls, but the line is bad and you didn't hear her. Ask her to repeat it.",
        te: "మీ స్నేహితురాలు ఫోన్ చేశారు, కానీ లైన్ బాలేదు, ఆవిడ మాట వినిపించలేదు. మళ్ళీ చెప్పమని అడగండి.",
      },
      expected: ["Sorry, could you say that again?", "Sorry? Could you repeat that, please?", "Sorry, the line is bad. Could you say that again?"],
      options: ["Sorry, could you say that again?", "Sorry, could you tell that again?", "What? What? I can't hear!"],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "A call from an unknown number", te: "తెలియని నంబర్ నుంచి ఫోన్" },
    scene: {
      en: "Your phone rings. You don't know the number, but you answer warmly.",
      te: "మీ ఫోన్ మోగింది. నంబర్ తెలీదు, అయినా మీరు ఆప్యాయంగా ఎత్తారు.",
    },
    partner: { en: "Satish (an unknown caller)", te: "సతీష్ (తెలియని కాలర్)" },
    voice: "b",
    skills: [
      { id: "warm", label: { en: "Sounding warm", te: "ఆప్యాయంగా మాట్లాడటం" } },
      { id: "careful", label: { en: "Staying careful", te: "జాగ్రత్తగా ఉండటం" } },
    ],
    turns: [
      {
        partner: "Hello! Good morning. Do you have a minute?",
        te: "హలో! గుడ్ మార్నింగ్. ఒక నిమిషం మాట్లాడొచ్చా?",
        hint: { en: "Greet him, and ask politely who is calling.", te: "నమస్కారం చెప్పి, ఎవరు మాట్లాడుతున్నారో మర్యాదగా అడగండి." },
        replies: [
          { say: "Good morning. Sorry, who's calling, please?", good: true, skill: "warm" },
          { say: "Good morning. Who are you? What you want?", good: false, skill: "warm", fixIt: "question" },
        ],
      },
      {
        partner: "I'm Satish, from your bank. There's a problem with your card.",
        te: "నేను సతీష్, మీ బ్యాంక్ నుంచి. మీ కార్డులో ఒక సమస్య ఉంది.",
        hint: { en: "Ask him politely what the problem is.", te: "సమస్య ఏంటో మర్యాదగా అడగండి." },
        replies: [
          { say: "Oh, I see. Could you tell me what the problem is?", good: true, skill: "warm" },
          { say: "Oh, I see. Could you tell me what is the problem?", good: false, skill: "warm" },
        ],
      },
      {
        partner: "Your card will be blocked today. Please tell me the OTP on your phone.",
        te: "ఈ రోజు మీ కార్డు బ్లాక్ అవుతుంది. మీ ఫోన్‌కి వచ్చిన OTP చెప్పండి.",
        hint: { en: "Refuse politely but firmly. Banks never ask for an OTP.", te: "మర్యాదగా, కానీ గట్టిగా కాదనండి. బ్యాంకులు ఎప్పుడూ OTP అడగవు." },
        replies: [
          { say: "Sorry, I don't share my OTP on the phone.", good: true, skill: "careful" },
          { say: "Okay, one minute. Let me check my messages.", good: false, skill: "careful" },
          {
            say: "Thief! Don't you dare call me again!",
            good: false,
            skill: "warm",
            react: { en: "Why are you shouting? I'm only trying to help.", te: "ఎందుకు అరుస్తున్నారు? నేను సాయం చేయడానికే చూస్తున్నాను." },
          },
        ],
      },
      {
        partner: "But your card will stop working today!",
        te: "కానీ ఈ రోజు మీ కార్డు పని చేయదు!",
        hint: { en: "Say you will visit your branch yourself, thank him and end the call.", te: "మీరే బ్రాంచ్‌కి వెళ్తానని చెప్పి, థాంక్స్ చెప్పి ఫోన్ పెట్టేయండి." },
        replies: [
          { say: "Then I'll visit my branch myself. Thank you. Goodbye.", good: true, skill: "careful" },
          { say: "Then I'll visit to my branch myself. Thank you. Goodbye.", good: false, skill: "careful", fixIt: "preposition" },
        ],
      },
    ],
  },
};
