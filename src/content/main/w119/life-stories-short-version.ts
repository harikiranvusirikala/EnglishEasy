import type { Lesson } from "../../types";

/** Week 119, Day 4 (CURRICULUM §6): a short summary or the full story — To cut a long story short, we reached just in time. Let me tell you the whole story; it's quite funny. */
export const day: Lesson = {
  id: "life-stories-short-version",
  kind: "lesson",
  title: { en: "The Short Version", te: "క్లుప్తంగా చెప్పాలంటే" },
  subtitle: "To cut a long story short … · the whole story",
  summary: {
    en: "Choose the short version or the whole story: To cut a long story short, we reached just in time. Let me tell you the whole story.",
    te: "క్లుప్తంగానా, పూర్తిగానా ఎంచుకుని చెప్పండి: To cut a long story short, we reached just in time. Let me tell you the whole story.",
  },
  seo: {
    title: "Telling a Story Short or in Full in English for Telugu Speakers",
    description:
      "Say To cut a long story short and Let me tell you the whole story. Simple lessons for Telugu speakers on choosing what to tell.",
  },
  pattern: [
    { text: "To cut a long story short,", role: "when" },
    { text: "we", role: "who" },
    { text: "reached", role: "action" },
    { text: "just in time", role: "what" },
  ],
  core: [
    { en: "To cut a long story short, we reached just in time.", te: "క్లుప్తంగా చెప్పాలంటే, సరిగ్గా టైమ్‌కి చేరుకున్నాం.", extra: ["cutting"] },
    { en: "Let me tell you the whole story.", te: "మొత్తం కథ చెప్తాను, వినండి.", extra: ["say"] },
    { en: "Briefly, the bus broke down, but we still got there.", te: "క్లుప్తంగా: బస్సు దారిలో చెడిపోయింది, అయినా మేము అక్కడికి చేరుకున్నాం.", extra: ["break"] },
    { en: "I'll tell you the details later.", te: "వివరాలు తర్వాత చెప్తాను.", extra: ["detail"] },
    { en: "It's a long story, but it's quite funny.", te: "చెప్తే పెద్ద కథ అవుతుంది, కానీ భలే నవ్వొస్తుంది.", extra: ["fun"] },
    { en: "I'll leave out the boring parts.", te: "బోర్ కొట్టే భాగాలు వదిలేస్తాను.", extra: ["leaving"] },
    { en: "The short version is that everything ended well.", te: "మొత్తానికి అంతా బాగానే ముగిసింది.", extra: ["end"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Think of something that happened to you this month. Tell it to yourself in one sentence, starting with To cut a long story short.",
    te: "ఈ నెలలో మీకు జరిగిన ఒక సంఘటన గుర్తు చేసుకోండి. To cut a long story short తో మొదలుపెట్టి, ఒకే వాక్యంలో పైకి చెప్పండి.",
  },
  words: [
    { en: "to cut a long story short", te: "క్లుప్తంగా చెప్పాలంటే" },
    { en: "the whole story", te: "మొత్తం కథ, పూర్తి వివరాలు" },
    { en: "just in time", te: "సరిగ్గా టైమ్‌కి, ఆఖరి నిమిషంలో" },
    { en: "briefly", te: "క్లుప్తంగా, కొన్ని మాటల్లో" },
    { en: "leave out", te: "వదిలేయడం, చెప్పకుండా ఉండడం" },
  ],
  grammar: ["connectors", "past-simple", "phrasal-verbs"],
  topics: ["people", "travel", "time"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Short or full?", te: "క్లుప్తంగానా, పూర్తిగానా?" },
      body: {
        en: "If the listener is busy, give the short version with To cut a long story short. If they have time, say Let me tell you the whole story.",
        te: "వినేవారు బిజీగా ఉంటే To cut a long story short తో క్లుప్తంగా. తీరిక ఉంటే Let me tell you the whole story అనండి.",
      },
      bridge: {
        te: ["క్లుప్తంగా చెప్పాలంటే", "మేము", "సరిగ్గా టైమ్‌కి", "చేరుకున్నాం"],
        en: [
          { text: "To cut a long story short,", role: "when" },
          { text: "we", role: "who" },
          { text: "reached", role: "action" },
          { text: "just in time.", role: "what" },
        ],
      },
      examples: [
        { en: "To cut a long story short, we reached just in time.", te: "క్లుప్తంగా చెప్పాలంటే, సరిగ్గా టైమ్‌కి చేరుకున్నాం." },
        { en: "Let me tell you the whole story.", te: "మొత్తం కథ చెప్తాను, వినండి." },
        { en: "It's a long story, but it's quite funny.", te: "చెప్తే పెద్ద కథ అవుతుంది, కానీ భలే నవ్వొస్తుంది." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "How much to tell?", te: "ఎంత చెప్పాలి?" },
      items: [
        {
          form: "To cut a long story short, …",
          useFor: { en: "To jump to the end when the listener is busy.", te: "వినేవారు బిజీగా ఉంటే, నేరుగా ముగింపుకి రావడానికి." },
          example: { en: "To cut a long story short, we reached just in time.", te: "క్లుప్తంగా చెప్పాలంటే, సరిగ్గా టైమ్‌కి చేరుకున్నాం." },
        },
        {
          form: "Let me tell you the whole story.",
          useFor: { en: "When the listener has time and wants every detail.", te: "వినేవారికి తీరిక ఉండి, అన్ని వివరాలు కావాలనుకుంటే." },
          example: { en: "Let me tell you the whole story.", te: "మొత్తం కథ చెప్తాను, వినండి." },
        },
        {
          form: "Briefly, …",
          useFor: { en: "To give only the one or two main points.", te: "ముఖ్యమైన ఒకటి రెండు విషయాలే చెప్పడానికి." },
          example: { en: "Briefly, the bus broke down, but we still got there.", te: "క్లుప్తంగా: బస్సు దారిలో చెడిపోయింది, అయినా మేము అక్కడికి చేరుకున్నాం." },
        },
        {
          form: "I'll tell you the details later.",
          useFor: { en: "To save the full story for another time.", te: "పూర్తి కథని ఇంకోసారికి దాచిపెట్టడానికి." },
          example: { en: "I'll tell you the details later.", te: "వివరాలు తర్వాత చెప్తాను." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "indian-english",
      wrong: "I was out of station last week, so I missed the function.",
      right: "I was out of town last week, so I missed the function.",
      why: {
        en: "Out of station is old Indian office English; people everywhere understand out of town.",
        te: "out of station పాత ఆఫీస్ ఇంగ్లీష్; ఎక్కడివాళ్ళకైనా అర్థమయ్యేది out of town.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "question",
      wrong: "Then what you did?",
      right: "Then what did you do?",
      why: {
        en: "A past question needs did before you, and the verb goes back to do; Telugu order drops the did.",
        te: "గతం గురించి ప్రశ్నలో you ముందు did, verb మళ్ళీ do అవుతుంది; తెలుగు వరుసలో అడిగితే did పోతుంది.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "The shopkeeper is busy with customers, but he asks why you were away. Give the short version.",
        te: "షాపు ఆయన కస్టమర్లతో బిజీగా ఉన్నారు, అయినా మీరు ఎందుకు రాలేదని అడిగారు. క్లుప్తంగా చెప్పండి.",
      },
      options: [
        "To cut a long story short, my bus broke down.",
        "Let me tell you the whole story from the beginning.",
        "To cut the long story short, my bus broke down.",
      ],
      answer: 0,
      why: {
        en: "A busy listener needs the short version, and the fixed phrase says a long story, with a.",
        te: "బిజీగా ఉన్నవారికి క్లుప్తంగా చెప్పాలి; ఆ మాటలో a long story అనే ఉంటుంది, the కాదు.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      fixIt: "preposition",
      sentence: "It's a long story, so I'll leave ___ the boring parts.",
      te: "ఇది పెద్ద కథ, అందుకే బోర్ కొట్టే భాగాలు వదిలేస్తాను.",
      options: ["out", "off", "away"],
      answer: 0,
      why: {
        en: "Leave out means not to include something; off and away don't give that meaning.",
        te: "leave out అంటే ఏదైనా చేర్చకుండా వదిలేయడం; off, away కి ఆ అర్థం రాదు.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "he-she-s",
      prompt: {
        en: "Your friend Venkat tells long stories with every small detail. Say this kindly to a neighbour.",
        te: "మీ స్నేహితుడు వెంకట్ గారు ప్రతి చిన్న వివరంతో పెద్ద కథలు చెప్తారు. ఇది పక్కింటివారికి సరదాగా చెప్పండి.",
      },
      options: [
        "Venkat always tells the whole story, with every detail.",
        "Venkat always tell the whole story, with every detail.",
        "Venkat always tells whole story, with every detail.",
      ],
      answer: 0,
      why: {
        en: "One person in the present takes s on the verb, and whole story needs the before it.",
        te: "ఒక్కరి గురించి present లో verb కి s వస్తుంది; whole story ముందు the కావాలి.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      sentence: "To cut a long story short, we reach just in time.",
      wrongIndex: 7,
      fix: "To cut a long story short, we reached just in time.",
      why: {
        en: "The phrase only shortens the story; what happened still needs the past, reached.",
        te: "ఈ మాట కథని చిన్నది చేస్తుంది, అంతే; జరిగినదానికి ఇంకా past కావాలి, reached.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "preposition",
      situation: {
        en: "Your friend Venkat has time and asks about your trip. Offer to tell him everything.",
        te: "మీ స్నేహితుడు వెంకట్ గారికి తీరిక ఉంది, మీ ప్రయాణం గురించి అడిగారు. మొత్తం చెప్తానని అనండి.",
      },
      expected: ["Let me tell you the whole story.", "Sit down, let me tell you the whole story.", "It's a long story, but let me tell you."],
      options: ["Let me tell you the whole story.", "Let me tell to you the whole story.", "Let me say you the whole story."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "indian-english",
      situation: {
        en: "A neighbour asks where you were last week. You were away in Tirupati.",
        te: "పోయిన వారం ఎక్కడికి వెళ్ళారని పక్కింటివారు అడిగారు. మీరు తిరుపతి వెళ్ళారు.",
      },
      expected: ["I was out of town. I went to Tirupati.", "I was in Tirupati last week.", "I was out of town last week."],
      options: ["I was out of town. I went to Tirupati.", "I was out of station. I went to Tirupati.", "I was out of town. I gone to Tirupati."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "A busy shopkeeper", te: "బిజీగా ఉన్న షాపు ఆయన" },
    scene: {
      en: "You are back from a trip. Your kirana shop is full of customers, but Rahim, the shopkeeper, wants to know where you were.",
      te: "మీరు ప్రయాణం నుంచి తిరిగొచ్చారు. కిరాణా షాపు కస్టమర్లతో నిండి ఉంది, కానీ షాపు ఆయన రహీమ్ గారు మీరు ఎక్కడికి వెళ్ళారని అడుగుతున్నారు.",
    },
    partner: { en: "Rahim (the shopkeeper)", te: "రహీమ్ (షాపు ఆయన)" },
    voice: "b",
    skills: [
      { id: "short", label: { en: "The short version", te: "క్లుప్తంగా చెప్పడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Ah, you're back! I didn't see you all week. Where were you?",
        te: "ఆ, వచ్చేశారా! వారమంతా కనిపించలేదు. ఎక్కడికి వెళ్ళారు?",
        hint: { en: "Say you were away, and that something funny happened on the way.", te: "మీరు ఊళ్ళో లేరని, దారిలో ఒక సరదా సంఘటన జరిగిందని చెప్పండి." },
        replies: [
          { say: "I was out of town. Something funny happened on the way!", good: true, skill: "short" },
          { say: "I was out of station. Something funny happened on the way!", good: false, skill: "short", fixIt: "indian-english" },
        ],
      },
      {
        partner: "Oh? Tell me, but quickly. I have customers waiting.",
        te: "అవునా? చెప్పండి, కానీ త్వరగా. కస్టమర్లు ఎదురుచూస్తున్నారు.",
        hint: { en: "Give the short version: the bus broke down, but you arrived in time.", te: "క్లుప్తంగా చెప్పండి: బస్సు చెడిపోయింది, అయినా టైమ్‌కి చేరుకున్నారు." },
        replies: [
          { say: "To cut a long story short, the bus broke down, but we reached just in time.", good: true, skill: "short" },
          {
            say: "Let me tell you the whole story. It started at six in the morning.",
            good: false,
            skill: "polite",
            react: { en: "Sorry, I really don't have time right now!", te: "సారీ అండీ, ఇప్పుడు నిజంగా టైమ్ లేదు!" },
          },
        ],
      },
      {
        partner: "Ha! Lucky you. So you got there for the function?",
        te: "హ! మీ అదృష్టం. అయితే ఫంక్షన్‌కి అందుకున్నారన్నమాట?",
        hint: { en: "Say yes, and offer to tell him the rest another time.", te: "అవును అని చెప్పి, మిగతాది ఇంకోసారి చెప్తానని అనండి." },
        replies: [
          { say: "Yes, just in time! I'll tell you the details later.", good: true, skill: "short" },
          { say: "Yes, just in time! I'll tell you the detail later.", good: false, skill: "short", fixIt: "plural" },
        ],
      },
      {
        partner: "Please do, in the evening. Now, what can I get you?",
        te: "తప్పకుండా, సాయంత్రం చెప్పండి. ఇప్పుడు మీకు ఏం కావాలి?",
        hint: { en: "Ask politely for sugar and tea.", te: "చక్కెర, టీ పొడి మర్యాదగా అడగండి." },
        replies: [
          { say: "Half a kilo of sugar and a packet of tea, please.", good: true, skill: "polite" },
          { say: "Give half kilo sugar and tea packet.", good: false, skill: "polite", fixIt: "article" },
        ],
      },
    ],
  },
};
