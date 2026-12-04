import type { Lesson } from "../../types";

/** Week 97, Day 1 (CURRICULUM §6): the present simple passive for customs — Sankranti is celebrated over three days in January. Muggulu are drawn in front of every house. */
export const day: Lesson = {
  id: "traditions-is-celebrated",
  kind: "lesson",
  title: { en: "It Is Celebrated in January", te: "జనవరిలో జరుపుకుంటారు" },
  subtitle: "is celebrated, are drawn, is made",
  summary: {
    en: "Describe a custom without saying who does it: Sankranti is celebrated over three days in January. Muggulu are drawn in front of every house.",
    te: "ఎవరు చేస్తారో చెప్పకుండా ఒక ఆచారాన్ని వివరించడం నేర్చుకుందాం: Sankranti is celebrated over three days in January. Muggulu are drawn in front of every house.",
  },
  seo: {
    title: "Describing Festival Customs in English for Telugu Speakers",
    description:
      "Say Sankranti is celebrated over three days and Muggulu are drawn in front of every house. Simple lessons for Telugu speakers.",
  },
  pattern: [
    { text: "Sankranti", role: "who" },
    { text: "is celebrated", role: "action" },
    { text: "over three days", role: "what" },
    { text: "in January", role: "when" },
  ],
  core: [
    { en: "Muggulu are drawn in front of every house.", te: "ప్రతి ఇంటి ముందు ముగ్గులు వేస్తారు.", extra: ["is"] },
    { en: "Sankranti is celebrated over three days in January.", te: "సంక్రాంతిని జనవరిలో మూడు రోజులు జరుపుకుంటారు.", extra: ["celebrating"] },
    { en: "Old things are burnt in a bonfire on Bhogi.", te: "భోగి రోజు పాత వస్తువులను భోగి మంటలో వేస్తారు.", extra: ["burn"] },
    { en: "New clothes are worn on Sankranti day.", te: "సంక్రాంతి రోజు కొత్త బట్టలు వేసుకుంటారు.", extra: ["wear"] },
    { en: "Kites are flown from terraces all over Hyderabad.", te: "హైదరాబాద్ అంతటా మేడల మీద నుంచి గాలిపటాలు ఎగరేస్తారు.", extra: ["fly"] },
    { en: "On Kanuma, cattle are washed and decorated.", te: "కనుమ రోజు పశువులకి స్నానం చేయించి, అలంకరిస్తారు.", extra: ["decorate"] },
    {
      en: "In the month before Sankranti, the haridasu is given rice at every house.",
      te: "సంక్రాంతికి ముందు నెలలో హరిదాసుకి ప్రతి ఇంట్లో బియ్యం వేస్తారు.",
      extra: ["gives"],
    },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Tell someone, in English, two things that are done in your street for Sankranti: Muggulu are drawn, kites are flown.",
    te: "సంక్రాంతికి మీ వీధిలో చేసే రెండు పనులను ఎవరికైనా ఇంగ్లీష్‌లో చెప్పండి: Muggulu are drawn, kites are flown.",
  },
  words: [
    { en: "celebrate", te: "పండుగ జరుపుకోవడం" },
    { en: "tradition", te: "సంప్రదాయం" },
    { en: "bonfire", te: "పెద్ద మంట, భోగి మంట" },
    { en: "muggulu", te: "ముగ్గులు" },
    { en: "cattle", te: "పశువులు (ఆవులు, ఎద్దులు)" },
  ],
  grammar: ["passive-voice", "present-simple", "articles"],
  topics: ["festivals", "neighbours", "people"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Customs: start with the thing", te: "ఆచారం చెప్పేటప్పుడు: వస్తువుతో మొదలు" },
      body: {
        en: "Telugu says జరుపుకుంటారు and does not say who. English starts with the festival or the thing, then is or are, then the done form: Sankranti is celebrated.",
        te: "తెలుగులో 'జరుపుకుంటారు' అంటాం, ఎవరో చెప్పం. ఇంగ్లీష్‌లో పండుగ లేదా వస్తువుతో మొదలుపెట్టి, is లేదా are, తర్వాత పూర్తయిన రూపం: Sankranti is celebrated.",
      },
      bridge: {
        te: ["సంక్రాంతిని", "మూడు రోజులు", "జనవరిలో", "జరుపుకుంటారు"],
        en: [
          { text: "Sankranti", role: "who" },
          { text: "is celebrated", role: "action" },
          { text: "over three days", role: "what" },
          { text: "in January", role: "when" },
        ],
      },
      examples: [
        { en: "Muggulu are drawn in front of every house.", te: "ప్రతి ఇంటి ముందు ముగ్గులు వేస్తారు." },
        { en: "Sankranti is celebrated over three days in January.", te: "సంక్రాంతిని జనవరిలో మూడు రోజులు జరుపుకుంటారు." },
        { en: "Old things are burnt in a bonfire on Bhogi.", te: "భోగి రోజు పాత వస్తువులను భోగి మంటలో వేస్తారు." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Is or are?", te: "is ఆ, are ఆ?" },
      items: [
        {
          form: "is + done form",
          useFor: { en: "One festival or one thing.", te: "ఒక పండుగ, ఒక వస్తువు." },
          example: { en: "Sankranti is celebrated over three days in January.", te: "సంక్రాంతిని జనవరిలో మూడు రోజులు జరుపుకుంటారు." },
        },
        {
          form: "are + done form",
          useFor: { en: "More than one thing: muggulu, kites, clothes.", te: "ఒకటి కంటే ఎక్కువ: ముగ్గులు, గాలిపటాలు, బట్టలు." },
          example: { en: "Kites are flown from terraces all over Hyderabad.", te: "హైదరాబాద్ అంతటా మేడల మీద నుంచి గాలిపటాలు ఎగరేస్తారు." },
        },
        {
          form: "done forms that change",
          useFor: { en: "Many done forms are new words: draw, drawn; wear, worn; fly, flown.", te: "చాలా done forms వేరేగా ఉంటాయి: draw, drawn; wear, worn; fly, flown." },
          example: { en: "New clothes are worn on Sankranti day.", te: "సంక్రాంతి రోజు కొత్త బట్టలు వేసుకుంటారు." },
        },
        {
          form: "by + who",
          useFor: { en: "Say who does it only when it matters.", te: "ఎవరు చేస్తారో ముఖ్యమైనప్పుడే చెప్పండి." },
          example: { en: "Kites are flown by people of all ages.", te: "అన్ని వయసులవాళ్ళూ గాలిపటాలు ఎగరేస్తారు." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "be",
      wrong: "Sankranti celebrated over three days.",
      right: "Sankranti is celebrated over three days.",
      why: {
        en: "Telugu జరుపుకుంటారు is one word, but English needs is before celebrated.",
        te: "తెలుగులో 'జరుపుకుంటారు' ఒకే మాట; ఇంగ్లీష్‌లో celebrated ముందు is తప్పనిసరి.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      wrong: "Sankranti is celebrating in January.",
      right: "Sankranti is celebrated in January.",
      why: {
        en: "The festival does not celebrate; people celebrate it. So use the done form, not -ing.",
        te: "పండుగ జరుపుకోదు; మనుషులు దాన్ని జరుపుకుంటారు. అందుకే -ing కాదు, done form.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "article",
      prompt: {
        en: "Your visitor asks what Bhogi is. Tell her it is the first day of Sankranti.",
        te: "భోగి అంటే ఏంటని మీ అతిథి అడిగారు. అది సంక్రాంతి మొదటి రోజు అని చెప్పండి.",
      },
      options: ["Bhogi is the first day of Sankranti.", "Bhogi is first day of Sankranti.", "Bhogi first day of Sankranti."],
      answer: 0,
      why: {
        en: "First, second and last take the before them, and is links the two; Telugu needs neither word.",
        te: "first, second, last ముందు the కావాలి, మధ్యలో is కూడా; తెలుగులో ఈ రెండు పదాలూ అక్కర్లేదు.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "Muggulu ___ drawn in front of every house.",
      te: "ప్రతి ఇంటి ముందు ముగ్గులు వేస్తారు.",
      options: ["are", "is", "have"],
      answer: 0,
      why: {
        en: "Muggulu means many designs, so use are; one muggu would take is.",
        te: "ముగ్గులు అంటే చాలా, అందుకే are; ఒక్క ముగ్గు అయితే is.",
      },
    },
    {
      id: "p3",
      type: "choose",
      prompt: {
        en: "Your visitor sees smoke early on Bhogi morning and asks what it is. Explain.",
        te: "భోగి రోజు పొద్దున్నే పొగ చూసి అతిథి అదేంటని అడిగారు. వివరించండి.",
      },
      options: ["Old things are burnt in a bonfire.", "Old things are burn in a bonfire.", "Old things is burnt in a bonfire."],
      answer: 0,
      why: {
        en: "Things means more than one, so use are, and then the done form burnt.",
        te: "things ఒకటి కంటే ఎక్కువ, అందుకే are, తర్వాత done form burnt.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      sentence: "Kites are fly from terraces all over Hyderabad.",
      wrongIndex: 2,
      fix: "Kites are flown from terraces all over Hyderabad.",
      why: {
        en: "After are, use the done form: fly becomes flown, just as draw becomes drawn.",
        te: "are తర్వాత done form కావాలి: fly కి flown, draw కి drawn లాగా.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "he-she-s",
      situation: {
        en: "Your visitor hears singing in the street at dawn. Tell her a haridasu comes every morning this month.",
        te: "తెల్లవారుజామున వీధిలో పాట విని అతిథి అడిగారు. ఈ నెలంతా రోజూ పొద్దున హరిదాసు వస్తారని చెప్పండి.",
      },
      expected: ["A haridasu comes every morning this month.", "The haridasu comes every morning this month.", "A haridasu comes here every morning."],
      options: ["A haridasu comes every morning this month.", "A haridasu come every morning this month.", "A haridasu comes every mornings this month."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "be",
      situation: {
        en: "Your neighbour asks what happens on Kanuma. Tell him the cattle are washed and decorated.",
        te: "కనుమ రోజు ఏం చేస్తారని పొరుగాయన అడిగారు. పశువులకి స్నానం చేయించి, అలంకరిస్తారని చెప్పండి.",
      },
      expected: ["The cattle are washed and decorated.", "On Kanuma, cattle are washed and decorated.", "Cattle are washed and decorated on Kanuma."],
      options: ["The cattle are washed and decorated.", "The cattle washed and decorated.", "The cattle are wash and decorate."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Sankranti for a visitor", te: "అతిథికి సంక్రాంతి గురించి" },
    scene: {
      en: "It is early morning, two days before Sankranti. Anitha, who is visiting from Delhi and staying next door, stops at your gate.",
      te: "సంక్రాంతికి రెండు రోజుల ముందు, పొద్దున్నే. ఢిల్లీ నుంచి వచ్చి పక్కింట్లో ఉంటున్న అనిత గారు మీ గేట్ దగ్గర ఆగారు.",
    },
    partner: { en: "Anitha (a visitor from Delhi)", te: "అనిత (ఢిల్లీ నుంచి వచ్చిన అతిథి)" },
    skills: [
      { id: "passive", label: { en: "Explaining customs", te: "ఆచారాలు వివరించడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Good morning! Why is everyone drawing patterns in front of their houses?",
        te: "గుడ్ మార్నింగ్! అందరూ ఇళ్ళ ముందు డిజైన్లు ఎందుకు వేస్తున్నారు?",
        hint: { en: "Greet her, tell her what the patterns are called, and say what they are drawn for.", te: "నమస్కారం చెప్పి, ఆ డిజైన్లని ఏమంటారో, ఎందుకు వేస్తారో చెప్పండి." },
        replies: [
          { say: "Good morning! These are muggulu. They are drawn for Sankranti.", good: true, skill: "passive" },
          { say: "Good morning! These are muggulu. They drawn for Sankranti.", good: false, skill: "passive", fixIt: "be" },
        ],
      },
      {
        partner: "They're beautiful! When is Sankranti celebrated?",
        te: "చాలా అందంగా ఉన్నాయి! సంక్రాంతి ఎప్పుడు జరుపుకుంటారు?",
        hint: { en: "Say the month, and how many days it lasts.", te: "ఏ నెలలో, ఎన్ని రోజులు జరుగుతుందో చెప్పండి." },
        replies: [
          { say: "It's celebrated in January, over three days.", good: true, skill: "passive" },
          { say: "It's celebrating in January, over three days.", good: false, skill: "passive" },
        ],
      },
      {
        partner: "Three days! What happens on the first day?",
        te: "మూడు రోజులా! మొదటి రోజు ఏం చేస్తారు?",
        hint: { en: "Tell her about the Bhogi bonfire.", te: "భోగి మంట గురించి చెప్పండి." },
        replies: [
          { say: "That's Bhogi. Old things are burnt in a bonfire early in the morning.", good: true, skill: "passive" },
          {
            say: "Don't you know? Everyone knows about Bhogi!",
            good: false,
            skill: "polite",
            react: { en: "Well, in Delhi we have Lohri, not Bhogi.", te: "అంటే, ఢిల్లీలో మాకు లోహ్రీ ఉంటుందండీ, భోగి కాదు." },
          },
        ],
      },
      {
        partner: "Like our Lohri bonfire! I'd love to watch it. Thank you!",
        te: "మా లోహ్రీ మంట లాగానే! నేను కూడా చూడాలనుకుంటున్నాను. థాంక్యూ!",
        hint: { en: "Invite her warmly, and tell her what time to come and why.", te: "ఆప్యాయంగా పిలిచి, ఎన్నింటికి రావాలో, ఎందుకో చెప్పండి." },
        replies: [
          { say: "You're welcome! Please come at five. It's lit before sunrise.", good: true, skill: "polite" },
          { say: "You're welcome! Please come at five. It lit before sunrise.", good: false, skill: "passive", fixIt: "be" },
        ],
      },
    ],
  },
};
