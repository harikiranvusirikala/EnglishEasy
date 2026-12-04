import type { Activity, Bi, FixIt, ReviewDay } from "../../types";

/** Week 99, Day 7 (CURRICULUM §6): the automatic review (with a role play from the Conversation Day), a quick been, went, best and worth round, and a story. */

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
  id: "w99-review",
  kind: "review",
  title: { en: "Trips to Remember", te: "గుర్తుండిపోయే ప్రయాణాలు" },
  extras: [
    pick("q1", "I've ___ to Hampi twice.", "నేను హంపికి రెండుసార్లు వెళ్ళాను.", ["been", "went", "go"], 0, {
      en: "After I've, use the third form, and for visits that form is been.",
      te: "I've తర్వాత third form వస్తుంది; వెళ్ళి వచ్చిన ప్రయాణాలకి అది been.",
    }),
    pick("q2", "I ___ to Srisailam last year with my cousins.", "పోయిన సంవత్సరం మా కజిన్స్‌తో శ్రీశైలం వెళ్ళాను.", ["went", "have been", "have gone"], 0, {
      en: "Last year is a finished time, so use the past went, not have been.",
      te: "last year అయిపోయిన టైమ్, అందుకే have been కాదు, past went.",
    }),
    pick(
      "q3",
      "It was ___ best trip I've ever had.",
      "ఇప్పటివరకు నేను చేసిన ట్రిప్పుల్లో అదే బెస్ట్.",
      ["the", "a", "most"],
      0,
      {
        en: "Best is the top one of all, so it always takes the; Telugu has no such word.",
        te: "best అంటే అన్నిటికంటే పైది, అందుకే ముందు the తప్పనిసరి; తెలుగులో అలాంటి పదం లేదు.",
      },
      "article",
    ),
    pick("q4", "It's worth ___ the early bus to Araku.", "అరకుకి పొద్దుటి బస్సులో వెళ్ళడం విలువైనదే.", ["taking", "to take", "take"], 0, {
      en: "Worth is always followed by an -ing word, never by to or the plain verb.",
      te: "worth తర్వాత ఎప్పుడూ -ing పదమే; to గానీ, మామూలు verb గానీ రావు.",
    }),
    pick(
      "q5",
      "I ___ known Prasad since our trip to Kashi.",
      "మా కాశీ ట్రిప్ నుంచి నాకు ప్రసాద్ గారు తెలుసు.",
      ["have", "am", "was"],
      0,
      {
        en: "With since, the knowing runs up to now, so use have known; Telugu తెలుసు stays in the present.",
        te: "since ఉంటే అప్పటి నుంచి ఇప్పటి వరకు; అందుకే have known. తెలుగులో 'తెలుసు' present లోనే ఉంటుంది.",
      },
      "duration",
    ),
    pick(
      "q6",
      "Our guide in Hampi ___ Telugu very well.",
      "హంపిలో మా guide గారు తెలుగు చాలా బాగా మాట్లాడతారు.",
      ["speaks", "speak", "speaking"],
      0,
      {
        en: "One guide is like he or she, so the verb takes s; an -ing word alone is not a verb.",
        te: "ఒక్క guide (he, she లాగా), అందుకే verb కి s; -ing పదం ఒక్కటే పూర్తి verb కాదు.",
      },
      "he-she-s",
    ),
    {
      id: "story",
      type: "story",
      title: { en: "The Grand Canyon of Andhra", te: "ఆంధ్రా గ్రాండ్ కాన్యన్" },
      teller: { en: "Jyothi", te: "జ్యోతి" },
      voice: "a",
      parts: [
        {
          en: "I've travelled to many places in my life. But Gandikota is the most amazing place I've ever seen. It's in Kadapa district, in Andhra Pradesh. Last December, I went there with my cousin Gopal and two old friends.",
          te: "నా జీవితంలో చాలా చోట్లకి వెళ్ళాను. కానీ నేను ఇప్పటివరకు చూసిన వాటిలో గండికోట అన్నిటికంటే అద్భుతమైనది. అది ఆంధ్రప్రదేశ్‌లో కడప జిల్లాలో ఉంది. పోయిన డిసెంబర్‌లో మా కజిన్ గోపాల్‌తో, ఇద్దరు పాత స్నేహితులతో కలిసి అక్కడికి వెళ్ళాను.",
        },
        {
          en: "People call it the Grand Canyon of India. The Penna river runs deep down between tall red rocks. There's also an old fort on top of the hill.",
          te: "దాన్ని ఇండియా గ్రాండ్ కాన్యన్ అంటారు. ఎత్తైన ఎర్రటి రాళ్ళ మధ్య చాలా లోతులో పెన్నా నది ప్రవహిస్తుంది. కొండ పైన ఒక పాత కోట కూడా ఉంది.",
        },
        {
          en: "The worst part was the journey. Our bus broke down on the way, and we waited three hours in the sun. Worse, we had finished all our water by noon.",
          te: "అసలు ఇబ్బంది ప్రయాణమే. దారిలో మా బస్సు ఆగిపోయింది, మూడు గంటలు ఎండలో ఎదురుచూశాం. పైగా, మధ్యాహ్నానికల్లా మా దగ్గర నీళ్ళన్నీ అయిపోయాయి.",
        },
        {
          en: "Then a kind farmer saw us by the road. He brought us a pot of water and some guavas from his field. We had never been so happy to see a stranger!",
          te: "అప్పుడు ఒక మంచి రైతు గారు రోడ్డు పక్కన మమ్మల్ని చూశారు. ఆయన ఒక కుండ నీళ్ళు, తన పొలంలోని జామపళ్ళు తెచ్చి ఇచ్చారు. తెలియని మనిషిని చూసి మేము ఎప్పుడూ అంత సంతోషపడలేదు!",
        },
        {
          en: "The farmer also called a mechanic from his village. In an hour, the bus was ready again. We wanted to pay him, but he only smiled and said, Have a safe journey.",
          te: "ఆ రైతు గారు తమ ఊరి నుంచి ఒక mechanic ని కూడా పిలిపించారు. గంటలో బస్సు మళ్ళీ బయలుదేరడానికి రెడీ అయింది. ఆయనకి డబ్బులు ఇవ్వాలనుకున్నాం, కానీ ఆయన నవ్వి, 'జాగ్రత్తగా వెళ్ళండి' అన్నారు, అంతే.",
        },
        {
          en: "We reached Gandikota in the evening and stayed in a small guest house. Early the next morning, we walked to the edge of the rocks. The sunrise over the river was breathtaking. It was the highlight of the trip.",
          te: "సాయంత్రానికి గండికోట చేరి, ఒక చిన్న గెస్ట్‌హౌస్‌లో ఉన్నాం. మర్నాడు పొద్దున్నే రాళ్ళ అంచు వరకు నడిచాం. నది మీద సూర్యోదయం చూపు తిప్పుకోలేనంత అందంగా ఉంది. ట్రిప్ మొత్తంలో అదే బాగా నచ్చింది.",
        },
        {
          en: "If you go to Gandikota, it's worth staying a night, so you can see the sunrise. Carry plenty of water, and go in winter, not in summer. And if a kind stranger helps you, don't forget to say thank you!",
          te: "మీరు గండికోట వెళ్తే, సూర్యోదయం చూడటానికి ఒక రాత్రి ఉండటం విలువైనదే. నీళ్ళు ఎక్కువగా తీసుకెళ్ళండి, వేసవిలో కాదు, చలికాలంలో వెళ్ళండి. ఎవరైనా తెలియనివాళ్ళు సాయం చేస్తే, థాంక్స్ చెప్పడం మర్చిపోకండి!",
        },
      ],
      questions: [
        {
          prompt: { en: "What is the story about?", te: "ఈ కథ దేని గురించి?" },
          options: ["A trip to Gandikota, and a problem on the way", "A farmer's life near Kadapa", "A visit to an old fort in Hyderabad"],
          answer: 0,
        },
        {
          prompt: { en: "What was the worst part of the trip?", te: "ట్రిప్‌లో అసలు ఇబ్బంది ఏంటి?" },
          options: ["The bus broke down on the way.", "The guest house was dirty.", "It rained all day."],
          answer: 0,
        },
        {
          prompt: { en: "What did the farmer bring them?", te: "రైతు గారు వాళ్ళకి ఏం తెచ్చి ఇచ్చారు?" },
          options: ["Water and guavas", "Tea and biscuits", "Rice and curd"],
          answer: 0,
        },
        {
          prompt: { en: "What was the highlight of the trip?", te: "ట్రిప్ మొత్తంలో బాగా నచ్చింది ఏంటి?" },
          options: ["The sunrise over the river", "The fort at night", "The bus journey"],
          answer: 0,
        },
      ],
    },
  ],
};
