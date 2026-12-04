import type { Lesson } from "../../types";

/** Week 103, Day 1 (CURRICULUM §6): openings and endings by the person — Dear Sir or Madam … Regards for an office; Hi … Take care for a friend. */
export const day: Lesson = {
  id: "formal-informal-hi-or-dear-sir",
  kind: "lesson",
  title: { en: "Hi or Dear Sir?", te: "హాయ్ ఆ, డియర్ సర్ ఆ?" },
  subtitle: "Dear Sir or Madam, Regards, Take care",
  summary: {
    en: "Learn how to start and end a message for an office or a friend: Dear Sir or Madam, I am writing about the electricity bill. Hi Padma, thanks for the photos!",
    te: "ఆఫీసుకి, స్నేహితులకి మెసేజ్ ఎలా మొదలుపెట్టాలో, ఎలా ముగించాలో నేర్చుకుందాం: Dear Sir or Madam, I am writing about the electricity bill. Hi Padma, thanks for the photos!",
  },
  seo: {
    title: "Formal and Informal Openings in English for Telugu Speakers",
    description:
      "Start with Dear Sir or Madam for an office and Hi for a friend; end with Regards or Take care. Simple lessons for Telugu speakers.",
  },
  pattern: [
    { text: "Dear Sir or Madam,", role: "who" },
    { text: "I am writing about", role: "action" },
    { text: "the electricity bill", role: "what" },
    { text: "for March.", role: "when" },
  ],
  core: [
    { en: "Dear Sir or Madam, I am writing about the electricity bill for March.", te: "సర్ లేదా మేడమ్ గారికి, మార్చి నెల కరెంట్ బిల్లు గురించి రాస్తున్నాను.", extra: ["of"] },
    { en: "Hi Padma, thanks for the photos. Take care!", te: "హాయ్ పద్మా, ఫోటోలు పంపినందుకు థాంక్స్. జాగ్రత్తగా ఉండండి!", extra: ["thank"] },
    { en: "Thank you for your help. Regards, Kiran.", te: "మీ సహాయానికి ధన్యవాదాలు. రిగార్డ్స్, కిరణ్.", extra: ["Love,"] },
    { en: "Hello Swapna, how are you? It's been a while!", te: "హలో స్వప్నా, ఎలా ఉన్నారు? కలిసి చాలా రోజులైంది!", extra: ["Dear"] },
    { en: "Dear Mr Prasad, thank you for your quick reply.", te: "ప్రసాద్ గారూ, వెంటనే జవాబు ఇచ్చినందుకు ధన్యవాదాలు.", extra: ["Madam,"] },
    { en: "I look forward to your reply. Yours sincerely, Kiran.", te: "మీ జవాబు కోసం ఎదురుచూస్తున్నాను. ఇట్లు, కిరణ్.", extra: ["faithfully,"] },
    { en: "See you at the function on Sunday. Bye for now!", te: "ఆదివారం function లో కలుద్దాం. ఉంటాను మరి!", extra: ["in"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Look at the last three messages you sent. For each one, say aloud how you would start and sign off: formal, with Dear and Regards, or informal, with Hi and Take care.",
    te: "మీరు పంపిన చివరి మూడు మెసేజ్‌లు చూడండి. ఒక్కోటి ఎలా మొదలుపెట్టి, ఎలా ముగిస్తారో పైకి చెప్పండి: ఫార్మల్‌గా Dear, Regards తోనా, మామూలుగా Hi, Take care తోనా.",
  },
  words: [
    { en: "formal", te: "ఫార్మల్, ఆఫీసు తీరులో" },
    { en: "informal", te: "మామూలుగా, స్నేహంగా" },
    { en: "Regards", te: "రిగార్డ్స్ (ఫార్మల్ మెసేజ్ చివర)" },
    { en: "Yours sincerely", te: "ఇట్లు (పేరు తెలిసినవారికి రాసే లెటర్ చివర)" },
    { en: "sign off", te: "మెసేజ్ ముగించడం" },
  ],
  grammar: ["politeness-softening", "present-continuous", "articles"],
  topics: ["offices", "phone", "people"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Start and end by the person", te: "మనిషిని బట్టి మొదలు, ముగింపు" },
      body: {
        en: "Every message has a start and an end. For an office or someone new, be formal: Dear and Regards. For a friend or a cousin, be informal: Hi and Take care.",
        te: "ప్రతి మెసేజ్‌కి ఒక మొదలు, ఒక ముగింపు ఉంటాయి. ఆఫీసుకి, కొత్తవారికి Dear, Regards; స్నేహితులకి, కజిన్స్‌కి Hi, Take care.",
      },
      bridge: {
        te: ["సర్ లేదా మేడమ్ గారికి,", "కరెంట్ బిల్లు", "గురించి రాస్తున్నాను", "మార్చి నెల"],
        en: [
          { text: "Dear Sir or Madam,", role: "who" },
          { text: "the electricity bill", role: "what" },
          { text: "I am writing about", role: "action" },
          { text: "for March.", role: "when" },
        ],
      },
      examples: [
        { en: "Dear Sir or Madam, I am writing about the electricity bill for March.", te: "సర్ లేదా మేడమ్ గారికి, మార్చి నెల కరెంట్ బిల్లు గురించి రాస్తున్నాను." },
        { en: "Hi Padma, thanks for the photos. Take care!", te: "హాయ్ పద్మా, ఫోటోలు పంపినందుకు థాంక్స్. జాగ్రత్తగా ఉండండి!" },
        { en: "Dear Mr Prasad, thank you for your quick reply.", te: "ప్రసాద్ గారూ, వెంటనే జవాబు ఇచ్చినందుకు ధన్యవాదాలు." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Which start, which end?", te: "ఏ మొదలు, ఏ ముగింపు?" },
      items: [
        {
          form: "Dear Sir or Madam … Yours faithfully",
          useFor: { en: "A letter to an office when you don't know the name.", te: "పేరు తెలీని ఆఫీసువారికి రాసే లెటర్." },
          example: { en: "Dear Sir or Madam, I am writing about my pension.", te: "సర్ లేదా మేడమ్ గారికి, నా పెన్షన్ గురించి రాస్తున్నాను." },
        },
        {
          form: "Dear Mr Prasad … Yours sincerely",
          useFor: { en: "A letter when you know the person's name.", te: "ఎవరికి రాస్తున్నారో వారి పేరు తెలిసినప్పుడు." },
          example: { en: "I look forward to your reply. Yours sincerely, Kiran.", te: "మీ జవాబు కోసం ఎదురుచూస్తున్నాను. ఇట్లు, కిరణ్." },
        },
        {
          form: "Regards",
          useFor: { en: "Emails and WhatsApp messages to an office or someone new.", te: "ఆఫీసుకి, కొత్తవారికి పంపే email, WhatsApp మెసేజ్‌లు." },
          example: { en: "Thank you for your help. Regards, Kiran.", te: "మీ సహాయానికి ధన్యవాదాలు. రిగార్డ్స్, కిరణ్." },
        },
        {
          form: "Hi … Take care",
          useFor: { en: "Friends, cousins and neighbours you know well.", te: "బాగా తెలిసిన స్నేహితులు, కజిన్స్, ఇరుగుపొరుగువారు." },
          example: { en: "Hi Padma, thanks for the photos. Take care!", te: "హాయ్ పద్మా, ఫోటోలు పంపినందుకు థాంక్స్. జాగ్రత్తగా ఉండండి!" },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "indian-english",
      wrong: "Dear Sir, myself Kiran from Guntur.",
      right: "Dear Sir, my name is Kiran, and I live in Guntur.",
      why: {
        en: "Myself is not a way to give your name, even in a formal letter. Use My name is.",
        te: "ఫార్మల్ లెటర్‌లో కూడా పేరు చెప్పడానికి myself వాడరు. My name is అని రాయండి.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      wrong: "Hi Padma, thanks for the photos. Yours faithfully, Kiran.",
      right: "Hi Padma, thanks for the photos. Take care, Kiran.",
      why: {
        en: "Yours faithfully is only for office letters; to a friend it sounds cold, like a bank writing.",
        te: "Yours faithfully ఆఫీసు లెటర్లకే; స్నేహితులకి రాస్తే బ్యాంక్ రాసినట్టు ముభావంగా ఉంటుంది.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "article",
      prompt: {
        en: "You are writing to your bank about your pension account. Choose the right first line.",
        te: "మీ పెన్షన్ అకౌంట్ గురించి బ్యాంక్‌కి రాస్తున్నారు. సరైన మొదటి లైన్ ఎంచుకోండి.",
      },
      options: [
        "Dear Sir or Madam, I am writing about my pension account.",
        "Dear Sir or Madam, I am writing about pension account.",
        "Dear Sir or Madam, I writing about my pension account.",
      ],
      answer: 0,
      why: {
        en: "One account needs my or the before it, and I needs am before writing; Telugu needs neither word.",
        te: "ఒక అకౌంట్ కాబట్టి ముందు my లేదా the కావాలి; I తర్వాత writing కి ముందు am కావాలి. తెలుగులో ఈ రెండూ ఉండవు.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "Dear Mr Prasad, thank you for your letter. Yours ___, Kiran.",
      te: "ప్రసాద్ గారూ, మీ లెటర్‌కి ధన్యవాదాలు. ఇట్లు, కిరణ్.",
      options: ["sincerely", "faithfully", "lovingly"],
      answer: 0,
      why: {
        en: "A letter that starts with the person's name ends with sincerely; faithfully goes with Dear Sir or Madam.",
        te: "పేరుతో మొదలయ్యే లెటర్ sincerely తో ముగుస్తుంది; faithfully అనేది Dear Sir or Madam తో వస్తుంది.",
      },
    },
    {
      id: "p3",
      type: "readIt",
      kind: "message",
      heading: "Kiran's two messages",
      lines: [
        "To the Branch Manager:",
        "Dear Sir or Madam, I am writing about my passbook. It has not been updated since May. Regards, Kiran",
        "To Padma:",
        "Hi Padma! Thanks for the photos. They are lovely! Take care, Kiran",
      ],
      prompt: { en: "Kiran wrote these two messages. Why does the second one start with Hi?", te: "కిరణ్ ఈ రెండు మెసేజ్‌లు రాశారు. రెండోది Hi తో ఎందుకు మొదలైంది?" },
      options: ["Padma is a friend.", "Padma works at the bank.", "Padma is a stranger."],
      answer: 0,
      why: {
        en: "Hi and Take care are for people you know well; the bank gets Dear and Regards.",
        te: "Hi, Take care బాగా తెలిసినవారికి; బ్యాంక్‌కి Dear, Regards వాడారు.",
      },
      say: "Hi Padma! Thanks for the photos. They are lovely! Take care, Kiran",
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "be",
      sentence: "Dear Sir or Madam, I writing about the water bill for April.",
      wrongIndex: 5,
      fix: "Dear Sir or Madam, I am writing about the water bill for April.",
      why: {
        en: "With I and an -ing verb, English needs am; Telugu రాస్తున్నాను has no separate word for it.",
        te: "I తర్వాత -ing verb ఉంటే am తప్పనిసరి; తెలుగు 'రాస్తున్నాను' లో అలాంటి వేరే పదం ఉండదు.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "indian-english",
      situation: {
        en: "You are emailing the gas agency about your booking. You don't know who will read it. Start the email.",
        te: "మీ గ్యాస్ బుకింగ్ గురించి gas agency కి email రాస్తున్నారు. ఎవరు చదువుతారో తెలీదు. email మొదలుపెట్టండి.",
      },
      expected: [
        "Dear Sir or Madam, I am writing about my gas booking.",
        "Dear Sir or Madam, I'm writing about my gas booking.",
        "Dear Sir or Madam, I am writing about my cylinder booking.",
      ],
      options: [
        "Dear Sir or Madam, I am writing about my gas booking.",
        "Hi dear, I am writing about my gas booking.",
        "Dear Sir or Madam, I am writing about gas booking of me.",
      ],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      situation: {
        en: "Your friend Imran sent you a birthday wish on WhatsApp. Thank him and end warmly.",
        te: "మీ స్నేహితుడు ఇమ్రాన్ గారు WhatsApp లో పుట్టినరోజు శుభాకాంక్షలు పంపారు. థాంక్స్ చెప్పి, ఆప్యాయంగా ముగించండి.",
      },
      expected: ["Thanks a lot, Imran! Take care.", "Thank you so much, Imran! Take care.", "Thanks, Imran! See you soon."],
      options: ["Thanks a lot, Imran! Take care.", "Dear Sir, thank you for your wishes. Regards.", "Thanks a lot, Imran! Yours faithfully."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Two messages, two styles", te: "రెండు మెసేజ్‌లు, రెండు తీర్లు" },
    scene: {
      en: "You have to send a message to your bank and one to your cousin Ramana. Your friend Usha sits with you to help.",
      te: "మీరు బ్యాంక్‌కి ఒక మెసేజ్, మీ కజిన్ రమణ గారికి ఒక మెసేజ్ పంపాలి. మీ స్నేహితురాలు ఉష గారు సాయం చేయడానికి పక్కన కూర్చున్నారు.",
    },
    partner: { en: "Usha (your friend)", te: "ఉష (మీ స్నేహితురాలు)" },
    skills: [
      { id: "tone", label: { en: "Choosing the tone", te: "సరైన తీరు ఎంచుకోవడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Hi! So, you have two messages to write. Who are they for?",
        te: "హాయ్! అయితే రెండు మెసేజ్‌లు రాయాలి. ఎవరికి?",
        hint: { en: "Say one is for the bank and one is for your cousin.", te: "ఒకటి బ్యాంక్‌కి, ఒకటి మీ కజిన్‌కి అని చెప్పండి." },
        replies: [
          { say: "One is for the bank, and one is for my cousin Ramana.", good: true, skill: "tone" },
          { say: "One is for bank, and one is for my cousin Ramana.", good: false, skill: "tone", fixIt: "article" },
        ],
      },
      {
        partner: "Okay. How will you start the message to the bank?",
        te: "సరే. బ్యాంక్ మెసేజ్ ఎలా మొదలుపెడతారు?",
        hint: { en: "Say the formal opening you will use, as you don't know the manager's name.", te: "మేనేజర్ పేరు తెలీదు కాబట్టి, మీరు వాడే ఫార్మల్ మొదలు చెప్పండి." },
        replies: [
          { say: "I'll start with Dear Sir or Madam.", good: true, skill: "tone" },
          { say: "I'll start with Hi dear.", good: false, skill: "tone", fixIt: "indian-english" },
        ],
      },
      {
        partner: "Good. And will you write Dear Sir to Ramana too?",
        te: "బాగుంది. మరి రమణ గారికి కూడా Dear Sir అని రాస్తారా?",
        hint: { en: "Say no: he is family, so a simple greeting is enough.", te: "లేదు అని చెప్పండి: ఆయన మన మనిషి, అందుకే మామూలు పలకరింపు చాలు." },
        replies: [
          { say: "No, he's my cousin. Just Hi Ramana is fine.", good: true, skill: "tone" },
          {
            say: "Do you think I'm stupid? Of course not!",
            good: false,
            skill: "polite",
            react: { en: "Okay, okay! I was only trying to help.", te: "సరే సరే! సాయం చేద్దామనే అడిగాను, అంతే." },
          },
        ],
      },
      {
        partner: "Perfect. You don't really need my help!",
        te: "అదిరింది. మీకు నా సాయం అసలు అక్కర్లేదు!",
        hint: { en: "Thank her warmly for sitting with you.", te: "పక్కన కూర్చుని సాయం చేసినందుకు ఆవిడకి ఆప్యాయంగా థాంక్స్ చెప్పండి." },
        replies: [
          { say: "Thanks so much, Usha. You made it easy for me.", good: true, skill: "polite" },
          { say: "Thanks so much, Usha. You made it easily for me.", good: false, skill: "polite" },
        ],
      },
    ],
  },
};
