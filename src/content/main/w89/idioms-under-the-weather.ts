import type { Lesson } from "../../types";

/** Week 89, Day 2 (CURRICULUM §6): idioms for health and feelings — I'm a bit under the weather today. Kavitha was on cloud nine when she passed her driving test. */
export const day: Lesson = {
  id: "idioms-under-the-weather",
  kind: "lesson",
  title: { en: "Under the Weather", te: "ఒంట్లో కొంచెం బాలేదు" },
  subtitle: "under the weather, on cloud nine, fed up, back on my feet",
  summary: {
    en: "Say how you feel the way friends talk: I'm a bit under the weather today. I'm back on my feet now.",
    te: "స్నేహితులు మాట్లాడుకునేలా మీరు ఎలా ఉన్నారో చెప్పడం నేర్చుకుందాం: I'm a bit under the weather today. I'm back on my feet now.",
  },
  seo: {
    title: "Idioms for Health and Feelings in English for Telugu Speakers",
    description:
      "Learn under the weather, on cloud nine, fed up and back on my feet. Simple lessons for Telugu speakers on everyday English idioms.",
  },
  pattern: [
    { text: "I'm", role: "who" },
    { text: "a bit under the weather", role: "what" },
    { text: "today.", role: "when" },
  ],
  core: [
    { en: "I'm a bit under the weather today.", te: "ఈ రోజు నాకు ఒంట్లో కొంచెం నలతగా ఉంది.", extra: ["in"] },
    { en: "Kavitha was on cloud nine when she passed her driving test.", te: "driving test పాస్ అయినప్పుడు కవిత గారు ఆనందంతో ఆకాశంలో తేలిపోయారు.", extra: ["is"] },
    { en: "I'm fed up with these mosquitoes.", te: "ఈ దోమలతో విసిగిపోయాను.", extra: ["feed"] },
    { en: "I had a fever last week, but I'm back on my feet now.", te: "పోయిన వారం జ్వరం వచ్చింది, కానీ ఇప్పుడు మళ్ళీ మామూలుగా తిరుగుతున్నాను.", extra: ["foot"] },
    { en: "I always get butterflies in my stomach before a blood test.", te: "blood test ముందు నాకు ఎప్పుడూ కడుపులో గుబులుగా ఉంటుంది.", extra: ["butterfly"] },
    { en: "Jyothi has missed the walk all week. She's under the weather.", te: "జ్యోతి గారు వారమంతా walk కి రాలేదు. ఆవిడకి ఒంట్లో బాలేదు." },
    { en: "Everyone is fed up with the long queue at the ration shop.", te: "ration shop దగ్గర పొడవాటి క్యూతో అందరూ విసిగిపోయారు.", extra: ["are"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Ask a friend or neighbour how they are. Then say one sentence about how you feel today, with one of these idioms.",
    te: "ఒక స్నేహితులనో, పక్కింటివారినో ఎలా ఉన్నారని అడగండి. తర్వాత ఈ రోజు మీరు ఎలా ఉన్నారో ఈ idioms లో ఒకదానితో ఒక వాక్యం చెప్పండి.",
  },
  words: [
    { en: "under the weather", te: "ఒంట్లో కొంచెం నలతగా" },
    { en: "on cloud nine", te: "ఆకాశంలో తేలిపోయేంత సంతోషం" },
    { en: "fed up", te: "విసిగిపోవడం" },
    { en: "back on my feet", te: "మళ్ళీ కోలుకుని మామూలుగా" },
    { en: "butterflies in my stomach", te: "కడుపులో గుబులు, టెన్షన్" },
  ],
  grammar: ["idioms-collocations", "am-is-are", "present-perfect"],
  topics: ["health", "feelings", "people"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Idioms for how you feel", te: "ఎలా ఉన్నారో చెప్పే idioms" },
      body: {
        en: "Under the weather means a little ill, not very ill. On cloud nine means very, very happy.",
        te: "Under the weather అంటే ఒంట్లో కొంచెం నలత, పెద్ద జబ్బు కాదు. On cloud nine అంటే ఆకాశంలో తేలిపోయేంత సంతోషం.",
      },
      bridge: {
        te: ["ఈ రోజు", "నాకు", "ఒంట్లో కొంచెం నలతగా ఉంది"],
        en: [
          { text: "I'm", role: "who" },
          { text: "a bit under the weather", role: "what" },
          { text: "today.", role: "when" },
        ],
      },
      examples: [
        { en: "I'm a bit under the weather today.", te: "ఈ రోజు నాకు ఒంట్లో కొంచెం నలతగా ఉంది." },
        { en: "Kavitha was on cloud nine when she passed her driving test.", te: "driving test పాస్ అయినప్పుడు కవిత గారు ఆనందంతో ఆకాశంలో తేలిపోయారు." },
        { en: "I had a fever last week, but I'm back on my feet now.", te: "పోయిన వారం జ్వరం వచ్చింది, కానీ ఇప్పుడు మళ్ళీ మామూలుగా తిరుగుతున్నాను." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Which feeling?", te: "ఏ భావం?" },
      items: [
        {
          form: "under the weather",
          useFor: { en: "A little ill: a cold, a cough, tired.", te: "కొంచెం నలత: జలుబు, దగ్గు, నీరసం." },
          example: { en: "Jyothi has missed the walk all week. She's under the weather.", te: "జ్యోతి గారు వారమంతా walk కి రాలేదు. ఆవిడకి ఒంట్లో బాలేదు." },
        },
        {
          form: "on cloud nine",
          useFor: { en: "Very happy about good news.", te: "మంచి వార్త విని చాలా సంతోషంగా ఉన్నప్పుడు." },
          example: { en: "Kavitha was on cloud nine when she passed her driving test.", te: "driving test పాస్ అయినప్పుడు కవిత గారు ఆనందంతో ఆకాశంలో తేలిపోయారు." },
        },
        {
          form: "fed up with",
          useFor: { en: "Tired of something that goes on and on.", te: "ఆగకుండా జరిగే దానితో విసిగిపోయినప్పుడు." },
          example: { en: "Everyone is fed up with the long queue at the ration shop.", te: "ration shop దగ్గర పొడవాటి క్యూతో అందరూ విసిగిపోయారు." },
        },
        {
          form: "back on my feet",
          useFor: { en: "Well again after an illness.", te: "జబ్బు తర్వాత మళ్ళీ కోలుకున్నప్పుడు." },
          example: { en: "I had a fever last week, but I'm back on my feet now.", te: "పోయిన వారం జ్వరం వచ్చింది, కానీ ఇప్పుడు మళ్ళీ మామూలుగా తిరుగుతున్నాను." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "state-ing",
      wrong: "I'm having a cold, so I'm under the weather.",
      right: "I have a cold, so I'm under the weather.",
      why: {
        en: "For an illness you have, English uses have, not having. Telugu జలుబు చేసింది does not show this difference.",
        te: "జబ్బు ఉంది అనడానికి have వాడాలి, having కాదు. తెలుగు 'జలుబు చేసింది' లో ఈ తేడా కనిపించదు.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "indian-english",
      wrong: "Yesterday night I had butterflies in my stomach.",
      right: "Last night I had butterflies in my stomach.",
      why: {
        en: "English says last night, never yesterday night. The wrong form comes from Telugu నిన్న రాత్రి.",
        te: "ఇంగ్లీష్‌లో last night అంటారు, yesterday night అనరు. 'నిన్న రాత్రి' నుంచి ఈ తప్పు వస్తుంది.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "be",
      prompt: {
        en: "A friend asks why you missed the walk. You have a mild cold. Tell him.",
        te: "మీరు walk కి ఎందుకు రాలేదని స్నేహితులు అడిగారు. మీకు చిన్న జలుబు. ఆయనకి చెప్పండి.",
      },
      options: ["I'm a bit under the weather.", "I a bit under the weather.", "I'm a bit on cloud nine."],
      answer: 0,
      why: {
        en: "I needs am, here inside I'm, though Telugu needs no such word. On cloud nine means very happy.",
        te: "I తో am కావాలి, ఇక్కడ I'm లో ఉంది; తెలుగులో ఆ పదం అక్కర్లేదు. On cloud nine అంటే చాలా సంతోషం.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      fixIt: "preposition",
      sentence: "I'm fed up ___ these power cuts.",
      te: "ఈ కరెంట్ కోతలతో విసిగిపోయాను.",
      options: ["with", "from", "on"],
      answer: 0,
      why: {
        en: "Fed up takes with, just like Telugu -తో in దీనితో విసిగిపోయాను.",
        te: "fed up తర్వాత with వస్తుంది, తెలుగులో 'దీనితో విసిగిపోయాను' లో -తో లాగా.",
      },
    },
    {
      id: "p3",
      type: "readIt",
      kind: "message",
      heading: "Jyothi",
      lines: [
        "Good morning! Sorry, I can't come for the walk today.",
        "I'm a bit under the weather. Just a cold, nothing serious.",
        "The doctor says two days of rest.",
        "I'll be back on my feet by Saturday. See you then!",
      ],
      prompt: { en: "Jyothi sent you this. How is she?", te: "జ్యోతి గారు మీకు ఇది పంపారు. ఆవిడ ఆరోగ్యం ఎలా ఉంది?" },
      options: ["She has a mild cold.", "She is very happy today.", "She is very ill in hospital."],
      answer: 0,
      why: {
        en: "Under the weather means a little ill, and she also writes that it is nothing serious.",
        te: "Under the weather అంటే కొంచెం నలత; పైగా ఏమీ పెద్దది కాదని ఆవిడే రాశారు.",
      },
      say: "I'm a bit under the weather. Just a cold, nothing serious.",
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "he-she-s",
      sentence: "Rani get butterflies in her stomach before every colony meeting.",
      wrongIndex: 1,
      fix: "Rani gets butterflies in her stomach before every colony meeting.",
      why: {
        en: "With one person like Rani, the verb adds s, so get becomes gets.",
        te: "రాణి గారు ఒక్కరే, అందుకే verb కి s చేర్చాలి: get కాదు gets.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "duration",
      situation: {
        en: "A neighbour asks about your knee. It hurt for a month, but now it is fine.",
        te: "పక్కింటాయన మీ మోకాలు గురించి అడిగారు. నెల రోజులు నొప్పి ఉండేది, ఇప్పుడు బాగుంది.",
      },
      expected: ["It hurt for a month, but I'm back on my feet now.", "I'm back on my feet now.", "It's fine now, thank you. I'm back on my feet."],
      options: [
        "It hurt for a month, but I'm back on my feet now.",
        "It is hurting since a month, but I'm back on my feet now.",
        "It hurt for a month, but I'm under the weather now.",
      ],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "plural",
      situation: {
        en: "Someone asks how you feel before your eye operation tomorrow. You feel nervous.",
        te: "రేపు మీ కంటి ఆపరేషన్ ముందు ఎలా ఉందని ఎవరో అడిగారు. మీకు కొంచెం భయంగా ఉంది.",
      },
      expected: ["I have butterflies in my stomach.", "I've got butterflies in my stomach.", "I'm a bit nervous."],
      options: ["I have butterflies in my stomach.", "I have butterfly in my stomach.", "I'm on cloud nine about it."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Missing the walking group", te: "walking group కి రాలేదు" },
    scene: {
      en: "Your friend Prasad did not come to the morning walking group. You call him in the evening.",
      te: "మీ స్నేహితుడు ప్రసాద్ గారు పొద్దుటి walking group కి రాలేదు. సాయంత్రం మీరు ఆయనకి phone చేశారు.",
    },
    partner: { en: "Prasad (a friend from the walking group)", te: "ప్రసాద్ (walking group స్నేహితులు)" },
    voice: "b",
    skills: [
      { id: "idioms", label: { en: "Idioms for feelings", te: "భావాల idioms" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Hello? Prasad here.",
        te: "హలో? ప్రసాద్ మాట్లాడుతున్నాను.",
        hint: { en: "Greet him, and say the group missed him this morning.", te: "పలకరించి, పొద్దున గ్రూప్ అంతా ఆయన్ని గుర్తు చేసుకుందని చెప్పండి." },
        replies: [
          { say: "Hello, Prasad! We missed you at the walk this morning.", good: true, skill: "polite" },
          { say: "Hello, Prasad! Why you didn't come for the walk?", good: false, skill: "polite", fixIt: "question" },
        ],
      },
      {
        partner: "Sorry! I'm a bit under the weather. I've had a cough since Monday.",
        te: "సారీ అండీ! ఒంట్లో కొంచెం బాలేదు. సోమవారం నుంచి దగ్గు ఉంది.",
        hint: { en: "Say you are sorry to hear it, and ask if he has seen a doctor.", te: "విని బాధగా ఉందని చెప్పి, doctor కి చూపించుకున్నారా అని అడగండి." },
        replies: [
          { say: "Oh, sorry to hear that. Have you seen a doctor?", good: true, skill: "polite" },
          {
            say: "Oh. You're always under the weather!",
            good: false,
            skill: "polite",
            react: { en: "Not always! Only twice this year.", te: "ఎప్పుడూ కాదండీ! ఈ ఏడాది రెండుసార్లే." },
          },
        ],
      },
      {
        partner: "Yes, yesterday. She says I'll be fine in a few days.",
        te: "చూపించుకున్నాను, నిన్న. కొన్ని రోజుల్లో తగ్గిపోతుందని ఆవిడ చెప్పారు.",
        hint: { en: "Say you hope he gets well soon, using this week's idiom.", te: "త్వరగా కోలుకోవాలని, ఈ వారం idiom తో చెప్పండి." },
        replies: [
          { say: "Good. I hope you're back on your feet soon.", good: true, skill: "idioms" },
          { say: "Good. I hope you're back on your foot soon.", good: false, skill: "idioms", fixIt: "plural" },
        ],
      },
      {
        partner: "Thank you! I'm fed up with staying at home. See you next week.",
        te: "థాంక్స్! ఇంట్లోనే ఉండి విసుగొచ్చింది. వచ్చే వారం కలుద్దాం.",
        hint: { en: "Tell him to rest well, and say goodbye kindly.", te: "బాగా విశ్రాంతి తీసుకోమని చెప్పి, మర్యాదగా బై చెప్పండి." },
        replies: [
          { say: "Take care and get some rest. See you next week!", good: true, skill: "polite" },
          { say: "Take care and take rest. See you next week!", good: false, skill: "polite", fixIt: "indian-english" },
        ],
      },
    ],
  },
};
