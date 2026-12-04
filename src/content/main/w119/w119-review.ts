import type { Activity, Bi, FixIt, ReviewDay } from "../../types";

/** Week 119, Day 7 (CURRICULUM §6): the automatic review (with a role play from the Conversation Day), a quick round on linking words, so / such a and life-story slips, and a story. */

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
  id: "w119-review",
  kind: "review",
  title: { en: "Telling My Story", te: "నా కథ చెప్పడం" },
  extras: [
    pick("q1", "___ the train stopped, I jumped down with my bag.", "రైలు ఆగగానే నా బ్యాగ్ తీసుకుని దిగేశాను.", ["As soon as", "By then", "Meanwhile"], 0, {
      en: "As soon as joins two actions, one right after the other; the other two can't join them like this.",
      te: "As soon as ఒకదాని వెంటనే జరిగిన రెండు పనుల్ని కలుపుతుంది; మిగతా రెండూ అలా కలపలేవు.",
    }),
    pick("q2", "I reached the stop at noon, but by ___ the bus had left.", "నేను మధ్యాహ్నం స్టాప్‌కి చేరాను, కానీ అప్పటికే బస్సు వెళ్ళిపోయింది.", ["then", "that", "now"], 0, {
      en: "By then means before that moment, and it goes with had + past.",
      te: "By then అంటే 'అప్పటికే'; దానితో had + past వస్తుంది.",
    }),
    pick("q3", "I was ___ tired that I slept on the bench.", "ఎంత అలసిపోయానంటే, బెంచ్ మీదే నిద్రపోయాను.", ["so", "such", "such a"], 0, {
      en: "A describing word alone takes so; such a needs a thing after it.",
      te: "వర్ణించే పదం ఒక్కటే ఉంటే so; such a తర్వాత ఒక విషయం కావాలి.",
    }),
    pick(
      "q4",
      "It was ___ kind thing to do that I still remember it.",
      "అది ఎంత మంచి పనంటే, ఇప్పటికీ నాకు గుర్తుంది.",
      ["such a", "so", "such"],
      0,
      {
        en: "Before a describing word and a thing, use such a; Telugu has no a, so it slips out.",
        te: "వర్ణించే పదం, దాని తర్వాత ఒక విషయం ఉంటే such a; తెలుగులో a ఉండదు కాబట్టి మర్చిపోతాం.",
      },
      "article",
    ),
    pick(
      "q5",
      "I ___ Gopal since our first day at the bank.",
      "బ్యాంక్‌లో మా మొదటి రోజు నుంచి గోపాల్ గారు నాకు తెలుసు.",
      ["have known", "know", "am knowing"],
      0,
      {
        en: "From then until now needs have known; Telugu's present tense makes us say know.",
        te: "అప్పటి నుంచి ఇప్పటి వరకు అంటే have known; తెలుగులో present లో అంటాం కాబట్టి know అనేస్తాం.",
      },
      "duration",
    ),
    pick(
      "q6",
      "My old friend Ruth still ___ me every Ugadi.",
      "నా పాత స్నేహితురాలు రూత్ గారు ఇప్పటికీ ప్రతి ఉగాదికి నాకు ఫోన్ చేస్తారు.",
      ["calls", "call", "calling"],
      0,
      {
        en: "One person in the present takes s on the verb, even with still before it.",
        te: "ఒక్కరి గురించి present లో verb కి s వస్తుంది, ముందు still ఉన్నా సరే.",
      },
      "he-she-s",
    ),
    {
      id: "story",
      type: "story",
      title: { en: "The Night Bus to Hyderabad", te: "హైదరాబాద్ నైట్ బస్సు" },
      teller: { en: "Krishna", te: "కృష్ణ" },
      voice: "b",
      parts: [
        {
          en: "I'll never forget the night I went to Hyderabad for my first job interview. It was back in nineteen seventy-nine. I was twenty-two, and I was living with my parents in a village near Karimnagar.",
          te: "నా మొదటి ఉద్యోగ ఇంటర్వ్యూ కోసం హైదరాబాద్ వెళ్ళిన ఆ రాత్రిని ఎప్పటికీ మర్చిపోలేను. అది 1979 నాటి మాట. అప్పుడు నా వయసు ఇరవై రెండు, కరీంనగర్ దగ్గర ఒక పల్లెలో అమ్మానాన్నలతో ఉంటున్నాను.",
        },
        {
          en: "As soon as the call letter came, my mother packed some food for me. My father gave me all the money he had, two hundred rupees. I took the night bus that same evening.",
          te: "call letter రాగానే అమ్మ నాకు కొంచెం భోజనం కట్టి ఇచ్చారు. నాన్న తన దగ్గర ఉన్న డబ్బంతా, రెండు వందల రూపాయలు, నాకు ఇచ్చారు. అదే రోజు సాయంత్రం నైట్ బస్సు ఎక్కాను.",
        },
        {
          en: "I was so tired that I fell asleep on the bus. When I woke up, my bag was gone. My money, my certificates and the call letter were all in it.",
          te: "ఎంత అలసిపోయానంటే, బస్సులోనే నిద్రపోయాను. లేచి చూసేసరికి నా బ్యాగ్ లేదు. నా డబ్బు, సర్టిఫికెట్లు, call letter అన్నీ అందులోనే ఉన్నాయి.",
        },
        {
          en: "I got down at the bus stand in Hyderabad. I was so worried that I couldn't think. I sat on a bench and almost cried.",
          te: "హైదరాబాద్ బస్ స్టాండ్‌లో దిగాను. ఎంత కంగారుగా ఉందంటే, ఏమీ ఆలోచించలేకపోయాను. ఒక బెంచ్ మీద కూర్చుని దాదాపు ఏడ్చేశాను.",
        },
        {
          en: "Meanwhile, an old woman was selling tea near the bench. Her name was Salma. She saw my face and asked, What happened, young man?",
          te: "ఈలోగా ఆ బెంచ్ దగ్గర ఒక పెద్దావిడ టీ అమ్ముతున్నారు. ఆవిడ పేరు సల్మా. నా ముఖం చూసి, 'ఏమైంది బాబూ?' అని అడిగారు.",
        },
        {
          en: "I told her the whole story. She gave me tea, two idlis and ten rupees for the city bus. Then she said, Go to the office anyway, and tell them the truth.",
          te: "నేను ఆవిడకి మొత్తం కథ చెప్పాను. ఆవిడ నాకు టీ, రెండు ఇడ్లీలు, సిటీ బస్సుకి పది రూపాయలు ఇచ్చారు. తర్వాత, 'ఏమైనా సరే ఆఫీస్‌కి వెళ్ళండి, జరిగింది నిజంగా చెప్పండి' అన్నారు.",
        },
        {
          en: "By the time I reached the office, the interviews had already started. Eventually, they called my name. The manager listened to my story, and to cut a long story short, I got the job!",
          te: "నేను ఆఫీస్‌కి చేరేసరికే ఇంటర్వ్యూలు మొదలైపోయాయి. చాలాసేపటికి నా పేరు పిలిచారు. మేనేజర్ గారు నా కథ విన్నారు, క్లుప్తంగా చెప్పాలంటే, నాకు ఉద్యోగం వచ్చింది!",
        },
        {
          en: "With my first salary, I went back to the bus stand to thank Salma. Looking back, that night taught me two things: never give up, and always help a stranger. That's how I ended up working in Hyderabad for thirty-five years.",
          te: "మొదటి జీతం రాగానే సల్మా గారికి థాంక్స్ చెప్పడానికి బస్ స్టాండ్‌కి వెళ్ళాను. వెనక్కి తిరిగి చూస్తే, ఆ రాత్రి నాకు రెండు విషయాలు నేర్పింది: ఎప్పుడూ వెనకడుగు వేయకూడదు, తెలియనివారికి కూడా సాయం చేయాలి. అలా ముప్పై అయిదేళ్ళు హైదరాబాద్‌లోనే పనిచేశాను.",
        },
      ],
      questions: [
        {
          prompt: { en: "What is the story about?", te: "ఈ కథ దేని గురించి?" },
          options: ["A kind stranger who helped on a hard night", "A trip to see a film in Hyderabad", "Buying a new bag at the bus stand"],
          answer: 0,
        },
        {
          prompt: { en: "What was in Krishna's lost bag?", te: "పోయిన కృష్ణ గారి బ్యాగ్‌లో ఏమున్నాయి?" },
          options: ["His money, certificates and call letter", "His food and clothes", "His bus ticket and watch"],
          answer: 0,
        },
        {
          prompt: { en: "What did Salma give him?", te: "సల్మా గారు ఆయనకి ఏం ఇచ్చారు?" },
          options: ["Tea, two idlis and ten rupees", "A new bag and a shirt", "Two hundred rupees"],
          answer: 0,
        },
        {
          prompt: { en: "What did Krishna do with his first salary?", te: "మొదటి జీతంతో కృష్ణ గారు ఏం చేశారు?" },
          options: ["He went back to thank Salma.", "He bought a new bag.", "He gave it to the manager."],
          answer: 0,
        },
      ],
    },
  ],
};
