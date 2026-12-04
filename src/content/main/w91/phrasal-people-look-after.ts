import type { Lesson } from "../../types";

/** Week 91, Day 2 (CURRICULUM §6): look after, take care of, look up to, look out for — Could you look after my plants while I'm away? Everyone in our colony looks up to Dr Prasad. */
export const day: Lesson = {
  id: "phrasal-people-look-after",
  kind: "lesson",
  title: { en: "Look After, Look Up To", te: "చూసుకోవడం, గౌరవించడం" },
  subtitle: "look after, take care of, look up to, look out for",
  summary: {
    en: "Ask for help and talk about people you respect: Could you look after my plants while I'm away? Everyone in our colony looks up to Dr Prasad.",
    te: "సాయం అడగడం, మీరు గౌరవించే వాళ్ళ గురించి చెప్పడం నేర్చుకుందాం: Could you look after my plants while I'm away? Everyone in our colony looks up to Dr Prasad.",
  },
  seo: {
    title: "Look After and Look Up To in English for Telugu Speakers",
    description:
      "Say Could you look after my plants while I'm away? and Everyone looks up to Dr Prasad. Simple lessons for Telugu speakers.",
  },
  pattern: [
    { text: "Could you", role: "who" },
    { text: "look after", role: "action" },
    { text: "my plants", role: "what" },
    { text: "while I'm away?", role: "when" },
  ],
  core: [
    { en: "Could you look after my plants while I'm away?", te: "నేను ఊళ్ళో లేనప్పుడు నా మొక్కల్ని కొంచెం చూసుకుంటారా?", extra: ["on"] },
    { en: "Everyone in our colony looks up to Dr Prasad.", te: "మా కాలనీలో అందరూ డాక్టర్ ప్రసాద్ గారిని గౌరవిస్తారు.", extra: ["look"] },
    { en: "Anitha takes care of her mother every evening.", te: "అనిత గారు రోజూ సాయంత్రం వాళ్ళ అమ్మగారిని చూసుకుంటారు.", extra: ["take"] },
    { en: "Neighbours should look out for each other.", te: "పక్కింటివాళ్ళు ఒకరినొకరు కనిపెట్టుకుని ఉండాలి.", extra: ["another"] },
    { en: "I'll be away for a week, so please look after my house.", te: "నేను ఒక వారం ఊళ్ళో ఉండను, అందుకే మా ఇల్లు కొంచెం చూసుకోండి.", extra: ["of"] },
    { en: "Dr Prasad has looked after the people here for thirty years.", te: "డాక్టర్ ప్రసాద్ గారు ముప్పై ఏళ్ళుగా ఇక్కడి వాళ్ళని చూసుకుంటున్నారు.", extra: ["since"] },
    { en: "Imran is a role model for the young people in our street.", te: "మా వీధిలో యువతకి ఇమ్రాన్ గారు ఆదర్శం.", extra: ["an"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Think of someone in your street that everyone respects. Say it aloud: Everyone in our street looks up to Sita.",
    te: "మీ వీధిలో అందరూ గౌరవించే ఒకరిని గుర్తు చేసుకోండి. గట్టిగా చెప్పండి: Everyone in our street looks up to Sita.",
  },
  words: [
    { en: "look up to", te: "గౌరవించడం, ఆదర్శంగా చూడటం" },
    { en: "look out for", te: "కనిపెట్టుకుని ఉండటం" },
    { en: "role model", te: "ఆదర్శం, ఆదర్శ వ్యక్తి" },
    { en: "in my absence", te: "నేను లేనప్పుడు" },
    { en: "lock up", te: "తాళం వేయడం" },
  ],
  grammar: ["phrasal-verbs", "can-could", "present-perfect"],
  topics: ["people", "neighbours", "home"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Look after, look up to", te: "చూసుకోవడం, గౌరవించడం" },
      body: {
        en: "Look after and take care of mean keep someone or something safe and well. Look up to means respect someone. Look out for means watch over someone.",
        te: "look after, take care of అంటే ఒకరిని గానీ ఒక వస్తువుని గానీ జాగ్రత్తగా చూసుకోవడం. look up to అంటే గౌరవించడం; look out for అంటే కనిపెట్టుకుని ఉండటం.",
      },
      bridge: {
        te: ["నేను ఊళ్ళో లేనప్పుడు", "నా మొక్కల్ని", "చూసుకుంటారా?"],
        en: [
          { text: "Could you", role: "who" },
          { text: "look after", role: "action" },
          { text: "my plants", role: "what" },
          { text: "while I'm away?", role: "when" },
        ],
      },
      examples: [
        { en: "Could you look after my plants while I'm away?", te: "నేను ఊళ్ళో లేనప్పుడు నా మొక్కల్ని కొంచెం చూసుకుంటారా?" },
        { en: "Everyone in our colony looks up to Dr Prasad.", te: "మా కాలనీలో అందరూ డాక్టర్ ప్రసాద్ గారిని గౌరవిస్తారు." },
        { en: "Neighbours should look out for each other.", te: "పక్కింటివాళ్ళు ఒకరినొకరు కనిపెట్టుకుని ఉండాలి." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Four ways to care", te: "పట్టించుకునే నాలుగు మాటలు" },
      items: [
        {
          form: "look after",
          useFor: { en: "Keep a person, pet, house or plants safe for a time.", te: "కొంత కాలం ఒక మనిషిని, పెంపుడు జంతువుని, ఇంటిని, మొక్కల్ని జాగ్రత్తగా చూసుకోవడం." },
          example: { en: "Could you look after my plants while I'm away?", te: "నేను ఊళ్ళో లేనప్పుడు నా మొక్కల్ని కొంచెం చూసుకుంటారా?" },
        },
        {
          form: "take care of",
          useFor: { en: "The same meaning; it is also used for jobs, like bills.", te: "అదే అర్థం; bills లాంటి పనులకి కూడా వాడతారు." },
          example: { en: "Anitha takes care of her mother every evening.", te: "అనిత గారు రోజూ సాయంత్రం వాళ్ళ అమ్మగారిని చూసుకుంటారు." },
        },
        {
          form: "look up to",
          useFor: { en: "Respect someone and want to be like them.", te: "ఒకరిని గౌరవించి, వాళ్ళలా ఉండాలనుకోవడం." },
          example: { en: "Everyone in our colony looks up to Dr Prasad.", te: "మా కాలనీలో అందరూ డాక్టర్ ప్రసాద్ గారిని గౌరవిస్తారు." },
        },
        {
          form: "look out for",
          useFor: { en: "Watch over someone, so they stay safe.", te: "ఎవరికీ ఏ ఇబ్బందీ రాకుండా కనిపెట్టుకుని ఉండటం." },
          example: { en: "Neighbours should look out for each other.", te: "పక్కింటివాళ్ళు ఒకరినొకరు కనిపెట్టుకుని ఉండాలి." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "indian-english",
      wrong: "I'll be out of station next week.",
      right: "I'll be out of town next week.",
      why: {
        en: "Out of station is old Indian office English. People elsewhere say out of town or away.",
        te: "out of station పాత Indian office మాట. బయటి వాళ్ళు out of town లేదా away అంటారు.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      wrong: "Could you look my plants after?",
      right: "Could you look after my plants?",
      why: {
        en: "Look after never splits. The person or thing always comes after the whole verb.",
        te: "look after ఎప్పుడూ విడిపోదు. మనిషి గానీ వస్తువు గానీ దాని తర్వాతే వస్తాయి.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "article",
      prompt: {
        en: "Ask your neighbour Imran to watch your house for a week.",
        te: "ఒక వారం మీ ఇంటిని చూసుకోమని పక్కింటి ఇమ్రాన్ గారిని అడగండి.",
      },
      options: ["Could you look after the house for a week?", "Could you look after house for a week?", "Could you look up to the house for a week?"],
      answer: 0,
      why: {
        en: "House needs the or my in front of it, because Telugu has no word like the. Look up to is only for people you respect.",
        te: "house ముందు the గానీ my గానీ కావాలి; తెలుగులో the లాంటి పదం లేదు. look up to గౌరవించే మనుషులకి మాత్రమే.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      fixIt: "he-she-s",
      sentence: "Everyone in our colony ___ up to Dr Prasad.",
      te: "మా కాలనీలో అందరూ డాక్టర్ ప్రసాద్ గారిని గౌరవిస్తారు.",
      options: ["looks", "look", "is look"],
      answer: 0,
      why: {
        en: "Everyone means each one person, so the verb takes s, even though Telugu అందరూ sounds like many.",
        te: "everyone అంటే ప్రతి ఒక్కరు, అందుకే verb కి s వస్తుంది; తెలుగు 'అందరూ' చాలా మంది లాగా అనిపించినా.",
      },
    },
    {
      id: "p3",
      type: "choose",
      prompt: {
        en: "Jyothi helps the old people in your street and checks they are fine. Say this about her.",
        te: "జ్యోతి గారు మీ వీధిలో పెద్దవాళ్ళకి సాయం చేస్తూ, వాళ్ళు బాగున్నారో లేదో చూస్తుంటారు. ఆవిడ గురించి ఇది చెప్పండి.",
      },
      options: [
        "Jyothi looks out for the old people in our street.",
        "Jyothi looks out the old people in our street.",
        "Jyothi look out for the old people in our street.",
      ],
      answer: 0,
      why: {
        en: "Look out for needs for before the people you protect, and one person like Jyothi adds s to the verb.",
        te: "కనిపెట్టుకునే మనుషుల ముందు for కావాలి; జ్యోతి గారి లాగా ఒక్కరైతే verb కి s వస్తుంది.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      sentence: "Neighbours should look out for each another.",
      wrongIndex: 6,
      fix: "Neighbours should look out for each other.",
      why: {
        en: "English says each other or one another. Each another mixes the two, and it is wrong.",
        te: "ఇంగ్లీష్‌లో each other లేదా one another అంటారు. each another రెండూ కలిపేయడం, అది తప్పు.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "indian-english",
      situation: {
        en: "Tell the watchman that you will be in Tirupati next week.",
        te: "వచ్చే వారం మీరు తిరుపతిలో ఉంటారని వాచ్‌మన్‌కి చెప్పండి.",
      },
      expected: ["I'll be out of town next week.", "I'll be away next week.", "I'll be in Tirupati next week."],
      options: ["I'll be out of town next week.", "I'll be out of station next week.", "I'll out of town next week."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      situation: {
        en: "Ask your neighbour to look after your plants while you are away.",
        te: "మీరు ఊళ్ళో లేనప్పుడు మీ మొక్కల్ని చూసుకోమని పక్కింటివాళ్ళని అడగండి.",
      },
      expected: ["Could you look after my plants while I'm away?", "Could you take care of my plants while I'm away?", "Can you water my plants while I'm away?"],
      options: ["Could you look after my plants while I'm away?", "Could you look my plants after while I'm away?", "You look after my plants while I'm away."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "A week away", te: "ఒక వారం ఊరికి" },
    scene: {
      en: "You are going to Tirupati for a week. You knock on the door of your neighbour, Imran.",
      te: "మీరు ఒక వారం తిరుపతి వెళ్తున్నారు. పక్కింటి ఇమ్రాన్ గారి తలుపు కొట్టారు.",
    },
    partner: { en: "Imran (your neighbour)", te: "ఇమ్రాన్ (పక్కింటివారు)" },
    voice: "b",
    skills: [
      { id: "phrasal", label: { en: "Asking for help", te: "సాయం అడగడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Hello! Come in, come in. Is everything all right?",
        te: "హలో! రండి, రండి. అంతా బాగానే ఉందా?",
        hint: { en: "Say all is fine, and that you are going to Tirupati for a week.", te: "అంతా బాగుందని చెప్పి, ఒక వారం తిరుపతి వెళ్తున్నారని చెప్పండి." },
        replies: [
          { say: "Yes, all fine. I'm going to Tirupati for a week.", good: true, skill: "polite" },
          { say: "Yes, all fine. I'm going out of station for a week.", good: false, skill: "polite", fixIt: "indian-english" },
        ],
      },
      {
        partner: "Oh, very nice! How can I help?",
        te: "ఓ, చాలా మంచిది! నేను ఏం సాయం చేయాలి?",
        hint: { en: "Ask him politely to watch your house while you are away.", te: "మీరు ఊళ్ళో లేనప్పుడు మీ ఇల్లు చూసుకోమని ఆయన్ని మర్యాదగా అడగండి." },
        replies: [
          { say: "Could you look after my house while I'm away?", good: true, skill: "phrasal" },
          { say: "Could you keep an eye on my house in my absence?", good: true, skill: "phrasal" },
          {
            say: "Look after my house. You're free all day anyway.",
            good: false,
            skill: "polite",
            react: { en: "Well, I'm not that free, but I'll help.", te: "అంత ఖాళీగా ఏమీ లేనండీ, కానీ సాయం చేస్తాను." },
          },
        ],
      },
      {
        partner: "Of course. Should I water the plants too?",
        te: "తప్పకుండా. మొక్కలకి నీళ్ళు కూడా పోయాలా?",
        hint: { en: "Say yes, please, and that you will give him the spare key tonight.", te: "అవును, పోయండి అని చెప్పి, ఈ రాత్రి spare key ఇస్తానని చెప్పండి." },
        replies: [
          { say: "Yes, please. I'll give you the spare key tonight.", good: true, skill: "phrasal" },
          { say: "Yes, please. I'll give you spare key tonight.", good: false, skill: "phrasal", fixIt: "article" },
        ],
      },
      {
        partner: "No problem. I'll lock up the gate every night. Have a safe trip!",
        te: "పర్వాలేదు. రోజూ రాత్రి గేట్‌కి తాళం వేస్తాను. జాగ్రత్తగా వెళ్ళి రండి!",
        hint: { en: "Thank him warmly, and say he is very kind.", te: "ఆయనకి మనసారా థాంక్స్ చెప్పి, ఆయన చాలా మంచివారని చెప్పండి." },
        replies: [
          { say: "Thank you so much. You're very kind.", good: true, skill: "polite" },
          { say: "Thank you so much. You very kind.", good: false, skill: "polite", fixIt: "be" },
        ],
      },
    ],
  },
};
