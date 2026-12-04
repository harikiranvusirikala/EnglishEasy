import type { Activity, Bi, FixIt, ReviewDay } from "../../types";

/** Week 104, Day 7 (CURRICULUM §6): the automatic review (with a role play from the Conversation Day), a quick round on kind and firm refusals, and a story. */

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
  id: "w104-review",
  kind: "review",
  title: { en: "A Kind No", te: "మర్యాదైన 'వద్దు'" },
  extras: [
    pick(
      "q1",
      "I'm afraid I can't ___ you my car this week.",
      "సారీ అండీ, ఈ వారం నా కారు మీకు ఇవ్వలేను.",
      ["lend", "borrow", "take"],
      0,
      {
        en: "Lend is giving for a while and borrow is taking; Telugu అరువు covers both, so we mix them up.",
        te: "lend అంటే కొన్నాళ్ళు ఇవ్వడం, borrow అంటే తీసుకోవడం; తెలుగులో రెండింటికీ 'అరువు', అందుకే కలిపేస్తాం.",
      },
    ),
    pick("q2", "I wish I ___ help, but I'm not free this weekend.", "సాయం చేయాలనే ఉంది, కానీ ఈ వీకెండ్ నాకు ఖాళీ లేదు.", ["could", "can", "will"], 0, {
      en: "After I wish, use could; the wish is about something that is not true now.",
      te: "I wish తర్వాత could వాడాలి; ఆ కోరిక ఇప్పుడు జరగని విషయం గురించి.",
    }),
    pick(
      "q3",
      "You won't come on Sunday, will you? ___, I won't. I'm sorry.",
      "ఆదివారం మీరు రారు కదా? రాలేనండీ. సారీ.",
      ["No", "Yes", "Not"],
      0,
      {
        en: "You are not coming, so start with No; Telugu అవును makes people say Yes.",
        te: "మీరు రావట్లేదు, అందుకే No తో మొదలుపెట్టాలి; తెలుగు 'అవును' వల్ల Yes అనేస్తాం.",
      },
      "negative-answer",
    ),
    pick(
      "q4",
      "I can't come on Saturday, but I can help ___ Sunday morning.",
      "శనివారం రాలేను, కానీ ఆదివారం పొద్దున సాయం చేయగలను.",
      ["on", "in", "at"],
      0,
      {
        en: "Days take on in English, even with morning after them; in is for parts of a day alone.",
        te: "రోజుల ముందు on వస్తుంది, తర్వాత morning ఉన్నా సరే; in ఒట్టి 'పొద్దున' లాంటి వాటికే.",
      },
      "preposition",
    ),
    pick(
      "q5",
      "That caller has phoned me three ___ today about a loan.",
      "ఆ కాలర్ లోన్ గురించి ఈ రోజు మూడుసార్లు ఫోన్ చేశారు.",
      ["times", "time", "timings"],
      0,
      {
        en: "After three, time takes s; timings means the hours when a place is open.",
        te: "మూడు తర్వాత time కి s వస్తుంది; timings అంటే ఏదైనా తెరిచి ఉండే వేళలు.",
      },
      "plural",
    ),
    pick(
      "q6",
      "Satish ___ every week about his scheme, but my answer is still no.",
      "సతీష్ గారు ప్రతి వారం వాళ్ళ స్కీమ్ గురించి అడుగుతారు, కానీ నా జవాబు ఇప్పటికీ 'వద్దు' నే.",
      ["asks", "ask", "asking"],
      0,
      {
        en: "Satish is one person, like he, and every week is a habit, so the verb takes s.",
        te: "సతీష్ గారు ఒక్కరే, he లాగా; every week అలవాటు, అందుకే verb కి s వస్తుంది.",
      },
      "he-she-s",
    ),
    {
      id: "story",
      type: "story",
      title: { en: "The Week I Learned to Say No", te: "నేను వద్దనడం నేర్చుకున్న వారం" },
      teller: { en: "Gopal", te: "గోపాల్" },
      voice: "b",
      parts: [
        {
          en: "For years, I could never say no. If someone asked for help, I always said yes. Then I was tired and unhappy, and I had no time for myself.",
          te: "ఏళ్ళ తరబడి నేను ఎవరికీ 'వద్దు' అనలేకపోయాను. ఎవరు సాయం అడిగినా ఎప్పుడూ సరే అనేవాడిని. దాంతో అలసిపోయి, బాధగా ఉండేవాడిని; నాకంటూ టైమే ఉండేది కాదు.",
        },
        {
          en: "Last month, my friend Krishna gave me some advice. He said, A kind no is better than an unhappy yes. Thank them, give one short reason, and offer something small if you can.",
          te: "పోయిన నెల నా స్నేహితుడు కృష్ణ ఒక సలహా ఇచ్చారు. 'బాధతో చెప్పే సరే కంటే మర్యాదగా చెప్పే వద్దు మేలు. థ్యాంక్స్ చెప్పి, ఒక చిన్న కారణం చెప్పి, వీలైతే ఏదైనా చిన్న సాయం చేస్తానని చెప్పండి' అన్నారు.",
        },
        {
          en: "On Monday, my neighbour asked to borrow my scooter for a week. I said, I'm afraid I can't. I need it every morning for the market. He smiled and said, No problem.",
          te: "సోమవారం పక్కింటాయన వారం రోజులు నా స్కూటర్ అడిగారు. 'సారీ అండీ, కుదరదు. రోజూ పొద్దున మార్కెట్‌కి నాకు కావాలి' అన్నాను. ఆయన నవ్వి, 'పర్వాలేదు' అన్నారు.",
        },
        {
          en: "On Tuesday, a woman called about a pre-approved loan. She called three times. The third time, I said, I've already said no. Please remove my number. Goodbye. And I ended the call.",
          te: "మంగళవారం ఒకావిడ 'ముందే మంజూరైన లోన్' గురించి ఫోన్ చేశారు. మూడుసార్లు చేశారు. మూడోసారి, 'ఇందాకే వద్దన్నాను. నా నంబర్ తీసేయండి. ఉంటాను' అని కాల్ కట్ చేశాను.",
        },
        {
          en: "On Thursday, the club asked me to be treasurer. I said, I can't take on such a big job, but I can check the accounts once a month. Everyone was happy with that.",
          te: "గురువారం క్లబ్ వాళ్ళు నన్ను ట్రెజరర్‌గా ఉండమన్నారు. 'ఇంత పెద్ద బాధ్యత తీసుకోలేను, కానీ నెలకి ఒకసారి లెక్కలు చూస్తాను' అన్నాను. అందరూ దానికి సంతోషించారు.",
        },
        {
          en: "On Saturday, an old classmate invited me on a ten-day trip to Kashi. I said, I'd love to, but I've already promised to be in Guntur that week. Please keep me in mind for the next trip.",
          te: "శనివారం పాత క్లాస్‌మేట్ ఒకరు పది రోజుల కాశీ ట్రిప్‌కి పిలిచారు. 'రావాలనే ఉంది, కానీ ఆ వారం గుంటూరులో ఉంటానని ముందే మాట ఇచ్చాను. తర్వాతి ట్రిప్‌కి నన్ను గుర్తుపెట్టుకోండి' అన్నాను.",
        },
        {
          en: "That week, I said no four times. Nobody was angry with me. I felt lighter, and at last I had time to read my books.",
          te: "ఆ వారం నాలుగుసార్లు 'వద్దు' అన్నాను. ఎవరూ నా మీద కోప్పడలేదు. మనసు తేలికైంది, చివరికి నా పుస్తకాలు చదువుకోవడానికి టైమ్ దొరికింది.",
        },
      ],
      questions: [
        {
          prompt: { en: "What is the story about?", te: "ఈ కథ దేని గురించి?" },
          options: ["Learning to say no kindly", "Buying a new scooter", "A trip to Kashi"],
          answer: 0,
        },
        {
          prompt: { en: "What did Krishna tell Gopal?", te: "కృష్ణ గారు గోపాల్ గారికి ఏం చెప్పారు?" },
          options: ["A kind no is better than an unhappy yes", "Never help your neighbours", "Always say yes to friends"],
          answer: 0,
        },
        {
          prompt: { en: "How many times did the loan caller phone?", te: "లోన్ కాలర్ ఎన్నిసార్లు ఫోన్ చేశారు?" },
          options: ["Three times", "Once", "Four times"],
          answer: 0,
        },
        {
          prompt: { en: "What did Gopal offer the club?", te: "గోపాల్ గారు క్లబ్‌కి ఏం చేస్తానన్నారు?" },
          options: ["To check the accounts once a month", "To be the new treasurer", "To lead the trip to Kashi"],
          answer: 0,
        },
      ],
    },
  ],
};
