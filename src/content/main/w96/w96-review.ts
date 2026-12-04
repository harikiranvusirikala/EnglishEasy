import type { Activity, Bi, FixIt, ReviewDay } from "../../types";

/** Week 96, Day 7 (CURRICULUM §6): the automatic review (with a role play from the Conversation Day), a quick round on although, despite, however and therefore, and a story. */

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
  id: "w96-review",
  kind: "review",
  title: { en: "Two Sides of a Choice", te: "ఎంపికలో రెండు వైపులు" },
  extras: [
    pick("q1", "___ the rain, the bus came on time.", "వర్షం ఉన్నా, బస్సు టైమ్‌కి వచ్చింది.", ["Despite", "Although", "However"], 0, {
      en: "The rain is a noun, not a full sentence, so it needs despite.",
      te: "the rain ఒక noun, పూర్తి వాక్యం కాదు; అందుకే despite.",
    }),
    pick(
      "q2",
      "___ the bus was late, we reached the station in time.",
      "బస్సు ఆలస్యమైనా, మేము టైమ్‌కి స్టేషన్ చేరుకున్నాం.",
      ["Although", "Despite", "In spite of"],
      0,
      {
        en: "The bus was late has its own verb, so use although, not despite.",
        te: "The bus was late లో సొంత verb ఉంది, అందుకే although, despite కాదు.",
      },
    ),
    pick(
      "q3",
      "The flat is lovely. ___, it's on the fifth floor with no lift.",
      "ఫ్లాట్ చాలా బాగుంది. అయితే, అది ఐదో ఫ్లోర్‌లో ఉంది, lift లేదు.",
      ["However", "Therefore", "Despite"],
      0,
      {
        en: "No lift is a problem with a lovely flat, so the new sentence starts with however.",
        te: "అంత బాగున్న ఫ్లాట్‌కి lift లేకపోవడం సమస్య, అందుకే కొత్త వాక్యం however తో మొదలవుతుంది.",
      },
    ),
    pick(
      "q4",
      "My knees hurt on the stairs; ___, I need a flat with a lift.",
      "మెట్లు ఎక్కితే మోకాళ్ళు నొప్పి; అందుకే lift ఉన్న ఫ్లాట్ కావాలి.",
      ["therefore", "however", "although"],
      0,
      {
        en: "Needing a lift is the result of the knee pain, so use therefore, like Telugu అందుకే.",
        te: "lift కావాలనేది మోకాళ్ళ నొప్పి వల్ల వచ్చిన ఫలితం, అందుకే therefore, తెలుగు 'అందుకే' లాగా.",
      },
    ),
    pick(
      "q5",
      "In spite ___ the noise, I like living in the city.",
      "గోల ఉన్నా, నాకు సిటీలో ఉండటం ఇష్టం.",
      ["of", "to", "for"],
      0,
      {
        en: "In spite always keeps of before the noun; despite is the one without it.",
        te: "in spite తర్వాత noun ముందు ఎప్పుడూ of ఉంటుంది; of లేనిది despite.",
      },
      "preposition",
    ),
    pick(
      "q6",
      "You didn't sell your village house, did you? ___, I didn't. I rented it out.",
      "మీరు ఊరి ఇల్లు అమ్మలేదు కదా? లేదు, అమ్మలేదు. అద్దెకి ఇచ్చాను.",
      ["No", "Yes", "Not"],
      0,
      {
        en: "You did not sell it, so start with No; Telugu అవును, అమ్మలేదు makes us say Yes.",
        te: "మీరు అమ్మలేదు, అందుకే No తో మొదలుపెట్టాలి; తెలుగు 'అవును, అమ్మలేదు' వల్ల Yes అనేస్తాం.",
      },
      "negative-answer",
    ),
    pick(
      "q7",
      "Where ___ you live if you had the choice?",
      "మీకు అవకాశం ఉంటే, ఎక్కడ ఉంటారు?",
      ["would", "will", "do"],
      0,
      {
        en: "An imagined choice with had takes would, and would comes before you in a question.",
        te: "had తో ఊహించిన విషయానికి would వస్తుంది; ప్రశ్నలో would, you కంటే ముందు ఉంటుంది.",
      },
      "question",
    ),
    {
      id: "story",
      type: "story",
      title: { en: "Back to Kondapalli", te: "మళ్ళీ కొండపల్లికి" },
      teller: { en: "Ramesh", te: "రమేష్" },
      voice: "b",
      parts: [
        {
          en: "When I retired from my bank job in Hyderabad, I had one dream. I wanted to go back to my village, Kondapalli. It's near Vijayawada, and it's famous for its wooden toys.",
          te: "హైదరాబాద్‌లో బ్యాంక్ ఉద్యోగం నుంచి రిటైర్ అయినప్పుడు నాకు ఒకటే కల. మా ఊరు కొండపల్లికి తిరిగి వెళ్ళాలని. అది విజయవాడ దగ్గర ఉంది, చెక్క బొమ్మలకి పేరుపొందింది.",
        },
        {
          en: "My friends in Hyderabad were surprised. Although they were happy for me, they asked many questions. What about hospitals? What about buses? Won't you be lonely?",
          te: "హైదరాబాద్‌లో నా స్నేహితులు ఆశ్చర్యపోయారు. నా కోసం సంతోషపడినా, చాలా ప్రశ్నలు అడిగారు. ఆసుపత్రుల సంగతేంటి? బస్సుల సంగతేంటి? ఒంటరిగా అనిపించదా?",
        },
        {
          en: "Despite their worries, I moved back in two thousand twenty. The first months were wonderful. The air was fresh, and I woke up to birds every morning.",
          te: "వాళ్ళ భయాలు ఉన్నా, రెండు వేల ఇరవైలో ఊరికి వెళ్ళిపోయాను. మొదటి నెలలు అద్భుతంగా గడిచాయి. గాలి స్వచ్ఛంగా ఉండేది, రోజూ పొద్దున పక్షుల కూతలతో లేచేవాడిని.",
        },
        {
          en: "However, village life was not always easy. The nearest big hospital was an hour away. Buses came only four times a day.",
          te: "అయితే, పల్లెటూరి జీవితం ఎప్పుడూ సులువుగా లేదు. దగ్గర్లో ఉన్న పెద్ద ఆసుపత్రి గంట దూరం. బస్సులు రోజుకి నాలుగు సార్లే వచ్చేవి.",
        },
        {
          en: "Then one night, my neighbour Prasad had chest pain. There was no ambulance nearby. Therefore, I drove him to Vijayawada in my old car. Luckily, the doctors said he was fine.",
          te: "ఒక రోజు రాత్రి పక్కింటి ప్రసాద్ గారికి ఛాతీ నొప్పి వచ్చింది. దగ్గర్లో ambulance లేదు. అందుకే నా పాత కారులో ఆయన్ని విజయవాడ తీసుకెళ్ళాను. అదృష్టం కొద్దీ, ఆయనకి ఏమీ లేదని doctors చెప్పారు.",
        },
        {
          en: "That night, I thought about it for a long time. I loved the village. Even so, I was getting older, and I needed doctors close by.",
          te: "ఆ రాత్రి చాలా సేపు ఆలోచించాను. నాకు ఊరంటే చాలా ఇష్టం. అయినా కూడా, నా వయసు పెరుగుతోంది, doctors దగ్గర్లో ఉండాలి.",
        },
        {
          en: "So now I live in a small flat in Vijayawada, near a good hospital. Every weekend, I take the bus to Kondapalli. I have the best of both worlds.",
          te: "అందుకే ఇప్పుడు విజయవాడలో ఒక మంచి ఆసుపత్రి దగ్గర చిన్న ఫ్లాట్‌లో ఉంటున్నాను. ప్రతి వారాంతం బస్సులో కొండపల్లి వెళ్తాను. రెండు వైపుల మంచీ నాకు దొరికింది.",
        },
      ],
      questions: [
        {
          prompt: { en: "What is the story about?", te: "ఈ కథ దేని గురించి?" },
          options: ["A man choosing between village and city", "A trip to buy wooden toys", "A new bank job in Hyderabad"],
          answer: 0,
        },
        {
          prompt: { en: "What is Kondapalli famous for?", te: "కొండపల్లి దేనికి పేరుపొందింది?" },
          options: ["Its wooden toys", "Its big hospital", "Its fresh fish"],
          answer: 0,
        },
        {
          prompt: { en: "Why did Ramesh drive to Vijayawada one night?", te: "ఒక రాత్రి రమేష్ గారు విజయవాడకి ఎందుకు కారు నడిపారు?" },
          options: ["His neighbour had chest pain", "He missed the last bus", "He wanted to see a film"],
          answer: 0,
        },
        {
          prompt: { en: "Where does Ramesh live now?", te: "రమేష్ గారు ఇప్పుడు ఎక్కడ ఉంటున్నారు?" },
          options: ["In a flat in Vijayawada", "In his village house", "In Hyderabad"],
          answer: 0,
        },
      ],
    },
  ],
};
