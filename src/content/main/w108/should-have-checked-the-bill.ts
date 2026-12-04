import type { Lesson } from "../../types";

/** Week 108, Day 1 (CURRICULUM §6): should have + the third form for your own regrets — I should have checked the bill before I paid. */
export const day: Lesson = {
  id: "should-have-checked-the-bill",
  kind: "lesson",
  title: { en: "I Should Have Checked", te: "చెక్ చేసుండాల్సింది" },
  subtitle: "I should have checked the bill.",
  summary: {
    en: "Learn to say what you should have done: I should have checked the bill before I paid. We should have left an hour earlier.",
    te: "చేయాల్సింది చేయనప్పుడు ఎలా చెప్పాలో నేర్చుకుందాం: I should have checked the bill before I paid. We should have left an hour earlier.",
  },
  seo: {
    title: "Should Have for Regrets in English for Telugu Speakers",
    description:
      "Say I should have checked the bill before I paid and We should have left an hour earlier. Simple lessons for Telugu speakers.",
  },
  pattern: [
    { text: "I", role: "who" },
    { text: "should have checked", role: "action" },
    { text: "the bill", role: "what" },
    { text: "before I paid.", role: "when" },
  ],
  core: [
    { en: "I should have checked the bill before I paid.", te: "డబ్బులు కట్టే ముందు బిల్లు చెక్ చేసుండాల్సింది.", extra: ["check"] },
    { en: "We should have left an hour earlier.", te: "మనం ఇంకో గంట ముందే బయల్దేరాల్సింది.", extra: ["leave"] },
    { en: "I should have asked the price first.", te: "ముందే ధర అడగాల్సింది.", extra: ["ask"] },
    { en: "I should have counted the change at the counter.", te: "కౌంటర్ దగ్గరే చిల్లర లెక్కపెట్టుకోవాల్సింది.", extra: ["count"] },
    { en: "We should have booked the tickets online.", te: "మనం టికెట్లు online లో బుక్ చేసుండాల్సింది.", extra: ["book"] },
    { en: "The waiter added an extra charge for water.", te: "వెయిటర్ నీళ్ళకి అదనపు ఛార్జ్ వేశారు.", extra: ["add"] },
    { en: "I should've read the bill. It was my mistake.", te: "బిల్లు చదవాల్సింది. అది నా పొరపాటే.", extra: ["readed"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Think of one small thing you did too fast this week. Say it aloud: I should have checked …",
    te: "ఈ వారం తొందరపడి చేసిన ఒక చిన్న పని గుర్తు చేసుకోండి. గట్టిగా చెప్పండి: I should have checked …",
  },
  words: [
    { en: "overcharge", te: "ఎక్కువ డబ్బులు వసూలు చేయడం" },
    { en: "extra charge", te: "అదనపు ఛార్జ్" },
    { en: "beforehand", te: "ముందుగానే" },
    { en: "careless", te: "అజాగ్రత్తగా ఉండే" },
    { en: "should've", te: "should have ని త్వరగా అనే తీరు" },
  ],
  grammar: ["modal-perfects", "should-must-have-to", "past-simple"],
  topics: ["money", "food", "feelings"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "should have: the right thing you didn't do", te: "should have: చేయాల్సింది, చేయలేదు" },
      body: {
        en: "When you didn't do the right thing and now you are sorry, say should have and the third form of the verb: checked, left, asked.",
        te: "చేయాల్సిన పని చేయక ఇప్పుడు బాధగా ఉంటే should have, తర్వాత verb మూడో రూపం: checked, left, asked. తెలుగులో 'చెక్ చేసుండాల్సింది' లాగా.",
      },
      bridge: {
        te: ["కట్టే ముందు", "బిల్లు", "చెక్ చేసుండాల్సింది"],
        en: [
          { text: "I", role: "who" },
          { text: "should have checked", role: "action" },
          { text: "the bill", role: "what" },
          { text: "before I paid.", role: "when" },
        ],
      },
      examples: [
        { en: "I should have checked the bill before I paid.", te: "డబ్బులు కట్టే ముందు బిల్లు చెక్ చేసుండాల్సింది." },
        { en: "We should have left an hour earlier.", te: "మనం ఇంకో గంట ముందే బయల్దేరాల్సింది." },
        { en: "I should have asked the price first.", te: "ముందే ధర అడగాల్సింది." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Now or before?", te: "ఇప్పుడా, అప్పుడా?" },
      items: [
        {
          form: "I should check …",
          useFor: { en: "Advice for now or later. There is still time.", te: "ఇప్పుడు, తర్వాత చేయాల్సింది. ఇంకా టైమ్ ఉంది." },
          example: { en: "I should check the bill before I pay.", te: "కట్టే ముందు బిల్లు చెక్ చేయాలి." },
        },
        {
          form: "I should have checked …",
          useFor: { en: "The right thing you didn't do. Now it is too late.", te: "చేయాల్సింది చేయలేదు. ఇప్పుడు ఆలస్యం అయిపోయింది." },
          example: { en: "I should have checked the bill before I paid.", te: "డబ్బులు కట్టే ముందు బిల్లు చెక్ చేసుండాల్సింది." },
        },
        {
          form: "We should have …",
          useFor: { en: "A regret you share with others.", te: "ఇంకొకరితో కలిసి పడే బాధ." },
          example: { en: "We should have booked the tickets online.", te: "మనం టికెట్లు online లో బుక్ చేసుండాల్సింది." },
        },
        {
          form: "I should've …",
          useFor: { en: "How people say it fast. In writing, use should have.", te: "మాట్లాడేటప్పుడు త్వరగా ఇలా అంటారు. రాసేటప్పుడు should have." },
          example: { en: "I should've read the bill. It was my mistake.", te: "బిల్లు చదవాల్సింది. అది నా పొరపాటే." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      wrong: "I should have check the bill before I paid.",
      right: "I should have checked the bill before I paid.",
      why: {
        en: "After should have, the verb takes its third form, like checked or left, never the plain form.",
        te: "should have తర్వాత verb మూడో రూపం వస్తుంది: checked, left; check అలాగే రాదు.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      wrong: "We should had left an hour earlier.",
      right: "We should have left an hour earlier.",
      why: {
        en: "After should, always use have, even for the past; had never comes after should.",
        te: "should తర్వాత ఎప్పుడూ have వస్తుంది, గతం అయినా సరే; had రాదు.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "readIt",
      kind: "label",
      heading: "City Lab, Guntur",
      lines: ["Test: Fasting blood sugar", "Patient should have fasted for 12 hours.", "Only water is allowed before the test.", "Sample time: 7 am to 10 am"],
      prompt: {
        en: "Your friend Kumar had breakfast, then came for this test. What went wrong?",
        te: "మీ స్నేహితులు కుమార్ గారు టిఫిన్ చేసి ఈ test కి వచ్చారు. ఏం తప్పు జరిగింది?",
      },
      options: ["He should not have eaten before the test.", "He should have come after 10 am.", "He should not have drunk any water."],
      answer: 0,
      why: {
        en: "The second line means no food for 12 hours before the test; water was allowed.",
        te: "రెండో లైన్ అర్థం: test కి ముందు 12 గంటలు ఏమీ తినకూడదు; నీళ్ళు తాగొచ్చు.",
      },
      say: "Patient should have fasted for 12 hours.",
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "We missed the train. We should have ___ earlier.",
      te: "మనం రైలు మిస్ అయ్యాం. ఇంకా ముందే బయల్దేరాల్సింది.",
      options: ["left", "leave", "went"],
      answer: 0,
      why: {
        en: "Should have needs the third form; leave is the plain form, and went is only for the simple past.",
        te: "should have తర్వాత మూడో రూపం కావాలి; leave మామూలు రూపం, went సాధారణ గతానికి మాత్రమే.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "article",
      prompt: {
        en: "At a restaurant, you see the bill is wrong after you paid. What do you tell your friend?",
        te: "హోటల్‌లో డబ్బులు కట్టేశాక బిల్లు తప్పు అని గమనించారు. మీ స్నేహితులకి ఏం చెప్తారు?",
      },
      options: ["I should have checked the bill.", "I should have checked bill.", "I should check the bill yesterday."],
      answer: 0,
      why: {
        en: "The bill you both know takes the, and a regret about the past needs should have, not should.",
        te: "ఇద్దరికీ తెలిసిన బిల్లు కాబట్టి the కావాలి; అయిపోయిన దాని గురించి should కాదు, should have.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "plural",
      sentence: "They charged me for three coffee, but we had only two.",
      wrongIndex: 5,
      fix: "They charged me for three coffees, but we had only two.",
      why: {
        en: "After three, the word takes s; Telugu మూడు కాఫీ keeps one form, so people forget it.",
        te: "three తర్వాత పదానికి s వస్తుంది; తెలుగులో 'మూడు కాఫీ' అని మారకుండా అంటాం, అందుకే మర్చిపోతాం.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      situation: {
        en: "You reached the station late and missed your train. Tell your friend what you both should have done.",
        te: "మీరు స్టేషన్‌కి ఆలస్యంగా వెళ్ళి రైలు మిస్ అయ్యారు. మీరిద్దరూ ఏం చేయాల్సిందో మీ స్నేహితులకి చెప్పండి.",
      },
      expected: ["We should have left an hour earlier.", "We should have left earlier.", "We should have left home earlier."],
      options: ["We should have left an hour earlier.", "We should have leave an hour earlier.", "We should left an hour earlier."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "article",
      situation: {
        en: "The waiter added an extra charge for water. Tell the manager politely.",
        te: "వెయిటర్ నీళ్ళకి అదనపు ఛార్జ్ వేశారు. మేనేజర్ గారికి మర్యాదగా చెప్పండి.",
      },
      expected: [
        "Excuse me, there's an extra charge for water on the bill.",
        "Excuse me, I think there's a mistake in the bill.",
        "Sorry, there's an extra charge for water.",
      ],
      options: [
        "Excuse me, there's an extra charge for water on the bill.",
        "Excuse me, there's extra charge for water on bill.",
        "Hey, why are you cheating me with this bill?",
      ],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Overcharged at a restaurant", te: "హోటల్‌లో ఎక్కువ బిల్లు" },
    scene: {
      en: "You had lunch at a restaurant and paid too much. Your friend Swapna meets you outside.",
      te: "మీరు ఒక హోటల్‌లో భోజనం చేసి ఎక్కువ డబ్బులు కట్టేశారు. బయట మీ స్నేహితురాలు స్వప్న గారు కలిశారు.",
    },
    partner: { en: "Swapna (a friend)", te: "స్వప్న (స్నేహితురాలు)" },
    skills: [
      { id: "regret", label: { en: "Saying should have", te: "should have తో చెప్పడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Hello! The food here is good, but you look upset. What happened?",
        te: "హలో! ఇక్కడ భోజనం బాగుంటుంది, కానీ మీరు బాధగా కనిపిస్తున్నారు. ఏమైంది?",
        hint: { en: "Say the restaurant charged you too much, and say how much extra.", te: "హోటల్ వాళ్ళు ఎక్కువ డబ్బులు తీసుకున్నారని, ఎంత ఎక్కువో చెప్పండి." },
        replies: [
          { say: "They overcharged me. I paid 200 rupees extra.", good: true, skill: "regret" },
          { say: "They overcharged me. I paid 200 rupee extra.", good: false, skill: "regret", fixIt: "plural" },
        ],
      },
      {
        partner: "Oh no! Didn't you check the bill?",
        te: "అయ్యో! బిల్లు చూసుకోలేదా?",
        hint: { en: "Say no, and say you should have checked it before paying.", te: "లేదు అని చెప్పి, కట్టే ముందే చెక్ చేయాల్సిందని చెప్పండి." },
        replies: [
          { say: "No, I didn't. I should have checked it before I paid.", good: true, skill: "regret" },
          { say: "Yes, I didn't. I should have checked it before I paid.", good: false, skill: "regret", fixIt: "negative-answer" },
        ],
      },
      {
        partner: "Can you go back tomorrow and show them?",
        te: "రేపు మళ్ళీ వెళ్ళి వాళ్ళకి చూపిస్తారా?",
        hint: { en: "Say yes, you will go tomorrow, and the bill is in your bag.", te: "అవును, రేపు వెళ్తానని, బిల్లు మీ బ్యాగ్‌లో ఉందని చెప్పండి." },
        replies: [
          { say: "Yes, I'll go tomorrow. The bill is in my bag.", good: true, skill: "regret" },
          { say: "Yes, I'll go tomorrow. The bill is on my bag.", good: false, skill: "regret", fixIt: "preposition" },
          {
            say: "No. Those people are all cheats.",
            good: false,
            skill: "polite",
            react: { en: "Don't say that. It might just be a mistake.", te: "అలా అనకండి. అది పొరపాటు కూడా అయ్యుండొచ్చు." },
          },
        ],
      },
      {
        partner: "Good. And next time, let's ask the prices beforehand.",
        te: "మంచిది. వచ్చేసారి ముందుగానే ధరలు అడుగుదాం.",
        hint: { en: "Agree, and thank her for the advice.", te: "ఒప్పుకుని, సలహాకి ఆవిడకి థాంక్స్ చెప్పండి." },
        replies: [
          { say: "Yes, let's. Thank you for the good advice.", good: true, skill: "polite" },
          { say: "Yes, let's. Thank you for the good advices.", good: false, skill: "polite", fixIt: "plural" },
        ],
      },
    ],
  },
};
