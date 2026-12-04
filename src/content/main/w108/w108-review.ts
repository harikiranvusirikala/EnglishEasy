import type { Activity, Bi, FixIt, ReviewDay } from "../../types";

/** Week 108, Day 7 (CURRICULUM §6): the automatic review (with a role play from the Conversation Day), a quick should have, might have and must have round, and a story. */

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
  id: "w108-review",
  kind: "review",
  title: { en: "Looking Back", te: "వెనక్కి తిరిగి చూస్తే" },
  extras: [
    pick("q1", "I ___ checked the bill before I paid.", "డబ్బులు కట్టే ముందు బిల్లు చెక్ చేసుండాల్సింది.", ["should have", "should", "should has"], 0, {
      en: "A regret about the past uses should have; should alone is for now, and has never follows should.",
      te: "అయిపోయిన దాని మీద బాధకి should have; should ఒక్కటే అయితే ఇప్పటికి; should తర్వాత has రాదు.",
    }),
    pick("q2", "Flowers for me? Oh, you ___!", "నాకు పూలా? అయ్యో, ఇంత అవసరం లేదు కదా!", ["shouldn't have", "don't have", "mustn't"], 0, {
      en: "The fixed, warm thank you for a gift uses shouldn't have; the other two sound like orders.",
      te: "బహుమతికి ఆప్యాయంగా చెప్పే థాంక్స్‌లో shouldn't have వస్తుంది; మిగతా రెండూ ఆజ్ఞలా వినిపిస్తాయి.",
    }),
    pick("q3", "Satish isn't here yet. He ___ missed the bus.", "సతీష్ గారు ఇంకా రాలేదు. బస్సు మిస్ అయ్యుండొచ్చు.", ["might have", "might", "has to"], 0, {
      en: "A guess about the past needs might have before missed; might alone talks about now or later.",
      te: "గతం గురించి ఊహకి missed ముందు might have కావాలి; might ఒక్కటే అయితే ఇప్పటికి, తర్వాతకి.",
    }),
    pick("q4", "You ___ been very tired after the long journey.", "అంత పెద్ద ప్రయాణం తర్వాత మీకు చాలా అలసటగా ఉండుంటుంది.", ["must have", "must", "should"], 0, {
      en: "A sure guess about the past uses must have; must or should alone cannot go with been.",
      te: "గతం గురించి ఖచ్చితమైన ఊహకి must have; been ముందు must గానీ should గానీ ఒక్కటే రావు.",
    }),
    pick(
      "q5",
      "You didn't check the bill, did you? ___, I didn't. I was in a hurry.",
      "మీరు బిల్లు చూసుకోలేదు కదా? లేదు, చూసుకోలేదు. తొందరలో ఉన్నాను.",
      ["No", "Yes", "Not"],
      0,
      {
        en: "You did not check it, so start with No; Telugu అవును makes people say Yes.",
        te: "మీరు చూసుకోలేదు, అందుకే No తో మొదలుపెట్టాలి; తెలుగు 'అవును' వల్ల Yes అనేస్తాం.",
      },
      "negative-answer",
    ),
    pick(
      "q6",
      "We waited for him ___ the bus stop for an hour.",
      "బస్ స్టాప్ దగ్గర ఆయన కోసం గంటసేపు ఎదురుచూశాం.",
      ["at", "in", "on"],
      0,
      {
        en: "A bus stop is one point on the road, so English uses at.",
        te: "బస్ స్టాప్ రోడ్డు మీద ఒక చోటు, అందుకే at వాడతాం.",
      },
      "preposition",
    ),
    {
      id: "story",
      type: "story",
      title: { en: "The Wrong Date", te: "తప్పు తేదీ" },
      teller: { en: "Prasad", te: "ప్రసాద్" },
      voice: "b",
      parts: [
        {
          en: "Last month, my cousin in Guntur had a housewarming function. I was very happy, and I booked a bus ticket on my phone. I was in a hurry that day, so I didn't check it carefully.",
          te: "పోయిన నెల గుంటూరులో మా కజిన్ గృహప్రవేశం జరిగింది. నాకు చాలా సంతోషం వేసి, ఫోన్‌లో బస్ టికెట్ బుక్ చేశాను. ఆ రోజు నేను తొందరలో ఉన్నాను, అందుకే సరిగ్గా చూసుకోలేదు.",
        },
        {
          en: "On Sunday, I reached the bus stand at six with a big box of sweets. The conductor looked at my phone and said, Sir, this ticket is for tomorrow. I felt so silly. I should have checked the date.",
          te: "ఆదివారం పెద్ద స్వీట్ బాక్స్ పట్టుకుని ఆరింటికి బస్ స్టాండ్‌కి వెళ్ళాను. కండక్టర్ నా ఫోన్ చూసి, 'సార్, ఈ టికెట్ రేపటికి' అన్నారు. నాకు చాలా సిగ్గుగా అనిపించింది. తేదీ చెక్ చేసుండాల్సింది.",
        },
        {
          en: "The next bus was full, so I waited for two hours. A woman next to me said, Don't worry, anyone could have made that mistake. Her kind words made me feel better.",
          te: "తర్వాతి బస్సు నిండిపోయింది, అందుకే రెండు గంటలు ఎదురుచూశాను. పక్కనున్న ఒకావిడ, 'బాధపడకండి, ఈ పొరపాటు ఎవరైనా చేసుండొచ్చు' అన్నారు. ఆవిడ మంచి మాటలతో నాకు కొంచెం ఊరట కలిగింది.",
        },
        {
          en: "In Guntur, my cousin was worried. He told the others, Prasad might have missed the bus. Or he could have forgotten the date! He called me three times, but there was no signal at the bus stand.",
          te: "గుంటూరులో మా కజిన్ కంగారు పడ్డారు. అందరితో, 'ప్రసాద్ బస్సు మిస్ అయ్యుండొచ్చు. లేదా తేదీ మర్చిపోయుండొచ్చు!' అన్నారు. నాకు మూడుసార్లు ఫోన్ చేశారు, కానీ బస్ స్టాండ్‌లో signal లేదు.",
        },
        {
          en: "I reached Guntur at one, just in time for lunch. My cousin laughed and said, You could have called me. I would have come to pick you up. You must have been very tired.",
          te: "ఒంటిగంటకి గుంటూరు చేరాను, సరిగ్గా భోజనం టైమ్‌కి. మా కజిన్ నవ్వి, 'నాకు ఫోన్ చేసుండొచ్చు కదా. నేనే వచ్చి తీసుకెళ్ళేవాడిని. మీరు బాగా అలసిపోయుంటారు' అన్నారు.",
        },
        {
          en: "I gave him the sweets and said sorry. I shouldn't have booked the ticket in such a hurry. Now I check every ticket twice. Next time, I'll catch the right bus on the right day!",
          te: "ఆయనకి స్వీట్లు ఇచ్చి సారీ చెప్పాను. అంత తొందరలో టికెట్ బుక్ చేయకుండా ఉండాల్సింది. ఇప్పుడు ప్రతి టికెట్‌నీ రెండుసార్లు చూసుకుంటాను. వచ్చేసారి సరైన రోజు, సరైన బస్సే ఎక్కుతాను!",
        },
      ],
      questions: [
        {
          prompt: { en: "What is the story about?", te: "ఈ కథ దేని గురించి?" },
          options: ["A bus ticket booked for the wrong day", "A lost box of sweets", "A cousin who was ill"],
          answer: 0,
        },
        {
          prompt: { en: "What did the conductor say?", te: "కండక్టర్ ఏమన్నారు?" },
          options: ["The ticket was for the next day", "The bus was cancelled", "The ticket cost too much"],
          answer: 0,
        },
        {
          prompt: { en: "Why couldn't the cousin reach Prasad?", te: "ప్రసాద్ గారి కజిన్‌కి ఆయన ఫోన్ ఎందుకు కలవలేదు?" },
          options: ["There was no signal at the bus stand", "Prasad had lost his phone", "Prasad was asleep on the bus"],
          answer: 0,
        },
        {
          prompt: { en: "What does Prasad do now?", te: "ప్రసాద్ గారు ఇప్పుడు ఏం చేస్తారు?" },
          options: ["He checks every ticket twice", "He travels only by train", "He never books on his phone"],
          answer: 0,
        },
      ],
    },
  ],
};
