import type { Lesson } from "../../types";

/** Week 113, Day 4 (CURRICULUM §6): word stress that changes with the word — Can you take a photograph? I love photography. Please record the meeting so we have a record. */
export const day: Lesson = {
  id: "clear-speech-word-stress",
  kind: "lesson",
  title: { en: "PHOtograph, phoTOgraphy", te: "ఒత్తి పలికే చోటు" },
  subtitle: "the strong part can move",
  summary: {
    en: "Put the strong part of a word in the right place: Can you take a photograph of us? My friend Kumar loves photography. Please record the meeting so we have a record.",
    te: "పదంలో గట్టిగా పలికే భాగాన్ని సరైన చోట పెట్టడం నేర్చుకుందాం: Can you take a photograph of us? My friend Kumar loves photography.",
  },
  seo: {
    title: "Word Stress in English for Telugu Speakers",
    description: "Say PHOtograph and phoTOgraphy, a REcord and to reCORD, with the strong part in the right place. Simple lessons for Telugu speakers.",
  },
  pattern: [
    { text: "Can you", role: "who" },
    { text: "take", role: "action" },
    { text: "a photograph of us?", role: "what" },
  ],
  core: [
    { en: "Can you take a photograph of us?", te: "మా ఫోటో ఒకటి తీస్తారా?", extra: ["photography"] },
    { en: "My friend Kumar loves photography.", te: "నా స్నేహితుడు కుమార్ గారికి ఫోటోగ్రఫీ అంటే చాలా ఇష్టం.", extra: ["love"] },
    { en: "Please record the meeting so we have a record.", te: "మన దగ్గర రికార్డ్ ఉండేలా మీటింగ్‌ని రికార్డ్ చేయండి.", extra: ["recording"] },
    { en: "Is there a photographer at the function?", te: "ఫంక్షన్‌లో ఫోటోగ్రాఫర్ ఉన్నారా?", extra: ["Are"] },
    { en: "We need a record of the payment.", te: "మనకి ఆ payment రికార్డ్ కావాలి.", extra: ["recorded"] },
    { en: "Two channels have stopped working.", te: "రెండు channels పనిచేయడం ఆగిపోయింది.", extra: ["has"] },
    { en: "Sorry, I said channel, not cancel.", te: "సారీ, నేను channel అన్నాను, cancel కాదు.", extra: ["told"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Say photograph, photography and photographer three times each, and clap on the strong part of each word.",
    te: "photograph, photography, photographer ఒక్కోటి మూడుసార్లు అనండి; ప్రతి పదంలో గట్టి భాగం దగ్గర చప్పట్లు కొట్టండి.",
  },
  words: [
    { en: "syllable", te: "పదంలో ఒక భాగం (pho, to, graph)" },
    { en: "word stress", te: "పదంలో ఒత్తి పలికే చోటు" },
    { en: "photograph", te: "ఫోటో, ఛాయాచిత్రం" },
    { en: "mishear", te: "తప్పుగా వినడం" },
    { en: "photographer", te: "ఫోటోలు తీసేవారు, ఫోటోగ్రాఫర్" },
  ],
  grammar: ["pronunciation", "present-perfect", "can-could"],
  topics: ["phone", "technology", "people"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "One strong part in every word", te: "ప్రతి పదంలో ఒక గట్టి భాగం" },
      body: {
        en: "Each part of a word is a syllable. Telugu gives them all about the same weight. English makes one loud and long, and it can move: PHOtograph, phoTOgraphy.",
        te: "పదంలోని ఒక్కో భాగం ఒక syllable. తెలుగులో అన్నిటికీ దాదాపు ఒకే బరువు. ఇంగ్లీష్‌లో ఒక్కటే గట్టిగా, పొడుగ్గా వస్తుంది, అది జరగొచ్చు కూడా: PHOtograph, phoTOgraphy.",
      },
      bridge: {
        te: ["మా ఫోటో ఒకటి", "తీస్తారా?"],
        en: [
          { text: "Can you", role: "who" },
          { text: "take", role: "action" },
          { text: "a photograph of us?", role: "what" },
        ],
      },
      examples: [
        { en: "Can you take a photograph of us?", te: "మా ఫోటో ఒకటి తీస్తారా?" },
        { en: "My friend Kumar loves photography.", te: "నా స్నేహితుడు కుమార్ గారికి ఫోటోగ్రఫీ అంటే చాలా ఇష్టం." },
        { en: "Is there a photographer at the function?", te: "ఫంక్షన్‌లో ఫోటోగ్రాఫర్ ఉన్నారా?" },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Where is the strong part?", te: "గట్టి భాగం ఎక్కడ?" },
      items: [
        {
          form: "PHO-to-graph",
          useFor: { en: "The first syllable is strong.", te: "మొదటి syllable గట్టిగా." },
          example: { en: "Can you take a photograph of us?", te: "మా ఫోటో ఒకటి తీస్తారా?" },
        },
        {
          form: "pho-TO-gra-phy, pho-TO-gra-pher",
          useFor: { en: "Add -y or -er, and the strong part moves to the second syllable.", te: "-y లేదా -er చేరిస్తే గట్టి భాగం రెండో syllable కి జరుగుతుంది." },
          example: { en: "My friend Kumar loves photography.", te: "నా స్నేహితుడు కుమార్ గారికి ఫోటోగ్రఫీ అంటే చాలా ఇష్టం." },
        },
        {
          form: "a REC-ord",
          useFor: { en: "A thing: the emphasis is at the start.", te: "వస్తువు అయితే: ఒత్తి మొదట్లో." },
          example: { en: "We need a record of the payment.", te: "మనకి ఆ payment రికార్డ్ కావాలి." },
        },
        {
          form: "to re-CORD",
          useFor: { en: "An action: the emphasis is at the end.", te: "చేసే పని (verb) అయితే: ఒత్తి చివర్లో." },
          example: { en: "Can you record my talk on your phone?", te: "నా మాటల్ని మీ ఫోన్‌లో రికార్డ్ చేస్తారా?" },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      wrong: "I love PHOtography.",
      right: "I love photography.",
      why: {
        en: "Photography is strong on its second syllable, TO. With the emphasis at the start, people mishear it as photograph.",
        te: "photography లో రెండో syllable TO గట్టిగా వస్తుంది. మొదట్లో ఒత్తితే photograph అని తప్పుగా వింటారు.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "duration",
      wrong: "Two channels are not working since Monday.",
      right: "Two channels haven't been working since Monday.",
      why: {
        en: "Since Monday reaches up to now, so English uses have been. Telugu పనిచేయట్లేదు makes people say are not working.",
        te: "since Monday అంటే అప్పటి నుంచి ఇప్పటి దాకా, అందుకే have been. తెలుగు 'పనిచేయట్లేదు' వల్ల are not working అనేస్తాం.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: { en: "Which word is strong on its second syllable?", te: "ఏ పదంలో రెండో syllable గట్టిగా వస్తుంది?" },
      options: ["photography", "photograph", "channel"],
      answer: 0,
      why: {
        en: "Adding -y moves the strong part to TO. Photograph and channel are strong at the start.",
        te: "-y చేరిస్తే గట్టి భాగం TO కి జరుగుతుంది. photograph, channel మొదట్లో గట్టిగా వస్తాయి.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      fixIt: "state-ing",
      sentence: "Kumar ___ photography, so he takes pictures every day.",
      te: "కుమార్ గారికి ఫోటోగ్రఫీ అంటే ఇష్టం, అందుకే రోజూ ఫోటోలు తీస్తారు.",
      options: ["loves", "is loving", "love"],
      answer: 0,
      why: {
        en: "Love is a lasting feeling, so English keeps the simple verb, with s for one person.",
        te: "love ఎప్పుడూ ఉండే భావం, అందుకే -ing రాదు; ఒక్కరి గురించి కాబట్టి s చేరుతుంది.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "question",
      prompt: {
        en: "You want the colony meeting recorded on a phone. Ask the secretary, Mohan.",
        te: "కాలనీ మీటింగ్ ఫోన్‌లో రికార్డ్ అవ్వాలి. సెక్రటరీ మోహన్ గారిని అడగండి.",
      },
      options: ["Could you record the meeting, please?", "You could record the meeting, please?", "Could you recording the meeting, please?"],
      answer: 0,
      why: {
        en: "A polite question starts with Could you, then the plain verb. Telugu keeps the order of a plain sentence.",
        te: "మర్యాదగా అడిగే ప్రశ్న Could you తో మొదలై, తర్వాత మామూలు verb వస్తుంది. తెలుగులో వాక్యం వరుస మారదు.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "he-she-s",
      sentence: "Kumar take very good photographs at functions.",
      wrongIndex: 1,
      fix: "Kumar takes very good photographs at functions.",
      why: {
        en: "Kumar is one person, like he, so the verb needs s: take becomes takes.",
        te: "కుమార్ ఒక్కరు (he లాగా), అందుకే verb కి s కావాలి: take కాదు takes.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "be",
      situation: {
        en: "At a function, a guest asks who the man with the camera is. Tell her he is the photographer.",
        te: "ఫంక్షన్‌లో కెమెరా పట్టుకున్న ఆయన ఎవరని ఒక అతిథి అడిగారు. ఆయన ఫోటోగ్రాఫర్ అని చెప్పండి.",
      },
      expected: ["He's the photographer.", "He is the photographer.", "That's the photographer."],
      options: ["He's the photographer.", "He the photographer.", "He's the photography."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "indian-english",
      situation: {
        en: "The helpline agent will check your problem. Ask her to call you back by this evening.",
        te: "హెల్ప్‌లైన్ ఏజెంట్ మీ సమస్య చూస్తానన్నారు. ఈ సాయంత్రం లోపు మళ్ళీ ఫోన్ చేయమని అడగండి.",
      },
      expected: ["Please call me back by this evening.", "Could you call me back by this evening?", "Please call me back this evening."],
      options: ["Please call me back by this evening.", "Please revert back by this evening.", "Call me back this evening, that's all."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Channel, not cancel", te: "channel, cancel కాదు" },
    scene: {
      en: "Two TV channels have stopped working. You call the TV helpline. Rani, the agent, mishears one word.",
      te: "రెండు TV channels పనిచేయడం ఆగిపోయింది. TV హెల్ప్‌లైన్‌కి ఫోన్ చేశారు. ఏజెంట్ రాణి గారు ఒక పదం తప్పుగా విన్నారు.",
    },
    partner: { en: "Rani (helpline agent)", te: "రాణి (హెల్ప్‌లైన్ ఏజెంట్)" },
    skills: [
      { id: "clear", label: { en: "The strong part", te: "గట్టి భాగం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Thank you for calling. This is Rani. How may I help you?",
        te: "ఫోన్ చేసినందుకు థాంక్స్. నేను రాణి. చెప్పండి, ఏం సహాయం కావాలి?",
        hint: { en: "Greet her, and say two of your channels stopped working on Monday.", te: "నమస్కారం చెప్పి, మీ రెండు channels సోమవారం నుంచి పనిచేయట్లేదని చెప్పండి." },
        replies: [
          { say: "Good morning. Two of my channels haven't worked since Monday.", good: true, skill: "clear" },
          { say: "Good morning. Two of my channels are not working since Monday.", good: false, skill: "clear", fixIt: "duration" },
        ],
      },
      {
        partner: "I'm sorry. So you want to cancel two channels?",
        te: "సారీ అండీ. అంటే మీరు రెండు channels cancel చేయాలనుకుంటున్నారా?",
        hint: { en: "Say no politely, and say the word channel again, strong at the start.", te: "మర్యాదగా లేదు అని చెప్పి, channel అనే పదాన్ని మొదట్లో ఒత్తి మళ్ళీ చెప్పండి." },
        replies: [
          { say: "No, sorry. I said channel, not cancel.", good: true, skill: "clear" },
          {
            say: "No! Listen properly. I never said cancel.",
            good: false,
            skill: "polite",
            react: { en: "Sorry, the line isn't very clear. Could you say it again?", te: "సారీ అండీ, లైన్ సరిగ్గా లేదు. ఇంకోసారి చెప్తారా?" },
          },
        ],
      },
      {
        partner: "Oh, channels! I'm sorry. Which ones?",
        te: "ఓ, channels ఆ! సారీ. ఏవి?",
        hint: { en: "Name the two channels: one for news and one for music.", te: "ఆ రెండు channels పేర్లు చెప్పండి: ఒకటి వార్తలది, ఒకటి సంగీతానిది." },
        replies: [
          { say: "The news channel and the music channel.", good: true, skill: "clear" },
          { say: "News channel and music channel, both.", good: false, skill: "clear", fixIt: "article" },
        ],
      },
      {
        partner: "I've reset your connection from here. Could you check now?",
        te: "ఇక్కడి నుంచి మీ connection reset చేశాను. ఇప్పుడు చూస్తారా?",
        hint: { en: "Say both work now, and thank her.", te: "రెండూ ఇప్పుడు వస్తున్నాయని చెప్పి, థాంక్స్ చెప్పండి." },
        replies: [
          { say: "Yes, both are working now. Thank you very much.", good: true, skill: "polite" },
          { say: "Yes, both working now. Thank you very much.", good: false, skill: "polite", fixIt: "be" },
        ],
      },
    ],
  },
};
