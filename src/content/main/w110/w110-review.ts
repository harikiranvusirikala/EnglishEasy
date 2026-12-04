import type { Activity, Bi, FixIt, ReviewDay } from "../../types";

/** Week 110, Day 7 (CURRICULUM §6): the automatic review (with a role play from the Conversation Day), a quick hope or wish round, and a story. */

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
  id: "w110-review",
  kind: "review",
  title: { en: "Hopes and Blessings", te: "ఆశలు, ఆశీస్సులు" },
  extras: [
    pick("q1", "I hope you ___ better soon.", "మీరు త్వరగా కోలుకోవాలని కోరుకుంటున్నాను.", ["feel", "felt", "feeling"], 0, {
      en: "Getting better can really happen, so hope takes the present.",
      te: "కోలుకోవడం నిజంగా జరగొచ్చు, అందుకే hope తర్వాత present.",
    }),
    pick("q2", "I wish I ___ come to your farewell, but I'll be away.", "మీ వీడ్కోలుకి రాగలిగితే బాగుండేది, కానీ నేను ఊళ్ళో ఉండను.", ["could", "can", "will"], 0, {
      en: "You can't go, so wish moves can back to could.",
      te: "మీరు వెళ్ళలేరు, అందుకే wish తర్వాత can కాదు, could.",
    }),
    pick(
      "q3",
      "Wishing you ___ happy married life.",
      "మీ వైవాహిక జీవితం సంతోషంగా ఉండాలి.",
      ["a", "the", "an"],
      0,
      {
        en: "One happy married life takes a; Telugu has no such word, so it gets dropped.",
        te: "ఒక happy married life కాబట్టి a; తెలుగులో ఆ పదం లేదు, అందుకే వదిలేస్తాం.",
      },
      "article",
    ),
    pick(
      "q4",
      "Kamala hopes her brother ___ home for Diwali.",
      "కమల గారు దీపావళికి వాళ్ళ తమ్ముడు ఇంటికి రావాలని కోరుకుంటున్నారు.",
      ["comes", "come", "came"],
      0,
      {
        en: "Her brother is one person, he, so the verb after hope takes s.",
        te: "her brother అంటే he, ఒక్కరు; అందుకే hope తర్వాత verb కి s.",
      },
      "he-she-s",
    ),
    pick(
      "q5",
      "You won't miss the farewell, will you? ___, I won't. I'll be there.",
      "వీడ్కోలు మిస్ చేయరు కదా? చేయను, వస్తాను.",
      ["No", "Yes", "Not"],
      0,
      {
        en: "You won't miss it, so No matches the fact; Telugu అవును makes people say Yes.",
        te: "మీరు మిస్ చేయరు, అందుకే No; తెలుగు 'అవును' వల్ల Yes అనేస్తాం.",
      },
      "negative-answer",
    ),
    pick(
      "q6",
      "Congratulations ___ your new job!",
      "కొత్త ఉద్యోగం వచ్చినందుకు అభినందనలు!",
      ["on", "for", "to"],
      0,
      {
        en: "Congratulations always takes on before the good news, never for or to.",
        te: "Congratulations తర్వాత ఎప్పుడూ on; for, to రావు.",
      },
      "preposition",
    ),
    {
      id: "story",
      type: "story",
      title: { en: "A Card for Sarala", te: "సరళ గారికి ఒక కార్డ్" },
      teller: { en: "Narayana", te: "నారాయణ" },
      voice: "b",
      parts: [
        {
          en: "Sarala lives next door to me in Nellore. She is seventy-two, but she still walks to the temple every morning. Last month, she fell on the temple steps and hurt her hip. The doctor said she needed an operation.",
          te: "సరళ గారు నెల్లూరులో మా పక్క ఇంట్లో ఉంటారు. ఆవిడకి డెబ్బై రెండేళ్ళు, అయినా ఇప్పటికీ రోజూ పొద్దున గుడికి నడిచి వెళ్తారు. పోయిన నెల గుడి మెట్ల మీద పడి తుంటికి దెబ్బ తగిలింది. ఆపరేషన్ చేయాలని డాక్టర్ గారు చెప్పారు.",
        },
        {
          en: "I visited her the evening before the operation. She was quiet and a little scared. I said, Don't worry, Sarala. You're in good hands. I hope everything goes well tomorrow.",
          te: "ఆపరేషన్ ముందు రోజు సాయంత్రం ఆవిడని చూడటానికి వెళ్ళాను. ఆవిడ మౌనంగా, కొంచెం భయంగా ఉన్నారు. 'కంగారు పడకండి సరళ గారూ, మీరు మంచి వాళ్ళ చేతుల్లో ఉన్నారు. రేపు అంతా బాగా జరగాలని కోరుకుంటున్నాను' అన్నాను.",
        },
        {
          en: "But the next morning, I had to go to Warangal for my cousin's wedding. I wished I could stay. All through the wedding, I kept thinking about her. I hope she's okay, I said to myself again and again.",
          te: "కానీ మర్నాడు పొద్దున మా కజిన్ పెళ్ళి కోసం వరంగల్ వెళ్ళాల్సి వచ్చింది. ఉండగలిగితే బాగుండు అనిపించింది. పెళ్ళి జరుగుతున్నంతసేపూ ఆవిడ గురించే ఆలోచించాను. 'ఆవిడ బాగానే ఉండాలి' అని మళ్ళీ మళ్ళీ అనుకున్నాను.",
        },
        {
          en: "In the evening, her nephew called me. He said, The operation went well. She's asking for you! I was so relieved. That night, I bought a greeting card in Warangal.",
          te: "సాయంత్రం ఆవిడ మేనల్లుడు ఫోన్ చేశారు. 'ఆపరేషన్ బాగా జరిగింది. ఆవిడ మీ గురించి అడుగుతున్నారు!' అన్నారు. నాకు చాలా ఊరటగా అనిపించింది. ఆ రాత్రి వరంగల్‌లో ఒక greeting card కొన్నాను.",
        },
        {
          en: "I wrote inside it: Dear Sarala, wishing you a speedy recovery. May you walk to the temple again very soon. I wish I was there with you. When I got back, I gave it to her at the hospital.",
          te: "అందులో ఇలా రాశాను: 'సరళ గారూ, మీరు త్వరగా కోలుకోవాలి. త్వరలోనే మళ్ళీ గుడికి నడిచి వెళ్ళాలి. నేను మీ దగ్గర ఉంటే బాగుండేది.' తిరిగి వచ్చాక హాస్పిటల్‌లో ఆవిడకి ఇచ్చాను.",
        },
        {
          en: "She read it and smiled. Then she said, I hope you'll walk with me when I'm better. Of course, I said. Last Sunday, we walked to the temple together, slowly, step by step.",
          te: "ఆవిడ చదివి నవ్వారు. 'నేను కోలుకున్నాక మీరు నాతో కలిసి నడుస్తారని ఆశిస్తున్నాను' అన్నారు. 'తప్పకుండా' అన్నాను. పోయిన ఆదివారం ఇద్దరం కలిసి నెమ్మదిగా, అడుగు అడుగు వేసుకుంటూ గుడికి నడిచి వెళ్ళాం.",
        },
      ],
      questions: [
        {
          prompt: { en: "What is the story about?", te: "ఈ కథ దేని గురించి?" },
          options: ["A neighbour's operation and a get-well card", "A wedding in Nellore", "A new temple in Warangal"],
          answer: 0,
        },
        {
          prompt: { en: "How did Sarala get hurt?", te: "సరళ గారికి దెబ్బ ఎలా తగిలింది?" },
          options: ["She fell on the temple steps.", "She fell in the bathroom.", "She had an accident on the road."],
          answer: 0,
        },
        {
          prompt: { en: "Why couldn't Narayana stay in Nellore?", te: "నారాయణ గారు నెల్లూరులో ఎందుకు ఉండలేకపోయారు?" },
          options: ["He had to go to his cousin's wedding.", "He had to see a doctor in Warangal.", "He had a train to Hyderabad."],
          answer: 0,
        },
        {
          prompt: { en: "What did Sarala hope?", te: "సరళ గారు ఏం కోరుకున్నారు?" },
          options: ["That he would walk with her", "That he would buy her a card", "That she could go to Warangal"],
          answer: 0,
        },
      ],
    },
  ],
};
