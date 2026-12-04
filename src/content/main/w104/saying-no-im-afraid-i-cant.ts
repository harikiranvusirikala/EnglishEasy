import type { Lesson } from "../../types";

/** Week 104, Day 2 (CURRICULUM §6): refusing a request — I'm afraid I can't lend money right now. I wish I could help, but I need the car this week. */
export const day: Lesson = {
  id: "saying-no-im-afraid-i-cant",
  kind: "lesson",
  title: { en: "I'm Afraid I Can't", te: "కుదరదండీ" },
  subtitle: "I'm afraid I can't. I wish I could, but …",
  summary: {
    en: "Learn to say no to a request politely: I'm afraid I can't lend money right now. I wish I could help, but I need the car this week.",
    te: "ఎవరైనా ఏదైనా అడిగితే మర్యాదగా కాదనడం నేర్చుకుందాం: I'm afraid I can't lend money right now. I wish I could help, but I need the car this week.",
  },
  seo: {
    title: "Refusing a Request Politely in English for Telugu Speakers",
    description:
      "Say I'm afraid I can't and I wish I could help, but … Simple lessons for Telugu speakers on saying no to a request without hurting anyone.",
  },
  pattern: [
    { text: "I'm afraid I", role: "who" },
    { text: "can't lend", role: "action" },
    { text: "money", role: "what" },
    { text: "right now.", role: "when" },
  ],
  core: [
    { en: "I'm afraid I can't lend money right now.", te: "సారీ అండీ, ఇప్పుడు డబ్బు అప్పు ఇవ్వలేను.", extra: ["borrow"] },
    { en: "I wish I could help, but I need the car this week.", te: "సాయం చేయాలనే ఉంది, కానీ ఈ వారం కారు నాకే కావాలి.", extra: ["can"] },
    { en: "I'm sorry, but I'm not free this weekend.", te: "సారీ అండీ, ఈ వీకెండ్ నాకు ఖాళీ లేదు.", extra: ["on"] },
    { en: "I'd rather not lend my car. I hope you understand.", te: "నా కారు ఇవ్వకూడదనుకుంటున్నాను. మీరు అర్థం చేసుకుంటారనుకుంటాను.", extra: ["lending"] },
    { en: "It's nothing personal. I say this to everyone.", te: "మిమ్మల్ని అని కాదండీ. అందరికీ ఇదే చెప్తాను." },
    { en: "I feel awkward saying no, but I really can't this time.", te: "వద్దనడానికి మొహమాటంగా ఉంది, కానీ ఈసారి నిజంగా కుదరదు." },
    { en: "I'm afraid I can't keep your keys for a whole month.", te: "సారీ అండీ, నెల మొత్తం మీ తాళాలు నా దగ్గర ఉంచుకోలేను." },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Practice one soft no aloud today, for a request you often get: I'm afraid I can't … I wish I could help, but …",
    te: "మిమ్మల్ని ఎక్కువగా అడిగే ఒక విషయానికి, ఈ రోజు ఒకసారి గట్టిగా మెత్తటి 'వద్దు' ప్రాక్టీస్ చేయండి: I'm afraid I can't … I wish I could help, but …",
  },
  words: [
    { en: "I wish I could", te: "చేయాలనే ఉంది, కానీ కుదరదు" },
    { en: "I'd rather not", te: "వద్దనుకుంటున్నాను" },
    { en: "awkward", te: "మొహమాటంగా, ఇబ్బందిగా" },
    { en: "I hope you understand", te: "మీరు అర్థం చేసుకుంటారనుకుంటాను" },
    { en: "say no", te: "వద్దనడం, కాదనడం" },
  ],
  grammar: ["politeness-softening", "can-could", "wish-hope-regret", "would-like"],
  topics: ["neighbours", "money", "feelings"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "I'm afraid: not fear, just polite", te: "I'm afraid అంటే భయం కాదు" },
      body: {
        en: "Here I'm afraid does not mean fear. It makes a no soft and polite, like అండీ in కుదరదండీ. Add one short reason if you like.",
        te: "ఇక్కడ I'm afraid అంటే భయం కాదు. 'కుదరదండీ' లో 'అండీ' లాగా వద్దనడాన్ని మెత్తగా చేస్తుంది. కావాలంటే ఒక చిన్న కారణం చేర్చండి.",
      },
      bridge: {
        te: ["సారీ అండీ,", "ఇప్పుడు", "డబ్బు", "ఇవ్వలేను"],
        en: [
          { text: "I'm afraid I", role: "who" },
          { text: "can't lend", role: "action" },
          { text: "money", role: "what" },
          { text: "right now.", role: "when" },
        ],
      },
      examples: [
        { en: "I'm afraid I can't lend money right now.", te: "సారీ అండీ, ఇప్పుడు డబ్బు అప్పు ఇవ్వలేను." },
        { en: "I wish I could help, but I need the car this week.", te: "సాయం చేయాలనే ఉంది, కానీ ఈ వారం కారు నాకే కావాలి." },
        { en: "I'm sorry, but I'm not free this weekend.", te: "సారీ అండీ, ఈ వీకెండ్ నాకు ఖాళీ లేదు." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Soft ways to say no", te: "మెత్తగా వద్దనే మార్గాలు" },
      items: [
        {
          form: "I'm afraid I can't …",
          useFor: { en: "A polite no to any request, at home or at an office.", te: "ఇంట్లో అయినా, ఆఫీసులో అయినా, ఏ అభ్యర్థనకైనా మర్యాదగా 'కుదరదు' అనడానికి." },
          example: { en: "I'm afraid I can't lend money right now.", te: "సారీ అండీ, ఇప్పుడు డబ్బు అప్పు ఇవ్వలేను." },
        },
        {
          form: "I wish I could, but …",
          useFor: { en: "You really want to help, but something stops you.", te: "నిజంగా సాయం చేయాలనే ఉంది, కానీ ఏదో అడ్డు ఉన్నప్పుడు." },
          example: { en: "I wish I could help, but I need the car this week.", te: "సాయం చేయాలనే ఉంది, కానీ ఈ వారం కారు నాకే కావాలి." },
        },
        {
          form: "I'd rather not …",
          useFor: { en: "You can, but you don't want to. Say it gently.", te: "చేయగలరు, కానీ చేయాలని లేదు. మెల్లగా చెప్పండి." },
          example: { en: "I'd rather not lend my car. I hope you understand.", te: "నా కారు ఇవ్వకూడదనుకుంటున్నాను. మీరు అర్థం చేసుకుంటారనుకుంటాను." },
        },
        {
          form: "It's nothing personal.",
          useFor: { en: "Show that the no is not about them.", te: "ఈ 'వద్దు' వాళ్ళ మీద కోపంతో కాదని చూపించడానికి." },
          example: { en: "It's nothing personal. I say this to everyone.", te: "మిమ్మల్ని అని కాదండీ. అందరికీ ఇదే చెప్తాను." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      wrong: "I wish I can help, but I'm not free.",
      right: "I wish I could help, but I'm not free.",
      why: {
        en: "After I wish, use could, not can; the wish is about something that is not true now.",
        te: "I wish తర్వాత can కాదు, could వాడాలి; ఆ కోరిక ఇప్పుడు జరగని విషయం గురించి.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      wrong: "I'm afraid I can't borrow you my car.",
      right: "I'm afraid I can't lend you my car.",
      why: {
        en: "Lend is giving for a while, and borrow is taking; Telugu says అరువు for both, so we mix them up.",
        te: "lend అంటే కొన్నాళ్ళు ఇవ్వడం, borrow అంటే తీసుకోవడం; తెలుగులో రెండింటికీ 'అరువు' అంటాం, అందుకే కలిపేస్తాం.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "Your neighbour Fatima asks you to lend her 20,000 rupees. You can't. Say no politely.",
        te: "పక్కింటి ఫాతిమా గారు 20,000 రూపాయలు అప్పు అడిగారు. మీరు ఇవ్వలేరు. మర్యాదగా కాదనండి.",
      },
      options: [
        "I'm afraid I can't lend that much right now. I'm really sorry.",
        "I'm afraid I can't borrow that much right now. I'm really sorry.",
        "No. I don't give money to anybody. Please ask someone else.",
      ],
      answer: 0,
      why: {
        en: "Lend means give for a while, and I'm afraid makes the no gentle; a flat no hurts a neighbour.",
        te: "lend అంటే కొన్నాళ్ళు ఇవ్వడం; I'm afraid వద్దనడాన్ని మెత్తగా చేస్తుంది. ఒట్టి 'No' పక్కింటివాళ్ళని బాధపెడుతుంది.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      fixIt: "he-she-s",
      sentence: "I'm afraid I can't. My brother ___ the car on Sunday.",
      te: "సారీ అండీ, కుదరదు. ఆదివారం మా అన్నయ్యకి కారు కావాలి.",
      options: ["needs", "need", "needing"],
      answer: 0,
      why: {
        en: "My brother is one person, like he, so the verb takes s in the present.",
        te: "మా అన్నయ్య ఒక్కరే, he లాగా; అందుకే present లో verb కి s వస్తుంది.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "question",
      prompt: {
        en: "Mohan wants to borrow your car. Before you answer, ask him for how many days.",
        te: "మోహన్ గారు మీ కారు అడుగుతున్నారు. జవాబు చెప్పే ముందు, ఎన్ని రోజులకో అడగండి.",
      },
      options: ["For how many days do you need it?", "For how many days you need it?", "For how much days do you need it?"],
      answer: 0,
      why: {
        en: "A question with need puts do before you; Telugu questions have no do, so we drop it. Days are counted, so many.",
        te: "need ఉన్న ప్రశ్నలో you ముందు do రావాలి; తెలుగు ప్రశ్నల్లో do ఉండదు, అందుకే వదిలేస్తాం. రోజుల్ని లెక్కపెడతాం, అందుకే many.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "state-ing",
      sentence: "I'm afraid I can't. I am needing the car every morning.",
      wrongIndex: 6,
      fix: "I'm afraid I can't. I need the car every morning.",
      why: {
        en: "Need is a state, and every morning is a habit, so use the plain verb, never -ing.",
        te: "need ఒక స్థితి, every morning అలవాటు; అందుకే -ing కాదు, మామూలు verb వాడాలి.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "preposition",
      situation: {
        en: "Your friend Swapna asks you to help at her shop this weekend. You are not free. Say so politely.",
        te: "మీ స్నేహితురాలు స్వప్న గారు ఈ వీకెండ్ వాళ్ళ షాప్‌లో సాయం చేయమని అడిగారు. మీకు ఖాళీ లేదు. మర్యాదగా చెప్పండి.",
      },
      expected: [
        "I wish I could help, but I'm not free this weekend.",
        "I'm sorry, but I'm not free this weekend.",
        "I'm afraid I can't. I'm not free this weekend.",
      ],
      options: [
        "I wish I could help, but I'm not free this weekend.",
        "I wish I could help, but I'm not free on this weekend.",
        "I wish I can help, but I'm not free this weekend.",
      ],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "negative-answer",
      situation: {
        en: "Your neighbour asks: You won't need the car next week, will you? You will need it.",
        te: "పక్కింటివారు You won't need the car next week, will you? అని అడిగారు. మీకు కారు కావాలి.",
      },
      expected: ["Yes, I will, I'm afraid. I need it every day.", "Yes, I will. I'm sorry.", "Yes, I'm afraid I will need it."],
      options: ["Yes, I will, I'm afraid. I need it every day.", "No, I will, I'm afraid. I need it every day.", "Yes, I won't, I'm afraid. I need it every day."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Can I borrow your car?", te: "మీ కారు ఇస్తారా?" },
    scene: {
      en: "Your neighbour Mohan rings your bell on a Sunday morning. He looks a little worried.",
      te: "ఆదివారం పొద్దున పక్కింటి మోహన్ గారు మీ బెల్ కొట్టారు. ఆయన కొంచెం కంగారుగా ఉన్నారు.",
    },
    partner: { en: "Mohan (your neighbour)", te: "మోహన్ (పక్కింటివారు)" },
    voice: "b",
    skills: [
      { id: "refuse", label: { en: "Saying no politely", te: "మర్యాదగా కాదనడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Good morning! Sorry to bother you. Could you do me a big favour?",
        te: "గుడ్ మార్నింగ్! ఇబ్బంది పెడుతున్నందుకు సారీ. నాకు ఒక పెద్ద సాయం చేస్తారా?",
        hint: { en: "Greet him, and ask what he needs.", te: "నమస్కారం చెప్పి, ఆయనకి ఏం కావాలో అడగండి." },
        replies: [
          { say: "Good morning, Mohan. Sure, what is it?", good: true, skill: "polite" },
          { say: "Good morning, Mohan. Sure, what it is?", good: false, skill: "polite", fixIt: "question" },
        ],
      },
      {
        partner: "My cousin's wedding is in Nellore. Could I borrow your car for a week?",
        te: "నెల్లూరులో మా కజిన్ పెళ్ళి ఉంది. వారం రోజులు మీ కారు ఇస్తారా?",
        hint: { en: "Say no politely, and give your reason: you need it for your hospital visits.", te: "మర్యాదగా కాదనండి, కారణం చెప్పండి: హాస్పిటల్‌కి వెళ్ళడానికి మీకు కావాలి." },
        replies: [
          { say: "I'm afraid I can't, Mohan. I need it for my hospital visits.", good: true, skill: "refuse" },
          { say: "I wish I could, but I need the car for my hospital visits.", good: true, skill: "refuse" },
          {
            say: "A whole week? Why don't you buy your own car?",
            good: false,
            skill: "polite",
            react: { en: "Oh! I only asked. There's no need to say that.", te: "అయ్యో! అడిగాను, అంతే. అలా అనక్కర్లేదండీ." },
          },
        ],
      },
      {
        partner: "Oh, I see. Not even for three or four days?",
        te: "ఓ, అలాగా. కనీసం మూడు నాలుగు రోజులు కూడా కుదరదా?",
        hint: { en: "Say gently that you would prefer not to, and say you hope he understands.", te: "ఇవ్వకూడదనుకుంటున్నారని మెల్లగా చెప్పి, ఆయన అర్థం చేసుకుంటారని ఆశిస్తున్నారని చెప్పండి." },
        replies: [
          { say: "I'd rather not, I'm afraid. I hope you understand.", good: true, skill: "refuse" },
          { say: "I'd rather not, I'm afraid. I hope you are understanding.", good: false, skill: "refuse", fixIt: "state-ing" },
        ],
      },
      {
        partner: "Of course I understand. Don't worry about it.",
        te: "అర్థమైందండీ. మీరేం బాధపడకండి.",
        hint: { en: "Thank him, and wish him a good time at the wedding.", te: "ఆయనకి థ్యాంక్స్ చెప్పి, పెళ్ళిలో బాగా గడపమని చెప్పండి." },
        replies: [
          { say: "Thank you, Mohan. Have a lovely time at the wedding.", good: true, skill: "polite" },
          { say: "Thank you, Mohan. Have a lovely time in the wedding.", good: false, skill: "polite", fixIt: "preposition" },
        ],
      },
    ],
  },
};
