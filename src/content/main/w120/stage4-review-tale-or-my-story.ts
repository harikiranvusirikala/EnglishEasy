import type { Lesson } from "../../types";

/**
 * Week 120, Day 5 (CURRICULUM §6): Checkpoint 9 — the speaking mission's lesson: a folk tale or your own story for two
 * minutes, with narrative tenses (Weeks 117 and 119), reported speech and linking: Long ago, in a village near the
 * Krishna river, there lived a clever farmer. In the end, he said he had learned more from his mistake than from his
 * success.
 */
export const day: Lesson = {
  id: "stage4-review-tale-or-my-story",
  kind: "lesson",
  title: { en: "A Tale or My Own Story", te: "కథ గానీ, నా కథ గానీ" },
  subtitle: "Long ago, there lived …",
  summary: {
    en: "Tell a folk tale or a story from your own life for two minutes, with a beginning, a problem, a turning point and an end: Long ago, in a village near the Krishna river, there lived a clever farmer.",
    te: "ఒక జానపద కథ గానీ, మీ జీవితంలోని కథ గానీ రెండు నిమిషాలు చెప్పండి; మొదలు, సమస్య, మలుపు, ముగింపుతో: Long ago, in a village near the Krishna river, there lived a clever farmer.",
  },
  seo: {
    title: "Telling a Folk Tale or Your Own Story in English for Telugu Speakers",
    description:
      "Say Long ago, there lived a clever farmer and In the end, he said he had learned more from his mistake. A two-minute story lesson.",
  },
  pattern: [
    { text: "Long ago,", role: "when" },
    { text: "there", role: "who" },
    { text: "lived", role: "action" },
    { text: "a clever farmer", role: "what" },
  ],
  core: [
    { en: "This is a story my grandmother used to tell.", te: "మా అమ్మమ్మ ఎప్పుడూ చెప్పే కథ ఇది.", extra: ["telling"] },
    {
      en: "Long ago, in a village near the Krishna river, there lived a clever farmer.",
      te: "చాలా కాలం క్రితం, కృష్ణా నది దగ్గర ఒక ఊర్లో, ఒక తెలివైన రైతు ఉండేవారు.",
      extra: ["was"],
    },
    { en: "One day, an old woman warned him that the river would rise.", te: "ఒక రోజు, నది పొంగుతుందని ఒక ముసలావిడ ఆయన్ని హెచ్చరించారు.", extra: ["will"] },
    { en: "He laughed and said he didn't need any advice.", te: "ఆయన నవ్వి, తనకి ఎవరి సలహా అక్కర్లేదని అన్నారు.", extra: ["advices"] },
    { en: "By morning, the water had covered all his fields.", te: "తెల్లారేసరికి, ఆయన పొలాలన్నీ నీళ్ళలో మునిగిపోయాయి.", extra: ["has"] },
    { en: "The next year, he listened, and the whole village was saved.", te: "మరుసటి సంవత్సరం ఆయన మాట విన్నారు, ఊరంతా సురక్షితంగా బయటపడింది.", extra: ["save"] },
    {
      en: "In the end, he said he had learned more from his mistake than from his success.",
      te: "చివరికి, తన విజయం కంటే తన పొరపాటు నుంచే ఎక్కువ నేర్చుకున్నానని ఆయన అన్నారు.",
      extra: ["has"],
    },
  ],
  key: [0, 1, 3, 6],
  tryToday: {
    en: "Choose your story for the speaking mission: a folk tale you know or something that happened to you. Tell it aloud once, in about two minutes.",
    te: "speaking mission కోసం మీ కథ ఎంచుకోండి: మీకు తెలిసిన ఒక జానపద కథ గానీ, మీకు జరిగిన ఒక సంఘటన గానీ. దాన్ని ఒకసారి, దాదాపు రెండు నిమిషాల్లో పైకి చెప్పండి.",
  },
  words: [
    { en: "storytelling", te: "కథలు చెప్పడం" },
    { en: "listeners", te: "వినేవాళ్ళు, శ్రోతలు" },
    { en: "twist", te: "కథలో ఊహించని మలుపు" },
    { en: "washed away", te: "(నీళ్ళకి) కొట్టుకుపోయింది" },
    { en: "boastful", te: "తన గొప్పలు తానే చెప్పుకునే" },
  ],
  grammar: ["past-perfect", "reported-speech", "connectors", "used-to-would", "past-simple"],
  topics: ["people", "time", "weather"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "A story in four steps", te: "నాలుగు అడుగుల్లో కథ" },
      body: {
        en: "A two-minute story has a beginning, a problem, a turning point and an end. Use the past for events, had for the earlier past, and said that for what people said.",
        te: "రెండు నిమిషాల కథకి మొదలు, సమస్య, మలుపు, ముగింపు ఉంటాయి. జరిగినవాటికి past, అంతకు ముందు జరిగినదానికి had, ఎవరేమన్నారో చెప్పడానికి said that.",
      },
      bridge: {
        te: ["చాలా కాలం క్రితం", "ఒక తెలివైన రైతు", "ఉండేవారు"],
        en: [
          { text: "Long ago,", role: "when" },
          { text: "there", role: "who" },
          { text: "lived", role: "action" },
          { text: "a clever farmer", role: "what" },
        ],
      },
      examples: [
        { en: "Long ago, in a village near the Krishna river, there lived a clever farmer.", te: "చాలా కాలం క్రితం, కృష్ణా నది దగ్గర ఒక ఊర్లో, ఒక తెలివైన రైతు ఉండేవారు." },
        { en: "The next year, he listened, and the whole village was saved.", te: "మరుసటి సంవత్సరం ఆయన మాట విన్నారు, ఊరంతా సురక్షితంగా బయటపడింది." },
        {
          en: "In the end, he said he had learned more from his mistake than from his success.",
          te: "చివరికి, తన విజయం కంటే తన పొరపాటు నుంచే ఎక్కువ నేర్చుకున్నానని ఆయన అన్నారు.",
        },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Words that move a story", te: "కథని ముందుకు నడిపే మాటలు" },
      items: [
        {
          form: "Long ago, there lived …",
          useFor: { en: "To begin a folk tale.", te: "జానపద కథ మొదలుపెట్టడానికి." },
          example: { en: "Long ago, in a village near the Krishna river, there lived a clever farmer.", te: "చాలా కాలం క్రితం, కృష్ణా నది దగ్గర ఒక ఊర్లో, ఒక తెలివైన రైతు ఉండేవారు." },
        },
        {
          form: "One day, …",
          useFor: { en: "When the problem starts.", te: "సమస్య మొదలయ్యేటప్పుడు." },
          example: { en: "One day, an old woman warned him that the river would rise.", te: "ఒక రోజు, నది పొంగుతుందని ఒక ముసలావిడ ఆయన్ని హెచ్చరించారు." },
        },
        {
          form: "By morning, … had …",
          useFor: { en: "Something already over by that time.", te: "ఆ టైమ్‌కి అప్పటికే జరిగిపోయింది." },
          example: { en: "By morning, the water had covered all his fields.", te: "తెల్లారేసరికి, ఆయన పొలాలన్నీ నీళ్ళలో మునిగిపోయాయి." },
        },
        {
          form: "In the end, …",
          useFor: { en: "The ending and the lesson.", te: "ముగింపు, నీతి." },
          example: {
            en: "In the end, he said he had learned more from his mistake than from his success.",
            te: "చివరికి, తన విజయం కంటే తన పొరపాటు నుంచే ఎక్కువ నేర్చుకున్నానని ఆయన అన్నారు.",
          },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "question",
      wrong: "The old woman asked him why was he laughing.",
      right: "The old woman asked him why he was laughing.",
      why: {
        en: "A passed-on question is not a question any more, so he comes before was, as in a normal sentence.",
        te: "ఇంకొకరి ప్రశ్నని చెప్పేటప్పుడు అది ప్రశ్న కాదు; మామూలు వాక్యంలాగే he ముందు, was తర్వాత.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "preposition",
      wrong: "The farmer returned back to his village.",
      right: "The farmer returned to his village.",
      why: {
        en: "Return already means come back, so back is extra; Telugu తిరిగి వచ్చారు makes us add it.",
        te: "return అంటేనే తిరిగి రావడం, అందుకే back అక్కర్లేదు; తెలుగు 'తిరిగి వచ్చారు' వల్ల back కలిపేస్తాం.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "You're telling the tale. Say that the river took his crop in the night, before he woke up.",
        te: "మీరు కథ చెప్తున్నారు. ఆయన నిద్ర లేవకముందే, రాత్రి నది పంటని కొట్టుకుపోయేలా చేసిందని చెప్పండి.",
      },
      options: [
        "When he woke up, the river had washed away his crop.",
        "When he woke up, the river has washed away his crop.",
        "When he woke up, the river washes away his crop.",
      ],
      answer: 0,
      why: {
        en: "The crop was lost before he woke, so the earlier of the two past things takes had washed.",
        te: "ఆయన లేవకముందే పంట పోయింది; గతంలో ముందు జరిగిన దానికి had washed.",
      },
    },
    {
      id: "p2",
      type: "passage",
      kind: "notice",
      heading: "Storytelling Evening at the Town Library",
      lines: [
        "All are welcome to our monthly storytelling evening.",
        "Date: Saturday, 14 June. Time: 5:30 pm to 7:30 pm.",
        "Each storyteller may speak for two minutes.",
        "You may tell a folk tale or a story from your own life.",
        "This month, all the stories will be in English.",
        "Please give your name at the front desk by Thursday.",
        "Tea and biscuits will be served after the stories.",
        "The best storyteller will receive a book as a gift.",
        "Organised by the Town Library Readers' Club",
      ],
      questions: [
        {
          prompt: { en: "How long can each storyteller speak?", te: "ఒక్కొక్కరు ఎంత సేపు మాట్లాడొచ్చు?" },
          options: ["Two minutes", "Five minutes", "As long as they like"],
          answer: 0,
          why: {
            en: "The third line gives every storyteller the same short time, so the stories must be short.",
            te: "మూడో లైన్ ప్రకారం ప్రతి ఒక్కరికీ ఒకే కొద్ది టైమ్; అందుకే కథలు చిన్నగా ఉండాలి.",
          },
        },
        {
          prompt: { en: "What must you do by Thursday?", te: "గురువారం లోగా ఏం చేయాలి?" },
          options: ["Give your name at the front desk", "Buy a book for the gift", "Send your story by post"],
          answer: 0,
          why: {
            en: "The sixth line asks storytellers to register at the desk before that day.",
            te: "ఆరో లైన్ ప్రకారం ఆ రోజు లోగా డెస్క్ దగ్గర పేరు నమోదు చేసుకోవాలి.",
          },
        },
        {
          prompt: { en: "Which language will the stories be in this month?", te: "ఈ నెల కథలు ఏ భాషలో ఉంటాయి?" },
          options: ["English", "Telugu", "Any language"],
          answer: 0,
          why: {
            en: "The fifth line says that this month every story will be told in one language only.",
            te: "ఐదో లైన్ ప్రకారం ఈ నెల ప్రతి కథా ఒకే భాషలో చెప్పాలి.",
          },
        },
      ],
    },
    {
      id: "p3",
      type: "choose",
      prompt: {
        en: "A listener says: The farmer was so boastful at the start! What was he like?",
        te: "ఒక శ్రోత The farmer was so boastful at the start! అన్నారు. ఆ రైతు ఎలాంటివారు?",
      },
      options: ["He kept talking about how good he was.", "He was very poor and hungry.", "He was shy and very quiet."],
      answer: 0,
      why: {
        en: "A boastful person keeps praising himself, so listeners can guess he will learn a lesson.",
        te: "boastful మనిషి తన గొప్పలు తానే చెప్పుకుంటారు; అందుకే ఆయనకి ఏదో గుణపాఠం ఎదురవుతుందని ఊహించొచ్చు.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "negative-answer",
      sentence: "You didn't hear the twist? Yes, I missed it.",
      wrongIndex: 5,
      fix: "You didn't hear the twist? No, I missed it.",
      why: {
        en: "You missed it, so the answer starts with No; Telugu అవును agrees with the question, but English answers the fact.",
        te: "మీకు వినిపించలేదు, అందుకే No తో మొదలవుతుంది; తెలుగులో 'అవును' ప్రశ్నతో ఒప్పుకుంటుంది, ఇంగ్లీష్ జరిగినదాన్ని చెప్తుంది.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "state-ing",
      situation: {
        en: "The host asks if you know the story of the clever farmer. You know it very well.",
        te: "తెలివైన రైతు కథ మీకు తెలుసా అని హోస్ట్ అడుగుతున్నారు. మీకు బాగా తెలుసు.",
      },
      expected: ["Yes, I know it very well.", "Yes, I know that story.", "Of course, I know it well."],
      options: ["Yes, I know it very well.", "Yes, I am knowing it very well.", "Yes, I know it very good."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "preposition",
      situation: {
        en: "A listener asks what the old woman told the farmer. She told him the river would rise.",
        te: "ముసలావిడ రైతుకి ఏం చెప్పారని ఒక శ్రోత అడుగుతున్నారు. నది పొంగుతుందని ఆవిడ చెప్పారు.",
      },
      expected: ["She told him that the river would rise.", "She warned him that the river would rise.", "She said the river would rise."],
      options: ["She told him that the river would rise.", "She told that the river would rise.", "She told to him that the river would rise."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "At the storytelling evening", te: "కథల సాయంత్రంలో" },
    scene: {
      en: "It's the storytelling evening at your town library. Grace, the host, calls you to the front. You have chosen a true story from your own life.",
      te: "మీ ఊరి లైబ్రరీలో కథల సాయంత్రం. హోస్ట్ గ్రేస్ గారు మిమ్మల్ని ముందుకు పిలిచారు. మీ జీవితంలో నిజంగా జరిగిన ఒక కథ ఎంచుకున్నారు.",
    },
    partner: { en: "Grace (the host)", te: "గ్రేస్ (హోస్ట్)" },
    skills: [
      { id: "story", label: { en: "Telling a story", te: "కథ చెప్పడం" } },
      { id: "polite", label: { en: "Speaking to listeners", te: "శ్రోతలతో మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Our next storyteller is here. Good evening! What will you tell us tonight?",
        te: "మన తర్వాతి కథకులు వచ్చేశారు. నమస్కారం! ఈ రోజు మాకు ఏం చెప్పబోతున్నారు?",
        hint: { en: "Greet everyone, give your name, and say it's a true story from your life.", te: "అందరికీ నమస్కారం చెప్పి, మీ పేరు చెప్పి, ఇది మీ జీవితంలో జరిగిన నిజమైన కథ అని చెప్పండి." },
        replies: [
          { say: "Good evening, everyone. I'm Sai, and tonight I'll tell you a true story.", good: true, skill: "polite" },
          { say: "Good evening, everyone. Myself Sai, and tonight I'll tell you a true story.", good: false, skill: "polite", fixIt: "indian-english" },
        ],
      },
      {
        partner: "Wonderful. So, how does it begin?",
        te: "చాలా బాగుంది. అయితే, కథ ఎలా మొదలవుతుంది?",
        hint: { en: "Say when and where it happened, and what you were doing then.", te: "ఎప్పుడు, ఎక్కడ జరిగిందో, అప్పుడు మీరు ఏం చేస్తున్నారో చెప్పండి." },
        replies: [
          { say: "It was back in nineteen ninety. I was working at a bank in Guntur.", good: true, skill: "story" },
          { say: "It was back in nineteen ninety. I was work at a bank in Guntur.", good: false, skill: "story" },
        ],
      },
      {
        partner: "And what happened next?",
        te: "తర్వాత ఏం జరిగింది?",
        hint: { en: "Say what the manager asked you to do one day.", te: "ఒక రోజు మేనేజర్ గారు మిమ్మల్ని ఏం చేయమని అడిగారో చెప్పండి." },
        replies: [
          { say: "One day, the manager asked me if I could give a speech in English.", good: true, skill: "story" },
          { say: "One day, the manager asked me could I give a speech in English.", good: false, skill: "story", fixIt: "question" },
          {
            say: "Wait! Don't interrupt me again.",
            good: false,
            skill: "polite",
            react: { en: "Oh, sorry! Please go on; take your time.", te: "అయ్యో, సారీ అండీ! చెప్పండి, నెమ్మదిగానే చెప్పండి." },
          },
        ],
      },
      {
        partner: "Oh no! And how did it end?",
        te: "అయ్యో! మరి చివరికి ఏమైంది?",
        hint: { en: "Say how it ended and what you learned, then thank the listeners.", te: "ఎలా ముగిసిందో, మీరు ఏం నేర్చుకున్నారో చెప్పి, శ్రోతలకి థాంక్స్ చెప్పండి." },
        replies: [
          { say: "I practiced all night, and it went well. Thank you all for listening!", good: true, skill: "story" },
          { say: "Looking back, I'm glad I said yes. Thank you all for listening!", good: true, skill: "story" },
          { say: "I practiced all night, and it went well. Thanks you all for listening!", good: false, skill: "polite" },
        ],
      },
    ],
  },
};
