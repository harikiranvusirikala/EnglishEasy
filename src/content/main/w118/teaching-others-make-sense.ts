import type { Lesson } from "../../types";

/** Week 118, Day 2 (CURRICULUM §6): checking understanding — Does that make sense so far? Show me how you'd do it, and I'll watch. */
export const day: Lesson = {
  id: "teaching-others-make-sense",
  kind: "lesson",
  title: { en: "Does That Make Sense?", te: "అర్థమైందా?" },
  subtitle: "Is that clear? Any questions so far? Show me",
  summary: {
    en: "Check that the person you teach has understood: Does that make sense so far? Show me how you'd do it, and I'll watch.",
    te: "మీరు నేర్పిస్తున్నవారికి అర్థమైందో లేదో చూసుకోవడం నేర్చుకుందాం: Does that make sense so far? Show me how you'd do it, and I'll watch.",
  },
  seo: {
    title: "Checking Understanding in English for Telugu Speakers",
    description:
      "Ask Does that make sense so far? and Show me how you'd do it. Check that someone has understood. Simple lessons for Telugu speakers.",
  },
  pattern: [
    { text: "Does", role: "action" },
    { text: "that", role: "who" },
    { text: "make sense", role: "what" },
    { text: "so far?", role: "when" },
  ],
  core: [
    { en: "Does that make sense so far?", te: "ఇప్పటివరకు అర్థమైందా?", extra: ["Is"] },
    { en: "Show me how you'd do it, and I'll watch.", te: "మీరు ఎలా చేస్తారో చేసి చూపించండి, నేను చూస్తాను.", extra: ["doing"] },
    { en: "Is that clear, or shall I explain it again?", te: "అర్థమైందా, లేక మళ్ళీ చెప్పనా?", extra: ["explaining"] },
    { en: "Any questions before we go on?", te: "ముందుకు వెళ్ళే ముందు ఏమైనా ప్రశ్నలు ఉన్నాయా?", extra: ["goes"] },
    { en: "Wrap the cuff around your upper arm, not your wrist.", te: "cuff ని మణికట్టుకి కాదు, మోచేతి పైభాగానికి చుట్టండి.", extra: ["in"] },
    { en: "Can you tell me the steps again in your own words?", te: "steps అన్నీ మీ మాటల్లో మళ్ళీ ఒకసారి చెప్తారా?", extra: ["say"] },
    { en: "Sit still and don't talk while it's measuring.", te: "అది కొలుస్తున్నప్పుడు కదలకుండా కూర్చోండి, మాట్లాడకండి.", extra: ["talking"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Explain one small thing to someone today, like how to save a phone number. Then ask: Does that make sense?",
    te: "ఈ రోజు ఎవరికైనా ఒక చిన్న విషయం చెప్పండి, ఫోన్ నంబర్ ఎలా save చేయాలో లాంటిది. తర్వాత Does that make sense? అని అడగండి.",
  },
  words: [
    { en: "make sense", te: "అర్థం కావడం, అర్థవంతంగా ఉండటం" },
    { en: "cuff", te: "BP మెషీన్ పట్టీ, cuff" },
    { en: "upper arm", te: "మోచేతి పైభాగం, భుజానికి కింద" },
    { en: "in your own words", te: "మీ సొంత మాటల్లో" },
    { en: "go over", te: "మళ్ళీ ఒకసారి చూడటం, చెప్పడం" },
  ],
  grammar: ["yes-no-questions", "question-words", "imperatives"],
  topics: ["health", "technology", "people"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Checking that they understood", te: "వాళ్ళకి అర్థమైందో లేదో చూసుకోవడం" },
      body: {
        en: "A good teacher stops after a few steps and checks. Ask Does that make sense? or Any questions so far? Then ask them to show you.",
        te: "మంచి teacher కొన్ని steps తర్వాత ఆగి అడుగుతారు: Does that make sense? లేదా Any questions so far? తర్వాత చేసి చూపించమనండి.",
      },
      bridge: {
        te: ["ఇప్పటివరకు", "అర్థమైందా?"],
        en: [
          { text: "Does", role: "action" },
          { text: "that", role: "who" },
          { text: "make sense", role: "what" },
          { text: "so far?", role: "when" },
        ],
      },
      examples: [
        { en: "Does that make sense so far?", te: "ఇప్పటివరకు అర్థమైందా?" },
        { en: "Show me how you'd do it, and I'll watch.", te: "మీరు ఎలా చేస్తారో చేసి చూపించండి, నేను చూస్తాను." },
        { en: "Is that clear, or shall I explain it again?", te: "అర్థమైందా, లేక మళ్ళీ చెప్పనా?" },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Which check?", te: "ఏ ప్రశ్న ఎప్పుడు?" },
      items: [
        {
          form: "Does that make sense?",
          useFor: { en: "After you explain an idea or a reason.", te: "ఒక విషయం గానీ కారణం గానీ చెప్పిన తర్వాత." },
          example: { en: "Does that make sense so far?", te: "ఇప్పటివరకు అర్థమైందా?" },
        },
        {
          form: "Any questions …?",
          useFor: { en: "In the middle, before the next part.", te: "మధ్యలో, తర్వాతి భాగానికి వెళ్ళే ముందు." },
          example: { en: "Any questions before we go on?", te: "ముందుకు వెళ్ళే ముందు ఏమైనా ప్రశ్నలు ఉన్నాయా?" },
        },
        {
          form: "Show me …",
          useFor: { en: "For a job with the hands; seeing it is better than a yes.", te: "చేతులతో చేసే పనికి; అవును అనడం కంటే చేసి చూపించడం మేలు." },
          example: { en: "Show me how you'd do it, and I'll watch.", te: "మీరు ఎలా చేస్తారో చేసి చూపించండి, నేను చూస్తాను." },
        },
        {
          form: "… in your own words?",
          useFor: { en: "To hear what they remember.", te: "వాళ్ళకి ఏం గుర్తుందో వినడానికి." },
          example: { en: "Can you tell me the steps again in your own words?", te: "steps అన్నీ మీ మాటల్లో మళ్ళీ ఒకసారి చెప్తారా?" },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "question",
      wrong: "Which part you didn't understand?",
      right: "Which part didn't you understand?",
      why: {
        en: "In a question with which or what, didn't comes before you. Telugu keeps మీకు first, so people forget.",
        te: "which, what ప్రశ్నల్లో didn't, you కంటే ముందు వస్తుంది. తెలుగులో 'మీకు' ముందు వస్తుంది కాబట్టి మర్చిపోతాం.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "negative-answer",
      wrong: "That part wasn't clear? Yes. (meaning it wasn't clear)",
      right: "That part wasn't clear? No, it wasn't. Please go over it again.",
      why: {
        en: "Telugu అవును agrees with the question, but English No tells the fact: it was not clear.",
        te: "తెలుగులో 'అవును' ప్రశ్నతో ఒప్పుకుంటుంది; ఇంగ్లీష్‌లో జరిగేది చెప్పాలి: అర్థం కాకపోతే No.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "question",
      prompt: {
        en: "You have explained the first two steps to your friend Geetha. Check that she has understood.",
        te: "మీ స్నేహితురాలు గీత గారికి మొదటి రెండు steps చెప్పారు. ఆవిడకి అర్థమైందో లేదో అడగండి.",
      },
      options: ["Does that make sense so far?", "Is that make sense so far?", "You understood or not?"],
      answer: 0,
      why: {
        en: "Make is a verb, so the question needs does, not is. It also sounds kinder than a blunt or not.",
        te: "make ఒక verb, అందుకే is కాదు, does కావాలి. 'or not' అని అడగడం కంటే ఇది మర్యాదగా ఉంటుంది.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      fixIt: "preposition",
      sentence: "Wrap the cuff ___ your upper arm, not your wrist.",
      te: "cuff ని మణికట్టుకి కాదు, మోచేతి పైభాగానికి చుట్టండి.",
      options: ["around", "in", "at"],
      answer: 0,
      why: {
        en: "The cuff goes all the way round the arm, so English uses around; in and at don't show that.",
        te: "cuff చేతి చుట్టూ వస్తుంది, అందుకే around; in, at ఆ అర్థం ఇవ్వవు.",
      },
    },
    {
      id: "p3",
      type: "readIt",
      kind: "label",
      heading: "Digital BP Monitor: How to Use",
      lines: [
        "1. Sit quietly for 5 minutes before you start.",
        "2. Wrap the cuff around your bare upper arm, just above the elbow.",
        "3. Rest your arm on a table, at the level of your heart.",
        "4. Press Start. Do not talk or move.",
        "5. Write down both numbers with the date and time.",
      ],
      prompt: {
        en: "Geetha reads this leaflet from the machine's box. What should she do while the machine is working?",
        te: "మెషీన్ డబ్బాలో ఉన్న ఈ కాగితాన్ని గీత గారు చదువుతున్నారు. మెషీన్ పనిచేస్తున్నప్పుడు ఆవిడ ఏం చేయాలి?",
      },
      options: ["Stay still and quiet", "Hold the cuff tightly", "Talk to the doctor"],
      answer: 0,
      why: {
        en: "The fourth line says do not talk or move once you press the button.",
        te: "బటన్ నొక్కిన తర్వాత మాట్లాడకూడదు, కదలకూడదు అని నాలుగో లైన్‌లో ఉంది.",
      },
      say: "Press Start. Do not talk or move.",
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "article",
      sentence: "Rest your arm on table, at the level of your heart.",
      wrongIndex: 4,
      fix: "Rest your arm on a table, at the level of your heart.",
      why: {
        en: "One table, any table, needs a before it; Telugu has no word for a, so it slips out.",
        te: "ఏదో ఒక table కాబట్టి ముందు a కావాలి; తెలుగులో a లాంటి పదం లేదు, అందుకే వదిలేస్తాం.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "be",
      situation: {
        en: "You have shown Geetha all the steps. Ask her if everything is clear.",
        te: "గీత గారికి steps అన్నీ చూపించారు. అంతా అర్థమైందా అని అడగండి.",
      },
      expected: ["Is everything clear?", "Is that clear?", "Does that make sense?"],
      options: ["Is everything clear?", "Everything are clear?", "Is everything clear or not?"],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      situation: {
        en: "Geetha says she is ready. Ask her to show you how she would do it.",
        te: "తాను రెడీ అని గీత గారు అంటున్నారు. ఆవిడ ఎలా చేస్తారో చేసి చూపించమనండి.",
      },
      expected: ["Show me how you'd do it, and I'll watch.", "Show me how you'd do it.", "Can you show me how you'd do it?"],
      options: ["Show me how you'd do it, and I'll watch.", "Say me how you'd do it, and I'll watch.", "Show me how you'd do it, and I'll watching."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Using a BP machine", te: "BP మెషీన్ వాడటం" },
    scene: {
      en: "Your friend Geetha's doctor asked her to check her BP at home. She has bought a machine, and you are showing her how to use it.",
      te: "మీ స్నేహితురాలు గీత గారిని ఇంట్లోనే BP చూసుకోమని డాక్టర్ చెప్పారు. ఆవిడ మెషీన్ కొన్నారు; దాన్ని ఎలా వాడాలో మీరు చూపిస్తున్నారు.",
    },
    partner: { en: "Geetha (a friend)", te: "గీత (స్నేహితురాలు)" },
    skills: [
      { id: "check", label: { en: "Checking understanding", te: "అర్థమైందో అడగడం" } },
      { id: "polite", label: { en: "Teaching kindly", te: "ఓపికగా నేర్పించడం" } },
    ],
    turns: [
      {
        partner: "I bought this machine yesterday, but the leaflet confuses me.",
        te: "నిన్న ఈ మెషీన్ కొన్నాను, కానీ అందులో ఉన్న కాగితం చదివితే అయోమయంగా ఉంది.",
        hint: { en: "Tell her not to worry, and to sit quietly for five minutes first.", te: "కంగారు పడొద్దని చెప్పి, ముందు ఐదు నిమిషాలు ప్రశాంతంగా కూర్చోమనండి." },
        replies: [
          { say: "Don't worry. First, sit quietly for five minutes.", good: true, skill: "check" },
          { say: "Don't worry. First, sit quietly for five minute.", good: false, skill: "check", fixIt: "plural" },
        ],
      },
      {
        partner: "Okay, I'm resting. Now where does this cuff go?",
        te: "సరే, కూర్చున్నాను. ఇప్పుడు ఈ cuff ఎక్కడ పెట్టాలి?",
        hint: { en: "Say where it goes, then check that she has understood.", te: "అది ఎక్కడ పెట్టాలో చెప్పి, ఆవిడకి అర్థమైందో అడగండి." },
        replies: [
          { say: "Around your upper arm, not your wrist. Does that make sense?", good: true, skill: "check" },
          {
            say: "Around your upper arm, not your wrist. You got it or not?",
            good: false,
            skill: "polite",
            react: { en: "I'm trying! Please be patient with me.", te: "ప్రయత్నిస్తున్నానండీ! కొంచెం ఓపిక పట్టండి." },
          },
        ],
      },
      {
        partner: "Yes, it does. Then I press this big button, right?",
        te: "అర్థమైంది. తర్వాత ఈ పెద్ద బటన్ నొక్కాలి, కదా?",
        hint: { en: "Say yes, and tell her not to move or talk while it measures.", te: "అవును అని చెప్పి, అది కొలుస్తున్నప్పుడు కదలొద్దని, మాట్లాడొద్దని చెప్పండి." },
        replies: [
          { say: "Yes. Then sit still and don't talk while it's measuring.", good: true, skill: "check" },
          { say: "Yes. Then sit still and don't talking while it's measuring.", good: false, skill: "check" },
        ],
      },
      {
        partner: "It shows two numbers. What do I do with them?",
        te: "రెండు నంబర్లు చూపిస్తోంది. వాటిని ఏం చేయాలి?",
        hint: { en: "Tell her to write them down with the date, and ask her to try once by herself.", te: "వాటిని తేదీతో సహా రాసుకోమని చెప్పి, ఒకసారి ఆవిడే సొంతంగా చేసి చూపించమనండి." },
        replies: [
          { say: "Write them down with the date. Now show me once by yourself.", good: true, skill: "check" },
          { say: "Write them down with date. Now show me once by yourself.", good: false, skill: "check", fixIt: "article" },
        ],
      },
    ],
  },
};
