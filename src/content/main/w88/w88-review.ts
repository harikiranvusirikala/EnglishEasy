import type { Activity, Bi, FixIt, ReviewDay } from "../../types";

/** Week 88, Day 7 (CURRICULUM §6): the automatic review (with a role play from the Conversation Day), a quick got-it-done round, and a story. */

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
  id: "w88-review",
  kind: "review",
  title: { en: "Got It Done!", te: "పని చేయించాను!" },
  extras: [
    pick("q1", "I got my watch ___ at the shop near the temple.", "గుడి దగ్గర షాప్‌లో నా వాచ్ రిపేర్ చేయించాను.", ["repaired", "repair", "repairing"], 0, {
      en: "After got and the thing, use the past form, because someone else did the work.",
      te: "got, వస్తువు తర్వాత past form వాడాలి, ఎందుకంటే పని వేరేవాళ్ళు చేశారు.",
    }),
    pick(
      "q2",
      "Where ___ you get your scooter serviced last time?",
      "పోయినసారి మీ స్కూటర్ ఎక్కడ సర్వీస్ చేయించారు?",
      ["did", "are", "have"],
      0,
      {
        en: "A past question needs did before you, and then the plain verb get.",
        te: "past ప్రశ్నలో you ముందు did, తర్వాత మామూలు verb get వస్తాయి.",
      },
      "question",
    ),
    pick(
      "q3",
      "These ___ need to be shortened a little.",
      "ఈ ప్యాంట్ కొంచెం పొట్టిగా చేయాలి.",
      ["trousers", "trouser", "pant"],
      0,
      {
        en: "Trousers always ends in s, and these goes with it, even for one pair.",
        te: "trousers కి ఎప్పుడూ s ఉంటుంది; ఒక్క జత అయినా these తో వస్తుంది.",
      },
      "plural",
    ),
    pick(
      "q4",
      "You didn't paint it yourself, did you? ___, I had it done by a painter.",
      "మీరే పెయింట్ వేయలేదు కదా? లేదు, పెయింటర్‌తో వేయించాను.",
      ["No", "Yes", "Yes, I did"],
      0,
      {
        en: "You did not paint it, so start with No. Telugu అవును agrees with the question instead.",
        te: "మీరు వేయలేదు, అందుకే No తో మొదలుపెట్టాలి. తెలుగులో 'అవును' ప్రశ్నతో ఒప్పుకుంటుంది.",
      },
      "negative-answer",
    ),
    pick(
      "q5",
      "Can you have it ready ___ Saturday?",
      "శనివారానికల్లా రెడీ చేసి ఉంచుతారా?",
      ["by", "till", "within"],
      0,
      {
        en: "By gives the last day for a job; till and within don't work before a day like this.",
        te: "పని చివరి రోజు చెప్పడానికి by; ఇలా ఒక రోజు ముందు till, within సరిపోవు.",
      },
      "preposition",
    ),
    pick(
      "q6",
      "Jyothi ___ her house painted every two years.",
      "జ్యోతి గారు రెండేళ్ళకి ఒకసారి ఇంటికి పెయింట్ వేయిస్తారు.",
      ["gets", "get", "getting"],
      0,
      {
        en: "For one person and a habit, get takes s; painted stays the same.",
        te: "ఒక్కరి అలవాటు అయితే get కి s వస్తుంది; painted మారదు.",
      },
      "he-she-s",
    ),
    {
      id: "story",
      type: "story",
      title: { en: "A Long List Before Ugadi", te: "ఉగాది ముందు పెద్ద లిస్ట్" },
      teller: { en: "Gopal", te: "గోపాల్" },
      voice: "b",
      parts: [
        {
          en: "Every year, I make a list before Ugadi. This year, the list was very long. The house needed paint, the scooter needed a service, and my new kurta was too long.",
          te: "ప్రతి సంవత్సరం ఉగాది ముందు నేను ఒక లిస్ట్ రాసుకుంటాను. ఈసారి లిస్ట్ చాలా పెద్దది. ఇంటికి పెయింట్ కావాలి, స్కూటర్‌కి సర్వీస్ కావాలి, నా కొత్త కుర్తా బాగా పొడుగ్గా ఉంది.",
        },
        {
          en: "On Monday, I got my scooter serviced at Imran's workshop. Imran found a problem with the brakes. I got them fixed too. Now the scooter runs like new.",
          te: "సోమవారం ఇమ్రాన్ గారి వర్క్‌షాప్‌లో స్కూటర్ సర్వీస్ చేయించాను. ఇమ్రాన్ గారు బ్రేకుల్లో ఒక సమస్య కనిపెట్టారు. అవి కూడా రిపేర్ చేయించాను. ఇప్పుడు స్కూటర్ కొత్తదానిలా నడుస్తోంది.",
        },
        {
          en: "On Tuesday, I took my kurta to Salma, the tailor. I said, I need to get this shortened by Saturday. She smiled and said, Everyone wants everything by Saturday!",
          te: "మంగళవారం నా కుర్తాని టైలర్ సల్మా గారి దగ్గరికి తీసుకెళ్ళాను. 'శనివారానికల్లా దీన్ని పొట్టిగా చేయించుకోవాలి' అన్నాను. ఆవిడ నవ్వి, 'అందరికీ అన్నీ శనివారానికే కావాలి!' అన్నారు.",
        },
        {
          en: "On Wednesday, the fan in my room stopped working. I wanted to fix it myself. But my friend Satish said, Don't climb the ladder. So I called Kavitha, the electrician, and she fixed it in an hour.",
          te: "బుధవారం నా రూమ్‌లో ఫ్యాన్ ఆగిపోయింది. నేనే రిపేర్ చేద్దామనుకున్నాను. కానీ నా స్నేహితుడు సతీష్ గారు 'నిచ్చెన ఎక్కకండి' అన్నారు. అందుకే ఎలక్ట్రీషియన్ కవిత గారిని పిలిచాను, ఆవిడ గంటలో రిపేర్ చేశారు.",
        },
        {
          en: "On Thursday, the fridge stopped cooling. The first shop wanted 3,000 rupees. The second shop wanted 2,200, with a warranty. Of course, I got it repaired at the second shop.",
          te: "గురువారం ఫ్రిజ్ కూలింగ్ ఆగిపోయింది. మొదటి షాప్ 3,000 రూపాయలు అడిగారు. రెండో షాప్ వారంటీతో 2,200 అన్నారు. ఇంకేముంది, రెండో షాప్‌లోనే రిపేర్ చేయించాను.",
        },
        {
          en: "By Friday evening, Jyothi's team had finished the painting. The house looked bright and new. On Saturday, I collected my kurta. It fit perfectly.",
          te: "శుక్రవారం సాయంత్రానికల్లా జ్యోతి గారి టీమ్ పెయింటింగ్ పూర్తి చేశారు. ఇల్లు కొత్తగా, మెరిసిపోతూ ఉంది. శనివారం నా కుర్తా తీసుకున్నాను. సరిగ్గా సరిపోయింది.",
        },
        {
          en: "On Ugadi morning, my neighbour Padma came with pachadi. She looked around and said, Did you do all this yourself? I laughed and said, No! I got it all done. I only made the list!",
          te: "ఉగాది పొద్దున పక్కింటి పద్మ గారు పచ్చడి తీసుకుని వచ్చారు. చుట్టూ చూసి, 'ఇదంతా మీరే చేశారా?' అని అడిగారు. నేను నవ్వి, 'లేదండీ! అంతా చేయించాను. నేను లిస్ట్ మాత్రమే రాశాను!' అన్నాను.",
        },
      ],
      questions: [
        {
          prompt: { en: "What is the story about?", te: "ఈ కథ దేని గురించి?" },
          options: ["Getting many jobs done before Ugadi", "A trip for Ugadi", "Learning to repair things at home"],
          answer: 0,
        },
        {
          prompt: { en: "What did Imran find on the scooter?", te: "స్కూటర్‌లో ఇమ్రాన్ గారు ఏం కనిపెట్టారు?" },
          options: ["A problem with the brakes", "A puncture", "An old battery"],
          answer: 0,
        },
        {
          prompt: { en: "Who fixed the fan?", te: "ఫ్యాన్ ఎవరు రిపేర్ చేశారు?" },
          options: ["Kavitha, the electrician", "Gopal himself", "His friend Satish"],
          answer: 0,
        },
        {
          prompt: { en: "What did Gopal say he did himself?", te: "తాను స్వయంగా ఏం చేశానని గోపాల్ గారు చెప్పారు?" },
          options: ["He only made the list", "He painted the house", "He shortened the kurta"],
          answer: 0,
        },
      ],
    },
  ],
};
