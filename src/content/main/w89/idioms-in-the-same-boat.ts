import type { Lesson } from "../../types";

/** Week 89, Day 4 (CURRICULUM §6): idioms about people — We're all in the same boat with these power cuts. Let's keep in touch after the course. */
export const day: Lesson = {
  id: "idioms-in-the-same-boat",
  kind: "lesson",
  title: { en: "In the Same Boat", te: "మనందరిదీ ఒకటే పరిస్థితి" },
  subtitle: "in the same boat, break the ice, see eye to eye, keep in touch",
  summary: {
    en: "Talk about people with idioms: We're all in the same boat with these power cuts. Let's keep in touch after the course.",
    te: "మనుషుల గురించి idioms తో మాట్లాడదాం: We're all in the same boat with these power cuts. Let's keep in touch after the course.",
  },
  seo: {
    title: "Idioms About People in English for Telugu Speakers",
    description:
      "Learn in the same boat, break the ice, see eye to eye and keep in touch. Simple lessons for Telugu speakers on everyday English idioms.",
  },
  pattern: [
    { text: "We", role: "who" },
    { text: "are all", role: "action" },
    { text: "in the same boat.", role: "what" },
  ],
  core: [
    { en: "We're all in the same boat with these power cuts.", te: "ఈ కరెంట్ కోతలతో మనందరిదీ ఒకటే పరిస్థితి.", extra: ["is"] },
    { en: "Let's keep in touch after the course.", te: "కోర్సు అయిపోయాక కూడా టచ్‌లో ఉందాం.", extra: ["on"] },
    { en: "A cup of tea helps to break the ice.", te: "కొత్తవాళ్ళతో మాట కలపడానికి ఒక కప్పు టీ బాగా పనికొస్తుంది.", extra: ["breaks"] },
    { en: "My brother and I don't always see eye to eye.", te: "నాకూ మా అన్నయ్యకీ అన్ని విషయాల్లో అభిప్రాయాలు కలవవు.", extra: ["doesn't"] },
    { en: "Could you lend me a hand with these chairs?", te: "ఈ కుర్చీలు సర్దడానికి కొంచెం చేయి వేస్తారా?", extra: ["borrow"] },
    { en: "Before we start, let's make sure we're all on the same page.", te: "మొదలుపెట్టే ముందు, అందరికీ ఒకే అవగాహన ఉందో లేదో చూసుకుందాం." },
    { en: "We have been friends since the first yoga class.", te: "మొదటి yoga class నుంచీ మేము స్నేహితులం.", extra: ["are"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Break the ice with someone new today: a shopkeeper, a walker or a neighbour. Ask one friendly question.",
    te: "ఈ రోజు కొత్తవాళ్ళతో మాట కలపండి: ఒక షాపు వాళ్ళు, వాకర్, లేదా పక్కింటివాళ్ళు. ఒక స్నేహపూర్వక ప్రశ్న అడగండి.",
  },
  words: [
    { en: "in the same boat", te: "అందరిదీ ఒకటే పరిస్థితి" },
    { en: "break the ice", te: "కొత్తవాళ్ళతో మొదటి మాట కలపడం" },
    { en: "see eye to eye", te: "అభిప్రాయాలు కలవడం" },
    { en: "on the same page", te: "అందరికీ ఒకే అవగాహన" },
    { en: "lend a hand", te: "చేయి వేయడం, సాయం చేయడం" },
  ],
  grammar: ["idioms-collocations", "present-perfect", "can-could"],
  topics: ["people", "neighbours", "feelings"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Idioms about people", te: "మనుషుల గురించి idioms" },
      body: {
        en: "In the same boat means we all have the same problem. Break the ice means start talking with new people.",
        te: "In the same boat అంటే అందరిదీ ఒకటే సమస్య. Break the ice అంటే కొత్తవాళ్ళతో మొదటి మాట కలపడం.",
      },
      bridge: {
        te: ["ఈ కరెంట్ కోతలతో", "మనందరిదీ", "ఒకటే పరిస్థితి"],
        en: [
          { text: "We", role: "who" },
          { text: "are all", role: "action" },
          { text: "in the same boat.", role: "what" },
        ],
      },
      examples: [
        { en: "We're all in the same boat with these power cuts.", te: "ఈ కరెంట్ కోతలతో మనందరిదీ ఒకటే పరిస్థితి." },
        { en: "A cup of tea helps to break the ice.", te: "కొత్తవాళ్ళతో మాట కలపడానికి ఒక కప్పు టీ బాగా పనికొస్తుంది." },
        { en: "Let's keep in touch after the course.", te: "కోర్సు అయిపోయాక కూడా టచ్‌లో ఉందాం." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Which idiom for people?", te: "మనుషుల గురించి ఏ idiom?" },
      items: [
        {
          form: "in the same boat",
          useFor: { en: "We all have the same problem.", te: "అందరికీ ఒకే సమస్య ఉన్నప్పుడు." },
          example: { en: "We're all in the same boat with these power cuts.", te: "ఈ కరెంట్ కోతలతో మనందరిదీ ఒకటే పరిస్థితి." },
        },
        {
          form: "see eye to eye",
          useFor: { en: "Agree with someone; often with not.", te: "ఒకరితో ఏకీభవించడం; ఎక్కువగా not తో వాడతారు." },
          example: { en: "My brother and I don't always see eye to eye.", te: "నాకూ మా అన్నయ్యకీ అన్ని విషయాల్లో అభిప్రాయాలు కలవవు." },
        },
        {
          form: "on the same page",
          useFor: { en: "Everyone understands the plan in the same way.", te: "అందరికీ పని గురించి ఒకే అవగాహన ఉన్నప్పుడు." },
          example: { en: "Before we start, let's make sure we're all on the same page.", te: "మొదలుపెట్టే ముందు, అందరికీ ఒకే అవగాహన ఉందో లేదో చూసుకుందాం." },
        },
        {
          form: "lend a hand",
          useFor: { en: "Help with a job.", te: "ఒక పనిలో సాయం చేయడం." },
          example: { en: "Could you lend me a hand with these chairs?", te: "ఈ కుర్చీలు సర్దడానికి కొంచెం చేయి వేస్తారా?" },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "duration",
      wrong: "We are friends since the first yoga class.",
      right: "We have been friends since the first yoga class.",
      why: {
        en: "With since, a time up to now takes have been. Telugu uses the present here, so people say are.",
        te: "since తో ఇప్పటి వరకూ ఉన్న కాలానికి have been వాడాలి. తెలుగులో వర్తమానమే వాడతాం కాబట్టి are అనేస్తాం.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "indian-english",
      wrong: "Myself Kiran. I'm new to this class.",
      right: "I'm Kiran. I'm new to this class.",
      why: {
        en: "To give your name, start with I'm or My name is. Myself comes only after a verb, as in I did it myself.",
        te: "పేరు చెప్పడానికి I'm లేదా My name is తో మొదలుపెట్టాలి. myself verb తర్వాతే వస్తుంది, I did it myself లాగా.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "be",
      prompt: {
        en: "At the yoga class, a new member says the poses are hard for her. They are hard for you too.",
        te: "yoga class లో ఒక కొత్త సభ్యురాలు ఆసనాలు కష్టంగా ఉన్నాయని అన్నారు. మీకూ కష్టంగానే ఉన్నాయి.",
      },
      options: ["Don't worry, we're all in the same boat.", "Don't worry, we all in the same boat.", "Don't worry, we're all on cloud nine."],
      answer: 0,
      why: {
        en: "We needs are, here inside we're, though Telugu needs no such word. On cloud nine means very happy.",
        te: "we తో are కావాలి, ఇక్కడ we're లో ఉంది; తెలుగులో ఆ పదం అక్కర్లేదు. On cloud nine అంటే చాలా సంతోషం.",
      },
    },
    {
      id: "p2",
      type: "passage",
      kind: "notice",
      heading: "Sunrise Yoga Centre, Karimnagar",
      lines: [
        "Dear new members,",
        "Welcome to our morning yoga class!",
        "Classes are from 6 to 7 am, Monday to Saturday.",
        "Don't worry if the poses feel hard at first. We're all in the same boat in the first week.",
        "On Friday, we will have tea after class to break the ice.",
        "Please bring your own mat and a bottle of water.",
        "Keep your phone on silent during the class.",
        "Let's keep in touch on our WhatsApp group.",
        "Padma, Yoga Teacher",
      ],
      questions: [
        {
          prompt: { en: "Why is there tea on Friday?", te: "శుక్రవారం టీ ఎందుకు?" },
          options: ["To help new members get to know each other", "To celebrate a festival", "Because there is no class"],
          answer: 0,
          why: {
            en: "In the fifth line, break the ice is about new people starting to talk.",
            te: "ఐదో లైన్‌లో break the ice అంటే కొత్తవాళ్ళు మాటలు మొదలుపెట్టడం.",
          },
        },
        {
          prompt: { en: "What should new members bring?", te: "కొత్త సభ్యులు ఏం తీసుకురావాలి?" },
          options: ["A mat and a bottle of water", "A phone and a mat", "Tea and snacks"],
          answer: 0,
          why: {
            en: "The sixth line lists the two things to carry to class.",
            te: "ఆరో లైన్‌లో class కి తెచ్చుకోవాల్సిన రెండు వస్తువులు ఉన్నాయి.",
          },
        },
        {
          prompt: { en: "What does the teacher mean by in the same boat?", te: "in the same boat అని టీచర్ ఉద్దేశం ఏంటి?" },
          options: ["Everyone finds the first week hard", "The class goes on a boat trip", "Everyone must sit close together"],
          answer: 0,
          why: {
            en: "The idiom means everyone has the same problem, and here the problem is the hard poses.",
            te: "ఈ idiom అర్థం అందరికీ ఒకే సమస్య; ఇక్కడ ఆ సమస్య కష్టమైన ఆసనాలు.",
          },
        },
      ],
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "article",
      prompt: {
        en: "Your neighbour is carrying a heavy box up the stairs. Offer to help.",
        te: "పక్కింటాయన బరువైన బాక్స్ మెట్లు ఎక్కిస్తున్నారు. సాయం చేస్తానని అడగండి.",
      },
      options: ["Shall I lend you a hand?", "Shall I lend you hand?", "Shall I borrow you a hand?"],
      answer: 0,
      why: {
        en: "The idiom keeps a before hand. Lend means give, and borrow means take.",
        te: "ఈ idiom లో hand ముందు a ఉండాలి. lend అంటే ఇవ్వడం, borrow అంటే తీసుకోవడం.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "he-she-s",
      sentence: "Satish never see eye to eye with the colony secretary.",
      wrongIndex: 2,
      fix: "Satish never sees eye to eye with the colony secretary.",
      why: {
        en: "One person like Satish takes s on the verb, even after never.",
        te: "సతీష్ గారు ఒక్కరే, అందుకే never తర్వాత కూడా verb కి s వస్తుంది.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "question",
      situation: {
        en: "It is the first day of a class. Break the ice: ask the woman next to you where she lives.",
        te: "class లో మొదటి రోజు. మాట కలపడానికి పక్కనున్న ఆవిడని ఎక్కడ ఉంటారో అడగండి.",
      },
      expected: ["Hello! Where do you live?", "Where do you live?", "Do you live nearby?"],
      options: ["Hello! Where do you live?", "Hello! Where you live?", "Hello! Where are you live?"],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      situation: {
        en: "The course is ending. You want to stay friends with the people you met. Say so.",
        te: "కోర్సు అయిపోతోంది. అక్కడ కలిసినవాళ్ళతో స్నేహం కొనసాగాలని మీకు ఉంది. ఆ మాట చెప్పండి.",
      },
      expected: ["Let's keep in touch.", "Let's keep in touch after the course.", "Let's stay in touch."],
      options: ["Let's keep in touch.", "Let's keep in touching.", "Let's break the ice."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "First day at yoga", te: "yoga లో మొదటి రోజు" },
    scene: {
      en: "It is your first yoga class. A woman puts her mat next to yours and smiles.",
      te: "ఇది మీ మొదటి yoga class. ఒకావిడ తన mat మీ పక్కనే వేసి నవ్వారు.",
    },
    partner: { en: "Salma (a new member)", te: "సల్మా (కొత్త సభ్యురాలు)" },
    skills: [
      { id: "idioms", label: { en: "Idioms about people", te: "మనుషుల idioms" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Hello! Is this your first class too? I'm a bit nervous.",
        te: "హలో! మీకు కూడా ఇదే మొదటి class ఆ? నాకు కొంచెం భయంగా ఉంది.",
        hint: { en: "Say yes, and tell her you feel the same, with an idiom.", te: "అవును అని చెప్పి, మీకూ అలాగే ఉందని ఒక idiom తో చెప్పండి." },
        replies: [
          { say: "Yes, it is. Don't worry, we're all in the same boat.", good: true, skill: "idioms" },
          { say: "Yes, it is. Don't worry, we all in the same boat.", good: false, skill: "idioms", fixIt: "be" },
        ],
      },
      {
        partner: "That's a relief! I'm Salma. I live near the clock tower.",
        te: "హమ్మయ్య! నా పేరు సల్మా. clock tower దగ్గర ఉంటాను.",
        hint: { en: "Say you are happy to meet her, and give your name.", te: "కలవడం సంతోషమని చెప్పి, మీ పేరు చెప్పండి." },
        replies: [
          { say: "Nice to meet you, Salma. I'm Kiran.", good: true, skill: "polite" },
          { say: "Myself Kiran. Nice to meet you.", good: false, skill: "polite", fixIt: "indian-english" },
        ],
      },
      {
        partner: "The teacher says we'll have tea on Friday to break the ice.",
        te: "అందరూ కలిసిపోవడానికి శుక్రవారం టీ తాగుదామని టీచర్ చెప్పారు.",
        hint: { en: "Say it is a nice idea, and offer to help with the tea.", te: "మంచి ఆలోచన అని చెప్పి, టీ ఏర్పాట్లలో సాయం చేస్తానని చెప్పండి." },
        replies: [
          { say: "That's a nice idea. I can lend a hand with the tea.", good: true, skill: "idioms" },
          {
            say: "Tea? I only come here for yoga, not for chatting.",
            good: false,
            skill: "polite",
            react: { en: "Oh! It's just one cup, to make friends.", te: "అయ్యో! ఒక్క కప్పు టీ అంతే, స్నేహం కోసం." },
          },
        ],
      },
      {
        partner: "Lovely! Oh, the class is starting. Let's talk after.",
        te: "బాగుంది! ఓ, class మొదలవుతోంది. తర్వాత మాట్లాడుకుందాం.",
        hint: { en: "Agree, and say you want to stay friends after the course.", te: "ఒప్పుకుని, కోర్సు తర్వాత కూడా స్నేహం కొనసాగాలని చెప్పండి." },
        replies: [
          { say: "Sure. And let's keep in touch after the course!", good: true, skill: "idioms" },
          { say: "Sure. And let's keep in touching after the course!", good: false, skill: "idioms" },
        ],
      },
    ],
  },
};
