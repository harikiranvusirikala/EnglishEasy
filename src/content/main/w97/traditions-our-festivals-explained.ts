import type { Lesson } from "../../types";

/** Week 97, Day 5 (CURRICULUM §6): explaining one festival fully, when, what is done and why — Bathukamma is celebrated by women in Telangana with flowers and songs. At Christmas, stars are hung outside homes. */
export const day: Lesson = {
  id: "traditions-our-festivals-explained",
  kind: "lesson",
  title: { en: "Our Festivals, Explained", te: "మన పండుగల గురించి" },
  subtitle: "when, what is done, why",
  summary: {
    en: "Explain one festival fully, when it is, what is done and why: Bathukamma is celebrated by women in Telangana with flowers and songs.",
    te: "ఒక పండుగని పూర్తిగా వివరించడం నేర్చుకుందాం, ఎప్పుడు, ఏం చేస్తారు, ఎందుకు: Bathukamma is celebrated by women in Telangana with flowers and songs.",
  },
  seo: {
    title: "Explaining Indian Festivals in English for Telugu Speakers",
    description: "Explain Bathukamma, Christmas and Bonalu in English: when they are, what is done and why. Simple lessons for Telugu speakers.",
  },
  pattern: [
    { text: "At Christmas,", role: "when" },
    { text: "stars", role: "who" },
    { text: "are hung", role: "action" },
    { text: "outside homes", role: "what" },
  ],
  core: [
    { en: "At Christmas, stars are hung outside homes.", te: "క్రిస్మస్‌కి ఇళ్ళ బయట స్టార్లు వేలాడదీస్తారు.", extra: ["hanged"] },
    {
      en: "Bathukamma is celebrated by women in Telangana with flowers and songs.",
      te: "తెలంగాణలో ఆడవాళ్ళు పూలతో, పాటలతో బతుకమ్మ పండుగ జరుపుకుంటారు.",
      extra: ["from"],
    },
    { en: "Cakes are shared with neighbours at Christmas.", te: "క్రిస్మస్‌కి ఇరుగుపొరుగువాళ్ళతో కేకులు పంచుకుంటారు.", extra: ["the"] },
    { en: "Bonalu is celebrated in Hyderabad in the month of Ashada.", te: "హైదరాబాద్‌లో ఆషాఢ మాసంలో బోనాలు జరుపుకుంటారు.", extra: ["on"] },
    { en: "Carols are sung from house to house before Christmas.", te: "క్రిస్మస్ ముందు ఇంటింటికీ వెళ్ళి carols పాడతారు.", extra: ["sing"] },
    { en: "On the last day, the Bathukamma is placed in a lake or pond.", te: "చివరి రోజు బతుకమ్మని చెరువులో వదులుతారు.", extra: ["place"] },
    {
      en: "Decorated pots of food are carried to the temple as an offering.",
      te: "అలంకరించిన కుండల్లో భోజనం పెట్టి, అమ్మవారికి నైవేద్యంగా గుడికి తీసుకెళ్తారు.",
      extra: ["carry"],
    },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Explain your favourite festival to someone in three sentences: when it is, what is done and why.",
    te: "మీకు ఇష్టమైన పండుగని ఎవరికైనా మూడు వాక్యాల్లో వివరించండి: ఎప్పుడు, ఏం చేస్తారు, ఎందుకు.",
  },
  words: [
    { en: "Bathukamma", te: "బతుకమ్మ" },
    { en: "carols", te: "క్రిస్మస్ పాటలు, carols" },
    { en: "goddess", te: "దేవత, అమ్మవారు" },
    { en: "offering", te: "నైవేద్యం, సమర్పణ" },
    { en: "Christmas Eve", te: "క్రిస్మస్ ముందు రోజు రాత్రి" },
  ],
  grammar: ["passive-voice", "prepositions", "articles"],
  topics: ["festivals", "neighbours", "people"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "One festival in three parts", te: "ఒక పండుగ, మూడు భాగాలు" },
      body: {
        en: "Say when it is, what is done, and why. For what is done, use is or are with the done form: stars are hung, cakes are shared.",
        te: "ఎప్పుడు, ఏం చేస్తారు, ఎందుకు అని చెప్పండి. ఏం చేస్తారో చెప్పడానికి is, are + done form: stars are hung, cakes are shared.",
      },
      bridge: {
        te: ["క్రిస్మస్‌కి", "ఇళ్ళ బయట", "స్టార్లు", "వేలాడదీస్తారు"],
        en: [
          { text: "At Christmas,", role: "when" },
          { text: "stars", role: "who" },
          { text: "are hung", role: "action" },
          { text: "outside homes", role: "what" },
        ],
      },
      examples: [
        { en: "At Christmas, stars are hung outside homes.", te: "క్రిస్మస్‌కి ఇళ్ళ బయట స్టార్లు వేలాడదీస్తారు." },
        { en: "Bathukamma is celebrated by women in Telangana with flowers and songs.", te: "తెలంగాణలో ఆడవాళ్ళు పూలతో, పాటలతో బతుకమ్మ పండుగ జరుపుకుంటారు." },
        { en: "Cakes are shared with neighbours at Christmas.", te: "క్రిస్మస్‌కి ఇరుగుపొరుగువాళ్ళతో కేకులు పంచుకుంటారు." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "When, what, who, why", te: "ఎప్పుడు, ఏంటి, ఎవరు, ఎందుకు" },
      items: [
        {
          form: "When: in, at, on",
          useFor: { en: "In for a month, at for a festival time, on for one day.", te: "నెలకి in, పండుగ సమయానికి at, ఒక రోజుకి on." },
          example: { en: "Bonalu is celebrated in Hyderabad in the month of Ashada.", te: "హైదరాబాద్‌లో ఆషాఢ మాసంలో బోనాలు జరుపుకుంటారు." },
        },
        {
          form: "What: is or are + done form",
          useFor: { en: "What is done at the festival.", te: "పండుగలో ఏం చేస్తారో." },
          example: { en: "Carols are sung from house to house before Christmas.", te: "క్రిస్మస్ ముందు ఇంటింటికీ వెళ్ళి carols పాడతారు." },
        },
        {
          form: "Who: by + who",
          useFor: { en: "When it matters who does it.", te: "ఎవరు చేస్తారనేది ముఖ్యమైనప్పుడు." },
          example: { en: "Bathukamma is celebrated by women in Telangana with flowers and songs.", te: "తెలంగాణలో ఆడవాళ్ళు పూలతో, పాటలతో బతుకమ్మ పండుగ జరుపుకుంటారు." },
        },
        {
          form: "Why: to, so that, as",
          useFor: { en: "The reason or the meaning of the custom.", te: "ఆ ఆచారం కారణం, అర్థం." },
          example: {
            en: "Decorated pots of food are carried to the temple as an offering.",
            te: "అలంకరించిన కుండల్లో భోజనం పెట్టి, అమ్మవారికి నైవేద్యంగా గుడికి తీసుకెళ్తారు.",
          },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "article",
      wrong: "At the Christmas, stars are hung outside homes.",
      right: "At Christmas, stars are hung outside homes.",
      why: {
        en: "Festival names don't take the: at Christmas, at Sankranti, during Ramzan.",
        te: "పండుగ పేర్ల ముందు the రాదు: at Christmas, at Sankranti, during Ramzan.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      wrong: "At Christmas, stars are hanged outside homes.",
      right: "At Christmas, stars are hung outside homes.",
      why: {
        en: "For stars, lights and pictures, the done form of hang is hung, not hanged.",
        te: "స్టార్లు, లైట్లు, ఫోటోలు వేలాడదీస్తే hang కి done form hung; hanged కాదు.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "be",
      prompt: {
        en: "A visitor asks what Bathukamma is. Tell her who celebrates it and how.",
        te: "బతుకమ్మ అంటే ఏంటని ఒక అతిథి అడిగారు. ఎవరు, ఎలా జరుపుకుంటారో చెప్పండి.",
      },
      options: [
        "It's celebrated by women with flowers and songs.",
        "It's celebrated from women with flowers and songs.",
        "It celebrated by women with flowers and songs.",
      ],
      answer: 0,
      why: {
        en: "Say who does it with by, and keep is, shortened to 's, before the done form.",
        te: "ఎవరు చేస్తారో by తో చెప్పాలి; done form ముందు is ('s) తప్పనిసరి.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      fixIt: "preposition",
      sentence: "Bonalu is celebrated in Hyderabad ___ the month of Ashada.",
      te: "హైదరాబాద్‌లో ఆషాఢ మాసంలో బోనాలు జరుపుకుంటారు.",
      options: ["in", "on", "at"],
      answer: 0,
      why: {
        en: "A month takes in, as in July; on is for one day, and at is for a clock time.",
        te: "నెలకి in; ఒక రోజుకి on, గడియారం టైమ్‌కి at.",
      },
    },
    {
      id: "p3",
      type: "readIt",
      kind: "sign",
      heading: "St Mark's Church, Guntur",
      lines: [
        "Christmas Services",
        "Carol singing: 21 December, 7 pm",
        "Christmas Eve service: 24 December, 11 pm",
        "Christmas Day services: 25 December, 8 am and 10 am",
        "Cake will be shared after every service.",
        "All are welcome.",
      ],
      prompt: {
        en: "This notice board is outside a church. When is the late-night service?",
        te: "ఈ నోటీసు బోర్డు ఒక చర్చి బయట ఉంది. రాత్రి ఆలస్యంగా జరిగే service ఎప్పుడు?",
      },
      options: ["24 December, 11 pm", "25 December, 8 am", "21 December, 7 pm"],
      answer: 0,
      why: {
        en: "The third line gives the Christmas Eve service, which starts late at night.",
        te: "మూడో లైన్‌లో క్రిస్మస్ ముందు రాత్రి జరిగే service టైమ్ ఉంది.",
      },
      say: "Christmas Eve service: 24 December, 11 pm.",
    },
    {
      id: "p4",
      type: "findMistake",
      sentence: "On the last day, the Bathukamma is place in a lake.",
      wrongIndex: 6,
      fix: "On the last day, the Bathukamma is placed in a lake.",
      why: {
        en: "After is, use the done form placed, because people do this to the Bathukamma.",
        te: "is తర్వాత done form placed రావాలి, ఎందుకంటే బతుకమ్మని మనుషులు చెరువులో వదులుతారు.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "duration",
      situation: {
        en: "A visitor asks how long your colony has celebrated Christmas together. Say for twenty years.",
        te: "మీ కాలనీలో ఎన్నేళ్ళుగా క్రిస్మస్ కలిసి జరుపుకుంటున్నారని ఒక అతిథి అడిగారు. ఇరవై ఏళ్ళుగా అని చెప్పండి.",
      },
      expected: ["We've celebrated it together for twenty years.", "We have celebrated it together for twenty years.", "For twenty years now."],
      options: [
        "We've celebrated it together for twenty years.",
        "We are celebrating it together for twenty years.",
        "We've celebrated it together since twenty years.",
      ],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "he-she-s",
      situation: {
        en: "Tell the visitor that your neighbour David hangs a big star outside his house every year.",
        te: "మీ పొరుగాయన డేవిడ్ గారు ప్రతి ఏడాది ఇంటి బయట పెద్ద స్టార్ వేలాడదీస్తారని అతిథికి చెప్పండి.",
      },
      expected: [
        "David hangs a big star outside his house every year.",
        "Every year, David puts up a big star outside his house.",
        "David hangs a big star every year.",
      ],
      options: [
        "David hangs a big star outside his house every year.",
        "David hang a big star outside his house every year.",
        "David hangs big star outside his house every year.",
      ],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Christmas in the colony", te: "కాలనీలో క్రిస్మస్" },
    scene: {
      en: "It is Christmas Eve in your colony in Vijayawada. Kumar is visiting from Mumbai. Your neighbour David and his friends are singing near a big star.",
      te: "విజయవాడలో మీ కాలనీలో క్రిస్మస్ ముందు రోజు రాత్రి. కుమార్ గారు ముంబై నుంచి వచ్చారు. మీ పొరుగాయన డేవిడ్ గారు, వాళ్ళ స్నేహితులు ఒక పెద్ద స్టార్ దగ్గర పాటలు పాడుతున్నారు.",
    },
    partner: { en: "Kumar (a visitor from Mumbai)", te: "కుమార్ (ముంబై నుంచి వచ్చిన అతిథి)" },
    voice: "b",
    skills: [
      { id: "explain", label: { en: "Explaining a festival", te: "పండుగని వివరించడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Your colony looks so bright tonight! Why are stars hung outside the houses?",
        te: "ఈ రాత్రి మీ కాలనీ చాలా వెలుగుతోంది! ఇళ్ళ బయట స్టార్లు ఎందుకు వేలాడదీశారు?",
        hint: { en: "Say what night it is, and explain the custom.", te: "ఈ రోజు ఏ రాత్రో చెప్పి, ఆ ఆచారం వివరించండి." },
        replies: [
          { say: "It's Christmas Eve. Stars are hung outside homes at Christmas.", good: true, skill: "explain" },
          { say: "It's Christmas Eve. Stars are hung outside homes at the Christmas.", good: false, skill: "explain", fixIt: "article" },
        ],
      },
      {
        partner: "How lovely! And who is that singing near the star?",
        te: "ఎంత బాగుందో! మరి స్టార్ దగ్గర పాడుతున్నది ఎవరు?",
        hint: { en: "Say it is David and his friends, and say what they are singing and when.", te: "డేవిడ్ గారు, వాళ్ళ స్నేహితులు అని చెప్పి, వాళ్ళు ఏం పాడుతున్నారో, అవి ఎప్పుడు పాడతారో చెప్పండి." },
        replies: [
          { say: "That's David and his friends. Carols are sung before Christmas.", good: true, skill: "explain" },
          { say: "That's David and his friends. Carols are sing before Christmas.", good: false, skill: "explain" },
        ],
      },
      {
        partner: "And what happens tomorrow, on Christmas Day?",
        te: "మరి రేపు, క్రిస్మస్ రోజు ఏం చేస్తారు?",
        hint: { en: "Tell him about the church service and the cakes.", te: "చర్చిలో service గురించి, కేకుల గురించి చెప్పండి." },
        replies: [
          { say: "There's a church service in the morning, and cakes are shared with neighbours.", good: true, skill: "explain" },
          {
            say: "I don't know much. It's not my festival.",
            good: false,
            skill: "polite",
            react: { en: "Oh! But the whole colony seems to celebrate it.", te: "అవునా! కానీ కాలనీ మొత్తం జరుపుకుంటున్నట్టుందే." },
          },
        ],
      },
      {
        partner: "That's wonderful. Everyone celebrates together here!",
        te: "చాలా బాగుంది. ఇక్కడ అందరూ కలిసి జరుపుకుంటారు!",
        hint: { en: "Agree, say how long the colony has celebrated like this, and wish him a happy Christmas.", te: "ఒప్పుకుని, కాలనీ ఎన్నేళ్ళుగా ఇలా జరుపుకుంటోందో చెప్పి, ఆయనకి క్రిస్మస్ శుభాకాంక్షలు చెప్పండి." },
        replies: [
          { say: "Yes, we've celebrated together for years. Merry Christmas to you!", good: true, skill: "explain" },
          { say: "Yes, we are celebrating together for years. Merry Christmas to you!", good: false, skill: "explain", fixIt: "duration" },
        ],
      },
    ],
  },
};
