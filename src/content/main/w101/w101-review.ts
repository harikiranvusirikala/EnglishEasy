import type { Activity, Bi, FixIt, ReviewDay } from "../../types";

/** Week 101, Day 7 (CURRICULUM §6): the automatic review (with a role play from the Conversation Day), a quick key-words round, and a story. */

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
  id: "w101-review",
  kind: "review",
  title: { en: "Listen for the Key Facts", te: "ముఖ్యమైన విషయాలు వినండి" },
  extras: [
    pick(
      "q1",
      "The train is running late. It will now arrive ___ 10:40.",
      "రైలు ఆలస్యంగా నడుస్తోంది. ఇప్పుడు 10:40 కి వస్తుంది.",
      ["at", "on", "in"],
      0,
      {
        en: "Clock times take at in English; on is for days and dates.",
        te: "గడియారం టైమ్‌కి ఇంగ్లీష్‌లో at; on రోజులకి, తేదీలకి.",
      },
      "preposition",
    ),
    pick(
      "q2",
      "There is ___ free eye camp at the school this Sunday.",
      "ఈ ఆదివారం స్కూల్‌లో ఉచిత eye camp ఉంది.",
      ["a", "the", "an"],
      0,
      {
        en: "Something new you mention for the first time takes a; free starts with a consonant sound, so not an.",
        te: "మొదటిసారి చెప్తున్న కొత్త విషయానికి a; free హల్లు శబ్దంతో మొదలవుతుంది, అందుకే an కాదు.",
      },
      "article",
    ),
    pick(
      "q3",
      "The doctor ___ that a slow walk every day is fine.",
      "రోజూ నెమ్మదిగా నడిచినా పర్వాలేదని డాక్టర్ గారు చెప్తారు.",
      ["says", "say", "saying"],
      0,
      {
        en: "One doctor is like he or she, so the present verb takes s.",
        te: "ఒక్క డాక్టర్ he, she లాంటివారే; అందుకే present verb కి s.",
      },
      "he-she-s",
    ),
    pick(
      "q4",
      "My uncle ___ diabetes for fifteen years.",
      "మా బాబాయ్‌కి పదిహేనేళ్ళుగా షుగర్ ఉంది.",
      ["has had", "is having", "has"],
      0,
      {
        en: "For a time that goes on until now, English uses has had; Telugu uses the present here.",
        te: "ఇప్పటిదాకా సాగుతున్న కాలానికి ఇంగ్లీష్‌లో has had; తెలుగులో ఇక్కడ present వాడతాం.",
      },
      "duration",
    ),
    pick(
      "q5",
      "Wet and dry garbage will ___ collected separately.",
      "తడి చెత్త, పొడి చెత్త విడివిడిగా తీసుకెళ్తారు.",
      ["be", "is", "being"],
      0,
      {
        en: "After will, the verb stays plain, so is changes to be.",
        te: "will తర్వాత verb మారదు; అందుకే is కాదు, be.",
      },
      "be",
    ),
    pick(
      "q6",
      "Sorry, I ___ what the officer means.",
      "సారీ, అధికారి ఏం అంటున్నారో నాకు అర్థం కావట్లేదు.",
      ["don't understand", "am not understanding", "not understanding"],
      0,
      {
        en: "Understand is a state of mind, so English gives it no -ing.",
        te: "understand మనసులో ఉండే స్థితి; అందుకే ఇంగ్లీష్‌లో దానికి -ing రాదు.",
      },
      "state-ing",
    ),
    pick(
      "q7",
      "The meeting has been ___ to Friday.",
      "మీటింగ్‌ని ముందుకు, శుక్రవారానికి మార్చారు.",
      ["brought forward", "preponed", "bring forward"],
      0,
      {
        en: "Prepone is heard only in India; brought forward is understood everywhere.",
        te: "prepone ఇండియాలో మాత్రమే వినిపిస్తుంది; brought forward అందరికీ అర్థమవుతుంది.",
      },
      "indian-english",
    ),
    {
      id: "story",
      type: "story",
      title: { en: "The Day I Almost Missed My Train", te: "రైలు దాదాపు మిస్ అయిన రోజు" },
      teller: { en: "Venkat", te: "వెంకట్" },
      voice: "b",
      parts: [
        {
          en: "Last month, I went to Hyderabad by train to visit my cousin. My train was the Godavari Express from Rajahmundry. I reached the station early and sat on a bench on platform two. Then I opened my newspaper and started reading.",
          te: "పోయిన నెల మా కజిన్‌ని చూడటానికి రైలులో హైదరాబాద్ వెళ్ళాను. రాజమండ్రి నుంచి గోదావరి ఎక్స్‌ప్రెస్. స్టేషన్‌కి ముందుగానే చేరుకుని, రెండో ప్లాట్‌ఫాం మీద ఒక బెంచ్ మీద కూర్చున్నాను. తర్వాత పేపర్ తెరిచి చదవడం మొదలుపెట్టాను.",
        },
        {
          en: "There were many announcements, but I wasn't really listening. Then I heard the words Godavari Express and instead of. I looked up, but the announcement was already over. Everyone around me was picking up their bags.",
          te: "చాలా అనౌన్స్‌మెంట్లు వచ్చాయి, కానీ నేను సరిగ్గా వినట్లేదు. అప్పుడు గోదావరి ఎక్స్‌ప్రెస్, instead of అనే మాటలు వినపడ్డాయి. తలెత్తి చూశాను, కానీ అనౌన్స్‌మెంట్ అప్పటికే అయిపోయింది. నా చుట్టూ అందరూ బ్యాగులు ఎత్తుకుంటున్నారు.",
        },
        {
          en: "A young woman with a big suitcase was standing near me. I asked her, Sorry, did they say platform five or platform nine? She smiled and said, Platform five, uncle. And the train is running twenty minutes late.",
          te: "పెద్ద సూట్‌కేస్‌తో ఒక యువతి నా దగ్గర నిలబడి ఉన్నారు. 'సారీ, ఐదో ప్లాట్‌ఫాం అన్నారా, తొమ్మిదో ప్లాట్‌ఫాం అన్నారా?' అని ఆవిడని అడిగాను. ఆవిడ నవ్వి, 'ఐదో ప్లాట్‌ఫాం, అంకుల్. రైలు ఇరవై నిమిషాలు ఆలస్యంగా నడుస్తోంది' అన్నారు.",
        },
        {
          en: "So we walked to the foot overbridge together. I carried her small bag, and she helped me on the stairs. On the way, she told me she was a nurse. She was going to Hyderabad for a health camp.",
          te: "అలా ఇద్దరం కలిసి foot overbridge దగ్గరికి నడిచాం. నేను ఆవిడ చిన్న బ్యాగ్ మోశాను, మెట్ల దగ్గర ఆవిడ నాకు సాయం చేశారు. దారిలో, తాను నర్స్ అని చెప్పారు. ఒక హెల్త్ క్యాంప్ కోసం హైదరాబాద్ వెళ్తున్నారు.",
        },
        {
          en: "On the train, we sat in the same coach. She gave me some good advice about my blood sugar. The main point, she said, is to walk every day, even slowly. I jotted it down in my diary.",
          te: "రైలులో ఇద్దరం ఒకే కోచ్‌లో కూర్చున్నాం. నా షుగర్ గురించి ఆవిడ మంచి సలహాలు ఇచ్చారు. 'ముఖ్యమైన విషయం, నెమ్మదిగా అయినా సరే, రోజూ నడవడం' అన్నారు. నేను అది నా డైరీలో రాసుకున్నాను.",
        },
        {
          en: "In Hyderabad, I told my cousin the whole story. He laughed and said, You almost missed your train because of a newspaper! Now, at the station, my newspaper stays in my bag. I listen to every announcement for the key facts.",
          te: "హైదరాబాద్‌లో మా కజిన్‌కి జరిగిందంతా చెప్పాను. ఆయన నవ్వి, 'ఒక పేపర్ వల్ల రైలు దాదాపు మిస్ అయ్యావు!' అన్నారు. ఇప్పుడు స్టేషన్‌లో నా పేపర్ బ్యాగ్‌లోనే ఉంటుంది. ప్రతి అనౌన్స్‌మెంట్‌ని ముఖ్యమైన విషయాల కోసం శ్రద్ధగా వింటాను.",
        },
      ],
      questions: [
        {
          prompt: { en: "What is the story mainly about?", te: "ఈ కథ ముఖ్యంగా దేని గురించి?" },
          options: ["Almost missing a train, and a kind stranger", "A health camp in Hyderabad", "Losing a suitcase at the station"],
          answer: 0,
        },
        {
          prompt: { en: "Why did Venkat miss the announcement?", te: "వెంకట్ గారికి అనౌన్స్‌మెంట్ ఎందుకు వినపడలేదు?" },
          options: ["He was reading the newspaper.", "He was talking on the phone.", "He was sleeping on the bench."],
          answer: 0,
        },
        {
          prompt: { en: "Which platform did the train come on?", te: "రైలు ఏ ప్లాట్‌ఫాం మీదకి వచ్చింది?" },
          options: ["Platform five", "Platform two", "Platform nine"],
          answer: 0,
        },
        {
          prompt: { en: "What work did the young woman do?", te: "ఆ యువతి ఏం పని చేస్తారు?" },
          options: ["She was a nurse.", "She was a teacher.", "She was a doctor."],
          answer: 0,
        },
      ],
    },
  ],
};
