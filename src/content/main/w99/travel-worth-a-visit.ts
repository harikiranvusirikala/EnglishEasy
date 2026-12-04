import type { Lesson } from "../../types";

/** Week 99, Day 5 (CURRICULUM §6): recommending from experience — It's worth spending a night in Araku. Don't miss the submarine museum. */
export const day: Lesson = {
  id: "travel-worth-a-visit",
  kind: "lesson",
  title: { en: "It's Worth a Visit", te: "తప్పకుండా చూడాల్సిందే" },
  subtitle: "Don't miss it. You have to try it.",
  summary: {
    en: "Learn to recommend places from your own trips: If you go to Visakhapatnam, don't miss the submarine museum. It's worth spending a night in Araku.",
    te: "మీ ప్రయాణాల అనుభవంతో చోట్లని సూచించడం నేర్చుకుందాం: If you go to Visakhapatnam, don't miss the submarine museum. It's worth spending a night in Araku.",
  },
  seo: {
    title: "Recommending Places: It's Worth a Visit in English for Telugu Speakers",
    description:
      "Say It's worth spending a night in Araku and Don't miss the submarine museum. Simple lessons for Telugu speakers on recommending places.",
  },
  pattern: [
    { text: "It's worth", role: "action" },
    { text: "spending a night", role: "what" },
    { text: "in Araku.", role: "what" },
  ],
  core: [
    { en: "If you go to Vizag, don't miss the submarine museum.", te: "వైజాగ్ వెళ్తే submarine museum చూడటం మిస్ చేసుకోకండి.", extra: ["will"] },
    { en: "It's worth spending a night in Araku.", te: "అరకులో ఒక రాత్రి ఉండి రావడం తప్పకుండా విలువైనదే.", extra: ["spend"] },
    { en: "You have to try the bamboo chicken there.", te: "అక్కడ బొంగు చికెన్ తప్పకుండా రుచి చూడాలి.", extra: ["trying"] },
    { en: "Kailasagiri is a must-see, especially at sunset.", te: "కైలాసగిరి తప్పకుండా చూడాల్సిన చోటు, ముఖ్యంగా సూర్యాస్తమయం టైమ్‌లో.", extra: ["are"] },
    { en: "The highlight of my trip was Borra Caves.", te: "నా ట్రిప్‌లో అన్నిటికంటే బాగా నచ్చింది బొర్రా గుహలే.", extra: ["were"] },
    { en: "It's worth going early, before the crowds come.", te: "జనం రాకముందే, పొద్దున్నే వెళ్తే మంచిది.", extra: ["to"] },
    { en: "The ropeway takes you to the top of the hill.", te: "రోప్‌వే మిమ్మల్ని కొండ పైకి తీసుకెళ్తుంది.", extra: ["take"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Recommend one food from your own town to someone today: If you come to Guntur, you have to try the mirchi bajji.",
    te: "ఈ రోజు మీ ఊరి ఆహారం ఒకటి ఎవరికైనా సూచించండి: If you come to Guntur, you have to try the mirchi bajji.",
  },
  words: [
    { en: "don't miss", te: "మిస్ చేసుకోకండి, తప్పకుండా చూడండి" },
    { en: "must-see", te: "తప్పకుండా చూడాల్సినది" },
    { en: "submarine", te: "జలాంతర్గామి, submarine" },
    { en: "ropeway", te: "రోప్‌వే (తాడు మీద వెళ్ళే కేబుల్ కార్)" },
    { en: "highlight", te: "అన్నిటికంటే బాగా నచ్చిన భాగం" },
  ],
  grammar: ["gerunds-infinitives", "should-must-have-to", "conditionals"],
  topics: ["travel", "food", "people"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Advice from your own trip", te: "మీ ట్రిప్ అనుభవంతో సలహా" },
      body: {
        en: "To recommend, say It's worth + -ing, Don't miss + a place, or You have to try + a food. They sound warm, not like orders.",
        te: "ఒక చోటుని సూచించాలంటే It's worth + -ing, Don't miss + చోటు, You have to try + ఆహారం అనండి. ఇవి ఆజ్ఞల్లా కాదు, ఆప్యాయంగా వినిపిస్తాయి.",
      },
      bridge: {
        te: ["అరకులో", "ఒక రాత్రి ఉండటం", "విలువైనదే"],
        en: [
          { text: "It's worth", role: "action" },
          { text: "spending a night", role: "what" },
          { text: "in Araku.", role: "what" },
        ],
      },
      examples: [
        { en: "If you go to Vizag, don't miss the submarine museum.", te: "వైజాగ్ వెళ్తే submarine museum చూడటం మిస్ చేసుకోకండి." },
        { en: "It's worth spending a night in Araku.", te: "అరకులో ఒక రాత్రి ఉండి రావడం తప్పకుండా విలువైనదే." },
        { en: "You have to try the bamboo chicken there.", te: "అక్కడ బొంగు చికెన్ తప్పకుండా రుచి చూడాలి." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Ways to recommend", te: "సూచించే పద్ధతులు" },
      items: [
        {
          form: "It's worth + -ing",
          useFor: { en: "It takes time or money, but it pays back.", te: "టైమ్ గానీ డబ్బు గానీ పడుతుంది, కానీ విలువైనది." },
          example: { en: "It's worth spending a night in Araku.", te: "అరకులో ఒక రాత్రి ఉండి రావడం తప్పకుండా విలువైనదే." },
        },
        {
          form: "Don't miss …",
          useFor: { en: "A place they should not leave out.", te: "వదిలేయకూడని చోటు." },
          example: { en: "If you go to Vizag, don't miss the submarine museum.", te: "వైజాగ్ వెళ్తే submarine museum చూడటం మిస్ చేసుకోకండి." },
        },
        {
          form: "You have to try …",
          useFor: { en: "A food or a ride you loved.", te: "మీకు బాగా నచ్చిన ఆహారం గానీ, ride గానీ." },
          example: { en: "You have to try the bamboo chicken there.", te: "అక్కడ బొంగు చికెన్ తప్పకుండా రుచి చూడాలి." },
        },
        {
          form: "… is a must-see.",
          useFor: { en: "One of the best sights of a place.", te: "ఆ ఊరిలో తప్పకుండా చూడాల్సిన వాటిలో ఒకటి." },
          example: { en: "Kailasagiri is a must-see, especially at sunset.", te: "కైలాసగిరి తప్పకుండా చూడాల్సిన చోటు, ముఖ్యంగా సూర్యాస్తమయం టైమ్‌లో." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      wrong: "It's worth to spend a night in Araku.",
      right: "It's worth spending a night in Araku.",
      why: {
        en: "Worth is followed by an -ing word, never by to; Telugu ఉండటం works like -ing here.",
        te: "worth తర్వాత -ing పదమే వస్తుంది, to రాదు; తెలుగులో 'ఉండటం' లాగా.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "be",
      wrong: "If you go in winter, the mornings very cold.",
      right: "If you go in winter, the mornings are very cold.",
      why: {
        en: "Telugu can say పొద్దున్నే చాలా చలి with no verb, but English needs are before very cold.",
        te: "తెలుగులో 'పొద్దున్నే చాలా చలి' అని verb లేకుండా అంటాం; ఇంగ్లీష్‌లో very cold ముందు are కావాలి.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "Your friend is going to Vizag. Tell her not to leave out the submarine museum.",
        te: "మీ స్నేహితురాలు వైజాగ్ వెళ్తున్నారు. submarine museum వదిలేయొద్దని చెప్పండి.",
      },
      options: ["Don't miss the submarine museum.", "Don't miss to see the submarine museum.", "Don't miss to the submarine museum."],
      answer: 0,
      why: {
        en: "Don't miss takes the place straight after it, with no to in between.",
        te: "don't miss తర్వాత నేరుగా చోటు పేరు వస్తుంది; మధ్యలో to రాదు.",
      },
    },
    {
      id: "p2",
      type: "readIt",
      kind: "message",
      heading: "Guest review: Sea Breeze Guest House, Vizag",
      lines: [
        "Anitha from Guntur",
        "4.5 stars",
        "Clean rooms, friendly staff.",
        "Five minutes from the beach road.",
        "The breakfast is worth waking up early for!",
        "Only problem: no lift, and our room was on the third floor.",
      ],
      prompt: { en: "Anitha wrote this review online. What was the only problem?", te: "అనిత గారు online లో ఈ review రాశారు. ఉన్న ఒకే ఒక ఇబ్బంది ఏంటి?" },
      options: ["There was no lift.", "The rooms were not clean.", "It was far from the beach."],
      answer: 0,
      why: {
        en: "The last line says her room was up on the third floor, with no lift.",
        te: "చివరి లైన్ ప్రకారం లిఫ్ట్ లేదు, ఆవిడ రూమ్ మూడో ఫ్లోర్‌లో ఉంది.",
      },
      say: "Only problem: no lift, and our room was on the third floor.",
    },
    {
      id: "p3",
      type: "fillBlank",
      sentence: "If you go to Araku, it's worth ___ the coffee museum.",
      te: "అరకు వెళ్తే coffee museum చూసి రావడం విలువైనదే.",
      options: ["visiting", "to visit", "visit"],
      answer: 0,
      why: {
        en: "After worth, the verb takes -ing; to visit and the plain verb do not fit.",
        te: "worth తర్వాత verb కి -ing వస్తుంది; to visit గానీ, మామూలు visit గానీ సరిపోవు.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "he-she-s",
      sentence: "The ropeway take you up the hill in a few minutes.",
      wrongIndex: 2,
      fix: "The ropeway takes you up the hill in a few minutes.",
      why: {
        en: "One ropeway is like it, so the verb needs s: take becomes takes.",
        te: "ఒక్క రోప్‌వే (it లాగా), అందుకే verb కి s: take కాస్తా takes.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      situation: {
        en: "Your neighbour is going to Araku for a day. Tell him that staying one night there is worth it.",
        te: "మీ పక్కింటాయన ఒక్క రోజు కోసం అరకు వెళ్తున్నారు. అక్కడ ఒక రాత్రి ఉండటం విలువైనదే అని చెప్పండి.",
      },
      expected: ["It's worth spending a night in Araku.", "It's worth staying a night there.", "It's worth spending a night there."],
      options: ["It's worth spending a night in Araku.", "It's worth to spend a night in Araku.", "It's worthy spending a night in Araku."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      situation: {
        en: "A young traveller asks what food to try in Araku. Recommend the bamboo chicken kindly.",
        te: "అరకులో ఏం తినాలని ఒక యువ ప్రయాణికురాలు అడిగారు. బొంగు చికెన్ తినమని ఆప్యాయంగా సూచించండి.",
      },
      expected: ["You have to try the bamboo chicken.", "You must try the bamboo chicken.", "Do try the bamboo chicken. It's lovely."],
      options: ["You have to try the bamboo chicken.", "You have to trying the bamboo chicken.", "Bamboo chicken. Just eat that."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Tips for a trip to Vizag", te: "వైజాగ్ ట్రిప్‌కి సలహాలు" },
    scene: {
      en: "Your friend Kavitha is planning a trip to Visakhapatnam. She calls you for advice.",
      te: "మీ స్నేహితురాలు కవిత గారు విశాఖపట్నం ట్రిప్ ప్లాన్ చేస్తున్నారు. సలహా కోసం మీకు ఫోన్ చేశారు.",
    },
    partner: { en: "Kavitha (a friend)", te: "కవిత (స్నేహితురాలు)" },
    skills: [
      { id: "advice", label: { en: "Recommending places", te: "చోట్లని సూచించడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Hello! I'm going to Vizag next month. You've been there, haven't you?",
        te: "హలో! వచ్చే నెల వైజాగ్ వెళ్తున్నాను. మీరు అక్కడికి వెళ్ళారు కదా?",
        hint: { en: "Say yes, and that you have visited it many times.", te: "అవును అని చెప్పి, చాలాసార్లు వెళ్ళారని చెప్పండి." },
        replies: [
          { say: "Yes, I have. I've been there many times.", good: true, skill: "advice" },
          { say: "Yes, I have. I've went there many times.", good: false, skill: "advice" },
        ],
      },
      {
        partner: "Wonderful. What should I see first?",
        te: "చాలా బాగుంది. ముందు ఏం చూడాలి?",
        hint: { en: "Tell her not to leave out the submarine museum on the beach road.", te: "beach road మీద ఉన్న submarine museum వదిలేయొద్దని చెప్పండి." },
        replies: [
          { say: "Don't miss the submarine museum on the beach road.", good: true, skill: "advice" },
          { say: "Don't miss to see the submarine museum on the beach road.", good: false, skill: "advice" },
        ],
      },
      {
        partner: "Lovely. And is Araku worth a day trip?",
        te: "బాగుంది. మరి అరకు ఒక్క రోజు వెళ్ళి రావచ్చా?",
        hint: { en: "Say a night there is worth it, and name one food to try.", te: "అక్కడ ఒక రాత్రి ఉండటం విలువైనదే అని చెప్పి, తినాల్సిన ఒక ఆహారం పేరు చెప్పండి." },
        replies: [
          { say: "It's worth spending a night there. You have to try the bamboo chicken.", good: true, skill: "advice" },
          {
            say: "Araku? You won't like it. You don't like anything.",
            good: false,
            skill: "polite",
            react: { en: "That's not true! I like lots of things.", te: "అదేం కాదండీ! నాకు చాలా ఇష్టాలున్నాయి." },
          },
        ],
      },
      {
        partner: "Thank you so much! You've been a big help.",
        te: "చాలా థాంక్స్! మీరు చాలా సాయం చేశారు.",
        hint: { en: "Say it was a pleasure, and wish her a happy trip.", te: "సంతోషమే అని చెప్పి, ట్రిప్ సంతోషంగా జరగాలని చెప్పండి." },
        replies: [
          { say: "My pleasure. Have a wonderful time in Vizag!", good: true, skill: "polite" },
          { say: "My pleasure. Have a wonderful time in the Vizag!", good: false, skill: "polite", fixIt: "article" },
        ],
      },
    ],
  },
};
