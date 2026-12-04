import type { Activity, Bi, FixIt, ReviewDay } from "../../types";

/**
 * Week 94, Day 7 (CURRICULUM §6): Checkpoint 7 (§2b) — the automatic review, with the Conversation Day's day-trip plan
 * as the check's role play, a mixed round across Weeks 81–93, the listening task (a story of about two and a half
 * minutes, heard first) and the 2-minute speaking mission (a time things went wrong).
 */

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
  id: "w94-review",
  kind: "review",
  title: { en: "Checkpoint", te: "చెక్‌పాయింట్" },
  extras: [
    pick(
      "q1",
      "We ___ friends since nineteen eighty-five.",
      "1985 నుంచి మేము స్నేహితులం.",
      ["have been", "are", "were being"],
      0,
      {
        en: "From a past year until now takes have been with since; the present are is not enough.",
        te: "గతంలో ఒక ఏడాది నుంచి ఇప్పటి వరకు అంటే since తో have been; are సరిపోదు.",
      },
      "duration",
    ),
    pick("q2", "By the time we reached the hall, the function ___ started.", "మేము హాల్ చేరేసరికి function మొదలైపోయింది.", ["had", "has", "was"], 0, {
      en: "The function began before you arrived, so the earlier past takes had.",
      te: "మీరు చేరకముందే function మొదలైంది, అందుకే ముందు జరిగిన దానికి had.",
    }),
    pick("q3", "Carry a torch ___ the street lights are off.", "వీధి దీపాలు వెలగట్లేదేమో, టార్చ్ తీసుకెళ్ళండి.", ["in case", "unless", "as long as"], 0, {
      en: "You carry it before any problem comes, to be ready, so in case fits.",
      te: "సమస్య రాకముందే సిద్ధంగా ఉండటానికి తీసుకెళ్తారు, అందుకే in case.",
    }),
    pick(
      "q4",
      "The doctor asked me what time ___ breakfast.",
      "మామూలుగా ఎన్నింటికి టిఫిన్ చేస్తారని డాక్టర్ గారు అడిగారు.",
      ["I usually had", "did I usually have", "do I usually have"],
      0,
      {
        en: "A passed-on question uses the order of a normal sentence, with I first and no did.",
        te: "ఇంకొకరి ప్రశ్న చెప్పేటప్పుడు మామూలు వాక్యం వరుస: I ముందు; did రాదు.",
      },
      "question",
    ),
    pick("q5", "Has my parcel ___ delivered yet?", "నా పార్సెల్ ఇంకా డెలివరీ చేశారా?", ["been", "be", "being"], 0, {
      en: "After has, the passive needs been before the -ed form of the verb.",
      te: "has తర్వాత passive లో verb -ed form కి ముందు been కావాలి.",
    }),
    pick("q6", "I got my glasses ___ at the optician's near the bus stand.", "బస్ స్టాండ్ దగ్గర ఆప్టిషియన్ షాపులో నా కళ్ళద్దాలు రిపేర్ చేయించాను.", ["repaired", "repair", "repairing"], 0, {
      en: "Get plus the thing takes the -ed form, because someone else did the work.",
      te: "get + వస్తువు తర్వాత -ed form; పని వేరేవాళ్ళు చేశారు కాబట్టి.",
    }),
    pick(
      "q7",
      "Venkat ___ to the temple every Saturday evening.",
      "వెంకట్ గారు ప్రతి శనివారం సాయంత్రం గుడికి వెళ్తారు.",
      ["goes", "go", "is going"],
      0,
      {
        en: "A weekly habit of one person takes the simple form with s, never -ing.",
        te: "ఒక్కరి వారపు అలవాటుకి మామూలు form తో పాటు s; -ing రాదు.",
      },
      "he-she-s",
    ),
    pick(
      "q8",
      "You didn't call the plumber? ___, I forgot.",
      "మీరు ప్లంబర్‌కి ఫోన్ చేయలేదా? లేదు, మర్చిపోయాను.",
      ["No", "Yes", "Not"],
      0,
      {
        en: "You did not call, so English starts with No, even though Telugu may say అవును.",
        te: "మీరు ఫోన్ చేయలేదు, అందుకే ఇంగ్లీష్‌లో No తో మొదలవుతుంది; తెలుగులో 'అవును' అన్నా సరే.",
      },
      "negative-answer",
    ),
    pick("q9", "I'm a bit under the ___ today, so I won't come for the walk.", "ఈ రోజు ఒంట్లో కొంచెం బాలేదు, అందుకే వాకింగ్‌కి రాను.", ["weather", "rain", "climate"], 0, {
      en: "Under the weather is a fixed idiom for feeling a little unwell, so its words never change.",
      te: "under the weather అంటే ఒంట్లో కొంచెం బాలేదని; idiom కాబట్టి మాటలు మార్చకూడదు.",
    }),
    pick("q10", "The picnic was called ___ because of the cyclone warning.", "తుఫాను హెచ్చరిక వల్ల పిక్నిక్ రద్దు చేశారు.", ["off", "up", "on"], 0, {
      en: "Call off means cancel; the small word decides the meaning of the phrasal verb.",
      te: "call off అంటే రద్దు చేయడం; phrasal verb లో చిన్న పదమే అర్థాన్ని మారుస్తుంది.",
    }),
    {
      id: "story",
      type: "story",
      title: { en: "The Wedding We Almost Missed", te: "దాదాపు మిస్ అయిన పెళ్ళి" },
      teller: { en: "Ramesh", te: "రమేష్" },
      voice: "b",
      parts: [
        {
          en: "Last December, my old friend Prasad's son was getting married in Rajahmundry. I had known about the wedding for months, so I had booked our train tickets early. My sister and I were very excited.",
          te: "పోయిన డిసెంబర్‌లో మా పాత స్నేహితుడు ప్రసాద్ వాళ్ళబ్బాయి పెళ్ళి రాజమండ్రిలో జరిగింది. పెళ్ళి సంగతి నెలల ముందే తెలుసు, అందుకే రైలు టికెట్లు ముందే బుక్ చేశాను. మా అక్కయ్య, నేను చాలా ఉత్సాహంగా ఉన్నాం.",
        },
        {
          en: "On the morning of the journey, I packed an extra shirt in case something went wrong. My sister laughed and said I worried too much. But at the station, we heard the announcement. Our train was running four hours late.",
          te: "ప్రయాణం రోజు పొద్దున, ఏదైనా ఇబ్బంది వస్తే అవసరమని ఇంకో చొక్కా కూడా సర్దుకున్నాను. మా అక్కయ్య నవ్వి, నేను మరీ ఎక్కువ కంగారు పడతానని అన్నారు. కానీ స్టేషన్‌లో అనౌన్స్‌మెంట్ విన్నాం. మా రైలు నాలుగు గంటలు ఆలస్యంగా నడుస్తోంది.",
        },
        {
          en: "We didn't want to miss the wedding, so we decided to go by bus. To make matters worse, it had started pouring. By the time we found an RTC bus, we were wet from head to toe.",
          te: "పెళ్ళి మిస్ అవ్వకూడదని, బస్సులో వెళ్దామనుకున్నాం. దానికి తోడు, అప్పటికే కుండపోత వర్షం మొదలైంది. RTC బస్సు దొరికేసరికి నిలువెల్లా తడిసిపోయాం.",
        },
        {
          en: "Halfway there, the bus had a flat tyre. The driver asked us to wait inside, and he got the tyre fixed at a small shop nearby. It took almost an hour. My sister wasn't laughing any more.",
          te: "సగం దారిలో బస్సు టైర్ పంక్చర్ అయింది. లోపలే కూర్చోమని డ్రైవర్ గారు చెప్పి, దగ్గర్లోని ఒక చిన్న షాపులో టైర్ బాగు చేయించారు. దాదాపు గంట పట్టింది. మా అక్కయ్య నవ్వు ఆగిపోయింది.",
        },
        {
          en: "I called Prasad and told him we were stranded on the highway. He asked where we were and how long we would take. I said I wasn't sure, but we wouldn't give up.",
          te: "ప్రసాద్‌కి ఫోన్ చేసి, మేము హైవే మీద ఇరుక్కుపోయామని చెప్పాను. ఎక్కడున్నాం, ఇంకా ఎంత సేపు పడుతుందని ఆయన అడిగారు. సరిగ్గా తెలీదు, కానీ వెనక్కి తిరగం అని చెప్పాను.",
        },
        {
          en: "We reached the function hall just ten minutes before the muhurtham. I quickly changed into my extra shirt. Everyone said I looked fresh, but my poor sister was still dripping wet!",
          te: "ముహూర్తానికి సరిగ్గా పది నిమిషాల ముందు ఫంక్షన్ హాల్ చేరాం. గబగబా ఆ అదనపు చొక్కా వేసుకున్నాను. నేను ఫ్రెష్‌గా ఉన్నానని అందరూ అన్నారు, కానీ పాపం మా అక్కయ్య ఇంకా తడిసి ముద్దయ్యే ఉన్నారు!",
        },
        {
          en: "Looking back, it's one of our favourite stories. If I hadn't packed that shirt, I would have been the wet one! Now, whenever we travel, my sister packs an extra set of clothes too, just in case.",
          te: "ఇప్పుడు వెనక్కి తిరిగి చూస్తే, మాకు బాగా ఇష్టమైన కథల్లో ఇది ఒకటి. ఆ చొక్కా సర్దుకోకపోయుంటే, తడిసిపోయింది నేనే అయ్యుండేవాణ్ణి! ఇప్పుడు ఎక్కడికి వెళ్ళినా, ఎందుకైనా మంచిదని మా అక్కయ్య కూడా ఇంకో జత బట్టలు సర్దుకుంటారు.",
        },
      ],
      questions: [
        {
          prompt: { en: "What is the story about?", te: "ఈ కథ దేని గురించి?" },
          options: ["A difficult journey to a wedding", "A holiday at the beach", "Buying new clothes for a wedding"],
          answer: 0,
        },
        {
          prompt: { en: "Why did Ramesh pack an extra shirt?", te: "రమేష్ గారు ఇంకో చొక్కా ఎందుకు సర్దుకున్నారు?" },
          options: ["In case something went wrong", "Because his sister asked him to", "Because the wedding was two days long"],
          answer: 0,
        },
        {
          prompt: { en: "What happened to the bus halfway there?", te: "సగం దారిలో బస్సుకి ఏమైంది?" },
          options: ["It had a flat tyre.", "It ran out of diesel.", "It took the wrong road."],
          answer: 0,
        },
        {
          prompt: { en: "When did they reach the function hall?", te: "వాళ్ళు ఫంక్షన్ హాల్‌కి ఎప్పుడు చేరారు?" },
          options: ["Ten minutes before the muhurtham", "An hour after the wedding", "Early in the morning"],
          answer: 0,
        },
      ],
    },
    {
      id: "m1",
      type: "mission",
      title: { en: "A time things went wrong", te: "అనుకున్నది జరగనప్పుడు" },
      prompts: [
        "It happened … ago, when I …",
        "We had planned to …",
        "But on the day, …",
        "To make matters worse, …",
        "In the end, we …",
        "Looking back, if I had known …, I would have …",
      ],
      seconds: 120,
    },
  ],
};
