import type { Activity, Bi, FixIt, ReviewDay } from "../../types";

/** Week 95, Day 7 (CURRICULUM §6): the automatic review (with a role play from the Conversation Day), a quick news-talk round, and a story. */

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
  id: "w95-review",
  kind: "review",
  title: { en: "News and Views", te: "వార్తలు, అభిప్రాయాలు" },
  extras: [
    pick(
      "q1",
      "Let's ___ the news after the meeting.",
      "మీటింగ్ తర్వాత ఆ వార్త గురించి మాట్లాడుకుందాం.",
      ["discuss", "discuss about", "discussing about"],
      0,
      {
        en: "Discuss already has about inside it, so nothing comes between discuss and what you talk about.",
        te: "discuss లోనే 'గురించి' ఉంది, అందుకే discuss తర్వాత నేరుగా విషయం వస్తుంది, about రాదు.",
      },
      "preposition",
    ),
    pick("q2", "Prices have gone up. ___ the other hand, the market is cleaner.", "ధరలు పెరిగాయి. మరోవైపు, మార్కెట్ శుభ్రంగా ఉంది.", ["On", "In", "At"], 0, {
      en: "This phrase is fixed and always starts with on, never with in or at.",
      te: "ఈ మాట మారదు; ఎప్పుడూ on తోనే మొదలవుతుంది, in, at తో కాదు.",
    }),
    pick(
      "q3",
      "Most people ___ the roads have improved.",
      "రోడ్లు బాగుపడ్డాయని చాలామంది ఒప్పుకుంటున్నారు.",
      ["agree", "agrees", "are agreeing"],
      0,
      {
        en: "People is more than one, so no s, and agree is a state, so no -ing either.",
        te: "people ఒకరికంటే ఎక్కువ, అందుకే s రాదు; agree ఒక స్థితి, అందుకే -ing కూడా రాదు.",
      },
      "state-ing",
    ),
    pick(
      "q4",
      "My neighbour ___ the new bus stand is too noisy.",
      "కొత్త బస్ స్టాండ్ మరీ గోలగా ఉందని మా పక్కింటివారు అంటున్నారు.",
      ["says", "say", "saying"],
      0,
      {
        en: "One neighbour, like he or she, takes says with s; Telugu verbs have no such change.",
        te: "ఒక్క పక్కింటివారు (he, she లాగా), అందుకే says, s తో; తెలుగు verb ఇలా మారదు.",
      },
      "he-she-s",
    ),
    pick(
      "q5",
      "Where ___ you read that news?",
      "ఆ వార్త మీరు ఎక్కడ చదివారు?",
      ["did", "were", "are"],
      0,
      {
        en: "Read is an action in the past, so the question needs did after where.",
        te: "read గతంలో జరిగిన action, అందుకే where తర్వాత did కావాలి.",
      },
      "question",
    ),
    pick(
      "q6",
      "The water problem ___ going on for two weeks.",
      "రెండు వారాలుగా నీళ్ళ సమస్య కొనసాగుతోంది.",
      ["has been", "is", "are"],
      0,
      {
        en: "For two weeks runs up to now, so English uses has been; Telugu keeps the present here.",
        te: "రెండు వారాలుగా అంటే ఇప్పటిదాకా, అందుకే has been; తెలుగులో ఇక్కడ ప్రస్తుత కాలమే వాడతాం.",
      },
      "duration",
    ),
    {
      id: "story",
      type: "story",
      title: { en: "The Water Rumour", te: "నీళ్ళ పుకారు" },
      teller: { en: "Ramesh", te: "రమేష్" },
      voice: "b",
      parts: [
        {
          en: "Last month, a message came to our colony WhatsApp group early in the morning. It said there would be no water in our area for a whole week. Within an hour, everyone was talking about it.",
          te: "పోయిన నెల ఒక రోజు పొద్దున్నే మా కాలనీ WhatsApp గ్రూప్‌కి ఒక మెసేజ్ వచ్చింది. మా ప్రాంతంలో వారం రోజులు నీళ్ళు రావని అందులో ఉంది. గంటలోనే అందరూ దాని గురించే మాట్లాడుకోవడం మొదలుపెట్టారు.",
        },
        {
          en: "People started to panic. Some people filled every bucket and pot in the house. Others went to the shop and bought big water cans. My neighbour Swapna even put off a trip to Tirupati.",
          te: "జనం కంగారు పడిపోయారు. కొంతమంది ఇంట్లో ఉన్న బకెట్లూ, బిందెలూ అన్నీ నింపేశారు. ఇంకొంతమంది షాపుకి వెళ్ళి పెద్ద నీళ్ళ క్యాన్లు కొన్నారు. మా పక్కింటి స్వప్న గారైతే తిరుపతి ప్రయాణం కూడా వాయిదా వేసుకున్నారు.",
        },
        {
          en: "I wasn't sure, so I asked the group, Where did this message come from? Nobody knew the source. It had no name and no date. In my view, that is always a warning sign.",
          te: "నాకు నమ్మకం కలగలేదు. అందుకే గ్రూప్‌లో 'ఈ మెసేజ్ ఎక్కడి నుంచి వచ్చింది?' అని అడిగాను. అది ఎక్కడిదో ఎవరికీ తెలీదు. దాని మీద పేరూ లేదు, తేదీ లేదు. నా ఉద్దేశంలో, అది ఎప్పుడూ ఒక హెచ్చరికే.",
        },
        {
          en: "Then I opened the morning paper. There was a small news item on page five. It said the water supply would stop for two days, not seven. And it was only in Ward 12, across the river.",
          te: "తర్వాత పొద్దుటి పేపర్ తెరిచాను. ఐదో పేజీలో ఒక చిన్న వార్త ఉంది. నీటి సరఫరా ఏడు రోజులు కాదు, రెండు రోజులే ఆగుతుందని అందులో రాశారు. అది కూడా నది అవతల ఉన్న వార్డ్ 12 లో మాత్రమే.",
        },
        {
          en: "I also called the municipal office to cross-check. The officer said our area would get water as usual. I shared the news item and the officer's words in the group.",
          te: "cross-check చేయడానికి మున్సిపల్ ఆఫీస్‌కి కూడా ఫోన్ చేశాను. మా ప్రాంతానికి ఎప్పటిలాగే నీళ్ళు వస్తాయని ఆఫీసర్ చెప్పారు. పేపర్‌లోని వార్తనీ, ఆఫీసర్ మాటల్నీ గ్రూప్‌లో షేర్ చేశాను.",
        },
        {
          en: "At first, some people felt silly about all the buckets. Others said the message was a good reminder to save water. On the whole, everyone was relieved.",
          te: "మొదట్లో అన్ని బకెట్లు నింపినందుకు కొంతమందికి సిగ్గుగా అనిపించింది. నీళ్ళు పొదుపు చేయాలని ఆ మెసేజ్ మంచి గుర్తు చేసిందని ఇంకొంతమంది అన్నారు. మొత్తానికి, అందరికీ ఊరట కలిగింది.",
        },
        {
          en: "Now our group has a new rule. Before you forward anything, you must say where you read it. And it works. That's a fact, not just my opinion!",
          te: "ఇప్పుడు మా గ్రూప్‌లో ఒక కొత్త rule ఉంది. ఏదైనా forward చేసే ముందు, అది ఎక్కడ చదివారో చెప్పాలి. అది బాగా పనిచేస్తోంది కూడా. ఇది నా అభిప్రాయం మాత్రమే కాదు, వాస్తవం!",
        },
      ],
      questions: [
        {
          prompt: { en: "What is the story about?", te: "ఈ కథ దేని గురించి?" },
          options: ["A false message about water in the colony", "A water pipe that broke in the colony", "A trip to Tirupati"],
          answer: 0,
        },
        {
          prompt: { en: "How long did the message say the water would stop?", te: "నీళ్ళు ఎన్ని రోజులు ఆగుతాయని మెసేజ్‌లో ఉంది?" },
          options: ["For a week", "For two days", "For a month"],
          answer: 0,
        },
        {
          prompt: { en: "Where did Ramesh first find the real news?", te: "అసలు వార్త రమేష్ గారికి మొదట ఎక్కడ దొరికింది?" },
          options: ["In the morning paper", "On the TV news", "From his neighbour"],
          answer: 0,
        },
        {
          prompt: { en: "What is the group's new rule?", te: "గ్రూప్‌లో కొత్త rule ఏంటి?" },
          options: ["Say where you read something before you forward it", "Never use WhatsApp", "Store water every Monday"],
          answer: 0,
        },
      ],
    },
  ],
};
