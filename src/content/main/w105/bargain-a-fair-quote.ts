import type { Lesson } from "../../types";

/** Week 105, Day 5 (CURRICULUM §6): negotiating repairs — Could you break down the cost? Does the price include a six-month warranty? */
export const day: Lesson = {
  id: "bargain-a-fair-quote",
  kind: "lesson",
  title: { en: "Getting a Fair Quote", te: "న్యాయమైన ధర" },
  subtitle: "what the repair cost is made of",
  summary: {
    en: "Before a repair, ask what you pay for: Could you break down the cost? Does the price include a six-month warranty?",
    te: "రిపేర్‌కి ముందు దేనికి ఎంత కడుతున్నారో అడగండి: Could you break down the cost? Does the price include a six-month warranty?",
  },
  seo: {
    title: "Getting a Fair Repair Quote in English for Telugu Speakers",
    description:
      "Ask a mechanic to break down the cost, check the warranty and get it in writing. Simple lessons for Telugu speakers.",
  },
  pattern: [
    { text: "Could you", role: "who" },
    { text: "break down", role: "action" },
    { text: "the cost?", role: "what" },
  ],
  core: [
    { en: "Could you break down the cost?", te: "ఖర్చుని విడివిడిగా చెప్తారా?", extra: ["broke"] },
    { en: "How much of this is parts, and how much is labour?", te: "ఇందులో parts కి ఎంత, పనికి ఎంత?", extra: ["are"] },
    { en: "Does the price include a six-month warranty?", te: "ఈ ధరలో ఆరు నెలల warranty కలిసి ఉందా?", extra: ["includes"] },
    { en: "Is there a guarantee on the new parts?", te: "కొత్త parts కి guarantee ఉందా?", extra: ["in"] },
    { en: "Could you give me the cost in writing?", te: "ఖర్చు రాసి ఇస్తారా?", extra: ["on"] },
    { en: "If the motor needs rewinding, how long will it take?", te: "motor కి rewinding అవసరమైతే, ఎన్ని రోజులు పడుతుంది?", extra: ["need"] },
    { en: "Another mechanic quoted 6,000 for the same work.", te: "ఇదే పనికి ఇంకో mechanic 6,000 చెప్పారు.", extra: ["quoting"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Look at any bill or warranty card at home. Find the parts, the labour and how long the warranty lasts.",
    te: "ఇంట్లో ఏదైనా బిల్లు గానీ warranty card గానీ చూడండి. parts, labour, warranty ఎంత కాలమో వెతకండి.",
  },
  words: [
    { en: "parts and labour", te: "సామాను, పని కూలీ" },
    { en: "motor", te: "మోటార్" },
    { en: "guarantee", te: "గ్యారంటీ, హామీ" },
    { en: "rewinding", te: "మోటార్ వైండింగ్ మళ్ళీ చుట్టడం, rewinding" },
    { en: "submersible pump", te: "బోరుబావిలో దించే మోటార్, submersible pump" },
  ],
  grammar: ["can-could", "politeness-softening", "conditionals"],
  topics: ["home", "money", "people"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Know what you pay for", te: "దేనికి కడుతున్నారో తెలుసుకోండి" },
      body: {
        en: "Before you agree to a repair, ask what the total is made of and what is included. Then you can bargain on each part.",
        te: "రిపేర్‌కి ఒప్పుకునే ముందు, మొత్తం ఖర్చులో ఏమేం ఉన్నాయో, ఏం కలిసి ఉందో అడగండి. అప్పుడు ఒక్కోదానిపై బేరం చేయొచ్చు.",
      },
      bridge: {
        te: ["ఖర్చుని", "విడివిడిగా", "చెప్తారా?"],
        en: [
          { text: "Could you", role: "who" },
          { text: "break down", role: "action" },
          { text: "the cost?", role: "what" },
        ],
      },
      examples: [
        { en: "Could you break down the cost?", te: "ఖర్చుని విడివిడిగా చెప్తారా?" },
        { en: "How much of this is parts, and how much is labour?", te: "ఇందులో parts కి ఎంత, పనికి ఎంత?" },
        { en: "Does the price include a six-month warranty?", te: "ఈ ధరలో ఆరు నెలల warranty కలిసి ఉందా?" },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Four questions before a repair", te: "రిపేర్‌కి ముందు నాలుగు ప్రశ్నలు" },
      items: [
        {
          form: "Could you break down the cost?",
          useFor: { en: "See each part of the total.", te: "మొత్తంలో ఒక్కో భాగం చూడండి." },
          example: { en: "How much of this is parts, and how much is labour?", te: "ఇందులో parts కి ఎంత, పనికి ఎంత?" },
        },
        {
          form: "Does the price include …?",
          useFor: { en: "Check what comes free with it.", te: "దాంతోపాటు ఏం ఫ్రీగా వస్తుందో చూసుకోండి." },
          example: { en: "Does the price include a six-month warranty?", te: "ఈ ధరలో ఆరు నెలల warranty కలిసి ఉందా?" },
        },
        {
          form: "Is there a guarantee on …?",
          useFor: { en: "Check who pays if it fails again.", te: "మళ్ళీ పాడైతే ఎవరు కడతారో చూసుకోండి." },
          example: { en: "Is there a guarantee on the new parts?", te: "కొత్త parts కి guarantee ఉందా?" },
        },
        {
          form: "in writing",
          useFor: { en: "Ask for it on paper, so nobody forgets.", te: "ఎవరూ మర్చిపోకుండా కాగితం మీద అడగండి." },
          example: { en: "Could you give me the cost in writing?", te: "ఖర్చు రాసి ఇస్తారా?" },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "indian-english",
      wrong: "Kindly revert back with the quote.",
      right: "Please send me the quote when you can.",
      why: {
        en: "Revert back says back twice, and kindly sounds stiff; please and send are clear to everyone.",
        te: "revert back లో back రెండుసార్లు వచ్చినట్టు, kindly బిగుసుకుపోయినట్టు ఉంటుంది; please, send అందరికీ అర్థమవుతాయి.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "article",
      wrong: "Does price include the new parts?",
      right: "Does the price include the new parts?",
      why: {
        en: "The price you were just told is a known thing, so it takes the; Telugu has no word like the.",
        te: "ఇప్పుడే చెప్పిన ధర, అంటే తెలిసిన విషయం, అందుకే ముందు the; తెలుగులో the లాంటి పదం లేదు.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "The mechanic says the repair will cost 8,000 rupees. What do you ask first?",
        te: "రిపేర్‌కి 8,000 రూపాయలు అవుతుందని mechanic చెప్పారు. ముందు ఏం అడుగుతారు?",
      },
      options: ["Could you break down the cost?", "Why so much? You are looting me.", "Okay, here is 8,000."],
      answer: 0,
      why: {
        en: "Ask what makes up the total first; then you know which part you can bargain on.",
        te: "ముందు మొత్తంలో ఏమేం ఉన్నాయో అడగండి; అప్పుడే ఏ భాగంపై బేరం చేయొచ్చో తెలుస్తుంది.",
      },
    },
    {
      id: "p2",
      type: "passage",
      kind: "letter",
      heading: "Raju Motor Works, Guntur",
      lines: [
        "Dear Madam,",
        "Thank you for calling us about the submersible pump at your house in Brodipet.",
        "We checked the motor today. It needs rewinding.",
        "Rewinding of the motor: 4,500 rupees.",
        "New starter and cable: 2,000 rupees.",
        "Labour, for taking the pump out and putting it back: 1,500 rupees.",
        "Total: 8,000 rupees.",
        "The rewinding has a six-month guarantee. The new parts have a one-year warranty.",
        "The work will take two days. Please call us before Friday to confirm.",
        "Raju, Raju Motor Works",
      ],
      questions: [
        {
          prompt: { en: "How much is the labour?", te: "పని కూలీ ఎంత?" },
          options: ["1,500 rupees", "4,500 rupees", "8,000 rupees"],
          answer: 0,
          why: {
            en: "The sixth line gives the charge for taking the pump out and putting it back.",
            te: "ఆరో లైన్‌లో pump బయటికి తీసి, మళ్ళీ దించడానికి అయ్యే ఖర్చు ఉంది.",
          },
        },
        {
          prompt: { en: "How long is the guarantee on the rewinding?", te: "rewinding కి guarantee ఎంత కాలం?" },
          options: ["Six months", "One year", "Two days"],
          answer: 0,
          why: {
            en: "The eighth line gives half a year for the rewinding, and a full year only for new parts.",
            te: "ఎనిమిదో లైన్ ప్రకారం rewinding కి ఆరు నెలలు; ఏడాది అనేది కొత్త parts కి మాత్రమే.",
          },
        },
        {
          prompt: { en: "What should the customer do before Friday?", te: "కస్టమర్ శుక్రవారం లోపు ఏం చేయాలి?" },
          options: ["Call to confirm the work", "Pay the full amount", "Buy a new cable"],
          answer: 0,
          why: {
            en: "The ninth line asks her to phone them, so they can start the work.",
            te: "తొమ్మిదో లైన్‌లో, పని మొదలుపెట్టడానికి వాళ్ళకి ఫోన్ చేయమని అడిగారు.",
          },
        },
      ],
    },
    {
      id: "p3",
      type: "fillBlank",
      fixIt: "he-she-s",
      sentence: "Does the price ___ a six-month warranty?",
      te: "ఈ ధరలో ఆరు నెలల warranty కలిసి ఉందా?",
      options: ["include", "includes", "including"],
      answer: 0,
      why: {
        en: "After does, the verb drops its s, because does already shows it is about one thing.",
        te: "does తర్వాత verb కి s రాదు; ఒక్కదాని గురించి అని does ఇప్పటికే చూపిస్తుంది.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "preposition",
      sentence: "The mechanic will return back the old coil tomorrow.",
      wrongIndex: 4,
      fix: "The mechanic will return the old coil tomorrow.",
      why: {
        en: "Return already means give back, so back is extra; Telugu తిరిగి ఇవ్వడం makes people add it.",
        te: "return అంటేనే తిరిగి ఇవ్వడం, అందుకే back అక్కర్లేదు; తెలుగు 'తిరిగి ఇవ్వడం' వల్ల back కలిపేస్తాం.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "question",
      situation: {
        en: "The mechanic gives you only a total. Ask him to show each part of the cost.",
        te: "mechanic మొత్తం ఖర్చు మాత్రమే చెప్పారు. ఒక్కో భాగం విడిగా చెప్పమని అడగండి.",
      },
      expected: [
        "Could you break down the cost?",
        "Could you break down the cost for parts and labour?",
        "How much of this is parts, and how much is labour?",
      ],
      options: ["Could you break down the cost?", "Could you break the cost?", "You break down the cost?"],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "article",
      situation: {
        en: "Ask the mechanic if the new parts come with a guarantee.",
        te: "కొత్త parts కి guarantee ఉందా అని mechanic ని అడగండి.",
      },
      expected: ["Is there a guarantee on the new parts?", "Do the new parts have a guarantee?", "Is there any guarantee on the new parts?"],
      options: ["Is there a guarantee on the new parts?", "Is there guarantee on the new parts?", "There is a guarantee on the new parts?"],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "The borewell motor", te: "బోరుబావి మోటార్" },
    scene: {
      en: "No water is coming from your borewell. Raju, a mechanic, has checked the motor and is ready with a price.",
      te: "మీ బోరుబావి నుంచి నీళ్ళు రావట్లేదు. mechanic రాజు గారు motor చూసి, ధర చెప్పడానికి సిద్ధంగా ఉన్నారు.",
    },
    partner: { en: "Raju (a mechanic)", te: "రాజు (mechanic)" },
    voice: "b",
    skills: [
      { id: "quote", label: { en: "Checking the cost", te: "ఖర్చు సరిచూసుకోవడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "I've checked your motor. The repair will cost 8,000 rupees.",
        te: "మీ motor చూశాను. రిపేర్‌కి 8,000 రూపాయలు అవుతుంది.",
        hint: { en: "Ask him to split the cost into parts and labour.", te: "ఖర్చుని parts, labour గా విడదీసి చెప్పమని అడగండి." },
        replies: [
          { say: "Could you break down the cost for parts and labour?", good: true, skill: "quote" },
          {
            say: "8,000? You mechanics always add extra.",
            good: false,
            skill: "polite",
            react: { en: "I don't add anything extra. Let me show you each part.", te: "నేను ఏమీ ఎక్కువ వేయనండీ. ఒక్కోటి చూపిస్తాను." },
          },
        ],
      },
      {
        partner: "Rewinding is 4,500, a new starter is 2,000, and labour is 1,500.",
        te: "rewinding కి 4,500, కొత్త starter కి 2,000, కూలీ 1,500.",
        hint: { en: "Check if the rewinding comes with a guarantee.", te: "rewinding కి guarantee ఉందా అని అడగండి." },
        replies: [
          { say: "Is there a guarantee on the rewinding?", good: true, skill: "quote" },
          { say: "Is there guarantee on the rewinding?", good: false, skill: "quote", fixIt: "article" },
        ],
      },
      {
        partner: "Yes, six months on the rewinding.",
        te: "ఉంది, rewinding కి ఆరు నెలలు.",
        hint: { en: "Say another mechanic asked for less, and ask if he can reduce the labour.", te: "ఇంకో mechanic తక్కువ చెప్పారని చెప్పి, కూలీ తగ్గిస్తారా అని అడగండి." },
        replies: [
          { say: "Another mechanic quoted 7,000. Could you do better on the labour?", good: true, skill: "quote" },
          { say: "Another mechanic quoted 7,000. Could you do better in the labour?", good: false, skill: "quote", fixIt: "preposition" },
        ],
      },
      {
        partner: "Okay, I'll make the labour 1,000. So, 7,500 in total.",
        te: "సరే, కూలీ 1,000 చేస్తాను. మొత్తం 7,500.",
        hint: { en: "Agree, and ask him to put the cost on paper.", te: "ఒప్పుకుని, ఖర్చు కాగితం మీద రాసి ఇవ్వమని అడగండి." },
        replies: [
          { say: "Okay, that's fair. Could you give me the cost in writing?", good: true, skill: "polite" },
          { say: "Okay. Kindly revert back with the cost in writing.", good: false, skill: "polite", fixIt: "indian-english" },
        ],
      },
    ],
  },
};
