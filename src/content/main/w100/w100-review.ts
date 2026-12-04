import type { Activity, Bi, FixIt, ReviewDay } from "../../types";

/** Week 100, Day 7 (CURRICULUM §6): the automatic review (with a role play from the Conversation Day), a quick then, now and next round, and a story. */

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
  id: "w100-review",
  kind: "review",
  title: { en: "Then, Now and Next", te: "అప్పుడు, ఇప్పుడు, తర్వాత" },
  extras: [
    pick("q1", "When I started, I ___ introduce myself in English.", "మొదలుపెట్టినప్పుడు ఇంగ్లీష్‌లో నా గురించి నేను చెప్పుకోలేకపోయాను.", ["couldn't", "can't", "haven't"], 0, {
      en: "Your start is in the past, so can't becomes couldn't there.",
      te: "మొదలుపెట్టింది గతంలో, అందుకే can't బదులు couldn't వస్తుంది.",
    }),
    pick("q2", "I ___ never spoken English on the phone before I joined.", "చేరకముందు ఎప్పుడూ ఫోన్‌లో ఇంగ్లీష్ మాట్లాడలేదు.", ["had", "have", "did"], 0, {
      en: "Something before another past event takes had with the done word spoken.",
      te: "ఇంకో గత సంఘటనకి ముందు జరిగినదానికి had + done word spoken.",
    }),
    pick(
      "q3",
      "I have been learning English ___ almost two years.",
      "దాదాపు రెండేళ్ళుగా ఇంగ్లీష్ నేర్చుకుంటున్నాను.",
      ["for", "since", "from"],
      0,
      {
        en: "A length of time takes for; since needs a starting point, like since Ugadi.",
        te: "ఎంత కాలం అనేదానికి for; since కి మొదలైన సమయం కావాలి, since Ugadi లాగా.",
      },
      "duration",
    ),
    pick("q4", "I keep ___ said and told.", "said, told మధ్య ఇప్పటికీ తికమక పడుతుంటాను.", ["mixing up", "mix up", "mixed up"], 0, {
      en: "After keep, the action takes -ing to show it happens again and again.",
      te: "keep తర్వాత పనికి -ing వస్తుంది; మళ్ళీ మళ్ళీ జరుగుతుందని అర్థం.",
    }),
    pick("q5", "I ___ to feel shy, but now I enjoy speaking.", "ముందు నాకు మొహమాటంగా ఉండేది, కానీ ఇప్పుడు మాట్లాడటం ఇష్టంగా ఉంది.", ["used", "use", "was used"], 0, {
      en: "A past habit or feeling that has stopped is used to, always with d.",
      te: "ఆగిపోయిన గత అలవాటు, భావనకి used to; ఎప్పుడూ d తో.",
    }),
    pick(
      "q6",
      "Swapna ___ with me twice a week.",
      "స్వప్న గారు వారానికి రెండుసార్లు నాతో practice చేస్తారు.",
      ["practices", "practice", "practicing"],
      0,
      {
        en: "One person's regular habit takes s on the verb; Telugu shows the person in its own way.",
        te: "ఒక్కరి అలవాటుకి verb కి s వస్తుంది; తెలుగులో మనిషిని వేరే విధంగా చూపిస్తాం.",
      },
      "he-she-s",
    ),
    {
      id: "story",
      type: "story",
      title: { en: "From Hello to a Speech", te: "హలో నుంచి speech దాకా" },
      teller: { en: "Padma", te: "పద్మ" },
      voice: "a",
      parts: [
        {
          en: "Two years ago, I couldn't say much more than hello in English. I had studied it at school, but I had forgotten almost everything. When people spoke English to me, I was tongue-tied.",
          te: "రెండేళ్ళ క్రితం ఇంగ్లీష్‌లో హలో కంటే పెద్దగా ఏమీ చెప్పలేకపోయేదాన్ని. బడిలో చదువుకున్నాను, కానీ దాదాపు అంతా మర్చిపోయాను. ఎవరైనా నాతో ఇంగ్లీష్‌లో మాట్లాడితే నోట మాట వచ్చేది కాదు.",
        },
        {
          en: "Then one day, I went to the bank to change my address. The young officer spoke only English. I felt so embarrassed that I came home without asking anything.",
          te: "ఒక రోజు అడ్రస్ మార్చించుకోడానికి బ్యాంక్‌కి వెళ్ళాను. అక్కడి యువ ఆఫీసర్ ఇంగ్లీష్‌లోనే మాట్లాడారు. ఎంత సిగ్గేసిందంటే, ఏమీ అడగకుండానే ఇంటికి వచ్చేశాను.",
        },
        {
          en: "That evening, my neighbour Ayesha showed me an English app on her phone. I took the first step and started from scratch, one lesson a day. At first, I knew only a few words.",
          te: "ఆ సాయంత్రం పక్కింటి ఆయేషా గారు తన ఫోన్‌లో ఒక ఇంగ్లీష్ app చూపించారు. మొదటి అడుగు వేశాను; రోజుకి ఒక పాఠం చొప్పున మొదటి నుంచి మొదలుపెట్టాను. మొదట్లో నాకు కొన్ని పదాలే వచ్చేవి.",
        },
        {
          en: "I used to translate every sentence in my head, so I spoke very slowly. I kept mixing up he and she. But I practiced aloud every morning with my cup of tea.",
          te: "ప్రతి వాక్యం మనసులోనే అనువాదం చేసుకునేదాన్ని, అందుకే చాలా నెమ్మదిగా మాట్లాడేదాన్ని. he, she ని కలిపేస్తూ ఉండేదాన్ని. కానీ రోజూ పొద్దున టీ తాగుతూ గట్టిగా practice చేశాను.",
        },
        {
          en: "Slowly, things changed. Last month, I went back to the same bank. This time, I explained my problem in English, and the officer understood every word.",
          te: "మెల్లగా పరిస్థితి మారింది. పోయిన నెల మళ్ళీ అదే బ్యాంక్‌కి వెళ్ళాను. ఈసారి నా సమస్యని ఇంగ్లీష్‌లో వివరించాను; ఆఫీసర్ గారికి ప్రతి మాటా అర్థమైంది.",
        },
        {
          en: "Of course, some things are still hard. I still find fast speakers hard to follow, and my mind sometimes goes blank on the phone. But my old fear has gone.",
          te: "నిజమే, కొన్ని ఇంకా కష్టంగానే ఉన్నాయి. వేగంగా మాట్లాడేవారి మాటలు అర్థం చేసుకోవడం ఇంకా కష్టమే; ఫోన్‌లో ఒక్కోసారి మైండ్ బ్లాంక్ అయిపోతుంది. కానీ నా పాత భయం పోయింది.",
        },
        {
          en: "Next month, I'm going to give a short speech at our colony's Ugadi function. I'm a little nervous, but I'm ready. I've come a long way from hello!",
          te: "వచ్చే నెల మా కాలనీ ఉగాది function లో చిన్న speech ఇవ్వబోతున్నాను. కొంచెం కంగారుగా ఉంది, కానీ సిద్ధంగా ఉన్నాను. హలో నుంచి చాలా ముందుకు వచ్చాను!",
        },
      ],
      questions: [
        {
          prompt: { en: "What is the story about?", te: "ఈ కథ దేని గురించి?" },
          options: ["How Padma learned to speak English", "A problem with Padma's bank account", "A trip with her neighbour"],
          answer: 0,
        },
        {
          prompt: { en: "Why did Padma come home from the bank without asking anything?", te: "పద్మ గారు బ్యాంక్ నుంచి ఏమీ అడగకుండా ఎందుకు ఇంటికి వచ్చేశారు?" },
          options: ["She felt embarrassed.", "The bank was closed.", "The officer was rude to her."],
          answer: 0,
        },
        {
          prompt: { en: "Who showed Padma the English app?", te: "పద్మ గారికి ఇంగ్లీష్ app ఎవరు చూపించారు?" },
          options: ["Her neighbour Ayesha", "The young officer", "Her old teacher"],
          answer: 0,
        },
        {
          prompt: { en: "What is Padma going to do next month?", te: "వచ్చే నెల పద్మ గారు ఏం చేయబోతున్నారు?" },
          options: ["Give a short speech at the Ugadi function", "Open a new bank account", "Start teaching English"],
          answer: 0,
        },
      ],
    },
  ],
};
