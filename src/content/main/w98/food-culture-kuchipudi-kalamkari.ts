import type { Lesson } from "../../types";

/** Week 98, Day 4 (CURRICULUM §6): describing arts and crafts — Kuchipudi is a classical dance named after a village in Krishna district. Kalamkari cloth is painted by hand with natural colours. */
export const day: Lesson = {
  id: "food-culture-kuchipudi-kalamkari",
  kind: "lesson",
  title: { en: "Kuchipudi and Kalamkari", te: "కూచిపూడి, కలంకారి" },
  subtitle: "known for, named after, handmade, painted by hand",
  summary: {
    en: "Describe our arts and crafts: Kuchipudi is a classical dance from Andhra Pradesh. Kalamkari cloth is painted by hand with natural colours.",
    te: "మన కళల గురించి ఇంగ్లీష్‌లో చెప్పడం నేర్చుకుందాం: Kuchipudi is a classical dance from Andhra Pradesh. Kalamkari cloth is painted by hand with natural colours.",
  },
  seo: {
    title: "Kuchipudi and Kalamkari in English for Telugu Speakers",
    description:
      "Say Kuchipudi is a classical dance from Andhra Pradesh and Kalamkari is painted by hand. Simple lessons for Telugu speakers on arts and crafts.",
  },
  pattern: [
    { text: "Kuchipudi", role: "who" },
    { text: "is", role: "action" },
    { text: "a classical dance", role: "what" },
    { text: "from Andhra Pradesh.", role: "what" },
  ],
  core: [
    { en: "Kuchipudi is a classical dance from Andhra Pradesh.", te: "కూచిపూడి ఆంధ్రప్రదేశ్‌కి చెందిన ఒక శాస్త్రీయ నృత్యం.", extra: ["an"] },
    { en: "It's named after a village in Krishna district.", te: "కృష్ణా జిల్లాలోని ఒక ఊరి పేరు మీద దానికి ఆ పేరు వచ్చింది.", extra: ["on"] },
    { en: "Kalamkari cloth is painted by hand with natural colours.", te: "కలంకారి బట్ట మీద సహజమైన రంగులతో చేత్తో బొమ్మలు వేస్తారు.", extra: ["colour"] },
    { en: "Srikalahasti is known for its Kalamkari.", te: "శ్రీకాళహస్తి కలంకారికి పేరు పొందింది.", extra: ["by"] },
    { en: "The dancers tell old stories with their hands and faces.", te: "నర్తకులు చేతులతో, ముఖ కవళికలతో పాత కథలు చెప్తారు.", extra: ["tells"] },
    { en: "Some dancers even dance on the edge of a brass plate.", te: "కొందరు నర్తకులు ఇత్తడి పళ్ళెం అంచు మీద కూడా నాట్యం చేస్తారు.", extra: ["dances"] },
    { en: "This Kalamkari bag is handmade, so each one is a little different.", te: "ఈ కలంకారి బ్యాగ్ చేత్తో చేసింది, అందుకే ఒక్కొక్కటి కొంచెం వేరుగా ఉంటుంది.", extra: ["handmaded"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Think of one art or craft from your district, and say what it is and what it is known for.",
    te: "మీ జిల్లాకి చెందిన ఒక కళ లేదా చేతి పని గుర్తుచేసుకుని, అది ఏంటో, దేనికి పేరో ఇంగ్లీష్‌లో చెప్పండి.",
  },
  words: [
    { en: "classical dance", te: "శాస్త్రీయ నృత్యం" },
    { en: "art form", te: "ఒక కళ" },
    { en: "hand-painted", te: "చేత్తో రంగులు వేసిన" },
    { en: "natural colours", te: "మొక్కలు, పూల నుంచి తీసిన సహజమైన రంగులు" },
    { en: "named after", te: "(ఒకరి లేదా ఒక ఊరి) పేరు మీద పేరు పెట్టిన" },
  ],
  grammar: ["passive-voice", "articles", "prepositions"],
  topics: ["people", "travel", "shopping"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Describing an art", te: "ఒక కళ గురించి చెప్పడం" },
      body: {
        en: "Say what it is (a classical dance, a kind of cloth), where it comes from, and how it is done: painted by hand, named after a village.",
        te: "అది ఏంటో (a classical dance), ఎక్కడిదో, ఎలా చేస్తారో చెప్పండి: painted by hand, named after a village.",
      },
      bridge: {
        te: ["కూచిపూడి", "ఆంధ్రప్రదేశ్‌కి చెందిన", "ఒక శాస్త్రీయ నృత్యం"],
        en: [
          { text: "Kuchipudi", role: "who" },
          { text: "is", role: "action" },
          { text: "a classical dance", role: "what" },
          { text: "from Andhra Pradesh.", role: "what" },
        ],
      },
      examples: [
        { en: "Kuchipudi is a classical dance from Andhra Pradesh.", te: "కూచిపూడి ఆంధ్రప్రదేశ్‌కి చెందిన ఒక శాస్త్రీయ నృత్యం." },
        { en: "Some dancers even dance on the edge of a brass plate.", te: "కొందరు నర్తకులు ఇత్తడి పళ్ళెం అంచు మీద కూడా నాట్యం చేస్తారు." },
        { en: "This Kalamkari bag is handmade, so each one is a little different.", te: "ఈ కలంకారి బ్యాగ్ చేత్తో చేసింది, అందుకే ఒక్కొక్కటి కొంచెం వేరుగా ఉంటుంది." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Which words?", te: "ఏ మాటలు వాడాలి?" },
      items: [
        {
          form: "is known for",
          useFor: { en: "What a place is famous for.", te: "ఒక ఊరు దేనికి పేరు పొందిందో." },
          example: { en: "Srikalahasti is known for its Kalamkari.", te: "శ్రీకాళహస్తి కలంకారికి పేరు పొందింది." },
        },
        {
          form: "is named after",
          useFor: { en: "Where a name comes from.", te: "ఆ పేరు ఎక్కడి నుంచి వచ్చిందో." },
          example: { en: "It's named after a village in Krishna district.", te: "కృష్ణా జిల్లాలోని ఒక ఊరి పేరు మీద దానికి ఆ పేరు వచ్చింది." },
        },
        {
          form: "handmade, painted by hand",
          useFor: { en: "Made by a person, not by a machine.", te: "మెషిన్ కాదు, మనిషి చేత్తో చేసింది." },
          example: { en: "Kalamkari cloth is painted by hand with natural colours.", te: "కలంకారి బట్ట మీద సహజమైన రంగులతో చేత్తో బొమ్మలు వేస్తారు." },
        },
        {
          form: "an art form",
          useFor: { en: "Any dance, music, painting or craft.", te: "నాట్యం, సంగీతం, చిత్రకళ, చేతి పని, ఏదైనా." },
          example: { en: "Kalamkari is an old art form from Andhra Pradesh.", te: "కలంకారి ఆంధ్రప్రదేశ్‌కి చెందిన ఒక పాత కళ." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "preposition",
      wrong: "Kuchipudi is named on a village in Krishna district.",
      right: "Kuchipudi is named after a village in Krishna district.",
      why: {
        en: "Telugu says ఊరి పేరు మీద, but English always says named after, never named on.",
        te: "తెలుగులో 'ఊరి పేరు మీద' అంటాం, కానీ ఇంగ్లీష్‌లో ఎప్పుడూ named after; named on అనరు.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "article",
      wrong: "Kuchipudi is classical dance from Andhra Pradesh.",
      right: "Kuchipudi is a classical dance from Andhra Pradesh.",
      why: {
        en: "Kuchipudi is one dance among many, so it needs a; Telugu has no word for a.",
        te: "చాలా నృత్యాల్లో కూచిపూడి ఒకటి, అందుకే a కావాలి; తెలుగులో a లాంటి పదం లేదు.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "A visitor asks what Srikalahasti is famous for. Tell her.",
        te: "శ్రీకాళహస్తి దేనికి పేరు అని ఒక అతిథి అడుగుతున్నారు. ఆవిడకి చెప్పండి.",
      },
      options: ["It's known for its temple and its Kalamkari.", "It's known by its temple and its Kalamkari.", "It's knowing for its temple and its Kalamkari."],
      answer: 0,
      why: {
        en: "The fixed phrase is known for; known by is for a name people call you.",
        te: "ఇది ఎప్పుడూ known for; known by అంటే ఏ పేరుతో పిలుస్తారో అని.",
      },
    },
    {
      id: "p2",
      type: "passage",
      kind: "notice",
      heading: "Shilparamam, Madhapur, Hyderabad",
      lines: [
        "Crafts and Dance Festival",
        "From 10 to 20 December, 10 am to 9 pm.",
        "More than two hundred stalls with handmade crafts from all over India.",
        "Watch Kalamkari artists paint cloth by hand with natural colours.",
        "Kondapalli toys and Pochampally sarees are also on sale.",
        "A Kuchipudi performance is held every evening at 6:30 on the open-air stage.",
        "Entry is free for senior citizens.",
        "Parking is available near Gate 2.",
      ],
      questions: [
        {
          prompt: { en: "When can you watch Kuchipudi?", te: "కూచిపూడి ఎప్పుడు చూడొచ్చు?" },
          options: ["Every evening at 6:30", "Every morning at 10", "Only on 20 December"],
          answer: 0,
          why: {
            en: "The sixth line puts the dance show on the open-air stage at that hour.",
            te: "ఆరో లైన్ ప్రకారం ఆ టైమ్‌కి open-air stage మీద నాట్య ప్రదర్శన ఉంటుంది.",
          },
        },
        {
          prompt: { en: "What will the Kalamkari artists do?", te: "కలంకారి కళాకారులు ఏం చేస్తారు?" },
          options: ["Paint cloth by hand", "Sell Kondapalli toys", "Dance on the stage"],
          answer: 0,
          why: {
            en: "The fourth line invites you to watch them at work with natural colours.",
            te: "నాలుగో లైన్ ప్రకారం వాళ్ళు సహజ రంగులతో పని చేస్తుంటే చూడొచ్చు.",
          },
        },
        {
          prompt: { en: "Who can go in without paying?", te: "డబ్బు కట్టకుండా ఎవరు లోపలికి వెళ్ళొచ్చు?" },
          options: ["Senior citizens", "Kalamkari artists", "People who park near Gate 2"],
          answer: 0,
          why: {
            en: "The seventh line says entry costs nothing for older people.",
            te: "ఏడో లైన్ ప్రకారం పెద్దవాళ్ళకి ప్రవేశం ఉచితం.",
          },
        },
      ],
    },
    {
      id: "p3",
      type: "fillBlank",
      fixIt: "preposition",
      sentence: "Kalamkari cloth is painted ___ hand.",
      te: "కలంకారి బట్ట మీద చేత్తో బొమ్మలు వేస్తారు.",
      options: ["by", "with", "from"],
      answer: 0,
      why: {
        en: "English says by hand for work a person does; with hand copies Telugu చేత్తో word for word.",
        te: "మనిషి చేసే పనికి ఇంగ్లీష్‌లో by hand; with hand అనేది 'చేత్తో' కి మాటకి మాట అనువాదం.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "he-she-s",
      sentence: "The dancer tell the whole story with her hands and her face.",
      wrongIndex: 2,
      fix: "The dancer tells the whole story with her hands and her face.",
      why: {
        en: "One dancer is like she, so the verb tell needs s.",
        te: "ఒక్క నర్తకి (she లాగా), అందుకే tell కి s కావాలి.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "negative-answer",
      situation: {
        en: "A friend asks: You didn't see the Kuchipudi show, did you? You did see it, and you loved it.",
        te: "ఒక స్నేహితులు You didn't see the Kuchipudi show, did you? అని అడిగారు. మీరు చూశారు, చాలా నచ్చింది.",
      },
      expected: ["Yes, I did. It was wonderful.", "Yes, I did.", "Yes, I saw it. I loved it."],
      options: ["Yes, I did. It was wonderful.", "No, I did. It was wonderful.", "Yes, I didn't. It was wonderful."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "question",
      situation: {
        en: "At a crafts stall, you like a bag. Ask if it is made by hand.",
        te: "చేతి పనుల స్టాల్‌లో ఒక బ్యాగ్ నచ్చింది. అది చేత్తో చేసిందా అని అడగండి.",
      },
      expected: ["Is this bag handmade?", "Is this handmade?", "Is this bag made by hand?"],
      options: ["Is this bag handmade?", "Does this bag handmade?", "Is this bag made with hand?"],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "A Kalamkari stall", te: "కలంకారి స్టాల్" },
    scene: {
      en: "You are at a handicrafts fair at Shilparamam in Hyderabad. Raju has a stall full of Kalamkari wall hangings.",
      te: "హైదరాబాద్ శిల్పారామంలో హస్తకళల ప్రదర్శనలో ఉన్నారు. రాజు గారి స్టాల్ నిండా కలంకారి వాల్ హ్యాంగింగ్స్ ఉన్నాయి.",
    },
    partner: { en: "Raju (a stall owner)", te: "రాజు (స్టాల్ యజమాని)" },
    voice: "b",
    skills: [
      { id: "crafts", label: { en: "Asking about crafts", te: "చేతి పనుల గురించి అడగడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Namaste! Please come in. All these pieces are hand-painted.",
        te: "నమస్తే! లోపలికి రండి. వీటన్నిటికీ చేత్తోనే రంగులు వేశాం.",
        hint: { en: "Greet him, say they are beautiful, and ask where they are made.", te: "నమస్తే చెప్పి, అవి చాలా అందంగా ఉన్నాయని చెప్పి, ఎక్కడ తయారవుతాయో అడగండి." },
        replies: [
          { say: "Namaste! They're beautiful. Where are they made?", good: true, skill: "crafts" },
          { say: "Namaste! They're beautiful. Where they are made?", good: false, skill: "crafts", fixIt: "question" },
        ],
      },
      {
        partner: "In Srikalahasti. We paint them by hand with natural colours.",
        te: "శ్రీకాళహస్తిలో. సహజమైన రంగులతో చేత్తో బొమ్మలు వేస్తాం.",
        hint: { en: "Ask what the colours are made from.", te: "ఆ రంగుల్ని దేనితో చేస్తారో అడగండి." },
        replies: [
          { say: "What are the colours made from?", good: true, skill: "crafts" },
          { say: "What are the colours made by?", good: false, skill: "crafts", fixIt: "preposition" },
        ],
      },
      {
        partner: "From plants and flowers. The black is made from iron and jaggery.",
        te: "మొక్కలు, పూల నుంచి. నలుపు రంగుని ఇనుము, బెల్లంతో చేస్తాం.",
        hint: { en: "Say you are surprised, and ask the price of the small wall hanging.", te: "ఆశ్చర్యంగా ఉందని చెప్పి, చిన్న వాల్ హ్యాంగింగ్ ధర అడగండి." },
        replies: [
          { say: "That's amazing! How much is this small wall hanging?", good: true, skill: "crafts" },
          {
            say: "Plants and jaggery? Then why is it so costly?",
            good: false,
            skill: "polite",
            react: { en: "Each piece takes days to paint by hand, you see.", te: "ఒక్కో దానికి చేత్తో బొమ్మ వేయడానికి రోజులు పడుతుంది కదండీ." },
          },
        ],
      },
      {
        partner: "That one is 800 rupees. It took three days to paint.",
        te: "అది 800 రూపాయలు. బొమ్మ వేయడానికి మూడు రోజులు పట్టింది.",
        hint: { en: "Say you will take it, and ask him to pack it.", te: "తీసుకుంటానని చెప్పి, ప్యాక్ చేయమని అడగండి." },
        replies: [
          { say: "I'll take it. Could you pack it, please?", good: true, skill: "polite" },
          { say: "I'll take it. Kindly do the needful and pack it.", good: false, skill: "polite", fixIt: "indian-english" },
        ],
      },
    ],
  },
};
