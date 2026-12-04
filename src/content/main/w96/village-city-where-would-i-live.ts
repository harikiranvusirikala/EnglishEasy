import type { Lesson } from "../../types";

/** Week 96, Day 5 (CURRICULUM §6): weighing both sides and deciding, with the second conditional — If I had the choice, I'd live in a small town near a big city. */
export const day: Lesson = {
  id: "village-city-where-would-i-live",
  kind: "lesson",
  title: { en: "Where Would I Live?", te: "ఎక్కడ ఉంటే బాగుంటుంది?" },
  subtitle: "weighing both sides: If I had the choice, I'd …",
  summary: {
    en: "Weigh both sides, then decide: If I had the choice, I'd live in a small town near a big city.",
    te: "రెండు వైపులూ బేరీజు వేసి నిర్ణయం చెప్పడం నేర్చుకుందాం: If I had the choice, I'd live in a small town near a big city.",
  },
  seo: {
    title: "Weighing Pros and Cons in English for Telugu Speakers",
    description:
      "Say If I had the choice, I'd live in a small town near a big city. Simple lessons for Telugu speakers on weighing both sides of a choice.",
  },
  pattern: [
    { text: "If I had the choice,", role: "when" },
    { text: "I'd live", role: "action" },
    { text: "in a small town", role: "what" },
    { text: "near a big city.", role: "what" },
  ],
  core: [
    { en: "If I had the choice, I'd live in a small town near a big city.", te: "నాకు ఎంచుకునే అవకాశం ఉంటే, పెద్ద సిటీకి దగ్గర్లో ఉన్న చిన్న టౌన్‌లో ఉంటాను.", extra: ["have"] },
    { en: "The city has better hospitals; therefore, many retired people move there.", te: "సిటీలో మంచి ఆసుపత్రులు ఉంటాయి; అందుకే రిటైర్ అయిన చాలా మంది అక్కడికి వెళ్తారు.", extra: ["more"] },
    { en: "A small town gives you the best of both worlds.", te: "చిన్న టౌన్‌లో రెండు వైపుల మంచీ దొరుకుతుంది.", extra: ["give"] },
    { en: "Village life is cheaper and healthier. However, it can be lonely.", te: "పల్లెటూరి జీవితం చవక, ఆరోగ్యానికి మంచిది. అయితే, ఒంటరిగా అనిపించొచ్చు.", extra: ["more"] },
    { en: "If I lived in the village, I'd miss my friends here.", te: "నేను ఊర్లో ఉంటే, ఇక్కడి నా స్నేహితులని miss అవుతాను.", extra: ["will"] },
    { en: "Let's weigh up the pros and cons before we decide.", te: "నిర్ణయం తీసుకునే ముందు లాభనష్టాలు బేరీజు వేద్దాం." },
    { en: "Although the city is costly, I'd stay here for the good hospitals.", te: "సిటీ ఖరీదైనా, మంచి ఆసుపత్రుల కోసం ఇక్కడే ఉంటాను." },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Ask a friend or neighbour: village or city? Listen, then give your own choice with If I had the choice, I'd …",
    te: "ఒక స్నేహితులని గానీ పక్కింటివారిని గానీ అడగండి: పల్లెటూరా, సిటీనా? విని, If I had the choice, I'd … తో మీ ఎంపిక చెప్పండి.",
  },
  words: [
    { en: "pros and cons", te: "లాభనష్టాలు, మంచీ చెడూ" },
    { en: "small town", te: "చిన్న పట్టణం, టౌన్" },
    { en: "best of both worlds", te: "రెండు వైపుల మంచీ" },
    { en: "weigh up", te: "బేరీజు వేయడం, ఆలోచించి చూడటం" },
    { en: "debate", te: "చర్చ, వాదన" },
  ],
  grammar: ["conditionals", "connectors", "comparatives-superlatives"],
  topics: ["home", "health", "people"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Weigh both sides, then decide", te: "రెండు వైపులూ చూసి, నిర్ణయం" },
      body: {
        en: "First give one side and then the other, with however or although. Then decide with If I had the choice, I'd … The past had shows it's imagined.",
        te: "ముందు రెండు వైపులూ however, although తో చెప్పండి. తర్వాత If I had the choice, I'd … తో నిర్ణయం చెప్పండి; had ఇది ఊహ అని చూపిస్తుంది.",
      },
      bridge: {
        te: ["నాకు అవకాశం ఉంటే,", "ఉంటాను", "చిన్న టౌన్‌లో", "పెద్ద సిటీ దగ్గర"],
        en: [
          { text: "If I had the choice,", role: "when" },
          { text: "I'd live", role: "action" },
          { text: "in a small town", role: "what" },
          { text: "near a big city.", role: "what" },
        ],
      },
      examples: [
        { en: "If I had the choice, I'd live in a small town near a big city.", te: "నాకు ఎంచుకునే అవకాశం ఉంటే, పెద్ద సిటీకి దగ్గర్లో ఉన్న చిన్న టౌన్‌లో ఉంటాను." },
        { en: "Village life is cheaper and healthier. However, it can be lonely.", te: "పల్లెటూరి జీవితం చవక, ఆరోగ్యానికి మంచిది. అయితే, ఒంటరిగా అనిపించొచ్చు." },
        { en: "Although the city is costly, I'd stay here for the good hospitals.", te: "సిటీ ఖరీదైనా, మంచి ఆసుపత్రుల కోసం ఇక్కడే ఉంటాను." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Words for weighing up", te: "బేరీజు వేసే మాటలు" },
      items: [
        {
          form: "However, …",
          useFor: { en: "To bring in the other side.", te: "రెండో వైపు చెప్పడానికి." },
          example: { en: "Village life is cheaper and healthier. However, it can be lonely.", te: "పల్లెటూరి జీవితం చవక, ఆరోగ్యానికి మంచిది. అయితే, ఒంటరిగా అనిపించొచ్చు." },
        },
        {
          form: "…; therefore, …",
          useFor: { en: "To give the result of a fact.", te: "ఒక విషయం వల్ల వచ్చే ఫలితం చెప్పడానికి." },
          example: {
            en: "The city has better hospitals; therefore, many retired people move there.",
            te: "సిటీలో మంచి ఆసుపత్రులు ఉంటాయి; అందుకే రిటైర్ అయిన చాలా మంది అక్కడికి వెళ్తారు.",
          },
        },
        {
          form: "If I had …, I'd …",
          useFor: { en: "To say what you would do in an imagined case.", te: "ఊహించుకుని, మీరు ఏం చేస్తారో చెప్పడానికి." },
          example: { en: "If I lived in the village, I'd miss my friends here.", te: "నేను ఊర్లో ఉంటే, ఇక్కడి నా స్నేహితులని miss అవుతాను." },
        },
        {
          form: "the best of both worlds",
          useFor: { en: "When one choice gives you the good of both sides.", te: "ఒకే ఎంపికలో రెండు వైపుల మంచీ దొరికినప్పుడు." },
          example: { en: "A small town gives you the best of both worlds.", te: "చిన్న టౌన్‌లో రెండు వైపుల మంచీ దొరుకుతుంది." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      wrong: "If I have the choice, I'd live in a small town.",
      right: "If I had the choice, I'd live in a small town.",
      why: {
        en: "With I'd, the if part takes the past: had, not have, because the choice is only imagined.",
        te: "I'd ఉన్నప్పుడు if భాగంలో past రావాలి: have కాదు, had; ఎందుకంటే ఇది ఊహ మాత్రమే.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "plural",
      wrong: "Many retired peoples move to the city.",
      right: "Many retired people move to the city.",
      why: {
        en: "People already means more than one person, so it never takes s.",
        te: "people అంటేనే చాలా మంది, అందుకే దానికి s రాదు.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "he-she-s",
      prompt: {
        en: "At the club, Krishna wants a quiet life. Tell the others what he prefers.",
        te: "club లో కృష్ణ గారు ప్రశాంతమైన జీవితం కోరుకుంటున్నారు. ఆయనకి ఏది ఇష్టమో మిగతావాళ్ళకి చెప్పండి.",
      },
      options: [
        "Krishna prefers village life, although it's far from hospitals.",
        "Krishna prefer village life, although it's far from hospitals.",
        "Krishna prefers village life, although far from hospitals.",
      ],
      answer: 0,
      why: {
        en: "One man takes prefers with s, and although needs a full sentence with it's.",
        te: "ఒక్కరు కాబట్టి prefers లో s; although తర్వాత it's ఉన్న పూర్తి వాక్యం కావాలి.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "If I ___ the choice, I'd move closer to my friends.",
      te: "నాకు అవకాశం ఉంటే, నా స్నేహితులకి దగ్గరగా మారిపోతాను.",
      options: ["had", "have", "will have"],
      answer: 0,
      why: {
        en: "An imagined choice takes the past had with I'd, even though it's about now.",
        te: "ఊహించిన విషయానికి I'd తో past 'had' వాడతాం, ఇప్పటి గురించే అయినా.",
      },
    },
    {
      id: "p3",
      type: "passage",
      kind: "news",
      heading: "More Retired People Choose Small Towns",
      lines: [
        "Guntur, 12 March.",
        "Nowadays, more and more retired people are moving to small towns near big cities.",
        "A senior citizens' club in Guntur asked two hundred members where they would like to live.",
        "Most of them said village life is peaceful and cheaper.",
        "However, many villages don't have good hospitals or regular buses.",
        "Big cities have good doctors. However, rents are high and the traffic is heavy.",
        "Therefore, many members chose a small town as the best of both worlds.",
        "Venkat Rao, a retired teacher, moved from Hyderabad to Tenali last year.",
        "He says that, although he misses his old friends, he feels happier now.",
        "The big hospitals in Guntur are only forty minutes away by bus.",
      ],
      questions: [
        {
          prompt: { en: "What is the news about?", te: "ఈ వార్త దేని గురించి?" },
          options: ["Retired people moving to small towns", "A new hospital in Guntur", "Bus fares going up in Tenali"],
          answer: 0,
          why: {
            en: "The heading and the second line say where retired people are now choosing to live.",
            te: "హెడింగ్, రెండో లైన్ రిటైర్ అయినవాళ్ళు ఇప్పుడు ఎక్కడ ఉండటానికి ఇష్టపడుతున్నారో చెప్తాయి.",
          },
        },
        {
          prompt: { en: "What problem do many villages have?", te: "చాలా పల్లెటూర్లలో ఉన్న సమస్య ఏంటి?" },
          options: ["Few good hospitals and buses", "High rents", "Heavy traffic"],
          answer: 0,
          why: {
            en: "The fifth line starts with However and names two things villages often lack.",
            te: "ఐదో లైన్ However తో మొదలై, ఊర్లలో తరచూ లేని రెండు విషయాలు చెప్తుంది.",
          },
        },
        {
          prompt: { en: "Where did Venkat Rao move from?", te: "వెంకట్ రావు గారు ఎక్కడి నుంచి మారారు?" },
          options: ["Hyderabad", "Guntur", "Tenali"],
          answer: 0,
          why: {
            en: "The eighth line says he left the big city for a smaller town last year.",
            te: "ఎనిమిదో లైన్ ప్రకారం ఆయన పోయిన ఏడాది పెద్ద సిటీ వదిలి చిన్న టౌన్‌కి వచ్చారు.",
          },
        },
      ],
    },
    {
      id: "p4",
      type: "findMistake",
      sentence: "Village life is more cheaper and healthier than city life.",
      wrongIndex: 3,
      fix: "Village life is cheaper and healthier than city life.",
      why: {
        en: "Cheaper already means more cheap, so more before it is extra; Telugu ఇంకా makes us add it.",
        te: "cheaper లోనే 'ఇంకా' అనే అర్థం ఉంది, అందుకే ముందు more అక్కర్లేదు.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "question",
      situation: {
        en: "At the club, ask Geetha where she would live if she had the choice.",
        te: "club లో గీత గారిని, అవకాశం ఉంటే ఎక్కడ ఉంటారో అడగండి.",
      },
      expected: ["Where would you live if you had the choice?", "If you had the choice, where would you live?", "Where would you like to live?"],
      options: [
        "Where would you live if you had the choice?",
        "Where you would live if you had the choice?",
        "Where would you live if you have the choice?",
      ],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "plural",
      situation: {
        en: "Someone at the club asks: village or city? Say a small town near a city gives you both.",
        te: "club లో ఒకరు అడిగారు: పల్లెటూరా, సిటీనా? సిటీ దగ్గర చిన్న టౌన్‌లో రెండూ దొరుకుతాయని చెప్పండి.",
      },
      expected: [
        "A small town near a city gives you the best of both worlds.",
        "I'd choose a small town. It's the best of both worlds.",
        "A small town near a city is the best of both worlds.",
      ],
      options: [
        "A small town near a city gives you the best of both worlds.",
        "A small town near a city gives you the best of both world.",
        "A small town near a city give you the best of both worlds.",
      ],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Village or city? A friendly debate", te: "పల్లెటూరా, సిటీనా? స్నేహపూర్వక చర్చ" },
    scene: {
      en: "It is the Sunday debate at the senior citizens' club. Narayana speaks for village life, then turns to you.",
      te: "senior citizens' club లో ఆదివారం చర్చ జరుగుతోంది. నారాయణ గారు పల్లెటూరి జీవితం తరఫున మాట్లాడి, మీ వైపు తిరిగారు.",
    },
    partner: { en: "Narayana (a club member)", te: "నారాయణ (club సభ్యులు)" },
    voice: "b",
    skills: [
      { id: "weigh", label: { en: "Weighing both sides", te: "రెండు వైపులూ బేరీజు వేయడం" } },
      { id: "polite", label: { en: "Disagreeing kindly", te: "మర్యాదగా విభేదించడం" } },
    ],
    turns: [
      {
        partner: "I think village life is the best. The air is clean, and life is cheap.",
        te: "నా ఉద్దేశంలో పల్లెటూరి జీవితమే బెస్ట్. గాలి శుభ్రంగా ఉంటుంది, ఖర్చు తక్కువ.",
        hint: { en: "Agree with one point, then give the other side with however.", te: "ఒక విషయానికి ఒప్పుకుని, however తో రెండో వైపు చెప్పండి." },
        replies: [
          { say: "The air is clean, I agree. However, hospitals are far away.", good: true, skill: "weigh" },
          {
            say: "That's nonsense. Nobody wants to live in a village now.",
            good: false,
            skill: "polite",
            react: { en: "Nonsense? Many of us here grew up in villages!", te: "నాన్సెన్స్ ఆ? ఇక్కడ మనలో చాలా మంది పల్లెటూర్లలోనే పెరిగాం!" },
          },
        ],
      },
      {
        partner: "That's true. But most villages have a clinic now, don't they?",
        te: "నిజమే. కానీ ఇప్పుడు చాలా ఊర్లలో క్లినిక్ ఉంది కదా?",
        hint: { en: "Say yes, but serious cases need big hospitals. Give the result with therefore.", te: "అవును, కానీ పెద్ద జబ్బులకి పెద్ద ఆసుపత్రులు కావాలని చెప్పండి. therefore తో ఫలితం చెప్పండి." },
        replies: [
          { say: "Yes, but serious cases need big hospitals. Therefore, the city is safer.", good: true, skill: "weigh" },
          { say: "Yes, but serious cases need big hospitals. However, the city is safer.", good: false, skill: "weigh" },
        ],
      },
      {
        partner: "Fair enough. So where would you live, if you had the choice?",
        te: "సరే, ఒప్పుకుంటాను. మరి మీకు అవకాశం ఉంటే, ఎక్కడ ఉంటారు?",
        hint: { en: "Choose a small town near a big city, and say why.", te: "పెద్ద సిటీ దగ్గర చిన్న టౌన్ ఎంచుకుని, ఎందుకో చెప్పండి." },
        replies: [
          { say: "I'd live in a small town near a city. It's the best of both worlds.", good: true, skill: "weigh" },
          { say: "I will live in a small town near a city. It's the best of both worlds.", good: false, skill: "weigh" },
        ],
      },
      {
        partner: "That's a wise answer! Let's hear from the others too.",
        te: "తెలివైన జవాబు! మిగతావాళ్ళు ఏమంటారో కూడా విందాం.",
        hint: { en: "Thank him for the good debate.", te: "మంచి చర్చకి ఆయనకి థాంక్స్ చెప్పండి." },
        replies: [
          { say: "Thank you, Narayana. It was a really good debate.", good: true, skill: "polite" },
          { say: "Thanks. I always win these debates, you know.", good: false, skill: "polite" },
        ],
      },
    ],
  },
};
