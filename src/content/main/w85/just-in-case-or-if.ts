import type { Lesson } from "../../types";

/** Week 85, Day 4 (CURRICULUM §6): in case (get ready before) vs if (act when it happens) — Keep a torch ready in case the power goes. If the power goes, call this number. */
export const day: Lesson = {
  id: "just-in-case-or-if",
  kind: "lesson",
  title: { en: "In Case or If?", te: "In case ఆ, If ఆ?" },
  subtitle: "ready now, or act when it happens",
  summary: {
    en: "Learn the difference: Keep a torch ready in case the power goes, so you get ready now. If the power goes, call this number, so you act when it happens.",
    te: "తేడా నేర్చుకుందాం: Keep a torch ready in case the power goes అంటే ఇప్పుడే సిద్ధం అవ్వడం. If the power goes, call this number అంటే జరిగినప్పుడు చేయడం.",
  },
  seo: {
    title: "In Case or If in English for Telugu Speakers",
    description:
      "Say Keep a torch ready in case the power goes, and If the power goes, call this number. Simple lessons for Telugu speakers on in case and if.",
  },
  pattern: [
    { text: "Keep", role: "action" },
    { text: "a torch ready", role: "what" },
    { text: "in case the power goes.", role: "when" },
  ],
  core: [
    { en: "Keep a torch ready in case the power goes.", te: "కరెంట్ పోతుందేమో, టార్చ్ సిద్ధంగా పెట్టుకోండి.", extra: ["will"] },
    { en: "If the power goes, call this number.", te: "కరెంట్ పోతే, ఈ నంబర్‌కి ఫోన్ చేయండి.", extra: ["will"] },
    { en: "Fill some buckets with water in case the supply stops.", te: "నీళ్ళ సరఫరా ఆగిపోతుందేమో, కొన్ని బకెట్లలో నీళ్ళు పట్టి పెట్టుకోండి.", extra: ["bucket"] },
    { en: "If the winds get strong, stay away from the windows.", te: "గాలి ఎక్కువైతే, కిటికీలకు దూరంగా ఉండండి.", extra: ["will"] },
    { en: "Charge your phone tonight in case there's no power tomorrow.", te: "రేపు కరెంట్ ఉండదేమో, ఈ రాత్రే phone ఛార్జ్ చేసుకోండి.", extra: ["will"] },
    { en: "If they ask us to leave, we'll go to the relief camp at the school.", te: "ఖాళీ చేయమని చెప్తే, స్కూల్‌లో పెట్టిన relief camp కి వెళ్తాం.", extra: ["will"] },
    { en: "Tie down anything loose on the terrace in case the wind is strong.", te: "గాలి బలంగా వీస్తుందేమో, టెర్రస్ మీద కదిలే వస్తువులన్నీ కట్టేయండి.", extra: ["will"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Check your torch or emergency light today. Then say both: I keep it ready in case the power goes. If the power goes, I'll use it.",
    te: "ఈ రోజు మీ టార్చ్ గానీ emergency light గానీ పని చేస్తుందో చూడండి. తర్వాత రెండూ చెప్పండి: I keep it ready in case the power goes. If the power goes, I'll use it.",
  },
  words: [
    { en: "strong winds", te: "బలమైన గాలులు" },
    { en: "low-lying area", te: "లోతట్టు ప్రాంతం" },
    { en: "evacuate", te: "ఖాళీ చేయించి, సురక్షిత చోటుకి తరలించడం" },
    { en: "tie down", te: "కదలకుండా కట్టేయడం" },
    { en: "stock up", te: "ముందే సరుకులు కొని పెట్టుకోవడం" },
  ],
  grammar: ["conditionals", "imperatives", "question-words"],
  topics: ["weather", "home", "neighbours"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Before or when it happens?", te: "జరగకముందా, జరిగినప్పుడా?" },
      body: {
        en: "In case: you get ready now, before anything happens. If: you act only when it happens. Both take the present after them.",
        te: "In case: ఏమీ జరగకముందే ఇప్పుడే సిద్ధం అవుతాం. If: జరిగినప్పుడే ఏదైనా చేస్తాం. రెండింటి తర్వాతా present వాడాలి.",
      },
      bridge: {
        te: ["కరెంట్ పోతుందేమో,", "టార్చ్", "సిద్ధంగా పెట్టుకోండి"],
        en: [
          { text: "Keep", role: "action" },
          { text: "a torch ready", role: "what" },
          { text: "in case the power goes.", role: "when" },
        ],
      },
      examples: [
        { en: "Keep a torch ready in case the power goes.", te: "కరెంట్ పోతుందేమో, టార్చ్ సిద్ధంగా పెట్టుకోండి." },
        { en: "If the power goes, call this number.", te: "కరెంట్ పోతే, ఈ నంబర్‌కి ఫోన్ చేయండి." },
        { en: "Fill some buckets with water in case the supply stops.", te: "నీళ్ళ సరఫరా ఆగిపోతుందేమో, కొన్ని బకెట్లలో నీళ్ళు పట్టి పెట్టుకోండి." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "In case or if?", te: "In case ఆ, If ఆ?" },
      items: [
        {
          form: "… in case …",
          useFor: { en: "Do it now, to be ready.", te: "సిద్ధంగా ఉండటానికి ఇప్పుడే చేయండి." },
          example: { en: "Keep a torch ready in case the power goes.", te: "కరెంట్ పోతుందేమో, టార్చ్ సిద్ధంగా పెట్టుకోండి." },
        },
        {
          form: "If …, do this.",
          useFor: { en: "Do it only when it happens.", te: "అది జరిగినప్పుడు మాత్రమే చేయండి." },
          example: { en: "If the power goes, call this number.", te: "కరెంట్ పోతే, ఈ నంబర్‌కి ఫోన్ చేయండి." },
        },
        {
          form: "If …, we'll …",
          useFor: { en: "Your plan for when the problem comes.", te: "సమస్య వచ్చినప్పుడు మీరు ఏం చేస్తారో ఆ ప్లాన్." },
          example: { en: "If they ask us to leave, we'll go to the relief camp at the school.", te: "ఖాళీ చేయమని చెప్తే, స్కూల్‌లో పెట్టిన relief camp కి వెళ్తాం." },
        },
        {
          form: "In case of …",
          useFor: { en: "On notices and signs, before a thing: it means if there is.", te: "నోటీసులు, బోర్డుల మీద, ఒక పదం ముందు: 'ఒకవేళ … అయితే' అని అర్థం." },
          example: { en: "In case of emergency, call one one two.", te: "అత్యవసరమైతే 112 కి ఫోన్ చేయండి." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "question",
      wrong: "What we should do if the power goes?",
      right: "What should we do if the power goes?",
      why: {
        en: "In a question, should comes before we; Telugu keeps the normal order, so we forget.",
        te: "ప్రశ్నలో should, we కంటే ముందు వస్తుంది; తెలుగులో వరుస మారదు, అందుకే మర్చిపోతాం.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "plural",
      wrong: "Keep two candle and a matchbox ready.",
      right: "Keep two candles and a matchbox ready.",
      why: {
        en: "After two, the thing takes s; we feel two already shows more than one, but English still needs s.",
        te: "two తర్వాత s చేర్చాలి; two అంటేనే ఎక్కువ అని s వదిలేస్తాం, కానీ ఇంగ్లీష్‌లో s కావాలి.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "Geetha says: Keep a torch ready in case the power goes. When should you get the torch ready?",
        te: "గీత గారు Keep a torch ready in case the power goes అన్నారు. టార్చ్ ఎప్పుడు సిద్ధం చేసుకోవాలి?",
      },
      options: ["Now, before the power goes", "Only after the power goes", "Only if Geetha calls you"],
      answer: 0,
      why: {
        en: "In case means you get ready before the problem; you don't wait for the power to go.",
        te: "In case అంటే సమస్య రాకముందే సిద్ధం అవ్వడం; కరెంట్ పోయేదాకా ఆగకూడదు.",
      },
    },
    {
      id: "p2",
      type: "readIt",
      kind: "message",
      heading: "Electricity Department",
      lines: [
        "Dear customer, power supply will be off on 14 March from 9 am to 3 pm.",
        "This is for line repair work in Ward 12.",
        "Please charge your phones and store water in advance.",
        "We are sorry for the trouble.",
      ],
      prompt: { en: "This message came on your phone. When will the power be off?", te: "ఈ message మీ phone కి వచ్చింది. కరెంట్ ఎప్పుడు ఉండదు?" },
      options: ["On 14 March, from 9 am to 3 pm", "Every day, from 9 am to 3 pm", "On 14 March, all night"],
      answer: 0,
      why: {
        en: "The first line gives one day and a daytime slot for the repair work.",
        te: "మొదటి లైన్‌లో రిపేర్ పని కోసం ఒక రోజు, పగటి పూట టైమ్ ఉన్నాయి.",
      },
      say: "Power supply will be off on 14 March from 9 am to 3 pm.",
    },
    {
      id: "p3",
      type: "fillBlank",
      sentence: "Fill some buckets with water ___ the supply stops tomorrow.",
      te: "రేపు నీళ్ళ సరఫరా ఆగిపోతుందేమో, కొన్ని బకెట్లలో నీళ్ళు పట్టి పెట్టుకోండి.",
      options: ["in case", "unless", "as long as"],
      answer: 0,
      why: {
        en: "You fill them now, before the problem, so in case fits; unless means if not.",
        te: "సమస్య రాకముందే ఇప్పుడే నింపుతున్నారు, అందుకే in case; unless అంటే 'if not'.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "state-ing",
      sentence: "Our colony is having a safety meeting every month.",
      wrongIndex: 3,
      fix: "Our colony has a safety meeting every month.",
      why: {
        en: "Something that happens every month takes the simple present, not is having.",
        te: "ప్రతి నెలా జరిగేదానికి simple present; is having కాదు.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "question",
      situation: {
        en: "There is a cyclone warning. Ask Geetha, the colony secretary, what to do when the power goes.",
        te: "తుఫాను హెచ్చరిక ఉంది. కరెంట్ పోతే ఏం చేయాలో కాలనీ సెక్రటరీ గీత గారిని అడగండి.",
      },
      expected: ["What should we do if the power goes?", "What should I do if the power goes?", "If the power goes, what should we do?"],
      options: ["What should we do if the power goes?", "What we should do if the power goes?", "What should we do if the power will go?"],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      situation: {
        en: "Your neighbour asks why you are filling buckets today. The water supply might stop tomorrow.",
        te: "ఈ రోజు బకెట్లు ఎందుకు నింపుతున్నారని పక్కింటివారు అడిగారు. రేపు నీళ్ళ సరఫరా ఆగిపోవచ్చు.",
      },
      expected: ["In case the water supply stops tomorrow.", "I'm filling them in case the supply stops.", "Just in case the water stops tomorrow."],
      options: ["In case the water supply stops tomorrow.", "In case the water supply will stop tomorrow.", "Unless the water supply stops tomorrow."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "The cyclone plan", te: "తుఫాను ప్లాన్" },
    scene: {
      en: "There is a cyclone warning on the news. Geetha, the colony secretary, comes to your door with the plan.",
      te: "వార్తల్లో తుఫాను హెచ్చరిక వచ్చింది. కాలనీ సెక్రటరీ గీత గారు ప్లాన్ చెప్పడానికి మీ ఇంటికి వచ్చారు.",
    },
    partner: { en: "Geetha (the colony secretary)", te: "గీత (కాలనీ సెక్రటరీ)" },
    skills: [
      { id: "plan", label: { en: "In case and if", te: "in case, if వాడటం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Good evening. The cyclone may reach the coast tomorrow night, with strong winds.",
        te: "గుడ్ ఈవెనింగ్. రేపు రాత్రి బలమైన గాలులతో తుఫాను తీరాన్ని తాకొచ్చు.",
        hint: { en: "Thank her, and ask about the plan for a power cut.", te: "థాంక్స్ చెప్పి, కరెంట్ పోతే ఏం చేయాలో అడగండి." },
        replies: [
          { say: "Thank you for telling us. What should we do if the power goes?", good: true, skill: "plan" },
          { say: "Thank you for telling us. What we should do if the power goes?", good: false, skill: "plan", fixIt: "question" },
        ],
      },
      {
        partner: "Keep torches and a power bank ready, in case it goes for a long time.",
        te: "ఎక్కువ సేపు పోతుందేమో, టార్చ్‌లు, power bank సిద్ధంగా పెట్టుకోండి.",
        hint: { en: "Say you have a torch, and ask about drinking water.", te: "మీ దగ్గర టార్చ్ ఉందని చెప్పి, మంచినీళ్ళ గురించి అడగండి." },
        replies: [
          { say: "I have a torch. What about drinking water?", good: true, skill: "plan" },
          { say: "I am having a torch. What about drinking water?", good: false, skill: "plan", fixIt: "state-ing" },
        ],
      },
      {
        partner: "Fill some buckets tonight in case the water supply stops. And stock up on dry food.",
        te: "నీళ్ళ సరఫరా ఆగిపోతుందేమో, ఈ రాత్రే కొన్ని బకెట్లు నింపుకోండి. పొడి ఆహారం కూడా తెచ్చి పెట్టుకోండి.",
        hint: { en: "Agree, and ask where to go if everyone has to leave.", te: "ఒప్పుకుని, అందరూ ఖాళీ చేయాల్సి వస్తే ఎక్కడికి వెళ్ళాలో అడగండి." },
        replies: [
          { say: "Okay. And if we have to leave, where should we go?", good: true, skill: "plan" },
          {
            say: "Why are you scaring everyone? Nothing will happen.",
            good: false,
            skill: "polite",
            react: { en: "I'm not scaring anyone. It's better to be ready.", te: "నేను ఎవర్నీ భయపెట్టట్లేదండీ. సిద్ధంగా ఉండటం మంచిది." },
          },
        ],
      },
      {
        partner: "Our street is a low-lying area. If the officials ask us to evacuate, we'll all go to the relief camp at the school.",
        te: "మన వీధి లోతట్టు ప్రాంతం. అధికారులు ఖాళీ చేయమంటే, అందరం స్కూల్‌లోని relief camp కి వెళ్తాం.",
        hint: { en: "Thank her, and offer to help the older people in the colony.", te: "థాంక్స్ చెప్పి, కాలనీలోని పెద్దవాళ్ళకి సాయం చేస్తానని చెప్పండి." },
        replies: [
          { say: "Thank you, Geetha. I'll help the older people get there.", good: true, skill: "polite" },
          { say: "Thank you, Geetha. I'll help the older peoples get there.", good: false, skill: "polite", fixIt: "plural" },
        ],
      },
    ],
  },
};
