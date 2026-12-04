import type { Activity, Bi, FixIt, ReviewDay } from "../../types";

/** Week 84, Day 7 (CURRICULUM §6): the automatic review (with a role play from the Conversation Day), a quick round on the three kinds of if and looking back, and a story. */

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
  id: "w84-review",
  kind: "review",
  title: { en: "Lessons Learned", te: "నేర్చుకున్న పాఠాలు" },
  extras: [
    pick("q1", "If I ___ known, I would have come.", "ముందే తెలిసుంటే, వస్తాను కదా.", ["had", "have", "would have"], 0, {
      en: "After if, the past needs had; would have goes only in the other half.",
      te: "if తర్వాత గతానికి had వాడాలి; would have రెండో భాగంలో మాత్రమే.",
    }),
    pick("q2", "If it ___ tomorrow, we'll go the next day.", "రేపు వర్షం పడితే, మర్నాడు వెళ్దాం.", ["rains", "will rain", "had rained"], 0, {
      en: "For a real chance tomorrow, use the present after if, not will.",
      te: "రేపు నిజంగా జరగొచ్చు కాబట్టి if తర్వాత present వాడాలి, will కాదు.",
    }),
    pick(
      "q3",
      "If I had known it was a scam, I wouldn't have ___ the link.",
      "అది మోసం అని ముందే తెలిసుంటే, ఆ link నొక్కను కదా.",
      ["clicked", "click", "clicking"],
      0,
      {
        en: "After wouldn't have, use the third form of the verb, which often ends in ed.",
        te: "wouldn't have తర్వాత verb మూడో రూపం వస్తుంది; చాలాసార్లు అది ed తో ముగుస్తుంది.",
      },
    ),
    pick(
      "q4",
      "I ___ for my check-up last year.",
      "పోయిన ఏడాదే చెకప్‌కి వెళ్ళాల్సింది.",
      ["should have gone", "should have went", "should go"],
      0,
      {
        en: "For the right thing you didn't do, use should have with the third form, like Telugu వెళ్ళాల్సింది.",
        te: "చేయాల్సిన పని చేయనప్పుడు should have తో verb మూడో రూపం; తెలుగులో 'వెళ్ళాల్సింది' లాగా.",
      },
    ),
    pick(
      "q5",
      "You didn't share the OTP, did you? ___, I didn't.",
      "OTP చెప్పలేదు కదా? లేదు, చెప్పలేదు.",
      ["No", "Yes", "Not"],
      0,
      {
        en: "You did not share it, so start with No; Telugu అవును makes people say Yes.",
        te: "మీరు చెప్పలేదు, అందుకే No తో మొదలుపెట్టాలి; తెలుగు 'అవును' వల్ల Yes అనేస్తాం.",
      },
      "negative-answer",
    ),
    pick(
      "q6",
      "The doctor said, Come back ___ three months.",
      "మూడు నెలల్లో మళ్ళీ రండి అని డాక్టర్ గారు చెప్పారు.",
      ["in", "on", "at"],
      0,
      {
        en: "For a time from now, English uses in, as in a week or in two days.",
        te: "ఇప్పటి నుంచి ఇంత కాలంలో అంటే in వాడాలి: in a week, in two days.",
      },
      "preposition",
    ),
    {
      id: "story",
      type: "story",
      title: { en: "The Message That Almost Fooled Me", te: "దాదాపు మోసం చేసిన మెసేజ్" },
      teller: { en: "Krishna", te: "కృష్ణ" },
      voice: "b",
      parts: [
        {
          en: "Last month, on a Sunday evening, I got a message on my phone. It said my power would be cut that night. It said my last bill was not paid. It gave a number to call at once.",
          te: "పోయిన నెల, ఒక ఆదివారం సాయంత్రం, నా ఫోన్‌కి ఒక మెసేజ్ వచ్చింది. ఆ రాత్రే నా కరెంట్ కట్ చేస్తారని అందులో ఉంది. పోయిన బిల్లు కట్టలేదని ఉంది. వెంటనే ఫోన్ చేయమని ఒక నంబర్ ఇచ్చారు.",
        },
        {
          en: "I was surprised, because I always pay my bill on time. But I was worried too. My medicines were in the fridge, and it was very hot. So I called the number.",
          te: "నాకు ఆశ్చర్యం వేసింది, ఎందుకంటే నేను ఎప్పుడూ బిల్లు టైమ్‌కి కడతాను. కానీ కంగారుగా కూడా ఉంది. నా మందులు fridge లో ఉన్నాయి, పైగా చాలా ఎండగా ఉంది. అందుకే ఆ నంబర్‌కి ఫోన్ చేశాను.",
        },
        {
          en: "A polite young man answered. He said, Sir, just pay ten rupees now, and your power will stay on. Then he asked me to put an app on my phone.",
          te: "ఒక యువకుడు చాలా మర్యాదగా మాట్లాడారు. 'సార్, ఇప్పుడు పది రూపాయలు కట్టండి చాలు, కరెంట్ కట్ అవ్వదు' అన్నారు. తర్వాత నా ఫోన్‌లో ఒక app వేసుకోమని అడిగారు.",
        },
        {
          en: "Just then, my neighbour Salma came to return a book. She saw my face and asked what was wrong. When I told her, she said, Stop! This is a scam. The electricity office never sends messages like this.",
          te: "అప్పుడే పక్కింటి సల్మా గారు ఒక పుస్తకం తిరిగి ఇవ్వడానికి వచ్చారు. నా ముఖం చూసి ఏమైందని అడిగారు. నేను చెప్పగానే, 'ఆగండి! ఇది మోసం. కరెంట్ ఆఫీస్ ఇలాంటి మెసేజ్‌లు ఎప్పుడూ పంపదు' అన్నారు.",
        },
        {
          en: "I hung up at once. The next morning, I went to the electricity office. The clerk checked and smiled. My bill was already paid, and nobody was going to cut my power.",
          te: "వెంటనే ఫోన్ పెట్టేశాను. మర్నాడు పొద్దున కరెంట్ ఆఫీస్‌కి వెళ్ళాను. క్లర్క్ గారు చూసి నవ్వారు. నా బిల్లు అప్పటికే కట్టి ఉంది, ఎవరూ కరెంట్ కట్ చేయబోవట్లేదు.",
        },
        {
          en: "Later, Salma helped me report the number. We called one nine three zero together. The officer was very kind. She said, You did the right thing. Many people get these messages.",
          te: "తర్వాత సల్మా గారు ఆ నంబర్ గురించి ఫిర్యాదు చేయడానికి సహాయం చేశారు. ఇద్దరం కలిసి 1930 కి ఫోన్ చేశాం. ఆఫీసర్ గారు చాలా దయగా మాట్లాడారు. 'మీరు సరైన పని చేశారు. చాలా మందికి ఇలాంటి మెసేజ్‌లు వస్తాయి' అన్నారు.",
        },
        {
          en: "If Salma hadn't come that evening, I would have put that app on my phone. And if I had done that, they would have taken my savings. I still think about it.",
          te: "ఆ సాయంత్రం సల్మా గారు రాకపోయుంటే, ఆ app వేసేసుకునేవాణ్ణి. అదే జరిగుంటే, నేను దాచుకున్న డబ్బంతా తీసేసేవాళ్ళు. ఇప్పటికీ దాని గురించి ఆలోచిస్తుంటాను.",
        },
        {
          en: "I learned my lesson. Now I never call numbers from messages like that. I always check with the office first. And I always keep Salma's number close by!",
          te: "పాఠం నేర్చుకున్నాను. ఇప్పుడు అలాంటి మెసేజ్‌లలోని నంబర్లకి ఎప్పుడూ ఫోన్ చేయను. ముందు ఆఫీస్‌లోనే కనుక్కుంటాను. ఇంకా, సల్మా గారి నంబర్ ఎప్పుడూ దగ్గరే ఉంచుకుంటాను!",
        },
      ],
      questions: [
        {
          prompt: { en: "What is the story about?", te: "ఈ కథ దేని గురించి?" },
          options: ["A fake electricity message that almost fooled him", "A power cut on a hot night", "A neighbour who borrowed a book"],
          answer: 0,
        },
        {
          prompt: { en: "Why was Krishna worried about a power cut?", te: "కరెంట్ పోతుందని కృష్ణ గారు ఎందుకు కంగారు పడ్డారు?" },
          options: ["His medicines were in the fridge.", "He had guests that night.", "His bill was not paid."],
          answer: 0,
        },
        {
          prompt: { en: "Who stopped him?", te: "ఆయన్ని ఎవరు ఆపారు?" },
          options: ["His neighbour Salma", "The clerk at the electricity office", "The young man on the phone"],
          answer: 0,
        },
        {
          prompt: { en: "What does Krishna do now?", te: "కృష్ణ గారు ఇప్పుడు ఏం చేస్తారు?" },
          options: ["He checks with the office first.", "He pays every bill twice.", "He never uses his phone."],
          answer: 0,
        },
      ],
    },
  ],
};
