import type { Lesson } from "../../types";

/** Week 117, Day 1 (CURRICULUM §6): opening a tale with Long ago and Once upon a time; past simple for events, past continuous for the scene. */
export const day: Lesson = {
  id: "folk-tales-long-ago-a-king",
  kind: "lesson",
  title: { en: "Long Ago, There Was a King", te: "అనగనగా ఒక రాజు" },
  subtitle: "Once upon a time, one day, while",
  summary: {
    en: "Learn to open a folk tale in English: Long ago, there was a king. One day, while the king was sitting in his court, a stranger arrived.",
    te: "ఇంగ్లీష్‌లో జానపద కథ మొదలుపెట్టడం నేర్చుకుందాం: Long ago, there was a king. One day, while the king was sitting in his court, a stranger arrived.",
  },
  seo: {
    title: "Starting a Folk Tale in English for Telugu Speakers",
    description:
      "Open a tale with Long ago, there was a king and Once upon a time. Simple lessons for Telugu speakers on the past simple and past continuous.",
  },
  pattern: [
    { text: "Long ago,", role: "when" },
    { text: "there was", role: "action" },
    { text: "a king", role: "who" },
    { text: "called Krishnadevaraya.", role: "what" },
  ],
  core: [
    { en: "Long ago, there was a king called Krishnadevaraya.", te: "అనగనగా కృష్ణదేవరాయలు అనే ఒక రాజు ఉండేవారు.", extra: ["is"] },
    {
      en: "One day, while the king was sitting in his court, a stranger arrived.",
      te: "ఒక రోజు రాజు గారు సభలో కూర్చుని ఉండగా, ఒక కొత్త మనిషి వచ్చారు.",
      extra: ["is"],
    },
    { en: "Once upon a time, there was a poor farmer in a village.", te: "అనగనగా ఒక ఊళ్ళో ఒక పేద రైతు ఉండేవారు.", extra: ["were"] },
    { en: "The stranger was a proud scholar from the north.", te: "ఆ కొత్త మనిషి ఉత్తరాది నుంచి వచ్చిన, గర్వం ఉన్న ఒక పండితులు.", extra: ["an"] },
    { en: "Everyone in the court was listening quietly.", te: "సభలో అందరూ నిశ్శబ్దంగా వింటున్నారు.", extra: ["were"] },
    {
      en: "He said that nobody in the kingdom could answer his questions.",
      te: "రాజ్యంలో ఎవ్వరూ తన ప్రశ్నలకు జవాబు చెప్పలేరని ఆయన అన్నారు.",
      extra: ["can"],
    },
    {
      en: "While they were talking, Tenali Ramakrishna stood up with a smile.",
      te: "వాళ్ళు మాట్లాడుకుంటుండగా, తెనాలి రామకృష్ణ గారు నవ్వుతూ లేచి నిలబడ్డారు.",
      extra: ["was"],
    },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Think of a tale you heard as a child. Say its first two lines aloud in English, starting with Once upon a time.",
    te: "చిన్నప్పుడు విన్న ఒక కథని గుర్తుచేసుకోండి. Once upon a time తో మొదలుపెట్టి, దాని మొదటి రెండు లైన్లు ఇంగ్లీష్‌లో పైకి చెప్పండి.",
  },
  words: [
    { en: "once upon a time", te: "అనగనగా ఒకప్పుడు" },
    { en: "long ago", te: "చాలా కాలం క్రితం, అనగనగా" },
    { en: "kingdom", te: "రాజ్యం" },
    { en: "court", te: "రాజు గారి సభ, ఆస్థానం" },
    { en: "scholar", te: "పండితులు" },
  ],
  grammar: ["past-simple", "past-continuous", "articles"],
  topics: ["people", "feelings"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Open the tale, then set the scene", te: "కథ మొదలుపెట్టి, సన్నివేశం చూపించండి" },
      body: {
        en: "Start a tale with Long ago or Once upon a time, then there was. Use was with -ing for the scene, and the past for what happened next.",
        te: "కథని Long ago లేదా Once upon a time తో మొదలుపెట్టి there was అనండి. జరుగుతూ ఉన్నది was + -ing తో, తర్వాత జరిగింది past తో చెప్పండి.",
      },
      bridge: {
        te: ["అనగనగా", "కృష్ణదేవరాయలు అనే", "ఒక రాజు", "ఉండేవారు"],
        en: [
          { text: "Long ago,", role: "when" },
          { text: "there was", role: "action" },
          { text: "a king", role: "who" },
          { text: "called Krishnadevaraya.", role: "what" },
        ],
      },
      examples: [
        { en: "Long ago, there was a king called Krishnadevaraya.", te: "అనగనగా కృష్ణదేవరాయలు అనే ఒక రాజు ఉండేవారు." },
        {
          en: "One day, while the king was sitting in his court, a stranger arrived.",
          te: "ఒక రోజు రాజు గారు సభలో కూర్చుని ఉండగా, ఒక కొత్త మనిషి వచ్చారు.",
        },
        { en: "Once upon a time, there was a poor farmer in a village.", te: "అనగనగా ఒక ఊళ్ళో ఒక పేద రైతు ఉండేవారు." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Words that start and move a tale", te: "కథని మొదలుపెట్టి, ముందుకు నడిపే మాటలు" },
      items: [
        {
          form: "Once upon a time,",
          useFor: { en: "Start a folk tale, the way storytellers do.", te: "కథ చెప్పేవాళ్ళు చేసినట్టే జానపద కథ మొదలుపెట్టడానికి." },
          example: { en: "Once upon a time, there was a poor farmer in a village.", te: "అనగనగా ఒక ఊళ్ళో ఒక పేద రైతు ఉండేవారు." },
        },
        {
          form: "Long ago,",
          useFor: { en: "Start a tale or a true story from old times.", te: "పాత కాలం నాటి కథ గానీ, నిజంగా జరిగింది గానీ మొదలుపెట్టడానికి." },
          example: { en: "Long ago, there was a king called Krishnadevaraya.", te: "అనగనగా కృష్ణదేవరాయలు అనే ఒక రాజు ఉండేవారు." },
        },
        {
          form: "One day,",
          useFor: { en: "Move from the scene to the action.", te: "సన్నివేశం నుంచి అసలు సంఘటనకి వెళ్ళడానికి." },
          example: { en: "One day, a letter came from a faraway kingdom.", te: "ఒక రోజు దూర రాజ్యం నుంచి ఒక ఉత్తరం వచ్చింది." },
        },
        {
          form: "while + was -ing",
          useFor: { en: "The longer action going on when something happened.", te: "ఏదో జరిగినప్పుడు అప్పటికే జరుగుతూ ఉన్న పని." },
          example: { en: "While the king was eating, a guard ran in.", te: "రాజు గారు భోజనం చేస్తుండగా, ఒక కాపలాదారు పరిగెత్తుకుంటూ వచ్చారు." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "article",
      wrong: "Long ago, there was king called Krishnadevaraya.",
      right: "Long ago, there was a king called Krishnadevaraya.",
      why: {
        en: "A king we hear about for the first time takes a, just as Telugu says ఒక రాజు.",
        te: "కథలో మొదటిసారి వచ్చే రాజుకి ముందు a కావాలి; తెలుగులో 'ఒక రాజు' అన్నట్టే.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "state-ing",
      wrong: "The king was having many wise ministers.",
      right: "The king had many wise ministers.",
      why: {
        en: "Have for owning something is a state, not an action, so it never takes -ing.",
        te: "ఏదైనా ఉండటం అనే అర్థంలో have ఒక స్థితి, పని కాదు; అందుకే దానికి -ing రాదు.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: { en: "Which is the best way to begin a folk tale?", te: "జానపద కథని మొదలుపెట్టడానికి ఏది సరైనది?" },
      options: [
        "Once upon a time, there was a clever poet.",
        "Before many years, there was a clever poet.",
        "Once upon a time, there is a clever poet.",
      ],
      answer: 0,
      why: {
        en: "Tales open with Once upon a time and stay in the past. Telugu ఎన్నో ఏళ్ళ క్రితం is many years ago, not before many years.",
        te: "కథలు Once upon a time తో మొదలై past లోనే సాగుతాయి; 'ఎన్నో ఏళ్ళ క్రితం' అంటే many years ago, before many years కాదు.",
      },
    },
    {
      id: "p2",
      type: "passage",
      kind: "notice",
      heading: "Storytelling Hour, Town Library, Guntur",
      lines: [
        "Dear friends,",
        "Our storytelling hour starts again this Saturday at 4 pm.",
        "This month, we are telling the stories of Tenali Ramakrishna.",
        "Members of our senior citizens' reading club will tell the stories in English and Telugu.",
        "Each story takes about ten minutes.",
        "Children and adults are both welcome.",
        "Entry is free. Please come ten minutes early to get a seat.",
        "Would you like to tell a story? Please give your name at the front desk by Thursday.",
        "Librarian, Town Library",
      ],
      questions: [
        {
          prompt: { en: "When does the storytelling hour start?", te: "కథల గంట ఎప్పుడు మొదలవుతుంది?" },
          options: ["This Saturday at 4 pm", "This Thursday at 4 pm", "This Saturday at 10 am"],
          answer: 0,
          why: {
            en: "The second line gives both the day and the time of the first session.",
            te: "రెండో లైన్‌లో మొదటి కార్యక్రమం రోజు, టైమ్ రెండూ ఉన్నాయి.",
          },
        },
        {
          prompt: { en: "Who will tell the stories?", te: "కథలు ఎవరు చెప్తారు?" },
          options: ["Members of the senior citizens' reading club", "The librarian", "Children from a school"],
          answer: 0,
          why: {
            en: "The fourth line says older people from the club will tell them in two languages.",
            te: "నాలుగో లైన్ ప్రకారం క్లబ్‌లోని పెద్దవాళ్ళు రెండు భాషల్లో చెప్తారు.",
          },
        },
        {
          prompt: { en: "What should you do if you want to tell a story?", te: "మీరు కథ చెప్పాలనుకుంటే ఏం చేయాలి?" },
          options: ["Give your name at the front desk", "Come at 4 pm on Thursday", "Pay a fee at the front desk"],
          answer: 0,
          why: {
            en: "The eighth line asks storytellers to register at the desk before Friday.",
            te: "ఎనిమిదో లైన్ ప్రకారం కథ చెప్పేవాళ్ళు శుక్రవారం లోపు డెస్క్ దగ్గర పేరు ఇవ్వాలి.",
          },
        },
      ],
    },
    {
      id: "p3",
      type: "fillBlank",
      sentence: "One day, while the king ___ in his garden, a farmer came to see him.",
      te: "ఒక రోజు రాజు గారు తోటలో నడుస్తుండగా, ఒక రైతు ఆయన్ని చూడటానికి వచ్చారు.",
      options: ["was walking", "is walking", "were walking"],
      answer: 0,
      why: {
        en: "The longer action in a past tale takes was with -ing, and one king takes was, not were.",
        te: "పాత కథలో జరుగుతూ ఉన్న పనికి was + -ing; ఒక్క రాజు కాబట్టి was, were కాదు.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "question",
      sentence: "The king asked the farmer, Why you are so sad?",
      wrongIndex: 6,
      fix: "The king asked the farmer, Why are you so sad?",
      why: {
        en: "In a question, are comes before you; Telugu keeps the order of a plain sentence.",
        te: "ప్రశ్నలో are ముందు, you తర్వాత వస్తాయి; తెలుగులో మామూలు వాక్యం క్రమమే ఉంటుంది కాబట్టి ఈ తప్పు వస్తుంది.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "article",
      situation: {
        en: "At the library, the listeners want a story about a king. Begin the tale.",
        te: "లైబ్రరీలో వినేవాళ్ళు ఒక రాజు కథ కావాలంటున్నారు. కథ మొదలుపెట్టండి.",
      },
      expected: ["Once upon a time, there was a king.", "Long ago, there was a king.", "Once upon a time, there was a kind king."],
      options: ["Once upon a time, there was a king.", "Once upon a time, there was the king.", "Once upon a time, a king is there."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "be",
      situation: {
        en: "In your tale, the king was sitting in his court. Then a stranger came in. Say both in one sentence.",
        te: "మీ కథలో రాజు గారు సభలో కూర్చుని ఉన్నారు. అప్పుడు ఒక కొత్త మనిషి వచ్చారు. రెండూ ఒకే వాక్యంలో చెప్పండి.",
      },
      expected: [
        "While the king was sitting in his court, a stranger came in.",
        "The king was sitting in his court when a stranger came in.",
        "While the king was sitting in his court, a stranger arrived.",
      ],
      options: [
        "While the king was sitting in his court, a stranger came in.",
        "While the king sitting in his court, a stranger came in.",
        "While the king is sitting in his court, a stranger came in.",
      ],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "The storytelling hour", te: "కథల గంట" },
    scene: {
      en: "It is Saturday at the town library. Anitha, the librarian, calls you up to tell the first story.",
      te: "శనివారం, ఊరి లైబ్రరీ. మొదటి కథ చెప్పడానికి లైబ్రేరియన్ అనిత గారు మిమ్మల్ని ముందుకు పిలిచారు.",
    },
    partner: { en: "Anitha (the librarian)", te: "అనిత (లైబ్రేరియన్)" },
    skills: [
      { id: "tale", label: { en: "Opening a tale", te: "కథ మొదలుపెట్టడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Good evening, everyone. Our first storyteller is from the reading club. Please come up!",
        te: "అందరికీ నమస్కారం. మన మొదటి కథకులు రీడింగ్ క్లబ్ నుంచి వచ్చారు. రండి, ముందుకు రండి!",
        hint: { en: "Greet everyone, and tell them your name.", te: "అందరికీ నమస్కారం చెప్పి, మీ పేరు చెప్పండి." },
        replies: [
          { say: "Good evening, everyone. I'm Kiran, and I'm happy to be here.", good: true, skill: "polite" },
          { say: "Good evening, everyone. Myself Kiran, and I'm happy to be here.", good: false, skill: "polite", fixIt: "indian-english" },
        ],
      },
      {
        partner: "Welcome! Which story will you tell us today?",
        te: "స్వాగతం! ఈ రోజు మాకు ఏ కథ చెప్తారు?",
        hint: { en: "Say it is a Tenali Ramakrishna story, and ask if everyone knows him.", te: "తెనాలి రామకృష్ణ కథ అని చెప్పి, అందరికీ ఆయన తెలుసా అని అడగండి." },
        replies: [
          { say: "A Tenali Ramakrishna story. Do you all know Tenali Ramakrishna?", good: true, skill: "tale" },
          { say: "A Tenali Ramakrishna story. You all are knowing Tenali Ramakrishna?", good: false, skill: "tale", fixIt: "state-ing" },
        ],
      },
      {
        partner: "Yes, they love his stories! Please begin.",
        te: "అవును, ఆయన కథలంటే అందరికీ చాలా ఇష్టం! మొదలుపెట్టండి.",
        hint: { en: "Open the tale the way storytellers do, with the king's name.", te: "కథ చెప్పేవాళ్ళ పద్ధతిలో, రాజు గారి పేరుతో కథ మొదలుపెట్టండి." },
        replies: [
          { say: "Long ago, there was a king called Krishnadevaraya.", good: true, skill: "tale" },
          { say: "Long ago, there is a king called Krishnadevaraya.", good: false, skill: "tale" },
          {
            say: "Okay, but first tell the children to keep quiet. They are too noisy.",
            good: false,
            skill: "polite",
            react: { en: "They are just excited. Don't worry, they will listen.", te: "వాళ్ళు ఉత్సాహంగా ఉన్నారు, అంతే. కంగారు పడకండి, వింటారు." },
          },
        ],
      },
      {
        partner: "What a lovely story! Thank you so much.",
        te: "ఎంత మంచి కథ! చాలా థాంక్స్ అండీ.",
        hint: { en: "Thank her, and invite everyone to come back next week.", te: "ఆవిడకి థాంక్స్ చెప్పి, వచ్చే వారం మళ్ళీ రమ్మని అందరినీ పిలవండి." },
        replies: [
          { say: "Thank you for having me. Please come again next Saturday for another story!", good: true, skill: "polite" },
          { say: "Thank you for having me. Please come again on next Saturday for another story!", good: false, skill: "polite", fixIt: "preposition" },
        ],
      },
    ],
  },
};
