import type { Lesson } from "../../types";

/** Week 88, Day 2 (CURRICULUM §6): have something done for plans — I'm having my kitchen painted next week. We're having the colony water tank cleaned on Sunday. */
export const day: Lesson = {
  id: "got-it-done-having-it-painted",
  kind: "lesson",
  title: { en: "I'm Having It Painted", te: "పెయింట్ వేయిస్తున్నాను" },
  subtitle: "I'm having it done, I'll have it done",
  summary: {
    en: "Learn to talk about jobs you have arranged: I'm having my kitchen painted next week. I'll have the wiring checked before the rains.",
    te: "మీరు ముందే ఏర్పాటు చేసిన పనుల గురించి చెప్పడం నేర్చుకుందాం: I'm having my kitchen painted next week. I'll have the wiring checked before the rains.",
  },
  seo: {
    title: "I'm Having It Painted: Plans With Have Something Done in English for Telugu Speakers",
    description:
      "Say I'm having my kitchen painted next week and I'll have the wiring checked. Simple lessons for Telugu speakers on arranging jobs.",
  },
  pattern: [
    { text: "I", role: "who" },
    { text: "am having", role: "action" },
    { text: "my kitchen painted", role: "what" },
    { text: "next week", role: "when" },
  ],
  core: [
    { en: "I'm having my kitchen painted next week.", te: "వచ్చే వారం వంటగదికి పెయింట్ వేయిస్తున్నాను.", extra: ["paint"] },
    { en: "We're having the colony water tank cleaned on Sunday.", te: "ఆదివారం కాలనీ వాటర్ ట్యాంక్ శుభ్రం చేయిస్తున్నాం.", extra: ["in"] },
    { en: "I'll have the wiring checked before the rains.", te: "వర్షాలు మొదలయ్యే ముందు వైరింగ్ చెక్ చేయిస్తాను.", extra: ["check"] },
    { en: "When are you having the fans cleaned?", te: "ఫ్యాన్లు ఎప్పుడు శుభ్రం చేయిస్తున్నారు?", extra: ["do"] },
    { en: "We're having the old switchboard in the hall replaced.", te: "హాల్‌లో పాత స్విచ్‌బోర్డ్ మార్పిస్తున్నాం.", extra: ["replace"] },
    { en: "I'm having the damp wall repaired before the painter comes.", te: "పెయింటర్ వచ్చే ముందు చెమ్మ పట్టిన గోడ రిపేర్ చేయిస్తున్నాను.", extra: ["repair"] },
    { en: "We'll have pest control done before the painting starts.", te: "పెయింటింగ్ మొదలయ్యే ముందు పెస్ట్ కంట్రోల్ చేయిస్తాం.", extra: ["do"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Think of one job you plan to get done this month. Say it aloud: I'm having my … cleaned next week.",
    te: "ఈ నెలలో చేయించాలనుకున్న ఒక పని గుర్తు చేసుకోండి. గట్టిగా చెప్పండి: I'm having my … cleaned next week.",
  },
  words: [
    { en: "painter", te: "పెయింటర్, రంగులు వేసేవారు" },
    { en: "wiring", te: "వైరింగ్, కరెంట్ తీగలు" },
    { en: "damp", te: "చెమ్మ, తేమ" },
    { en: "switchboard", te: "స్విచ్‌బోర్డ్" },
    { en: "pest control", te: "పెస్ట్ కంట్రోల్, పురుగుల మందు కొట్టించడం" },
  ],
  grammar: ["causative", "present-continuous", "will"],
  topics: ["home", "neighbours", "time"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Plans: I'm having it done", te: "ప్లాన్: I'm having it done" },
      body: {
        en: "For a job you have arranged, say I'm having or I'll have, then the thing, then the past form: I'm having my kitchen painted. Someone else will do the work.",
        te: "ముందే ఏర్పాటు చేసిన పనికి I'm having లేదా I'll have, తర్వాత వస్తువు, తర్వాత past form: I'm having my kitchen painted. పని వేరేవాళ్ళు చేస్తారు.",
      },
      bridge: {
        te: ["వచ్చే వారం", "వంటగదికి", "పెయింట్", "వేయిస్తున్నాను"],
        en: [
          { text: "I", role: "who" },
          { text: "am having", role: "action" },
          { text: "my kitchen painted", role: "what" },
          { text: "next week", role: "when" },
        ],
      },
      examples: [
        { en: "I'm having my kitchen painted next week.", te: "వచ్చే వారం వంటగదికి పెయింట్ వేయిస్తున్నాను." },
        { en: "We're having the colony water tank cleaned on Sunday.", te: "ఆదివారం కాలనీ వాటర్ ట్యాంక్ శుభ్రం చేయిస్తున్నాం." },
        { en: "I'll have the wiring checked before the rains.", te: "వర్షాలు మొదలయ్యే ముందు వైరింగ్ చెక్ చేయిస్తాను." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "I'm having or I'll have?", te: "I'm having ఆ, I'll have ఆ?" },
      items: [
        {
          form: "I'm having … painted.",
          useFor: { en: "The plan is fixed; the day is set.", te: "ప్లాన్ ఖాయం; రోజు కూడా అనుకున్నారు." },
          example: { en: "I'm having my kitchen painted next week.", te: "వచ్చే వారం వంటగదికి పెయింట్ వేయిస్తున్నాను." },
        },
        {
          form: "We're having … cleaned.",
          useFor: { en: "A plan made by a group, like the colony.", te: "కాలనీ లాంటి గ్రూప్ కలిసి చేసిన ప్లాన్." },
          example: { en: "We're having the colony water tank cleaned on Sunday.", te: "ఆదివారం కాలనీ వాటర్ ట్యాంక్ శుభ్రం చేయిస్తున్నాం." },
        },
        {
          form: "I'll have … checked.",
          useFor: { en: "You decide now, or you promise.", te: "ఇప్పుడే నిర్ణయించినప్పుడు, లేదా మాట ఇచ్చినప్పుడు." },
          example: { en: "I'll have the wiring checked before the rains.", te: "వర్షాలు మొదలయ్యే ముందు వైరింగ్ చెక్ చేయిస్తాను." },
        },
        {
          form: "When are you having … done?",
          useFor: { en: "Ask about someone's plan.", te: "ఎదుటివారి ప్లాన్ గురించి అడగడానికి." },
          example: { en: "When are you having the fans cleaned?", te: "ఫ్యాన్లు ఎప్పుడు శుభ్రం చేయిస్తున్నారు?" },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "state-ing",
      wrong: "I am having two scooters at home.",
      right: "I have two scooters at home.",
      why: {
        en: "Use am having only for a plan or an action. For things you own, have is enough.",
        te: "am having ఒక ప్లాన్‌కి, ఒక పనికి మాత్రమే. మీ దగ్గర ఉన్న వస్తువులు చెప్పడానికి have చాలు.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "preposition",
      wrong: "We're having the tank cleaned in Sunday.",
      right: "We're having the tank cleaned on Sunday.",
      why: {
        en: "Days of the week take on, like on Monday. In is for months and years.",
        te: "వారంలో రోజులకి on వస్తుంది, on Monday లాగా. in నెలలకి, సంవత్సరాలకి.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "Last week you fixed a day with the painters: they will paint your house on Monday. What do you tell a neighbour?",
        te: "పోయిన వారమే పెయింటర్లతో రోజు ఖాయం చేశారు: సోమవారం మీ ఇంటికి రంగులు వేస్తారు. పక్కింటివారికి ఏం చెప్తారు?",
      },
      options: ["I'm having the house painted on Monday.", "I'm having the house paint on Monday.", "I having the house painted on Monday."],
      answer: 0,
      why: {
        en: "A fixed plan where others do the work takes I'm having, the thing and the past form painted.",
        te: "వేరేవాళ్ళు చేసే, ఖాయమైన ప్లాన్‌కి I'm having, వస్తువు, past form painted వస్తాయి.",
      },
    },
    {
      id: "p2",
      type: "passage",
      kind: "notice",
      heading: "Sai Nagar Residents' Association, Warangal",
      lines: [
        "Dear residents,",
        "We are having the colony water tank cleaned on Sunday, 12 March.",
        "There will be no water supply from 8 am to 4 pm that day.",
        "Please store enough water on Saturday night.",
        "We are also having the old pipes near Block B replaced.",
        "The work will be done by a team from the water board.",
        "Please do not park your vehicles near the tank that day.",
        "Thank you for your help.",
        "Anitha, Secretary",
      ],
      questions: [
        {
          prompt: { en: "What is happening on Sunday?", te: "ఆదివారం ఏం జరుగుతోంది?" },
          options: ["The water tank will be cleaned", "The water bill will go up", "Every flat will get new taps"],
          answer: 0,
          why: {
            en: "The second line says the association is having the tank cleaned that day.",
            te: "రెండో లైన్ ప్రకారం ఆ రోజు అసోసియేషన్ ట్యాంక్ శుభ్రం చేయిస్తోంది.",
          },
        },
        {
          prompt: { en: "When should residents store water?", te: "నీళ్ళు ఎప్పుడు పట్టుకుని ఉంచుకోవాలి?" },
          options: ["On Saturday night", "On Sunday morning", "After 4 pm on Sunday"],
          answer: 0,
          why: {
            en: "The fourth line asks people to fill water the night before the work.",
            te: "నాలుగో లైన్ ప్రకారం పని జరిగే ముందు రాత్రే నీళ్ళు పట్టుకోవాలి.",
          },
        },
        {
          prompt: { en: "Who will do the work?", te: "పని ఎవరు చేస్తారు?" },
          options: ["A team from the water board", "The residents themselves", "The secretary, Anitha"],
          answer: 0,
          why: {
            en: "The sixth line names the team; the association only arranges the job.",
            te: "ఆరో లైన్‌లో ఆ టీమ్ పేరు ఉంది; అసోసియేషన్ పని ఏర్పాటు మాత్రమే చేస్తోంది.",
          },
        },
      ],
    },
    {
      id: "p3",
      type: "fillBlank",
      sentence: "When are you having the fans ___?",
      te: "ఫ్యాన్లు ఎప్పుడు శుభ్రం చేయిస్తున్నారు?",
      options: ["cleaned", "clean", "cleaning"],
      answer: 0,
      why: {
        en: "After having and the thing, use the past form, because someone else does the cleaning.",
        te: "having, వస్తువు తర్వాత past form వాడాలి, ఎందుకంటే శుభ్రం చేసేది వేరేవాళ్ళు.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      sentence: "I'll have the wiring check before the rains.",
      wrongIndex: 4,
      fix: "I'll have the wiring checked before the rains.",
      why: {
        en: "After have and the thing, the action takes its past form, since an electrician does the checking.",
        te: "have, వస్తువు తర్వాత పని past form లో ఉండాలి; చెక్ చేసేది ఎలక్ట్రీషియన్ కదా.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "preposition",
      situation: {
        en: "A friend asks about your weekend. Painters are coming on Saturday to paint your hall. Tell her.",
        te: "మీ వీకెండ్ ప్లాన్ ఏంటని ఒక స్నేహితురాలు అడిగారు. శనివారం పెయింటర్లు వచ్చి మీ హాల్‌కి రంగు వేస్తారు. ఆవిడకి చెప్పండి.",
      },
      expected: ["I'm having my hall painted on Saturday.", "I'm having the hall painted on Saturday.", "I'm getting my hall painted on Saturday."],
      options: ["I'm having my hall painted on Saturday.", "I'm having my hall painted in Saturday.", "I'm having my hall paint on Saturday."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      situation: {
        en: "You decide right now: an electrician should check your wiring before the rains. Tell your neighbour.",
        te: "ఇప్పుడే నిర్ణయించారు: వర్షాల ముందు ఎలక్ట్రీషియన్‌తో వైరింగ్ చెక్ చేయించాలి. పక్కింటివారికి చెప్పండి.",
      },
      expected: ["I'll have the wiring checked before the rains.", "I'll get the wiring checked before the rains.", "I'll have my wiring checked before the rains."],
      options: ["I'll have the wiring checked before the rains.", "I'll have the wiring checking before the rains.", "I'll check the wiring by an electrician before the rains."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Booking an electrician", te: "ఎలక్ట్రీషియన్‌ని పిలిపించడం" },
    scene: {
      en: "You are having your house painted next week. First you call Kavitha, an electrician, to check the old wiring.",
      te: "వచ్చే వారం మీ ఇంటికి పెయింట్ వేయిస్తున్నారు. ముందు పాత వైరింగ్ చెక్ చేయించడానికి ఎలక్ట్రీషియన్ కవిత గారికి ఫోన్ చేశారు.",
    },
    partner: { en: "Kavitha (electrician)", te: "కవిత (ఎలక్ట్రీషియన్)" },
    voice: "a",
    skills: [
      { id: "done", label: { en: "Arranging a job", te: "పని ఏర్పాటు చేయడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Hello, Kavitha Electricals. How can I help you?",
        te: "హలో, కవిత ఎలక్ట్రికల్స్. చెప్పండి, ఏం కావాలి?",
        hint: { en: "Greet her, and say you want the wiring in your house checked.", te: "నమస్కారం చెప్పి, మీ ఇంట్లో వైరింగ్ చెక్ చేయించాలని చెప్పండి." },
        replies: [
          { say: "Good morning. I'd like to have the wiring in my house checked.", good: true, skill: "done" },
          { say: "Good morning. I want to check my wiring by you.", good: false, skill: "done" },
        ],
      },
      {
        partner: "Sure. Is there any problem with it?",
        te: "సరేనండీ. వైరింగ్‌లో ఏమైనా సమస్య ఉందా?",
        hint: { en: "Say there is no problem, but painters are coming next week.", te: "సమస్య ఏమీ లేదని, కానీ వచ్చే వారం పెయింటర్లు వస్తున్నారని చెప్పండి." },
        replies: [
          { say: "No problem as such, but I'm having the house painted next week.", good: true, skill: "done" },
          { say: "No problem as such, but I'm having the house painted in next week.", good: false, skill: "done", fixIt: "preposition" },
        ],
      },
      {
        partner: "Good idea. I can come tomorrow at ten. Is that okay?",
        te: "మంచి ఆలోచన. రేపు పదింటికి వస్తాను. మీకు ఓకేనా?",
        hint: { en: "Agree, and ask her to look at the old switchboard in the kitchen too.", te: "ఒప్పుకుని, వంటగదిలో పాత స్విచ్‌బోర్డ్ కూడా చూడమని అడగండి." },
        replies: [
          { say: "Yes, that's fine. Could you also look at the old switchboard in the kitchen?", good: true, skill: "polite" },
          {
            say: "Ten? Come at nine. I can't wait for you all day.",
            good: false,
            skill: "polite",
            react: { en: "Sorry, I have another job at nine. Ten is the earliest I can come.", te: "సారీ అండీ, తొమ్మిదింటికి వేరే పని ఉంది. పదింటి కంటే ముందు రాలేను." },
          },
        ],
      },
      {
        partner: "Sure. I'll bring new switches too, just in case.",
        te: "సరేనండీ. ఎందుకైనా మంచిది, కొత్త స్విచ్‌లు కూడా తెస్తాను.",
        hint: { en: "Thank her, and say you'll see her tomorrow.", te: "థాంక్స్ చెప్పి, రేపు కలుద్దామని చెప్పండి." },
        replies: [
          { say: "Thank you, Kavitha. See you tomorrow at ten.", good: true, skill: "polite" },
          { say: "Thanks you, Kavitha. See you tomorrow at ten.", good: false, skill: "polite" },
        ],
      },
    ],
  },
};
