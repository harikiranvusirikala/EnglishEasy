import type { Lesson } from "../../types";

/** Week 86, Day 1 (CURRICULUM §6): reported yes / no questions with if and whether — The nurse asked if I had eaten anything. */
export const day: Lesson = {
  id: "they-asked-if-i-had-eaten",
  kind: "lesson",
  title: { en: "She Asked If I Had Eaten", te: "తిన్నారా అని అడిగారు" },
  subtitle: "asked if, asked whether",
  summary: {
    en: "Learn to pass on a yes or no question: The nurse asked if I had eaten anything. He asked whether I had my Aadhaar card.",
    te: "అవునా, లేదా అని అడిగిన ప్రశ్నని ఇంకొకరికి చెప్పడం నేర్చుకుందాం: The nurse asked if I had eaten anything. He asked whether I had my Aadhaar card.",
  },
  seo: {
    title: "Reported Yes or No Questions in English for Telugu Speakers",
    description:
      "Say The nurse asked if I had eaten anything and He asked whether I had my Aadhaar card. Simple lessons for Telugu speakers.",
  },
  pattern: [
    { text: "The nurse", role: "who" },
    { text: "asked", role: "action" },
    { text: "if I had eaten", role: "what" },
    { text: "anything.", role: "what" },
  ],
  core: [
    { en: "The nurse asked if I had eaten anything.", te: "నేను ఏమైనా తిన్నానా అని నర్స్ అడిగారు.", extra: ["did"] },
    { en: "He asked whether I had my Aadhaar card.", te: "నా దగ్గర ఆధార్ కార్డ్ ఉందా అని ఆయన అడిగారు.", extra: ["do"] },
    { en: "She asked if I was allergic to any medicine.", te: "నాకు ఏ మందైనా allergy ఉందా అని ఆవిడ అడిగారు.", extra: ["am"] },
    { en: "They asked if anyone had come with me.", te: "నాతో ఎవరైనా వచ్చారా అని వాళ్ళు అడిగారు.", extra: ["has"] },
    { en: "The receptionist asked whether I had an appointment.", te: "నాకు appointment ఉందా అని receptionist అడిగారు.", extra: ["do"] },
    { en: "She asked me if I was taking any tablets for BP.", te: "నేను BP కి ఏమైనా tablets వేసుకుంటున్నానా అని ఆవిడ నన్ను అడిగారు.", extra: ["am"] },
    { en: "I told her I hadn't eaten since last night.", te: "నిన్న రాత్రి నుంచి ఏమీ తినలేదని ఆవిడకి చెప్పాను.", extra: ["didn't"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Think of a yes or no question someone asked you today. Say it aloud the passed-on way: The shopkeeper asked if I wanted a bag.",
    te: "ఈ రోజు ఎవరైనా మిమ్మల్ని అడిగిన ఒక అవునా, లేదా ప్రశ్న గుర్తు చేసుకోండి. దాన్ని ఇలా గట్టిగా చెప్పండి: The shopkeeper asked if I wanted a bag.",
  },
  words: [
    { en: "asked if", te: "అవునా అని అడిగారు (తిన్నారా అని అడిగారు లాగా)" },
    { en: "whether", te: "అవునో కాదో అని (if లాగే)" },
    { en: "wanted to know", te: "తెలుసుకోవాలనుకున్నారు" },
    { en: "case sheet", te: "హాస్పిటల్‌లో రోగి వివరాల కాగితం, case sheet" },
    { en: "registration counter", te: "పేరు నమోదు చేసే కౌంటర్" },
  ],
  grammar: ["reported-speech", "indirect-tag-questions", "past-perfect"],
  topics: ["health", "doctor", "people"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Passing on a yes or no question", te: "అవునా, లేదా ప్రశ్నని అందించడం" },
      body: {
        en: "To pass on a yes or no question, say asked if or asked whether. Then say a normal sentence, one step back in time: Have you eaten? becomes asked if I had eaten.",
        te: "అవునా, లేదా ప్రశ్నని చెప్పాలంటే asked if లేదా asked whether, తర్వాత మామూలు వాక్యం, ఒక అడుగు గతంలోకి: Have you eaten? అనేది asked if I had eaten అవుతుంది.",
      },
      bridge: {
        te: ["నేను", "ఏమైనా తిన్నానా", "అని", "నర్స్ అడిగారు"],
        en: [
          { text: "The nurse", role: "who" },
          { text: "asked", role: "action" },
          { text: "if I had eaten", role: "what" },
          { text: "anything.", role: "what" },
        ],
      },
      examples: [
        { en: "The nurse asked if I had eaten anything.", te: "నేను ఏమైనా తిన్నానా అని నర్స్ అడిగారు." },
        { en: "He asked whether I had my Aadhaar card.", te: "నా దగ్గర ఆధార్ కార్డ్ ఉందా అని ఆయన అడిగారు." },
        { en: "She asked if I was allergic to any medicine.", te: "నాకు ఏ మందైనా allergy ఉందా అని ఆవిడ అడిగారు." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "What they asked, how you pass it on", te: "వాళ్ళు అడిగింది, మీరు చెప్పేది" },
      items: [
        {
          form: "asked if …",
          useFor: { en: "Any yes or no question. This is the most common way.", te: "ఏ అవునా, లేదా ప్రశ్నకైనా. ఇదే ఎక్కువగా వాడతారు." },
          example: { en: "The nurse asked if I had eaten anything.", te: "నేను ఏమైనా తిన్నానా అని నర్స్ అడిగారు." },
        },
        {
          form: "asked whether …",
          useFor: { en: "The same meaning, a little more careful. Both are right.", te: "అదే అర్థం, కొంచెం పద్ధతిగా. రెండూ సరైనవే." },
          example: { en: "He asked whether I had my Aadhaar card.", te: "నా దగ్గర ఆధార్ కార్డ్ ఉందా అని ఆయన అడిగారు." },
        },
        {
          form: "Are you …? Do you have …?",
          useFor: { en: "Drop do, and say I was or I had: one step back.", te: "do తీసేసి, I was, I had అనండి: ఒక అడుగు గతంలోకి." },
          example: { en: "She asked if I was allergic to any medicine.", te: "నాకు ఏ మందైనా allergy ఉందా అని ఆవిడ అడిగారు." },
        },
        {
          form: "Has anyone …? Did you …?",
          useFor: { en: "Say had and the done word: had come, had eaten.", te: "had తో పాటు come, eaten లాంటి మాట: had come, had eaten." },
          example: { en: "They asked if anyone had come with me.", te: "నాతో ఎవరైనా వచ్చారా అని వాళ్ళు అడిగారు." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "question",
      wrong: "The nurse asked did I eat anything.",
      right: "The nurse asked if I had eaten anything.",
      why: {
        en: "A passed-on question is not a question any more. Drop did, and add if or whether.",
        te: "అడిగిన ప్రశ్నని మీరు చెప్తున్నప్పుడు అది ప్రశ్న కాదు. did తీసేసి, if లేదా whether చేర్చండి.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "preposition",
      wrong: "He asked to me whether I had my Aadhaar card.",
      right: "He asked me whether I had my Aadhaar card.",
      why: {
        en: "Ask takes the person straight after it, with no to: asked me, asked her.",
        te: "ask తర్వాత నేరుగా మనిషి వస్తారు, మధ్యలో to రాదు: asked me, asked her. తెలుగులో 'నన్ను అడిగారు' లాగే.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "question",
      prompt: {
        en: "At the lab, the nurse asked you: Are you fasting? Tell your friend what she asked.",
        te: "లాబ్‌లో నర్స్ మిమ్మల్ని Are you fasting? అని అడిగారు. ఆవిడ ఏం అడిగారో స్నేహితులకి చెప్పండి.",
      },
      options: ["She asked if I was fasting.", "She asked was I fasting.", "She told if I was fasting."],
      answer: 0,
      why: {
        en: "Questions take asked, then if and the normal order, I before was; told is not for questions.",
        te: "ప్రశ్నకి asked, తర్వాత if, మామూలు వరుస: was కంటే ముందు I; told ప్రశ్నలకి వాడరు.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "The receptionist asked ___ I had an appointment.",
      te: "నాకు appointment ఉందా అని receptionist అడిగారు.",
      options: ["whether", "that", "what"],
      answer: 0,
      why: {
        en: "A yes or no question is passed on with if or whether; that is only for statements.",
        te: "అవునా, లేదా ప్రశ్నని if లేదా whether తో చెప్తాం; that అనేది మామూలు మాటలు చెప్పడానికి మాత్రమే.",
      },
    },
    {
      id: "p3",
      type: "choose",
      prompt: {
        en: "Your friend says: The doctor asked whether I had slept well. What were the doctor's own words?",
        te: "స్నేహితులు The doctor asked whether I had slept well అన్నారు. డాక్టర్ గారు అసలు ఏమన్నారు?",
      },
      options: ["Did you sleep well?", "Sleep well tonight.", "You slept very well."],
      answer: 0,
      why: {
        en: "Asked whether shows a yes or no question, so the doctor's words were a question.",
        te: "asked whether అంటే అవునా, లేదా ప్రశ్న; అందుకే డాక్టర్ గారు అడిగింది ఒక ప్రశ్న.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "question",
      sentence: "He asked whether did I have my Aadhaar card.",
      wrongIndex: 3,
      fix: "He asked whether I had my Aadhaar card.",
      why: {
        en: "After whether, there is no did: keep the normal order, and have moves back to had.",
        te: "whether తర్వాత did రాదు: మామూలు వరుసే, have గతంలోకి వెళ్ళి had అవుతుంది.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "negative-answer",
      situation: {
        en: "Your friend asks: The nurse didn't ask about your sugar, did she? She did ask about it.",
        te: "స్నేహితులు The nurse didn't ask about your sugar, did she? అని అడిగారు. నర్స్ మిమ్మల్ని sugar గురించి అడిగారు.",
      },
      expected: ["Yes, she did. She asked about my sugar.", "Yes, she did.", "Yes, she asked if I had diabetes."],
      options: ["Yes, she did. She asked about my sugar.", "No, she did. She asked about my sugar.", "No. She asked about my sugar."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "article",
      situation: {
        en: "The receptionist asked you: Do you have an appointment? Tell your neighbour what she asked.",
        te: "receptionist మిమ్మల్ని Do you have an appointment? అని అడిగారు. ఆవిడ ఏం అడిగారో పక్కింటివారికి చెప్పండి.",
      },
      expected: ["She asked if I had an appointment.", "She asked whether I had an appointment.", "She asked me if I had an appointment."],
      options: ["She asked if I had an appointment.", "She asked if I had appointment.", "She asked do I have an appointment."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "What the hospital desk asked", te: "హాస్పిటల్ డెస్క్ దగ్గర ఏం అడిగారంటే" },
    scene: {
      en: "You went to the hospital for a blood test this morning. Your friend Jyothi calls to ask how it went.",
      te: "ఈ రోజు పొద్దున మీరు blood test కోసం హాస్పిటల్‌కి వెళ్ళారు. ఎలా జరిగిందో అడగడానికి మీ స్నేహితురాలు జ్యోతి గారు ఫోన్ చేశారు.",
    },
    partner: { en: "Jyothi (a friend)", te: "జ్యోతి (స్నేహితురాలు)" },
    skills: [
      { id: "report", label: { en: "Passing on questions", te: "అడిగిన ప్రశ్నలు చెప్పడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Hello! How was the hospital? Did they do the blood test?",
        te: "హలో! హాస్పిటల్‌లో ఎలా జరిగింది? blood test చేశారా?",
        hint: { en: "Say yes, and pass on the nurse's first question, about food.", te: "అవును అని చెప్పి, తిండి గురించి నర్స్ మొదట అడిగిన ప్రశ్న చెప్పండి." },
        replies: [
          { say: "Yes, they did. First the nurse asked if I had eaten anything.", good: true, skill: "report" },
          { say: "Yes, they did. First the nurse asked had I eaten anything.", good: false, skill: "report", fixIt: "question" },
        ],
      },
      {
        partner: "Oh, for a fasting test. What did they ask at the registration counter?",
        te: "ఓ, fasting test కదా. registration counter దగ్గర ఏం అడిగారు?",
        hint: { en: "Pass on the clerk's question about your Aadhaar card.", te: "మీ ఆధార్ కార్డ్ గురించి క్లర్క్ అడిగిన ప్రశ్న చెప్పండి." },
        replies: [
          { say: "The clerk asked whether I had my Aadhaar card.", good: true, skill: "report" },
          { say: "The clerk asked if I had my Aadhaar card with me.", good: true, skill: "report" },
          { say: "The clerk asked to me whether I had my Aadhaar card.", good: false, skill: "report", fixIt: "preposition" },
        ],
      },
      {
        partner: "Did they ask about your medicines too, for the case sheet?",
        te: "case sheet కోసం మీ మందుల గురించి కూడా అడిగారా?",
        hint: { en: "Say yes, and say what the nurse wanted to know about allergies.", te: "అవును అని చెప్పి, allergy గురించి నర్స్ ఏం తెలుసుకోవాలనుకున్నారో చెప్పండి." },
        replies: [
          { say: "Yes. She asked if I was allergic to any medicine.", good: true, skill: "report" },
          {
            say: "Yes. Hospitals always ask too many silly questions.",
            good: false,
            skill: "polite",
            react: { en: "Well, they need to know. It's for your safety.", te: "అదేంటండీ, వాళ్ళకి తెలియాలి కదా. అది మీ మంచికే." },
          },
        ],
      },
      {
        partner: "Good. When will the report come?",
        te: "మంచిది. report ఎప్పుడు వస్తుంది?",
        hint: { en: "Pass on what the nurse said about the day it will come, and thank her for calling.", te: "report ఏ రోజు వస్తుందని నర్స్ చెప్పారో చెప్పి, ఫోన్ చేసినందుకు థాంక్స్ చెప్పండి." },
        replies: [
          { say: "She said it would come tomorrow. Thanks for calling!", good: true, skill: "polite" },
          { say: "She told it would come tomorrow. Thanks for calling!", good: false, skill: "report" },
        ],
      },
    ],
  },
};
