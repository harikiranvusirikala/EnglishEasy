import type { Lesson } from "../../types";

/** Week 95, Day 5 (CURRICULUM §6): reporting different views — Some people say the new market is too far, but others like the parking. Most people agree the roads have improved. */
export const day: Lesson = {
  id: "news-society-what-people-say",
  kind: "lesson",
  title: { en: "What People Are Saying", te: "జనం ఏమంటున్నారంటే" },
  subtitle: "Some people say … Others feel … Most people agree …",
  summary: {
    en: "Pass on what different people in town think: Some people say the new market is too far. Most people agree the roads have improved.",
    te: "ఊరిలో వేరువేరు మనుషులు ఏమనుకుంటున్నారో చెప్పండి: Some people say the new market is too far. Most people agree the roads have improved.",
  },
  seo: {
    title: "Some People Say, Others Feel in English for Telugu Speakers",
    description:
      "Say Some people say …, Others feel … and Most people agree … to report views in your town. Simple spoken English lessons for Telugu speakers.",
  },
  pattern: [
    { text: "Some people", role: "who" },
    { text: "say", role: "action" },
    { text: "the new market is too far", role: "what" },
  ],
  core: [
    { en: "Some people say the new market is too far.", te: "కొత్త మార్కెట్ మరీ దూరమని కొంతమంది అంటున్నారు.", extra: ["says"] },
    { en: "Others like it, because the parking is much better.", te: "ఇంకొంతమందికి అది నచ్చుతోంది, ఎందుకంటే పార్కింగ్ చాలా బాగుంది.", extra: ["so"] },
    { en: "Most people agree the roads have improved.", te: "రోడ్లు బాగుపడ్డాయని చాలామంది ఒప్పుకుంటున్నారు.", extra: ["agrees"] },
    { en: "Others feel the bus stand is too small.", te: "బస్ స్టాండ్ మరీ చిన్నదని ఇంకొంతమందికి అనిపిస్తోంది.", extra: ["feeling"] },
    { en: "On the whole, people are happy with the new bus stand.", te: "మొత్తానికి, కొత్త బస్ స్టాండ్‌తో జనం సంతోషంగా ఉన్నారు.", extra: ["peoples"] },
    { en: "My neighbour Ramana says it's too noisy at night.", te: "రాత్రిపూట మరీ గోలగా ఉంటుందని మా పక్కింటి రమణ గారు అంటున్నారు.", extra: ["told"] },
    { en: "People have mixed feelings about the new bus stand.", te: "కొత్త బస్ స్టాండ్ గురించి జనానికి రకరకాల అభిప్రాయాలు ఉన్నాయి.", extra: ["having"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Ask two people what they think of one change in your area. Then say aloud: Some people say …, others feel …",
    te: "మీ ప్రాంతంలో ఒక మార్పు గురించి ఇద్దరిని అడగండి. తర్వాత గట్టిగా చెప్పండి: Some people say …, others feel …",
  },
  words: [
    { en: "some people say", te: "కొంతమంది అంటున్నారు" },
    { en: "others feel", te: "ఇంకొంతమందికి అనిపిస్తోంది" },
    { en: "most people agree", te: "చాలామంది ఒప్పుకుంటున్నారు" },
    { en: "on the whole", te: "మొత్తానికి, అన్నీ కలిపి చూస్తే" },
    { en: "mixed feelings", te: "రకరకాల అభిప్రాయాలు, కొంత ఇష్టం కొంత అయిష్టం" },
  ],
  grammar: ["reported-speech", "present-simple", "present-perfect"],
  topics: ["people", "neighbours", "transport"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Passing on what people think", te: "జనం ఏమనుకుంటున్నారో చెప్పడం" },
      body: {
        en: "Say who thinks it, then what they think: Some people say …, Others feel … People means many, so say and feel take no s.",
        te: "ఎవరు అనుకుంటున్నారో, తర్వాత ఏమనుకుంటున్నారో చెప్పండి: Some people say …, Others feel … people అంటే చాలామంది, అందుకే say, feel కి s రాదు.",
      },
      bridge: {
        te: ["కొత్త మార్కెట్ మరీ దూరమని", "కొంతమంది", "అంటున్నారు"],
        en: [
          { text: "Some people", role: "who" },
          { text: "say", role: "action" },
          { text: "the new market is too far", role: "what" },
        ],
      },
      examples: [
        { en: "Some people say the new market is too far.", te: "కొత్త మార్కెట్ మరీ దూరమని కొంతమంది అంటున్నారు." },
        { en: "Others like it, because the parking is much better.", te: "ఇంకొంతమందికి అది నచ్చుతోంది, ఎందుకంటే పార్కింగ్ చాలా బాగుంది." },
        { en: "Most people agree the roads have improved.", te: "రోడ్లు బాగుపడ్డాయని చాలామంది ఒప్పుకుంటున్నారు." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "How many people?", te: "ఎంతమంది?" },
      items: [
        {
          form: "Some people say …",
          useFor: { en: "A part of the people, not all.", te: "అందరూ కాదు, కొంతమంది." },
          example: { en: "Some people say the new market is too far.", te: "కొత్త మార్కెట్ మరీ దూరమని కొంతమంది అంటున్నారు." },
        },
        {
          form: "Others feel …",
          useFor: { en: "A second group with a different view.", te: "వేరే అభిప్రాయం ఉన్న ఇంకో గుంపు." },
          example: { en: "Others feel the bus stand is too small.", te: "బస్ స్టాండ్ మరీ చిన్నదని ఇంకొంతమందికి అనిపిస్తోంది." },
        },
        {
          form: "Most people agree …",
          useFor: { en: "When nearly everyone thinks the same.", te: "దాదాపు అందరూ ఒకేలా అనుకుంటున్నప్పుడు." },
          example: { en: "Most people agree the roads have improved.", te: "రోడ్లు బాగుపడ్డాయని చాలామంది ఒప్పుకుంటున్నారు." },
        },
        {
          form: "On the whole, …",
          useFor: { en: "To sum up all the views in one line.", te: "అన్ని అభిప్రాయాల్నీ ఒక్క మాటలో చెప్పడానికి." },
          example: { en: "On the whole, people are happy with the new bus stand.", te: "మొత్తానికి, కొత్త బస్ స్టాండ్‌తో జనం సంతోషంగా ఉన్నారు." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "he-she-s",
      wrong: "My neighbour say it's too noisy at night.",
      right: "My neighbour says it's too noisy at night.",
      why: {
        en: "One person, like he or she, takes says with s, while people takes say.",
        te: "ఒక్కరైతే (he, she లాగా) says, s తో; people అయితే say.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "state-ing",
      wrong: "Most people are agreeing the roads are better.",
      right: "Most people agree the roads are better.",
      why: {
        en: "Agree is a state of mind, so it takes no -ing; Telugu ఒప్పుకుంటున్నారు makes us add it.",
        te: "agree మనసులోని స్థితి, దానికి -ing రాదు; తెలుగు 'ఒప్పుకుంటున్నారు' వల్ల -ing చేర్చేస్తాం.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "be",
      prompt: {
        en: "A visitor asks what people think of the new market. Say most people are happy with it.",
        te: "కొత్త మార్కెట్ గురించి జనం ఏమనుకుంటున్నారని ఒక అతిథి అడిగారు. చాలామంది సంతోషంగా ఉన్నారని చెప్పండి.",
      },
      options: ["Most people are happy with the new market.", "Most people happy with the new market.", "Most people is happy with the new market."],
      answer: 0,
      why: {
        en: "People is more than one, so English needs are here; Telugu needs no such word.",
        te: "people అంటే ఒకరికంటే ఎక్కువ, అందుకే ఇంగ్లీష్‌లో are కావాలి; తెలుగులో అలాంటి పదం అక్కర్లేదు.",
      },
    },
    {
      id: "p2",
      type: "passage",
      kind: "news",
      heading: "Mixed Feelings About New Bus Stand",
      lines: [
        "Nellore: The new bus stand on the Ring Road opened two weeks ago.",
        "It has forty platforms, a large waiting hall and clean washrooms.",
        "Most people agree that it is much cleaner than the old one.",
        "Some passengers say it is too far from the town centre.",
        "Others feel the share autos charge too much to go there.",
        "Shopkeepers near the old bus stand said their business had gone down.",
        "RTC officials said city buses would run to the new stand from next month.",
        "These buses will come every ten minutes.",
        "Senior citizens have asked for more benches in the waiting hall.",
      ],
      questions: [
        {
          prompt: { en: "What do most people agree about?", te: "చాలామంది దేని గురించి ఒప్పుకుంటున్నారు?" },
          options: ["The new bus stand is cleaner", "The new bus stand is too far", "Share autos charge too much"],
          answer: 0,
          why: {
            en: "The third line starts with Most people agree and compares the new stand with the old one.",
            te: "మూడో లైన్ Most people agree తో మొదలై, కొత్త స్టాండ్‌ని పాతదానితో పోలుస్తుంది.",
          },
        },
        {
          prompt: { en: "What will help people reach the new bus stand?", te: "కొత్త బస్ స్టాండ్‌కి చేరడానికి ఏది సహాయపడుతుంది?" },
          options: ["City buses every ten minutes", "More share autos", "More benches"],
          answer: 0,
          why: {
            en: "The seventh and eighth lines give the officials' plan for next month.",
            te: "ఏడో, ఎనిమిదో లైన్లలో వచ్చే నెల కోసం అధికారుల ప్లాన్ ఉంది.",
          },
        },
        {
          prompt: { en: "What have senior citizens asked for?", te: "పెద్దవాళ్ళు ఏం అడిగారు?" },
          options: ["More benches", "A new waiting hall", "Cheaper share autos"],
          answer: 0,
          why: {
            en: "The last line gives their request for the waiting hall, where they sit.",
            te: "చివరి లైన్‌లో వాళ్ళు కూర్చునే waiting hall కోసం వాళ్ళ కోరిక ఉంది.",
          },
        },
      ],
    },
    {
      id: "p3",
      type: "fillBlank",
      sentence: "Some people say the market is too far, but ___ like the parking.",
      te: "మార్కెట్ మరీ దూరమని కొంతమంది అంటున్నారు, కానీ ఇంకొంతమందికి పార్కింగ్ నచ్చుతోంది.",
      options: ["others", "other", "the other"],
      answer: 0,
      why: {
        en: "Others means other people, a group; other alone needs a word after it, like people.",
        te: "others అంటే 'ఇంకొంతమంది'; other ఒక్కటే అయితే దాని తర్వాత people లాంటి పదం కావాలి.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "duration",
      sentence: "Ramana is living near the bus stand for ten years.",
      wrongIndex: 1,
      fix: "Ramana has lived near the bus stand for ten years.",
      why: {
        en: "For ten years runs from the past up to now, so English uses has lived; Telugu ఉంటున్నారు keeps the present.",
        te: "పదేళ్ళుగా అంటే గతం నుంచి ఇప్పటిదాకా, అందుకే has lived; తెలుగు 'ఉంటున్నారు' ప్రస్తుత కాలంలోనే ఉంటుంది.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "he-she-s",
      situation: {
        en: "Your neighbour Ramana thinks the new bus stand is too noisy. Tell a visitor what he says.",
        te: "కొత్త బస్ స్టాండ్ మరీ గోలగా ఉందని పక్కింటి రమణ గారి అభిప్రాయం. ఆయన ఏమంటున్నారో ఒక అతిథికి చెప్పండి.",
      },
      expected: ["Ramana says it's too noisy.", "My neighbour Ramana says it's too noisy at night.", "Ramana feels it's too noisy."],
      options: ["Ramana says it's too noisy.", "Ramana say it's too noisy.", "Ramana says it's too noise."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "article",
      situation: {
        en: "A visitor asks what people think of the roads now. Nearly everyone thinks they are better.",
        te: "ఇప్పుడు రోడ్ల గురించి జనం ఏమనుకుంటున్నారని ఒక అతిథి అడిగారు. దాదాపు అందరూ బాగుపడ్డాయనే అనుకుంటున్నారు.",
      },
      expected: ["Most people agree the roads have improved.", "Most people agree the roads are better now.", "Most people think the roads are better."],
      options: ["Most people agree the roads have improved.", "Most of people agree the roads have improved.", "Most people agrees the roads have improved."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "What the town thinks", te: "ఊరి జనం అభిప్రాయం" },
    scene: {
      en: "Your cousin Krishna is visiting from Hyderabad. He came by bus this morning and got off at the new bus stand.",
      te: "మీ కజిన్ కృష్ణ గారు హైదరాబాద్ నుంచి వచ్చారు. ఈ రోజు పొద్దున బస్సులో వచ్చి కొత్త బస్ స్టాండ్‌లో దిగారు.",
    },
    partner: { en: "Krishna (a cousin)", te: "కృష్ణ (కజిన్)" },
    voice: "b",
    skills: [
      { id: "views", label: { en: "Reporting views", te: "అభిప్రాయాలు చెప్పడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Your new bus stand is really big! Do people here like it?",
        te: "మీ కొత్త బస్ స్టాండ్ చాలా పెద్దగా ఉంది! ఇక్కడ జనానికి నచ్చిందా?",
        hint: { en: "Say that views are different, and give one of them.", te: "అభిప్రాయాలు వేరువేరుగా ఉన్నాయని చెప్పి, వాటిలో ఒకటి చెప్పండి." },
        replies: [
          { say: "People have mixed feelings. Some people say it's too far.", good: true, skill: "views" },
          { say: "People are having mixed feelings. Some say it's too far.", good: false, skill: "views", fixIt: "state-ing" },
        ],
      },
      {
        partner: "Yes, my auto cost a lot. What do others feel?",
        te: "అవును, నా ఆటోకి చాలా అయింది. మిగతావాళ్ళకి ఎలా అనిపిస్తోంది?",
        hint: { en: "Give the other side: it is clean, and there is space to park.", te: "రెండో వైపు చెప్పండి: శుభ్రంగా ఉంది, బండ్లు పెట్టడానికి చోటు ఉంది." },
        replies: [
          { say: "Others feel it's much cleaner, and there's space to park.", good: true, skill: "views" },
          {
            say: "Why do you care? You don't even live here.",
            good: false,
            skill: "polite",
            react: { en: "Oh, I'm only curious. It's my old town too!", te: "అయ్యో, తెలుసుకుందామని అడిగాను. ఇది నా పాత ఊరు కూడా కదా!" },
          },
        ],
      },
      {
        partner: "And what does your neighbour Ramana say? He always has an opinion!",
        te: "మరి మీ పక్కింటి రమణ గారు ఏమంటున్నారు? ఆయనకి ఎప్పుడూ ఏదో ఒక అభిప్రాయం ఉంటుంది!",
        hint: { en: "Pass on Ramana's view: the buses make noise at night.", te: "రమణ గారి అభిప్రాయం చెప్పండి: రాత్రిపూట బస్సుల గోల." },
        replies: [
          { say: "He says the buses are too noisy at night.", good: true, skill: "views" },
          { say: "He say the buses are too noisy at night.", good: false, skill: "views", fixIt: "he-she-s" },
        ],
      },
      {
        partner: "Ha! So, on the whole, are people happy?",
        te: "హహ! మొత్తానికి జనం సంతోషంగా ఉన్నారా?",
        hint: { en: "Sum up: say yes, most are, and give one more reason.", te: "మొత్తంగా చెప్పండి: అవును, చాలామంది సంతోషంగానే ఉన్నారు; ఇంకో కారణం కూడా చెప్పండి." },
        replies: [
          { say: "On the whole, yes. Most people are happy with the clean platforms.", good: true, skill: "views" },
          { say: "On the whole, yes. Most people happy with the clean platforms.", good: false, skill: "views", fixIt: "be" },
        ],
      },
    ],
  },
};
