import type { Lesson } from "../../types";

/** Week 83, Day 1 (CURRICULUM §6): setting the scene with the past continuous — It was raining heavily. I was walking back from the market when the lights went out. */
export const day: Lesson = {
  id: "story-it-all-started",
  kind: "lesson",
  title: { en: "It All Started When …", te: "అసలు ఏం జరిగిందంటే" },
  subtitle: "It was raining … I was walking … when …",
  summary: {
    en: "Set the scene of a story with was and were + -ing: It was raining heavily. I was walking back from the market when the lights went out.",
    te: "కథ మొదట్లో నేపథ్యం చెప్పడానికి was, were + -ing వాడదాం: It was raining heavily. I was walking back from the market when the lights went out.",
  },
  seo: {
    title: "Setting the Scene of a Story in English for Telugu Speakers",
    description:
      "Start a story well: It was raining heavily and the streets were empty. Simple lessons for Telugu speakers on the past continuous.",
  },
  pattern: [
    { text: "It", role: "who" },
    { text: "was raining", role: "action" },
    { text: "heavily", role: "what" },
    { text: "that night", role: "when" },
  ],
  core: [
    { en: "It was raining heavily that night.", te: "ఆ రాత్రి వర్షం జోరుగా కురుస్తోంది.", extra: ["is"] },
    { en: "I was walking back from the market when the lights went out.", te: "నేను మార్కెట్ నుంచి నడుచుకుంటూ తిరిగి వస్తుంటే కరెంట్ పోయింది.", extra: ["while"] },
    { en: "The streets were empty and the shops were closing.", te: "వీధులు ఖాళీగా ఉన్నాయి, షాపులు మూసేస్తున్నారు.", extra: ["was"] },
    { en: "A few people were waiting under a tree.", te: "కొంతమంది ఒక చెట్టు కింద ఎదురుచూస్తున్నారు.", extra: ["are"] },
    { en: "The wind was blowing and the road was full of puddles.", te: "గాలి వీస్తోంది, రోడ్డు నిండా నీటి గుంటలు ఉన్నాయి.", extra: ["puddle"] },
    { en: "It all started on the night of a big storm.", te: "అసలు ఇదంతా ఒక పెద్ద తుఫాను రాత్రి మొదలైంది.", extra: ["at"] },
    { en: "Meanwhile, the shopkeepers were pulling down their shutters.", te: "ఈలోగా షాపుల వాళ్ళు షట్టర్లు దించేస్తున్నారు.", extra: ["pulled"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Think of a rainy day you remember. Say aloud what was happening around you: It was raining, and I was walking home.",
    te: "మీకు గుర్తున్న ఒక వర్షం రోజుని తలచుకోండి. చుట్టూ ఏం జరుగుతోందో గట్టిగా చెప్పండి: It was raining, and I was walking home.",
  },
  words: [
    { en: "heavily", te: "జోరుగా, ఎక్కువగా" },
    { en: "storm", te: "తుఫాను, గాలివాన" },
    { en: "go out", te: "(లైట్లు) ఆరిపోవడం, కరెంట్ పోవడం" },
    { en: "deserted", te: "ఎవరూ లేకుండా ఖాళీగా ఉన్న" },
    { en: "puddle", te: "నీటి గుంట" },
  ],
  grammar: ["past-continuous", "past-simple", "was-were"],
  topics: ["weather", "people", "time"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "The background: was or were + -ing", te: "నేపథ్యం: was, were + -ing" },
      body: {
        en: "Start a story with what was going on: It was raining. People were waiting. Then use the past for what happened: The lights went out.",
        te: "కథ మొదట్లో అప్పుడు ఏం జరుగుతోందో was, were + -ing తో చెప్పండి. తర్వాత జరిగిన సంఘటనకి past: The lights went out.",
      },
      bridge: {
        te: ["నేను", "మార్కెట్ నుంచి", "నడుచుకుంటూ వస్తుంటే", "కరెంట్ పోయింది"],
        en: [
          { text: "I", role: "who" },
          { text: "was walking", role: "action" },
          { text: "back from the market", role: "what" },
          { text: "when the lights went out", role: "when" },
        ],
      },
      examples: [
        { en: "It was raining heavily that night.", te: "ఆ రాత్రి వర్షం జోరుగా కురుస్తోంది." },
        { en: "I was walking back from the market when the lights went out.", te: "నేను మార్కెట్ నుంచి నడుచుకుంటూ తిరిగి వస్తుంటే కరెంట్ పోయింది." },
        { en: "The streets were empty and the shops were closing.", te: "వీధులు ఖాళీగా ఉన్నాయి, షాపులు మూసేస్తున్నారు." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "was raining or rained?", te: "was raining ఆ, rained ఆ?" },
      items: [
        {
          form: "was / were + -ing",
          useFor: { en: "The background: what was going on around you.", te: "నేపథ్యం: అప్పుడు మీ చుట్టూ జరుగుతూ ఉన్నది." },
          example: { en: "A few people were waiting under a tree.", te: "కొంతమంది ఒక చెట్టు కింద ఎదురుచూస్తున్నారు." },
        },
        {
          form: "the past: went, came",
          useFor: { en: "The event: one thing that happened and moved the story on.", te: "సంఘటన: జరిగి కథని ముందుకు నడిపిన విషయం." },
          example: { en: "Then all the lights went out.", te: "అప్పుడు లైట్లన్నీ ఆరిపోయాయి." },
        },
        {
          form: "I was walking … when …",
          useFor: { en: "A long action, and a short one that cut into it.", te: "జరుగుతూ ఉన్న పని మధ్యలో ఒక చిన్న సంఘటన." },
          example: { en: "I was walking back from the market when the lights went out.", te: "నేను మార్కెట్ నుంచి నడుచుకుంటూ తిరిగి వస్తుంటే కరెంట్ పోయింది." },
        },
        {
          form: "knew, owned, wanted",
          useFor: { en: "Know, own and want take no -ing, even in the background.", te: "know, own, want లాంటి వాటికి -ing రాదు, నేపథ్యంలో కూడా." },
          example: { en: "I knew the shopkeeper, so I waited in his shop.", te: "ఆ షాపు ఆయన నాకు తెలుసు, అందుకే ఆయన షాపులో ఆగాను." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "state-ing",
      wrong: "I was knowing the shopkeeper well.",
      right: "I knew the shopkeeper well.",
      why: {
        en: "Know is a state, not an action, so it never takes -ing, even in a story.",
        te: "know జరిగే పని కాదు, ఒక స్థితి; అందుకే కథలో కూడా దానికి -ing రాదు.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "be",
      wrong: "The streets empty and the shops closing.",
      right: "The streets were empty and the shops were closing.",
      why: {
        en: "Every picture in a past story needs was or were; without it, the sentence has no verb.",
        te: "గత కథలో ప్రతి వర్ణనకి was, were తప్పనిసరి; అవి లేకపోతే వాక్యానికి verb ఉండదు.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "You are starting a story about last night. Which sentence sets the scene?",
        te: "నిన్న రాత్రి గురించి కథ మొదలుపెడుతున్నారు. నేపథ్యం చెప్పే వాక్యం ఏది?",
      },
      options: [
        "It was raining heavily, and the streets were empty.",
        "It rained heavily, and the streets are empty.",
        "It is raining heavily, and the streets were empty.",
      ],
      answer: 0,
      why: {
        en: "The background of a past story stays in the past: was and were, with -ing for what was going on.",
        te: "గత కథ నేపథ్యం గతంలోనే ఉండాలి: was, were; జరుగుతూ ఉన్నదానికి -ing.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "I ___ back from the market when the lights went out.",
      te: "నేను మార్కెట్ నుంచి తిరిగి వస్తుంటే కరెంట్ పోయింది.",
      options: ["was walking", "am walking", "walking"],
      answer: 0,
      why: {
        en: "A long action in the past takes was with -ing; walking alone has no verb.",
        te: "గతంలో జరుగుతూ ఉన్న పనికి was + -ing; walking ఒక్కటే అయితే verb లేదు.",
      },
    },
    {
      id: "p3",
      type: "choose",
      prompt: {
        en: "Padma says: I was cooking when the lights went out. Which started first?",
        te: "పద్మ గారు I was cooking when the lights went out అన్నారు. ఏది ముందు మొదలైంది?",
      },
      options: ["Her cooking", "The power cut", "Both at the same moment"],
      answer: 0,
      why: {
        en: "Was cooking had already started; the lights went out in the middle of it.",
        te: "was cooking అప్పటికే జరుగుతోంది; ఆ మధ్యలో కరెంట్ పోయింది.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      sentence: "A few people was waiting under a tree.",
      wrongIndex: 3,
      fix: "A few people were waiting under a tree.",
      why: {
        en: "People means more than one, so the past of be is were, not was.",
        te: "people అంటే ఒకరి కంటే ఎక్కువ, అందుకే was కాదు, were.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "be",
      situation: {
        en: "A friend asks what the weather was like when your story started. It was raining heavily.",
        te: "మీ కథ మొదలైనప్పుడు వాతావరణం ఎలా ఉందని స్నేహితులు అడిగారు. జోరుగా వర్షం కురుస్తోంది.",
      },
      expected: ["It was raining heavily.", "It was raining very heavily.", "It was raining heavily that night."],
      options: ["It was raining heavily.", "It raining heavily.", "It is raining heavily."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      situation: {
        en: "Say what you were doing when the lights went out. You were watching the news.",
        te: "కరెంట్ పోయినప్పుడు మీరు ఏం చేస్తున్నారో చెప్పండి. మీరు వార్తలు చూస్తున్నారు.",
      },
      expected: [
        "I was watching the news when the lights went out.",
        "I was watching the news.",
        "When the lights went out, I was watching the news.",
      ],
      options: [
        "I was watching the news when the lights went out.",
        "I am watching the news when the lights went out.",
        "I was watching the news when the lights were going out.",
      ],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "A story in the reading room", te: "రీడింగ్ రూమ్‌లో ఒక కథ" },
    scene: {
      en: "The library reading room is closing for the day. Your friend Satish asks about the night of the big storm.",
      te: "లైబ్రరీ రీడింగ్ రూమ్ మూసే టైమ్ అయింది. పెద్ద తుఫాను రాత్రి గురించి మీ స్నేహితుడు సతీష్ గారు అడుగుతున్నారు.",
    },
    partner: { en: "Satish (a friend at the library)", te: "సతీష్ (లైబ్రరీలో స్నేహితులు)" },
    voice: "b",
    skills: [
      { id: "scene", label: { en: "Setting the scene", te: "నేపథ్యం చెప్పడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "You said something strange happened on the night of the storm. Tell us!",
        te: "తుఫాను రాత్రి ఏదో వింత జరిగిందన్నారు. మాకు చెప్పండి!",
        hint: { en: "Agree to tell it, and say what the weather was like.", te: "చెప్తానని ఒప్పుకుని, అప్పుడు వాతావరణం ఎలా ఉందో చెప్పండి." },
        replies: [
          { say: "Okay, listen. It was raining heavily, and the wind was blowing hard.", good: true, skill: "scene" },
          { say: "Okay, listen. It raining heavily, and the wind blowing hard.", good: false, skill: "scene", fixIt: "be" },
        ],
      },
      {
        partner: "Where were you at that time?",
        te: "ఆ టైమ్‌లో మీరు ఎక్కడ ఉన్నారు?",
        hint: { en: "Say what you were doing on the way home, and what the streets were like.", te: "ఇంటికి వచ్చే దారిలో ఏం చేస్తున్నారో, వీధులు ఎలా ఉన్నాయో చెప్పండి." },
        replies: [
          { say: "I was walking back from the market, and the streets were deserted.", good: true, skill: "scene" },
          { say: "I was walking back from market, and the streets were deserted.", good: false, skill: "scene", fixIt: "article" },
        ],
      },
      {
        partner: "Deserted? Weren't you scared?",
        te: "ఎవరూ లేరా? మీకు భయం వేయలేదా?",
        hint: { en: "Say honestly that you were a little scared. Then say what happened to the lights.", te: "కొంచెం భయం వేసిందని నిజాయితీగా చెప్పండి. తర్వాత లైట్లకి ఏమైందో చెప్పండి." },
        replies: [
          { say: "Yes, I was a little scared. Then all the lights went out.", good: true, skill: "scene" },
          { say: "No, I was a little scared. Then all the lights went out.", good: false, skill: "scene", fixIt: "negative-answer" },
          {
            say: "Stop asking questions and just listen to my story!",
            good: false,
            skill: "polite",
            react: { en: "Sorry, sorry! Please go on.", te: "సారీ, సారీ! చెప్పండి, చెప్పండి." },
          },
        ],
      },
      {
        partner: "Oh! It's getting late now. Will you finish the story next week?",
        te: "అయ్యో! ఇప్పుడు ఆలస్యం అవుతోంది. మిగతా కథ వచ్చే వారం చెప్తారా?",
        hint: { en: "Agree, and say goodbye until next week.", te: "ఒప్పుకుని, వచ్చే వారం దాకా బై చెప్పండి." },
        replies: [
          { say: "Sure. I'll tell you the rest next week. Good night!", good: true, skill: "polite" },
          { say: "Sure. I'll tell you the rest on next week. Good night!", good: false, skill: "polite", fixIt: "preposition" },
        ],
      },
    ],
  },
};
