import type { Lesson } from "../../types";

/** Week 100, Day 2 (CURRICULUM §6): present perfect for achievements; can now — I've learned to talk to the doctor in English. Now I can follow the news and call customer care myself. */
export const day: Lesson = {
  id: "english-journey-what-ive-learned",
  kind: "lesson",
  title: { en: "What I've Learned", te: "ఇప్పటివరకు నేర్చుకున్నది" },
  subtitle: "I've learned … Now I can …",
  summary: {
    en: "Talk about what you have achieved: I've learned to talk to the doctor in English. Now I can follow the news.",
    te: "మీరు సాధించినవి చెప్పండి: I've learned to talk to the doctor in English. Now I can follow the news.",
  },
  seo: {
    title: "Talking About What You've Learned in English for Telugu Speakers",
    description:
      "Say I've learned to talk to the doctor in English and Now I can follow the news. Simple lessons for Telugu speakers on achievements.",
  },
  pattern: [
    { text: "I", role: "who" },
    { text: "'ve learned", role: "action" },
    { text: "to talk to the doctor", role: "what" },
    { text: "in English.", role: "what" },
  ],
  core: [
    { en: "I've learned to talk to the doctor in English.", te: "డాక్టర్‌తో ఇంగ్లీష్‌లో మాట్లాడటం నేర్చుకున్నాను.", extra: ["learn"] },
    { en: "Now I can follow the news in English.", te: "ఇప్పుడు ఇంగ్లీష్ వార్తలు అర్థం చేసుకోగలను.", extra: ["could"] },
    { en: "I can call customer care by myself now.", te: "ఇప్పుడు customer care కి నేనే స్వయంగా ఫోన్ చేయగలను.", extra: ["to"] },
    { en: "I've learned a lot of new words.", te: "చాలా కొత్త పదాలు నేర్చుకున్నాను.", extra: ["word"] },
    { en: "I have been learning English for almost two years.", te: "దాదాపు రెండేళ్ళుగా ఇంగ్లీష్ నేర్చుకుంటున్నాను.", extra: ["since"] },
    { en: "My vocabulary has grown a lot since I started.", te: "మొదలుపెట్టినప్పటి నుంచి నాకు వచ్చిన ఇంగ్లీష్ పదాలు బాగా పెరిగాయి." },
    { en: "I've come a long way since my first lesson.", te: "మొదటి పాఠం నుంచి ఇప్పటికి చాలా ముందుకు వచ్చాను." },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Write down two things you can do in English now that you couldn't do before. Say them aloud with Now I can …",
    te: "ముందు చేయలేనివి, ఇప్పుడు ఇంగ్లీష్‌లో చేయగలిగే రెండు పనులు రాసుకోండి. Now I can … అని గట్టిగా చెప్పండి.",
  },
  words: [
    { en: "achievement", te: "సాధించినది, విజయం" },
    { en: "milestone", te: "ముఖ్యమైన మజిలీ, మైలురాయి" },
    { en: "vocabulary", te: "తెలిసిన పదాలు, పద సంపద" },
    { en: "by myself", te: "నేనే స్వయంగా, ఎవరి సాయం లేకుండా" },
    { en: "come a long way", te: "చాలా ముందుకు రావడం, బాగా మెరుగవడం" },
  ],
  grammar: ["present-perfect", "can-could", "present-perfect-continuous"],
  topics: ["people", "feelings", "phone"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "What you've learned, what you can do", te: "నేర్చుకున్నవి, ఇప్పుడు చేయగలిగేవి" },
      body: {
        en: "For what you have learned up to today, use have with a done word: I've learned. For what you are able to do now, use can: Now I can follow the news.",
        te: "ఇప్పటివరకు నేర్చుకున్నదానికి have + done word: I've learned. ఇప్పుడు చేయగలిగేదానికి can: Now I can follow the news.",
      },
      bridge: {
        te: ["నేను", "డాక్టర్‌తో మాట్లాడటం", "ఇంగ్లీష్‌లో", "నేర్చుకున్నాను"],
        en: [
          { text: "I", role: "who" },
          { text: "'ve learned", role: "action" },
          { text: "to talk to the doctor", role: "what" },
          { text: "in English.", role: "what" },
        ],
      },
      examples: [
        { en: "I've learned to talk to the doctor in English.", te: "డాక్టర్‌తో ఇంగ్లీష్‌లో మాట్లాడటం నేర్చుకున్నాను." },
        { en: "Now I can follow the news in English.", te: "ఇప్పుడు ఇంగ్లీష్ వార్తలు అర్థం చేసుకోగలను." },
        { en: "I've learned a lot of new words.", te: "చాలా కొత్త పదాలు నేర్చుకున్నాను." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "I've learned, I can, or I learned?", te: "I've learned, I can, I learned: ఏది?" },
      items: [
        {
          form: "I've learned …",
          useFor: { en: "A result you have now, with no time given.", te: "సమయం చెప్పకుండా, ఇప్పుడు మీ దగ్గర ఉన్న ఫలితం." },
          example: { en: "I've learned a lot of new words.", te: "చాలా కొత్త పదాలు నేర్చుకున్నాను." },
        },
        {
          form: "Now I can …",
          useFor: { en: "What you are able to do today.", te: "ఈ రోజు మీరు చేయగలిగేది." },
          example: { en: "I can call customer care by myself now.", te: "ఇప్పుడు customer care కి నేనే స్వయంగా ఫోన్ చేయగలను." },
        },
        {
          form: "I have been learning … for …",
          useFor: { en: "Something that began then and still goes on.", te: "అప్పుడు మొదలై ఇప్పటికీ సాగుతున్నది." },
          example: { en: "I have been learning English for almost two years.", te: "దాదాపు రెండేళ్ళుగా ఇంగ్లీష్ నేర్చుకుంటున్నాను." },
        },
        {
          form: "I learned … last year",
          useFor: { en: "With a finished time: last year, in March.", te: "అయిపోయిన సమయంతో: last year, in March." },
          example: { en: "I learned to use WhatsApp last year.", te: "పోయిన ఏడాది WhatsApp వాడటం నేర్చుకున్నాను." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "duration",
      wrong: "I am learning English since two years.",
      right: "I have been learning English for two years.",
      why: {
        en: "For a time that is still going on, English uses have been with -ing, and for with a length of time.",
        te: "ఇప్పటికీ సాగుతున్న కాలానికి have been + -ing; ఎంత కాలం అని చెప్పడానికి for వాడాలి.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "preposition",
      wrong: "I can call to customer care by myself.",
      right: "I can call customer care by myself.",
      why: {
        en: "Call needs no to before a person or an office. Telugu కి makes people add it.",
        te: "call తర్వాత మనిషి, ఆఫీస్ పేరు వస్తే to అక్కర్లేదు. తెలుగు 'కి' వల్ల to చేర్చేస్తాం.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "article",
      prompt: {
        en: "Your neighbour asks how your friend Usha is doing with her English. Say she reads an English newspaper daily now.",
        te: "మీ స్నేహితురాలు ఉష గారి ఇంగ్లీష్ ఎలా ఉందని పక్కింటివారు అడిగారు. ఆవిడ ఇప్పుడు రోజూ ఇంగ్లీష్ పేపర్ చదువుతారని చెప్పండి.",
      },
      options: [
        "She reads an English newspaper every day now.",
        "She reads English newspaper every day now.",
        "She read an English newspaper every day now.",
      ],
      answer: 0,
      why: {
        en: "One newspaper needs an before it, and one person's daily habit takes s on the verb.",
        te: "ఒక newspaper కాబట్టి ముందు an కావాలి; ఒక్కరు రోజూ చేసే పనికి verb కి s వస్తుంది.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "I've ___ a long way since my first lesson.",
      te: "మొదటి పాఠం నుంచి ఇప్పటికి చాలా ముందుకు వచ్చాను.",
      options: ["come", "came", "coming"],
      answer: 0,
      why: {
        en: "After have, use the done word, and for come it is come again; came is the plain past.",
        te: "have తర్వాత done word వస్తుంది; come కి అది come నే. came సాదా past.",
      },
    },
    {
      id: "p3",
      type: "readIt",
      kind: "message",
      heading: "EnglishEasy",
      lines: [
        "100 weeks of English. Well done!",
        "You have finished 100 weeks of lessons.",
        "You have learned more than 2,000 words.",
        "Keep going: Week 101 is ready for you.",
      ],
      prompt: { en: "This message came up on your phone. What does it tell you?", te: "మీ ఫోన్‌లో ఈ మెసేజ్ వచ్చింది. ఇది మీకు ఏం చెప్తోంది?" },
      options: [
        "You have finished 100 weeks, and the next week is ready.",
        "You must start the course again from Week 1.",
        "You have to pay before you can start Week 101.",
      ],
      answer: 0,
      why: {
        en: "The first lines praise your hundred weeks, and the last line says the next week is waiting.",
        te: "మొదటి లైన్లు మీ వంద వారాలని మెచ్చుకుంటున్నాయి; చివరి లైన్ తర్వాతి వారం సిద్ధంగా ఉందని చెప్తోంది.",
      },
      say: "100 weeks of English. Well done!",
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "he-she-s",
      sentence: "My friend Ramesh speak English with me every evening.",
      wrongIndex: 3,
      fix: "My friend Ramesh speaks English with me every evening.",
      why: {
        en: "Telugu changes the verb for every person, but English adds s only for he, she or one person.",
        te: "తెలుగులో ప్రతి మనిషికీ verb మారుతుంది; ఇంగ్లీష్‌లో he, she, ఒక్కరికే verb కి s వస్తుంది.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "duration",
      situation: {
        en: "A new member at the English club asks how long you have been learning. Say almost two years.",
        te: "ఇంగ్లీష్ క్లబ్‌లో కొత్తగా చేరిన ఒకరు మీరు ఎంత కాలంగా నేర్చుకుంటున్నారని అడిగారు. దాదాపు రెండేళ్ళని చెప్పండి.",
      },
      expected: [
        "I've been learning for almost two years.",
        "I have been learning English for almost two years.",
        "For almost two years.",
      ],
      options: ["I've been learning for almost two years.", "I am learning since almost two years.", "I've been learning since almost two years."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      situation: {
        en: "Your cousin asks what you can do in English now. Say you have learned to call customer care without help.",
        te: "ఇప్పుడు ఇంగ్లీష్‌లో ఏమేం చేయగలరని మీ కజిన్ అడిగారు. ఎవరి సాయం లేకుండా customer care కి ఫోన్ చేయడం నేర్చుకున్నారని చెప్పండి.",
      },
      expected: [
        "I've learned to call customer care by myself.",
        "I can call customer care by myself now.",
        "Now I can call customer care myself.",
      ],
      options: [
        "I've learned to call customer care by myself.",
        "I've learn to call customer care by myself.",
        "I've learned to call to customer care by myself.",
      ],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "At the tea stall", te: "టీ కొట్టు దగ్గర" },
    scene: {
      en: "You are reading an English newspaper at the tea stall. Your neighbour Suresh sees you and comes over.",
      te: "టీ కొట్టు దగ్గర మీరు ఇంగ్లీష్ పేపర్ చదువుతున్నారు. పక్కింటి సురేష్ గారు చూసి మీ దగ్గరికి వచ్చారు.",
    },
    partner: { en: "Suresh (a neighbour)", te: "సురేష్ (పక్కింటివారు)" },
    voice: "b",
    skills: [
      { id: "learned", label: { en: "Saying what you've learned", te: "నేర్చుకున్నవి చెప్పడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Good morning! An English paper? Since when do you read that?",
        te: "గుడ్ మార్నింగ్! ఇంగ్లీష్ పేపరా? ఎప్పటినుంచి చదువుతున్నారు?",
        hint: { en: "Greet him, and say how long you have been learning English.", te: "ఆయనకి గుడ్ మార్నింగ్ చెప్పి, ఎంత కాలంగా ఇంగ్లీష్ నేర్చుకుంటున్నారో చెప్పండి." },
        replies: [
          { say: "Good morning! I've been learning English for almost two years.", good: true, skill: "learned" },
          { say: "Good morning! I am learning English since two years.", good: false, skill: "learned", fixIt: "duration" },
        ],
      },
      {
        partner: "That's great! What can you do in English now?",
        te: "చాలా బాగుంది! ఇప్పుడు ఇంగ్లీష్‌లో ఏమేం చేయగలరు?",
        hint: { en: "Name two things you can do now, from your own life.", te: "ఇప్పుడు మీరు చేయగలిగే రెండు పనులు, మీ సొంత జీవితం నుంచి చెప్పండి." },
        replies: [
          { say: "I can follow the news, and I can talk to the doctor.", good: true, skill: "learned" },
          { say: "Now I can call customer care and read short messages.", good: true, skill: "learned" },
          { say: "I can follows the news, and I can talks to the doctor.", good: false, skill: "learned" },
        ],
      },
      {
        partner: "Wow. What's your biggest achievement so far?",
        te: "అబ్బా. ఇప్పటివరకు మీరు సాధించినవాటిలో పెద్దది ఏంటి?",
        hint: { en: "Tell him one thing you are proud of doing in English.", te: "ఇంగ్లీష్‌లో మీరు చేసి గర్వపడిన ఒక పని చెప్పండి." },
        replies: [
          { say: "Last week, I called the gas agency by myself. That was a milestone!", good: true, skill: "learned" },
          {
            say: "Achievement? I know more English than you now, Suresh!",
            good: false,
            skill: "polite",
            react: { en: "Oh! You didn't have to say it like that.", te: "అయ్యో! అలా అనాల్సిన అవసరం లేదు కదండీ." },
          },
        ],
      },
      {
        partner: "You've really come a long way. Maybe I should start too!",
        te: "మీరు నిజంగా చాలా ముందుకు వచ్చారు. నేను కూడా మొదలుపెట్టాలేమో!",
        hint: { en: "Thank him, and encourage him to begin.", te: "థాంక్స్ చెప్పి, ఆయన్ని కూడా మొదలుపెట్టమని ప్రోత్సహించండి." },
        replies: [
          { say: "Thank you! Please do. It's never too late to learn.", good: true, skill: "polite" },
          { say: "Thank you! Please do. It's never too late to learning.", good: false, skill: "polite" },
        ],
      },
    ],
  },
};
