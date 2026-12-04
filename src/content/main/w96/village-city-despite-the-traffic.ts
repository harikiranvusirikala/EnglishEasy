import type { Lesson } from "../../types";

/** Week 96, Day 2 (CURRICULUM §6): despite and in spite of + a noun or -ing — Despite the traffic, I like living in Hyderabad. */
export const day: Lesson = {
  id: "village-city-despite-the-traffic",
  kind: "lesson",
  title: { en: "Despite the Traffic", te: "ట్రాఫిక్ ఉన్నా సరే" },
  subtitle: "despite, in spite of + a noun or -ing",
  summary: {
    en: "Learn to say yes to a place, problems and all: Despite the traffic, I like living in Hyderabad.",
    te: "సమస్యలు ఉన్నా ఒక ఊరు నచ్చిందని చెప్పడం నేర్చుకుందాం: Despite the traffic, I like living in Hyderabad.",
  },
  seo: {
    title: "Despite and In Spite Of in English for Telugu Speakers",
    description:
      "Say Despite the traffic, I like living in Hyderabad. Simple lessons for Telugu speakers on despite and in spite of, with no of after despite.",
  },
  pattern: [
    { text: "Despite the traffic,", role: "when" },
    { text: "I", role: "who" },
    { text: "like living", role: "action" },
    { text: "in Hyderabad.", role: "what" },
  ],
  core: [
    { en: "Despite the traffic, I like living in Hyderabad.", te: "ట్రాఫిక్ ఉన్నా సరే, నాకు హైదరాబాద్‌లో ఉండటం ఇష్టం.", extra: ["of"] },
    { en: "In spite of the heat, the mornings in the village are fresh.", te: "ఎండలు ఉన్నా, ఊర్లో పొద్దుటి పూట హాయిగా, తాజాగా ఉంటుంది.", extra: ["although"] },
    { en: "Despite the high rent, many people move to the city.", te: "అద్దెలు ఎక్కువైనా, చాలా మంది సిటీకి మారుతుంటారు.", extra: ["peoples"] },
    { en: "In spite of being eighty, my uncle still works in the fields.", te: "ఎనభై ఏళ్ళు ఉన్నా, మా మామయ్య ఇప్పటికీ పొలంలో పని చేస్తారు.", extra: ["work"] },
    { en: "Despite living in the city for years, I still feel like a villager.", te: "ఏళ్ళుగా సిటీలో ఉంటున్నా, నాకు ఇంకా పల్లెటూరి మనిషిలాగే అనిపిస్తుంది.", extra: ["live"] },
    { en: "Despite the long journey, I visit my village every month.", te: "ప్రయాణం చాలా దూరమైనా, ప్రతి నెలా మా ఊరికి వెళ్ళొస్తాను." },
    { en: "In spite of the crowds, the city has the best doctors.", te: "జనం రద్దీ ఉన్నా, మంచి doctors సిటీలోనే ఉంటారు." },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Name one thing you don't like about your town, and tell someone you still like living there. Start with Despite.",
    te: "మీ ఊర్లో మీకు నచ్చని ఒక విషయం చెప్పి, అయినా అక్కడ ఉండటం ఇష్టమేనని ఎవరికైనా చెప్పండి. Despite తో మొదలుపెట్టండి.",
  },
  words: [
    { en: "despite", te: "… ఉన్నా సరే" },
    { en: "in spite of", te: "… ఉన్నా కూడా" },
    { en: "rush hour", te: "ఆఫీస్ టైమ్ రద్దీ" },
    { en: "city life", te: "సిటీ జీవితం" },
    { en: "get used to", te: "అలవాటు పడటం" },
  ],
  grammar: ["connectors", "gerunds-infinitives", "present-simple"],
  topics: ["transport", "home", "people"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Despite + a thing, not a sentence", te: "Despite తర్వాత ఒక విషయం, వాక్యం కాదు" },
      body: {
        en: "Despite and in spite of mean the same as although. But after them comes a noun or an -ing word, never a full sentence.",
        te: "Despite, in spite of కి అర్థం although లాంటిదే. కానీ వాటి తర్వాత noun గానీ -ing పదం గానీ వస్తుంది, పూర్తి వాక్యం రాదు.",
      },
      bridge: {
        te: ["ట్రాఫిక్ ఉన్నా సరే,", "నాకు", "ఇష్టం", "హైదరాబాద్‌లో ఉండటం"],
        en: [
          { text: "Despite the traffic,", role: "when" },
          { text: "I", role: "who" },
          { text: "like living", role: "action" },
          { text: "in Hyderabad.", role: "what" },
        ],
      },
      examples: [
        { en: "Despite the traffic, I like living in Hyderabad.", te: "ట్రాఫిక్ ఉన్నా సరే, నాకు హైదరాబాద్‌లో ఉండటం ఇష్టం." },
        { en: "In spite of the heat, the mornings in the village are fresh.", te: "ఎండలు ఉన్నా, ఊర్లో పొద్దుటి పూట హాయిగా, తాజాగా ఉంటుంది." },
        { en: "Despite the long journey, I visit my village every month.", te: "ప్రయాణం చాలా దూరమైనా, ప్రతి నెలా మా ఊరికి వెళ్ళొస్తాను." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "What comes after?", te: "తర్వాత ఏం వస్తుంది?" },
      items: [
        {
          form: "Despite + a noun",
          useFor: { en: "A thing: the traffic, the heat, the rent.", te: "ఒక విషయం: the traffic, the heat, the rent." },
          example: { en: "Despite the high rent, many people move to the city.", te: "అద్దెలు ఎక్కువైనా, చాలా మంది సిటీకి మారుతుంటారు." },
        },
        {
          form: "In spite of + a noun",
          useFor: { en: "The same meaning in three words. Keep the of.", te: "అదే అర్థం, మూడు పదాల్లో. of వదలకూడదు." },
          example: { en: "In spite of the crowds, the city has the best doctors.", te: "జనం రద్దీ ఉన్నా, మంచి doctors సిటీలోనే ఉంటారు." },
        },
        {
          form: "Despite + -ing",
          useFor: { en: "An action: despite living here, despite being old.", te: "ఒక పని: despite living here, despite being old." },
          example: {
            en: "Despite living in the city for years, I still feel like a villager.",
            te: "ఏళ్ళుగా సిటీలో ఉంటున్నా, నాకు ఇంకా పల్లెటూరి మనిషిలాగే అనిపిస్తుంది.",
          },
        },
        {
          form: "Although + a sentence",
          useFor: { en: "A full sentence with its own verb.", te: "సొంత verb ఉన్న పూర్తి వాక్యం." },
          example: { en: "Although the traffic is bad, I like living here.", te: "ట్రాఫిక్ ఘోరంగా ఉన్నా, నాకు ఇక్కడ ఉండటం ఇష్టం." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "preposition",
      wrong: "Despite of the traffic, I like Hyderabad.",
      right: "Despite the traffic, I like Hyderabad.",
      why: {
        en: "Despite never takes of; only in spite of has of. We often mix the two.",
        te: "despite తో of రాదు; in spite of లో మాత్రమే of ఉంటుంది. ఈ రెండింటినీ తరచూ కలిపేస్తుంటాం.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      wrong: "Despite it was hot, we walked to the temple.",
      right: "Despite the heat, we walked to the temple.",
      why: {
        en: "Despite can't take a full sentence like it was hot. Use a noun, or start with although.",
        te: "despite తర్వాత it was hot లాంటి పూర్తి వాక్యం రాదు. noun వాడండి, లేదా although తో మొదలుపెట్టండి.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "A visitor asks if you like Hyderabad. Say yes, even with all the traffic.",
        te: "ఒక అతిథి మీకు హైదరాబాద్ నచ్చిందా అని అడిగారు. ఇంత ట్రాఫిక్ ఉన్నా నచ్చిందని చెప్పండి.",
      },
      options: [
        "Despite the traffic, I like living here.",
        "Despite of the traffic, I like living here.",
        "Despite the traffic is bad, I like living here.",
      ],
      answer: 0,
      why: {
        en: "Despite goes straight before a noun, with no of and no full sentence after it.",
        te: "despite నేరుగా noun ముందు వస్తుంది; of రాదు, తర్వాత పూర్తి వాక్యం రాదు.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "In spite ___ the heat, the evenings here are pleasant.",
      te: "ఎండలు ఉన్నా, ఇక్కడ సాయంత్రాలు హాయిగా ఉంటాయి.",
      options: ["of", "from", "to"],
      answer: 0,
      why: {
        en: "In spite always needs of before the noun; despite is the one without of.",
        te: "in spite తర్వాత noun ముందు ఎప్పుడూ of కావాలి; of లేనిది despite మాత్రమే.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "he-she-s",
      prompt: {
        en: "Your cousin Ramesh is seventy-five, but he still works on his farm. Tell a friend.",
        te: "మీ కజిన్ రమేష్ గారికి డెబ్బై ఐదేళ్ళు, అయినా ఇప్పటికీ పొలం పని చేస్తారు. స్నేహితులకి చెప్పండి.",
      },
      options: [
        "Despite his age, Ramesh still works on his farm.",
        "Despite his age, Ramesh still work on his farm.",
        "Despite of his age, Ramesh still works on his farm.",
      ],
      answer: 0,
      why: {
        en: "One man takes works with s, and despite never has of after it.",
        te: "ఒక్కరు కాబట్టి works లో s; despite తర్వాత of ఎప్పుడూ రాదు.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      sentence: "In spite of live in the city, I visit my village every month.",
      wrongIndex: 3,
      fix: "In spite of living in the city, I visit my village every month.",
      why: {
        en: "After in spite of, an action takes -ing, because it works like a noun there.",
        te: "in spite of తర్వాత పని వస్తే -ing రూపం వాడాలి; అక్కడ అది noun లాగా పనిచేస్తుంది.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "state-ing",
      situation: {
        en: "A friend from Guntur asks why you stay in Hyderabad. Say you like it here, even with the high rent.",
        te: "గుంటూరు నుంచి ఒక స్నేహితులు మీరు హైదరాబాద్‌లోనే ఎందుకు ఉంటున్నారని అడిగారు. అద్దె ఎక్కువైనా ఇక్కడ నచ్చిందని చెప్పండి.",
      },
      expected: [
        "Despite the high rent, I like living in Hyderabad.",
        "In spite of the high rent, I like it here.",
        "Despite the rent, I like living here.",
      ],
      options: [
        "Despite the high rent, I like living in Hyderabad.",
        "Despite the high rent, I am liking Hyderabad.",
        "Despite the rent is high, I like living in Hyderabad.",
      ],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "plural",
      situation: {
        en: "A neighbour asks if you still go to your village. Say yes, every month, even though the journey is long. Use despite.",
        te: "ఇంకా ఊరికి వెళ్తుంటారా అని పక్కింటివారు అడిగారు. ప్రయాణం దూరమైనా, ప్రతి నెలా వెళ్తానని చెప్పండి. despite వాడండి.",
      },
      expected: [
        "Yes, despite the long journey, I go every month.",
        "Despite the long journey, I go every month.",
        "Yes, in spite of the long journey, I go every month.",
      ],
      options: [
        "Yes, despite the long journey, I go every month.",
        "Yes, despite the long journey, I go every months.",
        "Yes, despite the journey is long, I go every month.",
      ],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "A cab ride at rush hour", te: "రద్దీ టైమ్‌లో cab ప్రయాణం" },
    scene: {
      en: "It is six in the evening in Hyderabad. Your cab is stuck in traffic, and the driver, Raju, starts a chat.",
      te: "హైదరాబాద్‌లో సాయంత్రం ఆరు గంటలు. మీ cab ట్రాఫిక్‌లో ఇరుక్కుంది. డ్రైవర్ రాజు గారు మాటలు మొదలుపెట్టారు.",
    },
    partner: { en: "Raju (a cab driver)", te: "రాజు (cab డ్రైవర్)" },
    voice: "b",
    skills: [
      { id: "despite", label: { en: "Despite and in spite of", te: "Despite, in spite of వాడటం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Sorry for the delay. The rush hour traffic is terrible today.",
        te: "ఆలస్యానికి సారీ అండీ. ఈ రోజు ఆఫీస్ టైమ్ ట్రాఫిక్ ఘోరంగా ఉంది.",
        hint: { en: "Say it's not his fault, and that you've got used to it.", te: "అది ఆయన తప్పు కాదని, మీకు అలవాటైపోయిందని చెప్పండి." },
        replies: [
          { say: "No problem, it's not your fault. I've got used to it now.", good: true, skill: "polite" },
          {
            say: "Hurry up! Why do you drivers always take so long?",
            good: false,
            skill: "polite",
            react: { en: "I'm trying my best. Nobody can fly over this traffic!", te: "నా వంతు ప్రయత్నం చేస్తున్నానండీ. ఈ ట్రాఫిక్ మీద నుంచి ఎవరూ ఎగరలేరు కదా!" },
          },
        ],
      },
      {
        partner: "Are you from Hyderabad? Do you like city life?",
        te: "మీది హైదరాబాదేనా? మీకు సిటీ జీవితం నచ్చుతుందా?",
        hint: { en: "Say you really like it, even with the traffic. Use despite.", te: "ట్రాఫిక్ ఉన్నా, మీకు బాగా నచ్చుతుందని చెప్పండి. despite వాడండి." },
        replies: [
          { say: "Yes, despite the traffic, I really like city life.", good: true, skill: "despite" },
          { say: "Yes, despite of the traffic, I really like city life.", good: false, skill: "despite", fixIt: "preposition" },
        ],
      },
      {
        partner: "I'm from a village near Karimnagar. In spite of the good money here, I miss home.",
        te: "నేను కరీంనగర్ దగ్గర ఒక పల్లెటూరి వాడిని. ఇక్కడ బాగా డబ్బు వస్తున్నా, ఊరు గుర్తొస్తుంది.",
        hint: { en: "Say you understand, and ask how often he goes back to his village.", te: "అర్థమైందని చెప్పి, ఆయన ఊరికి ఎంత తరచుగా వెళ్తారో అడగండి." },
        replies: [
          { say: "I understand. How often do you go back to your village?", good: true, skill: "polite" },
          { say: "I understand. How often you go back to your village?", good: false, skill: "polite", fixIt: "question" },
        ],
      },
      {
        partner: "Twice a year, for Bathukamma and Sankranti. Here's your stop!",
        te: "ఏడాదికి రెండుసార్లు, బతుకమ్మకి, సంక్రాంతికి. మీ స్టాప్ వచ్చేసింది!",
        hint: { en: "Thank him, and wish him a good evening.", te: "ఆయనకి థాంక్స్ చెప్పి, మంచి సాయంత్రం కావాలని చెప్పండి." },
        replies: [
          { say: "Thank you. Have a good evening, and drive safely.", good: true, skill: "polite" },
          { say: "Thank you. Have a good evening, and drive more slower.", good: false, skill: "polite" },
        ],
      },
    ],
  },
};
