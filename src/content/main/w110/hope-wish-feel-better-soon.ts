import type { Lesson } from "../../types";

/** Week 110, Day 1 (CURRICULUM §6): I hope + present or will for things that can really happen — I hope you feel better soon. I hope the operation goes well tomorrow. */
export const day: Lesson = {
  id: "hope-wish-feel-better-soon",
  kind: "lesson",
  title: { en: "I Hope You Feel Better", te: "త్వరగా కోలుకోవాలి" },
  subtitle: "I hope + present or will",
  summary: {
    en: "Learn to say kind hopes for someone who is unwell: I hope you feel better soon. I hope the operation goes well tomorrow.",
    te: "ఒంట్లో బాగాలేని వాళ్ళకి మంచి మాటలు చెప్పడం నేర్చుకుందాం: I hope you feel better soon. I hope the operation goes well tomorrow.",
  },
  seo: {
    title: "Saying I Hope You Feel Better in English for Telugu Speakers",
    description:
      "Say I hope you feel better soon and I hope the operation goes well tomorrow. Simple lessons for Telugu speakers on kind hopes for the sick.",
  },
  pattern: [
    { text: "I", role: "who" },
    { text: "hope", role: "action" },
    { text: "you feel better", role: "what" },
    { text: "soon", role: "when" },
  ],
  core: [
    { en: "I hope you feel better soon.", te: "మీరు త్వరగా కోలుకోవాలని కోరుకుంటున్నాను.", extra: ["felt"] },
    { en: "I hope the operation goes well tomorrow.", te: "రేపు ఆపరేషన్ బాగా జరగాలని కోరుకుంటున్నాను.", extra: ["go"] },
    { en: "I hope it's nothing serious.", te: "పెద్ద సమస్య ఏమీ కాకూడదని అనుకుంటున్నాను.", extra: ["wish"] },
    { en: "I hope you will be home in a few days.", te: "కొన్ని రోజుల్లో మీరు ఇంటికి వచ్చేస్తారని ఆశిస్తున్నాను.", extra: ["would"] },
    { en: "Don't worry, you are in good hands.", te: "కంగారు పడకండి, మీరు మంచి వాళ్ళ చేతుల్లో ఉన్నారు.", extra: ["on"] },
    { en: "I hope the doctor lets you go home soon.", te: "డాక్టర్ గారు మిమ్మల్ని త్వరగా ఇంటికి పంపించాలని కోరుకుంటున్నాను.", extra: ["let"] },
    { en: "We are all praying for your speedy recovery.", te: "మీరు త్వరగా కోలుకోవాలని మేమంతా ప్రార్థిస్తున్నాం.", extra: ["of"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Think of a friend or neighbour who is unwell. Send a short message, or say it aloud: I hope you feel better soon.",
    te: "ఒంట్లో బాగాలేని ఒక స్నేహితుడినో, పొరుగువారినో గుర్తు చేసుకోండి. చిన్న message పంపండి, లేదా గట్టిగా చెప్పండి: I hope you feel better soon.",
  },
  words: [
    { en: "speedy recovery", te: "త్వరగా కోలుకోవడం" },
    { en: "in good hands", te: "మంచి వాళ్ళ చేతుల్లో, భయం లేదు" },
    { en: "goes well", te: "బాగా జరగడం" },
    { en: "feel better", te: "ఒంట్లో నయం అనిపించడం, కోలుకోవడం" },
    { en: "fingers crossed", te: "మంచే జరగాలని ఆశిస్తూ" },
  ],
  grammar: ["wish-hope-regret", "will", "present-simple"],
  topics: ["health", "neighbours", "feelings"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "I hope + a real chance", te: "నిజంగా జరగొచ్చు: I hope" },
      body: {
        en: "Use I hope for a good thing that can really happen. After hope, use the present, or will: I hope you feel better soon.",
        te: "నిజంగా జరగగలిగే మంచి విషయానికి I hope వాడండి. hope తర్వాత present గానీ will గానీ వస్తుంది: I hope you feel better soon.",
      },
      bridge: {
        te: ["నేను", "మీరు త్వరగా కోలుకోవాలని", "కోరుకుంటున్నాను"],
        en: [
          { text: "I", role: "who" },
          { text: "hope", role: "action" },
          { text: "you feel better", role: "what" },
          { text: "soon", role: "when" },
        ],
      },
      examples: [
        { en: "I hope you feel better soon.", te: "మీరు త్వరగా కోలుకోవాలని కోరుకుంటున్నాను." },
        { en: "I hope the doctor lets you go home soon.", te: "డాక్టర్ గారు మిమ్మల్ని త్వరగా ఇంటికి పంపించాలని కోరుకుంటున్నాను." },
        { en: "We are all praying for your speedy recovery.", te: "మీరు త్వరగా కోలుకోవాలని మేమంతా ప్రార్థిస్తున్నాం." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Hopes for someone unwell", te: "బాగాలేని వాళ్ళకి మంచి మాటలు" },
      items: [
        {
          form: "I hope + present",
          useFor: { en: "A good thing that may happen soon; the most common way.", te: "త్వరలో జరగగలిగే మంచి విషయం; ఎక్కువగా ఇలాగే అంటారు." },
          example: { en: "I hope the operation goes well tomorrow.", te: "రేపు ఆపరేషన్ బాగా జరగాలని కోరుకుంటున్నాను." },
        },
        {
          form: "I hope + will",
          useFor: { en: "Also right for the future.", te: "రాబోయే దానికి ఇది కూడా సరైనదే." },
          example: { en: "I hope you will be home in a few days.", te: "కొన్ని రోజుల్లో మీరు ఇంటికి వచ్చేస్తారని ఆశిస్తున్నాను." },
        },
        {
          form: "I hope it's nothing …",
          useFor: { en: "When you don't want bad news.", te: "చెడు వార్త రాకూడదు అనుకున్నప్పుడు." },
          example: { en: "I hope it's nothing serious.", te: "పెద్ద సమస్య ఏమీ కాకూడదని అనుకుంటున్నాను." },
        },
        {
          form: "Fingers crossed!",
          useFor: { en: "A short, friendly way to say you hope so.", te: "మంచే జరగాలి అని చిన్నగా, స్నేహంగా చెప్పే మాట." },
          example: { en: "The report comes tomorrow. Fingers crossed!", te: "రిపోర్ట్ రేపు వస్తుంది. మంచే జరగాలి!" },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      wrong: "I wish you get well soon.",
      right: "I hope you get well soon.",
      why: {
        en: "Getting well can really happen, so use hope; wish with a verb is for things that can't happen.",
        te: "కోలుకోవడం నిజంగా జరగొచ్చు, అందుకే hope; wish + verb జరగని వాటికే.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "indian-english",
      wrong: "Take rest and get well soon.",
      right: "Get some rest and get well soon.",
      why: {
        en: "Take rest is heard only in India; people everywhere understand get some rest.",
        te: "Take rest అనేది మన దగ్గరే వాడే మాట; అందరికీ అర్థమయ్యేది get some rest.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "Your neighbour Kamala has an operation tomorrow. What do you say?",
        te: "మీ పొరుగింటి కమల గారికి రేపు ఆపరేషన్. మీరు ఏమంటారు?",
      },
      options: ["I hope it goes well tomorrow.", "I wish it goes well tomorrow.", "I hope it went well tomorrow."],
      answer: 0,
      why: {
        en: "The operation can really go well, so use hope with the present, even for tomorrow.",
        te: "ఆపరేషన్ బాగా జరిగే అవకాశం ఉంది, అందుకే hope + present; రేపటి గురించైనా present సరిపోతుంది.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      fixIt: "he-she-s",
      sentence: "I hope your blood sugar ___ under control.",
      te: "మీ షుగర్ కంట్రోల్‌లో ఉండాలని కోరుకుంటున్నాను.",
      options: ["stays", "stay", "stayed"],
      answer: 0,
      why: {
        en: "Blood sugar is one thing, like it, so the verb after hope takes s.",
        te: "blood sugar ఒక్కటే (it లాగా), అందుకే hope తర్వాత verb కి s.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "plural",
      prompt: {
        en: "Kamala says: I'm a little scared about tomorrow. What is a kind reply?",
        te: "కమల గారు 'రేపటి గురించి కొంచెం భయంగా ఉంది' అన్నారు. మంచి జవాబు ఏది?",
      },
      options: ["Don't worry, you are in good hands.", "Why be scared? It's a small thing.", "Don't worry, you are in good hand."],
      answer: 0,
      why: {
        en: "Kind words calm her; calling her fear small sounds rude, and the phrase always says hands.",
        te: "మంచి మాటలు ధైర్యం ఇస్తాయి; 'చిన్న విషయం' అనడం మర్యాద కాదు; ఈ మాటలో ఎప్పుడూ hands.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "preposition",
      sentence: "I hope you can go home on tomorrow.",
      wrongIndex: 6,
      fix: "I hope you can go home tomorrow.",
      why: {
        en: "Tomorrow needs no on before it; Telugu రేపు has no word before it either.",
        te: "tomorrow ముందు on రాదు; తెలుగులో 'రేపు' ముందు కూడా ఏ పదం ఉండదు కదా.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "be",
      situation: {
        en: "Your friend Mohan says his brother is in hospital with a high fever. Say you hope it is not serious.",
        te: "మీ స్నేహితుడు మోహన్ గారు వాళ్ళ తమ్ముడు జ్వరంతో హాస్పిటల్‌లో ఉన్నారని చెప్పారు. పెద్ద సమస్య కాకూడదని చెప్పండి.",
      },
      expected: ["I hope it's nothing serious.", "Oh no! I hope it's nothing serious.", "I hope it isn't serious."],
      options: ["I hope it's nothing serious.", "I hope nothing serious.", "I wish it's nothing serious."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "he-she-s",
      situation: {
        en: "Kamala is going into the operation theatre now. Say a kind hope to her.",
        te: "కమల గారు ఇప్పుడు operation theatre లోకి వెళ్తున్నారు. ఆవిడకి ఒక మంచి మాట చెప్పండి.",
      },
      expected: ["I hope everything goes well.", "Don't worry. I hope everything goes well.", "I hope it goes well. See you soon."],
      options: ["I hope everything goes well.", "I hope everything go well.", "I wish everything goes well."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "The day before the operation", te: "ఆపరేషన్ ముందు రోజు" },
    scene: {
      en: "Your neighbour Kamala has a knee operation tomorrow. You visit her at home in the evening.",
      te: "మీ పొరుగింటి కమల గారికి రేపు మోకాలి ఆపరేషన్. సాయంత్రం మీరు వాళ్ళ ఇంటికి వెళ్ళారు.",
    },
    partner: { en: "Kamala (your neighbour)", te: "కమల (పొరుగావిడ)" },
    skills: [
      { id: "hope", label: { en: "Kind hopes", te: "మంచి జరగాలని చెప్పడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Oh, come in! How nice of you to come.",
        te: "ఓ, రండి రండి! మీరు రావడం చాలా సంతోషం.",
        hint: { en: "Greet her, and ask how she is feeling today.", te: "పలకరించి, ఈ రోజు ఎలా ఉందో అడగండి." },
        replies: [
          { say: "Hello, Kamala. How are you feeling today?", good: true, skill: "polite" },
          { say: "Hello, Kamala. How you are feeling today?", good: false, skill: "polite", fixIt: "question" },
        ],
      },
      {
        partner: "A little nervous. The operation is tomorrow at nine.",
        te: "కొంచెం భయంగా ఉంది. రేపు తొమ్మిదింటికి ఆపరేషన్.",
        hint: { en: "Calm her, and say something hopeful about tomorrow.", te: "ఆవిడకి ధైర్యం చెప్పి, రేపటి గురించి మంచి మాట అనండి." },
        replies: [
          { say: "Don't worry. I hope it goes well. You're in good hands.", good: true, skill: "hope" },
          {
            say: "Oh, operations are very risky these days.",
            good: false,
            skill: "polite",
            react: { en: "Please don't say that! I'm already scared.", te: "అలా అనకండి! ఇప్పటికే భయంగా ఉంది." },
          },
          { say: "Don't worry. I wish it goes well.", good: false, skill: "hope" },
        ],
      },
      {
        partner: "Thank you. The doctor says I'll be in hospital for three days.",
        te: "థాంక్స్ అండీ. మూడు రోజులు హాస్పిటల్‌లో ఉండాలని డాక్టర్ గారు చెప్పారు.",
        hint: { en: "Say you hope she comes home soon, and offer to water her plants.", te: "త్వరగా ఇంటికి రావాలని చెప్పి, ఆవిడ మొక్కలకి నీళ్ళు పోస్తానని అనండి." },
        replies: [
          { say: "I hope you come home soon. Shall I water your plants?", good: true, skill: "hope" },
          { say: "I hope you come home in three day. Shall I water your plants?", good: false, skill: "hope", fixIt: "plural" },
        ],
      },
      {
        partner: "That's very kind of you. Fingers crossed for tomorrow!",
        te: "చాలా మంచి మనసు మీది. రేపు అంతా మంచే జరగాలి!",
        hint: { en: "Say goodbye kindly, and tell her to rest well tonight.", te: "మర్యాదగా బై చెప్పి, ఈ రాత్రి బాగా విశ్రాంతి తీసుకోమని చెప్పండి." },
        replies: [
          { say: "Fingers crossed! Get some rest tonight. I'll pray for you.", good: true, skill: "polite" },
          { say: "Fingers crossed! Take rest tonight. I'll pray for you.", good: false, skill: "polite", fixIt: "indian-english" },
        ],
      },
    ],
  },
};
