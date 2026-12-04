import type { Lesson } from "../../types";

/** Week 86, Day 2 (CURRICULUM §6): reported wh- questions in statement order (Fix-it 3) — The officer asked where I lived. */
export const day: Lesson = {
  id: "they-asked-where-i-lived",
  kind: "lesson",
  title: { en: "He Asked Where I Lived", te: "ఎక్కడ ఉంటారని అడిగారు" },
  subtitle: "asked where I lived, not where did I live",
  summary: {
    en: "Learn to pass on a where, when or how question in normal order: The officer asked where I lived and how long I had lived there.",
    te: "ఎక్కడ, ఎప్పుడు, ఎలా అని అడిగిన ప్రశ్నని మామూలు వరుసలో చెప్పడం నేర్చుకుందాం: The officer asked where I lived and how long I had lived there.",
  },
  seo: {
    title: "Reported Wh- Questions in English for Telugu Speakers",
    description:
      "Say He asked where I lived, not where did I live. Simple lessons for Telugu speakers on passing on questions in the right order.",
  },
  pattern: [
    { text: "The officer", role: "who" },
    { text: "asked", role: "action" },
    { text: "where", role: "what" },
    { text: "I lived.", role: "what" },
  ],
  core: [
    { en: "The officer asked where I lived.", te: "నేను ఎక్కడ ఉంటానని ఆఫీసర్ అడిగారు.", extra: ["did"] },
    { en: "She asked me what time the shop opened.", te: "షాప్ ఎన్నింటికి తెరుస్తారని ఆవిడ నన్ను అడిగారు.", extra: ["does"] },
    { en: "He asked how many people lived in the house.", te: "ఇంట్లో ఎంత మంది ఉంటారని ఆయన అడిగారు.", extra: ["do"] },
    { en: "She asked what my occupation was.", te: "నా వృత్తి ఏంటని ఆవిడ అడిగారు.", extra: ["is"] },
    { en: "He asked when I had moved to this colony.", te: "నేను ఈ కాలనీకి ఎప్పుడు వచ్చానని ఆయన అడిగారు.", extra: ["did"] },
    { en: "The officer asked how long I had lived there.", te: "నేను అక్కడ ఎన్నాళ్ళుగా ఉంటున్నానని ఆఫీసర్ అడిగారు.", extra: ["have"] },
    { en: "She wanted to know who the head of the household was.", te: "ఇంటి పెద్ద ఎవరని ఆవిడ తెలుసుకోవాలనుకున్నారు.", extra: ["is"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Ask a shopkeeper today what time the shop closes. Later, say it aloud: I asked what time the shop closed.",
    te: "ఈ రోజు ఏదైనా షాప్‌లో ఎన్నింటికి మూసేస్తారని అడగండి. తర్వాత ఇలా గట్టిగా చెప్పండి: I asked what time the shop closed.",
  },
  words: [
    { en: "asked where", te: "ఎక్కడ అని అడిగారు" },
    { en: "asked how long", te: "ఎన్నాళ్ళుగా అని అడిగారు" },
    { en: "household", te: "ఇల్లు, ఇంట్లో ఉండేవాళ్ళందరూ" },
    { en: "occupation", te: "వృత్తి, ఏం పని చేస్తారో" },
    { en: "head of the household", te: "ఇంటి పెద్ద" },
  ],
  grammar: ["reported-speech", "question-words", "past-perfect"],
  topics: ["offices", "neighbours", "people"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Passed-on questions keep normal order", te: "చెప్పే ప్రశ్నలో మామూలు వరుస" },
      body: {
        en: "To pass on a where, when or how question, say the question word, then the person, then the action: asked where I lived. No do, does or did.",
        te: "ఎక్కడ, ఎప్పుడు, ఎలా ప్రశ్నని చెప్పాలంటే ప్రశ్న పదం, తర్వాత మనిషి, తర్వాత పని: asked where I lived. do, does, did రావు.",
      },
      bridge: {
        te: ["నేను", "ఎక్కడ", "ఉంటానని", "ఆఫీసర్ అడిగారు"],
        en: [
          { text: "The officer", role: "who" },
          { text: "asked", role: "action" },
          { text: "where", role: "what" },
          { text: "I lived.", role: "what" },
        ],
      },
      examples: [
        { en: "The officer asked where I lived.", te: "నేను ఎక్కడ ఉంటానని ఆఫీసర్ అడిగారు." },
        { en: "She asked me what time the shop opened.", te: "షాప్ ఎన్నింటికి తెరుస్తారని ఆవిడ నన్ను అడిగారు." },
        { en: "He asked how many people lived in the house.", te: "ఇంట్లో ఎంత మంది ఉంటారని ఆయన అడిగారు." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "From question to passed-on question", te: "ప్రశ్న నుంచి చెప్పే ప్రశ్న" },
      items: [
        {
          form: "Where do you live? asked where I lived",
          useFor: { en: "Do, does and did go away; the action moves back in time.", te: "do, does, did పోతాయి; పని గతంలోకి వెళ్తుంది." },
          example: { en: "The officer asked where I lived.", te: "నేను ఎక్కడ ఉంటానని ఆఫీసర్ అడిగారు." },
        },
        {
          form: "What time does it open? asked what time it opened",
          useFor: { en: "The thing comes first, then its action, as in a normal sentence.", te: "ముందు వస్తువు, తర్వాత పని, మామూలు వాక్యంలో లాగా." },
          example: { en: "She asked me what time the shop opened.", te: "షాప్ ఎన్నింటికి తెరుస్తారని ఆవిడ నన్ను అడిగారు." },
        },
        {
          form: "What is your …? asked what my … was",
          useFor: { en: "Is or was goes to the end, after the thing.", te: "is, was చివరికి వెళ్తాయి, ఆ విషయం తర్వాత." },
          example: { en: "She asked what my occupation was.", te: "నా వృత్తి ఏంటని ఆవిడ అడిగారు." },
        },
        {
          form: "How long have you …? asked how long I had …",
          useFor: { en: "Have becomes had, and comes after I.", te: "have అనేది had అవుతుంది, I తర్వాత వస్తుంది." },
          example: { en: "The officer asked how long I had lived there.", te: "నేను అక్కడ ఎన్నాళ్ళుగా ఉంటున్నానని ఆఫీసర్ అడిగారు." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "question",
      wrong: "The officer asked where did I live.",
      right: "The officer asked where I lived.",
      why: {
        en: "You are not asking; you are telling what he asked. So drop did, and put I before the action.",
        te: "మీరు ప్రశ్న అడగట్లేదు, ఆయన అడిగింది చెప్తున్నారు. అందుకే did తీసేసి, పని కంటే ముందు I పెట్టండి.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "question",
      wrong: "She asked me what time does the shop open.",
      right: "She asked me what time the shop opened.",
      why: {
        en: "Does belongs only to the real question. When you pass it on, drop does and put open in the past.",
        te: "does అసలు ప్రశ్నలోనే ఉంటుంది. మీరు చెప్పేటప్పుడు does తీసేసి, open ని గతంలో చెప్పండి.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "question",
      prompt: {
        en: "The survey worker asked you: When did you move here? Tell your neighbour what she asked.",
        te: "survey చేసే ఆవిడ మిమ్మల్ని When did you move here? అని అడిగారు. ఆవిడ ఏం అడిగారో పక్కింటివారికి చెప్పండి.",
      },
      options: ["She asked when I had moved here.", "She asked when did I move here.", "She asked when have I moved here."],
      answer: 0,
      why: {
        en: "A passed-on question keeps normal order: no did, and I comes before the action.",
        te: "చెప్పే ప్రశ్నలో మామూలు వరుసే: did రాదు, పని కంటే ముందు I వస్తుంది.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "He asked how many people ___ in the house.",
      te: "ఇంట్లో ఎంత మంది ఉంటారని ఆయన అడిగారు.",
      options: ["lived", "did live", "do live"],
      answer: 0,
      why: {
        en: "The action comes straight after people, in the past, with no do or did.",
        te: "people తర్వాత నేరుగా పని, గతంలో; do, did రావు.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "he-she-s",
      prompt: {
        en: "Tell your neighbour about the survey worker: she comes to every house once a year.",
        te: "survey చేసే ఆవిడ గురించి పక్కింటివారికి చెప్పండి: ఆవిడ ఏడాదికి ఒకసారి ప్రతి ఇంటికీ వస్తారు.",
      },
      options: ["She visits every house once a year.", "She visit every house once a year.", "She is visiting every house once a year."],
      answer: 0,
      why: {
        en: "One person, she, takes s on the verb, and once a year is a habit, so no -ing.",
        te: "ఒక్కరు (she) కాబట్టి verb కి s; ఏడాదికి ఒకసారి అనేది అలవాటు, అందుకే -ing రాదు.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "article",
      sentence: "She asked me where nearest ration shop was.",
      wrongIndex: 4,
      fix: "She asked me where the nearest ration shop was.",
      why: {
        en: "Nearest always needs the before it; Telugu has no word like the, so it is easy to forget.",
        te: "nearest ముందు ఎప్పుడూ the కావాలి; తెలుగులో the లాంటి పదం లేదు, అందుకే మర్చిపోతాం.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "question",
      situation: {
        en: "The officer asked you: How long have you lived here? Tell your friend what he asked.",
        te: "ఆఫీసర్ మిమ్మల్ని How long have you lived here? అని అడిగారు. ఆయన ఏం అడిగారో స్నేహితులకి చెప్పండి.",
      },
      expected: ["He asked how long I had lived there.", "He asked me how long I had lived there.", "He asked how long I'd lived there."],
      options: ["He asked how long I had lived there.", "He asked how long had I lived there.", "He asked how long I am living there."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "plural",
      situation: {
        en: "The survey worker asks how many people live in your house. There are three. Tell her.",
        te: "మీ ఇంట్లో ఎంత మంది ఉంటారని survey చేసే ఆవిడ అడుగుతున్నారు. ముగ్గురు ఉంటారు. ఆవిడకి చెప్పండి.",
      },
      expected: ["Three people live in my house.", "There are three people in my house.", "Three people live here."],
      options: ["Three people live in my house.", "Three peoples live in my house.", "Three people lives in my house."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "The survey worker's questions", te: "survey ఆవిడ అడిగిన ప్రశ్నలు" },
    scene: {
      en: "A survey worker came this morning while your neighbour Imran was out. Now he is back and comes to ask you about it.",
      te: "ఈ రోజు పొద్దున పక్కింటి ఇమ్రాన్ గారు బయటికి వెళ్ళినప్పుడు ఒక survey ఆవిడ వచ్చారు. ఇప్పుడు ఆయన తిరిగొచ్చి, మిమ్మల్ని దాని గురించి అడుగుతున్నారు.",
    },
    partner: { en: "Imran (your neighbour)", te: "ఇమ్రాన్ (పక్కింటివారు)" },
    voice: "b",
    skills: [
      { id: "report", label: { en: "Passing on questions", te: "అడిగిన ప్రశ్నలు చెప్పడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Hello! I heard a survey worker came this morning. What did she want?",
        te: "హలో! ఈ రోజు పొద్దున ఒక survey ఆవిడ వచ్చారని విన్నాను. ఆవిడకి ఏం కావాలి?",
        hint: { en: "Say yes, and pass on her first question: the number of people in his house.", te: "అవును అని చెప్పి, ఆవిడ మొదటి ప్రశ్న చెప్పండి: ఆయన ఇంట్లో ఎంత మంది ఉంటారని." },
        replies: [
          { say: "Yes. She asked how many people lived in your house.", good: true, skill: "report" },
          { say: "Yes. She asked how many people do live in your house.", good: false, skill: "report", fixIt: "question" },
        ],
      },
      {
        partner: "Okay. Did she ask anything else?",
        te: "సరే. ఇంకా ఏమైనా అడిగారా?",
        hint: { en: "Say she also wanted to know his occupation and the year he came to the colony.", te: "ఆయన వృత్తి ఏంటో, కాలనీకి ఏ సంవత్సరం వచ్చారో కూడా ఆవిడ తెలుసుకోవాలనుకున్నారని చెప్పండి." },
        replies: [
          { say: "She asked what your occupation was and when you moved here.", good: true, skill: "report" },
          { say: "She asked what was your occupation and when did you move here.", good: false, skill: "report", fixIt: "question" },
          {
            say: "Why should I remember all that? Ask her yourself.",
            good: false,
            skill: "polite",
            react: { en: "Oh, sorry. I only thought you might know.", te: "అయ్యో, సారీ అండీ. మీకు తెలుస్తుందేమో అనుకున్నాను, అంతే." },
          },
        ],
      },
      {
        partner: "I'm retired, so that's easy. Will she come again?",
        te: "నేను రిటైర్ అయ్యాను, అది చెప్పడం సులువే. ఆవిడ మళ్ళీ వస్తారా?",
        hint: { en: "Say yes, and pass on what she said about Saturday.", te: "అవును అని చెప్పి, శనివారం గురించి ఆవిడ ఏం చెప్పారో చెప్పండి." },
        replies: [
          { say: "Yes. She said she would come back on Saturday.", good: true, skill: "report" },
          { say: "Yes. She said she would come back in Saturday.", good: false, skill: "report", fixIt: "preposition" },
        ],
      },
      {
        partner: "Thank you so much for your help.",
        te: "మీ సహాయానికి చాలా థాంక్స్ అండీ.",
        hint: { en: "Say it was no trouble, and offer to help again.", te: "ఇబ్బంది ఏమీ లేదని చెప్పి, మళ్ళీ సహాయం చేస్తానని చెప్పండి." },
        replies: [
          { say: "No problem at all. I'm happy to help anytime.", good: true, skill: "polite" },
          { say: "Mention not. I'm happy to help anytime.", good: false, skill: "polite", fixIt: "indian-english" },
        ],
      },
    ],
  },
};
