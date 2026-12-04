import type { Lesson } from "../../types";

/** Week 101, Day 1 (CURRICULUM §6): long railway announcements, catching the train, the platform and the delay — The Godavari Express will arrive on platform five instead of platform two. */
export const day: Lesson = {
  id: "announcements-platform-change",
  kind: "lesson",
  title: { en: "Platform Change", te: "ప్లాట్‌ఫాం మార్పు" },
  subtitle: "the train, the platform, the delay",
  summary: {
    en: "Learn to follow a long railway announcement and catch the three things that matter: the train, the platform and the delay.",
    te: "పెద్ద రైల్వే అనౌన్స్‌మెంట్ విని, ముఖ్యమైన మూడు విషయాలు పట్టుకోవడం నేర్చుకుందాం: రైలు, ప్లాట్‌ఫాం, ఆలస్యం.",
  },
  seo: {
    title: "Railway Platform Change Announcements in English for Telugu Speakers",
    description:
      "Follow a long station announcement: The Godavari Express will arrive on platform five instead of platform two. Lessons for Telugu speakers.",
  },
  pattern: [
    { text: "The Godavari Express", role: "who" },
    { text: "will arrive", role: "action" },
    { text: "on platform five", role: "what" },
    { text: "instead of platform two", role: "what" },
  ],
  core: [
    { en: "Which platform is the Godavari Express on?", te: "గోదావరి ఎక్స్‌ప్రెస్ ఏ ప్లాట్‌ఫాం మీద ఉంది?", extra: ["in"] },
    {
      en: "The Godavari Express will arrive on platform five instead of platform two.",
      te: "గోదావరి ఎక్స్‌ప్రెస్ రెండో ప్లాట్‌ఫాం మీదకి కాకుండా ఐదో ప్లాట్‌ఫాం మీదకి వస్తుంది.",
      extra: ["at"],
    },
    { en: "It is running about forty minutes late.", te: "అది దాదాపు నలభై నిమిషాలు ఆలస్యంగా నడుస్తోంది.", extra: ["minute"] },
    { en: "Has the platform been changed?", te: "ప్లాట్‌ఫాం మార్చారా?", extra: ["did"] },
    { en: "Please use the foot overbridge to reach platform five.", te: "ఐదో ప్లాట్‌ఫాంకి వెళ్ళడానికి దయచేసి foot overbridge వాడండి.", extra: ["at"] },
    { en: "The train is now expected at 10:40 instead of 10:00.", te: "రైలు 10:00 కి బదులు ఇప్పుడు 10:40 కి వస్తుందని అంచనా.", extra: ["on"] },
    { en: "The inconvenience caused is deeply regretted.", te: "కలిగిన అసౌకర్యానికి చింతిస్తున్నాం.", extra: ["regret"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Make up an announcement for your nearest station: a train name, a platform and a delay. Say it aloud twice, like an announcer.",
    te: "మీ దగ్గర్లోని స్టేషన్ కోసం ఒక అనౌన్స్‌మెంట్ తయారుచేయండి: రైలు పేరు, ప్లాట్‌ఫాం, ఆలస్యం. announcer లాగా రెండుసార్లు గట్టిగా చెప్పండి.",
  },
  words: [
    { en: "instead of", te: "బదులు, … కాకుండా" },
    { en: "shortly", te: "కాసేపట్లో, ఇంకొన్ని నిమిషాల్లో" },
    { en: "foot overbridge", te: "ప్లాట్‌ఫాంల మీదుగా నడిచే వంతెన" },
    { en: "scheduled", te: "ముందే నిర్ణయించిన (టైమ్)" },
    { en: "deeply regretted", te: "(అనౌన్స్‌మెంట్లలో) చాలా చింతిస్తున్నాం" },
  ],
  grammar: ["will", "present-continuous", "passive-voice", "prepositions"],
  topics: ["travel", "transport"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Listen for three things", te: "మూడు విషయాలు వినండి" },
      body: {
        en: "A long announcement has many words, but you need only three: the train, the platform and the time. The new platform comes just before instead of.",
        te: "పెద్ద అనౌన్స్‌మెంట్‌లో చాలా మాటలు ఉంటాయి, కానీ కావాల్సినవి మూడే: రైలు, ప్లాట్‌ఫాం, టైమ్. instead of కి ముందు వచ్చేదే కొత్త ప్లాట్‌ఫాం.",
      },
      bridge: {
        te: ["గోదావరి ఎక్స్‌ప్రెస్", "రెండో ప్లాట్‌ఫాం మీదకి కాకుండా", "ఐదో ప్లాట్‌ఫాం మీదకి", "వస్తుంది"],
        en: [
          { text: "The Godavari Express", role: "who" },
          { text: "will arrive", role: "action" },
          { text: "on platform five", role: "what" },
          { text: "instead of platform two", role: "what" },
        ],
      },
      examples: [
        {
          en: "The Godavari Express will arrive on platform five instead of platform two.",
          te: "గోదావరి ఎక్స్‌ప్రెస్ రెండో ప్లాట్‌ఫాం మీదకి కాకుండా ఐదో ప్లాట్‌ఫాం మీదకి వస్తుంది.",
        },
        { en: "It is running about forty minutes late.", te: "అది దాదాపు నలభై నిమిషాలు ఆలస్యంగా నడుస్తోంది." },
        { en: "The train is now expected at 10:40 instead of 10:00.", te: "రైలు 10:00 కి బదులు ఇప్పుడు 10:40 కి వస్తుందని అంచనా." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Words in a railway announcement", te: "రైల్వే అనౌన్స్‌మెంట్‌లో మాటలు" },
      items: [
        {
          form: "instead of",
          useFor: { en: "The new platform or time comes first; the old one comes after.", te: "కొత్త ప్లాట్‌ఫాం లేదా టైమ్ ముందు వస్తుంది; పాతది తర్వాత." },
          example: {
            en: "The train will leave from platform one instead of platform three.",
            te: "రైలు మూడో ప్లాట్‌ఫాం నుంచి కాకుండా ఒకటో ప్లాట్‌ఫాం నుంచి బయలుదేరుతుంది.",
          },
        },
        {
          form: "scheduled",
          useFor: { en: "The time on the timetable, before any delay.", te: "ఆలస్యం కాకముందు, టైమ్‌టేబుల్ ప్రకారం ఉన్న టైమ్." },
          example: { en: "The train was scheduled to arrive at 10:00.", te: "రైలు అసలు 10:00 కి రావాలి." },
        },
        {
          form: "is running late · is expected at",
          useFor: { en: "The train is late, and they tell you the new time.", te: "రైలు ఆలస్యం; కొత్త టైమ్ కూడా చెప్తారు." },
          example: { en: "The train is now expected at 10:40 instead of 10:00.", te: "రైలు 10:00 కి బదులు ఇప్పుడు 10:40 కి వస్తుందని అంచనా." },
        },
        {
          form: "shortly",
          useFor: { en: "Very soon, in a few minutes. Get ready.", te: "ఇంకొన్ని నిమిషాల్లో. సిద్ధంగా ఉండండి." },
          example: {
            en: "The Godavari Express will arrive shortly on platform five.",
            te: "గోదావరి ఎక్స్‌ప్రెస్ కాసేపట్లో ఐదో ప్లాట్‌ఫాం మీదకి వస్తుంది.",
          },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "preposition",
      wrong: "The train is coming in platform five.",
      right: "The train is coming on platform five.",
      why: {
        en: "A train comes on a platform, never in it; ప్లాట్‌ఫాం మీద is on in English.",
        te: "రైలు ప్లాట్‌ఫాం మీదకి వస్తుంది, లోపలికి కాదు; 'మీద' కి ఇంగ్లీష్‌లో on.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "be",
      wrong: "The train running forty minutes late.",
      right: "The train is running forty minutes late.",
      why: {
        en: "An -ing verb needs is before it; Telugu నడుస్తోంది has no separate word for is.",
        te: "-ing verb ముందు is తప్పకుండా కావాలి; తెలుగు 'నడుస్తోంది' లో is కి విడిగా మాట ఉండదు.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "listenChoose",
      say: "May I have your attention, please. Train number one two seven two seven, the Godavari Express to Hyderabad, is running late. It is now expected at 10:40. It will arrive on platform five instead of platform two. The inconvenience caused is deeply regretted.",
      prompt: { en: "Listen to the announcement at the station. What is it mainly about?", te: "స్టేషన్‌లో అనౌన్స్‌మెంట్ వినండి. ఇది ముఖ్యంగా దేని గురించి?" },
      options: ["A late train and a new platform", "A cancelled train and a refund", "A new train to Hyderabad"],
      answer: 0,
    },
    {
      id: "p2",
      type: "choose",
      say: "May I have your attention, please. Train number one two seven two seven, the Godavari Express to Hyderabad, is running late. It is now expected at 10:40. It will arrive on platform five instead of platform two. The inconvenience caused is deeply regretted.",
      prompt: { en: "Listen again. Which platform should you go to now?", te: "మళ్ళీ వినండి. ఇప్పుడు ఏ ప్లాట్‌ఫాం కి వెళ్ళాలి?" },
      options: ["Platform five", "Platform two", "Platform seven"],
      answer: 0,
      why: {
        en: "The new platform comes just before instead of; the old one comes after it.",
        te: "instead of కి ముందు వచ్చేది కొత్త ప్లాట్‌ఫాం; తర్వాత వచ్చేది పాతది.",
      },
    },
    {
      id: "p3",
      type: "fillBlank",
      fixIt: "he-she-s",
      sentence: "The Godavari Express usually ___ on platform two.",
      te: "గోదావరి ఎక్స్‌ప్రెస్ మామూలుగా రెండో ప్లాట్‌ఫాం మీదకి వస్తుంది.",
      options: ["arrives", "arrive", "arriving"],
      answer: 0,
      why: {
        en: "One train is like it, so a usual habit takes s on the verb.",
        te: "ఒక్క రైలు it లాంటిదే; మామూలుగా జరిగేదానికి verb కి s చేర్చాలి.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "article",
      sentence: "Please use foot overbridge to reach platform five.",
      wrongIndex: 2,
      fix: "Please use the foot overbridge to reach platform five.",
      why: {
        en: "The one bridge everyone at the station knows takes the; Telugu has no word like the.",
        te: "స్టేషన్‌లో అందరికీ తెలిసిన ఆ ఒక్క వంతెన కాబట్టి ముందు the కావాలి; తెలుగులో the లాంటి పదం లేదు.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "question",
      situation: {
        en: "You didn't catch the announcement. Ask the man next to you if the platform has been changed.",
        te: "మీకు అనౌన్స్‌మెంట్ సరిగ్గా వినపడలేదు. ప్లాట్‌ఫాం మార్చారా అని పక్కనున్న ఆయన్ని అడగండి.",
      },
      expected: ["Excuse me, has the platform been changed?", "Sorry, has the platform been changed?", "Excuse me, did they change the platform?"],
      options: ["Excuse me, has the platform been changed?", "Excuse me, platform has been changed?", "Excuse me, is the platform been changed?"],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "be",
      situation: {
        en: "Your friend Padma is coming to meet you at Hyderabad. Tell her on the phone that the train is late and will reach at 10:40.",
        te: "మీ స్నేహితురాలు పద్మ గారు హైదరాబాద్‌లో మిమ్మల్ని కలవడానికి వస్తున్నారు. రైలు ఆలస్యమని, 10:40 కి చేరుతుందని ఫోన్‌లో చెప్పండి.",
      },
      expected: [
        "The train is running late. It will reach at 10:40.",
        "My train is late. It will arrive at 10:40.",
        "The train is late. It will reach Hyderabad at 10:40.",
      ],
      options: [
        "The train is running late. It will reach at 10:40.",
        "The train running late. It will reach at 10:40.",
        "The train is running late. It will reach on 10:40.",
      ],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "What did the announcement say?", te: "అనౌన్స్‌మెంట్ ఏం చెప్పింది?" },
    scene: {
      en: "You are waiting on platform two. Satish, a fellow passenger with a lot of luggage, missed the announcement.",
      te: "మీరు రెండో ప్లాట్‌ఫాం మీద ఎదురుచూస్తున్నారు. చాలా లగేజీ ఉన్న తోటి ప్రయాణికుడు సతీష్ గారికి అనౌన్స్‌మెంట్ వినపడలేదు.",
    },
    partner: { en: "Satish (a fellow passenger)", te: "సతీష్ (తోటి ప్రయాణికుడు)" },
    voice: "b",
    skills: [
      { id: "pass", label: { en: "Passing on what was announced", te: "అనౌన్స్ చేసింది చెప్పడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Excuse me. Was that announcement about the Godavari Express?",
        te: "ఎక్స్‌క్యూజ్ మీ. ఆ అనౌన్స్‌మెంట్ గోదావరి ఎక్స్‌ప్రెస్ గురించేనా?",
        hint: { en: "Say yes, and tell him the train is late.", te: "అవును అని చెప్పి, రైలు ఆలస్యమని చెప్పండి." },
        replies: [
          { say: "Yes, it was. The train is running about forty minutes late.", good: true, skill: "pass" },
          { say: "Yes, it was. The train running about forty minutes late.", good: false, skill: "pass", fixIt: "be" },
        ],
      },
      {
        partner: "Forty minutes! Is it still coming on platform two?",
        te: "నలభై నిమిషాలా! ఇంకా రెండో ప్లాట్‌ఫాం మీదకే వస్తుందా?",
        hint: { en: "Say no, and tell him the new platform.", te: "లేదు అని చెప్పి, కొత్త ప్లాట్‌ఫాం ఏదో చెప్పండి." },
        replies: [
          { say: "No, they've changed it. It will come on platform five.", good: true, skill: "pass" },
          { say: "No. It will arrive on platform five instead.", good: true, skill: "pass" },
          { say: "No, they've changed it. It will come in platform five.", good: false, skill: "pass", fixIt: "preposition" },
        ],
      },
      {
        partner: "Platform five? How do I get there with all this luggage?",
        te: "ఐదో ప్లాట్‌ఫామా? ఇంత లగేజీతో అక్కడికి ఎలా వెళ్ళాలి?",
        hint: { en: "Tell him how to cross, and offer to carry one bag.", te: "ఎలా దాటాలో చెప్పి, ఒక బ్యాగ్ మోస్తానని చెప్పండి." },
        replies: [
          { say: "We can take the foot overbridge. Shall I carry one bag?", good: true, skill: "polite" },
          {
            say: "That's your problem. Why did you bring so much?",
            good: false,
            skill: "polite",
            react: { en: "Sorry, I only asked the way.", te: "సారీ అండీ, దారి మాత్రమే అడిగాను." },
          },
        ],
      },
      {
        partner: "That's very kind of you. Thank you so much!",
        te: "మీరు చాలా మంచివారు. చాలా థాంక్స్!",
        hint: { en: "Reply kindly, and say there is no hurry because the train is late.", te: "మర్యాదగా జవాబిచ్చి, రైలు ఆలస్యం కాబట్టి తొందర లేదని చెప్పండి." },
        replies: [
          { say: "You're welcome. Don't worry, we have plenty of time.", good: true, skill: "polite" },
          { say: "You're welcome. Don't worry, we are having plenty of time.", good: false, skill: "polite", fixIt: "state-ing" },
        ],
      },
    ],
  },
};
