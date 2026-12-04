import type { Activity, Bi, FixIt, ReviewDay } from "../../types";

/** Week 109, Day 7 (CURRICULUM §6): the automatic review (with a role play from the Conversation Day), a quick will / will be / will have round, and a story. */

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
  id: "w109-review",
  kind: "review",
  title: { en: "Where Will You Be?", te: "మీరు ఎక్కడ ఉంటారు?" },
  extras: [
    pick("q1", "Don't worry, I'll ___ for you.", "కంగారు పడకండి, మీ కోసం ఎదురుచూస్తాను.", ["wait", "waiting", "waited"], 0, {
      en: "A promise made now takes will + the plain verb, with no -ing and no be.",
      te: "ఇప్పుడే ఇచ్చే మాటకి will + మామూలు verb; -ing గానీ be గానీ రావు.",
    }),
    pick(
      "q2",
      "At seven, I'll ___ waiting near the main gate.",
      "ఏడింటికి నేను మెయిన్ గేట్ దగ్గర ఎదురుచూస్తూ ఉంటాను.",
      ["be", "am", "being"],
      0,
      {
        en: "Will needs plain be before an -ing verb; am never comes after will.",
        te: "-ing verb ముందు will తర్వాత మామూలు be రావాలి; will తర్వాత am ఎప్పుడూ రాదు.",
      },
      "be",
    ),
    pick("q3", "This time tomorrow, we'll be ___ the Godavari bridge.", "రేపు ఈ టైమ్‌కి మేము గోదావరి బ్రిడ్జి దాటుతూ ఉంటాం.", ["crossing", "cross", "crossed"], 0, {
      en: "After will be, the verb takes -ing for something going on at that time.",
      te: "will be తర్వాత verb కి -ing; ఆ టైమ్‌కి ఆ పని జరుగుతూ ఉంటుంది.",
    }),
    pick(
      "q4",
      "I'll ___ the platform number by six.",
      "ఆరింటికల్లా నాకు platform నంబర్ తెలుస్తుంది.",
      ["know", "be knowing", "knowing"],
      0,
      {
        en: "Know is a state, so it takes plain will + know and never the -ing form.",
        te: "know ఒక స్థితి, అందుకే will + know మాత్రమే; దానికి -ing రాదు.",
      },
      "state-ing",
    ),
    pick(
      "q5",
      "I have been waiting here ___ an hour.",
      "నేను గంట నుంచి ఇక్కడ ఎదురుచూస్తున్నాను.",
      ["for", "since", "from"],
      0,
      {
        en: "Use for with a length of time and since with a starting point, like six o'clock.",
        te: "ఎంతసేపు అనేదానికి for, ఎప్పటి నుంచి (ఆరింటి నుంచి లాగా) అనేదానికి since.",
      },
      "duration",
    ),
    pick("q6", "By the time you land, I'll have ___ the airport.", "మీరు దిగేటప్పటికి నేను airport చేరుకుని ఉంటాను.", ["reached", "reaching", "reach"], 0, {
      en: "Will have takes the past participle and means the action is finished before your landing.",
      te: "will have తర్వాత past participle వస్తుంది; మీరు దిగక ముందే ఆ పని అయిపోతుందని అర్థం.",
    }),
    {
      id: "story",
      type: "story",
      title: { en: "Waiting at Kacheguda", te: "కాచిగూడలో ఎదురుచూపు" },
      teller: { en: "Sarala", te: "సరళ" },
      voice: "a",
      parts: [
        {
          en: "Last month, my old school friend Fatima came to Hyderabad. We hadn't met for twenty years! She was coming by train from Bengaluru. The train was reaching Kacheguda at six in the morning.",
          te: "పోయిన నెల నా పాత స్కూల్ స్నేహితురాలు ఫాతిమా గారు హైదరాబాద్ వచ్చారు. మేము ఇరవై ఏళ్ళుగా కలవలేదు! ఆవిడ బెంగళూరు నుంచి train లో వస్తున్నారు. ఆ train పొద్దున ఆరింటికి కాచిగూడ చేరాలి.",
        },
        {
          en: "The night before, she called me. I said, Don't worry, I'll be waiting for you. I'll be wearing a red saree, and I'll be standing near the ticket counter. She laughed and said, Good, because I've forgotten your face!",
          te: "ముందు రోజు రాత్రి ఆవిడ ఫోన్ చేశారు. 'కంగారు పడకండి, నేను మీ కోసం ఎదురుచూస్తూ ఉంటాను. ఎర్ర చీర కట్టుకుని, టికెట్ కౌంటర్ దగ్గర నిలబడి ఉంటాను' అన్నాను. ఆవిడ నవ్వి, 'మంచిది, ఎందుకంటే మీ ముఖమే మర్చిపోయాను!' అన్నారు.",
        },
        {
          en: "I reached the station at half past five. But the board said the train was late by one hour. So I sat on a bench with a cup of tea and my newspaper.",
          te: "నేను ఐదున్నరకి స్టేషన్ చేరుకున్నాను. కానీ train గంట ఆలస్యం అని బోర్డు మీద ఉంది. అందుకే ఒక కప్పు టీ, నా పేపర్ తీసుకుని బెంచ్ మీద కూర్చున్నాను.",
        },
        {
          en: "At ten to seven, my phone battery died. I had checked the train status too many times! Now I couldn't call Fatima, and she couldn't call me.",
          te: "ఏడుకి పది నిమిషాల ముందు నా ఫోన్ battery అయిపోయింది. train status ని మరీ ఎక్కువసార్లు చూశాను! ఇప్పుడు నేను ఫాతిమా గారికి ఫోన్ చేయలేను, ఆవిడ నాకు చేయలేరు.",
        },
        {
          en: "I was worried. I thought, How will she find me now? Then I remembered our plan. So I stood near the ticket counter in my red saree, and I waited.",
          te: "నాకు కంగారుగా ఉంది. 'ఇప్పుడు ఆవిడ నన్ను ఎలా కనిపెడతారు?' అనుకున్నాను. అప్పుడు మా ప్లాన్ గుర్తొచ్చింది. అందుకే ఎర్ర చీరలో టికెట్ కౌంటర్ దగ్గర నిలబడి ఎదురుచూశాను.",
        },
        {
          en: "At quarter past seven, someone touched my shoulder. It was Fatima! She said, I saw a red saree near the ticket counter, and I knew it was you. We hugged and laughed like schoolgirls.",
          te: "ఏడుంబావుకి ఎవరో నా భుజం తట్టారు. ఫాతిమా గారు! 'టికెట్ కౌంటర్ దగ్గర ఎర్ర చీర కనిపించింది, అది మీరే అని తెలిసిపోయింది' అన్నారు. మేమిద్దరం కౌగిలించుకుని, స్కూల్ పిల్లల్లా నవ్వుకున్నాం.",
        },
        {
          en: "That day, I learnt something. When you meet someone at a station, tell them exactly where you'll be and what you'll be wearing. And this time next year, I'll be visiting Fatima in Bengaluru!",
          te: "ఆ రోజు నేను ఒకటి నేర్చుకున్నాను. స్టేషన్‌లో ఎవరినైనా కలవాలంటే, మీరు సరిగ్గా ఎక్కడ ఉంటారో, ఏం వేసుకుని ఉంటారో వాళ్ళకి చెప్పండి. ఇక వచ్చే ఏడాది ఈ టైమ్‌కి నేను బెంగళూరులో ఫాతిమా గారి ఇంట్లో ఉంటాను!",
        },
      ],
      questions: [
        {
          prompt: { en: "What is the story about?", te: "ఈ కథ దేని గురించి?" },
          options: ["Meeting an old friend at a busy station", "Buying a red saree for a function", "A bus trip to Bengaluru"],
          answer: 0,
        },
        {
          prompt: { en: "How late was the train?", te: "train ఎంత ఆలస్యంగా వచ్చింది?" },
          options: ["About one hour", "About three hours", "It was on time"],
          answer: 0,
        },
        {
          prompt: { en: "Why couldn't Sarala call Fatima?", te: "సరళ గారు ఫాతిమా గారికి ఎందుకు ఫోన్ చేయలేకపోయారు?" },
          options: ["Her phone battery died.", "She left her phone at home.", "She didn't have Fatima's number."],
          answer: 0,
        },
        {
          prompt: { en: "How did Fatima find Sarala?", te: "ఫాతిమా గారు సరళ గారిని ఎలా కనిపెట్టారు?" },
          options: ["She saw the red saree near the ticket counter.", "She asked the station master.", "She waited at the main gate."],
          answer: 0,
        },
      ],
    },
  ],
};
