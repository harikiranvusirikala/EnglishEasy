import type { Activity, Bi, FixIt, ReviewDay } from "../../types";

/** Week 92, Day 7 (CURRICULUM §6): the automatic review (with a role play from the Conversation Day), a quick round on conditions, claims and papers, and a story. */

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
  id: "w92-review",
  kind: "review",
  title: { en: "Covered or Not?", te: "కవర్ అవుతుందా, లేదా?" },
  extras: [
    pick("q1", "The card works ___ the hospital is on the list.", "ఆసుపత్రి list లో ఉంటే చాలు, card పనిచేస్తుంది.", ["as long as", "unless", "in case"], 0, {
      en: "As long as gives a condition that must stay true; unless means if not.",
      te: "as long as నిజంగా ఉండాల్సిన షరతు చెప్తుంది; unless అంటే 'కాకపోతే'.",
    }),
    pick(
      "q2",
      "My policy ___ hospital stays, but not check-ups.",
      "నా policy ఆసుపత్రిలో ఉండే ఖర్చుని కవర్ చేస్తుంది, కానీ check-up లని కాదు.",
      ["covers", "cover", "is cover"],
      0,
      {
        en: "One policy is like it, so the verb takes s and needs no is.",
        te: "ఒక్క policy (it లాగా), అందుకే verb కి s; is అక్కర్లేదు.",
      },
      "he-she-s",
    ),
    pick(
      "q3",
      "Why ___ my claim rejected?",
      "నా claim ఎందుకు రిజెక్ట్ అయింది?",
      ["was", "did", "has"],
      0,
      {
        en: "Rejected here is the done form, so the question needs was before my claim.",
        te: "ఇక్కడ rejected done form, అందుకే my claim ముందు was రావాలి.",
      },
      "question",
    ),
    pick(
      "q4",
      "Please send the papers ___ Friday.",
      "శుక్రవారం లోపు పేపర్లు పంపండి.",
      ["by", "until", "since"],
      0,
      {
        en: "By gives the last day for a job; until is for something that keeps going.",
        te: "పని పూర్తి కావాల్సిన చివరి రోజుకి by; until ఆగకుండా జరిగేదానికి.",
      },
      "preposition",
    ),
    pick(
      "q5",
      "Make sure you keep all the original ___.",
      "అసలు bills అన్నీ జాగ్రత్తగా ఉంచుకోండి.",
      ["bills", "bill", "billing"],
      0,
      {
        en: "All shows more than one, so the word needs s.",
        te: "all అంటే ఒకటి కంటే ఎక్కువ, అందుకే పదానికి s కావాలి.",
      },
      "plural",
    ),
    pick(
      "q6",
      "Isn't this a network hospital? ___, it isn't. You'll have to claim later.",
      "ఇది network hospital కాదా? కాదండీ. మీరు తర్వాత claim చేయాలి.",
      ["No", "Yes", "Not"],
      0,
      {
        en: "It is not a network hospital, so the answer starts with No, whatever the question says.",
        te: "ఇది network hospital కాదు, అందుకే ప్రశ్న ఎలా ఉన్నా జవాబు No తో మొదలవుతుంది.",
      },
      "negative-answer",
    ),
    {
      id: "story",
      type: "story",
      title: { en: "The Missing Bill", te: "కనిపించని bill" },
      teller: { en: "Narayana", te: "నారాయణ" },
      voice: "b",
      parts: [
        {
          en: "Last year, my eyes became very weak. Reading the newspaper was hard, and at night I couldn't see the road well. The doctor checked my eyes and said, You have a cataract in both eyes. We'll do one eye first, and then the other.",
          te: "పోయిన ఏడాది నా కళ్ళు బాగా మసకబారాయి. పేపర్ చదవడం కష్టమైంది, రాత్రి రోడ్డు సరిగ్గా కనిపించేది కాదు. doctor నా కళ్ళు చూసి, 'మీకు రెండు కళ్ళలోనూ cataract ఉంది. ముందు ఒక కన్ను, తర్వాత ఇంకో కన్ను చేద్దాం' అన్నారు.",
        },
        {
          en: "I was worried about the cost. Then I remembered my health insurance. I've had the policy for fifteen years, but I had never used it. So I called the helpline and asked, Is cataract surgery covered under my policy? The lady said, Yes, it is, as long as you go to a network hospital.",
          te: "ఖర్చు గురించి భయం వేసింది. అప్పుడు నా health insurance గుర్తొచ్చింది. ఆ policy పదిహేనేళ్ళుగా ఉంది, కానీ ఎప్పుడూ వాడలేదు. అందుకే helpline కి ఫోన్ చేసి, 'నా policy కింద cataract surgery కవర్ అవుతుందా?' అని అడిగాను. 'అవునండి, network hospital కి వెళ్తే చాలు' అని ఆవిడ చెప్పారు.",
        },
        {
          en: "I chose a network hospital near the bus stand in Guntur. At the insurance desk, a young man said, You'll need your health card, your Aadhaar and the doctor's letter. I gave him everything. The bill was paid directly by the insurance company. I only paid for my coffee and idlis!",
          te: "గుంటూరులో bus stand దగ్గర ఉన్న ఒక network hospital ఎంచుకున్నాను. insurance desk లో ఒక అబ్బాయి, 'మీ health card, ఆధార్, doctor ఇచ్చిన letter కావాలి' అన్నారు. అన్నీ ఇచ్చాను. bill ని insurance company నేరుగా కట్టింది. నేను నా కాఫీకి, ఇడ్లీలకి మాత్రమే కట్టాను!",
        },
        {
          en: "After the operation, the doctor gave me eye drops for a month. I bought them at a pharmacy outside, so I paid for them myself. My friend Usha said, Don't worry. You can claim that money later. Just make sure you keep all the bills.",
          te: "operation తర్వాత doctor నెల రోజులకి కంటి చుక్కల మందు ఇచ్చారు. అవి బయట pharmacy లో కొన్నాను, అందుకే నేనే కట్టాను. మా స్నేహితురాలు ఉష గారు, 'కంగారు పడకండి. ఆ డబ్బు తర్వాత claim చేయొచ్చు. bills అన్నీ జాగ్రత్తగా ఉంచుకోండి, అంతే' అన్నారు.",
        },
        {
          en: "I sent my claim with the bills. Two weeks later, a letter came. It said my claim was rejected, because one bill was missing. I was angry at first. Then I looked in my file at home, and there it was!",
          te: "bills తో పాటు claim పంపాను. రెండు వారాల తర్వాత ఒక letter వచ్చింది. ఒక bill లేనందుకు నా claim రిజెక్ట్ అయిందని అందులో ఉంది. ముందు కోపం వచ్చింది. తర్వాత ఇంట్లో నా file లో చూస్తే, అక్కడే ఉంది!",
        },
        {
          en: "So I called the claims desk. A polite man told me I could resubmit the bill by the end of the month. I sent it the next day by courier. This time, the money came into my bank account in ten days.",
          te: "అందుకే claims desk కి ఫోన్ చేశాను. నెలాఖరు లోపు ఆ bill మళ్ళీ పంపొచ్చని ఒకాయన మర్యాదగా చెప్పారు. మర్నాడే courier లో పంపాను. ఈసారి పది రోజుల్లో డబ్బు నా bank account లో పడింది.",
        },
        {
          en: "Now I keep a thin file for every hospital visit. Every bill goes into it the same day. Last month, my second eye was done, and I didn't lose a single paper!",
          te: "ఇప్పుడు ప్రతి ఆసుపత్రి పనికీ ఒక చిన్న file పెడుతున్నాను. ప్రతి bill అదే రోజు అందులోకి వెళ్తుంది. పోయిన నెల రెండో కంటికి operation అయింది, ఒక్క కాగితం కూడా పోలేదు!",
        },
      ],
      questions: [
        {
          prompt: { en: "What is the story about?", te: "ఈ కథ దేని గురించి?" },
          options: ["Using health insurance for an eye operation", "Buying new glasses in Guntur", "Applying for an Aarogyasri card"],
          answer: 0,
        },
        {
          prompt: { en: "Why was Narayana's claim rejected?", te: "నారాయణ గారి claim ఎందుకు రిజెక్ట్ అయింది?" },
          options: ["One bill was missing.", "The hospital wasn't a network hospital.", "His policy had ended."],
          answer: 0,
        },
        {
          prompt: { en: "Where did he find the missing bill?", te: "కనిపించని bill ఆయనకి ఎక్కడ దొరికింది?" },
          options: ["In his file at home", "At the pharmacy", "At the insurance desk"],
          answer: 0,
        },
        {
          prompt: { en: "What does he do now?", te: "ఇప్పుడు ఆయన ఏం చేస్తున్నారు?" },
          options: ["He files every bill on the same day.", "He pays every bill in cash.", "He goes only to government hospitals."],
          answer: 0,
        },
      ],
    },
  ],
};
