import type { Lesson } from "../../types";

/** Week 103, Day 4 (CURRICULUM §6): the same message said casually and formally — Sorry, I can't come tomorrow. I regret that I will not be able to attend tomorrow's meeting. */
export const day: Lesson = {
  id: "formal-informal-two-ways",
  kind: "lesson",
  title: { en: "Saying It Two Ways", te: "ఒకే మాట, రెండు తీర్లు" },
  subtitle: "I can't make it, I regret that I will not be able to",
  summary: {
    en: "Learn to say one message casually and formally: Sorry, I can't come tomorrow. I regret that I will not be able to attend tomorrow's meeting.",
    te: "ఒకే మాటని మామూలుగా, ఫార్మల్‌గా చెప్పడం నేర్చుకుందాం: Sorry, I can't come tomorrow. I regret that I will not be able to attend tomorrow's meeting.",
  },
  seo: {
    title: "Casual and Formal English for Telugu Speakers",
    description:
      "Say Sorry, I can't make it to a friend and I regret that I will not be able to attend to a committee. Simple lessons for Telugu speakers.",
  },
  pattern: [
    { text: "I regret that", role: "who" },
    { text: "I will not be able to attend", role: "action" },
    { text: "tomorrow's meeting.", role: "what" },
  ],
  core: [
    { en: "Sorry, I can't come tomorrow.", te: "సారీ, రేపు రాలేను.", extra: ["not"] },
    { en: "I regret that I will not be able to attend tomorrow's meeting.", te: "రేపటి మీటింగ్‌కి రాలేకపోతున్నందుకు చింతిస్తున్నాను.", extra: ["attending"] },
    { en: "Thanks so much for your help yesterday!", te: "నిన్న సాయం చేసినందుకు చాలా థాంక్స్!", extra: ["helping"] },
    { en: "Thank you very much for your kind help yesterday.", te: "నిన్న మీరు చేసిన సాయానికి చాలా ధన్యవాదాలు.", extra: ["kindly"] },
    { en: "I am unable to come to the office this week.", te: "ఈ వారం ఆఫీసుకి రాలేకపోతున్నాను.", extra: ["coming"] },
    { en: "Please accept my apologies for the short notice.", te: "ఇంత ఆలస్యంగా చెప్తున్నందుకు దయచేసి క్షమించండి.", extra: ["apology"] },
    { en: "Sorry, I can't make it tonight. Let's meet next week!", te: "సారీ, ఈ రాత్రి రాలేను. వచ్చే వారం కలుద్దాం!", extra: ["making"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Think of one thing you can't do this week. Say it aloud twice: once to a friend, and once as you would write it to an office.",
    te: "ఈ వారం మీరు చేయలేని ఒక పని గుర్తు చేసుకోండి. దాన్ని రెండుసార్లు పైకి చెప్పండి: ఒకసారి స్నేహితులకి, ఒకసారి ఆఫీసుకి రాసినట్టు.",
  },
  words: [
    { en: "I regret that", te: "… అని చింతిస్తున్నాను (ఫార్మల్)" },
    { en: "unable to", te: "… లేకపోతున్నాను, చేయలేను (ఫార్మల్)" },
    { en: "stiff", te: "బిగుసుకుపోయినట్టు, మరీ ఫార్మల్‌గా" },
    { en: "apologies", te: "క్షమాపణలు (ఫార్మల్)" },
    { en: "casual", te: "మామూలుగా, చనువుగా" },
  ],
  grammar: ["politeness-softening", "can-could", "will"],
  topics: ["offices", "neighbours", "people"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "One message, two ways", te: "ఒకే మాట, రెండు రకాలుగా" },
      body: {
        en: "You can say the same thing in two ways. With friends, keep it short and casual. With an office or a committee, use full, formal words.",
        te: "ఒకే విషయాన్ని రెండు రకాలుగా చెప్పొచ్చు. స్నేహితులకి చిన్నగా, చనువుగా; ఆఫీసుకి, కమిటీకి పూర్తి ఫార్మల్ మాటలతో.",
      },
      bridge: {
        te: ["రేపటి మీటింగ్‌కి", "రాలేకపోతున్నందుకు", "చింతిస్తున్నాను"],
        en: [
          { text: "I regret that", role: "who" },
          { text: "I will not be able to attend", role: "action" },
          { text: "tomorrow's meeting.", role: "what" },
        ],
      },
      examples: [
        { en: "Sorry, I can't come tomorrow.", te: "సారీ, రేపు రాలేను." },
        { en: "I regret that I will not be able to attend tomorrow's meeting.", te: "రేపటి మీటింగ్‌కి రాలేకపోతున్నందుకు చింతిస్తున్నాను." },
        { en: "Thank you very much for your kind help yesterday.", te: "నిన్న మీరు చేసిన సాయానికి చాలా ధన్యవాదాలు." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Casual or formal?", te: "చనువుగానా, ఫార్మల్‌గానా?" },
      items: [
        {
          form: "I can't make it.",
          useFor: { en: "Friends and neighbours: short and warm.", te: "స్నేహితులు, ఇరుగుపొరుగువారు: చిన్నగా, ఆప్యాయంగా." },
          example: { en: "Sorry, I can't make it tonight. Let's meet next week!", te: "సారీ, ఈ రాత్రి రాలేను. వచ్చే వారం కలుద్దాం!" },
        },
        {
          form: "I will not be able to attend …",
          useFor: { en: "Meetings, offices and letters.", te: "మీటింగ్‌లు, ఆఫీసులు, లెటర్లు." },
          example: { en: "I regret that I will not be able to attend tomorrow's meeting.", te: "రేపటి మీటింగ్‌కి రాలేకపోతున్నందుకు చింతిస్తున్నాను." },
        },
        {
          form: "Thanks so much!",
          useFor: { en: "A friend who helped you.", te: "సాయం చేసిన స్నేహితులకి." },
          example: { en: "Thanks so much for your help yesterday!", te: "నిన్న సాయం చేసినందుకు చాలా థాంక్స్!" },
        },
        {
          form: "Please accept my apologies …",
          useFor: { en: "Saying sorry in a formal letter or email.", te: "ఫార్మల్ లెటర్‌లో, email లో sorry చెప్పడం." },
          example: { en: "Please accept my apologies for the short notice.", te: "ఇంత ఆలస్యంగా చెప్తున్నందుకు దయచేసి క్షమించండి." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "state-ing",
      wrong: "I am not having time tomorrow.",
      right: "I don't have time tomorrow.",
      why: {
        en: "Have meaning own is a state, so it takes no -ing; Telugu ఉండట్లేదు makes us add it.",
        te: "own అనే అర్థంలో have ఒక స్థితి, -ing రాదు; తెలుగు 'ఉండట్లేదు' వల్ల -ing చేరుస్తాం.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      wrong: "Dear Padma, I regret that I cannot attend your tea party.",
      right: "Sorry, Padma, I can't make it to your tea party!",
      why: {
        en: "Regret and attend are for committees and offices; with a friend they sound stiff and distant.",
        te: "regret, attend కమిటీలకి, ఆఫీసులకి; స్నేహితులతో అంటే బిగుసుకుపోయి, దూరంగా వినిపిస్తాయి.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "article",
      prompt: {
        en: "Write a formal email to the association secretary to say you will miss Sunday's meeting.",
        te: "ఆదివారం మీటింగ్‌కి రాలేరని association secretary గారికి ఫార్మల్ email రాయండి.",
      },
      options: [
        "I regret that I will not be able to attend the meeting on Sunday.",
        "I regret that I will not be able to attend meeting on Sunday.",
        "Can't come to the meeting on Sunday. Busy.",
      ],
      answer: 0,
      why: {
        en: "A meeting everyone knows takes the, and an email to a secretary needs full words, not a quick note.",
        te: "అందరికీ తెలిసిన మీటింగ్ కాబట్టి the కావాలి; secretary గారికి email అంటే పూర్తి మాటలు కావాలి, చిన్న నోట్ కాదు.",
      },
    },
    {
      id: "p2",
      type: "passage",
      kind: "letter",
      heading: "Gandhi Nagar Residents' Association",
      lines: [
        "Dear Mr Venkat,",
        "I regret that I will not be able to attend the meeting on Sunday, 14 April.",
        "My cousin is in hospital in Guntur, and I am going there on Saturday.",
        "I will be back on Tuesday evening.",
        "I fully agree with the plan to repair the park gate.",
        "Could you kindly send me the minutes of the meeting on WhatsApp?",
        "Please accept my apologies for the short notice.",
        "Yours sincerely,",
        "Kiran, Flat number 12",
      ],
      questions: [
        {
          prompt: { en: "Why will Kiran miss the meeting?", te: "కిరణ్ మీటింగ్‌కి ఎందుకు రావట్లేదు?" },
          options: ["To visit a cousin in hospital", "To go to the bank", "Kiran does not agree with the plan"],
          answer: 0,
          why: {
            en: "The third line says a cousin is unwell in Guntur, and Kiran is going there.",
            te: "మూడో లైన్ ప్రకారం ఒక కజిన్ గుంటూరు హాస్పిటల్‌లో ఉన్నారు, కిరణ్ అక్కడికి వెళ్తున్నారు.",
          },
        },
        {
          prompt: { en: "What does Kiran ask Mr Venkat to do?", te: "కిరణ్ వెంకట్ గారిని ఏం చేయమని అడిగారు?" },
          options: ["Send the minutes on WhatsApp", "Move the meeting to Tuesday", "Repair the gate at once"],
          answer: 0,
          why: {
            en: "Line six politely asks for the written record of the meeting on the phone.",
            te: "ఆరో లైన్‌లో మీటింగ్‌లో జరిగినదాని రాతప్రతిని ఫోన్‌లో పంపమని మర్యాదగా అడిగారు.",
          },
        },
        {
          prompt: { en: "Why does the letter end with Yours sincerely?", te: "లెటర్ Yours sincerely తో ఎందుకు ముగిసింది?" },
          options: ["It starts with Mr Venkat's name.", "Kiran does not know the secretary.", "It is a casual note to a friend."],
          answer: 0,
          why: {
            en: "When a formal letter opens with the person's own name, it closes with sincerely.",
            te: "ఫార్మల్ లెటర్ ఆ మనిషి పేరుతో మొదలైతే, sincerely తో ముగుస్తుంది.",
          },
        },
      ],
    },
    {
      id: "p3",
      type: "fillBlank",
      sentence: "Sorry, Padma, I can't ___ it tonight. Let's meet on Sunday!",
      te: "సారీ పద్మా, ఈ రాత్రి రాలేను. ఆదివారం కలుద్దాం!",
      options: ["make", "do", "come"],
      answer: 0,
      why: {
        en: "Can't make it is the casual way to say you can't come, and it always uses make.",
        te: "can't make it అంటే మామూలుగా 'రాలేను' అని; ఇందులో ఎప్పుడూ make వస్తుంది, do కాదు.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "state-ing",
      sentence: "I am knowing the secretary well, so I will call her myself.",
      wrongIndex: 2,
      fix: "I know the secretary well, so I will call her myself.",
      why: {
        en: "Know is a state, not an action, so it never takes -ing, whatever Telugu says.",
        te: "know ఒక స్థితి, పని కాదు; అందుకే దానికి -ing ఎప్పుడూ రాదు.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "be",
      situation: {
        en: "Your neighbour Jyothi invites you for tea tonight, but you are busy. Say no in a casual, friendly way.",
        te: "పక్కింటి జ్యోతి గారు ఈ రాత్రి టీకి పిలిచారు, కానీ మీరు బిజీ. చనువుగా, స్నేహంగా రాలేనని చెప్పండి.",
      },
      expected: [
        "Sorry, Jyothi, I can't make it tonight. Maybe another day?",
        "Sorry, I can't come tonight. Maybe another day?",
        "Sorry, Jyothi, I'm busy tonight. Another day?",
      ],
      options: [
        "Sorry, Jyothi, I can't make it tonight. Maybe another day?",
        "Sorry, Jyothi, I busy tonight. Maybe another day?",
        "I regret that I will not be able to attend your tea tonight.",
      ],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "article",
      situation: {
        en: "In an email, tell the bank manager that you can't come to the branch on Monday.",
        te: "email లో, సోమవారం బ్రాంచ్‌కి రాలేరని బ్యాంక్ మేనేజర్ గారికి చెప్పండి.",
      },
      expected: [
        "I am unable to come to the branch on Monday.",
        "I will not be able to come to the branch on Monday.",
        "I regret that I will not be able to come on Monday.",
      ],
      options: ["I am unable to come to the branch on Monday.", "I am unable to come to branch on Monday.", "Can't make it Monday, sorry!"],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Missing the meeting", te: "మీటింగ్‌కి రాలేకపోవడం" },
    scene: {
      en: "You have to go to Guntur tomorrow and will miss the residents' meeting. Your friend Mohan stops you at the gate.",
      te: "రేపు మీరు గుంటూరు వెళ్ళాలి, అందుకే రెసిడెంట్స్ మీటింగ్‌కి రాలేరు. మీ స్నేహితుడు మోహన్ గారు గేట్ దగ్గర కలిశారు.",
    },
    partner: { en: "Mohan (your friend)", te: "మోహన్ (మీ స్నేహితుడు)" },
    voice: "b",
    skills: [
      { id: "tone", label: { en: "Casual and formal", te: "చనువుగా, ఫార్మల్‌గా" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Hi! Are you coming to the association meeting tomorrow?",
        te: "హాయ్! రేపు association మీటింగ్‌కి వస్తున్నారా?",
        hint: { en: "Say casually that you can't come, and say you are going to Guntur.", te: "రాలేనని చనువుగా చెప్పి, గుంటూరు వెళ్తున్నారని చెప్పండి." },
        replies: [
          { say: "Sorry, I can't make it. I'm going to Guntur tomorrow.", good: true, skill: "tone" },
          { say: "Sorry, I can't make it. I going to Guntur tomorrow.", good: false, skill: "tone", fixIt: "be" },
        ],
      },
      {
        partner: "Oh, that's a pity. Have you told the secretary, Mrs Sarala?",
        te: "అయ్యో, పాపం. secretary సరళ గారికి చెప్పారా?",
        hint: { en: "Say not yet, and that you will send her a formal message tonight.", te: "ఇంకా లేదు అని, ఈ రాత్రి ఆవిడకి ఫార్మల్ మెసేజ్ పంపుతానని చెప్పండి." },
        replies: [
          { say: "Not yet. I'll send her a proper message tonight.", good: true, skill: "tone" },
          {
            say: "No. Why should I tell her anything?",
            good: false,
            skill: "polite",
            react: { en: "Well, she is planning the meeting. It's only polite!", te: "అదేంటండీ, మీటింగ్ ఏర్పాట్లు ఆవిడే చూస్తున్నారు. చెప్పడం మర్యాద!" },
          },
        ],
      },
      {
        partner: "Good idea. What will you write?",
        te: "మంచి ఆలోచన. ఏమని రాస్తారు?",
        hint: { en: "Say the formal sentence you will write to her.", te: "ఆవిడకి రాసే ఫార్మల్ వాక్యం చెప్పండి." },
        replies: [
          { say: "I regret that I will not be able to attend tomorrow's meeting.", good: true, skill: "tone" },
          { say: "Sarala, can't come tomorrow. Bye.", good: false, skill: "tone" },
        ],
      },
      {
        partner: "Very nice. I'll tell you what happens at the meeting.",
        te: "చాలా బాగుంది. మీటింగ్‌లో ఏం జరిగిందో నేను మీకు చెప్తాను.",
        hint: { en: "Thank him, and say goodbye in a friendly way.", te: "ఆయనకి థాంక్స్ చెప్పి, స్నేహంగా బై చెప్పండి." },
        replies: [
          { say: "Thanks, Mohan! See you when I'm back.", good: true, skill: "polite" },
          {
            say: "Thank you for your time. Have a good day.",
            good: false,
            skill: "tone",
            react: { en: "Ha! Why so formal? I'm your friend!", te: "హహ! ఇంత ఫార్మల్‌గా ఎందుకండీ? నేను మీ స్నేహితుణ్ణి!" },
          },
        ],
      },
    ],
  },
};
