import type { Lesson } from "../../types";

/**
 * Week 94, Day 3 (CURRICULUM §6): Checkpoint 7 — getting it done, with the passive (Week 87), have something done
 * (Week 88), make and do (Week 90) and phrasal verbs: I had the meter checked, but the bill still hasn't been corrected.
 */
export const day: Lesson = {
  id: "longer-talk-getting-it-done",
  kind: "lesson",
  title: { en: "Getting It Done", te: "పని చేయించడం" },
  subtitle: "I had the meter checked",
  summary: {
    en: "Sort out a problem through other people, with the passive, have something done and phrasal verbs: I had the meter checked, but the bill still hasn't been corrected.",
    te: "passive, have something done, phrasal verbs వాడి, ఇతరుల ద్వారా పని జరిపించుకోండి: I had the meter checked, but the bill still hasn't been corrected.",
  },
  seo: {
    title: "Sorting Out a High Electricity Bill in English for Telugu Speakers",
    description:
      "Say I had the meter checked, but the bill still hasn't been corrected. A lesson for Telugu speakers on getting things done.",
  },
  pattern: [
    { text: "I", role: "who" },
    { text: "had", role: "action" },
    { text: "the meter checked", role: "what" },
    { text: "last week", role: "when" },
  ],
  core: [
    { en: "I had the meter checked last week.", te: "పోయిన వారం మీటర్ చెక్ చేయించాను.", extra: ["check"] },
    { en: "The bill still hasn't been corrected.", te: "బిల్లు ఇంకా సరిచేయలేదు.", extra: ["didn't"] },
    { en: "Could you do me a favour and follow it up?", te: "కొంచెం నాకో సాయం చేసి, ఆ పని ఫాలో అప్ చేస్తారా?", extra: ["make"] },
    { en: "My bill has gone up to four thousand rupees this month.", te: "ఈ నెల నా బిల్లు నాలుగు వేల రూపాయలకి పెరిగిపోయింది.", extra: ["went"] },
    { en: "We usually use about two hundred units a month.", te: "మేము మామూలుగా నెలకి దాదాపు రెండు వందల units వాడతాం.", extra: ["unit"] },
    { en: "The lineman said the old meter was faulty.", te: "పాత మీటర్ పాడైందని లైన్‌మన్ గారు చెప్పారు.", extra: ["is"] },
    { en: "When will the revised bill be sent?", te: "సరిచేసిన బిల్లు ఎప్పుడు పంపిస్తారు?", extra: ["send"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Look at your latest electricity bill. Find the units and say one sentence about them, like: We used two hundred units this month.",
    te: "మీ తాజా కరెంట్ బిల్లు చూడండి. units ఎన్నో చూసి, దాని గురించి ఒక వాక్యం చెప్పండి: We used two hundred units this month.",
  },
  words: [
    { en: "units", te: "units (కరెంట్ కొలత)" },
    { en: "revised bill", te: "సరిచేసిన బిల్లు" },
    { en: "inflated", te: "అసలు కంటే ఎక్కువగా వేసిన" },
    { en: "billing section", te: "బిల్లుల విభాగం" },
    { en: "assistant engineer", te: "అసిస్టెంట్ ఇంజనీర్ (AE)" },
  ],
  grammar: ["causative", "passive-voice", "phrasal-verbs", "idioms-collocations"],
  topics: ["home", "offices", "money"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Getting a problem sorted out", te: "సమస్య తీర్చుకోవడం" },
      body: {
        en: "Say what you had done: I had the meter checked. Say what nobody has done yet: The bill hasn't been corrected. Then ask for help: Could you follow it up?",
        te: "మీరు ఏం చేయించారో, ఇంకా ఏం జరగలేదో చెప్పండి: I had the meter checked; the bill hasn't been corrected. తర్వాత సాయం అడగండి: Could you follow it up?",
      },
      bridge: {
        te: ["పోయిన వారం", "మీటర్", "చెక్ చేయించాను"],
        en: [
          { text: "I", role: "who" },
          { text: "had", role: "action" },
          { text: "the meter checked", role: "what" },
          { text: "last week", role: "when" },
        ],
      },
      examples: [
        { en: "I had the meter checked last week.", te: "పోయిన వారం మీటర్ చెక్ చేయించాను." },
        { en: "The bill still hasn't been corrected.", te: "బిల్లు ఇంకా సరిచేయలేదు." },
        { en: "Could you do me a favour and follow it up?", te: "కొంచెం నాకో సాయం చేసి, ఆ పని ఫాలో అప్ చేస్తారా?" },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Who did the work?", te: "పని ఎవరు చేశారు?" },
      items: [
        {
          form: "I checked it.",
          useFor: { en: "You did it yourself.", te: "మీరే స్వయంగా చేశారు." },
          example: { en: "I checked the fuse myself.", te: "ఫ్యూజ్ నేనే చెక్ చేశాను." },
        },
        {
          form: "I had it checked.",
          useFor: { en: "You asked someone else to do it.", te: "వేరేవాళ్ళతో చేయించారు." },
          example: { en: "I had the meter checked last week.", te: "పోయిన వారం మీటర్ చెక్ చేయించాను." },
        },
        {
          form: "It has been checked.",
          useFor: { en: "The work matters, not the person.", te: "ఎవరు చేశారన్నది కాదు, పని ముఖ్యం." },
          example: { en: "The meter has been checked twice.", te: "మీటర్‌ని రెండుసార్లు చెక్ చేశారు." },
        },
        {
          form: "follow it up",
          useFor: { en: "Keep asking until the work is done; it goes in the middle.", te: "పని పూర్తయ్యే వరకు అడుగుతూ ఉండటం; it మధ్యలో వస్తుంది." },
          example: { en: "Could you do me a favour and follow it up?", te: "కొంచెం నాకో సాయం చేసి, ఆ పని ఫాలో అప్ చేస్తారా?" },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "indian-english",
      wrong: "Please revert back with the revised bill.",
      right: "Please get back to me with the revised bill.",
      why: {
        en: "Revert back is Indian office English and confuses others; say get back to me, or reply.",
        te: "revert back మన ఆఫీసుల ఇంగ్లీష్, బయటివాళ్ళకి అర్థం కాదు; get back to me లేదా reply అనండి.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "preposition",
      wrong: "I want to discuss about my electricity bill.",
      right: "I want to discuss my electricity bill.",
      why: {
        en: "Discuss already means talk about, so it takes no about after it.",
        te: "discuss అంటేనే 'గురించి మాట్లాడటం', అందుకే దాని తర్వాత about రాదు.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "he-she-s",
      prompt: {
        en: "Tell the assistant engineer about the lineman: he comes to read the meter on the fifth of every month.",
        te: "లైన్‌మన్ గురించి AE గారికి చెప్పండి: ప్రతి నెల ఐదో తారీఖున ఆయన మీటర్ రీడింగ్‌కి వస్తారు.",
      },
      options: ["The lineman comes on the fifth of every month.", "The lineman come on the fifth of every month.", "The lineman is coming on the fifth of every month."],
      answer: 0,
      why: {
        en: "A monthly habit of one person takes the simple form with s, never -ing.",
        te: "ఒక్కరి నెలవారీ అలవాటుకి మామూలు form తో పాటు s; -ing రాదు.",
      },
    },
    {
      id: "p2",
      type: "passage",
      kind: "letter",
      heading: "Electricity Department, Vijayawada",
      lines: [
        "Dear Customer,",
        "Your complaint about a high bill has been registered.",
        "Your meter was tested on 12 March and found faulty.",
        "A new meter will be installed within seven days.",
        "Your bill for February has been revised to 1850 rupees.",
        "The revised bill will be sent to you by SMS.",
        "Please pay it by 31 March to avoid a late fee.",
        "For questions, call the billing section between 10 am and 5 pm.",
        "Assistant Engineer, Operation Section",
      ],
      questions: [
        {
          prompt: { en: "What was wrong with the meter?", te: "మీటర్‌కి ఏమైంది?" },
          options: ["It was faulty.", "It was stolen.", "It was never read."],
          answer: 0,
          why: {
            en: "The third line says the test showed the meter was not working properly.",
            te: "మూడో లైన్ ప్రకారం టెస్ట్ చేస్తే మీటర్ సరిగా పనిచేయట్లేదని తేలింది.",
          },
        },
        {
          prompt: { en: "How will the customer get the new bill?", te: "కొత్త బిల్లు ఎలా వస్తుంది?" },
          options: ["By SMS", "By post", "At the office counter"],
          answer: 0,
          why: {
            en: "The sixth line says the revised bill comes as a message on the phone.",
            te: "ఆరో లైన్ ప్రకారం సరిచేసిన బిల్లు ఫోన్‌కి మెసేజ్‌గా వస్తుంది.",
          },
        },
        {
          prompt: { en: "What happens if the bill is paid after 31 March?", te: "31 మార్చి తర్వాత కడితే ఏమవుతుంది?" },
          options: ["There is a late fee.", "The power is cut that day.", "Nothing at all."],
          answer: 0,
          why: {
            en: "The seventh line asks for payment by that date, so paying later costs extra.",
            te: "ఏడో లైన్ ప్రకారం ఆ తారీఖు లోగా కట్టాలి; ఆలస్యమైతే అదనపు చార్జ్ పడుతుంది.",
          },
        },
      ],
    },
    {
      id: "p3",
      type: "fillBlank",
      fixIt: "indian-english",
      sentence: "I'd like to ___ a complaint about my bill.",
      te: "నా బిల్లు గురించి కంప్లైంట్ ఇవ్వాలనుకుంటున్నాను.",
      options: ["make", "do", "give"],
      answer: 0,
      why: {
        en: "English says make a complaint; give and do come from Telugu కంప్లైంట్ ఇవ్వడం, చేయడం.",
        te: "ఇంగ్లీష్‌లో make a complaint అంటారు; 'కంప్లైంట్ ఇవ్వడం, చేయడం' అని తెలుగులో అంటాం కాబట్టి give, do వచ్చేస్తాయి.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      sentence: "I got the meter check by the lineman.",
      wrongIndex: 3,
      fix: "I got the meter checked by the lineman.",
      why: {
        en: "After get or have plus the thing, the verb takes the -ed form, because someone else did the work.",
        te: "get / have + వస్తువు తర్వాత verb -ed form లో ఉంటుంది; పని వేరేవాళ్ళు చేశారు కాబట్టి.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "question",
      situation: {
        en: "At the billing section, ask when the revised bill will be sent.",
        te: "బిల్లింగ్ సెక్షన్‌లో, సరిచేసిన బిల్లు ఎప్పుడు పంపిస్తారో అడగండి.",
      },
      expected: ["When will the revised bill be sent?", "When will you send the revised bill?", "Could you tell me when the revised bill will be sent?"],
      options: ["When will the revised bill be sent?", "When the revised bill will be sent?", "When will the revised bill send?"],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      situation: {
        en: "A neighbour asks if you fixed the meter yourself. The lineman did it for you.",
        te: "మీటర్ మీరే బాగు చేశారా అని పక్కింటివారు అడుగుతున్నారు. లైన్‌మన్ గారు చేసి పెట్టారు.",
      },
      expected: ["No, I had it fixed by the lineman.", "No, I got the lineman to fix it.", "No, the lineman fixed it."],
      options: ["No, I had it fixed by the lineman.", "No, I fixed it by the lineman.", "No, I had it fix by the lineman."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "The high bill", te: "ఎక్కువ వచ్చిన బిల్లు" },
    scene: {
      en: "Your bill is three times higher this month. The lineman checked the meter, but the bill hasn't changed. You go to the electricity office.",
      te: "ఈ నెల మీ బిల్లు మూడు రెట్లు ఎక్కువ వచ్చింది. లైన్‌మన్ గారు మీటర్ చెక్ చేశారు, కానీ బిల్లు మారలేదు. మీరు కరెంట్ ఆఫీసుకి వెళ్ళారు.",
    },
    partner: { en: "Swapna (the billing clerk)", te: "స్వప్న (బిల్లింగ్ క్లర్క్)" },
    skills: [
      { id: "explain", label: { en: "Explaining the problem", te: "సమస్య వివరించడం" } },
      { id: "polite", label: { en: "Firm and polite", te: "గట్టిగా, మర్యాదగా" } },
    ],
    turns: [
      {
        partner: "Good morning. How can I help you?",
        te: "గుడ్ మార్నింగ్. ఏం కావాలండీ?",
        hint: { en: "Greet her, and say your bill is much higher than usual.", te: "నమస్కారం చెప్పి, మీ బిల్లు మామూలు కంటే చాలా ఎక్కువ వచ్చిందని చెప్పండి." },
        replies: [
          { say: "Good morning. My bill this month is much higher than usual.", good: true, skill: "explain" },
          { say: "Good morning. I want to discuss about my bill.", good: false, skill: "explain", fixIt: "preposition" },
        ],
      },
      {
        partner: "I see. How many units do you usually use?",
        te: "అలాగా. మామూలుగా ఎన్ని units వాడతారు?",
        hint: { en: "Say about two hundred a month, but this bill shows six hundred.", te: "నెలకి దాదాపు రెండు వందలు, కానీ ఈ బిల్లులో ఆరు వందలు చూపిస్తోందని చెప్పండి." },
        replies: [
          { say: "About two hundred a month, but this bill shows six hundred units.", good: true, skill: "explain" },
          { say: "About two hundred unit a month, but this bill shows six hundred unit.", good: false, skill: "explain", fixIt: "plural" },
        ],
      },
      {
        partner: "That's a big jump. Has the meter been checked?",
        te: "చాలా పెద్ద తేడా. మీటర్ చెక్ చేయించారా?",
        hint: { en: "Say yes, the lineman checked it last week, and it was faulty.", te: "అవును అని చెప్పండి: పోయిన వారం లైన్‌మన్ గారు చెక్ చేశారు, మీటర్ పాడైందని తేలింది." },
        replies: [
          { say: "Yes, I had it checked last week. The lineman said it was faulty.", good: true, skill: "explain" },
          { say: "Yes, I had it check last week. The lineman said it was faulty.", good: false, skill: "explain" },
          {
            say: "Of course! Your office always sends wrong bills.",
            good: false,
            skill: "polite",
            react: { en: "Please, there's no need to say that. Let me check your file.", te: "అలా అనకండి. మీ ఫైల్ చూస్తాను." },
          },
        ],
      },
      {
        partner: "I'll send your file to the assistant engineer today. The revised bill will come in ten days.",
        te: "ఈ రోజే మీ ఫైల్ అసిస్టెంట్ ఇంజనీర్ గారికి పంపిస్తాను. పది రోజుల్లో సరిచేసిన బిల్లు వస్తుంది.",
        hint: { en: "Thank her, say you'll come back if it doesn't arrive, and say goodbye.", te: "థాంక్స్ చెప్పి, బిల్లు రాకపోతే మళ్ళీ వస్తానని చెప్పి, బై చెప్పండి." },
        replies: [
          { say: "Thank you for your help. I'll come back if it doesn't arrive.", good: true, skill: "polite" },
          { say: "Thank you. Please do the needful.", good: false, skill: "polite", fixIt: "indian-english" },
        ],
      },
    ],
  },
};
