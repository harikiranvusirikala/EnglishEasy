import type { Activity, Bi, FixIt, ReviewDay } from "../../types";

/** Week 105, Day 7 (CURRICULUM §6): the automatic review (with a role play from the Conversation Day), a quick offers and Fix-it round, and a story. */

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
  id: "w105-review",
  kind: "review",
  title: { en: "A Fair Deal", te: "న్యాయమైన బేరం" },
  extras: [
    pick("q1", "If you ___ the stand, I'll take it today.", "stand కూడా కలిపితే ఈ రోజే తీసుకుంటాను.", ["include", "will include", "included"], 0, {
      en: "After if, use the present for a future plan; will goes only in the other half.",
      te: "if తర్వాత రాబోయే పనికి present; will రెండో భాగంలో మాత్రమే వస్తుంది.",
    }),
    pick(
      "q2",
      "I ___ here for eight years, and I've never paid late.",
      "నేను ఇక్కడ ఎనిమిదేళ్ళుగా ఉంటున్నాను, ఎప్పుడూ ఆలస్యంగా కట్టలేదు.",
      ["have lived", "am living", "live"],
      0,
      {
        en: "A time that began in the past and goes on takes have lived; Telugu ఉంటున్నాను tricks us into am living.",
        te: "గతంలో మొదలై ఇంకా సాగుతున్నదానికి have lived; తెలుగు 'ఉంటున్నాను' వల్ల am living అనేస్తాం.",
      },
      "duration",
    ),
    pick(
      "q3",
      "The carpenter ___ 1,800 a square foot for the cupboards.",
      "అల్మారాలకి కార్పెంటర్ చదరపు అడుగుకి 1,800 అడుగుతున్నారు.",
      ["wants", "want", "wanting"],
      0,
      {
        en: "The carpenter is one person, like he or she, so the verb takes s.",
        te: "కార్పెంటర్ ఒక్కరే, he లేదా she లాగా, అందుకే verb కి s.",
      },
      "he-she-s",
    ),
    pick(
      "q4",
      "Thanks, but that ___ still too much for me.",
      "థాంక్స్, కానీ నాకు అది ఇంకా ఎక్కువే.",
      ["is", "are", "has"],
      0,
      {
        en: "That is one price, so it takes is; Telugu ఎక్కువే needs no verb, so people leave it out.",
        te: "that ఒక్క ధర, అందుకే is; తెలుగులో 'ఎక్కువే' కి verb అక్కర్లేదు కాబట్టి వదిలేస్తాం.",
      },
      "be",
    ),
    pick(
      "q5",
      "I ___ the one and a half ton model, not the big one.",
      "నాకు ఒకటిన్నర టన్ model కావాలి, పెద్దది కాదు.",
      ["want", "am wanting", "wanting"],
      0,
      {
        en: "Want is a wish, not an action going on now, so it takes no -ing.",
        te: "want కోరిక, ఇప్పుడు జరుగుతున్న పని కాదు, అందుకే -ing రాదు.",
      },
      "state-ing",
    ),
    pick(
      "q6",
      "Is there ___ guarantee on the new parts?",
      "కొత్త parts కి guarantee ఉందా?",
      ["a", "the", "one"],
      0,
      {
        en: "You ask about one guarantee you have not heard of yet, so use a; Telugu has no word for it.",
        te: "ఇంకా తెలీని ఒక guarantee గురించి అడుగుతున్నారు, అందుకే a; తెలుగులో దీనికి పదం లేదు.",
      },
      "article",
    ),
    pick(
      "q7",
      "Please ___ me the new cost by this evening.",
      "కొత్త ఖర్చు ఈ సాయంత్రం లోపు పంపండి.",
      ["send", "revert", "revert back"],
      0,
      {
        en: "Revert means go back to an old state; to answer someone, use send or get back to.",
        te: "revert అంటే పాత స్థితికి వెళ్ళడం; ఎవరికైనా జవాబు ఇవ్వాలంటే send లేదా get back to వాడండి.",
      },
      "indian-english",
    ),
    {
      id: "story",
      type: "story",
      title: { en: "The Cot and the Stairs", te: "మంచం, మెట్లు" },
      teller: { en: "Narayana", te: "నారాయణ" },
      voice: "b",
      parts: [
        {
          en: "Last month, my old wooden cot finally broke. I had slept on it for thirty years, so I was a little sad. My back needs a good bed, so I went to a big furniture showroom in Rajahmundry.",
          te: "పోయిన నెల నా పాత చెక్క మంచం చివరికి విరిగిపోయింది. ముప్పై ఏళ్ళు దాని మీదే పడుకున్నాను, అందుకే కొంచెం బాధేసింది. నా నడుముకి మంచి మంచం కావాలి, అందుకే రాజమండ్రిలో ఒక పెద్ద ఫర్నిచర్ షోరూమ్‌కి వెళ్ళాను.",
        },
        {
          en: "The salesman, Kumar, showed me a teak cot with a mattress. He said, That's 32,000 rupees. I said, That's more than I expected. What's your best price? He smiled and said, For you, 30,000.",
          te: "సేల్స్‌మన్ కుమార్ గారు నాకు ఒక టేకు మంచం, పరుపుతో సహా చూపించారు. 'దీని ధర 32,000 రూపాయలు' అన్నారు. 'నేను అనుకున్నదానికంటే ఎక్కువే. మీ చివరి ధర ఎంత?' అన్నాను. ఆయన నవ్వి, 'మీకోసం 30,000' అన్నారు.",
        },
        {
          en: "I didn't say yes at once. I told him, I saw a similar cot for less at another shop. I'm not in a hurry. Then I walked towards the door, very slowly.",
          te: "నేను వెంటనే సరే అనలేదు. 'ఇలాంటి మంచమే ఇంకో షాపులో తక్కువకి చూశాను. నాకు తొందరేం లేదు' అని చెప్పాను. తర్వాత చాలా మెల్లగా తలుపు వైపు నడిచాను.",
        },
        {
          en: "Kumar called me back. He said, Okay, 28,000 with the mattress. I said, If you include free delivery, I'll take it today. He thought for a moment and said, It's a deal.",
          te: "కుమార్ గారు నన్ను వెనక్కి పిలిచారు. 'సరే, పరుపుతో కలిపి 28,000' అన్నారు. 'ఫ్రీ డెలివరీ కలిపితే ఈ రోజే తీసుకుంటాను' అన్నాను. ఆయన ఒక్క క్షణం ఆలోచించి, 'బేరం కుదిరింది' అన్నారు.",
        },
        {
          en: "I asked him to write free delivery on the bill. He asked, Why? I always keep my word. I said, I'm sure you do, but I'm getting old, and I forget things! We both laughed, and he wrote it.",
          te: "బిల్లు మీద ఫ్రీ డెలివరీ అని రాయమని అడిగాను. 'ఎందుకండీ? నేను ఇచ్చిన మాట తప్పను' అన్నారు. 'అది నాకు తెలుసు, కానీ నాకు వయసైపోతోంది, మర్చిపోతుంటాను!' అన్నాను. ఇద్దరం నవ్వుకున్నాం, ఆయన రాసిచ్చారు.",
        },
        {
          en: "Two days later, the delivery men came. My flat is on the third floor, and there is no lift. They said, Carrying it up is 500 rupees extra. I just showed them the bill. Free delivery, it said, in Kumar's own hand.",
          te: "రెండు రోజుల తర్వాత డెలివరీ వాళ్ళు వచ్చారు. మా ఫ్లాట్ మూడో ఫ్లోర్‌లో ఉంది, లిఫ్ట్ లేదు. 'పైకి మోసుకెళ్ళడానికి 500 రూపాయలు ఎక్కువ' అన్నారు. నేను బిల్లు చూపించాను, అంతే. కుమార్ గారి చేతిరాతలోనే ఫ్రీ డెలివరీ అని ఉంది.",
        },
        {
          en: "They read it, smiled, and carried the cot up without another word. Now I sleep well every night. My lesson? Be polite, ask for the best price, and always get it in writing.",
          te: "వాళ్ళు అది చదివి, నవ్వి, ఇంకో మాట లేకుండా మంచం పైకి తీసుకెళ్ళారు. ఇప్పుడు రోజూ రాత్రి హాయిగా నిద్రపోతున్నాను. నేను నేర్చుకున్నది? మర్యాదగా ఉండండి, చివరి ధర అడగండి, ఏదైనా రాతలో తీసుకోండి.",
        },
      ],
      questions: [
        {
          prompt: { en: "What is the story about?", te: "ఈ కథ దేని గురించి?" },
          options: ["Getting a good deal on a cot", "Moving to a new flat", "Repairing an old cot"],
          answer: 0,
        },
        {
          prompt: { en: "Why did Narayana walk slowly towards the door?", te: "నారాయణ గారు తలుపు వైపు ఎందుకు మెల్లగా నడిచారు?" },
          options: ["So the salesman would call him back", "Because his back was hurting", "Because he was looking for the lift"],
          answer: 0,
        },
        {
          prompt: { en: "What price did they agree on?", te: "ఏ ధరకి ఒప్పుకున్నారు?" },
          options: ["28,000 with the mattress", "30,000 without the mattress", "32,000 with free delivery"],
          answer: 0,
        },
        {
          prompt: { en: "How did the bill help him?", te: "బిల్లు ఆయనకి ఎలా ఉపయోగపడింది?" },
          options: ["The delivery men didn't charge extra.", "He got the mattress free.", "He got some money back."],
          answer: 0,
        },
      ],
    },
  ],
};
