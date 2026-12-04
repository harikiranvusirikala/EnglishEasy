import type { Activity, Bi, FixIt, ReviewDay } from "../../types";

/** Week 85, Day 7 (CURRICULUM §6): the automatic review (with a role play from the Conversation Day), a quick in case, unless and as long as round, and a story. */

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
  id: "w85-review",
  kind: "review",
  title: { en: "Ready for Anything", te: "దేనికైనా సిద్ధం" },
  extras: [
    pick("q1", "Take a shawl ___ it gets cold on the bus.", "బస్సులో చలిగా ఉంటుందేమో, శాలువా తీసుకెళ్ళండి.", ["in case", "unless", "as long as"], 0, {
      en: "You take it now, before the cold comes, so in case fits; unless means if not.",
      te: "చలి రాకముందే ఇప్పుడే తీసుకెళ్తున్నారు, అందుకే in case; unless అంటే 'if not'.",
    }),
    pick("q2", "Don't sign anything ___ you have read it first.", "ముందు చదివితే తప్ప, దేని మీదా సంతకం పెట్టకండి.", ["unless", "in case", "as long as"], 0, {
      en: "Unless means if not: if you haven't read the paper, you don't sign it.",
      te: "Unless అంటే if not: కాగితం చదవకపోతే, సంతకం పెట్టొద్దు.",
    }),
    pick("q3", "You can use my phone ___ you keep the call short.", "కాల్ చిన్నగా ముగిస్తే చాలు, నా phone వాడుకోవచ్చు.", ["as long as", "in case", "unless"], 0, {
      en: "You say yes with one condition, a short call, so as long as fits.",
      te: "ఒక షరతుతో (చిన్న కాల్) సరే అంటున్నారు, అందుకే as long as.",
    }),
    pick(
      "q4",
      "Keep the torch near your bed in case the power ___ tonight.",
      "ఈ రాత్రి కరెంట్ పోతుందేమో, టార్చ్ మీ మంచం దగ్గర పెట్టుకోండి.",
      ["goes", "will go", "go"],
      0,
      {
        en: "After in case, use the present, even for tonight; the power is one thing, so the verb takes s.",
        te: "in case తర్వాత present, ఈ రాత్రి గురించైనా; కరెంట్ ఒక్కటే (it లాగా), అందుకే verb కి s.",
      },
      "he-she-s",
    ),
    pick(
      "q5",
      "I ___ in this colony for twenty years, so I know the cyclone plan.",
      "ఇరవై ఏళ్ళుగా ఈ కాలనీలో ఉంటున్నాను, అందుకే తుఫాను ప్లాన్ నాకు తెలుసు.",
      ["have lived", "am living", "live"],
      0,
      {
        en: "For a time from the past up to now, use have lived with for; Telugu ఉంటున్నాను looks like the present.",
        te: "గతం నుంచి ఇప్పటిదాకా సాగే కాలానికి have lived, for; తెలుగు 'ఉంటున్నాను' present లా కనిపిస్తుంది.",
      },
      "duration",
    ),
    pick(
      "q6",
      "Please stay inside as long as the wind ___ strong.",
      "గాలి బలంగా వీస్తున్నంత సేపు, ఇంట్లోనే ఉండండి.",
      ["is", "being", "will be"],
      0,
      {
        en: "The wind needs is here; Telugu needs no such word, and will doesn't come after as long as.",
        te: "the wind తో is కావాలి; తెలుగులో అలాంటి పదం అక్కర్లేదు; as long as తర్వాత will రాదు.",
      },
      "be",
    ),
    {
      id: "story",
      type: "story",
      title: { en: "The Night of the Storm", te: "తుఫాను రాత్రి" },
      teller: { en: "Satish", te: "సతీష్" },
      voice: "b",
      parts: [
        {
          en: "Last October, there was a cyclone warning for Visakhapatnam. The news said it would reach the coast at night. I live alone, so I was a little worried. But I told myself, Don't panic. Just get ready.",
          te: "పోయిన అక్టోబర్‌లో విశాఖపట్నానికి తుఫాను హెచ్చరిక వచ్చింది. రాత్రికి తీరం తాకుతుందని వార్తల్లో చెప్పారు. నేను ఒక్కడినే ఉంటాను, అందుకే కొంచెం కంగారుగా ఉంది. కానీ 'భయపడకు, సిద్ధం అవ్వు' అని నాకు నేనే చెప్పుకున్నాను.",
        },
        {
          en: "First, I filled every bucket in the house in case the water supply stopped. I charged my phone and my power bank. I kept a torch and some candles near my bed, in case the power went.",
          te: "ముందు, నీళ్ళ సరఫరా ఆగిపోతుందేమో అని ఇంట్లో ఉన్న బకెట్లన్నీ నింపాను. phone, power bank ఛార్జ్ చేశాను. కరెంట్ పోతుందేమో అని టార్చ్, కొన్ని కొవ్వొత్తులు మంచం దగ్గర పెట్టుకున్నాను.",
        },
        {
          en: "Then I made a small emergency kit. I put a week's tablets, my glasses and copies of my documents in a waterproof bag. I wrote my cousin's number on paper, in case my phone died.",
          te: "తర్వాత ఒక చిన్న emergency kit తయారు చేశాను. ఒక వారం tablets, నా కళ్ళద్దాలు, documents కాపీలు ఒక waterproof బ్యాగ్‌లో పెట్టాను. phone ఆగిపోతుందేమో అని మా కజిన్ నంబర్ కాగితం మీద రాసుకున్నాను.",
        },
        {
          en: "In the evening, my neighbour Jyothi knocked on my door. She had a message from the colony secretary. We could stay at home, as long as we kept away from the windows. If water came in, we had to go to the school.",
          te: "సాయంత్రం పక్కింటి జ్యోతి గారు తలుపు తట్టారు. కాలనీ సెక్రటరీ దగ్గర నుంచి ఒక మాట తెచ్చారు. కిటికీలకు దూరంగా ఉంటే చాలు, ఇంట్లోనే ఉండొచ్చు. ఇంట్లోకి నీళ్ళు వస్తే మాత్రం స్కూల్‌కి వెళ్ళాలి.",
        },
        {
          en: "At midnight, the wind got very strong. The power went, of course. But I had my torch, so I wasn't scared. I sat in the middle room and listened to the radio.",
          te: "అర్ధరాత్రి గాలి చాలా బలంగా వీచింది. అనుకున్నట్టే కరెంట్ పోయింది. కానీ నా దగ్గర టార్చ్ ఉంది, అందుకే భయం వేయలేదు. మధ్య గదిలో కూర్చుని రేడియో విన్నాను.",
        },
        {
          en: "Around two o'clock, I heard someone at Jyothi's door. It was her uncle from the next street. Water was coming through his roof, and he had no light. I gave him my extra torch and some candles.",
          te: "రెండు గంటల ప్రాంతంలో జ్యోతి గారి తలుపు దగ్గర ఎవరో వచ్చిన చప్పుడు వినిపించింది. పక్క వీధిలో ఉండే వాళ్ళ బాబాయ్ గారు. ఆయన ఇంటి పైకప్పు నుంచి నీళ్ళు కారుతున్నాయి, వెలుతురు కూడా లేదు. నా దగ్గర ఉన్న ఇంకో టార్చ్, కొన్ని కొవ్వొత్తులు ఆయనకి ఇచ్చాను.",
        },
        {
          en: "By morning, the storm had passed. Some trees were down, but everyone in our colony was safe. Jyothi said, You were so ready! I smiled and said, You never know. It's better to be prepared, just in case.",
          te: "తెల్లవారేసరికి తుఫాను వెళ్ళిపోయింది. కొన్ని చెట్లు పడిపోయాయి, కానీ మా కాలనీలో అందరూ క్షేమంగా ఉన్నారు. 'మీరు భలే సిద్ధంగా ఉన్నారు!' అన్నారు జ్యోతి గారు. నేను నవ్వి, 'ఏం జరుగుతుందో ఎవరికి తెలుసు? ఎందుకైనా మంచిది, సిద్ధంగా ఉండటమే మేలు' అన్నాను.",
        },
      ],
      questions: [
        {
          prompt: { en: "What is the story about?", te: "ఈ కథ దేని గురించి?" },
          options: ["Getting ready for a cyclone", "A trip to the beach", "Buying a new radio"],
          answer: 0,
        },
        {
          prompt: { en: "Why did Satish fill every bucket?", te: "సతీష్ గారు బకెట్లన్నీ ఎందుకు నింపారు?" },
          options: ["In case the water supply stopped", "To clean the house after the storm", "Because Jyothi asked him to"],
          answer: 0,
        },
        {
          prompt: { en: "What did he put in the waterproof bag?", te: "waterproof బ్యాగ్‌లో ఆయన ఏం పెట్టారు?" },
          options: ["Tablets, glasses and copies of documents", "A torch and some candles", "His phone and power bank"],
          answer: 0,
        },
        {
          prompt: { en: "What did he give Jyothi's uncle?", te: "జ్యోతి గారి బాబాయ్‌కి ఆయన ఏం ఇచ్చారు?" },
          options: ["A torch and some candles", "A week's tablets", "His power bank"],
          answer: 0,
        },
      ],
    },
  ],
};
