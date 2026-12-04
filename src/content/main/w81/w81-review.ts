import type { Activity, Bi, FixIt, ReviewDay } from "../../types";

/** Week 81, Day 7 (CURRICULUM §6): the automatic review (with a role play from the Conversation Day), a quick round on these days, news and since or for, and a story. */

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
  id: "w81-review",
  kind: "review",
  title: { en: "Old Friends, New News", te: "పాత స్నేహాలు, కొత్త విశేషాలు" },
  extras: [
    pick(
      "q1",
      "I ___ Mary since our college days.",
      "కాలేజీ రోజుల నుంచి మేరీ గారు నాకు తెలుసు.",
      ["have known", "am knowing", "know"],
      0,
      {
        en: "Know is a state, and since reaches up to now, so it takes have known.",
        te: "know ఒక స్థితి; since ఇప్పటి వరకు వస్తుంది, అందుకే have known.",
      },
      "state-ing",
    ),
    pick(
      "q2",
      "How long ___ you been living in Guntur?",
      "గుంటూరులో ఎన్నాళ్ళుగా ఉంటున్నారు?",
      ["have", "are", "did"],
      0,
      {
        en: "Time from the past up to now uses have been, so the question starts with have.",
        te: "గతం నుంచి ఇప్పటి వరకు ఉన్న కాలానికి have been; అందుకే ప్రశ్నలో have.",
      },
      "duration",
    ),
    pick(
      "q3",
      "These days, my friend Rani ___ learning the veena.",
      "ఈ మధ్య మా స్నేహితురాలు రాణి గారు వీణ నేర్చుకుంటున్నారు.",
      ["is", "has", "does"],
      0,
      {
        en: "An -ing verb needs am, is or are in front; one person takes is.",
        te: "-ing ఉన్న verb ముందు am, is, are కావాలి; ఒక్కరైతే is.",
      },
      "be",
    ),
    pick(
      "q4",
      "Gopal ___ a small shop near the bus stand.",
      "బస్ స్టాండ్ దగ్గర గోపాల్ గారికి ఒక చిన్న షాప్ ఉంది.",
      ["owns", "own", "is owning"],
      0,
      {
        en: "Own is a state, so no -ing, and one person adds s to the verb.",
        te: "own ఒక స్థితి, -ing రాదు; ఒక్కరైతే verb కి s.",
      },
      "he-she-s",
    ),
    pick(
      "q5",
      "Sarala is ___ old friend of mine.",
      "సరళ గారు నా పాత స్నేహితురాలు.",
      ["an", "a", "the"],
      0,
      {
        en: "Old starts with a vowel sound, so use an; she is one of several friends, so not the.",
        te: "old అచ్చు శబ్దంతో మొదలవుతుంది, అందుకే an; ఆవిడ చాలామంది స్నేహితుల్లో ఒకరు, అందుకే the రాదు.",
      },
      "article",
    ),
    pick(
      "q6",
      "I was ___, so I missed the reunion.",
      "నేను ఊళ్ళో లేను, అందుకే రీయూనియన్‌కి రాలేకపోయాను.",
      ["out of town", "out of station", "out from town"],
      0,
      {
        en: "Out of station is Indian office English; everyone understands out of town.",
        te: "out of station మన ఆఫీసుల ఇంగ్లీష్; out of town అందరికీ అర్థమవుతుంది.",
      },
      "indian-english",
    ),
    {
      id: "story",
      type: "story",
      title: { en: "A Call from an Old Friend", te: "పాత స్నేహితురాలి ఫోన్" },
      teller: { en: "Usha", te: "ఉష" },
      voice: "a",
      parts: [
        {
          en: "I live in Karimnagar, and I've been living here for thirty years. Every morning, I water my plants and read the newspaper. Last Tuesday, my phone rang. It was an unknown number.",
          te: "నేను కరీంనగర్‌లో ఉంటాను; ముప్పై ఏళ్ళుగా ఇక్కడే ఉంటున్నాను. రోజూ పొద్దున మొక్కలకి నీళ్ళు పోసి, పేపర్ చదువుతాను. పోయిన మంగళవారం నా ఫోన్ మోగింది. అది తెలియని నంబర్.",
        },
        {
          en: "These days I'm careful with unknown numbers. So I said, Hello, who is this, please? A woman laughed. She said, Usha, it's me, Grace! We sat on the same bench in school!",
          te: "ఈ మధ్య తెలియని నంబర్లతో జాగ్రత్తగా ఉంటున్నాను. అందుకే, 'హలో, ఎవరండీ?' అన్నాను. ఒకావిడ నవ్వారు. 'ఉషా, నేనే, గ్రేస్‌ని! స్కూల్‌లో మనం ఒకే బెంచ్ మీద కూర్చునేవాళ్ళం!' అన్నారు.",
        },
        {
          en: "I couldn't believe it. I last saw Grace in nineteen seventy-nine, after our tenth class exams. Her family moved to Chennai, and we lost touch.",
          te: "నేను నమ్మలేకపోయాను. గ్రేస్‌ని చివరిసారి 1979 లో, పదో తరగతి పరీక్షల తర్వాత చూశాను. వాళ్ళ కుటుంబం చెన్నైకి వెళ్ళిపోయింది, మాకు కాంటాక్ట్ పోయింది.",
        },
        {
          en: "Grace told me her news. She has retired from a bank in Chennai. Now she lives in Hyderabad, near her brother. These days she is busy with painting classes.",
          te: "గ్రేస్ తన విశేషాలు చెప్పారు. చెన్నైలో ఒక బ్యాంక్ నుంచి రిటైర్ అయ్యారు. ఇప్పుడు హైదరాబాద్‌లో వాళ్ళ తమ్ముడి దగ్గర్లో ఉంటున్నారు. ఈ మధ్య పెయింటింగ్ క్లాసులతో బిజీగా ఉన్నారు.",
        },
        {
          en: "Then she asked, What about you? I told her I go to a yoga class three days a week. I also help at the library near our temple. She said, You haven't changed at all!",
          te: "తర్వాత 'మరి మీ సంగతి?' అని అడిగారు. వారానికి మూడు రోజులు యోగా క్లాస్‌కి వెళ్తానని చెప్పాను. మా గుడి దగ్గర లైబ్రరీలో సాయం కూడా చేస్తాను. 'మీరు ఏమాత్రం మారలేదు!' అన్నారు.",
        },
        {
          en: "We talked for one whole hour. She got my number from our school's WhatsApp group. Next month, she is coming to Karimnagar for a wedding.",
          te: "ఇద్దరం ఒక గంటంతా మాట్లాడుకున్నాం. మా స్కూల్ WhatsApp గ్రూప్ నుంచి ఆవిడకి నా నంబర్ దొరికింది. వచ్చే నెల ఒక పెళ్ళి కోసం కరీంనగర్ వస్తున్నారు.",
        },
        {
          en: "So these days I'm cleaning my guest room, and I'm making her favourite sweets. Some friends are like old trees. The years go by, but the roots stay strong.",
          te: "అందుకే ఈ మధ్య గెస్ట్ రూమ్ శుభ్రం చేస్తున్నాను, ఆవిడకి ఇష్టమైన స్వీట్లు చేస్తున్నాను. కొందరు స్నేహితులు పాత చెట్ల లాంటివాళ్ళు. ఏళ్ళు గడిచిపోతాయి, కానీ వేళ్ళు గట్టిగానే ఉంటాయి.",
        },
      ],
      questions: [
        {
          prompt: { en: "What is the story about?", te: "ఈ కథ దేని గురించి?" },
          options: ["An old friend calling after many years", "A scam call from an unknown number", "A wedding in Karimnagar"],
          answer: 0,
        },
        {
          prompt: { en: "Where does Grace live now?", te: "గ్రేస్ గారు ఇప్పుడు ఎక్కడ ఉంటున్నారు?" },
          options: ["In Hyderabad", "In Chennai", "In Karimnagar"],
          answer: 0,
        },
        {
          prompt: { en: "How did Grace get Usha's number?", te: "ఉష గారి నంబర్ గ్రేస్ గారికి ఎలా దొరికింది?" },
          options: ["From the school's WhatsApp group", "From her brother", "From the library"],
          answer: 0,
        },
        {
          prompt: { en: "Why is Grace coming to Karimnagar next month?", te: "గ్రేస్ గారు వచ్చే నెల కరీంనగర్‌కి ఎందుకు వస్తున్నారు?" },
          options: ["For a wedding", "For a yoga class", "For the school jubilee"],
          answer: 0,
        },
      ],
    },
  ],
};
