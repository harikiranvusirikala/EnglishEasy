import type { Lesson } from "../../types";

/** Week 102, Day 2 (CURRICULUM §6): three points with signposts — First, the lights in the park don't work. Also, the gate is broken. Finally, we need a bench. */
export const day: Lesson = {
  id: "one-minute-first-also-finally",
  kind: "lesson",
  title: { en: "First, Also, Finally", te: "మొదట, అలాగే, చివరగా" },
  subtitle: "three points, one by one",
  summary: {
    en: "Learn to give three points one by one: First, the lights in the park don't work. Also, the gate is broken. Finally, we need a bench near the entrance.",
    te: "మూడు పాయింట్లు ఒక్కొక్కటిగా చెప్పడం నేర్చుకుందాం: First, the lights in the park don't work. Also, the gate is broken. Finally, we need a bench near the entrance.",
  },
  seo: {
    title: "First, Also, Finally: Giving Three Points in English for Telugu Speakers",
    description:
      "Say First, the lights don't work. Also, the gate is broken. Finally, we need a bench. Simple lessons for Telugu speakers on giving points.",
  },
  pattern: [
    { text: "First,", role: "when" },
    { text: "the lights", role: "who" },
    { text: "don't work", role: "action" },
    { text: "in the park", role: "what" },
  ],
  core: [
    { en: "First, the lights in the park don't work.", te: "మొదట, పార్క్‌లో లైట్లు పనిచేయట్లేదు.", extra: ["doesn't"] },
    { en: "Also, the gate is broken.", te: "అలాగే, గేట్ విరిగిపోయింది.", extra: ["are"] },
    { en: "Finally, we need a bench near the entrance.", te: "చివరగా, ఎంట్రన్స్ దగ్గర ఒక బెంచ్ కావాలి.", extra: ["an"] },
    { en: "I have three points to make this evening.", te: "ఈ సాయంత్రం నేను మూడు విషయాలు చెప్పాలనుకుంటున్నాను.", extra: ["point"] },
    { en: "Secondly, the walking track is full of stones.", te: "రెండోది, walking track నిండా రాళ్ళు ఉన్నాయి.", extra: ["stone"] },
    { en: "Another point is that the grass is never cut.", te: "ఇంకో విషయం, గడ్డి ఎప్పుడూ కోయరు.", extra: ["cutted"] },
    { en: "Lastly, I'd like to thank the committee for their work.", te: "చివరగా, కమిటీ వాళ్ళు చేస్తున్న పనికి థాంక్స్ చెప్పాలనుకుంటున్నాను.", extra: ["thanks"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Think of three small things your street needs, and say them aloud with First, Also and Finally.",
    te: "మీ వీధికి కావాల్సిన మూడు చిన్న విషయాలు ఆలోచించి, First, Also, Finally తో గట్టిగా చెప్పండి.",
  },
  words: [
    { en: "also", te: "అలాగే, ఇంకా" },
    { en: "secondly", te: "రెండోది" },
    { en: "lastly", te: "చివరగా" },
    { en: "one by one", te: "ఒక్కొక్కటిగా" },
    { en: "entrance", te: "ప్రవేశ ద్వారం, ఎంట్రన్స్" },
  ],
  grammar: ["connectors", "present-simple", "passive-voice"],
  topics: ["neighbours", "people"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "One small word before each point", te: "ప్రతి పాయింట్ ముందు ఒక చిన్న మాట" },
      body: {
        en: "Before each point, say one small word: First, Also, Finally. Then people can follow you and count your points.",
        te: "ప్రతి పాయింట్ ముందు ఒక చిన్న మాట చెప్పండి: First, Also, Finally. అప్పుడు వినేవాళ్ళు మీ పాయింట్లు లెక్కపెట్టుకుంటూ వింటారు.",
      },
      bridge: {
        te: ["మొదట,", "పార్క్‌లో", "లైట్లు", "పనిచేయట్లేదు"],
        en: [
          { text: "First,", role: "when" },
          { text: "the lights", role: "who" },
          { text: "don't work", role: "action" },
          { text: "in the park.", role: "what" },
        ],
      },
      examples: [
        { en: "First, the lights in the park don't work.", te: "మొదట, పార్క్‌లో లైట్లు పనిచేయట్లేదు." },
        { en: "Also, the gate is broken.", te: "అలాగే, గేట్ విరిగిపోయింది." },
        { en: "Finally, we need a bench near the entrance.", te: "చివరగా, ఎంట్రన్స్ దగ్గర ఒక బెంచ్ కావాలి." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "A word for each point", te: "ఒక్కో పాయింట్‌కి ఒక మాట" },
      items: [
        {
          form: "I have three points.",
          useFor: { en: "At the start, say how many points you have.", te: "మొదట్లోనే ఎన్ని పాయింట్లు ఉన్నాయో చెప్పండి." },
          example: { en: "I have three points to make this evening.", te: "ఈ సాయంత్రం నేను మూడు విషయాలు చెప్పాలనుకుంటున్నాను." },
        },
        {
          form: "First, / Firstly,",
          useFor: { en: "Your first point.", te: "మీ మొదటి పాయింట్." },
          example: { en: "First, the lights in the park don't work.", te: "మొదట, పార్క్‌లో లైట్లు పనిచేయట్లేదు." },
        },
        {
          form: "Also, / Secondly, / Another point is",
          useFor: { en: "The points in the middle.", te: "మధ్యలో వచ్చే పాయింట్లు." },
          example: { en: "Secondly, the walking track is full of stones.", te: "రెండోది, walking track నిండా రాళ్ళు ఉన్నాయి." },
        },
        {
          form: "Finally, / Lastly,",
          useFor: { en: "Your last point; people know you will end soon.", te: "మీ చివరి పాయింట్; మీరు త్వరలో ముగిస్తారని అందరికీ అర్థమవుతుంది." },
          example: { en: "Lastly, I'd like to thank the committee for their work.", te: "చివరగా, కమిటీ వాళ్ళు చేస్తున్న పనికి థాంక్స్ చెప్పాలనుకుంటున్నాను." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "plural",
      wrong: "I have three point to make.",
      right: "I have three points to make.",
      why: {
        en: "After three, the word takes s; Telugu మూడు పాయింట్ keeps the word the same, so the s is easy to forget.",
        te: "మూడు తర్వాత పదానికి s రావాలి; తెలుగులో 'మూడు పాయింట్' అని అలాగే అంటాం కాబట్టి s మర్చిపోతాం.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "he-she-s",
      wrong: "First, the light near the gate don't work.",
      right: "First, the light near the gate doesn't work.",
      why: {
        en: "One light is like it, so English says doesn't; don't is for many lights.",
        te: "ఒక్క లైట్ (it లాగా), అందుకే doesn't; don't అనేది చాలా లైట్లకి.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "You have three points for the meeting. Which word starts your last point?",
        te: "మీటింగ్ కోసం మీ దగ్గర మూడు పాయింట్లు ఉన్నాయి. చివరి పాయింట్ ఏ మాటతో మొదలవుతుంది?",
      },
      options: ["Finally,", "Firstly,", "Also,"],
      answer: 0,
      why: {
        en: "Finally tells people this is the last point, so they know you will end soon.",
        te: "Finally అంటే ఇదే చివరి పాయింట్ అని అందరికీ తెలుస్తుంది, మీరు త్వరలో ముగిస్తారని అర్థమవుతుంది.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "First, the lights don't work. ___, the gate is broken. Finally, we need a bench.",
      te: "మొదట, లైట్లు పనిచేయట్లేదు. అలాగే, గేట్ విరిగిపోయింది. చివరగా, ఒక బెంచ్ కావాలి.",
      options: ["Also", "Lastly", "Firstly"],
      answer: 0,
      why: {
        en: "The middle point comes between First and Finally, so it starts with a word for more.",
        te: "మధ్య పాయింట్ First కీ Finally కీ మధ్యలో వస్తుంది, అందుకే 'ఇంకా' అనే అర్థం ఉన్న మాటతో మొదలవుతుంది.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "article",
      prompt: { en: "Which sentence is correct for your last point?", te: "మీ చివరి పాయింట్‌కి ఏ వాక్యం సరైనది?" },
      options: [
        "Finally, we need a bench near the entrance.",
        "Finally, we need bench near the entrance.",
        "Finally, we need a bench near entrance.",
      ],
      answer: 0,
      why: {
        en: "One bench takes a, and the entrance everyone knows takes the; Telugu has no such words.",
        te: "ఒక బెంచ్ కాబట్టి a, అందరికీ తెలిసిన ఎంట్రన్స్ కాబట్టి the; తెలుగులో ఇలాంటి పదాలు లేవు.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "preposition",
      sentence: "Secondly, the walking track is full with stones.",
      wrongIndex: 6,
      fix: "Secondly, the walking track is full of stones.",
      why: {
        en: "English always says full of, never full with; Telugu రాళ్ళతో నిండి makes people say with.",
        te: "ఇంగ్లీష్‌లో ఎప్పుడూ full of; తెలుగు 'రాళ్ళతో నిండి' లోని 'తో' వల్ల with అనేస్తాం.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "plural",
      situation: {
        en: "The committee asks what you want to say. Tell them you have three points.",
        te: "మీరేం చెప్పాలనుకుంటున్నారని కమిటీ వాళ్ళు అడిగారు. మీ దగ్గర మూడు పాయింట్లు ఉన్నాయని చెప్పండి.",
      },
      expected: ["I have three points to make.", "I have three points.", "I'd like to make three points."],
      options: ["I have three points to make.", "I have three point to make.", "I am having three points to make."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "state-ing",
      situation: {
        en: "Give your last point: the park needs a bench near the entrance.",
        te: "మీ చివరి పాయింట్ చెప్పండి: పార్క్ ఎంట్రన్స్ దగ్గర ఒక బెంచ్ కావాలి.",
      },
      expected: [
        "Finally, we need a bench near the entrance.",
        "Lastly, we need a bench near the entrance.",
        "Finally, the park needs a bench near the entrance.",
      ],
      options: [
        "Finally, we need a bench near the entrance.",
        "Firstly, we need a bench near the entrance.",
        "Finally, we are needing a bench near the entrance.",
      ],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Three points for the park committee", te: "పార్క్ కమిటీకి మూడు పాయింట్లు" },
    scene: {
      en: "The park committee meets on Saturday morning. Gopal, the head of the committee, asks you to speak.",
      te: "శనివారం పొద్దున పార్క్ కమిటీ మీటింగ్. కమిటీ హెడ్ గోపాల్ గారు మిమ్మల్ని మాట్లాడమన్నారు.",
    },
    partner: { en: "Gopal (head of the park committee)", te: "గోపాల్ (పార్క్ కమిటీ హెడ్)" },
    voice: "b",
    skills: [
      { id: "points", label: { en: "Giving points one by one", te: "పాయింట్లు ఒక్కొక్కటిగా చెప్పడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Good morning. You wanted to say something about the park?",
        te: "గుడ్ మార్నింగ్. పార్క్ గురించి మీరేదో చెప్పాలనుకున్నారు కదా?",
        hint: { en: "Say yes, and say how many points you have.", te: "అవును అని చెప్పి, మీ దగ్గర ఎన్ని పాయింట్లు ఉన్నాయో చెప్పండి." },
        replies: [
          { say: "Yes, thank you. I have three points to make.", good: true, skill: "points" },
          { say: "Yes, thank you. I have three point to make.", good: false, skill: "points", fixIt: "plural" },
        ],
      },
      {
        partner: "Please go ahead. What's the first one?",
        te: "చెప్పండి. మొదటిది ఏంటి?",
        hint: { en: "Give your first point: the lights don't work at night.", te: "మొదటి పాయింట్ చెప్పండి: రాత్రి లైట్లు పనిచేయట్లేదు." },
        replies: [
          { say: "First, the lights in the park don't work at night.", good: true, skill: "points" },
          {
            say: "First, nobody on this committee does any work!",
            good: false,
            skill: "polite",
            react: { en: "That's not fair. We are all volunteers, you know.", te: "అది న్యాయం కాదండీ. మేమంతా ఉచితంగా పనిచేసేవాళ్ళమే." },
          },
        ],
      },
      {
        partner: "I see. We'll ask the electrician to check. What else?",
        te: "అలాగా. ఎలక్ట్రీషియన్‌ని చూడమని చెప్తాం. ఇంకేంటి?",
        hint: { en: "Give your second point, about the gate.", te: "రెండో పాయింట్ చెప్పండి, గేట్ గురించి." },
        replies: [
          { say: "Also, the gate is broken, so stray dogs come in.", good: true, skill: "points" },
          { say: "Also, gate is broken, so stray dogs come in.", good: false, skill: "points", fixIt: "article" },
        ],
      },
      {
        partner: "Noted. Anything more?",
        te: "రాసుకున్నాం. ఇంకేమైనా?",
        hint: { en: "Give your last point, about a bench, and thank him.", te: "చివరి పాయింట్ బెంచ్ గురించి చెప్పి, ఆయనకి థాంక్స్ చెప్పండి." },
        replies: [
          { say: "Finally, we need a bench near the entrance. Thank you.", good: true, skill: "points" },
          { say: "Finally, we are needing a bench near the entrance. Thank you.", good: false, skill: "points", fixIt: "state-ing" },
        ],
      },
    ],
  },
};
