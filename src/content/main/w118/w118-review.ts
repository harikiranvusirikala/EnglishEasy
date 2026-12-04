import type { Activity, Bi, FixIt, ReviewDay } from "../../types";

/** Week 118, Day 7 (CURRICULUM §6): the automatic review (with a role play from the Conversation Day), a quick round on the week's Fix-it errors, and a story. */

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
  id: "w118-review",
  kind: "review",
  title: { en: "Teach It Step by Step", te: "ఒక్కో step గా నేర్పించండి" },
  extras: [
    pick(
      "q1",
      "Soak the green gram ___ four hours.",
      "పెసలు నాలుగు గంటలు నానబెట్టండి.",
      ["for", "since", "from"],
      0,
      {
        en: "For tells how long something lasts; since needs a starting time, like since morning.",
        te: "ఎంతసేపో చెప్పడానికి for; since కి మొదలైన టైమ్ కావాలి, since morning లాగా.",
      },
      "preposition",
    ),
    pick(
      "q2",
      "Mr Kumar ___ pesarattu every Sunday now.",
      "కుమార్ గారు ఇప్పుడు ప్రతి ఆదివారం పెసరట్టు చేస్తారు.",
      ["makes", "make", "making"],
      0,
      {
        en: "One person, like he, takes s on the verb for a habit; Telugu has no such ending.",
        te: "ఒక్కరి అలవాటు (he లాగా) అయితే verb కి s వస్తుంది; తెలుగులో ఇలాంటి మార్పు ఉండదు.",
      },
      "he-she-s",
    ),
    pick(
      "q3",
      "___ that make sense so far?",
      "ఇప్పటివరకు అర్థమైందా?",
      ["Does", "Is", "Do"],
      0,
      {
        en: "Make is a verb, so the question uses does for that; is goes with words like clear.",
        te: "make ఒక verb, అందుకే that తో does; is అనేది clear లాంటి మాటలతో వస్తుంది.",
      },
      "question",
    ),
    pick(
      "q4",
      "You didn't understand the last step, did you? ___, I didn't. Please show me again.",
      "చివరి step మీకు అర్థం కాలేదు కదా? లేదు, కాలేదు. మళ్ళీ చూపించండి.",
      ["No", "Yes", "Not"],
      0,
      {
        en: "You did not understand, so start with No; Telugu అవును makes people say Yes.",
        te: "మీకు అర్థం కాలేదు, అందుకే No తో మొదలుపెట్టాలి; తెలుగు 'అవును' వల్ల Yes అనేస్తాం.",
      },
      "negative-answer",
    ),
    pick(
      "q5",
      "Pour one ladle of batter in ___ middle of the tawa.",
      "పెనం మధ్యలో ఒక గరిటె పిండి వేయండి.",
      ["the", "a", "an"],
      0,
      {
        en: "A tawa has only one middle, so English uses the; Telugu needs no word like it.",
        te: "పెనానికి మధ్య భాగం ఒక్కటే, అందుకే the; తెలుగులో అలాంటి పదం అక్కర్లేదు.",
      },
      "article",
    ),
    pick(
      "q6",
      "Heat two ___ of oil in a pan on a medium flame.",
      "బాణలిలో రెండు చెంచాల నూనె మీడియం మంట మీద వేడి చేయండి.",
      ["spoons", "spoon", "spoonful"],
      0,
      {
        en: "After two, the thing you count takes s: one spoon, but two spoons.",
        te: "రెండు తర్వాత లెక్కపెట్టే వస్తువుకి s వస్తుంది: one spoon, కానీ two spoons.",
      },
      "plural",
    ),
    {
      id: "story",
      type: "story",
      title: { en: "Cooking Lessons for Ramesh", te: "రమేష్‌కి వంట పాఠాలు" },
      teller: { en: "Usha", te: "ఉష" },
      voice: "a",
      parts: [
        {
          en: "Last year, my young neighbour Ramesh got a job in Pune. He was very happy, but also worried. He said, Aunty, I can't cook anything! I can't eat outside every day.",
          te: "పోయిన సంవత్సరం మా పక్కింటి రమేష్‌కి పూణేలో ఉద్యోగం వచ్చింది. ఆయనకి చాలా సంతోషంగా ఉంది, కానీ కంగారుగా కూడా ఉంది. 'ఆంటీ, నాకు వంట ఏమీ రాదు! రోజూ బయట తినలేను' అన్నారు.",
        },
        {
          en: "So I said, Come to my kitchen every evening this week. I'll teach you three easy dishes: upma, dal and pesarattu. He came the same day, with a notebook and a pen.",
          te: "అప్పుడు నేను, 'ఈ వారం రోజూ సాయంత్రం మా వంటింటికి రండి. మూడు సులువైన వంటలు నేర్పిస్తాను: ఉప్మా, పప్పు, పెసరట్టు' అన్నాను. ఆయన అదే రోజు ఒక notebook, పెన్నుతో వచ్చారు.",
        },
        {
          en: "On the first day, we made upma. I roasted the rava and showed him how to add the water slowly. I said, The trick is to keep stirring, or you'll get lumps. Does that make sense? He nodded and wrote it all down.",
          te: "మొదటి రోజు ఉప్మా చేశాం. నేను రవ్వ వేయించి, నీళ్ళు మెల్లగా ఎలా పోయాలో చూపించాను. 'కలుపుతూనే ఉండటమే కిటుకు, లేకపోతే ఉండలు కడుతుంది. అర్థమైందా?' అన్నాను. ఆయన తల ఊపి అంతా రాసుకున్నారు.",
        },
        {
          en: "Then it was his turn. He poured all the water in at once! Not quite, I said. Pour it slowly, a little at a time.",
          te: "తర్వాత ఆయన వంతు. నీళ్ళన్నీ ఒక్కసారే పోసేశారు! 'అలా కాదు, మెల్లగా, కొంచెం కొంచెం పోయండి' అన్నాను.",
        },
        {
          en: "The next evening, he tried again. This time, his upma was soft and perfect. That's it, I said. You've got it!",
          te: "మర్నాడు సాయంత్రం ఆయన మళ్ళీ ప్రయత్నించారు. ఈసారి ఉప్మా మెత్తగా, చక్కగా వచ్చింది. 'అదీ! మీకు వచ్చేసింది!' అన్నాను.",
        },
        {
          en: "Before he left for Pune, I asked him to tell me every recipe in his own words. Make sure you soak the green gram for four hours, he said. I was so proud of him.",
          te: "పూణే వెళ్ళే ముందు, ప్రతి వంటనీ ఆయన మాటల్లో చెప్పమన్నాను. 'పెసలు నాలుగు గంటలు నానబెట్టడం మర్చిపోవద్దు' అన్నారు. నాకు చాలా గర్వంగా అనిపించింది.",
        },
        {
          en: "Two weeks later, my phone rang. It was a video call from Pune. Ramesh was in a small kitchen with three friends. Aunty, look, he said. I'm teaching them to make pesarattu!",
          te: "రెండు వారాల తర్వాత నా ఫోన్ మోగింది. పూణే నుంచి video call. రమేష్ ముగ్గురు స్నేహితులతో ఒక చిన్న వంటింట్లో ఉన్నారు. 'ఆంటీ, చూడండి! వీళ్ళకి పెసరట్టు నేర్పిస్తున్నాను!' అన్నారు.",
        },
        {
          en: "I laughed. The student had become the teacher. That evening, I made pesarattu for myself, and it tasted better than ever.",
          te: "నాకు నవ్వొచ్చింది. నేర్చుకున్నవారే నేర్పించేవారు అయ్యారు. ఆ సాయంత్రం నా కోసం పెసరట్టు వేసుకున్నాను; ఎప్పటికంటే రుచిగా అనిపించింది.",
        },
      ],
      questions: [
        {
          prompt: { en: "What is the story about?", te: "ఈ కథ దేని గురించి?" },
          options: ["Teaching a young neighbour to cook", "Opening a hotel in Pune", "A cooking show on TV"],
          answer: 0,
        },
        {
          prompt: { en: "Which dishes did Usha teach Ramesh?", te: "ఉష గారు రమేష్‌కి ఏ వంటలు నేర్పించారు?" },
          options: ["Upma, dal and pesarattu", "Biryani and laddu", "Idli, dosa and chutney"],
          answer: 0,
        },
        {
          prompt: { en: "What went wrong the first time Ramesh made upma?", te: "రమేష్ మొదటిసారి ఉప్మా చేసినప్పుడు ఏం తప్పు జరిగింది?" },
          options: ["He poured all the water in at once.", "He forgot to add salt.", "He burnt the rava."],
          answer: 0,
        },
        {
          prompt: { en: "Why did Ramesh make a video call?", te: "రమేష్ video call ఎందుకు చేశారు?" },
          options: ["To show he was teaching his friends", "To ask for a new recipe", "To say he was coming home"],
          answer: 0,
        },
      ],
    },
  ],
};
