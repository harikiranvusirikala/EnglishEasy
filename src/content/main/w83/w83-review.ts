import type { Activity, Bi, FixIt, ReviewDay } from "../../types";

/** Week 83, Day 7 (CURRICULUM §6): the automatic review (with a role play from the Conversation Day), a quick story-tenses round, and a longer story. */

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
  id: "w83-review",
  kind: "review",
  title: { en: "Tell Me a Story", te: "ఒక కథ చెప్పండి" },
  extras: [
    pick(
      "q1",
      "It ___ heavily when I left the house.",
      "నేను ఇంటి నుంచి బయలుదేరేటప్పుడు జోరుగా వర్షం పడుతోంది.",
      ["was raining", "is raining", "raining"],
      0,
      {
        en: "Background in a past story needs was with -ing; without was there is no verb.",
        te: "గత కథ నేపథ్యానికి was + -ing కావాలి; was లేకపోతే వాక్యానికి verb ఉండదు.",
      },
      "be",
    ),
    pick(
      "q2",
      "When we reached the bus stand, the last bus ___ already left.",
      "మేము బస్ స్టాండ్ చేరేసరికి చివరి బస్సు అప్పటికే వెళ్ళిపోయింది.",
      ["had", "has", "was"],
      0,
      {
        en: "The bus left before we got there, an earlier past, so English uses had.",
        te: "మేము చేరక ముందే బస్సు వెళ్ళిపోయింది; ముందటి గతానికి had.",
      },
    ),
    pick("q3", "___, a monkey grabbed my bag of bananas.", "అంతలో ఒక కోతి నా అరటిపండ్ల సంచి లాక్కుంది.", ["Just then", "Until then", "Since then"], 0, {
      en: "Just then means at that very moment, and it moves the story to a new event.",
      te: "just then అంటే సరిగ్గా అదే క్షణంలో; అది కథని కొత్త సంఘటనకి తీసుకెళ్తుంది.",
    }),
    pick(
      "q4",
      "Two ___ were standing in the middle of the road.",
      "రోడ్డు మధ్యలో రెండు మేకలు నిలబడి ఉన్నాయి.",
      ["goats", "goat", "goat's"],
      0,
      {
        en: "After two, the noun takes s, and were also shows more than one.",
        te: "two తర్వాత పదానికి s కావాలి; were కూడా ఒకటి కంటే ఎక్కువని చూపిస్తుంది.",
      },
      "plural",
    ),
    pick(
      "q5",
      "Nobody had told you about the flood? ___, nobody had.",
      "వరద గురించి మీకు ఎవరూ చెప్పలేదా? లేదు, ఎవరూ చెప్పలేదు.",
      ["No", "Yes", "Not"],
      0,
      {
        en: "Nobody told them, so English starts with No; Telugu అవును agrees with the question instead.",
        te: "ఎవరూ చెప్పలేదు, అందుకే ఇంగ్లీష్‌లో No తో మొదలుపెట్టాలి; తెలుగులో 'అవును' ప్రశ్నతో ఒప్పుకుంటుంది.",
      },
      "negative-answer",
    ),
    pick(
      "q6",
      "My friend Kumar ___ the best stories in our colony.",
      "మా కాలనీలో మా స్నేహితుడు కుమార్ గారు అందరికంటే బాగా కథలు చెప్తారు.",
      ["tells", "tell", "telling"],
      0,
      {
        en: "One person like Kumar takes s on an everyday verb; telling alone has no verb.",
        te: "కుమార్ గారి లాంటి ఒక్కరికి రోజూ చేసే పనిలో verb కి s; telling ఒక్కటే అయితే verb లేదు.",
      },
      "he-she-s",
    ),
    {
      id: "story",
      type: "story",
      title: { en: "The Day the Train Stopped", te: "రైలు ఆగిన రోజు" },
      teller: { en: "Ayesha", te: "ఆయేషా" },
      voice: "a",
      parts: [
        {
          en: "This is a true story from my village near Nellore. It happened many years ago, on a hot afternoon in May. The sun was burning, and most people were resting at home. I was sitting under the neem tree with my friend Usha.",
          te: "ఇది నెల్లూరు దగ్గర మా ఊరిలో జరిగిన నిజమైన కథ. చాలా ఏళ్ళ క్రితం, మే నెలలో ఒక మండుటెండ మధ్యాహ్నం జరిగింది. ఎండ మండిపోతోంది, చాలామంది ఇళ్ళలో విశ్రాంతి తీసుకుంటున్నారు. నేను నా స్నేహితురాలు ఉషతో కలిసి వేపచెట్టు కింద కూర్చుని ఉన్నాను.",
        },
        {
          en: "The railway line runs right behind our village. But express trains had never stopped there before. They always rushed past without slowing down. That afternoon, we heard a long whistle. All of a sudden, an express train stopped right in front of our fields.",
          te: "మా ఊరి వెనకే రైలు పట్టాలు ఉన్నాయి. కానీ అంతకుముందు express రైళ్ళు అక్కడ ఎప్పుడూ ఆగలేదు. అవి ఎప్పుడూ వేగం తగ్గించకుండా దూసుకుపోయేవి. ఆ మధ్యాహ్నం మాకు ఒక పొడవాటి కూత వినిపించింది. ఉన్నట్టుండి ఒక express రైలు మా పొలాల ముందే ఆగిపోయింది.",
        },
        {
          en: "Usha and I ran to the fields. The engine had broken down, and the passengers were looking out of the windows. It was very hot inside the coaches. Some small children were crying, and an old man was asking for water.",
          te: "నేను, ఉష పొలాల వైపు పరిగెత్తాం. ఇంజిన్ చెడిపోయింది, ప్రయాణికులు కిటికీల నుంచి బయటికి చూస్తున్నారు. బోగీల్లో చాలా ఉక్కగా ఉంది. కొంతమంది చిన్న పిల్లలు ఏడుస్తున్నారు, ఒక పెద్దాయన నీళ్ళు అడుగుతున్నారు.",
        },
        {
          en: "Just then, Usha had an idea. She ran back to the village and told everyone. A few minutes later, the whole village was coming towards the train. People brought pots of water, buttermilk and bananas from their homes.",
          te: "అంతలో ఉషకి ఒక ఆలోచన వచ్చింది. ఆవిడ ఊళ్ళోకి పరిగెత్తి అందరికీ చెప్పారు. కొద్ది నిమిషాల్లోనే ఊరంతా రైలు వైపు వస్తోంది. జనం ఇళ్ళ నుంచి నీళ్ళ బిందెలు, మజ్జిగ, అరటిపండ్లు తెచ్చారు.",
        },
        {
          en: "We went from window to window with steel glasses. The passengers were so happy. One lady from Chennai said she had never tasted such good buttermilk. The old man held my hand and blessed me.",
          te: "మేము స్టీలు గ్లాసులతో ఒక్కో కిటికీ దగ్గరికి వెళ్ళాం. ప్రయాణికులు ఎంతో సంతోషించారు. చెన్నై నుంచి వచ్చిన ఒకావిడ, ఇంత మంచి మజ్జిగ ఎప్పుడూ తాగలేదని అన్నారు. ఆ పెద్దాయన నా చేయి పట్టుకుని దీవించారు.",
        },
        {
          en: "Two hours later, a new engine arrived from Nellore. The passengers waved to us, and the train slowly moved away. We stood in the fields and waved until it was gone.",
          te: "రెండు గంటల తర్వాత నెల్లూరు నుంచి కొత్త ఇంజిన్ వచ్చింది. ప్రయాణికులు మాకు చేతులు ఊపారు, రైలు నెమ్మదిగా కదిలి వెళ్ళిపోయింది. అది కనిపించకుండా పోయే వరకు మేము పొలాల్లో నిలబడి చేతులు ఊపుతూనే ఉన్నాం.",
        },
        {
          en: "In the end, something wonderful happened. A month later, a letter came to our village school from that lady in Chennai. She thanked the whole village and sent a big box of books for the school. People in our village still talk about the day the train stopped.",
          te: "చివరికి ఒక అద్భుతం జరిగింది. నెల తర్వాత చెన్నై ఆవిడ నుంచి మా ఊరి స్కూల్‌కి ఒక ఉత్తరం వచ్చింది. ఆవిడ ఊరంతటికీ థాంక్స్ చెప్పి, స్కూల్ కోసం ఒక పెద్ద పెట్టె నిండా పుస్తకాలు పంపారు. రైలు ఆగిన ఆ రోజు గురించి మా ఊరిలో ఇప్పటికీ మాట్లాడుకుంటారు.",
        },
      ],
      questions: [
        {
          prompt: { en: "What is the story about?", te: "ఈ కథ దేని గురించి?" },
          options: ["A village that helped a stopped train", "A trip to Chennai by train", "A new railway station in a village"],
          answer: 0,
        },
        {
          prompt: { en: "Why did the train stop?", te: "రైలు ఎందుకు ఆగింది?" },
          options: ["The engine had broken down.", "A passenger was sick.", "There was water on the line."],
          answer: 0,
        },
        {
          prompt: { en: "What did the villagers bring?", te: "ఊరివాళ్ళు ఏం తెచ్చారు?" },
          options: ["Water, buttermilk and bananas", "Tea and biscuits", "Rice and curd"],
          answer: 0,
        },
        {
          prompt: { en: "What did the lady from Chennai send later?", te: "చెన్నై ఆవిడ తర్వాత ఏం పంపారు?" },
          options: ["A letter and a box of books", "Money for the school", "A box of sweets"],
          answer: 0,
        },
      ],
    },
  ],
};
