import type { Lesson } from "../../types";

/** Week 81, Day 4 (CURRICULUM §6): state verbs never take -ing (know, remember, own, need) vs action verbs (Fix-it 7) — I still remember your old house near the temple. I know him well, and I'm meeting him tomorrow. */
export const day: Lesson = {
  id: "old-friend-i-know-him-well",
  kind: "lesson",
  title: { en: "I Know Him Well", te: "ఆయన నాకు బాగా తెలుసు" },
  subtitle: "know, remember, own, need: no -ing",
  summary: {
    en: "Learn the words that never take -ing: I still remember your old house near the temple. I know him well, and I'm meeting him tomorrow.",
    te: "-ing రాని మాటలు నేర్చుకుందాం: I still remember your old house near the temple. I know him well, and I'm meeting him tomorrow.",
  },
  seo: {
    title: "Know, Remember and Own Without -ing in English for Telugu Speakers",
    description:
      "Say I know him well, not I am knowing him, and I still remember your old house. Simple lessons for Telugu speakers on state verbs.",
  },
  pattern: [
    { text: "I", role: "who" },
    { text: "still remember", role: "action" },
    { text: "your old house.", role: "what" },
  ],
  core: [
    { en: "Do you remember this photo?", te: "ఈ ఫోటో మీకు గుర్తుందా?", extra: ["remembering"] },
    { en: "I still remember your old house near the temple.", te: "గుడి దగ్గర మీ పాత ఇల్లు నాకు ఇంకా గుర్తుంది.", extra: ["am"] },
    { en: "Kumar owns a shop in the main bazaar.", te: "మెయిన్ బజార్‌లో కుమార్ గారికి ఒక షాప్ ఉంది.", extra: ["own"] },
    { en: "I know him well, and I'm meeting him tomorrow.", te: "ఆయన నాకు బాగా తెలుసు, రేపు ఆయన్ని కలుస్తున్నాను.", extra: ["knowing"] },
    { en: "He doesn't need glasses even now.", te: "ఇప్పటికీ ఆయనకి కళ్ళజోడు అవసరం లేదు.", extra: ["needs"] },
    { en: "This photo belongs to my brother.", te: "ఈ ఫోటో మా అన్నయ్యది.", extra: ["is"] },
    { en: "In this photo, Sita is standing in the back row.", te: "ఈ ఫోటోలో సీత గారు వెనక వరుసలో నిలబడి ఉన్నారు.", extra: ["on"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Look at an old photo today. Say two things about it aloud: I remember …, and In this photo, … is standing ….",
    te: "ఈ రోజు ఒక పాత ఫోటో చూడండి. దాని గురించి రెండు మాటలు గట్టిగా చెప్పండి: I remember …, In this photo, … is standing ….",
  },
  words: [
    { en: "class photo", te: "క్లాస్ ఫోటో, గ్రూప్ ఫోటో" },
    { en: "own", te: "సొంతంగా ఉండటం" },
    { en: "belong to", te: "(ఎవరికో) చెందడం, వాళ్ళది అవ్వడం" },
    { en: "seem", te: "అనిపించడం, కనిపించడం" },
    { en: "faded", te: "రంగు వెలిసిపోయిన" },
  ],
  grammar: ["present-simple", "present-continuous", "have-has-possessives"],
  topics: ["people", "shopping"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Words for states take no -ing", te: "స్థితిని చెప్పే మాటలకి -ing రాదు" },
      body: {
        en: "Know, remember, own, need and belong are states, not actions. Use them without -ing, even about right now: I know him well.",
        te: "know, remember, own, need, belong పనులు కాదు, స్థితులు. ఇప్పటి సంగతి అయినా -ing లేకుండానే: I know him well.",
      },
      bridge: {
        te: ["మీ పాత ఇల్లు", "నాకు ఇంకా", "గుర్తుంది"],
        en: [
          { text: "I", role: "who" },
          { text: "still remember", role: "action" },
          { text: "your old house.", role: "what" },
        ],
      },
      examples: [
        { en: "I know him well.", te: "ఆయన నాకు బాగా తెలుసు." },
        { en: "I still remember your old house near the temple.", te: "గుడి దగ్గర మీ పాత ఇల్లు నాకు ఇంకా గుర్తుంది." },
        { en: "Kumar owns a shop in the main bazaar.", te: "మెయిన్ బజార్‌లో కుమార్ గారికి ఒక షాప్ ఉంది." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "State or action?", te: "స్థితా, పనా?" },
      items: [
        {
          form: "I know / I remember",
          useFor: { en: "What is in your mind: know, remember, understand, forget.", te: "మనసులో ఉండేవి: know, remember, understand, forget." },
          example: { en: "I still remember your old house near the temple.", te: "గుడి దగ్గర మీ పాత ఇల్లు నాకు ఇంకా గుర్తుంది." },
        },
        {
          form: "He owns / It belongs to",
          useFor: { en: "What someone has: own, have, belong to, need.", te: "ఎవరి దగ్గర ఏముందో: own, have, belong to, need." },
          example: { en: "This photo belongs to my brother.", te: "ఈ ఫోటో మా అన్నయ్యది." },
        },
        {
          form: "I'm meeting / She's standing",
          useFor: { en: "An action now, or a plan: meeting, standing, waiting.", te: "ఇప్పుడు జరుగుతున్న పని, లేదా ప్లాన్: meeting, standing, waiting." },
          example: { en: "I know him well, and I'm meeting him tomorrow.", te: "ఆయన నాకు బాగా తెలుసు, రేపు ఆయన్ని కలుస్తున్నాను." },
        },
        {
          form: "He seems …",
          useFor: { en: "How things seem to you: seem, sound.", te: "మీకు ఎలా అనిపిస్తుందో: seem, sound." },
          example: { en: "Gopal seems very happy these days.", te: "ఈ మధ్య గోపాల్ గారు చాలా సంతోషంగా ఉన్నట్టున్నారు." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "state-ing",
      wrong: "I am knowing him very well.",
      right: "I know him very well.",
      why: {
        en: "Know is a state of the mind, not an action, so English never puts -ing on it.",
        te: "know మనసులోని స్థితి, పని కాదు; అందుకే ఇంగ్లీష్‌లో దానికి ఎప్పుడూ -ing రాదు.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "he-she-s",
      wrong: "Kumar own a shop in the main bazaar.",
      right: "Kumar owns a shop in the main bazaar.",
      why: {
        en: "One person takes s on the verb, and own is no different; Telugu ఉంది stays the same for everyone.",
        te: "ఒక్కరైతే verb కి s; own కి కూడా అంతే. తెలుగులో 'ఉంది' ఎవరికైనా ఒకటే, అందుకే s మర్చిపోతాం.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "state-ing",
      prompt: {
        en: "Kumar shows you an old class photo. Say you still remember that day.",
        te: "కుమార్ గారు పాత క్లాస్ ఫోటో చూపించారు. ఆ రోజు ఇంకా గుర్తుందని చెప్పండి.",
      },
      options: ["I still remember that day.", "I am still remembering that day.", "I still remember that days."],
      answer: 0,
      why: {
        en: "Remember is a state in the mind, so no -ing, and that goes with one day.",
        te: "remember మనసులోని స్థితి, -ing రాదు; that ఒక్క day తోనే వస్తుంది.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      fixIt: "be",
      sentence: "In this photo, Sita ___ in the back row.",
      te: "ఈ ఫోటోలో సీత గారు వెనక వరుసలో నిలబడి ఉన్నారు.",
      options: ["is standing", "standing", "stand"],
      answer: 0,
      why: {
        en: "Describing a photo is like talking about now, so use is with -ing; one person needs is.",
        te: "ఫోటో గురించి చెప్పడం ఇప్పటి సంగతిలాగే, అందుకే is తో -ing; ఒక్కరైతే is.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "article",
      prompt: {
        en: "Tell Kumar that Ramesh has a big house in Karimnagar now.",
        te: "రమేష్ గారికి ఇప్పుడు కరీంనగర్‌లో పెద్ద ఇల్లు ఉందని కుమార్ గారికి చెప్పండి.",
      },
      options: ["Ramesh owns a big house in Karimnagar.", "Ramesh owns big house in Karimnagar.", "Ramesh is owning a big house in Karimnagar."],
      answer: 0,
      why: {
        en: "Say a before one house, and keep own without -ing because it tells what he has.",
        te: "ఒక్క ఇల్లు కాబట్టి a; own ఆయనకి ఏముందో చెప్తుంది, అందుకే -ing రాదు.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "state-ing",
      sentence: "Gopal is needing a new pair of glasses.",
      wrongIndex: 2,
      fix: "Gopal needs a new pair of glasses.",
      why: {
        en: "Need tells a state, not an action, so drop is and -ing and add s for one person.",
        te: "need పని కాదు, అవసరం అనే స్థితి; is, -ing తీసేసి, ఒక్కరు కాబట్టి s చేర్చాలి.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "state-ing",
      situation: {
        en: "Your friend asks: Do you know Kumar from the shop? You know him well.",
        te: "మీ స్నేహితులు Do you know Kumar from the shop? అని అడిగారు. ఆయన మీకు బాగా తెలుసు.",
      },
      expected: ["Yes, I know him well.", "Yes, I do. I know him well.", "Yes, I do."],
      options: ["Yes, I know him well.", "Yes, I am knowing him well.", "Yes, I know him good."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "he-she-s",
      situation: {
        en: "Tell a friend that this old photo is Kumar's.",
        te: "ఈ పాత ఫోటో కుమార్ గారిది అని స్నేహితులకి చెప్పండి.",
      },
      expected: ["This photo belongs to Kumar.", "This is Kumar's photo.", "It's Kumar's photo."],
      options: ["This photo belongs to Kumar.", "This photo belong to Kumar.", "This photo is belonging to Kumar."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "The old class photo", te: "పాత క్లాస్ ఫోటో" },
    scene: {
      en: "You drop in at your school friend Kumar's shop. He is holding an old photo and smiling.",
      te: "మీ స్కూల్ స్నేహితుడు కుమార్ గారి షాప్‌కి వెళ్ళారు. ఆయన ఒక పాత ఫోటో పట్టుకుని నవ్వుతున్నారు.",
    },
    partner: { en: "Kumar (a school friend)", te: "కుమార్ (స్కూల్ స్నేహితుడు)" },
    voice: "b",
    skills: [
      { id: "states", label: { en: "know, remember, own", te: "-ing రాని మాటలు" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Come in, come in! Look what I found: our old class photo!",
        te: "రండి, రండి! చూడండి ఏం దొరికిందో: మన పాత క్లాస్ ఫోటో!",
        hint: { en: "Say how happy you are, and say that day is still in your mind.", te: "సంతోషం చెప్పి, ఆ రోజు ఇంకా గుర్తుందని చెప్పండి." },
        replies: [
          { say: "Oh, how wonderful! I still remember that day.", good: true, skill: "states" },
          { say: "Oh, how wonderful! I am still remembering that day.", good: false, skill: "states", fixIt: "state-ing" },
        ],
      },
      {
        partner: "It's faded, but look! Who is that boy in the front row?",
        te: "రంగు వెలిసిపోయింది, కానీ చూడండి! ముందు వరుసలో ఆ అబ్బాయి ఎవరు?",
        hint: { en: "Say it is Ramesh, and that you know him well even now.", te: "అది రమేష్ అని, ఇప్పటికీ ఆయన మీకు బాగా తెలుసని చెప్పండి." },
        replies: [
          { say: "That's Ramesh! I know him well. We meet every month.", good: true, skill: "states" },
          { say: "That's Ramesh! I am knowing him well. We meet every month.", good: false, skill: "states" },
          {
            say: "That's Ramesh. He looks so silly in this photo!",
            good: false,
            skill: "polite",
            react: { en: "Don't say that! He was our class topper.", te: "అలా అనకండి! ఆయన మన క్లాస్ ఫస్ట్." },
          },
        ],
      },
      {
        partner: "Ramesh! What is he doing these days?",
        te: "రమేష్! ఈ మధ్య ఆయన ఏం చేస్తున్నారు?",
        hint: { en: "Say he has a big house in Karimnagar, and that you have a plan to see him tomorrow.", te: "ఆయనకి కరీంనగర్‌లో పెద్ద ఇల్లు ఉందని, రేపు ఆయన్ని కలవబోతున్నారని చెప్పండి." },
        replies: [
          { say: "He owns a big house in Karimnagar. I'm meeting him tomorrow.", good: true, skill: "states" },
          { say: "He own a big house in Karimnagar. I'm meeting him tomorrow.", good: false, skill: "states", fixIt: "he-she-s" },
        ],
      },
      {
        partner: "Please give him my regards. Shall I make a copy of this photo for you?",
        te: "ఆయనకి నా నమస్కారాలు చెప్పండి. ఈ ఫోటో మీకోసం ఒక కాపీ తీయించనా?",
        hint: { en: "Accept warmly and thank him.", te: "ఆప్యాయంగా ఒప్పుకుని, థాంక్స్ చెప్పండి." },
        replies: [
          { say: "Yes, please! Thank you so much, Kumar.", good: true, skill: "polite" },
          { say: "Yes, please! I am needing it very much.", good: false, skill: "states" },
        ],
      },
    ],
  },
};
