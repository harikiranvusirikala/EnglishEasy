import type { Lesson } from "../../types";

/** Week 111, Day 5 (CURRICULUM §6): choosing between options with both, either, neither, fewer and a little more — a mobile plan at a phone shop. */
export const day: Lesson = {
  id: "both-either-final-choice",
  kind: "lesson",
  title: { en: "Making the Final Choice", te: "చివరి నిర్ణయం" },
  subtitle: "Neither is perfect, but I'll go for this one.",
  summary: {
    en: "Learn to compare two options and decide: Neither plan is perfect, but the second one has fewer charges. I'll go for the second one.",
    te: "రెండు ఎంపికలను పోల్చి నిర్ణయించడం నేర్చుకుందాం: Neither plan is perfect, but the second one has fewer charges. I'll go for the second one.",
  },
  seo: {
    title: "Comparing and Choosing in English for Telugu Speakers",
    description:
      "Say Neither plan is perfect, but the second one has fewer charges and I'll go for the second one. Simple lessons for Telugu speakers.",
  },
  pattern: [
    { text: "Neither plan", role: "who" },
    { text: "is", role: "action" },
    { text: "perfect, but I'll go for this one.", role: "what" },
  ],
  core: [
    { en: "Both plans are good, but this one is cheaper.", te: "రెండు plans బాగున్నాయి, కానీ ఇది చవక.", extra: ["more"] },
    { en: "Neither plan is perfect, but the second one has fewer charges.", te: "ఏ plan కూడా పూర్తిగా సరైనది కాదు, కానీ రెండోదాంట్లో charges తక్కువ.", extra: ["less"] },
    { en: "Both shops give a warranty, so I'll choose the closer one.", te: "రెండు షాపుల్లోనూ warranty ఇస్తారు, అందుకే దగ్గర ఉన్న షాప్‌నే ఎంచుకుంటాను.", extra: ["gives"] },
    { en: "I'll go for the second one. It suits me better.", te: "రెండోదే తీసుకుంటాను. అదే నాకు బాగా సరిపోతుంది.", extra: ["will"] },
    { en: "This plan gives a little more data for a few more rupees.", te: "ఈ plan లో ఇంకొన్ని రూపాయలకి ఇంకొంచెం data వస్తుంది.", extra: ["less"] },
    { en: "Which plan costs the least?", te: "ఏ plan కి అన్నిటికంటే తక్కువ ఖర్చు అవుతుంది?", extra: ["less"] },
    { en: "I've been using this network for six years.", te: "ఆరేళ్ళుగా ఈ network వాడుతున్నాను.", extra: ["since"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Next time you choose between two things, say what both have, then decide: Both are good, but I'll go for this one.",
    te: "ఈసారి రెండిట్లో ఒకటి ఎంచుకునేటప్పుడు, ముందు రెండిట్లో ఏముందో చెప్పి, తర్వాత నిర్ణయించండి: Both are good, but I'll go for this one.",
  },
  words: [
    { en: "postpaid", te: "వాడాక బిల్లు కట్టే plan, postpaid" },
    { en: "hidden charges", te: "ముందు చెప్పని అదనపు ఛార్జీలు" },
    { en: "go for", te: "ఎంచుకోవడం, తీసుకోవడం" },
    { en: "least", te: "అన్నిటికంటే తక్కువ" },
    { en: "talk time", te: "మాట్లాడుకునే టైమ్, talk time" },
  ],
  grammar: ["plurals-countable", "comparatives-superlatives", "present-perfect-continuous"],
  topics: ["shopping", "phone", "money"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Compare, then choose", te: "పోల్చి, తర్వాత ఎంచుకోండి" },
      body: {
        en: "To choose, first say what the two share: both or neither. Then give the one difference with but, and decide with I'll go for.",
        te: "ఎంచుకునేటప్పుడు ముందు రెండిట్లో ఒకేలా ఉన్నది చెప్పండి: both లేదా neither. తర్వాత but తో ఒక తేడా చెప్పి, I'll go for తో నిర్ణయించండి.",
      },
      bridge: {
        te: ["రెండు plans", "బాగున్నాయి,", "కానీ ఇది చవక"],
        en: [
          { text: "Both plans", role: "who" },
          { text: "are", role: "action" },
          { text: "good, but this one is cheaper.", role: "what" },
        ],
      },
      examples: [
        { en: "Both plans are good, but this one is cheaper.", te: "రెండు plans బాగున్నాయి, కానీ ఇది చవక." },
        { en: "Which plan costs the least?", te: "ఏ plan కి అన్నిటికంటే తక్కువ ఖర్చు అవుతుంది?" },
        { en: "I've been using this network for six years.", te: "ఆరేళ్ళుగా ఈ network వాడుతున్నాను." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Fewer, less, the least", te: "Fewer, less, the least ఎప్పుడు?" },
      items: [
        {
          form: "fewer + things you count",
          useFor: { en: "Charges, shops, rupees: a smaller number.", te: "charges, షాపులు, రూపాయలు: సంఖ్య తక్కువ." },
          example: { en: "Neither plan is perfect, but the second one has fewer charges.", te: "ఏ plan కూడా పూర్తిగా సరైనది కాదు, కానీ రెండోదాంట్లో charges తక్కువ." },
        },
        {
          form: "a little more + things you can't count",
          useFor: { en: "Data, water, time: some more.", te: "data, నీళ్ళు, టైమ్: ఇంకొంచెం." },
          example: { en: "This plan gives a little more data for a few more rupees.", te: "ఈ plan లో ఇంకొన్ని రూపాయలకి ఇంకొంచెం data వస్తుంది." },
        },
        {
          form: "the least",
          useFor: { en: "The smallest of all the options.", te: "అన్ని ఎంపికల్లో అన్నిటికంటే తక్కువ." },
          example: { en: "Which plan costs the least?", te: "ఏ plan కి అన్నిటికంటే తక్కువ ఖర్చు అవుతుంది?" },
        },
        {
          form: "I'll go for …",
          useFor: { en: "Say your final choice.", te: "మీ చివరి ఎంపిక చెప్పడానికి." },
          example: { en: "I'll go for the second one. It suits me better.", te: "రెండోదే తీసుకుంటాను. అదే నాకు బాగా సరిపోతుంది." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "plural",
      wrong: "The second plan has less charges.",
      right: "The second plan has fewer charges.",
      why: {
        en: "Charges can be counted one by one, so careful English uses fewer; less is for data or water.",
        te: "charges ని ఒక్కొక్కటిగా లెక్కపెట్టొచ్చు, అందుకే fewer; less అనేది data, నీళ్ళు లాంటివాటికి.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "state-ing",
      wrong: "I am liking the second plan more.",
      right: "I like the second plan more.",
      why: {
        en: "Like is a feeling, not an action happening now, so English keeps it plain, with no am and no ing.",
        te: "like అనేది ఒక ఇష్టం, ఇప్పుడు జరుగుతున్న పని కాదు; అందుకే am, ing లేకుండా అలాగే వాడాలి.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "Two shops sell the same phone at the same price, and the two give a warranty. How do you decide?",
        te: "రెండు షాపుల్లో ఒకే phone ఒకే ధరకి ఉంది, రెండు షాపుల్లోనూ warranty ఇస్తారు. ఎలా నిర్ణయిస్తారు?",
      },
      options: [
        "Both give a warranty, so I'll buy from the closer one.",
        "Both gives a warranty, so I'll buy from the closer one.",
        "Neither give a warranty, so I'll buy from the closer one.",
      ],
      answer: 0,
      why: {
        en: "Both means two shops, so the verb has no s; neither would mean no warranty at all.",
        te: "Both అంటే రెండు షాపులు, అందుకే verb కి s రాదు; neither అంటే అసలు warranty లేదని.",
      },
    },
    {
      id: "p2",
      type: "readIt",
      kind: "label",
      heading: "Swapna Mobiles: Popular Plans",
      lines: [
        "Plan A: 249 rupees for 28 days",
        "Unlimited talk time, 1 GB data a day",
        "Plan B: 299 rupees for 28 days",
        "Unlimited talk time, 2 GB data a day, 100 SMS a day",
        "No hidden charges on either plan",
      ],
      prompt: { en: "Swapna shows you these two plan cards. What do both plans give?", te: "స్వప్న గారు ఈ రెండు plan cards చూపించారు. రెండు plans లోనూ ఉన్నది ఏంటి?" },
      options: ["Unlimited talk time", "2 GB data a day", "100 SMS a day"],
      answer: 0,
      why: {
        en: "The second and fourth lines both say calls have no limit; the data and SMS are not the same.",
        te: "రెండో, నాలుగో లైన్లు రెండూ calls కి లిమిట్ లేదని చెప్తున్నాయి; data, SMS ఒకేలా లేవు.",
      },
      say: "Both plans give unlimited talk time.",
    },
    {
      id: "p3",
      type: "fillBlank",
      sentence: "Plan B gives a little more data for a ___ more rupees.",
      te: "Plan B లో ఇంకొన్ని రూపాయలకి ఇంకొంచెం data వస్తుంది.",
      options: ["few", "little", "less"],
      answer: 0,
      why: {
        en: "Rupees are counted one by one, so English says a few more; a little is for data or time.",
        te: "రూపాయలను ఒక్కొక్కటిగా లెక్కపెడతాం, అందుకే a few more; a little అనేది data, టైమ్ లాంటివాటికి.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "duration",
      sentence: "I am using this network for six years, and it's good.",
      wrongIndex: 1,
      fix: "I have been using this network for six years, and it's good.",
      why: {
        en: "For a time that began years ago and goes on, English uses have been; Telugu వాడుతున్నాను looks like the present.",
        te: "ఏళ్ళ క్రితం మొదలై ఇప్పటికీ సాగుతుంటే have been వాడాలి; తెలుగు 'వాడుతున్నాను' ఇప్పటి కాలంలా అనిపిస్తుంది.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      situation: {
        en: "Swapna asks: Prepaid or postpaid? You don't mind which one.",
        te: "స్వప్న గారు prepaid ఆ, postpaid ఆ అని అడిగారు. మీకు ఏదైనా పర్వాలేదు.",
      },
      expected: ["Either is fine for me.", "Either one is fine.", "I don't mind. Either is fine."],
      options: ["Either is fine for me.", "Neither is fine for me.", "Either are fine for me."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "be",
      situation: {
        en: "Neither phone has a good camera, but the first one has a bigger battery. Tell Swapna your choice.",
        te: "రెండు phones లోనూ camera బాగాలేదు, కానీ మొదటిదాని battery పెద్దది. మీ ఎంపిక స్వప్న గారికి చెప్పండి.",
      },
      expected: ["Neither is perfect, but I'll go for the first one.", "I'll go for the first one. It has a bigger battery.", "I'll go for the first one."],
      options: ["Neither is perfect, but I'll go for the first one.", "Neither perfect, but I'll go for the first one.", "Neither isn't perfect, but I'll go for the first one."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "A new mobile plan", te: "కొత్త mobile plan" },
    scene: {
      en: "Your phone plan ends tomorrow. You go to Swapna's mobile shop on the main road to choose a new one.",
      te: "మీ phone plan రేపటితో అయిపోతుంది. కొత్తది ఎంచుకోవడానికి main road మీద ఉన్న స్వప్న గారి mobile షాప్‌కి వెళ్ళారు.",
    },
    partner: { en: "Swapna (the shop owner)", te: "స్వప్న (షాప్ ఓనర్)" },
    skills: [
      { id: "choose", label: { en: "Comparing and choosing", te: "పోల్చి ఎంచుకోవడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Good evening! Are you looking for a new plan?",
        te: "గుడ్ ఈవెనింగ్! కొత్త plan కోసం చూస్తున్నారా?",
        hint: { en: "Say yes, and say you want calls and some data in the same plan.", te: "అవును అని, ఒకే plan లో calls, కొంచెం data కావాలని చెప్పండి." },
        replies: [
          { say: "Yes, please. I want a plan with both calls and a little data.", good: true, skill: "choose" },
          { say: "Yes, please. I want a plan with both calls and a few data.", good: false, skill: "choose", fixIt: "plural" },
        ],
      },
      {
        partner: "These two are popular. Plan A is 249 rupees, and Plan B is 299.",
        te: "ఈ రెండూ బాగా అమ్ముడయ్యేవి. Plan A 249 రూపాయలు, Plan B 299.",
        hint: { en: "Ask if the two plans have any extra charges you don't know about.", te: "రెండు plans లో మీకు తెలీని అదనపు ఛార్జీలు ఏమైనా ఉన్నాయా అని అడగండి." },
        replies: [
          { say: "Do both of them have any hidden charges?", good: true, skill: "choose" },
          { say: "Are there any hidden charges on either plan?", good: true, skill: "choose" },
          { say: "Both of them have any hidden charges?", good: false, skill: "choose", fixIt: "question" },
        ],
      },
      {
        partner: "No, neither plan has hidden charges. Plan B gives more data.",
        te: "లేదండీ, ఏ plan లోనూ hidden charges లేవు. Plan B లో data ఎక్కువ వస్తుంది.",
        hint: { en: "Say you use very little data, so you'll choose the cheaper plan.", te: "మీరు data చాలా తక్కువ వాడతారని, అందుకే చవక plan తీసుకుంటారని చెప్పండి." },
        replies: [
          { say: "I use very little data, so I'll go for Plan A.", good: true, skill: "choose" },
          {
            say: "Don't try to sell me the costly one, okay?",
            good: false,
            skill: "polite",
            react: { en: "I'm not forcing you. I'm only showing you both.", te: "నేను బలవంతం చేయట్లేదండీ. రెండూ చూపిస్తున్నానంతే." },
          },
        ],
      },
      {
        partner: "Good choice. It's done! Plan A is active now. Anything else?",
        te: "మంచి ఎంపిక. అయిపోయింది! Plan A ఇప్పుడు పనిచేస్తోంది. ఇంకేమైనా కావాలా?",
        hint: { en: "Say that's all, and thank her for her help.", te: "అంతే అని చెప్పి, సాయం చేసినందుకు ఆవిడకి థాంక్స్ చెప్పండి." },
        replies: [
          { say: "No, that's all. Thank you for your help.", good: true, skill: "polite" },
          { say: "No, that's all. Thanks you for your help.", good: false, skill: "polite" },
        ],
      },
    ],
  },
};
