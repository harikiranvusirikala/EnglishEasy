import type { Lesson } from "../../types";

/** Week 112, Day 4 (CURRICULUM §6): describing a photo (present) and telling its story (past, was taken) — This photo was taken at the Sankranti fair in 1985. */
export const day: Lesson = {
  id: "photos-taken-in-1985",
  kind: "lesson",
  title: { en: "This Was Taken in 1985", te: "ఇది 1985లో తీసింది" },
  subtitle: "was taken, were standing",
  summary: {
    en: "Learn to tell the story of an old photo: This photo was taken at the Sankranti fair in nineteen eighty-five. We were all standing near the giant wheel.",
    te: "పాత ఫోటో వెనక కథ చెప్పడం నేర్చుకుందాం: This photo was taken at the Sankranti fair in 1985. We were all standing near the giant wheel.",
  },
  seo: {
    title: "Telling the Story of an Old Photo in English for Telugu Speakers",
    description:
      "Say This photo was taken at the Sankranti fair in 1985 and We were all standing near the giant wheel. Simple lessons for Telugu speakers.",
  },
  pattern: [
    { text: "This photo", role: "who" },
    { text: "was taken", role: "action" },
    { text: "at the fair", role: "what" },
    { text: "in 1985.", role: "when" },
  ],
  core: [
    { en: "This photo was taken at the Sankranti fair.", te: "ఈ ఫోటో సంక్రాంతి జాతరలో తీశారు.", extra: ["is"] },
    { en: "It was taken in nineteen eighty-five.", te: "దీన్ని 1985 లో తీశారు.", extra: ["on"] },
    { en: "We were all standing near the giant wheel.", te: "మేమంతా జెయింట్ వీల్ దగ్గర నిలబడి ఉన్నాం.", extra: ["was"] },
    { en: "In the photo, my brother is holding a balloon.", te: "ఫోటోలో మా అన్నయ్య బెలూన్ పట్టుకుని ఉన్నారు.", extra: ["holds"] },
    { en: "My uncle took it with his old camera.", te: "మా బాబాయ్ గారు ఆయన పాత కెమెరాతో తీశారు.", extra: ["taken"] },
    { en: "The film roll was developed at a studio in Guntur.", te: "ఆ ఫిల్మ్ రోల్‌ని గుంటూరులో ఒక స్టూడియోలో కడిగించారు.", extra: ["develop"] },
    { en: "Now it hangs in a photo frame in my hall.", te: "ఇప్పుడు అది మా హాల్‌లో ఒక ఫోటో ఫ్రేమ్‌లో వేలాడుతోంది.", extra: ["hanging"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Find one old photo. Say aloud when and where it was taken, and what people are doing in it.",
    te: "ఒక పాత ఫోటో వెతకండి. అది ఎప్పుడు, ఎక్కడ తీశారో, అందులో మనుషులు ఏం చేస్తున్నారో గట్టిగా చెప్పండి.",
  },
  words: [
    { en: "photo album", te: "ఫోటో ఆల్బమ్" },
    { en: "film roll", te: "పాత కెమెరాలో వేసే ఫిల్మ్ రోల్" },
    { en: "developed", te: "ఫిల్మ్ నుంచి ఫోటోలు కడిగించారు" },
    { en: "photo frame", te: "ఫోటో ఫ్రేమ్" },
    { en: "negatives", te: "ఫోటో నెగటివ్‌లు" },
  ],
  grammar: ["passive-voice", "past-continuous", "present-continuous", "prepositions"],
  topics: ["festivals", "people", "time"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Now in the photo, then in the story", te: "ఫోటోలో ఇప్పుడు, కథలో అప్పుడు" },
      body: {
        en: "To describe the photo, use the present: my brother is holding a balloon. To tell its story, use the past: it was taken in 1985.",
        te: "ఫోటోలో ఏముందో చెప్పాలంటే present: is holding. దాని కథ చెప్పాలంటే past: it was taken in 1985.",
      },
      bridge: {
        te: ["ఈ ఫోటో", "సంక్రాంతి జాతరలో", "తీశారు"],
        en: [
          { text: "This photo", role: "who" },
          { text: "was taken", role: "action" },
          { text: "at the Sankranti fair.", role: "what" },
        ],
      },
      examples: [
        { en: "This photo was taken at the Sankranti fair.", te: "ఈ ఫోటో సంక్రాంతి జాతరలో తీశారు." },
        { en: "It was taken in nineteen eighty-five.", te: "దీన్ని 1985 లో తీశారు." },
        { en: "We were all standing near the giant wheel.", te: "మేమంతా జెయింట్ వీల్ దగ్గర నిలబడి ఉన్నాం." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Present or past?", te: "present ఆ, past ఆ?" },
      items: [
        {
          form: "is holding, are smiling",
          useFor: { en: "What you can see in the photo.", te: "ఫోటోలో మీకు కనిపించేది." },
          example: { en: "In the photo, my brother is holding a balloon.", te: "ఫోటోలో మా అన్నయ్య బెలూన్ పట్టుకుని ఉన్నారు." },
        },
        {
          form: "was taken",
          useFor: { en: "When and where the photo was taken.", te: "ఫోటో ఎప్పుడు, ఎక్కడ తీశారో." },
          example: { en: "This photo was taken at the Sankranti fair.", te: "ఈ ఫోటో సంక్రాంతి జాతరలో తీశారు." },
        },
        {
          form: "were standing",
          useFor: { en: "What you were all doing at that moment.", te: "ఆ క్షణంలో మీరంతా ఏం చేస్తున్నారో." },
          example: { en: "We were all standing near the giant wheel.", te: "మేమంతా జెయింట్ వీల్ దగ్గర నిలబడి ఉన్నాం." },
        },
        {
          form: "took",
          useFor: { en: "Who took the photo, and with what.", te: "ఫోటో ఎవరు, దేనితో తీశారో." },
          example: { en: "My uncle took it with his old camera.", te: "మా బాబాయ్ గారు ఆయన పాత కెమెరాతో తీశారు." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "be",
      wrong: "This photo taken at the Sankranti fair.",
      right: "This photo was taken at the Sankranti fair.",
      why: {
        en: "Taken needs was before it; Telugu తీశారు has no separate word like was.",
        te: "taken ముందు was తప్పనిసరి; తెలుగు 'తీశారు' లో was లాంటి మాట విడిగా ఉండదు.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "preposition",
      wrong: "It was taken on nineteen eighty-five.",
      right: "It was taken in nineteen eighty-five.",
      why: {
        en: "A year takes in; on is only for a date, like on 14 January.",
        te: "సంవత్సరానికి in వస్తుంది; on తేదీకి మాత్రమే, on 14 January లాగా.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "article",
      prompt: {
        en: "Ayesha asks about an old photo on your wall. Tell her where it was taken.",
        te: "మీ గోడ మీద ఉన్న పాత ఫోటో గురించి ఆయేషా అడుగుతున్నారు. అది ఎక్కడ తీశారో చెప్పండి.",
      },
      options: [
        "This photo was taken at the Sankranti fair.",
        "This photo was taken at Sankranti fair.",
        "This photo is taken at the Sankranti fair.",
      ],
      answer: 0,
      why: {
        en: "An old photo takes was, not is, and the fair everyone knows needs the before it.",
        te: "పాత ఫోటో కాబట్టి is కాదు was; అందరికీ తెలిసిన జాతర కాబట్టి ముందు the కావాలి.",
      },
    },
    {
      id: "p2",
      type: "passage",
      kind: "news",
      heading: "Old Photos of Guntur on Show",
      lines: [
        "An exhibition of old photos of Guntur opened at the District Library on Saturday.",
        "There are more than two hundred photos, and most of them are in black and white.",
        "The oldest photo was taken in nineteen fifty-two, at the opening of the old bus stand.",
        "Most of the photos were given by people from the town.",
        "In one photo, farmers are bringing chillies to the market in bullock carts.",
        "In another, children are flying kites near the canal on a Sankranti morning.",
        "Retired teacher Sarala Rao gave a photo of her first class, taken in nineteen sixty-eight.",
        "Many visitors are trying to find their own streets and houses in the photos.",
        "The exhibition is open from 10 am to 6 pm until the end of the month.",
        "Entry is free. People with old photos of the town can lend them to the library.",
      ],
      questions: [
        {
          prompt: { en: "When was the oldest photo taken?", te: "అన్నిటికంటే పాత ఫోటో ఎప్పుడు తీశారు?" },
          options: ["In nineteen fifty-two", "In nineteen sixty-eight", "In nineteen eighty-five"],
          answer: 0,
          why: {
            en: "The third line gives the year of the photo of the old bus stand.",
            te: "మూడో లైన్‌లో పాత బస్ స్టాండ్ ఫోటో సంవత్సరం ఉంది.",
          },
        },
        {
          prompt: { en: "What are many visitors trying to do?", te: "చాలామంది సందర్శకులు ఏం చేయడానికి ప్రయత్నిస్తున్నారు?" },
          options: ["Find their own streets and houses", "Buy copies of the photos", "Take photos of the library"],
          answer: 0,
          why: {
            en: "The eighth line says they look for the places where they live.",
            te: "ఎనిమిదో లైన్ ప్రకారం వాళ్ళు తాము ఉండే చోట్ల కోసం ఫోటోల్లో వెతుకుతున్నారు.",
          },
        },
        {
          prompt: { en: "How can people with old photos help?", te: "పాత ఫోటోలు ఉన్నవాళ్ళు ఎలా సాయం చేయొచ్చు?" },
          options: ["Lend them to the library", "Sell them to the newspaper", "Send them to the farmers"],
          answer: 0,
          why: {
            en: "The last line asks people to give their photos to the library for a while.",
            te: "చివరి లైన్‌లో తమ ఫోటోలు కొన్నాళ్ళు లైబ్రరీకి ఇవ్వమని అడిగారు.",
          },
        },
      ],
    },
    {
      id: "p3",
      type: "fillBlank",
      sentence: "When the photo was taken, we ___ standing near the giant wheel.",
      te: "ఆ ఫోటో తీసినప్పుడు మేమంతా జెయింట్ వీల్ దగ్గర నిలబడి ఉన్నాం.",
      options: ["were", "was", "are"],
      answer: 0,
      why: {
        en: "We always takes were, and the story is in the past, so are does not fit.",
        te: "we కి ఎప్పుడూ were; కథ గతంలో జరిగింది కాబట్టి are సరిపోదు.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "plural",
      sentence: "My uncle took about thirty photo at the fair.",
      wrongIndex: 5,
      fix: "My uncle took about thirty photos at the fair.",
      why: {
        en: "After a number like thirty, add s to the word: one photo, many photos.",
        te: "ముప్పై లాంటి సంఖ్య తర్వాత మాటకి s చేర్చాలి: one photo, many photos.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "preposition",
      situation: {
        en: "Ayesha asks when this photo was taken. It was nineteen eighty-five.",
        te: "ఈ ఫోటో ఎప్పుడు తీశారని ఆయేషా అడిగారు. అది 1985.",
      },
      expected: ["It was taken in nineteen eighty-five.", "In nineteen eighty-five.", "This was taken in nineteen eighty-five."],
      options: ["It was taken in nineteen eighty-five.", "It was taken on nineteen eighty-five.", "It is taken in nineteen eighty-five."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      situation: {
        en: "Tell Ayesha who took the photo: your uncle, with his old camera.",
        te: "ఫోటో ఎవరు తీశారో ఆయేషాకి చెప్పండి: మీ బాబాయ్ గారు, ఆయన పాత కెమెరాతో.",
      },
      expected: ["My uncle took it with his old camera.", "My uncle took it.", "It was taken by my uncle."],
      options: ["My uncle took it with his old camera.", "My uncle taken it with his old camera.", "My uncle was took it with his old camera."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "An old photo for a young neighbour", te: "పక్కింటి అమ్మాయికి పాత ఫోటో" },
    scene: {
      en: "Ayesha, a college student from next door, has come to return a book. She sees an old photo on your wall.",
      te: "పక్కింట్లో ఉండే కాలేజీ అమ్మాయి ఆయేషా ఒక పుస్తకం తిరిగి ఇవ్వడానికి వచ్చారు. మీ గోడ మీద ఒక పాత ఫోటో చూశారు.",
    },
    partner: { en: "Ayesha (a young neighbour)", te: "ఆయేషా (పక్కింటి అమ్మాయి)" },
    skills: [
      { id: "story", label: { en: "Telling a photo's story", te: "ఫోటో కథ చెప్పడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Hello! What a lovely old photo! Where was it taken?",
        te: "హలో! ఎంత బాగుందో ఈ పాత ఫోటో! ఇది ఎక్కడ తీశారు?",
        hint: { en: "Tell her the place and the year. The year on the back is 1985.", te: "చోటు, సంవత్సరం చెప్పండి. వెనకాల 1985 అని రాసి ఉంది." },
        replies: [
          { say: "It was taken at the Sankranti fair in nineteen eighty-five.", good: true, skill: "story" },
          { say: "It taken at the Sankranti fair in nineteen eighty-five.", good: false, skill: "story", fixIt: "be" },
        ],
      },
      {
        partner: "Nineteen eighty-five! And who's the little boy with the balloon?",
        te: "1985! బెలూన్ పట్టుకున్న ఆ చిన్న అబ్బాయి ఎవరు?",
        hint: { en: "Say it is your elder brother, and say what he loved at the fair.", te: "అది మీ అన్నయ్య అని చెప్పి, జాతరలో ఆయనకి ఏం బాగా నచ్చేదో చెప్పండి." },
        replies: [
          { say: "That's my elder brother. He loved the giant wheel.", good: true, skill: "story" },
          { say: "That's my elder brother. He love the giant wheel.", good: false, skill: "story", fixIt: "he-she-s" },
        ],
      },
      {
        partner: "So cute! And where are you in the photo?",
        te: "ఎంత ముద్దుగా ఉన్నారు! మరి ఫోటోలో మీరు ఎక్కడ?",
        hint: { en: "Say you are on the left, and say where you were all standing.", te: "మీరు ఎడమ వైపు ఉన్నారని చెప్పి, అందరూ ఎక్కడ నిలబడి ఉన్నారో చెప్పండి." },
        replies: [
          { say: "I'm on the left. We were all standing near the giant wheel.", good: true, skill: "story" },
          { say: "I'm on the left. We was all standing near the giant wheel.", good: false, skill: "story" },
          {
            say: "Can't you see? I'm right there!",
            good: false,
            skill: "polite",
            react: { en: "Sorry! You look so different now.", te: "సారీ అండీ! ఇప్పుడు మీరు చాలా వేరేగా ఉన్నారు." },
          },
        ],
      },
      {
        partner: "This is so special. May I take a photo of it on my phone?",
        te: "ఇది చాలా ప్రత్యేకం. నా ఫోన్‌లో దీని ఫోటో తీసుకోవచ్చా?",
        hint: { en: "Say yes, and say you are happy that she likes it.", te: "అలాగే అని చెప్పి, ఆవిడకి నచ్చినందుకు సంతోషంగా ఉందని చెప్పండి." },
        replies: [
          { say: "Of course. I'm so glad you like it.", good: true, skill: "polite" },
          { say: "Of course. I'm so glad you are liking it.", good: false, skill: "polite", fixIt: "state-ing" },
        ],
      },
    ],
  },
};
