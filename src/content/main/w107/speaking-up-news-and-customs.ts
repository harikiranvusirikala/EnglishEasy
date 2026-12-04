import type { Lesson } from "../../types";

/**
 * Week 107, Day 1 (CURRICULUM §6): Checkpoint 8 — news and customs together: opinions with reasons (Week 95), the
 * contrast connectors (Week 96) and the present passive for customs (Week 97), around festival noise in the street.
 */
export const day: Lesson = {
  id: "speaking-up-news-and-customs",
  kind: "lesson",
  title: { en: "News and Customs", te: "వార్తలు, ఆచారాలు" },
  subtitle: "your view, the other side and the custom",
  summary: {
    en: "Talk about a news story and a custom together: give your view with a reason, show the other side with although or while, and explain what is done.",
    te: "ఒక వార్త, ఒక ఆచారం గురించి కలిపి మాట్లాడండి: కారణంతో మీ అభిప్రాయం చెప్పండి, although లేదా while తో మరోవైపు చూపించండి, ఏం చేస్తారో వివరించండి.",
  },
  seo: {
    title: "News and Customs in English for Telugu Speakers",
    description:
      "Say In my view, the new rule is fair and Although the festival is changing, the customs are still followed. A checkpoint lesson for Telugu speakers.",
  },
  pattern: [
    { text: "In my view,", role: "what" },
    { text: "the new rule", role: "who" },
    { text: "is", role: "action" },
    { text: "fair", role: "what" },
  ],
  core: [
    { en: "In my view, the new rule is fair, but it needs time.", te: "నా ఉద్దేశంలో కొత్త రూల్ న్యాయమైనదే, కానీ అలవాటు పడటానికి కొంచెం టైమ్ పడుతుంది.", extra: ["On"] },
    { en: "Although the festival is changing, the main customs are still followed.", te: "పండుగ జరుపుకునే తీరు మారుతున్నా, ముఖ్యమైన ఆచారాలు ఇప్పటికీ పాటిస్తున్నారు.", extra: ["but"] },
    { en: "Loudspeakers are not allowed after ten at night.", te: "రాత్రి పది తర్వాత లౌడ్‌స్పీకర్లకి అనుమతి లేదు.", extra: ["allow"] },
    { en: "Some people enjoy the music, while others can't sleep.", te: "కొందరికి ఆ మ్యూజిక్ ఇష్టం, మరికొందరికి నిద్ర పట్టట్లేదు.", extra: ["enjoys"] },
    { en: "Despite the noise, the festival brings the whole street together.", te: "ఎంత శబ్దం ఉన్నా, పండుగ వీధి మొత్తాన్ని ఒక్కటి చేస్తుంది.", extra: ["Although"] },
    { en: "The paper says the festival committee has agreed to a time limit.", te: "ఫెస్టివల్ కమిటీ ఒక టైమ్ లిమిట్‌కి ఒప్పుకుందని పేపర్‌లో రాశారు.", extra: ["about"] },
    { en: "Diwali is still celebrated with lamps, but fewer crackers are burst now.", te: "దీపావళి ఇప్పటికీ దీపాలతో జరుపుకుంటున్నారు, కానీ ఇప్పుడు టపాకాయలు తక్కువగా కాలుస్తున్నారు.", extra: ["less"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Read one local news item today. Say your view aloud in two sentences: In my view, … because …, and one sentence with although.",
    te: "ఈ రోజు ఒక లోకల్ వార్త చదవండి. మీ అభిప్రాయం రెండు వాక్యాల్లో గట్టిగా చెప్పండి: In my view, … because …, ఇంకా although తో ఒక వాక్యం.",
  },
  words: [
    { en: "loudspeaker", te: "లౌడ్‌స్పీకర్, మైకు" },
    { en: "noise pollution", te: "శబ్ద కాలుష్యం" },
    { en: "festive spirit", te: "పండుగ సందడి, పండుగ ఉత్సాహం" },
    { en: "residential area", te: "జనం నివసించే ప్రాంతం" },
    { en: "considerate", te: "ఇతరుల గురించి ఆలోచించే, పట్టించుకునే" },
  ],
  grammar: ["connectors", "passive-voice", "present-simple"],
  topics: ["festivals", "neighbours", "people"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Your view, the other side, the custom", te: "మీ అభిప్రాయం, మరోవైపు, ఆచారం" },
      body: {
        en: "Mix three things you know. Give your view with In my view and a reason. Show the other side with although or while. Say how a custom is done with is or are and the -ed form.",
        te: "తెలిసిన మూడు కలపండి: In my view తో అభిప్రాయం, కారణం. although, while తో మరోవైపు. ఆచారం ఎలా చేస్తారో is / are + -ed form తో.",
      },
      bridge: {
        te: ["నా ఉద్దేశంలో", "కొత్త రూల్", "న్యాయమైనదే"],
        en: [
          { text: "In my view,", role: "what" },
          { text: "the new rule", role: "who" },
          { text: "is", role: "action" },
          { text: "fair", role: "what" },
        ],
      },
      examples: [
        { en: "In my view, the new rule is fair, but it needs time.", te: "నా ఉద్దేశంలో కొత్త రూల్ న్యాయమైనదే, కానీ అలవాటు పడటానికి కొంచెం టైమ్ పడుతుంది." },
        { en: "Although the festival is changing, the main customs are still followed.", te: "పండుగ జరుపుకునే తీరు మారుతున్నా, ముఖ్యమైన ఆచారాలు ఇప్పటికీ పాటిస్తున్నారు." },
        { en: "Loudspeakers are not allowed after ten at night.", te: "రాత్రి పది తర్వాత లౌడ్‌స్పీకర్లకి అనుమతి లేదు." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Which joining word?", te: "ఏ కలిపే పదం వాడాలి?" },
      items: [
        {
          form: "although + a sentence",
          useFor: { en: "Two ideas that pull against each other, in one sentence.", te: "ఒకదానికొకటి వ్యతిరేకంగా ఉన్న రెండు ఆలోచనలు, ఒకే వాక్యంలో." },
          example: { en: "Although the music is loud, people love the festival.", te: "మ్యూజిక్ గట్టిగా ఉన్నా, జనానికి పండుగ అంటే ఇష్టం." },
        },
        {
          form: "despite + a noun",
          useFor: { en: "Before a noun or an -ing word, never a full sentence.", te: "noun లేదా -ing పదం ముందు; పూర్తి వాక్యం ముందు కాదు." },
          example: { en: "Despite the crowds, the Bonalu procession went smoothly.", te: "జనం ఎంత ఉన్నా, బోనాల ఊరేగింపు సాఫీగా జరిగింది." },
        },
        {
          form: "while, whereas",
          useFor: { en: "Two groups or things side by side.", te: "రెండు గుంపులు లేదా రెండు విషయాలు పక్కపక్కన పెట్టి చెప్పడానికి." },
          example: { en: "Young people love the DJ, while elders prefer bhajans.", te: "యువకులకి DJ ఇష్టం, పెద్దవాళ్ళకి భజనలు ఇష్టం." },
        },
        {
          form: "is followed, are lit",
          useFor: { en: "How a custom is done, when who does it is not important.", te: "ఆచారం ఎలా చేస్తారో; ఎవరు చేస్తారన్నది ముఖ్యం కానప్పుడు." },
          example: { en: "Lamps are lit in every house for Karthika Deepam.", te: "కార్తీక దీపానికి ప్రతి ఇంట్లో దీపాలు వెలిగిస్తారు." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "preposition",
      wrong: "We discussed about the noise problem.",
      right: "We discussed the noise problem.",
      why: {
        en: "Discuss already means talk about, so it takes no about; Telugu గురించి makes us add an extra word.",
        te: "discuss అంటేనే 'గురించి మాట్లాడటం', అందుకే about రాదు; తెలుగులో 'గురించి' ఉండటం వల్ల about కలిపేస్తాం.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      wrong: "Although the music was loud, but we enjoyed it.",
      right: "Although the music was loud, we enjoyed it.",
      why: {
        en: "Use although or but, never both; Telugu says అయినా and కానీ together, but English needs only one.",
        te: "although లేదా but, ఏదో ఒక్కటే; తెలుగులో 'అయినా… కానీ' రెండూ వస్తాయి, ఇంగ్లీష్‌లో ఒక్కటే చాలు.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "Krishna asks what you think of the new ten o'clock rule. Give your view and a reason.",
        te: "కొత్త రాత్రి పది గంటల రూల్ గురించి మీరేమనుకుంటున్నారని కృష్ణ గారు అడుగుతున్నారు. మీ అభిప్రాయం, కారణం చెప్పండి.",
      },
      options: [
        "In my view, it's fair, because people need sleep.",
        "In my view, it's fair, although people need sleep.",
        "My view, it's fair, because people need sleep.",
      ],
      answer: 0,
      why: {
        en: "A reason comes after because, and the opinion opens with In my view; although shows a contrast, not a reason.",
        te: "కారణం because తర్వాత వస్తుంది, అభిప్రాయం In my view తో మొదలవుతుంది; although వ్యతిరేకం చూపిస్తుంది, కారణం కాదు.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "___ the noise, I enjoy the Ganesh festival in our street.",
      te: "శబ్దం ఎంత ఉన్నా, మా వీధిలో వినాయక చవితి పండుగ నాకు ఇష్టం.",
      options: ["Despite", "Although", "However"],
      answer: 0,
      why: {
        en: "Before a noun like the noise, use despite; although needs a full sentence after it.",
        te: "the noise లాంటి noun ముందు despite వాడాలి; although తర్వాత పూర్తి వాక్యం కావాలి.",
      },
    },
    {
      id: "p3",
      type: "passage",
      kind: "news",
      heading: "Festival Noise: New Timings in Vijayawada",
      lines: [
        "Vijayawada, Monday.",
        "The city police have asked festival committees to keep the noise down this season.",
        "Loudspeakers are not allowed between ten at night and six in the morning.",
        "Committees must get permission before they put up a pandal on the road.",
        "Bursting crackers near hospitals and schools is not allowed.",
        "Officials say the aim is not to stop the celebrations.",
        "In a residential area, many elders and patients need rest at night.",
        "Most festival committees have welcomed the new timings.",
        "Complaints about noise can be made by calling one zero zero.",
      ],
      questions: [
        {
          prompt: { en: "When are loudspeakers not allowed?", te: "లౌడ్‌స్పీకర్లకి ఎప్పుడు అనుమతి లేదు?" },
          options: ["From ten at night to six in the morning", "From six in the evening to ten at night", "All day during the festival"],
          answer: 0,
          why: {
            en: "The third line gives the quiet hours, from late at night until early morning.",
            te: "మూడో లైన్ నిశ్శబ్దంగా ఉండాల్సిన టైమ్ చెప్తోంది: అర్ధరాత్రి ముందు నుంచి తెల్లవారే దాకా.",
          },
        },
        {
          prompt: { en: "What do officials say about the celebrations?", te: "పండుగ వేడుకల గురించి అధికారులు ఏమంటున్నారు?" },
          options: ["They don't want to stop them.", "They want to stop them this year.", "They want them only inside temples."],
          answer: 0,
          why: {
            en: "The sixth line says the rule is only about noise, not about the festival itself.",
            te: "ఆరో లైన్ ప్రకారం ఈ రూల్ శబ్దం గురించి మాత్రమే, పండుగ గురించి కాదు.",
          },
        },
        {
          prompt: { en: "How can people complain about noise?", te: "శబ్దం గురించి జనం ఎలా ఫిర్యాదు చేయొచ్చు?" },
          options: ["By calling the police", "By writing to the newspaper", "By going to the pandal"],
          answer: 0,
          why: {
            en: "The last line gives the police helpline number for these complaints.",
            te: "చివరి లైన్ ఇలాంటి ఫిర్యాదుల కోసం పోలీసుల నంబర్ ఇస్తోంది.",
          },
        },
      ],
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "he-she-s",
      sentence: "Krishna feel the rule is fair, but it needs time.",
      wrongIndex: 1,
      fix: "Krishna feels the rule is fair, but it needs time.",
      why: {
        en: "Krishna is one person, like he or she, so the verb takes s.",
        te: "కృష్ణ గారు ఒక్కరే (he లాగా), అందుకే verb కి s వస్తుంది.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "be",
      situation: {
        en: "A visitor from Delhi asks if muggulu are still drawn in your street at Sankranti. They are, every morning.",
        te: "సంక్రాంతికి మీ వీధిలో ఇప్పటికీ ముగ్గులు వేస్తారా అని ఢిల్లీ నుంచి వచ్చిన ఒకరు అడుగుతున్నారు. వేస్తారు, రోజూ పొద్దున.",
      },
      expected: ["Yes, they are still drawn every morning.", "Yes, muggulu are still drawn every morning.", "Yes, every morning."],
      options: ["Yes, they are still drawn every morning.", "Yes, they still drawn every morning.", "Yes, they are still draw every morning."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "state-ing",
      situation: {
        en: "Krishna says the music should go on all night because it's a festival. Disagree politely and give the other side.",
        te: "పండుగ కాబట్టి రాత్రంతా మ్యూజిక్ ఉండాలని కృష్ణ గారు అంటున్నారు. మర్యాదగా ఒప్పుకోకుండా, మరోవైపు కూడా చెప్పండి.",
      },
      expected: [
        "I see your point, but elders and patients need sleep too.",
        "I understand, but on the other hand, people need sleep.",
        "I see what you mean, but some people can't sleep.",
      ],
      options: [
        "I see your point, but elders and patients need sleep too.",
        "I am seeing your point, but elders and patients need sleep too.",
        "You are wrong. Nobody wants your music.",
      ],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Festival noise in our street", te: "మా వీధిలో పండుగ శబ్దం" },
    scene: {
      en: "Your neighbour Krishna stops you at the gate. The morning paper has a story about festival loudspeakers.",
      te: "పక్కింటి కృష్ణ గారు గేటు దగ్గర మిమ్మల్ని ఆపారు. పొద్దుటి పేపర్‌లో పండుగ లౌడ్‌స్పీకర్ల గురించి ఒక వార్త వచ్చింది.",
    },
    partner: { en: "Krishna (a neighbour)", te: "కృష్ణ (పక్కింటాయన)" },
    voice: "b",
    skills: [
      { id: "view", label: { en: "Giving your view", te: "అభిప్రాయం చెప్పడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Good morning! Did you read about the new rule on festival loudspeakers?",
        te: "గుడ్ మార్నింగ్! పండుగ లౌడ్‌స్పీకర్ల మీద కొత్త రూల్ గురించి చదివారా?",
        hint: { en: "Greet him, and say you read it in the paper this morning.", te: "పలకరించి, ఈ పొద్దున పేపర్‌లో చదివారని చెప్పండి." },
        replies: [
          { say: "Good morning! Yes, I read about it in the paper this morning.", good: true, skill: "view" },
          { say: "Good morning! Yes, I read about it in the paper today morning.", good: false, skill: "view", fixIt: "indian-english" },
        ],
      },
      {
        partner: "The music must stop at ten now. What do you think?",
        te: "ఇప్పుడు పదింటికల్లా మ్యూజిక్ ఆపేయాలి. మీరేమనుకుంటున్నారు?",
        hint: { en: "Give your view, with one good thing and one problem.", te: "మీ అభిప్రాయం చెప్పండి: ఒక మంచి విషయం, ఒక ఇబ్బంది." },
        replies: [
          { say: "In my view, it's fair. Although the festival is fun, people need sleep.", good: true, skill: "view" },
          { say: "In my view, it's fair. Although the festival is fun, but people need sleep.", good: false, skill: "view" },
        ],
      },
      {
        partner: "But the youngsters say it will kill the festive spirit.",
        te: "కానీ దీనివల్ల పండుగ సందడే పోతుందని యువకులు అంటున్నారు.",
        hint: { en: "Reply kindly: the festival can stay joyful. Suggest a middle way.", te: "మర్యాదగా చెప్పండి: పండుగ సంతోషంగానే జరగొచ్చు. మధ్యేమార్గం ఒకటి సూచించండి." },
        replies: [
          { say: "Why don't we play music in the evening and keep it low after ten?", good: true, skill: "view" },
          { say: "The festive spirit isn't about noise. We can still have bhajans and lights.", good: true, skill: "view" },
          {
            say: "The youngsters always make trouble. Just ignore them.",
            good: false,
            skill: "polite",
            react: { en: "That's not fair. They work very hard for the festival every year.", te: "అది న్యాయం కాదండీ. ప్రతి ఏడాది పండుగ కోసం వాళ్ళు చాలా కష్టపడతారు." },
          },
        ],
      },
      {
        partner: "Good idea. Shall we suggest it to the festival committee?",
        te: "మంచి ఆలోచన. ఫెస్టివల్ కమిటీకి చెప్దామా?",
        hint: { en: "Agree, and offer to go with him this evening.", te: "ఒప్పుకుని, ఈ సాయంత్రం ఆయనతో కలిసి వెళ్తానని చెప్పండి." },
        replies: [
          { say: "Sure. Let's meet the committee together this evening.", good: true, skill: "polite" },
          { say: "Sure. Let's meet the committee together on this evening.", good: false, skill: "polite", fixIt: "preposition" },
        ],
      },
    ],
  },
};
