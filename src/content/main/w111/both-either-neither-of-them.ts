import type { Lesson } from "../../types";

/** Week 111, Day 3 (CURRICULUM §6): neither, neither of, neither … nor — looking at two flats to rent. */
export const day: Lesson = {
  id: "both-either-neither-of-them",
  kind: "lesson",
  title: { en: "Neither of Them", te: "రెండిట్లో ఏదీ కాదు" },
  subtitle: "neither, neither of, neither … nor",
  summary: {
    en: "Learn to say no to both of two things: Neither of the flats has a lift. The shop had neither the size nor the colour I wanted.",
    te: "రెండిటికీ 'లేదు' అని చెప్పడం నేర్చుకుందాం: Neither of the flats has a lift. The shop had neither the size nor the colour I wanted.",
  },
  seo: {
    title: "Using Neither and Nor in English for Telugu Speakers",
    description:
      "Say Neither of the flats has a lift and It's neither too big nor too small. Simple lessons for Telugu speakers on neither and nor.",
  },
  pattern: [
    { text: "Neither flat", role: "who" },
    { text: "has", role: "action" },
    { text: "a lift.", role: "what" },
  ],
  core: [
    { en: "Neither flat has a lift.", te: "రెండు ఫ్లాట్లలో దేనికీ lift లేదు.", extra: ["have"] },
    { en: "Neither of the flats has a lift.", te: "ఈ ఫ్లాట్లలో ఏ ఒక్కదానికీ lift లేదు.", extra: ["not"] },
    { en: "It's neither too big nor too small.", te: "అది మరీ పెద్దదీ కాదు, మరీ చిన్నదీ కాదు.", extra: ["or"] },
    { en: "The shop had neither the size nor the colour I wanted.", te: "ఆ షాప్‌లో నాకు కావాల్సిన size గానీ colour గానీ దొరకలేదు.", extra: ["any"] },
    { en: "I don't like either of them.", te: "ఆ రెండిట్లో ఏదీ నాకు నచ్చలేదు.", extra: ["neither"] },
    { en: "Neither of us wants to climb stairs every day.", te: "మా ఇద్దరిలో ఎవరికీ రోజూ మెట్లు ఎక్కడం ఇష్టం లేదు.", extra: ["don't"] },
    { en: "Neither flat has good ventilation, so let's see one more.", te: "దేంట్లోనూ గాలి సరిగా ఆడట్లేదు, అందుకే ఇంకొకటి చూద్దాం.", extra: ["not"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Look at two things in your house, like two chairs or two bags. Say one thing neither of them has: Neither chair has a cushion.",
    te: "మీ ఇంట్లో రెండు వస్తువులు చూడండి, రెండు కుర్చీలు గానీ రెండు సంచులు గానీ. రెండిట్లోనూ లేనిది ఒకటి చెప్పండి: Neither chair has a cushion.",
  },
  words: [
    { en: "neither", te: "రెండిట్లో ఏదీ కాదు" },
    { en: "nor", te: "అదీ కాదు, అదీ లేదు (neither తో)" },
    { en: "drawback", te: "లోపం, మైనస్ పాయింట్" },
    { en: "ventilation", te: "గాలి ఆడటం, ventilation" },
    { en: "security deposit", te: "అడ్వాన్స్, security deposit" },
  ],
  grammar: ["plurals-countable", "present-perfect", "articles"],
  topics: ["home", "money", "people"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Neither: not this one, not that one", te: "Neither: ఇదీ కాదు, అదీ కాదు" },
      body: {
        en: "Neither means not the first and not the second. It already says no, so don't add not. For two things, say neither this nor that.",
        te: "Neither అంటే మొదటిదీ కాదు, రెండోదీ కాదు. దాంట్లోనే 'లేదు' ఉంది, అందుకే మళ్ళీ not వద్దు. రెండిటికీ neither … nor.",
      },
      bridge: {
        te: ["రెండు ఫ్లాట్లలో దేనికీ", "lift", "లేదు"],
        en: [
          { text: "Neither flat", role: "who" },
          { text: "has", role: "action" },
          { text: "a lift.", role: "what" },
        ],
      },
      examples: [
        { en: "Neither flat has a lift.", te: "రెండు ఫ్లాట్లలో దేనికీ lift లేదు." },
        { en: "Neither of us wants to climb stairs every day.", te: "మా ఇద్దరిలో ఎవరికీ రోజూ మెట్లు ఎక్కడం ఇష్టం లేదు." },
        { en: "Neither flat has good ventilation, so let's see one more.", te: "దేంట్లోనూ గాలి సరిగా ఆడట్లేదు, అందుకే ఇంకొకటి చూద్దాం." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Neither, nor, not … either", te: "Neither ఎలా వాడాలి?" },
      items: [
        {
          form: "neither + one thing",
          useFor: { en: "No to the two, with has or is.", te: "రెండిటికీ లేదు; verb has లేదా is." },
          example: { en: "Neither flat has a lift.", te: "రెండు ఫ్లాట్లలో దేనికీ lift లేదు." },
        },
        {
          form: "neither of + them / the",
          useFor: { en: "Before them, us or the, add of.", te: "them, us, the ముందు of చేర్చండి." },
          example: { en: "Neither of the flats has a lift.", te: "ఈ ఫ్లాట్లలో ఏ ఒక్కదానికీ lift లేదు." },
        },
        {
          form: "neither … nor",
          useFor: { en: "Not this and not that.", te: "ఇదీ కాదు, అదీ కాదు." },
          example: { en: "It's neither too big nor too small.", te: "అది మరీ పెద్దదీ కాదు, మరీ చిన్నదీ కాదు." },
        },
        {
          form: "don't … either of",
          useFor: { en: "The same meaning in everyday talk, with don't.", te: "మామూలు మాటల్లో అదే అర్థం, don't తో." },
          example: { en: "I don't like either of them.", te: "ఆ రెండిట్లో ఏదీ నాకు నచ్చలేదు." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      wrong: "Neither of the flats doesn't have a lift.",
      right: "Neither of the flats has a lift.",
      why: {
        en: "Neither already means no, so a second not makes it wrong; Telugu దేనికీ లేదు has two no words.",
        te: "Neither లోనే 'లేదు' ఉంది, ఇంకో not పెడితే తప్పు; తెలుగు 'దేనికీ లేదు' లో రెండు 'లేదు'లు ఉంటాయి.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "duration",
      wrong: "I am living in this flat for ten years.",
      right: "I have lived in this flat for ten years.",
      why: {
        en: "For a time that started years ago and goes on, English uses have lived; Telugu ఉంటున్నాను looks like the present.",
        te: "ఏళ్ళ క్రితం మొదలై ఇప్పటికీ సాగుతుంటే have lived వాడాలి; తెలుగు 'ఉంటున్నాను' ఇప్పటి కాలంలా అనిపిస్తుంది.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "Rani shows you two flats. The two are far from the bus stop. Which sentence is right?",
        te: "రాణి గారు మీకు రెండు ఫ్లాట్లు చూపించారు. రెండూ బస్ స్టాప్‌కి దూరం. ఏ వాక్యం సరైనది?",
      },
      options: ["Neither flat is close to the bus stop.", "Neither flat isn't close to the bus stop.", "Neither flats are close to the bus stop."],
      answer: 0,
      why: {
        en: "Neither already says no and takes one flat with is, so an extra not or a plural is wrong.",
        te: "Neither లోనే 'లేదు' ఉంది, దాని తర్వాత ఒక్క flat, is; ఇంకో not గానీ plural గానీ తప్పు.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "It's neither too big ___ too small.",
      te: "అది మరీ పెద్దదీ కాదు, మరీ చిన్నదీ కాదు.",
      options: ["nor", "or", "and"],
      answer: 0,
      why: {
        en: "Neither pairs with nor, in the same way that either pairs with or.",
        te: "either కి or ఎలాగో, neither కి nor అలా జోడీ.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "negative-answer",
      prompt: {
        en: "Rani asks: You didn't like either flat, did you? You really didn't like them.",
        te: "రాణి గారు You didn't like either flat, did you? అని అడిగారు. మీకు నిజంగానే అవి నచ్చలేదు.",
      },
      options: ["No, I didn't. Neither was right for me.", "Yes, I didn't. Neither was right for me.", "Yes, I did. Neither was right for me."],
      answer: 0,
      why: {
        en: "You did not like them, so English starts with No; Telugu అవును agrees with the question instead.",
        te: "మీకు నచ్చలేదు, అందుకే ఇంగ్లీష్‌లో No తో మొదలవుతుంది; తెలుగు 'అవును' ప్రశ్నతో ఒప్పుకుంటుంది.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "state-ing",
      sentence: "I am preferring the flat near the market.",
      wrongIndex: 2,
      fix: "I prefer the flat near the market.",
      why: {
        en: "Prefer is a feeling, not an action going on now, so English does not put ing on it.",
        te: "prefer అనేది ఒక ఇష్టం, ఇప్పుడు జరుగుతున్న పని కాదు; అందుకే ing రాదు.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      situation: {
        en: "Rani asks if the flats have parking. The first one doesn't, and the second one doesn't either.",
        te: "ఫ్లాట్లకి parking ఉందా అని రాణి గారు అడిగారు. మొదటిదానికి లేదు, రెండోదానికీ లేదు.",
      },
      expected: ["Neither flat has parking.", "Neither of them has parking.", "Neither of the flats has parking."],
      options: ["Neither flat has parking.", "Neither flat doesn't have parking.", "Either flat has parking."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      situation: {
        en: "You went to buy a saree. The shop had no saree in your colour or size. Tell your friend.",
        te: "చీర కొనడానికి వెళ్ళారు. ఆ షాప్‌లో మీకు కావాల్సిన colour గానీ size గానీ లేదు. స్నేహితులకి చెప్పండి.",
      },
      expected: ["They had neither my size nor my colour.", "The shop had neither the size nor the colour I wanted.", "They didn't have my size or my colour."],
      options: ["They had neither my size nor my colour.", "They had neither my size or my colour.", "They didn't had my size or my colour."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Two flats, no lift", te: "రెండు ఫ్లాట్లు, lift లేదు" },
    scene: {
      en: "You want to rent a flat. Rani, a property agent, has just shown you two flats in the same street.",
      te: "మీరు ఒక ఫ్లాట్ అద్దెకి తీసుకోవాలనుకుంటున్నారు. property agent రాణి గారు ఇప్పుడే ఒకే వీధిలో రెండు ఫ్లాట్లు చూపించారు.",
    },
    partner: { en: "Rani (a property agent)", te: "రాణి (property agent)" },
    skills: [
      { id: "neither", label: { en: "Saying no to both", te: "రెండిటికీ లేదు అనడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "So, you've seen both flats. Which one do you like?",
        te: "చూశారుగా, రెండు ఫ్లాట్లూ. మీకు ఏది నచ్చింది?",
        hint: { en: "Say honestly that you don't really like either one.", te: "నిజాయితీగా, రెండిట్లో ఏదీ పెద్దగా నచ్చలేదని చెప్పండి." },
        replies: [
          { say: "To be honest, I don't like either of them much.", good: true, skill: "neither" },
          { say: "To be honest, I don't like neither of them.", good: false, skill: "neither" },
        ],
      },
      {
        partner: "Really? What's the main drawback?",
        te: "అవునా? ముఖ్యమైన లోపం ఏంటి?",
        hint: { en: "Say the two have no lift, and you can't climb stairs every day.", te: "రెండిటికీ lift లేదని, రోజూ మెట్లు ఎక్కలేరని చెప్పండి." },
        replies: [
          { say: "Neither of them has a lift. I can't climb stairs every day.", good: true, skill: "neither" },
          {
            say: "Both are very bad. Why did you even show them to me?",
            good: false,
            skill: "polite",
            react: { en: "Well, you asked for a low rent. These are the cheapest.", te: "మీరే తక్కువ అద్దె అడిగారు కదండీ. ఇవే అన్నిటికంటే చవక." },
          },
        ],
      },
      {
        partner: "I see. There's one more flat near the temple. It has a lift.",
        te: "అర్థమైంది. గుడి దగ్గర ఇంకో ఫ్లాట్ ఉంది. దానికి lift ఉంది.",
        hint: { en: "Sound pleased, and ask about the rent and the ventilation.", te: "సంతోషం చూపించి, అద్దె, గాలి ఆడటం గురించి అడగండి." },
        replies: [
          { say: "That's good. What's the rent, and does it have good ventilation?", good: true, skill: "polite" },
          { say: "That's good. What is rent, and does it have good ventilation?", good: false, skill: "polite", fixIt: "article" },
        ],
      },
      {
        partner: "Twelve thousand a month, and it's very airy. Shall we go and see it now?",
        te: "నెలకి పన్నెండు వేలు, బాగా గాలి వస్తుంది. ఇప్పుడే వెళ్ళి చూద్దామా?",
        hint: { en: "Agree, and ask her to find out the security deposit too.", te: "ఒప్పుకుని, security deposit ఎంతో కూడా కనుక్కోమని అడగండి." },
        replies: [
          { say: "Yes, let's go. Could you also find out the security deposit?", good: true, skill: "polite" },
          { say: "Yes, let's go. Kindly do the needful about the deposit.", good: false, skill: "polite", fixIt: "indian-english" },
        ],
      },
    ],
  },
};
