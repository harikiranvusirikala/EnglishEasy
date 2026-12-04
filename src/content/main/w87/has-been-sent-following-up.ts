import type { Lesson } from "../../types";

/** Week 87, Day 5 (CURRICULUM §6): the passive in a firm, polite follow-up — I was told it would be done in a week, but nothing has been done. Could you tell me when it will be fixed? */
export const day: Lesson = {
  id: "has-been-sent-following-up",
  kind: "lesson",
  title: { en: "Following Up Firmly", te: "గట్టిగా, మర్యాదగా ఫాలో అప్" },
  subtitle: "I was told …, but nothing has been done",
  summary: {
    en: "Follow up firmly and politely: I was told it would be done in a week, but nothing has been done. Could you tell me when it will be fixed?",
    te: "గట్టిగా, మర్యాదగా ఫాలో అప్ చేయడం నేర్చుకుందాం: I was told it would be done in a week, but nothing has been done. Could you tell me when it will be fixed?",
  },
  seo: {
    title: "Following Up a Complaint in English for Telugu Speakers",
    description:
      "Say I was told it would be done, but nothing has been done. Simple lessons for Telugu speakers on firm, polite follow-ups.",
  },
  pattern: [
    { text: "Nothing", role: "who" },
    { text: "has been done", role: "action" },
    { text: "so far", role: "when" },
  ],
  core: [
    { en: "Nothing has been done so far.", te: "ఇప్పటివరకు ఏ పనీ జరగలేదు.", extra: ["was"] },
    { en: "I was told it would be done in a week, but nothing has been done.", te: "వారంలో అయిపోతుందని నాకు చెప్పారు, కానీ ఏ పనీ జరగలేదు.", extra: ["will"] },
    { en: "Could you tell me when it will be fixed?", te: "అది ఎప్పుడు బాగుచేస్తారో చెప్తారా?", extra: ["is"] },
    { en: "I was assured it would be repaired by Friday.", te: "శుక్రవారంలోపు రిపేర్ చేస్తామని నాకు మాట ఇచ్చారు.", extra: ["will"] },
    { en: "My complaint has been pending for three weeks.", te: "మూడు వారాలుగా నా కంప్లైంట్ పెండింగ్‌లో ఉంది.", extra: ["since"] },
    { en: "Otherwise, I'll have to write to a higher official.", te: "లేకపోతే నేను పై అధికారికి రాయాల్సి వస్తుంది.", extra: ["an"] },
    { en: "Has my complaint been sent to the engineer?", te: "నా కంప్లైంట్ ఇంజనీర్ గారికి పంపించారా?", extra: ["did"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Think of a small job someone promised you that is still not done. Say aloud what you were told, and what has happened.",
    te: "ఎవరో చేస్తామని మాట ఇచ్చి, ఇంకా చేయని ఒక చిన్న పని గుర్తు చేసుకోండి. మీకు ఏం చెప్పారో, ఇప్పటివరకు ఏమైందో గట్టిగా చెప్పండి.",
  },
  words: [
    { en: "assured", te: "మాట ఇచ్చారు, నమ్మకంగా చెప్పారు" },
    { en: "escalate", te: "పై అధికారి దగ్గరికి తీసుకెళ్ళడం" },
    { en: "higher official", te: "పై అధికారి" },
    { en: "grievance", te: "ఫిర్యాదు, బాధ" },
    { en: "repeatedly", te: "మళ్ళీ మళ్ళీ" },
  ],
  grammar: ["passive-voice", "reported-speech", "indirect-tag-questions", "politeness-softening"],
  topics: ["offices", "neighbours", "phone"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Firm, but polite", te: "గట్టిగా, కానీ మర్యాదగా" },
      body: {
        en: "Say what you were told, and what has happened since: I was told …, but nothing has been done. Then ask politely: Could you tell me …?",
        te: "మీకు ఏం చెప్పారో, తర్వాత ఏమైందో చెప్పండి: I was told …, but nothing has been done. తర్వాత మర్యాదగా అడగండి: Could you tell me …?",
      },
      bridge: {
        te: ["వారంలో అయిపోతుందని", "నాకు చెప్పారు,", "కానీ ఏ పనీ జరగలేదు"],
        en: [
          { text: "I was told", role: "action" },
          { text: "it would be done in a week,", role: "what" },
          { text: "but nothing has been done", role: "action" },
        ],
      },
      examples: [
        { en: "I was told it would be done in a week, but nothing has been done.", te: "వారంలో అయిపోతుందని నాకు చెప్పారు, కానీ ఏ పనీ జరగలేదు." },
        { en: "Could you tell me when it will be fixed?", te: "అది ఎప్పుడు బాగుచేస్తారో చెప్తారా?" },
        { en: "I was assured it would be repaired by Friday.", te: "శుక్రవారంలోపు రిపేర్ చేస్తామని నాకు మాట ఇచ్చారు." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Which form for which part?", te: "ఏ భాగానికి ఏ form?" },
      items: [
        {
          form: "I was told, I was assured",
          useFor: { en: "What they said to you before.", te: "ఇంతకుముందు మీకు ఏం చెప్పారో." },
          example: { en: "I was assured it would be repaired by Friday.", te: "శుక్రవారంలోపు రిపేర్ చేస్తామని నాకు మాట ఇచ్చారు." },
        },
        {
          form: "Nothing has been done.",
          useFor: { en: "The news now.", te: "ఇప్పటి వార్త." },
          example: { en: "Nothing has been done so far.", te: "ఇప్పటివరకు ఏ పనీ జరగలేదు." },
        },
        {
          form: "It has been pending for …",
          useFor: { en: "How long you have waited.", te: "ఎంత కాలంగా ఎదురుచూస్తున్నారో." },
          example: { en: "My complaint has been pending for three weeks.", te: "మూడు వారాలుగా నా కంప్లైంట్ పెండింగ్‌లో ఉంది." },
        },
        {
          form: "Could you tell me when it will be …?",
          useFor: { en: "A polite question about later.", te: "తర్వాత జరిగేదాని గురించి మర్యాదైన ప్రశ్న." },
          example: { en: "Could you tell me when it will be fixed?", te: "అది ఎప్పుడు బాగుచేస్తారో చెప్తారా?" },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "indian-english",
      wrong: "Please do the needful at the earliest.",
      right: "Could you please fix it by Friday?",
      why: {
        en: "Do the needful is old office English, and it says nothing clear. Say exactly what you want and by when.",
        te: "do the needful పాత ఆఫీస్ ఇంగ్లీష్, దానితో ఏం కావాలో స్పష్టంగా తెలీదు. ఏం కావాలో, ఎప్పటిలోపు కావాలో సూటిగా చెప్పండి.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "question",
      wrong: "Could you tell me when will it be fixed?",
      right: "Could you tell me when it will be fixed?",
      why: {
        en: "After Could you tell me, keep the normal order: it will, not will it.",
        te: "Could you tell me తర్వాత మామూలు వరుసే: will it కాదు, it will.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "A clerk promised your complaint would be done in a week. Three weeks later, tell the officer what the clerk said.",
        te: "వారంలో పని అవుతుందని ఒక క్లర్క్ మాట ఇచ్చారు. మూడు వారాల తర్వాత, ఆ క్లర్క్ ఏం చెప్పారో ఆఫీసర్ గారికి చెప్పండి.",
      },
      options: ["I was told it would be done in a week.", "I told it would be done in a week.", "I was told it will done in a week."],
      answer: 0,
      why: {
        en: "Someone told you, so say I was told; I told means you said it to someone.",
        te: "మీకు ఎవరో చెప్పారు, అందుకే I was told; I told అంటే మీరు ఎవరికో చెప్పారని.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      fixIt: "article",
      sentence: "My streetlight complaint was registered ___ month ago.",
      te: "నా వీధిలైట్ కంప్లైంట్ నెల క్రితం రిజిస్టర్ చేశారు.",
      options: ["a", "an", "the"],
      answer: 0,
      why: {
        en: "Ago needs a length of time with a or one; month starts with a consonant sound, so a.",
        te: "ago ముందు a లేదా one తో కాలం రావాలి; month హల్లు శబ్దంతో మొదలవుతుంది, అందుకే a.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "he-she-s",
      prompt: {
        en: "Tell the officer that the lineman visits every week, but the light is still not working.",
        te: "lineman ప్రతి వారం వస్తారు, కానీ లైట్ ఇంకా పనిచేయట్లేదని ఆఫీసర్ గారికి చెప్పండి.",
      },
      options: [
        "The lineman comes every week, but the light isn't fixed.",
        "The lineman come every week, but the light isn't fixed.",
        "The lineman comes every week, but the light isn't fix.",
      ],
      answer: 0,
      why: {
        en: "One person, the lineman, takes s on comes; after isn't, use the done word fixed.",
        te: "lineman ఒక్కరే, అందుకే comes కి s; isn't తర్వాత done word fixed రావాలి.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "be",
      sentence: "Nothing has done about my complaint so far.",
      wrongIndex: 2,
      fix: "Nothing has been done about my complaint so far.",
      why: {
        en: "The work is done by someone, so add been before done. Telugu ఏ పనీ జరగలేదు hides this.",
        te: "పని ఎవరో చేయాలి, అందుకే done ముందు been చేర్చాలి. తెలుగులో 'ఏ పనీ జరగలేదు' లో ఇది కనిపించదు.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "state-ing",
      situation: {
        en: "You have called the municipal office many times about the streetlight. Tell the officer, firmly and politely.",
        te: "వీధిలైట్ గురించి మున్సిపల్ ఆఫీస్‌కి చాలాసార్లు ఫోన్ చేశారు. ఆఫీసర్ గారికి గట్టిగా, మర్యాదగా చెప్పండి.",
      },
      expected: [
        "I've called repeatedly, but nothing has been done.",
        "I have called many times, but nothing has been done.",
        "I've called many times, but it hasn't been fixed.",
      ],
      options: [
        "I've called repeatedly, but nothing has been done.",
        "I'm calling repeatedly, but nothing has been done.",
        "I've called repeatedly. Your office is useless!",
      ],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      situation: {
        en: "The officer says the work will be done soon. You want a clear date. Ask politely.",
        te: "పని త్వరలో అవుతుందని ఆఫీసర్ గారు చెప్పారు. మీకు స్పష్టమైన తేదీ కావాలి. మర్యాదగా అడగండి.",
      },
      expected: ["Could you tell me when it will be done?", "Could you give me a date, please?", "By when will it be done, please?"],
      options: ["Could you tell me when it will be done?", "Could you tell me when will it be done?", "When? Tell me the exact date now."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "The streetlight complaint", te: "వీధిలైట్ కంప్లైంట్" },
    scene: {
      en: "Three weeks ago, you registered a grievance about the streetlight outside your house. It is still off, so you call the municipal office again.",
      te: "మూడు వారాల క్రితం మీ ఇంటి బయట వీధిలైట్ గురించి ఫిర్యాదు చేశారు. ఇంకా వెలగట్లేదు, అందుకే మున్సిపల్ ఆఫీస్‌కి మళ్ళీ ఫోన్ చేశారు.",
    },
    partner: { en: "Jyothi (municipal office)", te: "జ్యోతి (మున్సిపల్ ఆఫీస్)" },
    skills: [
      { id: "passive", label: { en: "Was told, has been done", te: "చెప్పారు, అయింది: was told, has been done" } },
      { id: "firm", label: { en: "Firm but polite", te: "గట్టిగా, మర్యాదగా" } },
    ],
    turns: [
      {
        partner: "Good morning. Municipal office, complaints section. How can I help you?",
        te: "గుడ్ మార్నింగ్. మున్సిపల్ ఆఫీస్, కంప్లైంట్స్ సెక్షన్. చెప్పండి, ఏం కావాలి?",
        hint: { en: "Greet her, and say you are calling again about a streetlight complaint.", te: "పలకరించి, వీధిలైట్ కంప్లైంట్ గురించి మళ్ళీ ఫోన్ చేశానని చెప్పండి." },
        replies: [
          { say: "Good morning. I'm calling again about my streetlight complaint.", good: true, skill: "firm" },
          { say: "Good morning. Myself Sai, calling about my streetlight complaint.", good: false, skill: "firm", fixIt: "indian-english" },
        ],
      },
      {
        partner: "May I have the complaint number, please?",
        te: "కంప్లైంట్ నంబర్ చెప్తారా?",
        hint: { en: "Give the number, and say how long it has been pending.", te: "నంబర్ చెప్పి, ఎంత కాలంగా పెండింగ్‌లో ఉందో చెప్పండి." },
        replies: [
          { say: "It's six two four one. It has been pending for three weeks.", good: true, skill: "passive" },
          { say: "It's six two four one. It is pending since three weeks.", good: false, skill: "passive", fixIt: "duration" },
        ],
      },
      {
        partner: "I see. It has been sent to the engineer. It will be done soon.",
        te: "అలాగా. ఇంజనీర్ గారికి పంపించాం. త్వరలో అవుతుంది.",
        hint: { en: "Say what you were promised before, and that the work hasn't started.", te: "ఇంతకుముందు మీకు ఏం మాట ఇచ్చారో, పని ఇంకా మొదలవ్వలేదని చెప్పండి." },
        replies: [
          { say: "I was assured it would be done in a week, but nothing has been done.", good: true, skill: "passive" },
          {
            say: "Soon, soon! You people always say that.",
            good: false,
            skill: "firm",
            react: { en: "I understand you're upset. Let me check properly.", te: "మీకు కోపం వచ్చిందని అర్థమైంది అండీ. సరిగ్గా చూస్తాను." },
          },
        ],
      },
      {
        partner: "I'm sorry. I'll escalate it to the engineer today. It will be fixed by Friday.",
        te: "సారీ అండీ. ఈ రోజే ఇంజనీర్ గారి దృష్టికి తీసుకెళ్తాను. శుక్రవారంలోపు బాగుచేస్తారు.",
        hint: { en: "Thank her, and ask her to send you an SMS when the work is finished.", te: "థాంక్స్ చెప్పి, పని అయిపోయాక SMS పంపమని అడగండి." },
        replies: [
          { say: "Thank you. Please send me an SMS when it's fixed.", good: true, skill: "firm" },
          { say: "Thank you. Please send me an SMS when it will be fixed.", good: false, skill: "passive" },
        ],
      },
    ],
  },
};
