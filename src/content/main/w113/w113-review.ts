import type { Activity, Bi, FixIt, ReviewDay } from "../../types";

/** Week 113, Day 7 (CURRICULUM §6): the automatic review (with a role play from the Conversation Day), a quick clear-speech and Fix-it round, and a story. */

const pick = (id: string, sentence: string, te: string, options: string[], answer: number, why: Bi, fixIt?: FixIt): Activity => ({
  id,
  type: "fillBlank",
  sentence,
  te,
  options,
  answer,
  why,
  ...(fixIt ? { fixIt } : {}),
});

export const day: ReviewDay = {
  id: "w113-review",
  kind: "review",
  title: { en: "Loud and Clear", te: "స్పష్టంగా వినిపిస్తోంది" },
  extras: [
    {
      id: "c1",
      type: "choose",
      prompt: { en: "Which word is strong on its first syllable?", te: "ఏ పదంలో మొదటి syllable గట్టిగా వస్తుంది?" },
      options: ["photograph", "photography", "photographer"],
      answer: 0,
      why: {
        en: "Photograph is strong on PHO. Adding -y or -er moves the strong part to TO.",
        te: "photograph లో PHO గట్టిగా వస్తుంది. -y లేదా -er చేరిస్తే గట్టి భాగం TO కి జరుగుతుంది.",
      },
    },
    {
      id: "c2",
      type: "choose",
      prompt: { en: "Which word starts with round lips, as for ఊ?", te: "ఏ పదం 'ఊ' అన్నట్టు గుండ్రటి పెదవులతో మొదలవుతుంది?" },
      options: ["west", "vest", "very"],
      answer: 0,
      why: {
        en: "West starts with w, so your lips go round. Vest and very start with teeth on the lip.",
        te: "west w తో మొదలవుతుంది, అందుకే పెదవులు గుండ్రంగా. vest, very పళ్ళు పెదవి మీద పెట్టి మొదలవుతాయి.",
      },
    },
    pick("q1", "My name is Sai, S ___ sugar, A for apple.", "నా పేరు సాయి: sugar లో S, apple లో A.", ["for", "in", "of"], 0, {
      en: "English spells with for: the letter, for, then a word. Telugu sugar లో makes people say in.",
      te: "ఇంగ్లీష్‌లో spell చేసేటప్పుడు for వాడతారు. తెలుగు 'sugar లో S' వల్ల in అనేస్తాం.",
    }),
    pick(
      "q2",
      "The appointment is on the thirteenth, ___ the thirtieth.",
      "appointment పదమూడో తేదీన, ముప్పయ్యో తేదీన కాదు.",
      ["not", "no", "don't"],
      0,
      {
        en: "To correct one word, put not before the wrong one. Don't goes before a verb, never before a date.",
        te: "ఒక పదాన్ని సరిచేయాలంటే తప్పు పదం ముందు not. don't verb ముందే వస్తుంది, తేదీ ముందు ఎప్పుడూ రాదు.",
      },
    ),
    pick(
      "q3",
      "Kumar ___ photographs at every function in our colony.",
      "మా కాలనీలో ప్రతి ఫంక్షన్‌లో కుమార్ గారే ఫోటోలు తీస్తారు.",
      ["takes", "take", "is taking"],
      0,
      {
        en: "Kumar is one person, like he, and every function shows a habit, so the verb is takes.",
        te: "కుమార్ ఒక్కరు (he లాగా), ప్రతి ఫంక్షన్ అంటే అలవాటు; అందుకే verb takes.",
      },
      "he-she-s",
    ),
    pick(
      "q4",
      "Two channels ___ worked since Monday.",
      "సోమవారం నుంచి రెండు channels పనిచేయట్లేదు.",
      ["haven't", "aren't", "didn't"],
      0,
      {
        en: "Since Monday reaches up to now, so English uses have. Telugu పనిచేయట్లేదు pulls people to are not.",
        te: "since Monday అంటే అప్పటి నుంచి ఇప్పటి దాకా, అందుకే have. తెలుగు 'పనిచేయట్లేదు' వల్ల are not అనేస్తాం.",
      },
      "duration",
    ),
    pick(
      "q5",
      "I usually ___ size nine.",
      "నేను మామూలుగా సైజ్ తొమ్మిది వేసుకుంటాను.",
      ["wear", "am wearing", "wearing"],
      0,
      {
        en: "Usually means a habit, so English uses the simple verb. Telugu వేసుకుంటుంటాను makes people add -ing.",
        te: "usually అంటే అలవాటు, అందుకే మామూలు verb. తెలుగు 'వేసుకుంటుంటాను' వల్ల -ing చేర్చేస్తాం.",
      },
      "state-ing",
    ),
    pick(
      "q6",
      "I booked the bus ticket ___ morning.",
      "ఈ రోజు పొద్దున బస్ టికెట్ బుక్ చేశాను.",
      ["this", "today", "in"],
      0,
      {
        en: "For today, English says this morning. Today morning copies Telugu ఈరోజు పొద్దున word for word.",
        te: "ఈ రోజు గురించి అయితే ఇంగ్లీష్‌లో this morning. today morning అంటే తెలుగు 'ఈరోజు పొద్దున' ని పదానికి పదం మార్చినట్టు.",
      },
      "indian-english",
    ),
    pick(
      "q7",
      "Is there ___ general store near the bus stop?",
      "బస్ స్టాప్ దగ్గర ఏదైనా జనరల్ స్టోర్ ఉందా?",
      ["a", "an", "the"],
      0,
      {
        en: "One store you don't know yet takes a. An goes only before a vowel sound.",
        te: "ఇంకా తెలియని ఒక షాప్ కాబట్టి a. an అచ్చు sound ముందే వస్తుంది.",
      },
      "article",
    ),
    {
      id: "story",
      type: "story",
      title: { en: "Fifteen or Fifty?", te: "పదిహేనా, యాభయ్యా?" },
      teller: { en: "Narayana", te: "నారాయణ" },
      voice: "b",
      parts: [
        {
          en: "Last Ugadi, our colony had a small function in the park. I was in charge of the chairs and the photographer. It sounded easy, but it wasn't.",
          te: "పోయిన ఉగాదికి మా కాలనీ వాళ్ళం పార్క్‌లో ఒక చిన్న ఫంక్షన్ పెట్టుకున్నాం. కుర్చీలు, ఫోటోగ్రాఫర్ బాధ్యత నాది. తేలిక అనుకున్నాను, కానీ అలా జరగలేదు.",
        },
        {
          en: "I called a tent house in the city. The man on the phone was from Odisha, and he spoke very fast. I spoke fast too, as I always do. I said, Fifteen chairs for Sunday, at the west gate of Nehru Park.",
          te: "సిటీలో ఒక టెంట్ హౌస్‌కి ఫోన్ చేశాను. ఫోన్ ఎత్తినాయన ఒడిశా నుంచి వచ్చినవారు, చాలా వేగంగా మాట్లాడారు. నేను కూడా నా అలవాటు ప్రకారం వేగంగానే మాట్లాడాను. 'ఆదివారానికి పదిహేను కుర్చీలు, నెహ్రూ పార్క్ పడమటి గేట్ దగ్గరికి' అన్నాను.",
        },
        {
          en: "On Sunday morning, a big van stopped at the gate. The driver started to unload chairs, and he didn't stop. Ten, twenty, thirty, fifty! Then he showed me the order. It said fifty, not fifteen.",
          te: "ఆదివారం పొద్దున ఒక పెద్ద వ్యాన్ గేట్ దగ్గర ఆగింది. డ్రైవర్ గారు కుర్చీలు దింపడం మొదలుపెట్టారు, ఇక ఆపలేదు. పది, ఇరవై, ముప్పై, యాభై! తర్వాత ఆర్డర్ చూపించారు. అందులో పదిహేను కాదు, యాభై అని ఉంది.",
        },
        {
          en: "I had to pay extra for the van. My neighbour Fatima laughed and said, Fifteen and fifty sound alike on the phone. Next time, make the end strong, and then say one, five.",
          te: "వ్యాన్‌కి అదనంగా డబ్బులు కట్టాల్సి వచ్చింది. మా పక్కింటి ఫాతిమా గారు నవ్వి, 'ఫోన్‌లో fifteen, fifty ఒకేలా వినిపిస్తాయి. ఈసారి చివరి భాగం ఒత్తి చెప్పండి, తర్వాత one, five అని కూడా చెప్పండి' అన్నారు.",
        },
        {
          en: "That afternoon, the photographer called. He asked for the address, and I said Vivekananda Road. He said, Vive what? This time, I slowed down. I said, V for village, I for India, V for village, E for egg.",
          te: "ఆ మధ్యాహ్నం ఫోటోగ్రాఫర్ ఫోన్ చేశారు. అడ్రస్ అడిగారు, నేను వివేకానంద రోడ్ అన్నాను. 'వివే ఏంటి?' అన్నారు. ఈసారి నేను మెల్లగా మాట్లాడాను. 'village లో V, India లో I, village లో V, egg లో E' అని చెప్పాను.",
        },
        {
          en: "He reached the park on time and took wonderful photographs. Everyone loved them. Fatima smiled and said, You see? Slow and clear works.",
          te: "ఆయన టైమ్‌కి పార్క్‌కి వచ్చి చాలా మంచి ఫోటోలు తీశారు. అందరికీ బాగా నచ్చాయి. ఫాతిమా గారు నవ్వి, 'చూశారా? మెల్లగా, స్పష్టంగా చెప్తే పని అవుతుంది' అన్నారు.",
        },
        {
          en: "Now, on the phone, I speak slowly and pause often. I say numbers digit by digit, and I spell names with words. People from anywhere understand me now. But I still laugh when I see fifty chairs at a function!",
          te: "ఇప్పుడు ఫోన్‌లో మెల్లగా, మధ్యమధ్యలో ఆగుతూ మాట్లాడతాను. నంబర్లు ఒక్కో అంకె విడిగా చెప్తాను, పేర్లు పదాలతో spell చేస్తాను. ఇప్పుడు ఎక్కడివాళ్ళకైనా నా మాట అర్థమవుతుంది. కానీ ఏ ఫంక్షన్‌లో యాభై కుర్చీలు చూసినా ఇప్పటికీ నవ్వొస్తుంది!",
        },
      ],
      questions: [
        {
          prompt: { en: "What is the story about?", te: "ఈ కథ దేని గురించి?" },
          options: ["A mix-up on the phone, and learning to speak clearly", "Buying new chairs for the colony", "A trip to Odisha"],
          answer: 0,
        },
        {
          prompt: { en: "How many chairs did Narayana want?", te: "నారాయణ గారికి ఎన్ని కుర్చీలు కావాలి?" },
          options: ["Fifteen", "Fifty", "Thirty"],
          answer: 0,
        },
        {
          prompt: { en: "What did Fatima tell him to do next time?", te: "ఈసారి ఏం చేయమని ఫాతిమా గారు చెప్పారు?" },
          options: ["Make the end strong and say one, five", "Send a message instead of calling", "Order from a shop in the colony"],
          answer: 0,
        },
        {
          prompt: { en: "How did he give the road's name to the photographer?", te: "ఫోటోగ్రాఫర్‌కి రోడ్ పేరు ఎలా చెప్పారు?" },
          options: ["He spelled it with a word for each letter.", "He sent a photo of the board.", "He asked Fatima to explain."],
          answer: 0,
        },
      ],
    },
  ],
};
