import type { Lesson } from "../../types";

/** Week 99, Day 3 (CURRICULUM §6): the worst moment of a trip, with the past perfect — The worst part was the hotel. We had booked a room with a view. */
export const day: Lesson = {
  id: "travel-the-worst-part",
  kind: "lesson",
  title: { en: "The Worst Part", te: "అసలు ఇబ్బంది అక్కడే" },
  subtitle: "We had booked a room with a view.",
  summary: {
    en: "Learn to tell what went wrong on a trip: The worst part was the hotel; it was nothing like the photos. We had booked a room with a view, but we got one next to the kitchen.",
    te: "ట్రిప్‌లో ఏం తప్పు జరిగిందో చెప్పడం నేర్చుకుందాం: The worst part was the hotel; it was nothing like the photos. We had booked a room with a view, but we got one next to the kitchen.",
  },
  seo: {
    title: "The Worst Part of a Trip in English for Telugu Speakers",
    description:
      "Say The worst part was the hotel and We had booked a room with a view. Simple lessons for Telugu speakers on telling a trip that went wrong.",
  },
  pattern: [
    { text: "The worst part", role: "who" },
    { text: "was", role: "action" },
    { text: "the hotel.", role: "what" },
  ],
  core: [
    { en: "The worst part was the hotel.", te: "అసలు ఇబ్బంది ఆ హోటలే.", extra: ["worse"] },
    { en: "The room was nothing like the photos.", te: "రూమ్ ఫోటోల్లో ఉన్నట్టు అస్సలు లేదు.", extra: ["is"] },
    { en: "We had booked a room with a view.", te: "మేము ముందే view ఉన్న రూమ్ బుక్ చేసుకున్నాం.", extra: ["have"] },
    { en: "But we got one next to the kitchen.", te: "కానీ మాకు వంటగది పక్కన ఉన్న రూమ్ ఇచ్చారు.", extra: ["get"] },
    { en: "The trip didn't go to plan.", te: "ట్రిప్ అనుకున్నట్టు జరగలేదు.", extra: ["went"] },
    { en: "By the time we reached the station, the toy train had already left.", te: "మేము స్టేషన్ చేరేసరికి టాయ్ ట్రైన్ అప్పటికే వెళ్లిపోయింది.", extra: ["has"] },
    { en: "It was a nightmare, but we laugh about it now.", te: "అప్పుడు అది పెద్ద నరకం, కానీ ఇప్పుడు తలుచుకుని నవ్వుకుంటాం.", extra: ["laughing"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Tell a friend the worst part of one of your trips: The worst part was the long wait at the bus stand.",
    te: "మీ ప్రయాణాల్లో ఒకదానిలో అసలు ఇబ్బంది ఏంటో స్నేహితులకి చెప్పండి: The worst part was the long wait at the bus stand.",
  },
  words: [
    { en: "nightmare", te: "పెద్ద నరకం, పీడకల లాంటి అనుభవం" },
    { en: "disappointing", te: "నిరాశ కలిగించే" },
    { en: "nothing like", te: "అస్సలు అలా లేదు" },
    { en: "go to plan", te: "అనుకున్నట్టు జరగడం" },
    { en: "misleading", te: "తప్పుదారి పట్టించే" },
  ],
  grammar: ["past-perfect", "comparatives-superlatives", "past-simple"],
  topics: ["travel", "feelings", "people"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "The worst part, and what came before", te: "అసలు ఇబ్బంది, దానికి ముందు జరిగింది" },
      body: {
        en: "Start with The worst part was. For something done earlier, use had and the third form: We had booked a room with a view.",
        te: "The worst part was … తో మొదలుపెట్టండి. దానికంటే ముందే జరిగినదాన్ని చెప్పాలంటే had, third form: We had booked a room.",
      },
      bridge: {
        te: ["అసలు ఇబ్బంది", "ఆ హోటలే"],
        en: [
          { text: "The worst part", role: "who" },
          { text: "was", role: "action" },
          { text: "the hotel.", role: "what" },
        ],
      },
      examples: [
        { en: "The worst part was the hotel.", te: "అసలు ఇబ్బంది ఆ హోటలే." },
        { en: "The room was nothing like the photos.", te: "రూమ్ ఫోటోల్లో ఉన్నట్టు అస్సలు లేదు." },
        { en: "We had booked a room with a view.", te: "మేము ముందే view ఉన్న రూమ్ బుక్ చేసుకున్నాం." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Telling a trip that went wrong", te: "తప్పుగా జరిగిన ట్రిప్ చెప్పడం" },
      items: [
        {
          form: "The worst part was …",
          useFor: { en: "Name the biggest problem first.", te: "ముందు అతి పెద్ద ఇబ్బంది చెప్పండి." },
          example: { en: "The worst part was the hotel.", te: "అసలు ఇబ్బంది ఆ హోటలే." },
        },
        {
          form: "had booked, had left",
          useFor: { en: "Something that happened before the problem.", te: "ఇబ్బంది కంటే ముందే జరిగిన పని." },
          example: { en: "By the time we reached the station, the toy train had already left.", te: "మేము స్టేషన్ చేరేసరికి టాయ్ ట్రైన్ అప్పటికే వెళ్లిపోయింది." },
        },
        {
          form: "nothing like …",
          useFor: { en: "It was very different from what you were shown.", te: "చూపించినదానికి చాలా వేరుగా ఉంది." },
          example: { en: "The room was nothing like the photos.", te: "రూమ్ ఫోటోల్లో ఉన్నట్టు అస్సలు లేదు." },
        },
        {
          form: "… but we laugh about it now.",
          useFor: { en: "End on a light note, so the story is fun to hear.", te: "నవ్వుతో ముగించండి, కథ వినడానికి సరదాగా ఉంటుంది." },
          example: { en: "It was a nightmare, but we laugh about it now.", te: "అప్పుడు అది పెద్ద నరకం, కానీ ఇప్పుడు తలుచుకుని నవ్వుకుంటాం." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "indian-english",
      wrong: "After the long bus ride, we took rest in the room.",
      right: "After the long bus ride, we rested in the room.",
      why: {
        en: "Took rest comes from Telugu విశ్రాంతి తీసుకున్నాం; English says rested, or had a rest.",
        te: "took rest అనేది 'విశ్రాంతి తీసుకున్నాం' నుంచి వచ్చిన అలవాటు; ఇంగ్లీష్‌లో rested, లేదా had a rest అంటారు.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "be",
      wrong: "The photos on the website are nice, but the rooms very small.",
      right: "The photos on the website are nice, but the rooms are very small.",
      why: {
        en: "Telugu గదులు చాలా చిన్నవి needs no verb, but English needs are before very small.",
        te: "తెలుగులో 'గదులు చాలా చిన్నవి' అనడానికి verb అక్కర్లేదు; ఇంగ్లీష్‌లో very small ముందు are కావాలి.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "Your friend asks how your Ooty trip was. The hotel was the biggest problem.",
        te: "మీ ఊటీ ట్రిప్ ఎలా జరిగిందని స్నేహితులు అడిగారు. అన్నిటికంటే పెద్ద ఇబ్బంది హోటలే.",
      },
      options: ["The worst part was the hotel.", "The worse part was the hotel.", "The most bad part was the hotel."],
      answer: 0,
      why: {
        en: "For the top one, bad becomes worst; worse only compares two things.",
        te: "అన్నిటికంటే అనాలంటే bad కాస్తా worst; worse రెండింటిని పోల్చడానికి మాత్రమే.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "When we reached the station, the toy train ___ already left.",
      te: "మేము స్టేషన్ చేరేసరికి టాయ్ ట్రైన్ అప్పటికే వెళ్లిపోయింది.",
      options: ["had", "has", "was"],
      answer: 0,
      why: {
        en: "The train left before you reached, and the story is past, so use had for the earlier event.",
        te: "మీరు చేరకముందే రైలు వెళ్ళింది, కథ గతంలోది; అందుకే ముందు జరిగినదానికి had.",
      },
    },
    {
      id: "p3",
      type: "choose",
      prompt: {
        en: "Usha says: The guest house looked lovely online, but it was nothing like the photos. What does she mean?",
        te: "ఉష గారు The guest house looked lovely online, but it was nothing like the photos అన్నారు. ఆవిడ ఉద్దేశం ఏంటి?",
      },
      options: [
        "The real guest house was much worse than the photos.",
        "The guest house had no photos online.",
        "The guest house was even better than the photos.",
      ],
      answer: 0,
      why: {
        en: "Nothing like means very different, and the word but shows it was a letdown.",
        te: "nothing like అంటే చాలా వేరుగా ఉంది; but అనడంతో నిరాశ కలిగిందని తెలుస్తుంది.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "preposition",
      sentence: "We reached to the station at ten, but the train had left.",
      wrongIndex: 2,
      fix: "We reached the station at ten, but the train had left.",
      why: {
        en: "Reach takes no to after it; Telugu స్టేషన్‌కి has కి, so we add to.",
        te: "reach తర్వాత to రాదు; తెలుగులో 'స్టేషన్‌కి' అంటాం కాబట్టి to చేర్చేస్తాం.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      situation: {
        en: "A friend asks about your trip to Kodaikanal. Say it didn't happen the way you planned.",
        te: "మీ కొడైకెనాల్ ట్రిప్ గురించి స్నేహితులు అడిగారు. మీరు అనుకున్నట్టు జరగలేదని చెప్పండి.",
      },
      expected: ["The trip didn't go to plan.", "It didn't go to plan.", "Our trip didn't go to plan."],
      options: ["The trip didn't go to plan.", "The trip didn't went to plan.", "The trip not go to plan."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      situation: {
        en: "The guest house showed a big garden online, but there was none. Tell your friend.",
        te: "గెస్ట్ హౌస్ online లో పెద్ద తోట చూపించారు, కానీ అక్కడ తోటే లేదు. మీ స్నేహితులకి చెప్పండి.",
      },
      expected: [
        "The photos were misleading. There was no garden.",
        "The photos showed a garden, but there was none.",
        "The website was misleading. There was no garden.",
      ],
      options: [
        "The photos were misleading. There was no garden.",
        "The photos was misleading. There was no garden.",
        "The photos were misleading. There was no any garden.",
      ],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "The Ooty trip", te: "ఊటీ ట్రిప్" },
    scene: {
      en: "You are back from a trip to Ooty that went wrong. Your friend Ramesh drops in to see you.",
      te: "అనుకున్నట్టు జరగని ఊటీ ట్రిప్ నుంచి మీరు తిరిగొచ్చారు. మీ స్నేహితుడు రమేష్ గారు మిమ్మల్ని చూడటానికి వచ్చారు.",
    },
    partner: { en: "Ramesh (a friend)", te: "రమేష్ (స్నేహితులు)" },
    voice: "b",
    skills: [
      { id: "story", label: { en: "Telling what went wrong", te: "ఏం తప్పు జరిగిందో చెప్పడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Welcome back! How was Ooty?",
        te: "వచ్చేశారా! ఊటీ ఎలా ఉంది?",
        hint: { en: "Say the place was lovely, but things didn't happen as planned.", te: "ఊరు బాగుంది కానీ అనుకున్నట్టు జరగలేదని చెప్పండి." },
        replies: [
          { say: "It was lovely, but the trip didn't go to plan.", good: true, skill: "story" },
          { say: "It was lovely, but the trip didn't went to plan.", good: false, skill: "story" },
        ],
      },
      {
        partner: "Oh no! What happened?",
        te: "అయ్యో! ఏమైంది?",
        hint: { en: "Name the hotel as the biggest problem, and say how the room was different.", te: "అసలు ఇబ్బంది హోటల్ అని చెప్పి, రూమ్ ఎలా వేరుగా ఉందో చెప్పండి." },
        replies: [
          { say: "The worst part was the hotel. The room was nothing like the photos.", good: true, skill: "story" },
          { say: "The worse part was the hotel. The room was nothing like the photos.", good: false, skill: "story" },
        ],
      },
      {
        partner: "That's so disappointing. Did you complain?",
        te: "చాలా నిరాశగా ఉంటుంది. కంప్లైంట్ చేశారా?",
        hint: { en: "Say what kind of room you had booked, and what you got instead.", te: "మీరు ఎలాంటి రూమ్ బుక్ చేశారో, బదులుగా ఏది ఇచ్చారో చెప్పండి." },
        replies: [
          { say: "Yes. We had booked a room with a view, but got one near the kitchen.", good: true, skill: "story" },
          { say: "Yes. We have booked a room with a view, but got one near the kitchen.", good: false, skill: "story" },
          {
            say: "Of course. I shouted at the manager in front of everyone.",
            good: false,
            skill: "polite",
            react: { en: "Oh dear. Shouting doesn't really help, does it?", te: "అయ్యో. అరిస్తే పెద్దగా లాభం ఉండదు కదండీ?" },
          },
        ],
      },
      {
        partner: "Well, at least you're home safe. Shall we have some tea?",
        te: "సరేలెండి, కనీసం క్షేమంగా ఇంటికి వచ్చారు. టీ తాగుదామా?",
        hint: { en: "Agree happily, and say you can laugh about the trip now.", te: "సంతోషంగా ఒప్పుకుని, ఇప్పుడు ఆ ట్రిప్ తలుచుకుని నవ్వుకోవచ్చని చెప్పండి." },
        replies: [
          { say: "Yes, please. It was a nightmare, but we laugh about it now.", good: true, skill: "polite" },
          { say: "Yes, please. It was nightmare, but we laugh about it now.", good: false, skill: "polite", fixIt: "article" },
        ],
      },
    ],
  },
};
