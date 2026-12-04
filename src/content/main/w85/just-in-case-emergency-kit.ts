import type { Lesson } from "../../types";

/** Week 85, Day 5 (CURRICULUM §6): planning ahead with in case, unless and as long as — medicines, numbers, documents. */
export const day: Lesson = {
  id: "just-in-case-emergency-kit",
  kind: "lesson",
  title: { en: "My Emergency Kit", te: "నా ఎమర్జెన్సీ కిట్" },
  subtitle: "medicines, numbers, documents",
  summary: {
    en: "Plan ahead with in case, unless and as long as: I keep a week's tablets extra, in case the shop is closed. Unless it's an emergency, call the clinic before you go.",
    te: "in case, unless, as long as తో ముందే ప్లాన్ చేసుకుందాం: I keep a week's tablets extra, in case the shop is closed. Unless it's an emergency, call the clinic before you go.",
  },
  seo: {
    title: "Making an Emergency Kit in English for Telugu Speakers",
    description:
      "Say I keep a week's tablets extra, in case the shop is closed. Simple lessons for Telugu speakers on medicines, numbers and documents.",
  },
  pattern: [
    { text: "I", role: "who" },
    { text: "keep", role: "action" },
    { text: "a week's tablets extra,", role: "what" },
    { text: "in case the shop is closed.", role: "when" },
  ],
  core: [
    { en: "I keep a week's tablets extra, in case the shop is closed.", te: "షాప్ మూసి ఉంటుందేమో, ఒక వారానికి సరిపడా tablets ఎక్కువగా ఉంచుకుంటాను.", extra: ["will"] },
    { en: "Unless it's an emergency, call the clinic before you go.", te: "అత్యవసరం అయితే తప్ప, వెళ్ళే ముందు clinic కి ఫోన్ చేయండి.", extra: ["isn't"] },
    { en: "Keep your documents in a waterproof bag in case they get wet.", te: "తడిసిపోతాయేమో, మీ documents ని waterproof బ్యాగ్‌లో పెట్టుకోండి.", extra: ["gets"] },
    { en: "Keep a list of phone numbers on paper in case your phone dies.", te: "phone ఆగిపోతుందేమో, అవసరమైన phone నంబర్లు కాగితం మీద రాసి పెట్టుకోండి.", extra: ["die"] },
    { en: "I'll travel alone as long as someone meets me at the station.", te: "స్టేషన్‌లో ఎవరైనా కలిస్తే చాలు, ఒంటరిగా ప్రయాణం చేస్తాను.", extra: ["meet"] },
    { en: "Keep the doctor's number in your wallet in case someone needs to call.", te: "ఎవరైనా ఫోన్ చేయాల్సి వస్తుందేమో, డాక్టర్ నంబర్ మీ పర్సులో పెట్టుకోండి.", extra: ["will"] },
    { en: "You should check the kit every month, in case something has expired.", te: "ఏదైనా expire అయిపోయిందేమో, ప్రతి నెలా kit చెక్ చేసుకోవాలి.", extra: ["have"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Look at your medicines today. Check one expiry date, and write a short contact list on paper, in case your phone dies.",
    te: "ఈ రోజు మీ మందులు చూడండి. ఒక expiry date చెక్ చేసి, phone ఆగిపోతుందేమో, ముఖ్యమైన నంబర్లతో ఒక చిన్న contact list కాగితం మీద రాసి పెట్టుకోండి.",
  },
  words: [
    { en: "emergency kit", te: "అత్యవసరానికి పనికొచ్చే వస్తువుల సంచి" },
    { en: "essentials", te: "తప్పనిసరిగా కావాల్సినవి" },
    { en: "pill box", te: "మాత్రల డబ్బా (రోజుల వారీ గదులతో)" },
    { en: "waterproof", te: "నీళ్ళు లోపలికి పోనిది" },
    { en: "contact list", te: "ఫోన్ నంబర్ల జాబితా" },
  ],
  grammar: ["conditionals", "should-must-have-to", "present-perfect-continuous"],
  topics: ["health", "pharmacy", "travel"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "One plan, three ways", te: "ఒకే ప్లాన్, మూడు మాటలు" },
      body: {
        en: "Use in case to get ready, unless for the one exception, and as long as for your condition. All three take the present.",
        te: "సిద్ధం అవ్వడానికి in case, ఒక్క మినహాయింపుకి unless, షరతుకి as long as. మూడింటి తర్వాతా present వాడాలి.",
      },
      bridge: {
        te: ["షాప్ మూసి ఉంటుందేమో,", "నేను", "ఒక వారం tablets ఎక్కువ", "ఉంచుకుంటాను"],
        en: [
          { text: "I", role: "who" },
          { text: "keep", role: "action" },
          { text: "a week's tablets extra,", role: "what" },
          { text: "in case the shop is closed.", role: "when" },
        ],
      },
      examples: [
        { en: "I keep a week's tablets extra, in case the shop is closed.", te: "షాప్ మూసి ఉంటుందేమో, ఒక వారానికి సరిపడా tablets ఎక్కువగా ఉంచుకుంటాను." },
        { en: "Unless it's an emergency, call the clinic before you go.", te: "అత్యవసరం అయితే తప్ప, వెళ్ళే ముందు clinic కి ఫోన్ చేయండి." },
        { en: "Keep your documents in a waterproof bag in case they get wet.", te: "తడిసిపోతాయేమో, మీ documents ని waterproof బ్యాగ్‌లో పెట్టుకోండి." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "What goes in the kit?", te: "kit లో ఏం పెట్టాలి?" },
      items: [
        {
          form: "in case",
          useFor: { en: "Things you keep ready.", te: "ముందే సిద్ధంగా ఉంచుకునేవి." },
          example: { en: "Keep a list of phone numbers on paper in case your phone dies.", te: "phone ఆగిపోతుందేమో, అవసరమైన phone నంబర్లు కాగితం మీద రాసి పెట్టుకోండి." },
        },
        {
          form: "unless",
          useFor: { en: "A rule with one exception.", te: "ఒక్క మినహాయింపు ఉన్న నియమం." },
          example: { en: "Unless it's an emergency, call the clinic before you go.", te: "అత్యవసరం అయితే తప్ప, వెళ్ళే ముందు clinic కి ఫోన్ చేయండి." },
        },
        {
          form: "as long as",
          useFor: { en: "A plan that works with one condition.", te: "ఒక షరతు ఉంటే పనిచేసే ప్లాన్." },
          example: { en: "I'll travel alone as long as someone meets me at the station.", te: "స్టేషన్‌లో ఎవరైనా కలిస్తే చాలు, ఒంటరిగా ప్రయాణం చేస్తాను." },
        },
        {
          form: "should … in case",
          useFor: { en: "Advice to keep the kit useful.", te: "kit పనికొచ్చేలా ఉంచుకోవడానికి సలహా." },
          example: { en: "You should check the kit every month, in case something has expired.", te: "ఏదైనా expire అయిపోయిందేమో, ప్రతి నెలా kit చెక్ చేసుకోవాలి." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "duration",
      wrong: "I am taking these tablets since two years.",
      right: "I have been taking these tablets for two years.",
      why: {
        en: "For a time up to now, use have been with -ing, and for with a number of years; Telugu రెండేళ్ళుగా sounds like the present.",
        te: "ఇప్పటిదాకా సాగే కాలానికి have been + -ing, ఏళ్ళ లెక్కకి for; తెలుగు 'రెండేళ్ళుగా వేసుకుంటున్నాను' present లా వినిపిస్తుంది.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "indian-english",
      wrong: "Keep extra tablets in case you are out of station.",
      right: "Keep extra tablets in case you are out of town.",
      why: {
        en: "Out of station is an old Indian office phrase; others say out of town, or away.",
        te: "out of station మన పాత office మాట; బయటివాళ్ళు out of town, లేదా away అంటారు.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "be",
      prompt: {
        en: "Ask the pharmacist for extra tablets. You may come back late from Tirupati.",
        te: "pharmacist ని ఎక్కువ tablets అడగండి. తిరుపతి నుంచి తిరిగి రావడం ఆలస్యం కావచ్చు.",
      },
      options: [
        "I'd like some extra, in case I'm late coming back.",
        "I'd like some extra, in case I late coming back.",
        "I'd like some extra, in case I will be late coming back.",
      ],
      answer: 0,
      why: {
        en: "I needs am, here in I'm, and in case takes the present, not will.",
        te: "I తో am కావాలి (I'm లో ఉంది); in case తర్వాత present, will రాదు.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      fixIt: "he-she-s",
      sentence: "Keep a list of phone numbers on paper in case your phone ___.",
      te: "phone ఆగిపోతుందేమో, అవసరమైన phone నంబర్లు కాగితం మీద రాసి పెట్టుకోండి.",
      options: ["dies", "will die", "die"],
      answer: 0,
      why: {
        en: "After in case, use the present; one phone is like it, so the verb takes s.",
        te: "in case తర్వాత present వాడాలి; ఒక phone (it లాగా), అందుకే verb కి s.",
      },
    },
    {
      id: "p3",
      type: "choose",
      prompt: {
        en: "Krishna says: I'll travel alone as long as someone meets me at the station. What does he need?",
        te: "కృష్ణ గారు I'll travel alone as long as someone meets me at the station అన్నారు. ఆయనకి ఏం కావాలి?",
      },
      options: ["Someone to meet him at the station", "Someone to travel with him", "Nothing, because he likes to be alone"],
      answer: 0,
      why: {
        en: "As long as gives his one condition: a person waiting for him when he arrives.",
        te: "As long as ఆయన పెట్టిన ఒకే షరతు: ఆయన దిగినప్పుడు ఎవరైనా ఎదురుచూస్తుండాలి.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "article",
      sentence: "Keep your documents in waterproof bag in case they get wet.",
      wrongIndex: 4,
      fix: "Keep your documents in a waterproof bag in case they get wet.",
      why: {
        en: "One bag needs a before it, even with a describing word like waterproof.",
        te: "ఒక బ్యాగ్ కాబట్టి ముందు a కావాలి; waterproof లాంటి మాట మధ్యలో ఉన్నా అంతే.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "duration",
      situation: {
        en: "The pharmacist asks how long you have been taking your BP tablets. You started three years ago.",
        te: "మీ BP tablets ఎంత కాలంగా వేసుకుంటున్నారని pharmacist అడిగారు. మూడేళ్ళ క్రితం మొదలుపెట్టారు.",
      },
      expected: ["I've been taking them for three years.", "I have been taking them for three years.", "For three years."],
      options: ["I've been taking them for three years.", "I am taking them since three years.", "I've been taking them since three years."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "indian-english",
      situation: {
        en: "A friend asks why you keep a week's tablets extra. You may be away from your town.",
        te: "ఒక వారం tablets ఎక్కువగా ఎందుకు ఉంచుకుంటారని స్నేహితులు అడిగారు. మీరు ఊళ్ళో లేకపోవచ్చు.",
      },
      expected: ["In case I'm out of town.", "I keep them in case I'm away.", "Just in case I'm out of town and can't buy them."],
      options: ["In case I'm out of town.", "In case I'm out of station.", "In case I will be out of town."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Before a long train trip", te: "పెద్ద రైలు ప్రయాణానికి ముందు" },
    scene: {
      en: "Next week you are going to Delhi by train for two weeks. You ask Krishna, the pharmacist, for advice.",
      te: "వచ్చే వారం మీరు రెండు వారాల కోసం రైల్లో ఢిల్లీ వెళ్తున్నారు. pharmacist కృష్ణ గారి సలహా అడుగుతున్నారు.",
    },
    partner: { en: "Krishna (the pharmacist)", te: "కృష్ణ (pharmacist)" },
    voice: "b",
    skills: [
      { id: "kit", label: { en: "Planning ahead", te: "ముందే ప్లాన్ చేసుకోవడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Good morning! How can I help you today?",
        te: "గుడ్ మార్నింగ్! ఈ రోజు మీకు ఏం కావాలండీ?",
        hint: { en: "Greet him, tell him about your trip, and ask what you should carry.", te: "నమస్కారం చెప్పి, మీ ప్రయాణం గురించి చెప్పి, ఏం తీసుకెళ్ళాలో అడగండి." },
        replies: [
          { say: "Good morning. I'm going to Delhi by train for two weeks. What should I carry?", good: true, skill: "kit" },
          { say: "Good morning. I going to Delhi by train for two weeks. What should I carry?", good: false, skill: "kit", fixIt: "be" },
        ],
      },
      {
        partner: "First, put a week's extra tablets in a pill box, in case the train is late.",
        te: "ముందు, రైలు ఆలస్యం అవుతుందేమో, ఒక వారానికి సరిపడా tablets ఎక్కువగా pill box లో పెట్టుకోండి.",
        hint: { en: "Agree, and tell him how long you have taken your BP tablets: five years.", te: "ఒప్పుకుని, BP tablets ఎంత కాలంగా వేసుకుంటున్నారో చెప్పండి: ఐదేళ్ళు." },
        replies: [
          { say: "Good idea. I've been taking BP tablets for five years.", good: true, skill: "kit" },
          { say: "Good idea. I am taking BP tablets since five years.", good: false, skill: "kit", fixIt: "duration" },
        ],
      },
      {
        partner: "Then carry your prescription too, unless you have a photo of it on your phone.",
        te: "అయితే prescription కూడా తీసుకెళ్ళండి, phone లో దాని ఫోటో ఉంటే తప్ప.",
        hint: { en: "Say you have a photo, and ask if a paper copy is better too.", te: "ఫోటో ఉందని చెప్పి, కాగితం కాపీ కూడా ఉంటే మంచిదా అని అడగండి." },
        replies: [
          { say: "I have a photo, but should I carry a paper copy too?", good: true, skill: "kit" },
          {
            say: "I know all this already. Just give me the tablets.",
            good: false,
            skill: "polite",
            react: { en: "Sorry, I only want your trip to go well.", te: "సారీ అండీ, మీ ప్రయాణం బాగా జరగాలనే చెప్తున్నాను." },
          },
        ],
      },
      {
        partner: "Yes, in case your phone dies. And pack the essentials: plasters, ORS and a thermometer.",
        te: "అవును, phone ఆగిపోతుందేమో. తప్పనిసరిగా కావాల్సినవి కూడా పెట్టుకోండి: ప్లాస్టర్లు, ORS, థర్మామీటర్.",
        hint: { en: "Thank him, and say when you will make the kit: tonight.", te: "థాంక్స్ చెప్పి, kit ఎప్పుడు తయారు చేస్తారో చెప్పండి: ఈ రాత్రే." },
        replies: [
          { say: "Thank you so much. I'll make the kit tonight.", good: true, skill: "polite" },
          { say: "Thank you so much. I'll making the kit tonight.", good: false, skill: "polite" },
        ],
      },
    ],
  },
};
