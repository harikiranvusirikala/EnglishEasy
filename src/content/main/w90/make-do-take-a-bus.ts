import type { Lesson } from "../../types";

/** Week 90, Day 3 (CURRICULUM §6): take a bus, take medicine, take a photo, take time, take a break — Take your medicine after food. It takes about two hours to get to Khammam. */
export const day: Lesson = {
  id: "make-do-take-a-bus",
  kind: "lesson",
  title: { en: "Take a Bus, Take Your Time", te: "take తో మాటలు" },
  subtitle: "take a bus, take medicine, take a photo, it takes two hours",
  summary: {
    en: "Use take for buses, medicine, photos, breaks and time: Take your medicine after food. It takes about two hours to get to Khammam.",
    te: "బస్సు, మందు, ఫోటో, విరామం, టైమ్‌కి take వాడటం నేర్చుకుందాం: Take your medicine after food. It takes about two hours to get to Khammam.",
  },
  seo: {
    title: "Take a Bus, Take Medicine, It Takes Time in English for Telugu Speakers",
    description:
      "Say take a bus, take this tablet after food and it takes two hours. Simple lessons for Telugu speakers on the word take.",
  },
  pattern: [
    { text: "Take", role: "action" },
    { text: "your medicine", role: "what" },
    { text: "after food.", role: "when" },
  ],
  core: [
    { en: "Take your medicine after food.", te: "భోజనం తర్వాత మందు వేసుకోండి.", extra: ["eat"] },
    { en: "It takes about two hours to get to Khammam.", te: "ఖమ్మం చేరడానికి దాదాపు రెండు గంటలు పడుతుంది.", extra: ["needs"] },
    { en: "You can take a bus from the bus stand.", te: "బస్ స్టాండ్ నుంచి బస్ ఎక్కొచ్చు.", extra: ["by"] },
    { en: "Could you take a photo of us, please?", te: "మా ఫోటో ఒకటి తీస్తారా, ప్లీజ్?", extra: ["make"] },
    { en: "Take a short break and drink some water.", te: "కాసేపు ఆగి, కొంచెం నీళ్ళు తాగండి.", extra: ["do"] },
    { en: "Take your time. There's no hurry.", te: "నెమ్మదిగా చేయండి. తొందరేమీ లేదు.", extra: ["with"] },
    { en: "Take the second left after the temple.", te: "గుడి దాటాక రెండో left తీసుకోండి.", extra: ["in"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Think of a place you go often. Say aloud how you get there and how long it takes, like: It takes twenty minutes by auto.",
    te: "మీరు తరచూ వెళ్ళే ఒక చోటు గుర్తు చేసుకోండి. అక్కడికి ఎలా వెళ్తారో, ఎంత టైమ్ పడుతుందో గట్టిగా చెప్పండి: It takes twenty minutes by auto.",
  },
  words: [
    { en: "take a bus", te: "బస్ ఎక్కడం, బస్‌లో వెళ్ళడం" },
    { en: "take medicine", te: "మందు వేసుకోవడం" },
    { en: "take a photo", te: "ఫోటో తీయడం" },
    { en: "take a break", te: "కాసేపు ఆగడం, విరామం తీసుకోవడం" },
    { en: "shortcut", te: "దగ్గరి దారి" },
  ],
  grammar: ["idioms-collocations", "imperatives", "prepositions"],
  topics: ["transport", "health", "directions"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Take: buses, medicine and time", te: "take: బస్సు, మందు, టైమ్" },
      body: {
        en: "Use take for buses and autos, medicine, photos and breaks. For how long something lasts, say It takes two hours.",
        te: "బస్సు, ఆటో, మందు, ఫోటో, విరామం, అన్నిటికీ take. ఎంత టైమ్ పడుతుందో చెప్పాలంటే It takes two hours.",
      },
      bridge: {
        te: ["భోజనం తర్వాత", "మందు", "వేసుకోండి"],
        en: [
          { text: "Take", role: "action" },
          { text: "your medicine", role: "what" },
          { text: "after food.", role: "when" },
        ],
      },
      examples: [
        { en: "Take your medicine after food.", te: "భోజనం తర్వాత మందు వేసుకోండి." },
        { en: "It takes about two hours to get to Khammam.", te: "ఖమ్మం చేరడానికి దాదాపు రెండు గంటలు పడుతుంది." },
        { en: "You can take a bus from the bus stand.", te: "బస్ స్టాండ్ నుంచి బస్ ఎక్కొచ్చు." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Four ways to use take", te: "take వాడే నాలుగు రకాలు" },
      items: [
        {
          form: "take a bus, take an auto",
          useFor: { en: "Travelling in it; someone else drives.", te: "అందులో ప్రయాణం చేయడం; నడిపేది వేరేవాళ్ళు." },
          example: { en: "You can take a bus from the bus stand.", te: "బస్ స్టాండ్ నుంచి బస్ ఎక్కొచ్చు." },
        },
        {
          form: "take medicine",
          useFor: { en: "Tablets, syrup or drops.", te: "మాత్రలు, syrup, చుక్కల మందు." },
          example: { en: "Take your medicine after food.", te: "భోజనం తర్వాత మందు వేసుకోండి." },
        },
        {
          form: "take a photo, take a break",
          useFor: { en: "A picture with a camera; a short rest from work.", te: "కెమెరాతో ఫోటో; పని మధ్యలో కాసేపు ఆగడం." },
          example: { en: "Take a short break and drink some water.", te: "కాసేపు ఆగి, కొంచెం నీళ్ళు తాగండి." },
        },
        {
          form: "It takes + time",
          useFor: { en: "How long a journey or a job lasts.", te: "ప్రయాణానికో, పనికో ఎంత టైమ్ పడుతుందో." },
          example: { en: "It takes about two hours to get to Khammam.", te: "ఖమ్మం చేరడానికి దాదాపు రెండు గంటలు పడుతుంది." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "article",
      wrong: "I will take bus to Khammam.",
      right: "I will take a bus to Khammam.",
      why: {
        en: "One bus, any bus, needs a before it; Telugu has no word like a, so people drop it.",
        te: "ఏదో ఒక బస్ కాబట్టి ముందు a కావాలి; తెలుగులో a లాంటి పదం లేదు, అందుకే వదిలేస్తాం.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      wrong: "Eat this tablet after food.",
      right: "Take this tablet after food.",
      why: {
        en: "English says take for tablets and syrup; eat is only for food.",
        te: "మాత్రలకి, syrup కి take; eat అనేది భోజనానికి మాత్రమే.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "question",
      prompt: {
        en: "You want to know how long the journey to Khammam is. What do you ask?",
        te: "ఖమ్మం ప్రయాణానికి ఎంత టైమ్ పడుతుందో తెలుసుకోవాలి. ఏమని అడుగుతారు?",
      },
      options: ["How long does it take to get to Khammam?", "How long it takes to get to Khammam?", "How much time it is taking to Khammam?"],
      answer: 0,
      why: {
        en: "A question needs does before it; Telugu only changes the tone, so people skip does.",
        te: "ప్రశ్నలో it కి ముందు does కావాలి; తెలుగులో స్వరం మాత్రమే మారుతుంది కాబట్టి does వదిలేస్తాం.",
      },
    },
    {
      id: "p2",
      type: "passage",
      kind: "notice",
      heading: "Sunrise Clinic has moved",
      lines: [
        "Dear patients,",
        "From 1 March, our clinic is at a new place on Gandhi Road.",
        "Take any city bus to the old bus stand.",
        "From the bus stand, take the second left after the Hanuman temple.",
        "It takes about ten minutes on foot.",
        "If you take medicine for sugar or BP, please bring your old prescription.",
        "The doctor takes a lunch break from 1 to 2.",
        "Please take a token at the desk when you arrive.",
        "Dr Swapna Rao",
      ],
      questions: [
        {
          prompt: { en: "How long is the walk from the bus stand?", te: "బస్ స్టాండ్ నుంచి నడిచి వెళ్తే ఎంత టైమ్?" },
          options: ["About ten minutes", "About two hours", "About one hour"],
          answer: 0,
          why: {
            en: "The fifth line says the walk on foot is short and gives the minutes.",
            te: "ఐదో లైన్ ప్రకారం నడక దూరం తక్కువ; ఎన్ని నిమిషాలో కూడా చెప్తుంది.",
          },
        },
        {
          prompt: { en: "What should patients on BP tablets bring?", te: "BP మాత్రలు వేసుకునేవాళ్ళు ఏం తీసుకురావాలి?" },
          options: ["Their old prescription", "A token from home", "A photo of the doctor"],
          answer: 0,
          why: {
            en: "The sixth line asks people on regular medicine to carry the doctor's old paper.",
            te: "ఆరో లైన్ ప్రకారం రోజూ మందు వేసుకునేవాళ్ళు డాక్టర్ పాత చీటీ తీసుకురావాలి.",
          },
        },
        {
          prompt: { en: "When can you not see the doctor?", te: "డాక్టర్ గారిని ఎప్పుడు కలవలేరు?" },
          options: ["From 1 to 2", "From 10 to 11", "From 4 to 5"],
          answer: 0,
          why: {
            en: "The seventh line says the doctor stops for a meal at that hour.",
            te: "ఏడో లైన్ ప్రకారం ఆ టైమ్‌లో డాక్టర్ గారు భోజనానికి ఆగుతారు.",
          },
        },
      ],
    },
    {
      id: "p3",
      type: "fillBlank",
      fixIt: "preposition",
      sentence: "Take this tablet ___ night, before you sleep.",
      te: "రాత్రి నిద్రపోయే ముందు ఈ మాత్ర వేసుకోండి.",
      options: ["at", "in", "on"],
      answer: 0,
      why: {
        en: "Night takes at, but morning and evening take in the; Telugu రాత్రి has no separate word.",
        te: "night కి at; morning, evening కి in the. తెలుగు 'రాత్రి' లో విడిగా పదం లేదు, అందుకే తికమక.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "plural",
      sentence: "It takes about two hour to get there.",
      wrongIndex: 4,
      fix: "It takes about two hours to get there.",
      why: {
        en: "After two, hour takes s; Telugu గంటలు shows more than one, and English needs that s too.",
        te: "two తర్వాత hour కి s కావాలి; తెలుగు 'గంటలు' లాగే ఇంగ్లీష్‌లో కూడా s తో చూపించాలి.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "article",
      situation: {
        en: "A visitor asks how to get to the railway station from your colony. Tell them to go by city bus from the main road.",
        te: "మీ కాలనీ నుంచి railway station కి ఎలా వెళ్ళాలని ఒకరు అడిగారు. మెయిన్ రోడ్ నుంచి సిటీ బస్‌లో వెళ్ళమని చెప్పండి.",
      },
      expected: ["You can take a city bus from the main road.", "Take a city bus from the main road.", "Take a bus from the main road."],
      options: ["You can take a city bus from the main road.", "You can take city bus from main road.", "You can make a city bus from the main road."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      situation: {
        en: "You are helping at a temple function, and your friend Kumar looks very tired. Tell him to rest for a few minutes.",
        te: "గుడి ఫంక్షన్‌లో సాయం చేస్తున్నారు. మీ స్నేహితుడు కుమార్ గారు బాగా అలసిపోయినట్టున్నారు. కాసేపు ఆగమని చెప్పండి.",
      },
      expected: ["Take a short break, Kumar.", "Why don't you take a break?", "Take a break and drink some water."],
      options: ["Take a short break, Kumar.", "Do a short break, Kumar.", "Take short break, Kumar."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "The way to the new clinic", te: "కొత్త క్లినిక్‌కి దారి" },
    scene: {
      en: "You got off the bus at the old bus stand. You are looking for the new Sunrise Clinic. Ruth sells fruit at a stall nearby.",
      te: "పాత బస్ స్టాండ్ దగ్గర బస్ దిగారు. కొత్త Sunrise Clinic కోసం వెతుకుతున్నారు. దగ్గర్లో రూత్ గారు పండ్ల బండి దగ్గర ఉన్నారు.",
    },
    partner: { en: "Ruth (a fruit seller)", te: "రూత్ (పండ్లు అమ్మే ఆవిడ)" },
    skills: [
      { id: "take", label: { en: "Using take", te: "take వాడటం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Good morning! Apples, bananas, guavas. What would you like?",
        te: "గుడ్ మార్నింగ్! ఆపిల్స్, అరటిపండ్లు, జామపండ్లు. ఏం కావాలండీ?",
        hint: { en: "Greet her politely, and ask the way to the Sunrise Clinic.", te: "మర్యాదగా నమస్కారం చెప్పి, Sunrise Clinic కి దారి అడగండి." },
        replies: [
          { say: "Good morning. Could you tell me the way to the Sunrise Clinic?", good: true, skill: "polite" },
          {
            say: "Where is Sunrise Clinic? Tell me quickly.",
            good: false,
            skill: "polite",
            react: { en: "There's no need to rush me. I'll tell you.", te: "అంత తొందర పెట్టకండి. చెప్తాను." },
          },
        ],
      },
      {
        partner: "It's on Gandhi Road. Take the second left after the temple.",
        te: "గాంధీ రోడ్‌లో ఉంది. గుడి దాటాక రెండో left తీసుకోండి.",
        hint: { en: "Ask how long it takes to walk there.", te: "నడిచి వెళ్తే ఎంత టైమ్ పడుతుందో అడగండి." },
        replies: [
          { say: "How long does it take on foot?", good: true, skill: "take" },
          { say: "How long it takes on foot?", good: false, skill: "take", fixIt: "question" },
        ],
      },
      {
        partner: "About ten minutes by the shortcut behind the school. Or you can take an auto.",
        te: "స్కూల్ వెనక దగ్గరి దారిలో వెళ్తే దాదాపు పది నిమిషాలు. లేదంటే ఆటో ఎక్కొచ్చు.",
        hint: { en: "Say you prefer to walk, and give a reason.", te: "నడిచే వెళ్తానని చెప్పి, కారణం చెప్పండి." },
        replies: [
          { say: "I'll walk. My doctor wants me to walk more.", good: true, skill: "take" },
          { say: "I'll walk. My doctor want me to walk more.", good: false, skill: "take", fixIt: "he-she-s" },
        ],
      },
      {
        partner: "Good for you! Take your time. It's very hot today.",
        te: "మంచిది! నెమ్మదిగా వెళ్ళండి. ఈ రోజు చాలా ఎండగా ఉంది.",
        hint: { en: "Thank her, and buy some fruit from her stall.", te: "ఆవిడకి థాంక్స్ చెప్పి, ఆవిడ దగ్గర కొన్ని పండ్లు కొనండి." },
        replies: [
          { say: "Thank you. I'll take a dozen bananas, please.", good: true, skill: "polite" },
          { say: "Thank you. I'll take a dozen banana, please.", good: false, skill: "polite", fixIt: "plural" },
        ],
      },
    ],
  },
};
