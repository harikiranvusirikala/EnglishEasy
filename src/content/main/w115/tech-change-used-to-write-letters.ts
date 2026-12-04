import type { Lesson } from "../../types";

/** Week 115, Day 1 (CURRICULUM §6): used to for old ways, present simple for now — We used to write letters and wait weeks for a reply. */
export const day: Lesson = {
  id: "tech-change-used-to-write-letters",
  kind: "lesson",
  title: { en: "We Used to Write Letters", te: "ఉత్తరాలు రాసేవాళ్ళం" },
  subtitle: "We used to … Now we …",
  summary: {
    en: "Talk about the old ways and the new: We used to write letters and wait weeks for a reply. Now we send a voice message.",
    te: "పాత పద్ధతులు, కొత్త పద్ధతుల గురించి మాట్లాడదాం: We used to write letters and wait weeks for a reply. Now we send a voice message.",
  },
  seo: {
    title: "Old Ways and New Ways With Used To in English for Telugu Speakers",
    description:
      "Say We used to write letters and Now we send voice messages. Simple lessons for Telugu speakers on talking about how life has changed.",
  },
  pattern: [
    { text: "We", role: "who" },
    { text: "used to write", role: "action" },
    { text: "letters", role: "what" },
    { text: "in those days.", role: "when" },
  ],
  core: [
    { en: "We used to write letters and wait weeks for a reply.", te: "ఉత్తరాలు రాసి, జవాబు కోసం వారాల తరబడి ఎదురుచూసేవాళ్ళం.", extra: ["use"] },
    { en: "Now we send a voice message and get an answer in minutes.", te: "ఇప్పుడు voice message పంపితే, నిమిషాల్లో జవాబు వస్తుంది.", extra: ["sending"] },
    { en: "Our street used to have only one landline.", te: "మా వీధి మొత్తానికి ఒకే ఒక landline ఉండేది.", extra: ["was"] },
    { en: "Now almost everyone has a mobile phone.", te: "ఇప్పుడు దాదాపు అందరి దగ్గరా mobile phone ఉంది.", extra: ["having"] },
    { en: "A telegram used to mean urgent news.", te: "ఒకప్పుడు telegram వచ్చిందంటే ఏదో అర్జెంట్ వార్త అని అర్థం.", extra: ["means"] },
    { en: "My uncle used to send us a postcard every Sankranti.", te: "ప్రతి సంక్రాంతికి మా మామయ్య మాకు ఒక postcard పంపేవారు.", extra: ["sent"] },
    { en: "These days, I video call my cousin in Hyderabad every Sunday.", te: "ఈ మధ్య ప్రతి ఆదివారం హైదరాబాద్‌లో ఉన్న మా కజిన్‌కి video call చేస్తాను.", extra: ["am"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Tell someone younger one thing you used to do before mobile phones, and what you do now.",
    te: "mobile phones రాకముందు మీరు ఏం చేసేవారో ఒక విషయం, ఇప్పుడు ఏం చేస్తారో, మీకంటే చిన్నవాళ్ళెవరికైనా చెప్పండి.",
  },
  words: [
    { en: "postcard", te: "పోస్ట్ కార్డు" },
    { en: "inland letter", te: "ఇన్లాండ్ లెటర్ (మడిచి పంపే నీలం ఉత్తరం)" },
    { en: "telegram", te: "టెలిగ్రామ్, తంతి" },
    { en: "landline", te: "ఇంట్లో తీగతో ఉండే ఫోన్" },
    { en: "trunk call", te: "ట్రంక్ కాల్ (operator ద్వారా దూర ఊరికి చేసే కాల్)" },
  ],
  grammar: ["used-to-would", "present-simple"],
  topics: ["technology", "phone", "people"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Then: used to. Now: the plain verb.", te: "అప్పుడు used to, ఇప్పుడు మామూలు verb" },
      body: {
        en: "For something you did again and again in the past, but not now, say used to + verb. For what you do these days, use the plain verb: Now we send voice messages.",
        te: "ఒకప్పుడు అలవాటుగా చేసి, ఇప్పుడు చేయని పనికి used to + verb. ఈ రోజుల్లో చేసే పనికి మామూలు verb: Now we send voice messages.",
      },
      bridge: {
        te: ["మేము", "ఉత్తరాలు", "రాసేవాళ్ళం", "ఆ రోజుల్లో"],
        en: [
          { text: "We", role: "who" },
          { text: "used to write", role: "action" },
          { text: "letters", role: "what" },
          { text: "in those days.", role: "when" },
        ],
      },
      examples: [
        { en: "We used to write letters and wait weeks for a reply.", te: "ఉత్తరాలు రాసి, జవాబు కోసం వారాల తరబడి ఎదురుచూసేవాళ్ళం." },
        { en: "Now we send a voice message and get an answer in minutes.", te: "ఇప్పుడు voice message పంపితే, నిమిషాల్లో జవాబు వస్తుంది." },
        { en: "My uncle used to send us a postcard every Sankranti.", te: "ప్రతి సంక్రాంతికి మా మామయ్య మాకు ఒక postcard పంపేవారు." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Then or now?", te: "అప్పుడా, ఇప్పుడా?" },
      items: [
        {
          form: "used to + verb",
          useFor: { en: "A habit in the past that has stopped.", te: "ఒకప్పుడు ఉండి, ఇప్పుడు లేని అలవాటు." },
          example: { en: "Our street used to have only one landline.", te: "మా వీధి మొత్తానికి ఒకే ఒక landline ఉండేది." },
        },
        {
          form: "Now + verb",
          useFor: { en: "What you do these days, again and again.", te: "ఈ రోజుల్లో మళ్ళీ మళ్ళీ చేసే పని." },
          example: { en: "These days, I video call my cousin in Hyderabad every Sunday.", te: "ఈ మధ్య ప్రతి ఆదివారం హైదరాబాద్‌లో ఉన్న మా కజిన్‌కి video call చేస్తాను." },
        },
        {
          form: "sent, wrote (past)",
          useFor: { en: "One time in the past, often with a year or a day.", te: "గతంలో ఒక్కసారి జరిగింది; ఎక్కువగా సంవత్సరం, రోజుతో." },
          example: { en: "I sent my last telegram in nineteen ninety-two.", te: "నేను చివరి telegram 1992 లో పంపాను." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "state-ing",
      wrong: "Now everyone is having a mobile phone.",
      right: "Now everyone has a mobile phone.",
      why: {
        en: "Have for owning something is a state, so it takes no -ing, even when you mean now.",
        te: "ఏదైనా సొంతంగా ఉండటం అనే అర్థంలో have ఒక స్థితి; ఇప్పటి గురించి అయినా -ing రాదు.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "article",
      wrong: "We used to wait for postman every afternoon.",
      right: "We used to wait for the postman every afternoon.",
      why: {
        en: "Everyone knows which postman you mean, so English puts the before it; Telugu has no word for the.",
        te: "ఏ postman అనేది అందరికీ తెలుసు, అందుకే ఇంగ్లీష్‌లో ముందు the వస్తుంది; తెలుగులో the లాంటి పదం లేదు.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "A young cashier asks how you sent news to relatives before mobile phones. Tell her.",
        te: "mobile phones రాకముందు బంధువులకి కబురు ఎలా పంపేవారని ఒక యువ cashier అడిగారు. ఆవిడకి చెప్పండి.",
      },
      options: ["We used to write inland letters.", "We were used to write inland letters.", "We write inland letters in those days."],
      answer: 0,
      why: {
        en: "An old habit that has stopped takes used to + verb, with no were before it; in those days never takes write.",
        te: "ఆగిపోయిన పాత అలవాటుకి used to + verb, ముందు were రాదు; in those days తో write (ఇప్పటి రూపం) రాదు.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      fixIt: "he-she-s",
      sentence: "Now my cousin ___ a voice message every morning.",
      te: "ఇప్పుడు మా కజిన్ రోజూ పొద్దున ఒక voice message పంపుతారు.",
      options: ["sends", "send", "used to send"],
      answer: 0,
      why: {
        en: "Now points to today's habit, so use the plain verb, and one person takes s on it.",
        te: "Now అంటే ఈ రోజుల్లో అలవాటు, అందుకే మామూలు verb; ఒక్కరి గురించి కాబట్టి verb కి s.",
      },
    },
    {
      id: "p3",
      type: "choose",
      prompt: {
        en: "A young person asks if your house had a phone. Say there was only one landline in your street.",
        te: "మీ ఇంట్లో ఫోన్ ఉండేదా అని ఒక యువకుడు అడిగారు. మీ వీధి మొత్తానికి ఒకే landline ఉండేదని చెప్పండి.",
      },
      options: [
        "There used to be only one landline in our street.",
        "Used to be only one landline in our street.",
        "There used to have only one landline in our street.",
      ],
      answer: 0,
      why: {
        en: "For something that was there in the past, English says There used to be; Telugu ఉండేది needs no there, so people drop it.",
        te: "గతంలో ఏదైనా ఉండేది అని చెప్పడానికి There used to be అంటారు; తెలుగు 'ఉండేది' లో there లాంటి పదం ఉండదు, అందుకే వదిలేస్తాం.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      sentence: "My uncle used to sent us a postcard every Sankranti.",
      wrongIndex: 4,
      fix: "My uncle used to send us a postcard every Sankranti.",
      why: {
        en: "After used to, the verb stays in its plain form; used already shows that it was in the past.",
        te: "used to తర్వాత verb మామూలు రూపంలోనే ఉంటుంది; గతం అని used లోనే తెలుస్తుంది.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      situation: {
        en: "A young person asks how you called relatives far away before mobile phones. Say you used to book a trunk call.",
        te: "mobile phones రాకముందు దూరంగా ఉన్న బంధువులకి ఎలా ఫోన్ చేసేవారని ఒక యువకుడు అడిగారు. trunk call బుక్ చేసేవాళ్ళమని చెప్పండి.",
      },
      expected: ["We used to book a trunk call.", "We used to book trunk calls.", "We used to book a trunk call at the post office."],
      options: ["We used to book a trunk call.", "Before, we book a trunk call.", "We booking trunk call before."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "state-ing",
      situation: {
        en: "A friend asks how you keep in touch with your cousin in Hyderabad now. Say you video call every Sunday.",
        te: "హైదరాబాద్‌లో ఉన్న మీ కజిన్‌తో ఇప్పుడు ఎలా మాట్లాడుతున్నారని స్నేహితులు అడిగారు. ప్రతి ఆదివారం video call చేస్తారని చెప్పండి.",
      },
      expected: ["I video call my cousin every Sunday.", "Now I video call him every Sunday.", "We video call every Sunday."],
      options: ["I video call my cousin every Sunday.", "I am video calling my cousin every Sunday.", "I used to video call my cousin every Sunday."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Life before mobile phones", te: "mobile phones రాకముందు జీవితం" },
    scene: {
      en: "You have bought your first smartphone. Anitha, a young assistant at the mobile shop, is setting it up for you.",
      te: "మీరు మొదటి smartphone కొన్నారు. mobile షాప్‌లో పనిచేసే అనిత గారు అనే యువతి దాన్ని మీకోసం సెట్ చేస్తున్నారు.",
    },
    partner: { en: "Anitha (a shop assistant)", te: "అనిత (షాప్ అసిస్టెంట్)" },
    skills: [
      { id: "usedto", label: { en: "Used to and now", te: "used to, ఇప్పుడు" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Good morning! Your new phone is ready. Is this your first smartphone?",
        te: "గుడ్ మార్నింగ్! మీ కొత్త ఫోన్ రెడీ. ఇది మీ మొదటి smartphone ఆ?",
        hint: { en: "Say yes, and say what kind of phone you had before.", te: "అవును అని చెప్పి, ఇంతకుముందు ఎలాంటి ఫోన్ ఉండేదో చెప్పండి." },
        replies: [
          { say: "Yes, it is. I used to have a simple phone with buttons.", good: true, skill: "usedto" },
          { say: "Yes, it is. Before, I am having a simple phone with buttons.", good: false, skill: "usedto", fixIt: "state-ing" },
        ],
      },
      {
        partner: "Really? How did people talk to each other before mobile phones?",
        te: "అవునా? mobile phones రాకముందు మనుషులు ఒకరితో ఒకరు ఎలా మాట్లాడుకునేవారు?",
        hint: { en: "Tell her about the one phone in your street.", te: "మీ వీధిలో ఉన్న ఒకే ఒక ఫోన్ గురించి ఆవిడకి చెప్పండి." },
        replies: [
          { say: "Our street used to have only one landline. Everyone went there to call.", good: true, skill: "usedto" },
          {
            say: "You young people know nothing about real life.",
            good: false,
            skill: "polite",
            react: { en: "Ha ha, that's why I'm asking you!", te: "హహ, అందుకే కదండీ మిమ్మల్ని అడుగుతున్నాను!" },
          },
        ],
      },
      {
        partner: "And letters? Did you really wait weeks for a reply?",
        te: "మరి ఉత్తరాలు? నిజంగానే జవాబు కోసం వారాల తరబడి ఎదురుచూసేవారా?",
        hint: { en: "Say yes, and say what you do now instead.", te: "అవును అని చెప్పి, ఇప్పుడు దానికి బదులు ఏం చేస్తారో చెప్పండి." },
        replies: [
          { say: "Yes, we did. Now I send a voice message and get a reply in minutes.", good: true, skill: "usedto" },
          { say: "Yes, we did. Now I send voice message and get reply in minutes.", good: false, skill: "usedto", fixIt: "article" },
        ],
      },
      {
        partner: "That's amazing. Here's your phone. Please come back if you need any help.",
        te: "అద్భుతం. ఇదిగోండి మీ ఫోన్. ఏ సహాయం కావాలన్నా మళ్ళీ రండి.",
        hint: { en: "Thank her for her help, and say goodbye kindly.", te: "ఆవిడ సహాయానికి థాంక్స్ చెప్పి, మర్యాదగా బై చెప్పండి." },
        replies: [
          { say: "Thank you so much for your help. Have a nice day!", good: true, skill: "polite" },
          { say: "Thanks you so much for your help. Have a nice day!", good: false, skill: "polite" },
        ],
      },
    ],
  },
};
