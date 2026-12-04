import type { Lesson } from "../../types";

/** Week 110, Day 4 (CURRICULUM §6): hope (it can happen) or wish (it isn't real, or a blessing); never "I wish you will" — I hope it doesn't rain on Sunday. I wish it wasn't so humid today. */
export const day: Lesson = {
  id: "hope-wish-which-one",
  kind: "lesson",
  title: { en: "Hope or Wish?", te: "ఏది ఎప్పుడు?" },
  subtitle: "hope: it can happen · wish: it can't",
  summary: {
    en: "Learn when to say hope and when to say wish: I hope it doesn't rain on Sunday. I wish it wasn't so humid today.",
    te: "hope ఎప్పుడు, wish ఎప్పుడు అనేది నేర్చుకుందాం: I hope it doesn't rain on Sunday. I wish it wasn't so humid today.",
  },
  seo: {
    title: "Hope or Wish in English for Telugu Speakers",
    description:
      "Say I hope it doesn't rain on Sunday and I wish it wasn't so humid today. Simple lessons for Telugu speakers on hope and wish.",
  },
  pattern: [
    { text: "I", role: "who" },
    { text: "hope", role: "action" },
    { text: "it doesn't rain", role: "what" },
    { text: "on Sunday", role: "when" },
  ],
  core: [
    { en: "I hope it doesn't rain on Sunday.", te: "ఆదివారం వర్షం పడకూడదని కోరుకుంటున్నాను.", extra: ["didn't"] },
    { en: "I wish it wasn't so humid today.", te: "ఈ రోజు ఇంత ఉక్కగా లేకపోతే బాగుండేది.", extra: ["isn't"] },
    { en: "I hope the guests arrive on time.", te: "అతిథులు టైమ్‌కి వస్తారని ఆశిస్తున్నాను.", extra: ["arrived"] },
    { en: "I wish we had a bigger pandal.", te: "ఇంకా పెద్ద పందిరి ఉంటే బాగుండేది.", extra: ["have"] },
    { en: "Let's hope the power doesn't go off tonight.", te: "ఈ రాత్రి కరెంట్ పోకూడదని ఆశిద్దాం.", extra: ["don't"] },
    { en: "I hope not. Outdoor functions are hard in the rain.", te: "అలా జరగకూడదనే అనుకుంటున్నాను. వర్షంలో బయట ఫంక్షన్లు కష్టం.", extra: ["function"] },
    { en: "I wish I could stay longer, but I have to leave early.", te: "ఇంకాసేపు ఉండగలిగితే బాగుండేది, కానీ నేను త్వరగా వెళ్ళాలి.", extra: ["can"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Look at the sky or the news today. Say one hope and one wish about the weather: I hope … I wish …",
    te: "ఈ రోజు ఆకాశం చూడండి, లేదా వార్తలు చూడండి. వాతావరణం గురించి ఒక hope, ఒక wish చెప్పండి: I hope … I wish …",
  },
  words: [
    { en: "I hope so", te: "అలాగే జరగాలి" },
    { en: "I hope not", te: "అలా జరగకూడదు" },
    { en: "let's hope", te: "అలా జరగాలని ఆశిద్దాం" },
    { en: "outdoor", te: "బయట, ఆరుబయట" },
    { en: "pandal", te: "పందిరి, షామియానా" },
  ],
  grammar: ["wish-hope-regret", "present-simple", "am-is-are"],
  topics: ["weather", "neighbours", "festivals"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Can it happen? Hope. Can't? Wish.", te: "జరగొచ్చా? hope. జరగదా? wish." },
      body: {
        en: "Use hope when the good thing can still happen. Use wish with a past form when it can't, or isn't true now.",
        te: "మంచి విషయం ఇంకా జరిగే అవకాశం ఉంటే hope. జరగదు, లేదా ఇప్పుడు నిజం కాదు అంటే wish + past form.",
      },
      bridge: {
        te: ["ఆదివారం", "వర్షం పడకూడదని", "నేను", "కోరుకుంటున్నాను"],
        en: [
          { text: "I", role: "who" },
          { text: "hope", role: "action" },
          { text: "it doesn't rain", role: "what" },
          { text: "on Sunday", role: "when" },
        ],
      },
      examples: [
        { en: "I hope it doesn't rain on Sunday.", te: "ఆదివారం వర్షం పడకూడదని కోరుకుంటున్నాను." },
        { en: "I wish it wasn't so humid today.", te: "ఈ రోజు ఇంత ఉక్కగా లేకపోతే బాగుండేది." },
        { en: "I hope not. Outdoor functions are hard in the rain.", te: "అలా జరగకూడదనే అనుకుంటున్నాను. వర్షంలో బయట ఫంక్షన్లు కష్టం." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "hope or wish?", te: "hope ఆ, wish ఆ?" },
      items: [
        {
          form: "hope + present",
          useFor: { en: "It may happen, and you want it to.", te: "జరగొచ్చు, అలా జరగాలని మీ కోరిక." },
          example: { en: "I hope the guests arrive on time.", te: "అతిథులు టైమ్‌కి వస్తారని ఆశిస్తున్నాను." },
        },
        {
          form: "wish + past",
          useFor: { en: "It is not true now, and you would like it to be.", te: "ఇప్పుడు నిజం కాదు, అలా ఉంటే బాగుండు అనిపిస్తుంది." },
          example: { en: "I wish we had a bigger pandal.", te: "ఇంకా పెద్ద పందిరి ఉంటే బాగుండేది." },
        },
        {
          form: "I hope so. I hope not.",
          useFor: { en: "Short answers: you want it, or you don't.", te: "చిన్న జవాబులు: జరగాలి, లేదా జరగకూడదు." },
          example: { en: "Will it rain tomorrow? I hope not.", te: "రేపు వర్షం పడుతుందా? పడకూడదనే అనుకుంటున్నాను." },
        },
        {
          form: "wish you + a good thing",
          useFor: { en: "A blessing; never wish you will.", te: "ఆశీర్వాదం; wish you will అని ఎప్పుడూ అనరు." },
          example: { en: "We wish you a happy Diwali.", te: "మీకు దీపావళి శుభాకాంక్షలు." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      wrong: "I wish you will win the prize.",
      right: "I hope you win the prize.",
      why: {
        en: "Winning can really happen, so use hope; English never says wish you will.",
        te: "ప్రైజ్ గెలిచే అవకాశం ఉంది, అందుకే hope; wish you will అని ఇంగ్లీష్‌లో ఎప్పుడూ అనరు.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "negative-answer",
      wrong: "You don't want to sit in the sun, do you? Yes. (meaning you don't)",
      right: "You don't want to sit in the sun, do you? No, I don't.",
      why: {
        en: "Answer the fact: you don't want it, so say No; Telugu అవును agrees with the question instead.",
        te: "జరిగేదానికి జవాబు చెప్పండి: మీకు వద్దు కాబట్టి No; తెలుగులో 'అవును' ప్రశ్నతో ఒప్పుకుంటుంది.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "The function is outdoors tomorrow evening, and the sky is grey. What do you say?",
        te: "రేపు సాయంత్రం ఫంక్షన్ బయట జరుగుతుంది, ఆకాశం మబ్బుగా ఉంది. మీరు ఏమంటారు?",
      },
      options: ["Let's hope the rain stays away.", "Let's wish the rain stays away.", "Let's hope the rain stayed away."],
      answer: 0,
      why: {
        en: "The rain may still stay away, so use hope with the present, not wish.",
        te: "వర్షం రాకపోయే అవకాశం ఇంకా ఉంది, అందుకే hope + present; wish కాదు.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "I wish the hall ___ air-conditioned.",
      te: "హాల్‌లో AC ఉంటే బాగుండేది.",
      options: ["was", "is", "will be"],
      answer: 0,
      why: {
        en: "The hall has no AC now, so wish takes the past form.",
        te: "ఇప్పుడు హాల్‌లో AC లేదు, అందుకే wish తర్వాత past form.",
      },
    },
    {
      id: "p3",
      type: "choose",
      prompt: {
        en: "Your friend Ayesha asks: Will the guests like the food? You think they will. Reply.",
        te: "మీ స్నేహితురాలు ఆయేషా గారు Will the guests like the food? అని అడిగారు. నచ్చుతుందనే మీ నమ్మకం. జవాబు చెప్పండి.",
      },
      options: ["I hope so.", "I wish so.", "I hope not."],
      answer: 0,
      why: {
        en: "Hope so means yes, I want it; English has no wish so.",
        te: "I hope so అంటే 'అలాగే జరగాలి'; I wish so అని ఇంగ్లీష్‌లో అనరు.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "be",
      sentence: "I hope the chairs ready by four o'clock.",
      wrongIndex: 4,
      fix: "I hope the chairs are ready by four o'clock.",
      why: {
        en: "English needs are before ready; Telugu skips that word, but English can't.",
        te: "ready ముందు are కావాలి; తెలుగులో ఆ పదం ఉండదు, కానీ ఇంగ్లీష్‌లో తప్పనిసరి.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      situation: {
        en: "Your friend says: The weather report says rain on Sunday. You don't want rain. Give a short reply.",
        te: "మీ స్నేహితులు 'ఆదివారం వర్షం పడుతుందని weather report లో చెప్పారు' అన్నారు. మీకు వర్షం వద్దు. చిన్నగా జవాబు చెప్పండి.",
      },
      expected: ["I hope not.", "Oh, I hope not.", "Let's hope not."],
      options: ["I hope not.", "I wish not.", "I don't hope."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      situation: {
        en: "It's very hot, and the hall has no fan. Say what you would like to be different.",
        te: "చాలా వేడిగా ఉంది, హాల్‌లో fan లేదు. ఏది వేరేలా ఉంటే బాగుండో చెప్పండి.",
      },
      expected: ["I wish the hall had a fan.", "I wish there was a fan here.", "I wish we had a fan."],
      options: ["I wish the hall had a fan.", "I hope the hall had a fan.", "I wish the hall have a fan."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Before the colony lunch", te: "కాలనీ లంచ్ ముందు" },
    scene: {
      en: "The colony is having a lunch in the park on Sunday. You meet Ayesha, one of the organisers, at the gate.",
      te: "ఆదివారం కాలనీ వాళ్ళు పార్క్‌లో లంచ్ పెట్టుకుంటున్నారు. నిర్వాహకుల్లో ఒకరైన ఆయేషా గారు గేట్ దగ్గర కలిశారు.",
    },
    partner: { en: "Ayesha (a neighbour)", te: "ఆయేషా (పొరుగావిడ)" },
    skills: [
      { id: "hopewish", label: { en: "Hope or wish", te: "hope ఆ, wish ఆ" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Hello! Are you coming to the colony lunch on Sunday?",
        te: "హలో! ఆదివారం కాలనీ లంచ్‌కి వస్తున్నారా?",
        hint: { en: "Say yes, and say something hopeful about the weather.", te: "అవును అని చెప్పి, వాతావరణం గురించి ఒక మంచి మాట అనండి." },
        replies: [
          { say: "Yes, of course! Let's hope the weather stays fine.", good: true, skill: "hopewish" },
          { say: "Yes, of course! Let's wish the weather stays fine.", good: false, skill: "hopewish" },
        ],
      },
      {
        partner: "The forecast says light showers in the evening. And the pandal is quite small.",
        te: "సాయంత్రం చిన్న జల్లులు పడొచ్చని forecast లో చెప్పారు. పందిరి కూడా కొంచెం చిన్నది.",
        hint: { en: "Say, as a wish, that the pandal should be bigger.", te: "పందిరి ఇంకా పెద్దగా ఉంటే బాగుండు అని wish తో చెప్పండి." },
        replies: [
          { say: "Oh no. I wish we had a bigger pandal.", good: true, skill: "hopewish" },
          {
            say: "Then why did you plan it outside? Bad idea.",
            good: false,
            skill: "polite",
            react: { en: "Well, everyone wanted it in the park!", te: "పార్క్‌లోనే పెట్టాలని అందరూ అన్నారు కదండీ!" },
          },
          { say: "Oh no. I wish we have a bigger pandal.", good: false, skill: "hopewish" },
        ],
      },
      {
        partner: "Don't worry, we've booked one more. You don't need a seat near the front, do you?",
        te: "కంగారు పడకండి, ఇంకొకటి బుక్ చేశాం. మీకు ముందు వరసలో సీట్ అక్కర్లేదు కదా?",
        hint: { en: "Say you don't need one, and any seat is fine.", te: "అక్కర్లేదని, ఏ సీట్ అయినా పర్వాలేదని చెప్పండి." },
        replies: [
          { say: "No, I don't. Any seat is fine for me.", good: true, skill: "polite" },
          { say: "Yes, I don't. Any seat is fine for me.", good: false, skill: "polite", fixIt: "negative-answer" },
        ],
      },
      {
        partner: "Great. Then see you on Sunday at twelve!",
        te: "మంచిది. అయితే ఆదివారం పన్నెండింటికి కలుద్దాం!",
        hint: { en: "Say goodbye, and say a hope for the whole day.", te: "బై చెప్పి, రోజంతా బాగా జరగాలని ఒక మాట అనండి." },
        replies: [
          { say: "See you on Sunday! I hope it all goes well.", good: true, skill: "hopewish" },
          { say: "See you in Sunday! I hope it all goes well.", good: false, skill: "hopewish", fixIt: "preposition" },
        ],
      },
    ],
  },
};
