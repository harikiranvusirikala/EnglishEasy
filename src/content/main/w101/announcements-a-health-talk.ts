import type { Lesson } from "../../types";

/** Week 101, Day 3 (CURRICULUM §6): following a talk by its signposts, First, The main point is, To sum up — Today I'll talk about three ways to keep your sugar under control. */
export const day: Lesson = {
  id: "announcements-a-health-talk",
  kind: "lesson",
  title: { en: "A Health Talk", te: "ఆరోగ్యం మీద ప్రసంగం" },
  subtitle: "First, The main point is, To sum up",
  summary: {
    en: "Learn to follow a talk by its signposts, First, The main point is and To sum up, and to ask the speaker a question afterwards.",
    te: "First, The main point is, To sum up లాంటి గుర్తు మాటల సాయంతో ప్రసంగం అర్థం చేసుకోవడం, తర్వాత మాట్లాడినవారిని ప్రశ్న అడగడం నేర్చుకుందాం.",
  },
  seo: {
    title: "Following a Health Talk in English for Telugu Speakers",
    description:
      "Follow a talk by its signposts: First, The main point is, To sum up. Then ask the doctor a question. Lessons for Telugu speakers.",
  },
  pattern: [
    { text: "The most important point", role: "who" },
    { text: "is", role: "action" },
    { text: "to walk every day", role: "what" },
  ],
  core: [
    { en: "Can I ask a question, doctor?", te: "డాక్టర్ గారూ, ఒక ప్రశ్న అడగొచ్చా?", extra: ["doubt"] },
    {
      en: "Today I'll talk about three ways to keep your sugar under control.",
      te: "ఈ రోజు మీ షుగర్ కంట్రోల్‌లో ఉంచుకోవడానికి మూడు మార్గాల గురించి మాట్లాడతాను.",
      extra: ["on"],
    },
    { en: "The most important point is to walk every day.", te: "అన్నిటికంటే ముఖ్యమైన విషయం రోజూ నడవడమే.", extra: ["for"] },
    { en: "To sum up, small changes make a big difference.", te: "మొత్తం మీద, చిన్న మార్పులు పెద్ద తేడా తెస్తాయి.", extra: ["makes"] },
    { en: "Could you say that last point again, please?", te: "ఆ చివరి పాయింట్ ఇంకోసారి చెప్తారా?", extra: ["tell"] },
    { en: "First, walk for thirty minutes every day, even slowly.", te: "మొదటిది, రోజూ ముప్పై నిమిషాలు నడవండి, నెమ్మదిగా అయినా సరే.", extra: ["since"] },
    { en: "Second, keep your portions of rice and sweets small.", te: "రెండోది, అన్నం, స్వీట్లు కొంచెం కొంచెమే తినండి.", extra: ["less"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Listen to any short talk on TV or the radio today. Count how many times you hear First, Next or To sum up.",
    te: "ఈ రోజు TV లో గానీ radio లో గానీ ఏదైనా చిన్న ప్రసంగం వినండి. First, Next, To sum up ఎన్నిసార్లు వినపడ్డాయో లెక్కపెట్టండి.",
  },
  words: [
    { en: "the main point", te: "ముఖ్యమైన విషయం" },
    { en: "blood sugar", te: "రక్తంలో చక్కెర, షుగర్" },
    { en: "portion", te: "ఒక్కసారి తినే పరిమాణం" },
    { en: "audience", te: "వినేవాళ్ళు, ప్రేక్షకులు" },
    { en: "keep in mind", te: "గుర్తుపెట్టుకోవడం" },
  ],
  grammar: ["connectors", "will", "imperatives", "should-must-have-to"],
  topics: ["health", "doctor", "people"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Signposts guide you through a talk", te: "ప్రసంగంలో దారి చూపే మాటలు" },
      body: {
        en: "A long talk has signpost words. First and Next start a new point. The main point is gives the most important one. To sum up says it all again in short.",
        te: "పెద్ద ప్రసంగంలో దారి చూపే మాటలు ఉంటాయి. First, Next కొత్త పాయింట్ మొదలుపెడతాయి; The main point is ముఖ్యమైనది చెప్తుంది; To sum up అంతా క్లుప్తంగా చెప్తుంది.",
      },
      bridge: {
        te: ["అన్నిటికంటే ముఖ్యమైన విషయం", "రోజూ నడవడమే"],
        en: [
          { text: "The most important point", role: "who" },
          { text: "is", role: "action" },
          { text: "to walk every day", role: "what" },
        ],
      },
      examples: [
        {
          en: "Today I'll talk about three ways to keep your sugar under control.",
          te: "ఈ రోజు మీ షుగర్ కంట్రోల్‌లో ఉంచుకోవడానికి మూడు మార్గాల గురించి మాట్లాడతాను.",
        },
        { en: "The most important point is to walk every day.", te: "అన్నిటికంటే ముఖ్యమైన విషయం రోజూ నడవడమే." },
        { en: "To sum up, small changes make a big difference.", te: "మొత్తం మీద, చిన్న మార్పులు పెద్ద తేడా తెస్తాయి." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Which signpost, and what comes next?", te: "ఏ మాట వస్తే, తర్వాత ఏం వస్తుంది?" },
      items: [
        {
          form: "Today I'll talk about",
          useFor: { en: "The start: the topic, and often how many points.", te: "మొదట్లో: విషయం ఏంటో, చాలాసార్లు ఎన్ని పాయింట్లో కూడా." },
          example: {
            en: "Today I'll talk about three ways to keep your sugar under control.",
            te: "ఈ రోజు మీ షుగర్ కంట్రోల్‌లో ఉంచుకోవడానికి మూడు మార్గాల గురించి మాట్లాడతాను.",
          },
        },
        {
          form: "First · Second · Next",
          useFor: { en: "A new point begins. Count them on your fingers.", te: "కొత్త పాయింట్ మొదలవుతుంది. వేళ్ళ మీద లెక్కపెట్టుకోండి." },
          example: { en: "First, walk for thirty minutes every day, even slowly.", te: "మొదటిది, రోజూ ముప్పై నిమిషాలు నడవండి, నెమ్మదిగా అయినా సరే." },
        },
        {
          form: "The main point is",
          useFor: { en: "The most important part. Listen very carefully.", te: "అన్నిటికంటే ముఖ్యమైన భాగం. చాలా జాగ్రత్తగా వినండి." },
          example: { en: "The main point is to take your medicines on time.", te: "ముఖ్యమైన విషయం ఏంటంటే, మందులు టైమ్‌కి వేసుకోవాలి." },
        },
        {
          form: "To sum up · Keep in mind",
          useFor: { en: "The end: the speaker says the points again in short.", te: "చివర్లో: చెప్పిన పాయింట్లు క్లుప్తంగా మళ్ళీ చెప్తారు." },
          example: { en: "Keep in mind that medicines alone are not enough.", te: "మందులు ఒక్కటే సరిపోవని గుర్తుపెట్టుకోండి." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "indian-english",
      wrong: "Doctor, I have one doubt.",
      right: "Doctor, I have a question.",
      why: {
        en: "Outside India, a doubt means you think something may be untrue; to ask, say question.",
        te: "ఇండియా బయట doubt అంటే ఏదో నిజం కాదేమో అనే అనుమానం; ఏదైనా అడగాలంటే question అనండి.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "duration",
      wrong: "I am having diabetes since ten years.",
      right: "I have had diabetes for ten years.",
      why: {
        en: "For a time that goes on until now, use have had with for; Telugu uses the present here.",
        te: "ఇప్పటిదాకా సాగుతున్న కాలానికి have had, for వాడాలి; తెలుగులో 'పదేళ్ళుగా ఉంది' అని present లో అంటాం.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "listenChoose",
      say: "Good morning, everyone. Today I'll talk about three ways to keep your sugar under control. First, walk for thirty minutes every day. Second, keep your portions of rice and sweets small. The main point is to take your medicines as your doctor says. To sum up, walk, eat less and never skip your medicines.",
      prompt: {
        en: "Listen to Dr Joseph's talk at the community hall. What is the talk about?",
        te: "కమ్యూనిటీ హాల్‌లో డాక్టర్ జోసెఫ్ గారి ప్రసంగం వినండి. ఇది దేని గురించి?",
      },
      options: ["Keeping sugar under control", "Healthy food at weddings", "Choosing a good hospital"],
      answer: 0,
    },
    {
      id: "p2",
      type: "choose",
      say: "Good morning, everyone. Today I'll talk about three ways to keep your sugar under control. First, walk for thirty minutes every day. Second, keep your portions of rice and sweets small. The main point is to take your medicines as your doctor says. To sum up, walk, eat less and never skip your medicines.",
      prompt: { en: "Listen again. What does the doctor call the main point?", te: "మళ్ళీ వినండి. డాక్టర్ గారు ముఖ్యమైన విషయం ఏది అన్నారు?" },
      options: ["Taking medicines as the doctor says", "Walking for thirty minutes", "Eating less rice"],
      answer: 0,
      why: {
        en: "The words The main point is come just before the medicines; walking and rice were other points.",
        te: "The main point is అన్న వెంటనే మందుల గురించి చెప్పారు; నడక, అన్నం వేరే పాయింట్లు.",
      },
    },
    {
      id: "p3",
      type: "fillBlank",
      fixIt: "he-she-s",
      sentence: "The doctor ___ we should walk every day.",
      te: "రోజూ నడవాలని డాక్టర్ గారు చెప్తారు.",
      options: ["says", "say", "saying"],
      answer: 0,
      why: {
        en: "One doctor is like he or she, so the verb takes s in the present.",
        te: "ఒక్క డాక్టర్ he, she లాంటివారే; present లో verb కి s చేర్చాలి.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      sentence: "Sorry, could you tell that last point again?",
      wrongIndex: 3,
      fix: "Sorry, could you say that last point again?",
      why: {
        en: "Tell needs a person after it, like tell me; with no person, use say. Telugu చెప్పు covers both.",
        te: "tell తర్వాత మనిషి రావాలి, tell me లాగా; మనిషి లేకపోతే say. తెలుగులో రెండింటికీ 'చెప్పు' ఒకటే.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "indian-english",
      situation: {
        en: "The talk is over. Raise your hand and tell Dr Joseph you would like to ask something.",
        te: "ప్రసంగం అయిపోయింది. చెయ్యి ఎత్తి, ఏదో అడగాలనుకుంటున్నారని డాక్టర్ జోసెఫ్ గారికి చెప్పండి.",
      },
      expected: ["Doctor, I have a question.", "Excuse me, doctor, can I ask a question?", "Doctor, may I ask a question?"],
      options: ["Doctor, I have a question.", "Doctor, I have one doubt.", "Doctor, answer my question."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      situation: {
        en: "You missed the doctor's last point. Ask him politely to say it again.",
        te: "డాక్టర్ గారు చెప్పిన చివరి పాయింట్ మీకు వినపడలేదు. మళ్ళీ చెప్పమని మర్యాదగా అడగండి.",
      },
      expected: ["Could you say that last point again, please?", "Sorry, could you repeat the last point, please?", "Could you say that again, please?"],
      options: ["Could you say that last point again, please?", "Could you tell that last point again, please?", "Say it again. I didn't hear."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "A question after the talk", te: "ప్రసంగం తర్వాత ఒక ప్రశ్న" },
    scene: {
      en: "Dr Joseph has just finished his talk on blood sugar at the community hall. The audience is clapping. You want to ask about a friend.",
      te: "కమ్యూనిటీ హాల్‌లో డాక్టర్ జోసెఫ్ గారు బ్లడ్ షుగర్ మీద ప్రసంగం ఇప్పుడే ముగించారు. వినడానికి వచ్చినవాళ్ళు చప్పట్లు కొడుతున్నారు. మీరు ఒక స్నేహితుడి గురించి అడగాలనుకుంటున్నారు.",
    },
    partner: { en: "Dr Joseph (the speaker)", te: "డాక్టర్ జోసెఫ్ (ప్రసంగం ఇచ్చినవారు)" },
    voice: "b",
    skills: [
      { id: "ask", label: { en: "Asking the speaker", te: "మాట్లాడినవారిని అడగడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Thank you all for listening. Are there any questions?",
        te: "విన్నందుకు అందరికీ థాంక్స్. ఏమైనా ప్రశ్నలు ఉన్నాయా?",
        hint: { en: "Thank him for the talk, and say you would like to ask something.", te: "ప్రసంగానికి థాంక్స్ చెప్పి, ఏదో అడగాలనుకుంటున్నారని చెప్పండి." },
        replies: [
          { say: "Thank you, doctor. It was very useful. I have a question.", good: true, skill: "ask" },
          { say: "Thank you, doctor. It was very useful. I have one doubt.", good: false, skill: "ask", fixIt: "indian-english" },
        ],
      },
      {
        partner: "Of course. Please go ahead.",
        te: "తప్పకుండా. అడగండి.",
        hint: {
          en: "Tell him how long your friend has had diabetes, and ask if a slow walk is enough.",
          te: "మీ స్నేహితుడికి ఎన్నేళ్ళుగా షుగర్ ఉందో చెప్పి, నెమ్మదిగా నడిస్తే సరిపోతుందా అని అడగండి.",
        },
        replies: [
          { say: "My friend has had diabetes for ten years. Is a slow walk enough?", good: true, skill: "ask" },
          { say: "My friend is having diabetes since ten years. Is a slow walk enough?", good: false, skill: "ask", fixIt: "duration" },
        ],
      },
      {
        partner: "Yes, a slow walk is fine. The main thing is to walk every day.",
        te: "అవును, నెమ్మదిగా నడిచినా పర్వాలేదు. ముఖ్యమైన విషయం రోజూ నడవడం.",
        hint: { en: "Check that you understood him, using a tag at the end.", te: "ఆయన చెప్పింది సరిగ్గా అర్థమైందో లేదో, చివర tag తో నిర్ధారించుకోండి." },
        replies: [
          { say: "So even a slow walk every day helps, doesn't it?", good: true, skill: "ask" },
          { say: "So even a slow walk every day help, doesn't it?", good: false, skill: "ask", fixIt: "he-she-s" },
          {
            say: "Slow walking? That's too easy. I don't believe you.",
            good: false,
            skill: "polite",
            react: { en: "It is easy, and that's why it works!", te: "సులభమే, అందుకే బాగా పనిచేస్తుంది!" },
          },
        ],
      },
      {
        partner: "Exactly. Do you have any other questions?",
        te: "అంతే. ఇంకేమైనా ప్రశ్నలు ఉన్నాయా?",
        hint: { en: "Say no, and thank him for his time.", te: "లేవు అని చెప్పి, సమయం ఇచ్చినందుకు థాంక్స్ చెప్పండి." },
        replies: [
          { say: "No, that's all. Thank you for your time, doctor.", good: true, skill: "polite" },
          { say: "No, that's all. Thank you for your times, doctor.", good: false, skill: "polite", fixIt: "plural" },
        ],
      },
    ],
  },
};
