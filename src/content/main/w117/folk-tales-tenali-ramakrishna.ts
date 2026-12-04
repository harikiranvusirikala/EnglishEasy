import type { Lesson } from "../../types";

/** Week 117, Day 2 (CURRICULUM §6): reported speech in stories — asked him to, told them not to, replied that — with Tenali Ramakrishna and the greedy gatekeeper. */
export const day: Lesson = {
  id: "folk-tales-tenali-ramakrishna",
  kind: "lesson",
  title: { en: "The King Asked Tenali Ramakrishna", te: "రాజు తెనాలి రామకృష్ణను అడిగారు" },
  subtitle: "asked him to, told them not to, replied that",
  summary: {
    en: "Learn to tell what people said in a tale: The king asked Tenali Ramakrishna to find the cleverest man. Tenali replied that he was already in the court.",
    te: "కథలో ఎవరు ఏం అన్నారో చెప్పడం నేర్చుకుందాం: The king asked Tenali Ramakrishna to find the cleverest man. Tenali replied that he was already in the court.",
  },
  seo: {
    title: "Reported Speech in Stories in English for Telugu Speakers",
    description:
      "Retell Tenali Ramakrishna with asked him to, told them not to and replied that. Simple lessons for Telugu speakers on reported speech in stories.",
  },
  pattern: [
    { text: "The king", role: "who" },
    { text: "asked", role: "action" },
    { text: "him", role: "what" },
    { text: "to sit down.", role: "action" },
  ],
  core: [
    { en: "The king asked him to sit down.", te: "రాజు గారు ఆయన్ని కూర్చోమన్నారు.", extra: ["said"] },
    {
      en: "Tenali replied that the cleverest man was already in the court.",
      te: "అందరికంటే తెలివైన మనిషి ఇప్పటికే సభలోనే ఉన్నారని తెనాలి జవాబిచ్చారు.",
      extra: ["is"],
    },
    { en: "The gatekeeper told Tenali not to tell anyone.", te: "ఎవరికీ చెప్పొద్దని ద్వారపాలకుడు తెనాలితో అన్నారు.", extra: ["don't"] },
    { en: "The king asked Tenali what reward he wanted.", te: "ఏం బహుమతి కావాలని రాజు గారు తెనాలిని అడిగారు.", extra: ["did"] },
    { en: "Tenali said that he wanted a hundred lashes.", te: "తనకి వంద కొరడా దెబ్బలు కావాలని తెనాలి అన్నారు.", extra: ["want"] },
    {
      en: "The king asked Tenali Ramakrishna to find the cleverest man in the city.",
      te: "నగరంలో అందరికంటే తెలివైన మనిషిని వెతకమని రాజు గారు తెనాలి రామకృష్ణను అడిగారు.",
      extra: ["finding"],
    },
    {
      en: "Tenali told the king that the gatekeeper wanted half of his reward.",
      te: "తన బహుమతిలో సగం ద్వారపాలకుడు అడిగారని తెనాలి రాజు గారికి చెప్పారు.",
      extra: ["want"],
    },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Think of something a friend asked you today. Say it the story way: My friend asked me to call her.",
    te: "ఈ రోజు ఒక స్నేహితులు మిమ్మల్ని ఏం అడిగారో గుర్తుచేసుకుని, కథలా చెప్పండి: My friend asked me to call her.",
  },
  words: [
    { en: "clever", te: "తెలివైన" },
    { en: "reward", te: "బహుమతి, బహుమానం" },
    { en: "poet", te: "కవి" },
    { en: "gatekeeper", te: "ద్వారపాలకుడు, గేట్ కాపలాదారు" },
    { en: "lashes", te: "కొరడా దెబ్బలు" },
  ],
  grammar: ["reported-speech", "past-simple", "question-words"],
  topics: ["people", "feelings"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "What people said, the story way", te: "ఎవరు ఏం అన్నారో, కథ పద్ధతిలో" },
      body: {
        en: "For a request, say asked him to or told them not to. For an answer, say replied that or said that, and move the next verb to the past.",
        te: "అడగడానికి, ఆజ్ఞకి asked him to, told them not to. జవాబుకి replied that, said that అని, తర్వాతి verb ని past లోకి మార్చండి.",
      },
      bridge: {
        te: ["రాజు గారు", "ఆయన్ని", "కూర్చోమని", "అడిగారు"],
        en: [
          { text: "The king", role: "who" },
          { text: "asked", role: "action" },
          { text: "him", role: "what" },
          { text: "to sit down.", role: "action" },
        ],
      },
      examples: [
        { en: "The king asked him to sit down.", te: "రాజు గారు ఆయన్ని కూర్చోమన్నారు." },
        { en: "The gatekeeper told Tenali not to tell anyone.", te: "ఎవరికీ చెప్పొద్దని ద్వారపాలకుడు తెనాలితో అన్నారు." },
        { en: "The king asked Tenali what reward he wanted.", te: "ఏం బహుమతి కావాలని రాజు గారు తెనాలిని అడిగారు." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Four ways to report", te: "చెప్పిన మాటని చెప్పే నాలుగు పద్ధతులు" },
      items: [
        {
          form: "asked him to + verb",
          useFor: { en: "Someone asked for something in the story.", te: "కథలో ఎవరైనా ఏదైనా చేయమని అడిగినప్పుడు." },
          example: { en: "The king asked him to sit down.", te: "రాజు గారు ఆయన్ని కూర్చోమన్నారు." },
        },
        {
          form: "told them not to + verb",
          useFor: { en: "Someone said not to do something.", te: "ఏదైనా చేయొద్దని ఎవరైనా చెప్పినప్పుడు." },
          example: { en: "Tenali told the thieves not to come back.", te: "మళ్ళీ రావొద్దని తెనాలి దొంగలకి చెప్పారు." },
        },
        {
          form: "replied that, said that",
          useFor: { en: "Someone gave an answer; the verb moves to the past.", te: "ఎవరైనా జవాబు చెప్పినప్పుడు; verb past లోకి వెళ్తుంది." },
          example: {
            en: "Tenali replied that the cleverest man was already in the court.",
            te: "అందరికంటే తెలివైన మనిషి ఇప్పటికే సభలోనే ఉన్నారని తెనాలి జవాబిచ్చారు.",
          },
        },
        {
          form: "asked what, asked where",
          useFor: { en: "Someone asked a question; no did, and he comes before the verb.", te: "ఎవరైనా ప్రశ్న అడిగినప్పుడు; did రాదు, verb కి ముందు he వస్తుంది." },
          example: { en: "The king asked Tenali what reward he wanted.", te: "ఏం బహుమతి కావాలని రాజు గారు తెనాలిని అడిగారు." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "question",
      wrong: "The king asked Tenali what did he want.",
      right: "The king asked Tenali what he wanted.",
      why: {
        en: "A reported question is no longer a real question, so drop did and put he before the verb.",
        te: "చెప్పిన ప్రశ్న ఇక అసలు ప్రశ్న కాదు; అందుకే did తీసేసి, verb కి ముందు he పెట్టండి.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "indian-english",
      wrong: "The gatekeeper said Tenali to give him half.",
      right: "The gatekeeper told Tenali to give him half.",
      why: {
        en: "Said never takes a person straight after it; to name the person, use told. Telugu చెప్పారు covers both.",
        te: "said తర్వాత వెంటనే మనిషి పేరు రాదు; పేరు చెప్పాలంటే told వాడండి. తెలుగు 'చెప్పారు' రెండింటికీ పనికొస్తుంది.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "In the story, Tenali says to the gatekeeper: Please wait here. How do you tell this in the story?",
        te: "కథలో తెనాలి ద్వారపాలకుడితో Please wait here అన్నారు. కథలో దీన్ని ఎలా చెప్తారు?",
      },
      options: [
        "Tenali asked the gatekeeper to wait there.",
        "Tenali asked the gatekeeper wait there.",
        "Tenali asked the gatekeeper to waiting there.",
      ],
      answer: 0,
      why: {
        en: "A request in a story takes asked, the person, then to with the plain verb; here becomes there.",
        te: "కథలో అడగడానికి asked, మనిషి, తర్వాత to + verb; here అనేది there గా మారుతుంది.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "The king told the soldiers ___ hurt Tenali.",
      te: "తెనాలిని ఏమీ చేయొద్దని రాజు గారు సైనికులకి చెప్పారు.",
      options: ["not to", "don't", "didn't"],
      answer: 0,
      why: {
        en: "An order not to do something becomes not to with the verb; don't stays only in someone's own words.",
        te: "చేయొద్దు అనే ఆజ్ఞ not to + verb గా మారుతుంది; don't అనేది ఎవరైనా స్వయంగా అన్న మాటల్లోనే ఉంటుంది.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "he-she-s",
      prompt: { en: "Your friend asks what Tenali is like in the stories. Which is right?", te: "కథల్లో తెనాలి ఎలా ఉంటారని మీ స్నేహితులు అడిగారు. ఏది సరైనది?" },
      options: [
        "In every story, Tenali finds a clever answer.",
        "In every story, Tenali find a clever answer.",
        "In every story, Tenali is finding a clever answer.",
      ],
      answer: 0,
      why: {
        en: "Something true every time takes the simple verb, with s for one person, and no -ing.",
        te: "ప్రతిసారీ జరిగేదానికి మామూలు verb; ఒక్కరి గురించి అయితే s వస్తుంది, -ing రాదు.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      sentence: "Tenali told the king that the gatekeeper want half of his reward.",
      wrongIndex: 7,
      fix: "Tenali told the king that the gatekeeper wanted half of his reward.",
      why: {
        en: "In a tale told in the past, the reported verb moves to the past as well.",
        te: "past లో చెప్పే కథలో, ఎవరో అన్న మాటలోని verb కూడా past లోకి మారుతుంది.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      situation: {
        en: "Your friend asks what the king said. The king said: Find the cleverest man in the city. Tell it the story way.",
        te: "రాజు గారు ఏమన్నారని మీ స్నేహితులు అడిగారు. రాజు గారు Find the cleverest man in the city అన్నారు. కథ పద్ధతిలో చెప్పండి.",
      },
      expected: [
        "The king asked Tenali to find the cleverest man in the city.",
        "The king told Tenali to find the cleverest man in the city.",
        "He asked Tenali to find the cleverest man in the city.",
      ],
      options: [
        "The king asked Tenali to find the cleverest man in the city.",
        "The king asked to Tenali to find the cleverest man in the city.",
        "The king asked Tenali for finding the cleverest man in the city.",
      ],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "be",
      situation: {
        en: "Tenali answered: The cleverest man is already here. Tell this as part of the story.",
        te: "తెనాలి The cleverest man is already here అని జవాబిచ్చారు. దీన్ని కథలో భాగంగా చెప్పండి.",
      },
      expected: [
        "Tenali replied that the cleverest man was already in the court.",
        "Tenali said that the cleverest man was already there.",
        "He replied that the cleverest man was already in the court.",
      ],
      options: [
        "Tenali replied that the cleverest man was already in the court.",
        "Tenali replied that the cleverest man already in the court.",
        "Tenali replied me that the cleverest man was already in the court.",
      ],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "A Tenali story for a friend", te: "స్నేహితులకి ఒక తెనాలి కథ" },
    scene: {
      en: "Your friend Geetha from Chennai is visiting. You promised to tell her a funny Tenali story over coffee.",
      te: "చెన్నై నుంచి మీ స్నేహితురాలు గీత గారు వచ్చారు. కాఫీ తాగుతూ ఒక సరదా తెనాలి కథ చెప్తానని మాట ఇచ్చారు.",
    },
    partner: { en: "Geetha (a friend from Chennai)", te: "గీత (చెన్నై నుంచి వచ్చిన స్నేహితురాలు)" },
    skills: [
      { id: "report", label: { en: "Telling what people said", te: "ఎవరు ఏం అన్నారో చెప్పడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "So, you have a funny Tenali story for me?",
        te: "అయితే, నాకోసం ఒక సరదా తెనాలి కథ ఉందన్నమాట?",
        hint: { en: "Say yes, and tell her who the story is about.", te: "అవును అని చెప్పి, కథ ఎవరి గురించో చెప్పండి." },
        replies: [
          { say: "Yes! It's about Tenali Ramakrishna and a greedy gatekeeper.", good: true, skill: "report" },
          { say: "Yes! It's about Tenali Ramakrishna and greedy gatekeeper.", good: false, skill: "report", fixIt: "article" },
        ],
      },
      {
        partner: "Oh, Tenali Raman! That's what we call him in Chennai.",
        te: "ఓ, తెనాలి రామన్! చెన్నైలో ఆయన్ని అలా పిలుస్తాం.",
        hint: { en: "Show interest, and say what people call him in Andhra.", te: "ఆసక్తి చూపించి, ఆంధ్రలో ఆయన్ని ఏమని పిలుస్తారో చెప్పండి." },
        replies: [
          { say: "Really? I didn't know that. In Andhra, we call him Tenali Ramakrishna.", good: true, skill: "polite" },
          {
            say: "No, no, that's wrong. His real name is Tenali Ramakrishna.",
            good: false,
            skill: "polite",
            react: { en: "Well, I think both are right. It's the same clever man!", te: "రెండూ సరైనవే అనుకుంటానండీ. ఇద్దరూ అదే తెలివైన మనిషి కదా!" },
          },
        ],
      },
      {
        partner: "So what did the gatekeeper want?",
        te: "ఇంతకీ ఆ ద్వారపాలకుడికి ఏం కావాలి?",
        hint: { en: "Report what the gatekeeper told Tenali to do.", te: "ద్వారపాలకుడు తెనాలిని ఏం చేయమన్నారో చెప్పండి." },
        replies: [
          { say: "He told Tenali to give him half of the king's reward.", good: true, skill: "report" },
          { say: "He told Tenali give him half of the king's reward.", good: false, skill: "report" },
        ],
      },
      {
        partner: "Wait, I know this one! Tenali asked for a hundred lashes, didn't he?",
        te: "ఆగండి, ఈ కథ నాకు తెలుసు! తెనాలి వంద కొరడా దెబ్బలు అడిగారు కదా?",
        hint: { en: "Agree the English way, and finish the story happily.", te: "ఇంగ్లీష్ పద్ధతిలో ఒప్పుకుని, కథని సంతోషంగా ముగించండి." },
        replies: [
          { say: "Yes, he did! So the gatekeeper got fifty lashes, and Tenali got a real reward.", good: true, skill: "report" },
          { say: "No, he did! So the gatekeeper got fifty lashes, and Tenali got a real reward.", good: false, skill: "report", fixIt: "negative-answer" },
        ],
      },
    ],
  },
};
