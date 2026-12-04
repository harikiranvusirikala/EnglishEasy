import type { Lesson } from "../../types";

/** Week 84, Day 5 (CURRICULUM §6): from a mistake to a habit — Now I always read the bill before I pay. Next time, I'll ask the doctor for a written plan. */
export const day: Lesson = {
  id: "if-known-lessons-learned",
  kind: "lesson",
  title: { en: "What I Learned", te: "నేర్చుకున్న పాఠం" },
  subtitle: "Now I always, next time I'll",
  summary: {
    en: "Turn a mistake into a good habit: Now I always read the bill before I pay. Next time, I'll ask the doctor for a written plan.",
    te: "ఒక తప్పుని మంచి అలవాటుగా మార్చుకోవడం గురించి మాట్లాడదాం: Now I always read the bill before I pay. Next time, I'll ask the doctor for a written plan.",
  },
  seo: {
    title: "Learning From Mistakes in English for Telugu Speakers",
    description:
      "Say Now I always read the bill before I pay, and Next time, I'll ask the doctor. Simple lessons for Telugu speakers on lessons from mistakes.",
  },
  pattern: [
    { text: "Now", role: "when" },
    { text: "I", role: "who" },
    { text: "always read", role: "action" },
    { text: "the bill.", role: "what" },
  ],
  core: [
    { en: "Now I always read the bill before I pay.", te: "ఇప్పుడు డబ్బులు కట్టే ముందు ఎప్పుడూ బిల్లు చదువుతాను.", extra: ["reading"] },
    { en: "Next time, I'll ask the doctor for a written plan.", te: "వచ్చేసారి, డాక్టర్ గారిని ప్లాన్ రాసివ్వమని అడుగుతాను.", extra: ["to"] },
    { en: "I learned my lesson the hard way.", te: "దెబ్బ తిని పాఠం నేర్చుకున్నాను.", extra: ["learn"] },
    { en: "From now on, I'll never pay without a receipt.", te: "ఇక నుంచి, రసీదు లేకుండా ఎప్పుడూ డబ్బులు ఇవ్వను.", extra: ["with"] },
    { en: "I made a mistake, but I learned from it.", te: "నేను తప్పు చేశాను, కానీ దాని నుంచి నేర్చుకున్నాను.", extra: ["did"] },
    { en: "If I had read the bill, I wouldn't have paid twice.", te: "బిల్లు చదివుంటే, రెండుసార్లు కట్టను కదా.", extra: ["pay"] },
    { en: "Everyone makes mistakes. The important thing is to learn from them.", te: "అందరూ తప్పులు చేస్తారు. వాటి నుంచి నేర్చుకోవడమే ముఖ్యం.", extra: ["make"] },
  ],
  key: [0, 1, 3, 4],
  tryToday: {
    en: "Think of one small mistake you learned from. Say in English what you always do now: Now I always …",
    te: "మీరు నేర్చుకున్న ఒక చిన్న తప్పుని గుర్తు చేసుకోండి. ఇప్పుడు ఎప్పుడూ ఏం చేస్తారో ఇంగ్లీష్‌లో చెప్పండి: Now I always …",
  },
  words: [
    { en: "lesson", te: "పాఠం (అనుభవం నేర్పినది)" },
    { en: "from now on", te: "ఇక నుంచి" },
    { en: "the hard way", te: "దెబ్బ తిని, కష్టపడి" },
    { en: "wiser", te: "ఇంకా తెలివిగా, అనుభవంతో" },
    { en: "learn from", te: "దేని నుంచైనా నేర్చుకోవడం" },
  ],
  grammar: ["present-simple", "will", "adverbs-frequency", "conditionals"],
  topics: ["money", "people", "feelings"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "From a mistake to a habit", te: "తప్పు నుంచి అలవాటు దాకా" },
      body: {
        en: "Say what you do now with Now I always and the present. Say your plan with Next time, I'll.",
        te: "ఇప్పటి అలవాటుకి Now I always తో present వాడండి. ముందు చేయబోయేదానికి Next time, I'll.",
      },
      bridge: {
        te: ["ఇప్పుడు", "నేను", "ఎప్పుడూ చదువుతాను", "బిల్లు"],
        en: [
          { text: "Now", role: "when" },
          { text: "I", role: "who" },
          { text: "always read", role: "action" },
          { text: "the bill.", role: "what" },
        ],
      },
      examples: [
        { en: "Now I always read the bill before I pay.", te: "ఇప్పుడు డబ్బులు కట్టే ముందు ఎప్పుడూ బిల్లు చదువుతాను." },
        { en: "Next time, I'll ask the doctor for a written plan.", te: "వచ్చేసారి, డాక్టర్ గారిని ప్లాన్ రాసివ్వమని అడుగుతాను." },
        { en: "I made a mistake, but I learned from it.", te: "నేను తప్పు చేశాను, కానీ దాని నుంచి నేర్చుకున్నాను." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Then, now and next time", te: "అప్పుడు, ఇప్పుడు, వచ్చేసారి" },
      items: [
        {
          form: "If I had …, I wouldn't have …",
          useFor: { en: "Looking back at the mistake.", te: "జరిగిన తప్పుని వెనక్కి చూసుకోవడం." },
          example: { en: "If I had read the bill, I wouldn't have paid twice.", te: "బిల్లు చదివుంటే, రెండుసార్లు కట్టను కదా." },
        },
        {
          form: "Now I always …",
          useFor: { en: "The habit you have now.", te: "ఇప్పుడు మీకున్న అలవాటు." },
          example: { en: "Now I always read the bill before I pay.", te: "ఇప్పుడు డబ్బులు కట్టే ముందు ఎప్పుడూ బిల్లు చదువుతాను." },
        },
        {
          form: "Next time, I'll …",
          useFor: { en: "A plan for the future.", te: "ముందు చేయబోయే పని." },
          example: { en: "Next time, I'll ask the doctor for a written plan.", te: "వచ్చేసారి, డాక్టర్ గారిని ప్లాన్ రాసివ్వమని అడుగుతాను." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      wrong: "I did a mistake, but I learned from it.",
      right: "I made a mistake, but I learned from it.",
      why: {
        en: "English says make a mistake, never do. Telugu తప్పు చేశాను makes people say did.",
        te: "ఇంగ్లీష్‌లో make a mistake అంటారు, do కాదు. తెలుగులో 'తప్పు చేశాను' అంటాం కాబట్టి did అనేస్తాం.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "state-ing",
      wrong: "Now I am checking the bill every time.",
      right: "Now I check the bill every time.",
      why: {
        en: "For a habit, use the simple present with no -ing, as with every time or always.",
        te: "అలవాటుకి -ing లేని present వాడాలి; every time, always ఉన్నప్పుడు అంతే.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "he-she-s",
      prompt: {
        en: "A shop once charged your friend Kamala twice. Now she checks every bill. Tell someone about her habit.",
        te: "ఒకసారి ఒక షాపులో మీ స్నేహితురాలు కమల గారి దగ్గర రెండుసార్లు డబ్బులు తీసుకున్నారు. ఇప్పుడు ఆవిడ ప్రతి బిల్లు చూస్తారు. ఆ అలవాటు గురించి చెప్పండి.",
      },
      options: ["Now she always checks the bill.", "Now she always check the bill.", "Now always she checks the bill."],
      answer: 0,
      why: {
        en: "One person, she, needs s on the verb, and always goes just before it.",
        te: "ఒక్కరు (she) కాబట్టి verb కి s, always దాని ముందే వస్తుంది.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "I made a mistake last time, but next time I ___ more careful.",
      te: "పోయినసారి తప్పు చేశాను, కానీ వచ్చేసారి ఇంకా జాగ్రత్తగా ఉంటాను.",
      options: ["will be", "was", "am being"],
      answer: 0,
      why: {
        en: "Next time is the future, so use will; was is for last time.",
        te: "next time అంటే ముందు, అందుకే will; was అనేది పోయినసారికి.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "question",
      prompt: {
        en: "A young neighbour tells you about a mistake she made. Ask what she learned from it.",
        te: "పక్కింటి అమ్మాయి తను చేసిన ఒక తప్పు గురించి చెప్పారు. దాని నుంచి ఏం నేర్చుకున్నారని అడగండి.",
      },
      options: ["What did you learn from it?", "What you learned from it?", "What did you learned from it?"],
      answer: 0,
      why: {
        en: "A past question needs did before you, and then the verb stays learn. Telugu has no did.",
        te: "గతం గురించి ప్రశ్నకి you ముందు did కావాలి, తర్వాత verb learn గానే ఉంటుంది. తెలుగులో did లేదు.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "plural",
      sentence: "Everyone makes mistake, so don't be hard on yourself.",
      wrongIndex: 2,
      fix: "Everyone makes mistakes, so don't be hard on yourself.",
      why: {
        en: "Mistakes in general take s. Telugu తప్పులు has a plural too, so keep it in English.",
        te: "మామూలుగా తప్పుల గురించి అంటే s కావాలి. తెలుగులో 'తప్పులు' లాగే ఇంగ్లీష్‌లో mistakes.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      situation: {
        en: "A shopkeeper once charged you twice. Say what you always do now before you pay.",
        te: "ఒకసారి షాపులో మీ దగ్గర రెండుసార్లు డబ్బులు తీసుకున్నారు. ఇప్పుడు డబ్బులు కట్టే ముందు ఎప్పుడూ ఏం చేస్తారో చెప్పండి.",
      },
      expected: ["Now I always check the bill before I pay.", "Now I always read the bill.", "I always check the bill now."],
      options: ["Now I always check the bill before I pay.", "Now always I check the bill before I pay.", "Now I always checked the bill before I pay."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "negative-answer",
      situation: {
        en: "Your friend asks: You didn't lose any money in the end, did you? You didn't.",
        te: "మీ స్నేహితులు 'చివరికి మీ డబ్బులేం పోలేదు కదా?' అని అడిగారు. పోలేదు.",
      },
      expected: ["No, I didn't. The bank helped me.", "No, I didn't.", "No, luckily I didn't."],
      options: ["No, I didn't. The bank helped me.", "Yes, I didn't. The bank helped me.", "No, I didn't. The bank help me."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "A lesson at the bus stop", te: "బస్ స్టాప్‌లో ఒక పాఠం" },
    scene: {
      en: "At the bus stop, your young neighbour Satish looks upset. He has just paid a big bill without checking it.",
      te: "బస్ స్టాప్‌లో మీ పక్కింటి యువకుడు సతీష్ గారు బాధగా ఉన్నారు. ఇప్పుడే ఒక పెద్ద బిల్లు చూసుకోకుండా కట్టేశారు.",
    },
    partner: { en: "Satish (a young neighbour)", te: "సతీష్ (పక్కింటి యువకుడు)" },
    voice: "b",
    skills: [
      { id: "lesson", label: { en: "Sharing a lesson", te: "అనుభవం పంచుకోవడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Good morning! I paid my phone bill online, but I paid it twice. I feel so silly.",
        te: "గుడ్ మార్నింగ్! ఫోన్ బిల్లు ఆన్‌లైన్‌లో కట్టాను, కానీ రెండుసార్లు కట్టేశాను. నా మీద నాకే కోపంగా ఉంది.",
        hint: { en: "Comfort him, and say it happens to everyone.", te: "ఆయనకి ధైర్యం చెప్పి, ఇది అందరికీ జరుగుతుందని చెప్పండి." },
        replies: [
          { say: "Don't worry. It happens to everyone.", good: true, skill: "polite" },
          {
            say: "That was careless. You young people never check anything.",
            good: false,
            skill: "polite",
            react: { en: "Hmm. I'm trying to learn, you know.", te: "అదేంటండీ, నేను నేర్చుకుంటున్నాను కదా." },
          },
        ],
      },
      {
        partner: "Has it ever happened to you?",
        te: "మీకు ఎప్పుడైనా ఇలా జరిగిందా?",
        hint: { en: "Say yes: once you paid a bill twice, and you learned the hard way.", te: "అవును అని, ఒకసారి మీరూ బిల్లు రెండుసార్లు కట్టారని, దెబ్బ తిని నేర్చుకున్నారని చెప్పండి." },
        replies: [
          { say: "Yes, once I paid a bill twice. I learned the hard way.", good: true, skill: "lesson" },
          { say: "Yes, once I did a mistake with a bill. I learned the hard way.", good: false, skill: "lesson" },
        ],
      },
      {
        partner: "So what do you do now?",
        te: "మరి ఇప్పుడు ఏం చేస్తారు?",
        hint: { en: "Say what you always do now before you pay.", te: "డబ్బులు కట్టే ముందు ఇప్పుడు ఎప్పుడూ ఏం చేస్తారో చెప్పండి." },
        replies: [
          { say: "Now I always read the bill before I pay.", good: true, skill: "lesson" },
          { say: "Now I always reads the bill before I pay.", good: false, skill: "lesson", fixIt: "he-she-s" },
        ],
      },
      {
        partner: "Thank you. I feel a little wiser now. Next time, I'll check twice.",
        te: "థ్యాంక్యూ. ఇప్పుడు కొంచెం తెలివి వచ్చినట్టుంది. వచ్చేసారి రెండుసార్లు చూసుకుంటాను.",
        hint: { en: "Praise his plan, and say goodbye as your bus comes.", te: "ఆయన ప్లాన్‌ని మెచ్చుకుని, మీ బస్సు వస్తోందని బై చెప్పండి." },
        replies: [
          { say: "Good idea. Oh, here's my bus. See you later!", good: true, skill: "polite" },
          { say: "Good idea. Oh, here my bus. See you later!", good: false, skill: "polite", fixIt: "be" },
        ],
      },
    ],
  },
};
