import type { ConversationDay } from "../../types";

/** Week 95, Day 6 (CURRICULUM §6): Conversation Day — the morning paper at the library: a news story about the water shortage, and a calm chat about rising prices at the bus stop. */
export const day: ConversationDay = {
  id: "w95-conversation",
  kind: "conversation",
  title: { en: "The Morning Paper at the Library", te: "లైబ్రరీలో పొద్దున పేపర్" },
  summary: {
    en: "Use the whole week: talk about a news story with other readers at the library, give your view with a reason, and chat calmly about rising prices at the bus stop.",
    te: "ఈ వారం నేర్చుకున్నదంతా వాడండి: లైబ్రరీలో ఇతర రీడర్లతో ఒక వార్త గురించి మాట్లాడండి, కారణంతో మీ అభిప్రాయం చెప్పండి, బస్ స్టాప్‌లో పెరుగుతున్న ధరల గురించి నెమ్మదిగా మాట్లాడండి.",
  },
  topics: ["people", "neighbours", "money"],
  dialogue: {
    id: "d1",
    type: "dialogue",
    title: { en: "Two readers and one news story", te: "ఇద్దరు రీడర్లు, ఒక వార్త" },
    lines: [
      { speaker: { en: "Rani", te: "రాణి" }, voice: "a", en: "Good morning, Satish. Did you read about the old Raja Talkies?", te: "గుడ్ మార్నింగ్, సతీష్ గారూ. పాత రాజా టాకీస్ గురించి చదివారా?" },
      { speaker: { en: "Satish", te: "సతీష్" }, voice: "b", en: "Yes, it was on page three. They're going to make it a library.", te: "అవును, మూడో పేజీలో వచ్చింది. దాన్ని లైబ్రరీగా మారుస్తారట." },
      { speaker: { en: "Rani", te: "రాణి" }, voice: "a", en: "In my view, that's a wonderful idea. This room is far too small.", te: "నా ఉద్దేశంలో, అది చాలా మంచి ఆలోచన. ఈ గది మరీ చిన్నది." },
      { speaker: { en: "Satish", te: "సతీష్" }, voice: "b", en: "True, but on the other hand, it's far from the bus stand.", te: "నిజమే, కానీ మరోవైపు, అది బస్ స్టాండ్‌కి దూరం." },
      { speaker: { en: "Rani", te: "రాణి" }, voice: "a", en: "That's a fair point. What do people in your street say?", te: "అది సరైన మాటే. మీ వీధిలో వాళ్ళు ఏమంటున్నారు?" },
      { speaker: { en: "Satish", te: "సతీష్" }, voice: "b", en: "Most people agree it's a good use of the old building.", te: "పాత భవనాన్ని ఇలా వాడటం మంచిదని చాలామంది ఒప్పుకుంటున్నారు." },
      { speaker: { en: "Rani", te: "రాణి" }, voice: "a", en: "My friend says the work has already started. Is that true?", te: "పని అప్పుడే మొదలైందని మా స్నేహితురాలు అంటున్నారు. అది నిజమేనా?" },
      { speaker: { en: "Satish", te: "సతీష్" }, voice: "b", en: "I'm not sure. The paper said it would start in June.", te: "నాకు ఖచ్చితంగా తెలీదు. జూన్‌లో మొదలవుతుందని పేపర్‌లో రాశారు." },
      { speaker: { en: "Rani", te: "రాణి" }, voice: "a", en: "Then let's ask the librarian. She always knows the facts.", te: "అయితే లైబ్రేరియన్ గారిని అడుగుదాం. ఆవిడకి ఎప్పుడూ అసలు విషయాలు తెలుస్తాయి." },
      { speaker: { en: "Satish", te: "సతీష్" }, voice: "b", en: "Good idea. But first, let's finish today's paper!", te: "మంచి ఆలోచన. కానీ ముందు ఈ రోజు పేపర్ పూర్తి చేద్దాం!" },
    ],
    questions: [
      {
        prompt: { en: "What are they talking about?", te: "వీళ్ళు దేని గురించి మాట్లాడుకుంటున్నారు?" },
        options: ["A plan for a new library", "A new film at the cinema", "A new bus route"],
        answer: 0,
      },
      {
        prompt: { en: "Where was the news in the paper?", te: "ఆ వార్త పేపర్‌లో ఎక్కడ వచ్చింది?" },
        options: ["On page three", "On the front page", "On the last page"],
        answer: 0,
      },
      {
        prompt: { en: "What problem does Satish see?", te: "సతీష్ గారికి కనిపిస్తున్న సమస్య ఏంటి?" },
        options: ["It's far from the bus stand.", "The building is too small.", "The work is too costly."],
        answer: 0,
      },
      {
        prompt: { en: "When will the work start, according to the paper?", te: "పేపర్ ప్రకారం పని ఎప్పుడు మొదలవుతుంది?" },
        options: ["In June", "Next week", "It has already started."],
        answer: 0,
      },
    ],
  },
  situations: [
    {
      id: "s1",
      type: "situation",
      fixIt: "preposition",
      situation: {
        en: "Two readers start to argue loudly about a news story. Suggest calmly that you all talk about it outside.",
        te: "ఇద్దరు రీడర్లు ఒక వార్త గురించి గట్టిగా వాదించుకుంటున్నారు. బయటికి వెళ్ళి మాట్లాడుకుందామని నెమ్మదిగా చెప్పండి.",
      },
      expected: ["Shall we discuss it outside?", "Shall we discuss it outside, please?", "Can we talk about it outside?"],
      options: ["Shall we discuss it outside?", "Shall we discuss about it outside?", "Stop shouting, both of you!"],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "be",
      situation: {
        en: "A reader asks: Is the water shortage news true? You read it in today's paper. Say yes, and where you read it.",
        te: "ఒక రీడర్ Is the water shortage news true? అని అడిగారు. ఈ రోజు పేపర్‌లో మీరు చదివారు. అవును అని, ఎక్కడ చదివారో చెప్పండి.",
      },
      expected: ["Yes, it's true. It was in today's paper.", "Yes, I read it in today's paper.", "Yes, it's in today's paper."],
      options: ["Yes, it's true. It was in today's paper.", "Yes, it true. It was in today's paper.", "Yes, it's true. It was in today paper."],
      answer: 0,
    },
    {
      id: "s3",
      type: "situation",
      fixIt: "indian-english",
      situation: {
        en: "At the bus stop, someone says prices have gone up a lot. Give your own view politely.",
        te: "బస్ స్టాప్‌లో ఒకరు ధరలు బాగా పెరిగాయని అంటున్నారు. మీ అభిప్రాయం మర్యాదగా చెప్పండి.",
      },
      expected: ["In my view, prices have gone up too fast.", "I agree. Prices have gone up a lot.", "Yes, in my view, everything costs more now."],
      options: ["In my view, prices have gone up too fast.", "According to me, prices have gone up too fast.", "In my view, prices have went up too fast."],
      answer: 0,
    },
  ],
  roleplays: [
    {
      id: "r1",
      type: "roleplay",
      title: { en: "The water shortage story", te: "నీటి కొరత వార్త" },
      scene: {
        en: "At the library, Narayana is reading a news story about the water shortage in town. He shows it to you.",
        te: "లైబ్రరీలో నారాయణ గారు ఊరిలో నీటి కొరత గురించి ఒక వార్త చదువుతున్నారు. అది మీకు చూపించారు.",
      },
      partner: { en: "Narayana (a reader at the library)", te: "నారాయణ (లైబ్రరీలో రీడర్)" },
      voice: "b",
      skills: [
        { id: "news", label: { en: "News and views", te: "వార్తలు, అభిప్రాయాలు" } },
        { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
      ],
      turns: [
        {
          partner: "Look at this. According to the paper, the town lake is almost dry.",
          te: "ఇది చూడండి. పేపర్ ప్రకారం, ఊరి చెరువు దాదాపు ఎండిపోయింది.",
          hint: { en: "Show you're worried, and ask what else the paper says.", te: "మీకూ దిగులుగా ఉందని చూపించి, పేపర్‌లో ఇంకా ఏం రాశారో అడగండి." },
          replies: [
            { say: "That's worrying. What else does the paper say?", good: true, skill: "news" },
            { say: "That's worrying. What else the paper says?", good: false, skill: "news", fixIt: "question" },
          ],
        },
        {
          partner: "It says water will come only every other day from next week.",
          te: "వచ్చే వారం నుంచి రోజు విడిచి రోజు మాత్రమే నీళ్ళు వస్తాయని రాశారు.",
          hint: { en: "Give your view: everyone should use less water. Add a reason.", te: "మీ అభిప్రాయం చెప్పండి: అందరూ నీళ్ళు తక్కువగా వాడాలి. ఒక కారణం కూడా చెప్పండి." },
          replies: [
            { say: "In my view, we should all save water, because summer is long.", good: true, skill: "news" },
            {
              say: "Why are you telling me? I'm not the water board.",
              good: false,
              skill: "polite",
              react: { en: "Sorry, I just wanted to talk about it with someone.", te: "సారీ అండీ, ఎవరితోనైనా దీని గురించి మాట్లాడాలనిపించింది అంతే." },
            },
          ],
        },
        {
          partner: "True. But some people still wash their cars every day!",
          te: "నిజమే. కానీ కొంతమంది ఇప్పటికీ రోజూ కార్లు కడుగుతున్నారు!",
          hint: { en: "Say some people do that, while others are careful.", te: "కొంతమంది అలా చేస్తారని, ఇంకొంతమంది మాత్రం జాగ్రత్తగా ఉంటారని చెప్పండి." },
          replies: [
            { say: "Some do, while others are very careful with water.", good: true, skill: "news" },
            { say: "Some does, while others are very careful with water.", good: false, skill: "news" },
          ],
        },
        {
          partner: "Maybe our colony should talk about it at the next meeting.",
          te: "మన కాలనీ మీటింగ్‌లో దీని గురించి మాట్లాడాలేమో.",
          hint: { en: "Agree, and offer to bring the news item to the meeting.", te: "ఒప్పుకుని, ఆ వార్తని మీటింగ్‌కి తీసుకొస్తానని చెప్పండి." },
          replies: [
            { say: "Good idea. I'll bring this news item to the meeting.", good: true, skill: "news" },
            { say: "Good idea. We will discuss about it in the meeting.", good: false, skill: "news", fixIt: "preposition" },
          ],
        },
        {
          partner: "Thank you. See you at the meeting on Sunday, then.",
          te: "థాంక్యూ. అయితే ఆదివారం మీటింగ్‌లో కలుద్దాం.",
          hint: { en: "Say goodbye, and say you will come.", te: "బై చెప్పి, మీరు వస్తానని చెప్పండి." },
          replies: [
            { say: "Yes, see you on Sunday. I'll be there.", good: true, skill: "polite" },
            { say: "Yes, see you in Sunday. I'll be there.", good: false, skill: "polite", fixIt: "preposition" },
          ],
        },
      ],
    },
    {
      id: "r2",
      type: "roleplay",
      title: { en: "Prices at the bus stop", te: "బస్ స్టాప్‌లో ధరల ముచ్చట" },
      scene: {
        en: "You are waiting at the bus stop with a bag of vegetables. Fatima, who lives in your area, is waiting too.",
        te: "కూరగాయల సంచీతో బస్ స్టాప్‌లో ఎదురుచూస్తున్నారు. మీ ప్రాంతంలో ఉండే ఫాతిమా గారు కూడా అక్కడే ఉన్నారు.",
      },
      partner: { en: "Fatima (from your area)", te: "ఫాతిమా (మీ ప్రాంతంలో ఉండేవారు)" },
      skills: [
        { id: "views", label: { en: "Both sides", te: "రెండు వైపులు" } },
        { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
      ],
      turns: [
        {
          partner: "Hello! You've been to the market, haven't you? How were the prices?",
          te: "హలో! మార్కెట్‌కి వెళ్ళొచ్చారు కదా? ధరలు ఎలా ఉన్నాయి?",
          hint: { en: "Say they were high, and give one example.", te: "ఎక్కువగా ఉన్నాయని చెప్పి, ఒక ఉదాహరణ ఇవ్వండి." },
          replies: [
            { say: "Very high. Tomatoes cost 60 rupees a kilo today.", good: true, skill: "views" },
            { say: "Very high. Tomatoes are costing 60 rupees a kilo today.", good: false, skill: "views", fixIt: "state-ing" },
          ],
        },
        {
          partner: "That much! According to the news, prices will come down next month.",
          te: "అంత ధరా! వార్తల ప్రకారం, వచ్చే నెల ధరలు తగ్గుతాయట.",
          hint: { en: "Say you hope so, and compare prices with pensions.", te: "అలా జరగాలని కోరుకుంటున్నానని చెప్పి, ధరల్నీ పెన్షన్లనీ పోల్చి చెప్పండి." },
          replies: [
            { say: "I hope so. Prices go up, while pensions stay the same.", good: true, skill: "views" },
            { say: "I hope so. Prices are going up since last year.", good: false, skill: "views", fixIt: "duration" },
          ],
        },
        {
          partner: "That's true. My neighbour says it's because of the heavy rain.",
          te: "నిజమే. భారీ వర్షాల వల్లే అని మా పక్కింటావిడ అంటున్నారు.",
          hint: { en: "Agree that it is one reason, and add another side: transport costs more now.", te: "అది ఒక కారణమని ఒప్పుకుని, ఇంకో వైపు చెప్పండి: ఇప్పుడు రవాణా ఖర్చు పెరిగింది." },
          replies: [
            { say: "That's one reason. On the other hand, transport is costly now.", good: true, skill: "views" },
            {
              say: "Your neighbour knows nothing about prices.",
              good: false,
              skill: "polite",
              react: { en: "Well, she runs a vegetable stall, so she knows a little!", te: "అదేంటండీ, ఆవిడ కూరగాయల దుకాణం నడుపుతారు, కొంచెం తెలుసు!" },
            },
          ],
        },
        {
          partner: "Yes. Anyway, we can't do much. We just have to manage.",
          te: "అవును. ఏదేమైనా, మనం పెద్దగా ఏమీ చేయలేం. సర్దుకుపోవాలి అంతే.",
          hint: { en: "Suggest one way to save money on vegetables.", te: "కూరగాయల మీద డబ్బు ఆదా చేసే ఒక మార్గం చెప్పండి." },
          replies: [
            { say: "Buying from the Rythu Bazaar helps. It's cheaper there.", good: true, skill: "views" },
            { say: "Buying from the Rythu Bazaar helps. It's more cheaper there.", good: false, skill: "views" },
          ],
        },
        {
          partner: "Good idea! Oh, here's my bus. Nice talking to you!",
          te: "మంచి ఆలోచన! ఓ, నా బస్సు వచ్చింది. మీతో మాట్లాడటం బాగుంది!",
          hint: { en: "Say goodbye kindly, and wish her well.", te: "మర్యాదగా బై చెప్పి, ఆవిడ బాగుండాలని చెప్పండి." },
          replies: [
            { say: "Nice talking to you too. Take care!", good: true, skill: "polite" },
            { say: "Nice talking to you too. Take rest!", good: false, skill: "polite", fixIt: "indian-english" },
          ],
        },
      ],
    },
  ],
};
