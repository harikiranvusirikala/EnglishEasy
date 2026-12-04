import type { Lesson } from "../../types";

/** Week 108, Day 3 (CURRICULUM §6): recognising might have and could have for guesses about the past (recognition only; the learner says Maybe …). */
export const day: Lesson = {
  id: "should-have-might-have-missed",
  kind: "lesson",
  title: { en: "He Might Have Missed the Bus", te: "బస్సు మిస్ అయ్యుండొచ్చు" },
  subtitle: "might have, could have: a guess",
  summary: {
    en: "Learn to understand guesses about the past, and to make your own with Maybe: He might have missed the bus. Maybe he got held up in traffic.",
    te: "గతం గురించి ఊహల్ని అర్థం చేసుకోవడం, Maybe తో మీరే ఊహించి చెప్పడం నేర్చుకుందాం: He might have missed the bus. Maybe he got held up in traffic.",
  },
  seo: {
    title: "Might Have and Could Have in English for Telugu Speakers",
    description:
      "Understand He might have missed the bus and She could have left her phone at home, and guess with Maybe. Simple lessons for Telugu speakers.",
  },
  pattern: [
    { text: "He", role: "who" },
    { text: "might have missed", role: "action" },
    { text: "the bus.", role: "what" },
  ],
  core: [
    { en: "Satish isn't here yet. Maybe he missed the bus.", te: "సతీష్ గారు ఇంకా రాలేదు. బస్సు మిస్ అయ్యారేమో.", extra: ["miss"] },
    { en: "Let's wait ten more minutes, then call him.", te: "ఇంకో పది నిమిషాలు చూద్దాం, తర్వాత ఆయనకి ఫోన్ చేద్దాం.", extra: ["minute"] },
    { en: "Kumar might have forgotten about the meeting.", te: "కుమార్ గారు మీటింగ్ సంగతి మర్చిపోయుండొచ్చు.", extra: ["forget"] },
    { en: "She could have left her phone at home.", te: "ఆవిడ ఫోన్ ఇంట్లో మర్చిపోయుండొచ్చు.", extra: ["leave"] },
    { en: "Perhaps his phone is switched off.", te: "ఆయన ఫోన్ switch off లో ఉందేమో.", extra: ["switch"] },
    { en: "Maybe he got held up in traffic.", te: "ట్రాఫిక్‌లో ఇరుక్కుపోయారేమో.", extra: ["on"] },
    { en: "There's no sign of him. Should we start without him?", te: "ఆయన జాడే లేదు. ఆయన లేకుండానే మొదలుపెడదామా?", extra: ["do"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "When someone is late today, make a kind guess aloud: Maybe he got held up in traffic.",
    te: "ఈ రోజు ఎవరైనా ఆలస్యంగా వస్తే, మంచి మనసుతో ఒక ఊహ గట్టిగా చెప్పండి: Maybe he got held up in traffic.",
  },
  words: [
    { en: "might have", te: "… అయ్యుండొచ్చు (గతం గురించి ఊహ)" },
    { en: "could have", te: "… చేసుండొచ్చు (జరిగే వీలుంది)" },
    { en: "held up", te: "ఆలస్యం అవడం, మధ్యలో ఆగిపోవడం" },
    { en: "no sign of", te: "… జాడే లేదు" },
    { en: "no signal", te: "ఫోన్‌కి signal లేదు" },
  ],
  grammar: ["modal-perfects", "might-may", "past-simple"],
  topics: ["people", "transport", "phone"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "might have: a guess about the past", te: "might have: గతం గురించి ఊహ" },
      body: {
        en: "When you are not sure what happened, English says might have or could have and the third form. Understand it when you hear it. To guess yourself, say Maybe and the past.",
        te: "ఏం జరిగిందో సరిగ్గా తెలీనప్పుడు might have, could have, తర్వాత verb మూడో రూపం. విన్నప్పుడు అర్థమైతే చాలు; మీరు ఊహించాలంటే Maybe, తర్వాత past.",
      },
      bridge: {
        te: ["ఆయన", "బస్సు", "మిస్ అయ్యుండొచ్చు"],
        en: [
          { text: "He", role: "who" },
          { text: "might have missed", role: "action" },
          { text: "the bus.", role: "what" },
        ],
      },
      examples: [
        { en: "Satish isn't here yet; he might have missed the bus.", te: "సతీష్ గారు ఇంకా రాలేదు; బస్సు మిస్ అయ్యుండొచ్చు." },
        { en: "She could have left her phone at home.", te: "ఆవిడ ఫోన్ ఇంట్లో మర్చిపోయుండొచ్చు." },
        { en: "Satish isn't here yet. Maybe he missed the bus.", te: "సతీష్ గారు ఇంకా రాలేదు. బస్సు మిస్ అయ్యారేమో." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Sure or not sure?", te: "ఖచ్చితంగా తెలుసా, తెలీదా?" },
      items: [
        {
          form: "He missed the bus.",
          useFor: { en: "You know it happened.", te: "జరిగిందని మీకు ఖచ్చితంగా తెలుసు." },
          example: { en: "He missed the bus. He called and told me.", te: "ఆయన బస్సు మిస్ అయ్యారు. ఫోన్ చేసి చెప్పారు." },
        },
        {
          form: "Maybe he missed the bus.",
          useFor: { en: "A guess. This is the easy way to say it yourself.", te: "ఊహ. మీరే చెప్పడానికి ఇది సులభమైన మార్గం." },
          example: { en: "Maybe he got held up in traffic.", te: "ట్రాఫిక్‌లో ఇరుక్కుపోయారేమో." },
        },
        {
          form: "He might have missed the bus.",
          useFor: { en: "The same guess. You will hear it often.", te: "అదే ఊహ. ఇది మీరు తరచూ వింటారు." },
          example: { en: "Kumar might have forgotten about the meeting.", te: "కుమార్ గారు మీటింగ్ సంగతి మర్చిపోయుండొచ్చు." },
        },
        {
          form: "She could have left …",
          useFor: { en: "Also a guess. Here could have does not mean she was able to.", te: "ఇది కూడా ఊహే. ఇక్కడ could have అంటే 'చేయగలిగారు' అని కాదు." },
          example: { en: "She could have left her phone at home.", te: "ఆవిడ ఫోన్ ఇంట్లో మర్చిపోయుండొచ్చు." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      wrong: "He might missed the bus.",
      right: "He might have missed the bus.",
      why: {
        en: "For a guess about the past, might needs have before missed; might with no have is for now or later.",
        te: "గతం గురించి ఊహకి might తర్వాత have, ఆ తర్వాత missed; have లేని might ఇప్పటికి, తర్వాతకి.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "question",
      wrong: "Why Satish is late today?",
      right: "Why is Satish late today?",
      why: {
        en: "In a question, is comes before the person; Telugu keeps the same order as a normal sentence.",
        te: "ప్రశ్నలో is మనిషి పేరు కంటే ముందు వస్తుంది; తెలుగులో మామూలు వాక్యం వరుసే ఉంటుంది.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "Your friend says: Padma might have gone to the temple. What does she mean?",
        te: "మీ స్నేహితురాలు Padma might have gone to the temple అన్నారు. ఆవిడ ఉద్దేశం ఏంటి?",
      },
      options: ["Maybe Padma went to the temple.", "Padma has to go to the temple.", "Padma is going to the temple now."],
      answer: 0,
      why: {
        en: "Might have with gone is a guess about the past; your friend is not sure where Padma went.",
        te: "might have, gone కలిపితే గతం గురించి ఊహ; పద్మ గారు ఎక్కడికి వెళ్ళారో మీ స్నేహితురాలికి సరిగ్గా తెలీదు.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      fixIt: "preposition",
      sentence: "Maybe he got stuck ___ traffic.",
      te: "ట్రాఫిక్‌లో ఇరుక్కుపోయారేమో.",
      options: ["in", "on", "at"],
      answer: 0,
      why: {
        en: "English says in traffic, just like Telugu ట్రాఫిక్‌లో; on and at don't go with traffic.",
        te: "ఇంగ్లీష్‌లో in traffic అంటారు, తెలుగు 'ట్రాఫిక్‌లో' లాగానే; traffic తో on, at రావు.",
      },
    },
    {
      id: "p3",
      type: "choose",
      prompt: {
        en: "Kumar's phone gives no answer. Which sentence is only a guess, not a fact?",
        te: "కుమార్ గారి ఫోన్ ఎత్తట్లేదు. ఏ వాక్యం ఖచ్చితమైన విషయం కాదు, ఊహ మాత్రమే?",
      },
      options: ["His phone might have run out of charge.", "His phone ran out of charge.", "His phone has run out of charge."],
      answer: 0,
      why: {
        en: "Might have shows the speaker is not sure; the other two say it surely happened.",
        te: "might have అంటే చెప్పేవారికి సరిగ్గా తెలీదు; మిగతా రెండూ ఖచ్చితంగా జరిగిందని చెప్తాయి.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "he-she-s",
      sentence: "Satish usually come early to every meeting.",
      wrongIndex: 2,
      fix: "Satish usually comes early to every meeting.",
      why: {
        en: "For one person's habit, like he, add s to the verb; usually does not change that.",
        te: "ఒక్కరి అలవాటు అయితే (he లాగా) verb కి s చేర్చాలి; usually ఉన్నా అది మారదు.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      situation: {
        en: "The meeting starts at five. Ramesh is not here yet. Make a kind guess about why.",
        te: "మీటింగ్ ఐదింటికి మొదలవుతుంది. రమేష్ గారు ఇంకా రాలేదు. ఎందుకో మంచి మనసుతో ఒక ఊహ చెప్పండి.",
      },
      expected: ["Maybe he missed the bus.", "Maybe he got held up in traffic.", "Perhaps he is stuck in traffic."],
      options: ["Maybe he missed the bus.", "Maybe he miss the bus.", "He's always late. Very careless man."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "plural",
      situation: {
        en: "You have waited for Satish for fifteen minutes. Suggest waiting ten more minutes.",
        te: "సతీష్ గారి కోసం పదిహేను నిమిషాలుగా ఎదురుచూస్తున్నారు. ఇంకో పది నిమిషాలు చూద్దామని చెప్పండి.",
      },
      expected: ["Let's wait ten more minutes, then call him.", "Let's wait ten more minutes.", "Shall we wait ten more minutes?"],
      options: ["Let's wait ten more minutes, then call him.", "Let's wait ten more minute, then call him.", "Let's to wait ten more minutes, then call him."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Waiting for Satish", te: "సతీష్ గారి కోసం ఎదురుచూపు" },
    scene: {
      en: "The colony meeting should start now, but Satish has not come. Ayesha is waiting with you.",
      te: "కాలనీ మీటింగ్ ఇప్పుడు మొదలవ్వాలి, కానీ సతీష్ గారు రాలేదు. ఆయేషా గారు మీతో పాటు ఎదురుచూస్తున్నారు.",
    },
    partner: { en: "Ayesha (a colony member)", te: "ఆయేషా (కాలనీ సభ్యురాలు)" },
    skills: [
      { id: "guess", label: { en: "Guessing kindly", te: "మంచి మనసుతో ఊహించడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "It's ten past five. Where is Satish? He's never late.",
        te: "ఐదు దాటి పది నిమిషాలైంది. సతీష్ గారు ఎక్కడ? ఆయన ఎప్పుడూ ఆలస్యం చేయరు.",
        hint: { en: "Guess one reason, and say how he usually comes. Start with Maybe.", te: "ఒక కారణం ఊహించి, ఆయన మామూలుగా ఎలా వస్తారో చెప్పండి. Maybe తో మొదలుపెట్టండి." },
        replies: [
          { say: "Maybe he missed the bus. He comes by bus.", good: true, skill: "guess" },
          { say: "Maybe he missed the bus. He come by bus.", good: false, skill: "guess", fixIt: "he-she-s" },
          {
            say: "He's always like this. Very careless.",
            good: false,
            skill: "polite",
            react: { en: "That's not fair. He's usually on time.", te: "అది న్యాయం కాదండీ. ఆయన మామూలుగా టైమ్‌కే వస్తారు." },
          },
        ],
      },
      {
        partner: "He could have called us, though.",
        te: "కానీ ఆయన మనకి ఫోన్ చేసుండొచ్చు కదా.",
        hint: { en: "Guess that his phone is off, and offer to call him.", te: "ఆయన ఫోన్ ఆఫ్ అయ్యుంటుందని ఊహించి, మీరే ఫోన్ చేస్తానని చెప్పండి." },
        replies: [
          { say: "Perhaps his phone is switched off. Shall I call him?", good: true, skill: "guess" },
          { say: "Perhaps his phone is switched off. Shall I call to him?", good: false, skill: "guess", fixIt: "preposition" },
        ],
      },
      {
        partner: "Yes, please try. It's getting late.",
        te: "అవును, ప్రయత్నించండి. ఆలస్యం అవుతోంది.",
        hint: { en: "Say there is no answer, and ask if you should start without him.", te: "జవాబు లేదని చెప్పి, ఆయన లేకుండా మొదలుపెడదామా అని అడగండి." },
        replies: [
          { say: "There's no answer. Should we start without him?", good: true, skill: "guess" },
          { say: "There's no answer. We should start without him or not?", good: false, skill: "guess", fixIt: "question" },
        ],
      },
      {
        partner: "Wait, look! There he is, at the gate. Let's begin.",
        te: "ఆగండి, చూడండి! అదిగో, గేట్ దగ్గర ఉన్నారు. మొదలుపెడదాం.",
        hint: { en: "Say you are glad he came, and agree to start.", te: "ఆయన వచ్చినందుకు సంతోషం అని చెప్పి, మొదలుపెడదామని ఒప్పుకోండి." },
        replies: [
          { say: "Thank goodness he's here. Yes, let's start.", good: true, skill: "polite" },
          { say: "Thank goodness he's here. Yes, let's starting.", good: false, skill: "polite" },
        ],
      },
    ],
  },
};
