import type { Lesson } from "../../types";

/**
 * Week 94, Day 5 (CURRICULUM §6): the speaking mission lesson — a time things went wrong, in two minutes, with the
 * narrative tenses (Week 83), the past perfect (Week 82) and If I had known (Week 84, recognition-led).
 */
export const day: Lesson = {
  id: "longer-talk-things-went-wrong",
  kind: "lesson",
  title: { en: "A Time Things Went Wrong", te: "అనుకున్నది జరగనప్పుడు" },
  subtitle: "a two-minute story in the right order",
  summary: {
    en: "Get ready to talk for two minutes about a day that went wrong: the plan, what happened, what you did, and what you learned.",
    te: "అనుకున్నట్టు జరగని ఒక రోజు గురించి రెండు నిమిషాలు మాట్లాడటానికి సిద్ధమవుదాం: ప్లాన్ ఏంటి, ఏం జరిగింది, మీరేం చేశారు, ఏం నేర్చుకున్నారు.",
  },
  seo: {
    title: "Telling a Story About a Day That Went Wrong in English for Telugu Speakers",
    description:
      "Say We had planned everything, but it started pouring. A lesson for Telugu speakers on telling a two-minute story in the right order.",
  },
  pattern: [
    { text: "We", role: "who" },
    { text: "had planned", role: "action" },
    { text: "everything", role: "what" },
    { text: "for the trip", role: "what" },
  ],
  core: [
    { en: "We had planned everything for the trip.", te: "ట్రిప్ కోసం అన్నీ ముందే ప్లాన్ చేసుకున్నాం.", extra: ["have"] },
    { en: "On the day of the trip, it started pouring.", te: "ట్రిప్ రోజునే కుండపోత వర్షం మొదలైంది.", extra: ["In"] },
    { en: "To make matters worse, the bus broke down.", te: "దానికి తోడు, బస్సు కూడా చెడిపోయింది.", extra: ["break"] },
    { en: "We were stranded on the highway for three hours.", te: "మూడు గంటలు హైవే మీద ఇరుక్కుపోయాం.", extra: ["hour"] },
    { en: "Looking back, it's a funny story now.", te: "ఇప్పుడు వెనక్కి తిరిగి చూస్తే, అది ఒక సరదా కథ.", extra: ["Look"] },
    { en: "If we had checked the forecast, we would have changed the date.", te: "వాతావరణ సూచన చూసుంటే, తేదీ మార్చేవాళ్ళం.", extra: ["will"] },
    { en: "The whole day was ruined, but nobody was hurt.", te: "వర్షం వల్ల రోజంతా పాడైపోయింది, కానీ ఎవరికీ దెబ్బలు తగల్లేదు.", extra: ["ruin"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Tell a day that went wrong aloud for two minutes, with a clock: the plan, what happened, what you did, and Looking back.",
    te: "గడియారం చూసుకుంటూ, అనుకున్నట్టు జరగని ఒక రోజు గురించి రెండు నిమిషాలు గట్టిగా చెప్పండి: ప్లాన్, ఏం జరిగింది, మీరేం చేశారు, చివర్లో Looking back.",
  },
  words: [
    { en: "pouring", te: "కుండపోతగా వర్షం పడటం" },
    { en: "ruined", te: "పాడైపోయిన, వృథా అయిన" },
    { en: "to make matters worse", te: "దానికి తోడు, ఇంకా ఘోరంగా" },
    { en: "looking back", te: "ఇప్పుడు వెనక్కి తిరిగి చూస్తే" },
    { en: "stranded", te: "దారిలో ఇరుక్కుపోయిన" },
  ],
  grammar: ["past-perfect", "past-continuous", "past-simple", "conditionals"],
  topics: ["travel", "weather", "feelings"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "A story in four parts", te: "నాలుగు భాగాల కథ" },
      body: {
        en: "First the plan: We had planned everything. Then what went wrong: it started pouring. Then what you did. End with Looking back, or If we had …",
        te: "ముందు ప్లాన్: We had planned everything. తర్వాత ఏం తప్పింది: it started pouring; మీరేం చేశారు. చివర్లో Looking back, లేదా If we had …",
      },
      bridge: {
        te: ["ట్రిప్ కోసం", "అన్నీ", "ముందే ప్లాన్ చేసుకున్నాం"],
        en: [
          { text: "We", role: "who" },
          { text: "had planned", role: "action" },
          { text: "everything", role: "what" },
          { text: "for the trip", role: "what" },
        ],
      },
      examples: [
        { en: "We had planned everything for the trip.", te: "ట్రిప్ కోసం అన్నీ ముందే ప్లాన్ చేసుకున్నాం." },
        { en: "On the day of the trip, it started pouring.", te: "ట్రిప్ రోజునే కుండపోత వర్షం మొదలైంది." },
        { en: "To make matters worse, the bus broke down.", te: "దానికి తోడు, బస్సు కూడా చెడిపోయింది." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "The tenses of a story", te: "కథలో tenses" },
      items: [
        {
          form: "had planned",
          useFor: { en: "Before the story starts.", te: "కథ మొదలవకముందు జరిగినది." },
          example: { en: "We had planned everything for the trip.", te: "ట్రిప్ కోసం అన్నీ ముందే ప్లాన్ చేసుకున్నాం." },
        },
        {
          form: "were waiting",
          useFor: { en: "The background: what was going on.", te: "నేపథ్యం: అప్పుడు జరుగుతూ ఉన్నది." },
          example: { en: "We were waiting at the bus stand when the rain started.", te: "మేము బస్ స్టాండ్‌లో ఎదురుచూస్తుండగా వర్షం మొదలైంది." },
        },
        {
          form: "started, broke down",
          useFor: { en: "The main events, one after another.", te: "ముఖ్య సంఘటనలు, ఒకదాని తర్వాత ఒకటి." },
          example: { en: "To make matters worse, the bus broke down.", te: "దానికి తోడు, బస్సు కూడా చెడిపోయింది." },
        },
        {
          form: "If we had …, we would have …",
          useFor: { en: "Looking back at what might have been different.", te: "వేరేగా జరిగుండేదేమో అని వెనక్కి తిరిగి చూడటం." },
          example: { en: "If we had checked the forecast, we would have changed the date.", te: "వాతావరణ సూచన చూసుంటే, తేదీ మార్చేవాళ్ళం." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "indian-english",
      wrong: "Yesterday night it rained heavily.",
      right: "Last night it rained heavily.",
      why: {
        en: "English says last night; yesterday night copies Telugu నిన్న రాత్రి word for word.",
        te: "ఇంగ్లీష్‌లో last night అంటారు; yesterday night అనేది 'నిన్న రాత్రి' కి మాటకు మాట అనువాదం.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "article",
      wrong: "To make matters worse, bus broke down.",
      right: "To make matters worse, the bus broke down.",
      why: {
        en: "Your listener knows which bus, the one you were on, so it takes the; Telugu has no word like the.",
        te: "ఏ బస్సో వినేవాళ్ళకి తెలుసు, మీరు ఎక్కినదే; అందుకే the. తెలుగులో the లాంటి పదం లేదు.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "You booked the van on Monday. The rain came on Saturday. Tell a friend.",
        te: "సోమవారం వ్యాన్ బుక్ చేశారు. శనివారం వర్షం వచ్చింది. స్నేహితులకి చెప్పండి.",
      },
      options: ["We had booked the van before the rain came.", "We have booked the van before the rain came.", "We had booked the van before the rain had came."],
      answer: 0,
      why: {
        en: "The booking came first, so it takes had booked; the later event stays in the plain past.",
        te: "బుకింగ్ ముందు జరిగింది, అందుకే had booked; తర్వాత జరిగింది మామూలు past లోనే.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "We ___ on the highway when the bus broke down.",
      te: "బస్సు చెడిపోయినప్పుడు మేము హైవే మీద వెళ్తున్నాం.",
      options: ["were driving", "was driving", "are driving"],
      answer: 0,
      why: {
        en: "The background action takes was or were with -ing, and we always takes were.",
        te: "నేపథ్యంలో జరుగుతున్న పనికి was / were + -ing; we కి ఎప్పుడూ were.",
      },
    },
    {
      id: "p3",
      type: "choose",
      prompt: {
        en: "Grace says: If the driver had checked the tyres, we wouldn't have been stranded. What happened?",
        te: "గ్రేస్ గారు If the driver had checked the tyres, we wouldn't have been stranded అన్నారు. ఏం జరిగింది?",
      },
      options: [
        "The driver didn't check the tyres, and they were stranded.",
        "The driver checked the tyres, so they were safe.",
        "The driver will check the tyres next time.",
      ],
      answer: 0,
      why: {
        en: "If with had checked talks about a past that didn't happen: the driver never checked them.",
        te: "If + had checked అంటే గతంలో జరగనిది: డ్రైవర్ గారు టైర్లు చెక్ చేయలేదు.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "plural",
      sentence: "We waited for three hour in the rain.",
      wrongIndex: 4,
      fix: "We waited for three hours in the rain.",
      why: {
        en: "After a number above one, the word takes s, even a time word like hour.",
        te: "ఒకటి కంటే ఎక్కువ సంఖ్య తర్వాత పదానికి s కావాలి; hour లాంటి టైమ్ పదాలకి కూడా.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "preposition",
      situation: {
        en: "Grace asks when the rain started. It started early on Saturday, the day of the trip.",
        te: "వర్షం ఎప్పుడు మొదలైందని గ్రేస్ గారు అడుగుతున్నారు. ట్రిప్ రోజు, శనివారం పొద్దునే మొదలైంది.",
      },
      expected: ["It started on Saturday morning.", "On Saturday morning.", "It started pouring on Saturday morning."],
      options: ["It started on Saturday morning.", "It started in Saturday morning.", "It started at Saturday morning."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      situation: {
        en: "Grace asks what you learned from that day. Say you now always check the forecast before a trip.",
        te: "ఆ రోజు నుంచి ఏం నేర్చుకున్నారని గ్రేస్ గారు అడుగుతున్నారు. ఇప్పుడు ప్రయాణానికి ముందు ఎప్పుడూ వాతావరణ సూచన చూస్తారని చెప్పండి.",
      },
      expected: ["Now I always check the forecast before a trip.", "I always check the weather now.", "Now I check the forecast every time."],
      options: ["Now I always check the forecast before a trip.", "Now I always checks the forecast before a trip.", "Now always I check the forecast before a trip."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "The trip that went wrong", te: "అనుకున్నట్టు జరగని ట్రిప్" },
    scene: {
      en: "Your friend Grace asks about your walking group's trip to Horsley Hills last month. Tell her the story in order.",
      te: "పోయిన నెల మీ వాకింగ్ గ్రూప్ హార్స్‌లీ హిల్స్‌కి వెళ్ళిన ట్రిప్ గురించి మీ స్నేహితురాలు గ్రేస్ గారు అడుగుతున్నారు. కథ వరుసగా చెప్పండి.",
    },
    partner: { en: "Grace (a friend)", te: "గ్రేస్ (స్నేహితురాలు)" },
    skills: [
      { id: "story", label: { en: "Telling it in order", te: "వరుసగా చెప్పడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "So, how was the trip to Horsley Hills? Tell me everything!",
        te: "అయితే, హార్స్‌లీ హిల్స్ ట్రిప్ ఎలా జరిగింది? అంతా చెప్పండి!",
        hint: { en: "Say it didn't go well, though you had planned it for weeks.", te: "బాగా జరగలేదని చెప్పండి; వారాల తరబడి ప్లాన్ చేసుకున్నా కూడా." },
        replies: [
          { say: "Oh, don't ask! We had planned it for weeks, but everything went wrong.", good: true, skill: "story" },
          { say: "Oh, don't ask! We have planned it for weeks, but everything went wrong.", good: false, skill: "story" },
        ],
      },
      {
        partner: "Oh no! What happened?",
        te: "అయ్యో! ఏం జరిగింది?",
        hint: { en: "Say the heavy rain started that morning, and then the bus broke down.", te: "ఆ రోజు పొద్దునే కుండపోత వర్షం మొదలైందని, తర్వాత బస్సు చెడిపోయిందని చెప్పండి." },
        replies: [
          { say: "It started pouring that morning. To make matters worse, the bus broke down.", good: true, skill: "story" },
          { say: "It started pouring that morning. To make matters worse, bus broke down.", good: false, skill: "story", fixIt: "article" },
        ],
      },
      {
        partner: "Really? So what did you do?",
        te: "నిజమా? మరి మీరేం చేశారు?",
        hint: { en: "Say how long you were stuck, and who helped you.", te: "ఎంత సేపు ఇరుక్కుపోయారో, ఎవరు సాయం చేశారో చెప్పండి." },
        replies: [
          { say: "We were stranded for three hours, but a kind farmer gave us tea.", good: true, skill: "story" },
          { say: "We were stranded for three hour, but a kind farmer gave us tea.", good: false, skill: "story", fixIt: "plural" },
          {
            say: "Why are you asking so many questions? Just listen.",
            good: false,
            skill: "polite",
            react: { en: "Sorry! I was only curious. Please go on.", te: "సారీ అండీ! తెలుసుకోవాలనిపించింది, అంతే. చెప్పండి." },
          },
        ],
      },
      {
        partner: "What a day! Would you go there again?",
        te: "అబ్బ, ఏం రోజు! మళ్ళీ అక్కడికి వెళ్తారా?",
        hint: { en: "Say yes, but next time you will check the weather first. End the story on a happy note.", te: "అవును అని, కానీ ఈసారి ముందే వాతావరణం చూసుకుంటారని చెప్పండి. కథని సంతోషంగా ముగించండి." },
        replies: [
          { say: "Yes, but next time I'll check the forecast first. Looking back, it was fun!", good: true, skill: "story" },
          { say: "Yes, but next time I'll checking the forecast first. Looking back, it was fun!", good: false, skill: "story" },
        ],
      },
    ],
  },
};
