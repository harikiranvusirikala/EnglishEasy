import type { Lesson } from "../../types";

/** Week 96, Day 1 (CURRICULUM §6): although and even though + a sentence — Although the village is quiet, there's no good hospital nearby. */
export const day: Lesson = {
  id: "village-city-although",
  kind: "lesson",
  title: { en: "Although It's Quiet", te: "ప్రశాంతంగా ఉన్నా కూడా" },
  subtitle: "although, even though + a sentence",
  summary: {
    en: "Learn to put two sides in one sentence: Although the village is quiet, there's no good hospital nearby.",
    te: "రెండు వైపులూ ఒకే వాక్యంలో చెప్పడం నేర్చుకుందాం: Although the village is quiet, there's no good hospital nearby.",
  },
  seo: {
    title: "Although and Even Though in English for Telugu Speakers",
    description:
      "Say Although the village is quiet, there's no good hospital nearby. Simple lessons for Telugu speakers on although and even though.",
  },
  pattern: [
    { text: "Although the village is quiet,", role: "when" },
    { text: "there's", role: "action" },
    { text: "no good hospital nearby.", role: "what" },
  ],
  core: [
    { en: "Although the village is quiet, there's no good hospital nearby.", te: "పల్లెటూరు ప్రశాంతంగా ఉన్నా, దగ్గర్లో మంచి ఆసుపత్రి లేదు.", extra: ["but"] },
    { en: "Even though the city is crowded, everything is close by.", te: "సిటీ రద్దీగా ఉన్నా సరే, అన్నీ దగ్గర్లోనే ఉంటాయి.", extra: ["but"] },
    { en: "Although the air is fresh, the roads are very bad.", te: "గాలి స్వచ్ఛంగా ఉన్నా, రోడ్లు చాలా అధ్వాన్నంగా ఉన్నాయి.", extra: ["road"] },
    { en: "I still miss the village, although I've lived in Hyderabad for thirty years.", te: "ముప్పై ఏళ్ళుగా హైదరాబాద్‌లో ఉంటున్నా, ఊరు ఇంకా గుర్తొస్తూనే ఉంటుంది.", extra: ["since"] },
    { en: "Even though the rent is low, there are very few buses.", te: "అద్దె తక్కువే అయినా, బస్సులు చాలా తక్కువ.", extra: ["bus"] },
    { en: "Although she likes the city, Usha wants to go back to her village.", te: "ఉష గారికి సిటీ నచ్చినా, సొంత ఊరికి తిరిగి వెళ్ళాలనుకుంటున్నారు." },
    { en: "Even though I grew up in a village, I'm happy in the city.", te: "పల్లెటూర్లో పెరిగినా, సిటీలో నాకు సంతోషంగానే ఉంది." },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Think of your own town. Tell someone one good thing and one problem about it in one sentence with although.",
    te: "మీ ఊరి గురించి ఆలోచించండి. ఒక మంచి విషయం, ఒక సమస్య కలిపి although తో ఒకే వాక్యంలో ఎవరికైనా చెప్పండి.",
  },
  words: [
    { en: "although", te: "… ఉన్నా, … అయినా" },
    { en: "even though", te: "… అయినా సరే (ఇంకా గట్టిగా)" },
    { en: "close by", te: "దగ్గర్లోనే" },
    { en: "peace and quiet", te: "ప్రశాంతత, గోల లేని జీవితం" },
    { en: "fresh air", te: "స్వచ్ఛమైన గాలి" },
  ],
  grammar: ["connectors", "present-simple", "present-perfect"],
  topics: ["home", "people", "health"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Although: two sides in one sentence", te: "Although: ఒకే వాక్యంలో రెండు వైపులు" },
      body: {
        en: "Although joins two facts that don't match, like Telugu … ఉన్నా. After although comes a full sentence with its own verb.",
        te: "Although సరిపోని రెండు విషయాలను కలుపుతుంది, తెలుగు '… ఉన్నా' లాగా. దాని తర్వాత సొంత verb ఉన్న పూర్తి వాక్యం వస్తుంది.",
      },
      bridge: {
        te: ["పల్లెటూరు ప్రశాంతంగా ఉన్నా,", "దగ్గర్లో", "మంచి ఆసుపత్రి", "లేదు"],
        en: [
          { text: "Although the village is quiet,", role: "when" },
          { text: "there's", role: "action" },
          { text: "no good hospital", role: "what" },
          { text: "nearby.", role: "what" },
        ],
      },
      examples: [
        { en: "Although the village is quiet, there's no good hospital nearby.", te: "పల్లెటూరు ప్రశాంతంగా ఉన్నా, దగ్గర్లో మంచి ఆసుపత్రి లేదు." },
        { en: "Even though the city is crowded, everything is close by.", te: "సిటీ రద్దీగా ఉన్నా సరే, అన్నీ దగ్గర్లోనే ఉంటాయి." },
        { en: "Even though I grew up in a village, I'm happy in the city.", te: "పల్లెటూర్లో పెరిగినా, సిటీలో నాకు సంతోషంగానే ఉంది." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Although or even though?", te: "Although ఆ, even though ఆ?" },
      items: [
        {
          form: "Although …,",
          useFor: { en: "The everyday word for two sides that don't match.", te: "సరిపోని రెండు వైపులు చెప్పడానికి మామూలు పదం." },
          example: { en: "Although the air is fresh, the roads are very bad.", te: "గాలి స్వచ్ఛంగా ఉన్నా, రోడ్లు చాలా అధ్వాన్నంగా ఉన్నాయి." },
        },
        {
          form: "Even though …,",
          useFor: { en: "Stronger: the second fact is a real surprise.", te: "ఇంకా గట్టిగా: రెండో విషయం నిజంగా ఆశ్చర్యం అయినప్పుడు." },
          example: { en: "Even though the rent is low, there are very few buses.", te: "అద్దె తక్కువే అయినా, బస్సులు చాలా తక్కువ." },
        },
        {
          form: "…, although …",
          useFor: { en: "In the middle too, after the main fact.", te: "ముఖ్య విషయం తర్వాత, వాక్యం మధ్యలో కూడా రావచ్చు." },
          example: {
            en: "I still miss the village, although I've lived in Hyderabad for thirty years.",
            te: "ముప్పై ఏళ్ళుగా హైదరాబాద్‌లో ఉంటున్నా, ఊరు ఇంకా గుర్తొస్తూనే ఉంటుంది.",
          },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      wrong: "Although the village is quiet, but there's no good hospital.",
      right: "Although the village is quiet, there's no good hospital.",
      why: {
        en: "Telugu says అయినా … కానీ, both together, but English uses only one: although or but, never both.",
        te: "తెలుగులో 'అయినా … కానీ' రెండూ అంటాం; ఇంగ్లీష్‌లో although లేదా but, ఏదో ఒక్కటే.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "state-ing",
      wrong: "Although I am liking the city, I miss my village.",
      right: "Although I like the city, I miss my village.",
      why: {
        en: "Like is a feeling, not an action, so it takes no -ing, even after although.",
        te: "like ఒక ఇష్టం, పని కాదు; అందుకే -ing రాదు, although తర్వాత కూడా.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "A friend asks about your village. Say the air is fresh there, but the hospital is far.",
        te: "స్నేహితులు మీ ఊరి గురించి అడిగారు. అక్కడ గాలి స్వచ్ఛంగా ఉంటుంది, కానీ ఆసుపత్రి దూరం అని చెప్పండి.",
      },
      options: [
        "Although the air is fresh, the hospital is far.",
        "Although the air is fresh, but the hospital is far.",
        "Although fresh air, the hospital is far.",
      ],
      answer: 0,
      why: {
        en: "Although needs a full sentence after it, and the second half takes no but.",
        te: "although తర్వాత పూర్తి వాక్యం కావాలి; రెండో భాగంలో but రాదు.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "___ the house is old, it's strong and cool in summer.",
      te: "ఇల్లు పాతదే అయినా, గట్టిగా ఉంటుంది, ఎండాకాలం చల్లగా ఉంటుంది.",
      options: ["Although", "Because", "So"],
      answer: 0,
      why: {
        en: "An old house being strong is a surprise, so use although; because and so join facts that agree.",
        te: "పాత ఇల్లు గట్టిగా ఉండటం ఆశ్చర్యం, అందుకే although; because, so సరిపోయే విషయాలను కలుపుతాయి.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "plural",
      prompt: {
        en: "Tell a friend that Usha's village is lovely, but it gets just two buses a day.",
        te: "ఉష గారి ఊరు చాలా బాగుంటుంది, కానీ రోజుకి రెండు బస్సులే వస్తాయని స్నేహితులకి చెప్పండి.",
      },
      options: [
        "Although the village is lovely, there are only two buses a day.",
        "Although the village is lovely, there are only two bus a day.",
        "Although the village is lovely, there is only two buses a day.",
      ],
      answer: 0,
      why: {
        en: "After two, the noun takes s, and more than one thing takes are.",
        te: "two తర్వాత noun కి s వస్తుంది; ఒకటి కంటే ఎక్కువ కాబట్టి are.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "he-she-s",
      sentence: "Although Usha likes the city, she want to go back to her village.",
      wrongIndex: 6,
      fix: "Although Usha likes the city, she wants to go back to her village.",
      why: {
        en: "With she, the verb takes s, in the second half of the sentence too.",
        te: "she తో verb కి s రావాలి, వాక్యం రెండో భాగంలో కూడా.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "question",
      situation: {
        en: "Your friend Usha says she wants to leave the city. Ask her why she wants to move back to her village.",
        te: "మీ స్నేహితురాలు ఉష గారు సిటీ వదిలి వెళ్ళాలనుకుంటున్నారు. సొంత ఊరికి ఎందుకు వెళ్ళాలనుకుంటున్నారో అడగండి.",
      },
      expected: [
        "Why do you want to move back to your village?",
        "Why do you want to go back to the village?",
        "Why do you want to leave the city?",
      ],
      options: [
        "Why do you want to move back to your village?",
        "Why you want to move back to your village?",
        "Why are you want to move back to your village?",
      ],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "be",
      situation: {
        en: "A neighbour asks about life in the city. Say it's costly, but there are good doctors. Use even though.",
        te: "సిటీలో జీవితం ఎలా ఉంటుందని పక్కింటివారు అడిగారు. ఖర్చు ఎక్కువే, కానీ మంచి doctors ఉన్నారని చెప్పండి. even though వాడండి.",
      },
      expected: [
        "Even though the city is costly, there are good doctors.",
        "Even though it's costly, there are good doctors here.",
        "Although the city is costly, there are good doctors.",
      ],
      options: [
        "Even though the city is costly, there are good doctors.",
        "Even though the city costly, there are good doctors.",
        "Even though the city is costly, but there are good doctors.",
      ],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Usha's big decision", te: "ఉష గారి పెద్ద నిర్ణయం" },
    scene: {
      en: "Your friend Usha has lived in Hyderabad for many years. Over tea, she tells you some news.",
      te: "మీ స్నేహితురాలు ఉష గారు చాలా ఏళ్ళుగా హైదరాబాద్‌లో ఉంటున్నారు. టీ తాగుతూ మీకు ఒక విషయం చెప్తున్నారు.",
    },
    partner: { en: "Usha (a friend)", te: "ఉష (స్నేహితురాలు)" },
    skills: [
      { id: "although", label: { en: "Although and even though", te: "Although, even though వాడటం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "I've decided something big. I want to move back to my village.",
        te: "ఒక పెద్ద నిర్ణయం తీసుకున్నాను. మా ఊరికి తిరిగి వెళ్ళిపోవాలనుకుంటున్నాను.",
        hint: { en: "Show surprise, and ask her why, politely.", te: "ఆశ్చర్యం చూపించి, ఎందుకో మర్యాదగా అడగండి." },
        replies: [
          { say: "Really? That's a big step. Why do you want to go back?", good: true, skill: "polite" },
          { say: "Really? That's a big step. Why you want to go back?", good: false, skill: "polite", fixIt: "question" },
        ],
      },
      {
        partner: "There's peace and quiet there, and plenty of fresh air. I'm tired of the traffic here.",
        te: "అక్కడ జీవితం ప్రశాంతంగా ఉంటుంది, స్వచ్ఛమైన గాలి కావాల్సినంత. ఇక్కడ ట్రాఫిక్‌తో విసిగిపోయాను.",
        hint: { en: "Agree with one good point, then raise one problem. Use although.", te: "ఒక మంచి విషయానికి ఒప్పుకుని, ఒక సమస్య చెప్పండి. although వాడండి." },
        replies: [
          { say: "That's true. Although it's peaceful, the hospital is quite far, isn't it?", good: true, skill: "although" },
          { say: "That's true. Although it's peaceful, but the hospital is quite far.", good: false, skill: "although" },
          {
            say: "Village life? You'll be bored in one week!",
            good: false,
            skill: "polite",
            react: { en: "Bored? I grew up there! I have many friends in the village.", te: "బోర్ ఆ? నేను అక్కడే పెరిగాను! ఊర్లో నాకు చాలా మంది స్నేహితులు ఉన్నారు." },
          },
        ],
      },
      {
        partner: "Yes, it's twenty kilometres away. But my cousin has a car, and there's a clinic.",
        te: "అవును, ఇరవై కిలోమీటర్లు. కానీ మా కజిన్‌కి కారు ఉంది, ఊర్లో ఒక క్లినిక్ కూడా ఉంది.",
        hint: { en: "Say that's good. Then say you'll miss her, even though you're happy for her.", te: "బాగుంది అని చెప్పండి. ఆవిడ కోసం సంతోషంగా ఉన్నా, ఆవిడని miss అవుతారని చెప్పండి." },
        replies: [
          { say: "That's good. Even though I'm happy for you, I'll really miss you.", good: true, skill: "although" },
          { say: "That's good. Even though I'm happy for you, but I'll really miss you.", good: false, skill: "although" },
        ],
      },
      {
        partner: "I'll miss you too! You must come and stay with me for Sankranti.",
        te: "నేను కూడా మిమ్మల్ని miss అవుతాను! సంక్రాంతికి మా ఇంటికి వచ్చి ఉండాలి.",
        hint: { en: "Thank her, and promise to come for the festival.", te: "ఆవిడకి థాంక్స్ చెప్పి, పండక్కి తప్పకుండా వస్తానని మాట ఇవ్వండి." },
        replies: [
          { say: "Thank you, I'd love to. I'll definitely come for Sankranti.", good: true, skill: "polite" },
          { say: "Thank you, I'd love to. I'll definitely come in Sankranti.", good: false, skill: "polite", fixIt: "preposition" },
        ],
      },
    ],
  },
};
