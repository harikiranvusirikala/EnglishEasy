import type { Lesson } from "../../types";

/** Week 120, Day 4 (CURRICULUM §6): Fix-It Clinic — all ten Fix-it errors (§2), checked in the story sentences of Stage 4. */
export const day: Lesson = {
  id: "fix-it-clinic-8",
  kind: "lesson",
  title: { en: "Fix-It Clinic", te: "తప్పులు సరిచేసుకుందాం" },
  subtitle: "the ten mistakes in Stage 4 stories",
  summary: {
    en: "Fix the ten mistakes Telugu speakers make most, in the stories and talks of Stage 4: have been learning, asked where I had heard, reached the village and more.",
    te: "తెలుగువాళ్ళు ఎక్కువగా చేసే పది తప్పులు, స్టేజ్ 4 కథల్లో, మాటల్లో సరిచేసుకుందాం: have been learning, asked where I had heard, reached the village, ఇంకా మరికొన్ని.",
  },
  seo: {
    title: "Fixing Common Mistakes When Telling a Story in English for Telugu Speakers",
    description:
      "Say I have been learning English for two years and No, I didn't give up. A lesson for Telugu speakers on the ten most common mistakes.",
  },
  pattern: [
    { text: "I", role: "who" },
    { text: "have been learning", role: "action" },
    { text: "English", role: "what" },
    { text: "for two years", role: "when" },
  ],
  core: [
    { en: "I have been learning English for two years.", te: "రెండేళ్ళుగా ఇంగ్లీష్ నేర్చుకుంటున్నాను.", extra: ["am"] },
    { en: "No, I didn't give up. I kept going.", te: "లేదు, నేను మానలేదు. ఆపకుండా కొనసాగించాను.", extra: ["Yes,"] },
    { en: "He goes to the club every evening.", te: "ఆయన రోజూ సాయంత్రం క్లబ్‌కి వెళ్తారు.", extra: ["go"] },
    { en: "She asked where I had heard the story.", te: "ఆ కథ నేను ఎక్కడ విన్నానని ఆవిడ అడిగారు.", extra: ["did"] },
    { en: "There were three brothers and an old horse.", te: "ముగ్గురు అన్నదమ్ములు ఉండేవారు, వాళ్ళకో ముసలి గుర్రం ఉండేది.", extra: ["a"] },
    { en: "The brothers reached the village just before sunset.", te: "పొద్దుగూకే ముందు అన్నదమ్ములు ఆ ఊరు చేరుకున్నారు.", extra: ["to"] },
    { en: "I know this story well; I've told it many times.", te: "ఈ కథ నాకు బాగా తెలుసు; చాలాసార్లు చెప్పాను.", extra: ["knowing"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Tell yourself a one-minute story. Then run through it again and check the small parts: was or were, an s for he or she, a or an, and No for a not question.",
    te: "మీకు మీరే ఒక నిమిషం కథ చెప్పుకోండి. తర్వాత మళ్ళీ ఒకసారి చెప్పి చిన్న భాగాలు చూసుకోండి: was / were, he / she కి s, a / an, not ప్రశ్నకి No.",
  },
  words: [
    { en: "run through", te: "మొదటి నుంచి చివరి దాకా ఒకసారి చెప్పి చూసుకోవడం" },
    { en: "flow", te: "(కథ, మాట) సాఫీగా సాగడం" },
    { en: "smoothly", te: "ఆగకుండా, సాఫీగా" },
    { en: "rehearsal", te: "ముందుగా చేసుకునే రిహార్సల్" },
    { en: "spot on", te: "సరిగ్గా, పర్ఫెక్ట్‌గా ఉంది" },
  ],
  grammar: ["present-perfect-continuous", "present-simple", "reported-speech", "articles", "prepositions", "plurals-countable"],
  topics: ["people", "neighbours"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Ten mistakes, one story", te: "పది తప్పులు, ఒక కథ" },
      body: {
        en: "Before you tell a story, run through it once. Listen for the small parts: have been for time, s with he or she, a or an, the order after asked, and No for a not question.",
        te: "కథ చెప్పే ముందు ఒకసారి run through చేయండి. చిన్న భాగాలు వినండి: టైమ్‌కి have been, he / she కి s, a / an, asked తర్వాత వరుస, not ప్రశ్నకి No.",
      },
      bridge: {
        te: ["రెండేళ్ళుగా", "ఇంగ్లీష్", "నేర్చుకుంటున్నాను"],
        en: [
          { text: "I", role: "who" },
          { text: "have been learning", role: "action" },
          { text: "English", role: "what" },
          { text: "for two years", role: "when" },
        ],
      },
      examples: [
        { en: "I have been learning English for two years.", te: "రెండేళ్ళుగా ఇంగ్లీష్ నేర్చుకుంటున్నాను." },
        { en: "The brothers reached the village just before sunset.", te: "పొద్దుగూకే ముందు అన్నదమ్ములు ఆ ఊరు చేరుకున్నారు." },
        { en: "I know this story well; I've told it many times.", te: "ఈ కథ నాకు బాగా తెలుసు; చాలాసార్లు చెప్పాను." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Check these before you speak", te: "మాట్లాడే ముందు ఇవి చూసుకోండి" },
      items: [
        {
          form: "have been + -ing + for",
          useFor: { en: "From then until now.", te: "అప్పటి నుంచి ఇప్పటి వరకు." },
          example: { en: "Grace has been telling stories at the library for years.", te: "గ్రేస్ గారు ఏళ్ళుగా లైబ్రరీలో కథలు చెప్తున్నారు." },
        },
        {
          form: "asked where I had …",
          useFor: { en: "Passing on a question: normal order, no did.", te: "అడిగిన ప్రశ్న చెప్పేటప్పుడు: మామూలు వరుస, did రాదు." },
          example: { en: "She asked where I had heard the story.", te: "ఆ కథ నేను ఎక్కడ విన్నానని ఆవిడ అడిగారు." },
        },
        {
          form: "reach, discuss, enter",
          useFor: { en: "No to or about after them.", te: "వీటి తర్వాత to గానీ about గానీ రావు." },
          example: { en: "The brothers reached the village just before sunset.", te: "పొద్దుగూకే ముందు అన్నదమ్ములు ఆ ఊరు చేరుకున్నారు." },
        },
        {
          form: "know, like, remember",
          useFor: { en: "Things in the mind: no -ing.", te: "మనసులో జరిగేవి: -ing రాదు." },
          example: { en: "I know this story well; I've told it many times.", te: "ఈ కథ నాకు బాగా తెలుసు; చాలాసార్లు చెప్పాను." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "question",
      wrong: "Can you tell me where is the library?",
      right: "Can you tell me where the library is?",
      why: {
        en: "Inside Can you tell me, the question becomes a normal sentence, so is moves after the library.",
        te: "Can you tell me లోపల ప్రశ్న మామూలు వాక్యం అవుతుంది; అందుకే is ని the library తర్వాత పెట్టాలి.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "indian-english",
      wrong: "Please do the needful and check my story.",
      right: "Could you please check my story?",
      why: {
        en: "Do the needful sounds old and unclear outside India; just ask for the thing you want done.",
        te: "do the needful బయటివాళ్ళకి పాతగా, అర్థం కానట్టు ఉంటుంది; మీకు ఏం కావాలో నేరుగా అడగండి.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "be",
      prompt: {
        en: "Your friend's story has this line: The old horse very tired after the long walk. Which is right?",
        te: "మీ స్నేహితురాలి కథలో ఈ లైన్ ఉంది: 'The old horse very tired after the long walk.' ఏది సరైనది?",
      },
      options: [
        "The old horse was very tired after the long walk.",
        "The old horse very tired after the long walk.",
        "The old horse was very tiring after the long walk.",
      ],
      answer: 0,
      why: {
        en: "How the horse felt is tired, and it needs was before it; Telugu అలిసిపోయింది has no extra word, so was gets lost.",
        te: "గుర్రానికి ఎలా అనిపించిందో అది tired, దాని ముందు was కావాలి; తెలుగులో 'అలిసిపోయింది' అని ఒక్క మాటలో అంటాం కాబట్టి was మర్చిపోతాం.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      fixIt: "plural",
      sentence: "The brothers had a lot of ___, so they hired a bullock cart.",
      te: "అన్నదమ్ముల దగ్గర చాలా సామాను ఉంది, అందుకే ఒక ఎడ్ల బండి మాట్లాడుకున్నారు.",
      options: ["luggage", "luggages", "a luggage"],
      answer: 0,
      why: {
        en: "Luggage cannot be counted in English, so it takes no s and no a, even when there is a lot.",
        te: "ఇంగ్లీష్‌లో luggage ని లెక్కపెట్టరు; ఎంత ఎక్కువ ఉన్నా s గానీ a గానీ రావు.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "he-she-s",
      prompt: {
        en: "Tell the club about Ramana: every Saturday, he tells a story to the children at the library.",
        te: "క్లబ్‌లో రమణ గారి గురించి చెప్పండి: ప్రతి శనివారం ఆయన లైబ్రరీలో పిల్లలకి ఒక కథ చెప్తారు.",
      },
      options: [
        "Ramana tells a story at the library every Saturday.",
        "Ramana tell a story at the library every Saturday.",
        "Ramana telling a story at the library every Saturday.",
      ],
      answer: 0,
      why: {
        en: "Every Saturday is a habit, and Ramana is one person, so the verb takes s and no -ing.",
        te: "ప్రతి శనివారం అంటే అలవాటు; రమణ గారు ఒక్కరే, అందుకే verb కి s, -ing రాదు.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "article",
      sentence: "One day, a old man came to their house.",
      wrongIndex: 2,
      fix: "One day, an old man came to their house.",
      why: {
        en: "Old starts with a vowel sound, so it takes an; a is only for a consonant sound.",
        te: "old అచ్చు శబ్దంతో మొదలవుతుంది, అందుకే an; a హల్లు శబ్దం ముందు మాత్రమే.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "negative-answer",
      situation: {
        en: "Ayesha asks: You didn't change the ending? You kept the same ending.",
        te: "'You didn't change the ending?' అని ఆయేషా గారు అడుగుతున్నారు. మీరు ముగింపు మార్చలేదు.",
      },
      expected: ["No, I didn't. I kept the same ending.", "No, I didn't.", "No, it's the same ending."],
      options: ["No, I didn't. I kept the same ending.", "Yes, I didn't. I kept the same ending.", "No, I don't. I kept the same ending."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "duration",
      situation: {
        en: "A listener asks how long you have been telling stories at the library. You started three years ago.",
        te: "లైబ్రరీలో ఎన్నాళ్ళుగా కథలు చెప్తున్నారని ఒక శ్రోత అడుగుతున్నారు. మీరు మూడేళ్ళ క్రితం మొదలుపెట్టారు.",
      },
      expected: ["I have been telling stories here for three years.", "For three years.", "I've been doing it for three years."],
      options: [
        "I have been telling stories here for three years.",
        "I am telling stories here since three years.",
        "I tell stories here from three years.",
      ],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Before the storytelling evening", te: "కథల సాయంత్రానికి ముందు" },
    scene: {
      en: "Your friend Ayesha will tell a story at the club's storytelling evening tomorrow. In a quick rehearsal, she says her first lines to you and asks you to check them.",
      te: "మీ స్నేహితురాలు ఆయేషా గారు రేపు క్లబ్ కథల సాయంత్రంలో ఒక కథ చెప్పబోతున్నారు. చిన్న రిహార్సల్‌లా మొదటి లైన్లు మీకు వినిపించి, సరిచూడమంటున్నారు.",
    },
    partner: { en: "Ayesha (a friend)", te: "ఆయేషా (స్నేహితురాలు)" },
    skills: [
      { id: "fix", label: { en: "Correcting kindly", te: "మర్యాదగా సరిచేయడం" } },
      { id: "kind", label: { en: "Encouraging", te: "ధైర్యం చెప్పడం" } },
    ],
    turns: [
      {
        partner: "Here's my first line: Long ago, three brothers was living in a small village.",
        te: "ఇదిగోండి నా మొదటి లైన్: 'Long ago, three brothers was living in a small village.'",
        hint: { en: "Show her kindly which word to change for three brothers.", te: "three brothers కి ఏ పదం మార్చాలో మర్యాదగా చూపించండి." },
        replies: [
          { say: "Lovely start! Just one change: three brothers were living.", good: true, skill: "fix" },
          { say: "Lovely start! Three brothers was living is correct.", good: false, skill: "fix", fixIt: "be" },
        ],
      },
      {
        partner: "Next: One day, they discussed about selling their old horse.",
        te: "తర్వాత: 'One day, they discussed about selling their old horse.'",
        hint: { en: "Show her which small word to drop after discussed.", te: "discussed తర్వాత ఏ చిన్న పదం తీసేయాలో చూపించండి." },
        replies: [
          { say: "Almost. Drop about: they discussed selling their old horse.", good: true, skill: "fix" },
          { say: "Or say: they talked about selling their old horse.", good: true, skill: "fix" },
          { say: "That's right. Discussed about is correct.", good: false, skill: "fix", fixIt: "preposition" },
        ],
      },
      {
        partner: "Then: The youngest brother was knowing the horse was special.",
        te: "తర్వాత: 'The youngest brother was knowing the horse was special.'",
        hint: { en: "Show her gently the right form of know.", te: "know కి సరైన form ఏంటో మెల్లగా చూపించండి." },
        replies: [
          { say: "Just one change: the youngest brother knew the horse was special.", good: true, skill: "fix" },
          { say: "Was knowing is fine. Don't change it.", good: false, skill: "fix", fixIt: "state-ing" },
          {
            say: "Ayesha, this story is too boring for the club.",
            good: false,
            skill: "kind",
            react: { en: "Oh. I thought it was a nice story. That hurts a little.", te: "అయ్యో. మంచి కథే అనుకున్నాను. కొంచెం బాధగా ఉంది." },
          },
        ],
      },
      {
        partner: "Thank you! Do you think it flows better now?",
        te: "థాంక్స్! ఇప్పుడు కథ ఇంకా సాఫీగా సాగుతోందంటారా?",
        hint: { en: "Say yes, it flows smoothly now, and wish her luck for tomorrow.", te: "అవును, ఇప్పుడు సాఫీగా సాగుతోందని చెప్పి, రేపటికి ఆల్ ది బెస్ట్ చెప్పండి." },
        replies: [
          { say: "Yes, it flows smoothly now. All the best for tomorrow!", good: true, skill: "kind" },
          { say: "It's spot on now. All the best for tomorrow!", good: true, skill: "kind" },
          { say: "Yes, it flow smoothly now. All the best for tomorrow!", good: false, skill: "kind", fixIt: "he-she-s" },
        ],
      },
    ],
  },
};
