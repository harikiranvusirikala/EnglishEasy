import type { Activity, Bi, FixIt, ReviewDay } from "../../types";

/** Week 90, Day 7 (CURRICULUM §6): the automatic review (with a role play from the Conversation Day), a quick make, do, take and have round, and a story. */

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
  id: "w90-review",
  kind: "review",
  title: { en: "Make, Do, Take or Have?", te: "make, do, take, have: ఏది ఎక్కడ?" },
  extras: [
    pick("q1", "Please ___ a list before you go to the market.", "మార్కెట్‌కి వెళ్ళే ముందు లిస్ట్ రాసుకోండి.", ["make", "do", "take"], 0, {
      en: "A list is something you create, so it goes with make, not do.",
      te: "లిస్ట్ కొత్తగా తయారు చేసేది, అందుకే make; do కాదు.",
    }),
    pick("q2", "Have you ___ your BP tablet this morning?", "ఈ రోజు పొద్దున BP మాత్ర వేసుకున్నారా?", ["taken", "made", "done"], 0, {
      en: "Tablets and syrup go with take, and after have it becomes taken.",
      te: "మాత్రలకి, syrup కి take; have తర్వాత అది taken అవుతుంది.",
    }),
    pick(
      "q3",
      "My neighbour Gopal ___ the dishes every night.",
      "మా పక్కింటి గోపాల్ గారు రోజూ రాత్రి గిన్నెలు కడుగుతారు.",
      ["does", "do", "makes"],
      0,
      {
        en: "One person takes does, and dishes are a job, so not makes.",
        te: "ఒక్కరి గురించి does; గిన్నెలు కడగడం పని కాబట్టి makes కాదు.",
      },
      "he-she-s",
    ),
    pick(
      "q4",
      "It takes about three ___ by bus to get to Khammam.",
      "బస్‌లో ఖమ్మం చేరడానికి దాదాపు మూడు గంటలు పడుతుంది.",
      ["hours", "hour", "time"],
      0,
      {
        en: "After three, hour takes s, just as Telugu says గంటలు for more than one.",
        te: "three తర్వాత hour కి s; తెలుగులో 'గంటలు' అన్నట్టే.",
      },
      "plural",
    ),
    pick(
      "q5",
      "The doctor said, Go home and ___ some rest.",
      "ఇంటికి వెళ్ళి కొంచెం విశ్రాంతి తీసుకోండి అని డాక్టర్ గారు చెప్పారు.",
      ["get", "take", "do"],
      0,
      {
        en: "English says get some rest; take rest is a habit heard only in India.",
        te: "ఇంగ్లీష్‌లో get some rest; take rest మన దగ్గరే వినిపించే అలవాటు మాట.",
      },
      "indian-english",
    ),
    pick(
      "q6",
      "Haven't you had lunch yet? ___, I haven't. I was busy.",
      "ఇంకా భోజనం చేయలేదా? లేదు, చేయలేదు. పనిలో ఉన్నాను.",
      ["No", "Yes", "Not"],
      0,
      {
        en: "You did not eat, so the answer starts with No; Telugu అవును agrees with the question instead.",
        te: "మీరు తినలేదు, అందుకే No తో మొదలవుతుంది; తెలుగు 'అవును' ప్రశ్నతో ఒప్పుకుంటుంది.",
      },
      "negative-answer",
    ),
    {
      id: "story",
      type: "story",
      title: { en: "The List on the Fridge", te: "ఫ్రిజ్ మీద లిస్ట్" },
      teller: { en: "Usha", te: "ఉష" },
      voice: "a",
      parts: [
        {
          en: "Every Friday night, I make a list for Saturday. I stick it on my fridge door with a small magnet. Last Saturday, the list was very long. I had to do the shopping, do some banking and make an appointment at the eye hospital.",
          te: "ప్రతి శుక్రవారం రాత్రి శనివారానికి ఒక లిస్ట్ రాసుకుంటాను. దాన్ని చిన్న magnet తో ఫ్రిజ్ డోర్‌కి అతికిస్తాను. పోయిన శనివారం లిస్ట్ చాలా పెద్దది. షాపింగ్ చేయాలి, బ్యాంక్ పనులు చూసుకోవాలి, కంటి ఆసుపత్రిలో appointment తీసుకోవాలి.",
        },
        {
          en: "I had breakfast early and took my BP tablet. Then I took a share auto to the market. But at the market, I opened my bag and found no list! I had left it on the fridge.",
          te: "పొద్దున్నే టిఫిన్ చేసి, BP మాత్ర వేసుకున్నాను. తర్వాత share auto ఎక్కి మార్కెట్‌కి వెళ్ళాను. కానీ మార్కెట్‌లో సంచి తెరిచి చూస్తే లిస్ట్ లేదు! ఫ్రిజ్ మీదే వదిలేశాను.",
        },
        {
          en: "So I tried to remember everything. I bought two kilos of tomatoes, some dal and a packet of tea. Then I went to the bank and did my banking. The clerk was very kind, and it took only ten minutes.",
          te: "అందుకే అన్నీ గుర్తు చేసుకోవడానికి ప్రయత్నించాను. రెండు కిలోల టమాటాలు, కొంచెం పప్పు, ఒక టీ పొడి ప్యాకెట్ కొన్నాను. తర్వాత బ్యాంక్‌కి వెళ్ళి పని చూసుకున్నాను. క్లర్క్ గారు చాలా మంచివారు, పది నిమిషాల్లోనే అయిపోయింది.",
        },
        {
          en: "At one o'clock, I had lunch with my old friend Grace. I told her about the list. She laughed and said, Usha, you made the same mistake last month! Next time, take a photo of your list on your phone.",
          te: "ఒంటిగంటకి నా పాత స్నేహితురాలు గ్రేస్ గారితో భోజనం చేశాను. లిస్ట్ సంగతి చెప్పాను. ఆవిడ నవ్వి, 'ఉషా, పోయిన నెల కూడా ఇదే తప్పు చేశారు! ఈసారి లిస్ట్‌ని ఫోన్‌లో ఫోటో తీసుకోండి' అన్నారు.",
        },
        {
          en: "When I got home, I looked at the list on the fridge. I had done the shopping and the banking. But I had forgotten the onions, and I hadn't made the eye appointment!",
          te: "ఇంటికి వచ్చాక ఫ్రిజ్ మీద లిస్ట్ చూశాను. షాపింగ్, బ్యాంక్ పని అయిపోయాయి. కానీ ఉల్లిపాయలు మర్చిపోయాను, కంటి appointment కూడా తీసుకోలేదు!",
        },
        {
          en: "So I called the hospital at once and made the appointment for Monday. Then I made a cup of tea and sat down. I felt tired, but happy.",
          te: "వెంటనే ఆసుపత్రికి ఫోన్ చేసి సోమవారానికి appointment తీసుకున్నాను. తర్వాత ఒక కప్పు టీ పెట్టుకుని కూర్చున్నాను. అలసటగా ఉన్నా, సంతోషంగా అనిపించింది.",
        },
        {
          en: "Now, every Friday night, I make my list and take a photo of it. My phone goes everywhere with me, but my fridge stays at home! Grace gave me really good advice.",
          te: "ఇప్పుడు ప్రతి శుక్రవారం రాత్రి లిస్ట్ రాసుకుని, దాని ఫోటో తీసుకుంటాను. ఫోన్ నాతో ఎక్కడికైనా వస్తుంది, ఫ్రిజ్ మాత్రం ఇంట్లోనే ఉంటుంది! గ్రేస్ గారు నిజంగా మంచి సలహా ఇచ్చారు.",
        },
      ],
      questions: [
        {
          prompt: { en: "What is the story about?", te: "ఈ కథ దేని గురించి?" },
          options: ["A Saturday of errands and a forgotten list", "A trip to Tirupati with a friend", "Cooking lunch for an old friend"],
          answer: 0,
        },
        {
          prompt: { en: "Where did Usha leave her list?", te: "ఉష గారు లిస్ట్ ఎక్కడ మర్చిపోయారు?" },
          options: ["On the fridge door", "At the bank", "In the share auto"],
          answer: 0,
        },
        {
          prompt: { en: "What did Usha forget to buy?", te: "ఉష గారు ఏం కొనడం మర్చిపోయారు?" },
          options: ["Onions", "Tomatoes", "Tea"],
          answer: 0,
        },
        {
          prompt: { en: "What was Grace's advice?", te: "గ్రేస్ గారు ఏం సలహా ఇచ్చారు?" },
          options: ["Take a photo of the list", "Write a shorter list", "Do the shopping on Sunday"],
          answer: 0,
        },
      ],
    },
  ],
};
