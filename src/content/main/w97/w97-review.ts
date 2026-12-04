import type { Activity, Bi, FixIt, ReviewDay } from "../../types";

/** Week 97, Day 7 (CURRICULUM §6): the automatic review (with a role play from the Conversation Day), a quick round on customs and reasons, and a story. */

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
  id: "w97-review",
  kind: "review",
  title: { en: "Customs and Reasons", te: "ఆచారాలు, కారణాలు" },
  extras: [
    pick(
      "q1",
      "Sankranti ___ celebrated over three days.",
      "సంక్రాంతిని మూడు రోజులు జరుపుకుంటారు.",
      ["is", "are", "has"],
      0,
      {
        en: "One festival takes is before the done form; Telugu needs no word for it.",
        te: "ఒక పండుగ కాబట్టి done form ముందు is; తెలుగులో దానికి పదం అక్కర్లేదు.",
      },
      "be",
    ),
    pick(
      "q2",
      "People eat sehri early ___ they can fast all day.",
      "రోజంతా ఉపవాసం ఉండటానికి పొద్దున్నే సెహ్రీ తింటారు.",
      ["so that", "for", "in order to"],
      0,
      {
        en: "A new who and can come next, so use so that; in order to needs a verb right after it.",
        te: "తర్వాత they, can వస్తున్నాయి, అందుకే so that; in order to తర్వాత వెంటనే verb రావాలి.",
      },
    ),
    pick(
      "q3",
      "Cakes are shared with neighbours ___ Christmas.",
      "క్రిస్మస్‌కి ఇరుగుపొరుగువాళ్ళతో కేకులు పంచుకుంటారు.",
      ["at", "in the", "on the"],
      0,
      {
        en: "Festival names take no the, and the Christmas season takes at.",
        te: "పండుగ పేర్ల ముందు the రాదు; క్రిస్మస్ సమయానికి at.",
      },
      "article",
    ),
    pick(
      "q4",
      "Many people ___ that it brings good luck.",
      "అది శుభం కలిగిస్తుందని చాలామంది నమ్ముతారు.",
      ["believe", "are believing", "believes"],
      0,
      {
        en: "Believe is a thinking word, so no -ing, and many people takes no s.",
        te: "believe ఆలోచనకి సంబంధించిన మాట, అందుకే -ing రాదు; many people కాబట్టి s కూడా రాదు.",
      },
      "state-ing",
    ),
    pick(
      "q5",
      "This custom ___ followed here for a hundred years.",
      "ఇక్కడ ఈ ఆచారాన్ని వంద ఏళ్ళుగా పాటిస్తున్నారు.",
      ["has been", "is", "was being"],
      0,
      {
        en: "From then until now, with for, English needs has been; Telugu uses the present here.",
        te: "for తో అప్పటి నుంచి ఇప్పటి వరకు చెప్తే has been; తెలుగులో ఇక్కడ వర్తమానమే వాడతాం.",
      },
      "duration",
    ),
    pick(
      "q6",
      "My friend Salma ___ sweets to every house on Eid.",
      "మా స్నేహితురాలు సల్మా గారు ఈద్ రోజు ప్రతి ఇంటికీ స్వీట్లు పంపిస్తారు.",
      ["sends", "send", "sending"],
      0,
      {
        en: "Salma is one person, so the verb takes s, every year and every Eid.",
        te: "సల్మా గారు ఒక్కరే, అందుకే verb కి s చేర్చాలి.",
      },
      "he-she-s",
    ),
    pick(
      "q7",
      "Weddings used to ___ held at home.",
      "ఒకప్పుడు పెళ్ళిళ్ళు ఇంట్లోనే చేసేవారు.",
      ["be", "being", "were"],
      0,
      {
        en: "When people did the thing, used to is followed by be and then the done form.",
        te: "ఎవరో చేసేవారు అనే అర్థంలో used to తర్వాత be, ఆ తర్వాత done form.",
      },
    ),
    {
      id: "story",
      type: "story",
      title: { en: "Every Festival Is Ours", te: "ప్రతి పండుగా మనదే" },
      teller: { en: "Imran", te: "ఇమ్రాన్" },
      voice: "b",
      parts: [
        {
          en: "I have lived on Gandhi Street in Guntur for thirty years. Hindu, Muslim and Christian families live side by side here. On our street, every festival is celebrated by everyone.",
          te: "గుంటూరులో గాంధీ వీధిలో ముప్పై ఏళ్ళుగా ఉంటున్నాను. ఇక్కడ హిందూ, ముస్లిం, క్రైస్తవ కుటుంబాలు పక్కపక్కనే ఉంటాయి. మా వీధిలో ప్రతి పండుగనీ అందరూ కలిసి జరుపుకుంటారు.",
        },
        {
          en: "In January, Sankranti comes first. Big muggulu are drawn in front of every house, even mine. My neighbour Lakshmi draws one at my door so that my house looks festive too.",
          te: "జనవరిలో మొదట సంక్రాంతి వస్తుంది. ప్రతి ఇంటి ముందు పెద్ద ముగ్గులు వేస్తారు, మా ఇంటి ముందు కూడా. మా ఇల్లు కూడా పండుగలా కనిపించాలని పక్కింటి లక్ష్మి గారు మా గుమ్మం ముందు ముగ్గు వేస్తారు.",
        },
        {
          en: "During Ramzan, I fast every day. In the evening, iftar is shared on my terrace. Lakshmi and David come so that I never break my fast alone.",
          te: "రంజాన్‌లో రోజూ ఉపవాసం ఉంటాను. సాయంత్రం మా మేడ మీద ఇఫ్తార్ పంచుకుంటాం. నేను ఎప్పుడూ ఒంటరిగా ఉపవాసం విరమించకూడదని లక్ష్మి గారు, డేవిడ్ గారు వస్తారు.",
        },
        {
          en: "In December, a big star is hung outside David's house. Carols are sung on our street, and cake is shared with everyone. Last year, I even learnt one carol!",
          te: "డిసెంబర్‌లో డేవిడ్ గారి ఇంటి బయట పెద్ద స్టార్ వేలాడదీస్తారు. మా వీధిలో carols పాడతారు, అందరికీ కేక్ పంచుతారు. పోయిన ఏడాది నేను ఒక carol కూడా నేర్చుకున్నాను!",
        },
        {
          en: "Some things have changed. Muggulu used to be drawn with rice flour, but now white powder is used. In the old days, the whole street ate together at Sankranti. Now everyone is busier.",
          te: "కొన్ని మారిపోయాయి. ఒకప్పుడు ముగ్గులు బియ్యప్పిండితో వేసేవారు, ఇప్పుడు తెల్లటి ముగ్గుపిండి వాడుతున్నారు. పాత రోజుల్లో సంక్రాంతికి వీధి మొత్తం కలిసి భోంచేసేవాళ్ళు. ఇప్పుడు అందరూ బిజీ అయిపోయారు.",
        },
        {
          en: "But some things have not changed. Last year, I was in hospital for a week. My neighbours took turns to visit me. Food was sent to my house every day.",
          te: "కానీ కొన్ని మారలేదు. పోయిన ఏడాది నేను వారం రోజులు ఆసుపత్రిలో ఉన్నాను. ఇరుగుపొరుగువాళ్ళు వంతులవారీగా వచ్చి చూశారు. రోజూ మా ఇంటికి భోజనం పంపించారు.",
        },
        {
          en: "Last month, a young man from Delhi moved in. He asked me, Why do you celebrate festivals that aren't yours? I smiled and said, On this street, every festival is ours.",
          te: "పోయిన నెల ఢిల్లీ నుంచి ఒక యువకుడు ఇక్కడికి వచ్చారు. 'మీవి కాని పండుగలు మీరెందుకు జరుపుకుంటారు?' అని నన్ను అడిగారు. నేను నవ్వి, 'ఈ వీధిలో ప్రతి పండుగా మనదే' అన్నాను.",
        },
      ],
      questions: [
        {
          prompt: { en: "What is the story about?", te: "ఈ కథ దేని గురించి?" },
          options: ["Neighbours who celebrate every festival together", "A trip to Delhi at Christmas", "How to draw muggulu"],
          answer: 0,
        },
        {
          prompt: { en: "Why does Lakshmi draw a muggu at Imran's door?", te: "లక్ష్మి గారు ఇమ్రాన్ గారి గుమ్మం ముందు ముగ్గు ఎందుకు వేస్తారు?" },
          options: ["So that his house looks festive too", "So that she can win a prize", "Because she lives in his house"],
          answer: 0,
        },
        {
          prompt: { en: "Who comes to Imran's iftar?", te: "ఇమ్రాన్ గారి ఇఫ్తార్‌కి ఎవరు వస్తారు?" },
          options: ["Lakshmi and David", "The young man from Delhi", "His students"],
          answer: 0,
        },
        {
          prompt: { en: "What is used for muggulu now?", te: "ఇప్పుడు ముగ్గులకి ఏం వాడుతున్నారు?" },
          options: ["White powder", "Rice flour", "Flowers"],
          answer: 0,
        },
      ],
    },
  ],
};
