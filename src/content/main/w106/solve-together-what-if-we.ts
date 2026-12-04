import type { Lesson } from "../../types";

/** Week 106, Day 2 (CURRICULUM §6): suggesting solutions — What if we put up a notice? Why don't we start a WhatsApp group? We could always … (recycles Week 38's How about …? and Let's). */
export const day: Lesson = {
  id: "solve-together-what-if-we",
  kind: "lesson",
  title: { en: "What If We …?", te: "… చేస్తే ఎలా ఉంటుంది?" },
  subtitle: "What if we …? Why don't we …? We could always …",
  summary: {
    en: "Learn to suggest ways to solve a problem: What if we put up a notice with the tanker timings? Why don't we start a WhatsApp group for the street?",
    te: "సమస్యకి పరిష్కారాలు సూచించడం నేర్చుకుందాం: What if we put up a notice with the tanker timings? Why don't we start a WhatsApp group for the street?",
  },
  seo: {
    title: "Suggesting Solutions in English for Telugu Speakers",
    description:
      "Say What if we …?, Why don't we …? and We could always … to suggest ideas at a colony meeting. Simple lessons for Telugu speakers.",
  },
  pattern: [
    { text: "What if", role: "what" },
    { text: "we", role: "who" },
    { text: "put up", role: "action" },
    { text: "a notice?", role: "what" },
  ],
  core: [
    { en: "What if we put up a notice with the tanker timings?", te: "tanker టైమింగ్స్‌తో ఒక notice పెడితే ఎలా ఉంటుంది?", extra: ["will"] },
    { en: "Why don't we start a WhatsApp group for the street?", te: "మన వీధి కోసం ఒక WhatsApp గ్రూప్ ఎందుకు పెట్టకూడదు?", extra: ["starting"] },
    { en: "We could always ask the water board for a fixed time.", te: "అవసరమైతే water board వాళ్ళని ఒక fixed టైమ్ అడగొచ్చు.", extra: ["asking"] },
    { en: "That's a good idea. Let's try it.", te: "మంచి ఆలోచన. ప్రయత్నిద్దాం.", extra: ["trying"] },
    { en: "How about calling the tanker driver directly?", te: "tanker driver కి నేరుగా ఫోన్ చేస్తే ఎలా ఉంటుంది?", extra: ["call"] },
    { en: "What if we take turns to wait for the tanker?", te: "tanker కోసం వంతులవారీగా ఎదురుచూస్తే ఎలా ఉంటుంది?", extra: ["waiting"] },
    { en: "Let's brainstorm a few ideas before we decide.", te: "నిర్ణయించే ముందు అందరం కలిసి కొన్ని ఆలోచనలు చెప్పుకుందాం.", extra: ["will"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Think of one small problem at home or in your street. Say two ideas aloud: What if we …? We could always …",
    te: "ఇంట్లో గానీ వీధిలో గానీ ఒక చిన్న సమస్య గుర్తు చేసుకోండి. రెండు ఆలోచనలు గట్టిగా చెప్పండి: What if we …? We could always …",
  },
  words: [
    { en: "what if we", te: "మనం … చేస్తే ఎలా ఉంటుంది?" },
    { en: "we could always", te: "అవసరమైతే మనం … చేయొచ్చు" },
    { en: "brainstorm", te: "అందరూ కలిసి ఆలోచనలు చెప్పుకోవడం" },
    { en: "solution", te: "పరిష్కారం" },
    { en: "worth a try", te: "ప్రయత్నించి చూడొచ్చు" },
  ],
  grammar: ["politeness-softening", "can-could", "gerunds-infinitives"],
  topics: ["neighbours", "home", "people"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Three ways to suggest", te: "సలహా చెప్పే మూడు పద్ధతులు" },
      body: {
        en: "After What if we and Why don't we, the verb stays plain: put up, start. We could always gives a backup idea.",
        te: "What if we, Why don't we తర్వాత verb మామూలుగానే: put up, start. We could always అంటే 'అవసరమైతే ఇది కూడా చేయొచ్చు'.",
      },
      bridge: {
        te: ["మనం", "notice", "పెడితే", "ఎలా ఉంటుంది?"],
        en: [
          { text: "What if", role: "what" },
          { text: "we", role: "who" },
          { text: "put up", role: "action" },
          { text: "a notice?", role: "what" },
        ],
      },
      examples: [
        { en: "What if we put up a notice with the tanker timings?", te: "tanker టైమింగ్స్‌తో ఒక notice పెడితే ఎలా ఉంటుంది?" },
        { en: "Why don't we start a WhatsApp group for the street?", te: "మన వీధి కోసం ఒక WhatsApp గ్రూప్ ఎందుకు పెట్టకూడదు?" },
        { en: "We could always ask the water board for a fixed time.", te: "అవసరమైతే water board వాళ్ళని ఒక fixed టైమ్ అడగొచ్చు." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Which one?", te: "ఏది ఎప్పుడు?" },
      items: [
        {
          form: "What if we …?",
          useFor: { en: "A new idea, to see what people think.", te: "కొత్త ఆలోచన; అందరూ ఏమంటారో చూడటానికి." },
          example: { en: "What if we put up a notice with the tanker timings?", te: "tanker టైమింగ్స్‌తో ఒక notice పెడితే ఎలా ఉంటుంది?" },
        },
        {
          form: "Why don't we …?",
          useFor: { en: "A friendly, clear suggestion.", te: "స్నేహంగా, స్పష్టంగా చెప్పే సలహా." },
          example: { en: "Why don't we start a WhatsApp group for the street?", te: "మన వీధి కోసం ఒక WhatsApp గ్రూప్ ఎందుకు పెట్టకూడదు?" },
        },
        {
          form: "We could always …",
          useFor: { en: "A backup idea, if the first one fails.", te: "మొదటిది కుదరకపోతే ఇంకో దారి." },
          example: { en: "We could always ask the water board for a fixed time.", te: "అవసరమైతే water board వాళ్ళని ఒక fixed టైమ్ అడగొచ్చు." },
        },
        {
          form: "How about + -ing?",
          useFor: { en: "A light idea; the verb takes -ing.", te: "తేలికగా ఇచ్చే సలహా; verb కి -ing." },
          example: { en: "How about calling the tanker driver directly?", te: "tanker driver కి నేరుగా ఫోన్ చేస్తే ఎలా ఉంటుంది?" },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "question",
      wrong: "Why we don't start a WhatsApp group?",
      right: "Why don't we start a WhatsApp group?",
      why: {
        en: "In a suggestion, don't comes before we, as in any question.",
        te: "సలహాలో don't, we కంటే ముందు వస్తుంది, ఏ ప్రశ్నలోనైనా లాగా.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      wrong: "What if we will ask the water board?",
      right: "What if we ask the water board?",
      why: {
        en: "After What if, use the plain verb with no will, even for the future.",
        te: "What if తర్వాత will రాదు; ముందు జరిగేదైనా verb మామూలుగానే.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "At the meeting, give a friendly idea: a WhatsApp group for the street.",
        te: "మీటింగ్‌లో స్నేహంగా ఒక ఆలోచన చెప్పండి: వీధి కోసం ఒక WhatsApp గ్రూప్.",
      },
      options: ["Why don't we start a WhatsApp group?", "Why don't we starting a WhatsApp group?", "You people must start a WhatsApp group."],
      answer: 0,
      why: {
        en: "Why don't we takes the plain verb and sounds friendly; must orders people around.",
        te: "Why don't we తర్వాత verb మామూలుగా వస్తుంది, స్నేహంగా ఉంటుంది; must అంటే ఆజ్ఞాపించినట్టు ఉంటుంది.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "How about ___ the tanker driver directly?",
      te: "tanker driver కి నేరుగా ఫోన్ చేస్తే ఎలా ఉంటుంది?",
      options: ["calling", "call", "to call"],
      answer: 0,
      why: {
        en: "After How about, the verb takes -ing; What if is the one that takes the plain verb.",
        te: "How about తర్వాత verb కి -ing; verb మామూలుగా వచ్చేది What if తర్వాత.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "article",
      prompt: {
        en: "Your idea is a notice on the colony gate. Suggest it to the committee.",
        te: "కాలనీ గేట్ మీద ఒక notice పెట్టాలని మీ ఆలోచన. కమిటీకి సూచించండి.",
      },
      options: ["What if we put up a notice on the gate?", "What if we put up notice on the gate?", "What if we put up a notice in the gate?"],
      answer: 0,
      why: {
        en: "One notice needs a before it, and a notice goes on the gate, not in it.",
        te: "ఒక notice కాబట్టి ముందు a కావాలి; గేట్ మీద పెడతాం, అందుకే on.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "preposition",
      sentence: "Let's discuss about the timings at the meeting.",
      wrongIndex: 2,
      fix: "Let's discuss the timings at the meeting.",
      why: {
        en: "Discuss needs no about after it; Telugu గురించి మాట్లాడదాం makes people add one.",
        te: "discuss తర్వాత about అక్కర్లేదు; తెలుగులో 'గురించి' అనుకుంటాం కాబట్టి about చేరుస్తాం.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      situation: {
        en: "The tanker comes when people are at work. Give a backup idea: ask the water board for a fixed time.",
        te: "అందరూ పనికి వెళ్ళినప్పుడు tanker వస్తోంది. ఇంకో దారి చెప్పండి: water board వాళ్ళని fixed టైమ్ అడగడం.",
      },
      expected: [
        "We could always ask the water board for a fixed time.",
        "We could ask the water board for a fixed time.",
        "Why don't we ask the water board for a fixed time?",
      ],
      options: [
        "We could always ask the water board for a fixed time.",
        "We could always asking the water board for a fixed time.",
        "We could always ask to the water board for a fixed time.",
      ],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "he-she-s",
      situation: {
        en: "Your neighbour Imran has an idea: taking turns to wait for the tanker. Tell the group.",
        te: "పక్కింటి ఇమ్రాన్ గారికి ఒక ఆలోచన ఉంది: tanker కోసం వంతులవారీగా ఎదురుచూడటం. గ్రూప్‌కి చెప్పండి.",
      },
      expected: ["Imran suggests taking turns.", "Imran suggests that we take turns.", "Imran has an idea. We can take turns."],
      options: ["Imran suggests taking turns.", "Imran suggest taking turns.", "Imran suggests to take turns."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Ideas at the committee meeting", te: "కమిటీ మీటింగ్‌లో ఆలోచనలు" },
    scene: {
      en: "The colony committee meets about the tanker problem. Prasad, the secretary, asks for ideas.",
      te: "tanker సమస్య గురించి కాలనీ కమిటీ మీటింగ్ జరుగుతోంది. secretary ప్రసాద్ గారు ఆలోచనలు అడుగుతున్నారు.",
    },
    partner: { en: "Prasad (the colony secretary)", te: "ప్రసాద్ (కాలనీ secretary)" },
    voice: "b",
    skills: [
      { id: "suggest", label: { en: "Suggesting ideas", te: "ఆలోచనలు సూచించడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Thank you all for coming. The tanker problem is getting worse. Any ideas?",
        te: "అందరూ వచ్చినందుకు థాంక్స్. tanker సమస్య ఇంకా పెరుగుతోంది. ఏమైనా ఆలోచనలు ఉన్నాయా?",
        hint: { en: "Suggest a notice with the tanker timings.", te: "tanker టైమింగ్స్‌తో ఒక notice పెట్టమని సూచించండి." },
        replies: [
          { say: "What if we put up a notice with the tanker timings?", good: true, skill: "suggest" },
          { say: "What if we will put up a notice with the tanker timings?", good: false, skill: "suggest" },
        ],
      },
      {
        partner: "Good idea. But some people don't read notices.",
        te: "మంచి ఆలోచన. కానీ కొంతమంది notice లు చదవరు.",
        hint: { en: "Agree, and give one more idea: a WhatsApp group.", te: "ఒప్పుకుని, ఇంకో ఆలోచన చెప్పండి: WhatsApp గ్రూప్." },
        replies: [
          { say: "That's true. Why don't we start a WhatsApp group too?", good: true, skill: "suggest" },
          { say: "That's true. Why we don't start a WhatsApp group too?", good: false, skill: "suggest", fixIt: "question" },
        ],
      },
      {
        partner: "Hmm. Not everyone has a smartphone, you know.",
        te: "అయ్యో. అందరి దగ్గరా smartphone ఉండదు కదండీ.",
        hint: { en: "Give a backup idea: asking the water board for a fixed time.", te: "ఇంకో దారి చెప్పండి: water board వాళ్ళని fixed టైమ్ అడగడం." },
        replies: [
          { say: "We could always ask the water board for a fixed time.", good: true, skill: "suggest" },
          {
            say: "Then that's their problem, not ours.",
            good: false,
            skill: "polite",
            react: { en: "No, no. We must think of everyone, especially the elders.", te: "అలా కాదండీ. అందరి గురించీ ఆలోచించాలి, ముఖ్యంగా పెద్దవాళ్ళ గురించి." },
          },
        ],
      },
      {
        partner: "That's worth a try. Let's do all three and see.",
        te: "అది ప్రయత్నించి చూడొచ్చు. మూడూ చేసి చూద్దాం.",
        hint: { en: "Agree, and offer to write the notice tonight.", te: "ఒప్పుకుని, ఈ రాత్రి notice మీరు రాస్తానని చెప్పండి." },
        replies: [
          { say: "Sounds good. I'll write the notice tonight.", good: true, skill: "polite" },
          { say: "Great. I can write the notice tonight.", good: true, skill: "polite" },
          { say: "Sounds good. I'll writing the notice tonight.", good: false, skill: "polite" },
        ],
      },
    ],
  },
};
