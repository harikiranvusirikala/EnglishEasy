import type { Activity, Bi, FixIt, ReviewDay } from "../../types";

/** Week 89, Day 7 (CURRICULUM §6): the automatic review (with a role play from the Conversation Day), a quick idioms and Fix-it round, and a story. */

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
  id: "w89-review",
  kind: "review",
  title: { en: "Idioms in Real Life", te: "నిజ జీవితంలో idioms" },
  extras: [
    pick("q1", "The new bank app was a piece of ___.", "కొత్త bank app చాలా ఈజీగా అనిపించింది.", ["cake", "sweet", "bread"], 0, {
      en: "The idiom is always a piece of cake, like Telugu నల్లేరు మీద నడక for very easy.",
      te: "ఈ idiom ఎప్పుడూ a piece of cake, చాలా ఈజీ అనడానికి మన 'నల్లేరు మీద నడక' లాగా.",
    }),
    pick(
      "q2",
      "I ___ a bit under the weather today.",
      "ఈ రోజు నాకు ఒంట్లో కొంచెం నలతగా ఉంది.",
      ["am", "is", "have"],
      0,
      {
        en: "With I, always use am; Telugu needs no word here, so people drop it.",
        te: "I తో ఎప్పుడూ am వాడాలి; తెలుగులో ఇక్కడ ఏ పదం అక్కర్లేదు కాబట్టి వదిలేస్తాం.",
      },
      "be",
    ),
    pick(
      "q3",
      "Joseph ___ sweets once in a blue moon.",
      "జోసెఫ్ గారు ఎప్పుడో ఒకసారి స్వీట్లు తింటారు.",
      ["eats", "is eating", "eat"],
      0,
      {
        en: "A habit takes the simple form, not -ing, and one person adds s to the verb.",
        te: "అలవాటుకి simple form వాడాలి, -ing కాదు; ఒక్కరి గురించి అయితే verb కి s వస్తుంది.",
      },
      "state-ing",
    ),
    pick(
      "q4",
      "We ___ friends since the first yoga class.",
      "మొదటి yoga class నుంచీ మేము స్నేహితులం.",
      ["have been", "are", "were being"],
      0,
      {
        en: "With since, a time up to now takes have been; Telugu uses the present here.",
        te: "since తో ఇప్పటి వరకూ ఉన్న కాలానికి have been; తెలుగులో ఇక్కడ వర్తమానమే వాడతాం.",
      },
      "duration",
    ),
    pick(
      "q5",
      "What ___ this idiom mean?",
      "ఈ idiom అర్థం ఏంటి?",
      ["does", "is", "do"],
      0,
      {
        en: "A question with mean needs does, because one idiom is one thing, like it.",
        te: "mean తో ప్రశ్నకి does కావాలి; ఒక idiom అంటే ఒకటే, it లాగా.",
      },
      "question",
    ),
    pick(
      "q6",
      "Could you please keep an eye ___ my house?",
      "మా ఇంటిని కొంచెం కనిపెట్టుకుంటారా?",
      ["on", "in", "at"],
      0,
      {
        en: "This idiom is fixed: keep an eye always takes on, never in or at.",
        te: "ఈ idiom మారదు: keep an eye తర్వాత ఎప్పుడూ on, in గానీ at గానీ రావు.",
      },
      "preposition",
    ),
    {
      id: "story",
      type: "story",
      title: { en: "Back on My Feet", te: "మళ్ళీ కోలుకున్నాను" },
      teller: { en: "Srinivas", te: "శ్రీనివాస్" },
      voice: "b",
      parts: [
        {
          en: "Last month, I was under the weather for almost two weeks. It started with a cough, and then I had a fever. I was fed up with staying at home all day.",
          te: "పోయిన నెల దాదాపు రెండు వారాలు నాకు ఒంట్లో బాలేదు. ముందు దగ్గుతో మొదలైంది, తర్వాత జ్వరం వచ్చింది. రోజంతా ఇంట్లోనే ఉండి విసిగిపోయాను.",
        },
        {
          en: "My neighbour Rani kept an eye on me. She brought soup every evening and lent a hand with the shopping. Neighbours like her are hard to find.",
          te: "పక్కింటి రాణి గారు నన్ను ఓ కంట కనిపెట్టుకున్నారు. రోజూ సాయంత్రం సూప్ తెచ్చేవారు, సరుకులు తేవడంలో చేయి వేశారు. అలాంటి ఇరుగుపొరుగు దొరకడం కష్టం.",
        },
        {
          en: "The hospital bills worried me. A full check-up can cost an arm and a leg. Luckily, I had saved some money for a rainy day.",
          te: "హాస్పిటల్ బిల్లుల గురించి కంగారు పడ్డాను. పూర్తి check-up అంటే తడిసి మోపెడు అవుతుంది. అదృష్టవశాత్తూ, కష్టకాలం కోసం కొంచెం డబ్బు దాచుకున్నాను.",
        },
        {
          en: "Slowly, I got back on my feet. My doctor told me to walk every morning. It sounded easy, but it was easier said than done.",
          te: "మెల్లగా కోలుకున్నాను. రోజూ పొద్దున నడవమని doctor చెప్పారు. వినడానికి ఈజీగా అనిపించింది, కానీ చెప్పినంత ఈజీ కాదు.",
        },
        {
          en: "So I joined the walking group in our colony. On the first day, I had butterflies in my stomach. I didn't know anyone there.",
          te: "అందుకే మా కాలనీ walking group లో చేరాను. మొదటి రోజు కడుపులో గుబులుగా ఉంది. అక్కడ నాకు ఎవరూ తెలీదు.",
        },
        {
          en: "But an old man named Gopal broke the ice with a joke. He said, I walk every day, but I run once in a blue moon! Everyone laughed.",
          te: "కానీ గోపాల్ అనే పెద్దాయన ఒక జోక్‌తో అందరినీ కలిపేశారు. 'నేను రోజూ నడుస్తాను, కానీ పరిగెత్తేది ఏ ఏటికో ఒకసారి!' అన్నారు. అందరూ నవ్వారు.",
        },
        {
          en: "Now we walk together every morning. Walking is a piece of cake for me now. I have new friends, and I'm on cloud nine.",
          te: "ఇప్పుడు రోజూ పొద్దున అందరం కలిసి నడుస్తాం. ఇప్పుడు నడక నాకు చాలా ఈజీ. కొత్త స్నేహితులు దొరికారు, ఆకాశంలో తేలిపోతున్నంత సంతోషంగా ఉంది.",
        },
      ],
      questions: [
        {
          prompt: { en: "What is the story about?", te: "ఈ కథ దేని గురించి?" },
          options: ["Getting well and making new friends", "Buying a new house", "A trip with the walking group"],
          answer: 0,
        },
        {
          prompt: { en: "Who helped Srinivas when he was ill?", te: "శ్రీనివాస్ గారికి ఒంట్లో బాలేనప్పుడు ఎవరు సాయం చేశారు?" },
          options: ["His neighbour Rani", "His doctor", "Gopal"],
          answer: 0,
        },
        {
          prompt: { en: "Why were the hospital bills not a big problem?", te: "హాస్పిటల్ బిల్లులు ఎందుకు పెద్ద సమస్య కాలేదు?" },
          options: ["He had saved money for hard times.", "Rani paid them.", "The check-up was free."],
          answer: 0,
        },
        {
          prompt: { en: "How did Gopal break the ice?", te: "గోపాల్ గారు అందరినీ ఎలా కలిపారు?" },
          options: ["He told a joke.", "He brought tea for everyone.", "He sang a song."],
          answer: 0,
        },
      ],
    },
  ],
};
