import type { Activity, Bi, FixIt, ReviewDay } from "../../types";

/** Week 82, Day 7 (CURRICULUM §6): the automatic review (with a role play from the Conversation Day), a quick had and reach round, and a story. */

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
  id: "w82-review",
  kind: "review",
  title: { en: "Already Gone!", te: "అప్పటికే వెళ్లిపోయింది!" },
  extras: [
    pick("q1", "When I reached the bus stand, the bus ___ already left.", "నేను బస్ స్టాండ్ చేరేసరికి బస్సు అప్పటికే వెళ్లిపోయింది.", ["had", "has", "is"], 0, {
      en: "Leaving came before reaching, and the story is past, so use had.",
      te: "చేరడం కంటే ముందే బస్సు వెళ్ళింది, కథ గతంలోది; అందుకే had.",
    }),
    pick("q2", "I realised I had ___ my glasses at home.", "కళ్ళద్దాలు ఇంట్లోనే వదిలేశానని అప్పుడు అర్థమైంది.", ["left", "leave", "leaving"], 0, {
      en: "After had, use the past form, like left, never the plain verb.",
      te: "had తర్వాత left లాంటి form వస్తుంది; plain verb రాదు.",
    }),
    pick(
      "q3",
      "We ___ Rajahmundry at six in the morning.",
      "పొద్దున ఆరింటికి రాజమండ్రి చేరాం.",
      ["reached", "reached to", "arrived"],
      0,
      {
        en: "Reach takes no to, and arrive needs in before a town; Telugu రాజమండ్రికి makes us add to.",
        te: "reach తర్వాత to రాదు, arrive తర్వాత ఊరి ముందు in కావాలి; తెలుగులో 'రాజమండ్రికి' అంటాం కాబట్టి to చేర్చేస్తాం.",
      },
      "preposition",
    ),
    pick(
      "q4",
      "___ you booked a lower berth before the trip?",
      "ప్రయాణానికి ముందే లోయర్ బెర్త్ బుక్ చేశారా?",
      ["Had", "Did", "Was"],
      0,
      {
        en: "With booked, the question starts with had; did needs book, and was does not fit.",
        te: "booked ఉంటే ప్రశ్న had తో మొదలవుతుంది; did తో అయితే book రావాలి, was సరిపోదు.",
      },
      "question",
    ),
    pick(
      "q5",
      "You hadn't eaten, had you? ___, I hadn't. I was too busy.",
      "మీరు తినలేదు కదా? లేదు, తినలేదు. చాలా పని ఉంది.",
      ["No", "Yes", "Not"],
      0,
      {
        en: "You did not eat, so start with No; Telugu అవును makes people say Yes.",
        te: "మీరు తినలేదు, అందుకే No తో మొదలుపెట్టాలి; తెలుగు 'అవును' వల్ల Yes అనేస్తాం.",
      },
      "negative-answer",
    ),
    pick(
      "q6",
      "The night bus was three ___ late.",
      "నైట్ బస్సు మూడు గంటలు ఆలస్యంగా వచ్చింది.",
      ["hours", "hour", "hour's"],
      0,
      {
        en: "After three, use the plural with s; Telugu గంటలు is plural too.",
        te: "three తర్వాత s తో plural; తెలుగులో కూడా 'గంటలు' అంటాం.",
      },
      "plural",
    ),
    {
      id: "story",
      type: "story",
      title: { en: "The Wedding I Almost Missed", te: "దాదాపు మిస్ అయిన పెళ్ళి" },
      teller: { en: "Narayana", te: "నారాయణ" },
      voice: "b",
      parts: [
        {
          en: "Last year, my old friend Gopal invited me to his son's wedding in Karimnagar. I had known Gopal since our school days, so I couldn't miss it. I booked a train ticket from Nellore two months before the wedding.",
          te: "పోయిన సంవత్సరం నా పాత స్నేహితుడు గోపాల్ గారు వాళ్ళ అబ్బాయి పెళ్ళికి కరీంనగర్ రమ్మని పిలిచారు. స్కూల్ రోజుల నుంచి గోపాల్ గారు నాకు తెలుసు, అందుకే ఆ పెళ్ళికి తప్పకుండా వెళ్ళాలి అనుకున్నాను. పెళ్ళికి రెండు నెలల ముందే నెల్లూరు నుంచి రైలు టికెట్ బుక్ చేశాను.",
        },
        {
          en: "On the day of the journey, I left home early. But halfway to the station, I realised I had left my phone on the dining table. So I went back home to get it.",
          te: "ప్రయాణం రోజు పొద్దున్నే ఇంట్లో నుంచి బయలుదేరాను. కానీ స్టేషన్‌కి సగం దారిలో, ఫోన్ డైనింగ్ టేబుల్ మీదే వదిలేశానని గుర్తొచ్చింది. అందుకే అది తెచ్చుకోవడానికి మళ్ళీ ఇంటికి వెళ్ళాను.",
        },
        {
          en: "By the time I reached the station, the train had already left. I stood on the platform with my bag, and I didn't know what to do. Then a kind porter told me about a night bus to Hyderabad.",
          te: "నేను స్టేషన్ చేరేసరికి రైలు అప్పటికే వెళ్లిపోయింది. బ్యాగ్ పట్టుకుని ప్లాట్‌ఫాం మీద నిలబడ్డాను, ఏం చేయాలో తెలీలేదు. అప్పుడు ఒక మంచి కూలీ హైదరాబాద్ వెళ్ళే నైట్ బస్సు గురించి చెప్పారు.",
        },
        {
          en: "I bought a ticket and boarded the bus at nine. I hadn't eaten anything since lunch, so I bought two samosas at the bus stand. Soon after we started, I dozed off.",
          te: "టికెట్ కొని తొమ్మిదింటికి బస్సు ఎక్కాను. మధ్యాహ్నం భోజనం తర్వాత ఏమీ తినలేదు, అందుకే బస్ స్టాండ్‌లో రెండు సమోసాలు కొన్నాను. బస్సు బయలుదేరిన కాసేపటికే కునుకు పట్టేసింది.",
        },
        {
          en: "When I woke up, the bus wasn't moving. A truck had broken down on the highway, and there was a long traffic jam. We waited for two hours in the dark.",
          te: "నిద్ర లేచేసరికి బస్సు కదలట్లేదు. హైవే మీద ఒక లారీ ఆగిపోయింది, పెద్ద ట్రాఫిక్ జామ్ అయింది. చీకట్లో రెండు గంటలు ఎదురుచూశాం.",
        },
        {
          en: "At last, we reached Hyderabad at dawn. I took another bus to Karimnagar and reached the wedding hall at eleven. By then, the main ceremony had finished, but lunch hadn't started yet.",
          te: "చివరికి తెల్లవారుజామున హైదరాబాద్ చేరాం. ఇంకో బస్సులో కరీంనగర్ వెళ్ళి పదకొండింటికి కళ్యాణ మండపం చేరాను. అప్పటికి ముఖ్యమైన తంతు అయిపోయింది, కానీ భోజనాలు ఇంకా మొదలవలేదు.",
        },
        {
          en: "Gopal laughed when he saw me. He said, You're late, but you're here! We had a big lunch together, and I told everyone my story. Now, I check my bag twice before I leave home.",
          te: "నన్ను చూసి గోపాల్ గారు నవ్వారు. 'ఆలస్యమైనా వచ్చేశారు!' అన్నారు. ఇద్దరం కలిసి కడుపునిండా భోజనం చేశాం, నా కథ అందరికీ చెప్పాను. ఇప్పుడు ఇంట్లో నుంచి బయలుదేరే ముందు బ్యాగ్ రెండుసార్లు చూసుకుంటాను.",
        },
      ],
      questions: [
        {
          prompt: { en: "What is the story about?", te: "ఈ కథ దేని గురించి?" },
          options: ["A long, difficult journey to a wedding", "A trip to Hyderabad for a new job", "Buying a new phone"],
          answer: 0,
        },
        {
          prompt: { en: "Why did Narayana go back home?", te: "నారాయణ గారు మళ్ళీ ఇంటికి ఎందుకు వెళ్ళారు?" },
          options: ["He had left his phone at home.", "He had forgotten his ticket.", "He hadn't locked the door."],
          answer: 0,
        },
        {
          prompt: { en: "Why did the bus stop on the highway?", te: "హైవే మీద బస్సు ఎందుకు ఆగిపోయింది?" },
          options: ["A truck had broken down.", "The bus had a puncture.", "The driver was tired."],
          answer: 0,
        },
        {
          prompt: { en: "What had finished when he reached the wedding hall?", te: "ఆయన కళ్యాణ మండపం చేరేసరికి ఏం అయిపోయింది?" },
          options: ["The main ceremony", "The lunch", "The music"],
          answer: 0,
        },
      ],
    },
  ],
};
