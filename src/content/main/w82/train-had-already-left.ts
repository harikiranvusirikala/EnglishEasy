import type { Lesson } from "../../types";

/** Week 82, Day 1 (CURRICULUM §6): the past perfect — When I reached the station, the train had already left. By the time we got there, the last bus had gone. */
export const day: Lesson = {
  id: "train-had-already-left",
  kind: "lesson",
  title: { en: "The Train Had Already Left", te: "రైలు అప్పటికే వెళ్లిపోయింది" },
  subtitle: "When I reached, it had already left.",
  summary: {
    en: "Learn to say what was already over when you got there: When I reached the station, the train had already left.",
    te: "మీరు వెళ్ళేసరికి అప్పటికే అయిపోయిన పని గురించి చెప్పడం నేర్చుకుందాం: When I reached the station, the train had already left.",
  },
  seo: {
    title: "The Past Perfect in English for Telugu Speakers",
    description:
      "Say When I reached the station, the train had already left. Simple lessons for Telugu speakers on the past perfect and missed trains.",
  },
  pattern: [
    { text: "When I reached the station,", role: "when" },
    { text: "the train", role: "who" },
    { text: "had already left.", role: "action" },
  ],
  core: [
    { en: "The train had already left.", te: "రైలు అప్పటికే వెళ్లిపోయింది.", extra: ["has"] },
    { en: "When I reached the station, the train had already left.", te: "నేను స్టేషన్‌కి చేరేసరికి రైలు అప్పటికే వెళ్లిపోయింది.", extra: ["to"] },
    { en: "By the time we got there, the last bus had gone.", te: "మేము అక్కడికి చేరేసరికి చివరి బస్సు వెళ్లిపోయింది.", extra: ["went"] },
    { en: "I was too late. The counter had closed.", te: "నేను మరీ ఆలస్యంగా వెళ్ళాను. అప్పటికే కౌంటర్ మూసేశారు.", extra: ["has"] },
    { en: "The train had left five minutes earlier.", te: "రైలు ఐదు నిమిషాల ముందే వెళ్లిపోయింది.", extra: ["minute"] },
    { en: "I rushed to platform two, but the train had gone.", te: "హడావిడిగా రెండో ప్లాట్‌ఫాం కి వెళ్ళాను, కానీ రైలు వెళ్లిపోయింది.", extra: ["go"] },
    { en: "The station master said the train had left on time.", te: "రైలు సరిగ్గా టైమ్‌కే వెళ్లిపోయిందని స్టేషన్ మాస్టర్ గారు చెప్పారు.", extra: ["says"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Think of a time you were late for a bus, a train or a function. Say it aloud with had: When I reached the bus stand, the bus had already left.",
    te: "బస్సుకో, రైలుకో, ఫంక్షన్‌కో మీరు ఆలస్యంగా వెళ్ళిన ఒక సందర్భం గుర్తు చేసుకోండి. had తో గట్టిగా చెప్పండి: When I reached the bus stand, the bus had already left.",
  },
  words: [
    { en: "station master", te: "స్టేషన్ మాస్టర్" },
    { en: "by the time", te: "…సరికి, అప్పటికి" },
    { en: "just missed", te: "కొద్దిలో మిస్ అయింది" },
    { en: "rushed", te: "హడావిడిగా వెళ్ళారు, పరుగెత్తారు" },
    { en: "out of breath", te: "ఆయాసపడుతూ, ఊపిరి అందకుండా" },
  ],
  grammar: ["past-perfect", "past-simple", "prepositions"],
  topics: ["transport", "travel", "time"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Two past events: had for the first one", te: "గతంలో రెండు పనులు: ముందు జరిగిన దానికి had" },
      body: {
        en: "When two things happened in the past, use had with left, gone or closed for the one that happened first. Telugu అప్పటికే వెళ్లిపోయింది is had already left.",
        te: "గతంలో రెండు పనులు జరిగితే, ముందు జరిగిన దానికి had + left, gone, closed వాడాలి. 'అప్పటికే వెళ్లిపోయింది' అంటే had already left.",
      },
      bridge: {
        te: ["నేను స్టేషన్‌కి చేరేసరికి", "రైలు", "అప్పటికే వెళ్లిపోయింది"],
        en: [
          { text: "When I reached the station,", role: "when" },
          { text: "the train", role: "who" },
          { text: "had already left.", role: "action" },
        ],
      },
      examples: [
        { en: "When I reached the station, the train had already left.", te: "నేను స్టేషన్‌కి చేరేసరికి రైలు అప్పటికే వెళ్లిపోయింది." },
        { en: "By the time we got there, the last bus had gone.", te: "మేము అక్కడికి చేరేసరికి చివరి బస్సు వెళ్లిపోయింది." },
        { en: "I rushed to platform two, but the train had gone.", te: "హడావిడిగా రెండో ప్లాట్‌ఫాం కి వెళ్ళాను, కానీ రైలు వెళ్లిపోయింది." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "left or had left?", te: "left ఆ, had left ఆ?" },
      items: [
        {
          form: "It left.",
          useFor: { en: "One past event, or events told in the order they happened.", te: "గతంలో ఒక్క పని, లేదా జరిగిన వరుసలోనే చెప్పినప్పుడు." },
          example: { en: "The train left at 6:00. I reached at 6:10.", te: "రైలు 6:00 కి వెళ్ళింది. నేను 6:10 కి చేరాను." },
        },
        {
          form: "It had left.",
          useFor: { en: "The earlier event, when you are telling a later one.", te: "తర్వాత జరిగిన దాన్ని చెప్తూ, దానికంటే ముందే జరిగిపోయిన పనికి." },
          example: { en: "When I reached the station, the train had already left.", te: "నేను స్టేషన్‌కి చేరేసరికి రైలు అప్పటికే వెళ్లిపోయింది." },
        },
        {
          form: "had already …",
          useFor: { en: "It was over before you came. Already goes after had.", te: "మీరు వచ్చేసరికి అయిపోయింది అని చెప్పడానికి; already, had తర్వాత వస్తుంది." },
          example: { en: "The doctor had already gone home.", te: "డాక్టర్ గారు అప్పటికే ఇంటికి వెళ్లిపోయారు." },
        },
        {
          form: "By the time …, … had …",
          useFor: { en: "When one thing happened, the other was already over.", te: "ఒక పని జరిగేసరికి ఇంకో పని అయిపోయిందని చెప్పడానికి." },
          example: { en: "By the time we got there, the last bus had gone.", te: "మేము అక్కడికి చేరేసరికి చివరి బస్సు వెళ్లిపోయింది." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "preposition",
      wrong: "When I reached to the station, the train had left.",
      right: "When I reached the station, the train had left.",
      why: {
        en: "Reach takes no to after it; Telugu స్టేషన్‌కి makes us add to.",
        te: "reach తర్వాత to రాదు; తెలుగులో 'స్టేషన్‌కి' అంటాం కాబట్టి to చేర్చేస్తాం.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      wrong: "When I reached, the train has already left.",
      right: "When I reached, the train had already left.",
      why: {
        en: "The whole story is in the past, so use had; has is for things true now.",
        te: "కథ మొత్తం గతంలో జరిగింది, అందుకే had; has ఇప్పటి విషయాలకి.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "article",
      prompt: {
        en: "You missed the last bus home. Tell your friend on the phone.",
        te: "ఇంటికి వెళ్ళే చివరి బస్సు మిస్ అయ్యారు. ఫోన్‌లో స్నేహితులకి చెప్పండి.",
      },
      options: [
        "By the time I got there, the last bus had gone.",
        "By the time I got there, last bus had gone.",
        "By the time I got there, the last bus has gone.",
      ],
      answer: 0,
      why: {
        en: "Last bus needs the before it, and the earlier event takes had, not has.",
        te: "last bus ముందు the కావాలి; ముందే జరిగిపోయిన పనికి has కాదు, had.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "When we reached the platform, the train ___ already left.",
      te: "మేము ప్లాట్‌ఫాం చేరేసరికి రైలు అప్పటికే వెళ్లిపోయింది.",
      options: ["had", "has", "was"],
      answer: 0,
      why: {
        en: "The train left first, before we reached, so the earlier event takes had.",
        te: "మేము చేరకముందే రైలు వెళ్ళింది; ముందు జరిగిన పనికి had.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "he-she-s",
      prompt: {
        en: "The station master tells you when the next train to Vijayawada goes. Pick what he says.",
        te: "విజయవాడకి తర్వాతి రైలు ఎప్పుడో స్టేషన్ మాస్టర్ గారు చెప్తున్నారు. ఆయన ఏమంటారో ఎంచుకోండి.",
      },
      options: ["The next train leaves at 4:30.", "The next train leave at 4:30.", "The next train is leave at 4:30."],
      answer: 0,
      why: {
        en: "One train takes s on the verb, and a timetable uses the plain present.",
        te: "ఒక్క రైలు కాబట్టి verb కి s; టైమ్‌టేబుల్ విషయాలకి మామూలు present.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      sentence: "I was too late, because the train had already leave.",
      wrongIndex: 9,
      fix: "I was too late, because the train had already left.",
      why: {
        en: "After had, use the past form, like left or gone, never leave or go.",
        te: "had తర్వాత left, gone లాంటి form వస్తుంది; leave, go రావు.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "preposition",
      situation: {
        en: "You missed your train by two minutes. Tell the station master what happened.",
        te: "రెండు నిమిషాల తేడాతో రైలు మిస్ అయ్యారు. ఏం జరిగిందో స్టేషన్ మాస్టర్ గారికి చెప్పండి.",
      },
      expected: [
        "When I reached the platform, the train had already left.",
        "The train had already left when I got here.",
        "I just missed my train. It had already left.",
      ],
      options: [
        "When I reached the platform, the train had already left.",
        "When I reached to the platform, the train had already left.",
        "When I reached the platform, the train has already left.",
      ],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "plural",
      situation: {
        en: "The bus left at 9:00, and you got to the bus stand at 9:10. Tell your friend.",
        te: "బస్సు 9:00 కి వెళ్ళింది, మీరు 9:10 కి బస్ స్టాండ్ చేరారు. స్నేహితులకి చెప్పండి.",
      },
      expected: [
        "The bus had left ten minutes earlier.",
        "When I got there, the bus had left ten minutes earlier.",
        "The bus had already gone ten minutes before.",
      ],
      options: ["The bus had left ten minutes earlier.", "The bus had left ten minute earlier.", "The bus has left ten minutes earlier."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "A missed train at Rajahmundry", te: "రాజమండ్రిలో మిస్ అయిన రైలు" },
    scene: {
      en: "You ran into Rajahmundry station, out of breath, but you just missed your train to Visakhapatnam. The station master comes up to you.",
      te: "ఆయాసపడుతూ రాజమండ్రి స్టేషన్‌లోకి పరుగెత్తారు, కానీ కొద్దిలో మీ విశాఖపట్నం రైలు మిస్ అయింది. స్టేషన్ మాస్టర్ గారు మీ దగ్గరికి వచ్చారు.",
    },
    partner: { en: "Jyothi (the station master)", te: "జ్యోతి (స్టేషన్ మాస్టర్)" },
    skills: [
      { id: "had", label: { en: "Saying what had happened", te: "అప్పటికే జరిగింది చెప్పడం" } },
      { id: "polite", label: { en: "Asking politely", te: "మర్యాదగా అడగడం" } },
    ],
    turns: [
      {
        partner: "Good evening. You look worried. Can I help you?",
        te: "గుడ్ ఈవెనింగ్. కంగారుగా ఉన్నారు. ఏమైనా సహాయం కావాలా?",
        hint: { en: "Greet her, and say your train left before you reached the platform.", te: "ఆవిడకి నమస్కారం చెప్పి, మీరు ప్లాట్‌ఫాం చేరకముందే రైలు వెళ్లిపోయిందని చెప్పండి." },
        replies: [
          { say: "Good evening, madam. When I reached the platform, my train had already left.", good: true, skill: "had" },
          { say: "Good evening. When I reached to the platform, my train had already left.", good: false, skill: "had", fixIt: "preposition" },
        ],
      },
      {
        partner: "Oh, I'm sorry. Which train was it, and why were you late?",
        te: "అయ్యో, సారీ అండీ. ఏ రైలు, మీకు ఆలస్యం ఎందుకు అయింది?",
        hint: { en: "Say it was the train to Visakhapatnam, and give the reason for the delay.", te: "విశాఖపట్నం రైలు అని చెప్పి, ఆలస్యానికి కారణం చెప్పండి." },
        replies: [
          { say: "The train to Visakhapatnam. My auto got stuck in a traffic jam.", good: true, skill: "had" },
          {
            say: "Your trains always leave too early! This station is useless.",
            good: false,
            skill: "polite",
            react: { en: "It left right on time, at 5:30. But let me see how I can help.", te: "అది సరిగ్గా 5:30 కే, టైమ్‌కే వెళ్ళింది. అయినా మీకు ఎలా సహాయం చేయగలనో చూస్తాను." },
          },
        ],
      },
      {
        partner: "The next train to Visakhapatnam leaves at 7:15. Do you have your ticket?",
        te: "విశాఖపట్నం వెళ్ళే తర్వాతి రైలు 7:15 కి బయలుదేరుతుంది. మీ దగ్గర టికెట్ ఉందా?",
        hint: { en: "Say yes, and ask whether you can use it on the next train.", te: "ఉంది అని చెప్పి, అదే టికెట్‌తో తర్వాతి రైలులో వెళ్ళొచ్చా అని అడగండి." },
        replies: [
          { say: "Yes, I do. Can I travel on the next train with it?", good: true, skill: "polite" },
          { say: "Yes. Can I use this ticket on the next train?", good: true, skill: "polite" },
          { say: "Yes. I can use this ticket on the next train?", good: false, skill: "polite", fixIt: "question" },
        ],
      },
      {
        partner: "I'm afraid not. A reserved ticket is only for that train. Please ask at the counter about a new ticket.",
        te: "లేదండీ. రిజర్వ్ చేసిన టికెట్ ఆ రైలుకి మాత్రమే. కొత్త టికెట్ గురించి కౌంటర్ దగ్గర అడగండి.",
        hint: { en: "Thank her, and say you will go to the counter now.", te: "ఆవిడకి థ్యాంక్స్ చెప్పి, ఇప్పుడే కౌంటర్‌కి వెళ్తానని చెప్పండి." },
        replies: [
          { say: "Thank you so much, madam. I'll go to the counter now.", good: true, skill: "polite" },
          { say: "Thank you. I'll go to counter now.", good: false, skill: "polite", fixIt: "article" },
        ],
      },
    ],
  },
};
