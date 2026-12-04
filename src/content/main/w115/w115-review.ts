import type { Activity, Bi, FixIt, ReviewDay } from "../../types";

/** Week 115, Day 7 (CURRICULUM §6): the automatic review (with a role play from the Conversation Day), a quick then-and-now round, and a story. */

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
  id: "w115-review",
  kind: "review",
  title: { en: "Old Ways, New Ways", te: "పాత పద్ధతులు, కొత్త పద్ధతులు" },
  extras: [
    pick("q1", "We ___ wait weeks for a reply to our letters.", "ఉత్తరాలకి జవాబు కోసం వారాల తరబడి ఎదురుచూసేవాళ్ళం.", ["used to", "were used to", "are used to"], 0, {
      en: "An old habit that has stopped takes used to + verb, with no was, were or are before it.",
      te: "ఆగిపోయిన పాత అలవాటుకి used to + verb; ముందు was, were, are రావు.",
    }),
    pick("q2", "We didn't ___ to lock our doors in the village.", "మా ఊర్లో తలుపులకి తాళాలు వేసేవాళ్ళం కాదు.", ["use", "used", "using"], 0, {
      en: "After didn't, the past is already shown, so use loses its d.",
      te: "didn't లోనే గతం ఉంది, అందుకే use కి d రాదు.",
    }),
    pick(
      "q3",
      "UPI ___ made small payments very easy.",
      "UPI వల్ల చిన్న చిన్న చెల్లింపులు చాలా సులువైపోయాయి.",
      ["has", "have", "is"],
      0,
      {
        en: "One thing, like UPI, takes has for a change we see now; have is for more than one.",
        te: "UPI లాగా ఒక్కటైతే, ఇప్పుడు కనిపించే మార్పుకి has; have ఒకటి కంటే ఎక్కువ ఉంటే.",
      },
      "he-she-s",
    ),
    pick(
      "q4",
      "___ phones keep us connected, people talk less face to face.",
      "ఫోన్లు మనల్ని కలిపి ఉంచుతున్నా, ఎదురెదురుగా మాట్లాడుకోవడం తగ్గిపోయింది.",
      ["Although", "However", "But"],
      0,
      {
        en: "Although joins both sides in one sentence, like Telugu … ఉన్నా; however and but can't begin it this way.",
        te: "Although రెండు వైపుల్నీ ఒకే వాక్యంలో కలుపుతుంది, '… ఉన్నా' లాగా; however, but అలా మొదలుపెట్టలేవు.",
      },
    ),
    pick(
      "q5",
      "I ___ this app since January.",
      "జనవరి నుంచి ఈ app వాడుతున్నాను.",
      ["have been using", "am using", "used to use"],
      0,
      {
        en: "Since points back to a starting time, so English uses have been + -ing; Telugu వాడుతున్నాను only sounds like am using.",
        te: "since ఒక మొదలైన టైమ్‌ని చూపిస్తుంది, అందుకే have been + -ing; 'వాడుతున్నాను' am using లాగా వినిపిస్తుంది, అంతే.",
      },
      "duration",
    ),
    pick(
      "q6",
      "Now almost everyone ___ a mobile phone.",
      "ఇప్పుడు దాదాపు అందరి దగ్గరా mobile phone ఉంది.",
      ["has", "is having", "have"],
      0,
      {
        en: "Has for owning is a state, so it takes no -ing; everyone counts as one, so it takes has.",
        te: "సొంతంగా ఉండటం అనే has ఒక స్థితి, -ing రాదు; everyone ని ఒక్కరిగా లెక్కిస్తారు, అందుకే has.",
      },
      "state-ing",
    ),
    {
      id: "story",
      type: "story",
      title: { en: "From Inland Letters to Video Calls", te: "ఇన్లాండ్ లెటర్ల నుంచి video calls దాకా" },
      teller: { en: "Salma", te: "సల్మా" },
      voice: "a",
      parts: [
        {
          en: "When I was young, my elder brother worked in Delhi. We used to write him an inland letter every month. A reply used to take two or three weeks. My mother used to read his letters again and again.",
          te: "నా చిన్నప్పుడు మా అన్నయ్య ఢిల్లీలో పనిచేసేవారు. ప్రతి నెలా ఆయనకి ఒక ఇన్లాండ్ లెటర్ రాసేవాళ్ళం. జవాబు రావడానికి రెండు మూడు వారాలు పట్టేది. మా అమ్మ ఆయన ఉత్తరాల్ని మళ్ళీ మళ్ళీ చదివేవారు.",
        },
        {
          en: "There was only one landline in our street, at the schoolteacher's house. Once a month, my brother used to book a trunk call to that number. The whole family used to wait there on a Sunday evening. The line was bad, so everyone shouted!",
          te: "మా వీధి మొత్తానికి ఒకే landline ఉండేది, అదీ స్కూల్ టీచర్ గారి ఇంట్లో. నెలకి ఒకసారి మా అన్నయ్య ఆ నంబర్‌కి trunk call బుక్ చేసేవారు. ఆదివారం సాయంత్రం ఇంటిల్లిపాదీ అక్కడ ఎదురుచూసేవాళ్ళం. లైన్ సరిగ్గా ఉండేది కాదు, అందుకే అందరూ గట్టిగా అరిచేవారు!",
        },
        {
          en: "We didn't use to like telegrams. A telegram usually meant bad news. One day, a telegram came from Delhi, and my mother started crying. But it was good news: my brother had got a promotion!",
          te: "మాకు telegrams అంటే ఇష్టం ఉండేది కాదు. telegram అంటే మామూలుగా చెడు వార్తే. ఒక రోజు ఢిల్లీ నుంచి telegram వచ్చింది, మా అమ్మ ఏడవడం మొదలుపెట్టారు. కానీ అది మంచి వార్త: మా అన్నయ్యకి promotion వచ్చింది!",
        },
        {
          en: "Today, everything has changed. My brother has retired, and he lives in Hyderabad now. We video call every Sunday, and I can see his face. Our long letters have become short voice messages.",
          te: "ఈ రోజు అంతా మారిపోయింది. మా అన్నయ్య రిటైర్ అయ్యారు, ఇప్పుడు హైదరాబాద్‌లో ఉంటున్నారు. ప్రతి ఆదివారం video call చేసుకుంటాం, ఆయన ముఖం కనిపిస్తుంది. మా పెద్ద పెద్ద ఉత్తరాలు ఇప్పుడు చిన్న voice messages అయిపోయాయి.",
        },
        {
          en: "Last year, my neighbour's son taught me UPI. At first, I was scared of pressing the wrong button. Now I pay the milkman and the vegetable seller by phone. I'm slowly getting used to it.",
          te: "పోయిన సంవత్సరం మా పక్కింటి వాళ్ళబ్బాయి నాకు UPI నేర్పించారు. మొదట్లో తప్పు బటన్ నొక్కుతానేమో అని భయపడ్డాను. ఇప్పుడు పాలు పోసేవారికీ, కూరగాయలు అమ్మేవారికీ ఫోన్‌తోనే pay చేస్తాను. మెల్లగా అలవాటవుతోంది.",
        },
        {
          en: "One day, a man called me. He said he was from my bank and asked for my OTP. I said, My bank never asks for my OTP, and I cut the call. My neighbour said, Good! If you ever lose money to fraud, call one nine three zero at once.",
          te: "ఒక రోజు ఒకాయన ఫోన్ చేశారు. బ్యాంక్ నుంచి అని చెప్పి నా OTP అడిగారు. 'మా బ్యాంక్ ఎప్పుడూ OTP అడగదు' అని చెప్పి కాల్ కట్ చేశాను. మా పక్కింటాయన, 'మంచి పని చేశారు! ఎప్పుడైనా మోసంలో డబ్బులు పోతే వెంటనే 1930 కి ఫోన్ చేయండి' అన్నారు.",
        },
        {
          en: "Although phones are useful, I still miss those letters. I've kept every letter my brother wrote. Sometimes I read them on a quiet afternoon. Some old things are too precious to throw away.",
          te: "ఫోన్లు ఉపయోగమే అయినా, ఆ ఉత్తరాలు ఇప్పటికీ గుర్తొస్తాయి. మా అన్నయ్య రాసిన ప్రతి ఉత్తరం దాచుకున్నాను. ఒక్కోసారి ప్రశాంతమైన మధ్యాహ్నం వాటిని చదువుకుంటాను. కొన్ని పాత వస్తువులు పారేయలేనంత విలువైనవి.",
        },
      ],
      questions: [
        {
          prompt: { en: "What is the story about?", te: "ఈ కథ దేని గురించి?" },
          options: ["How keeping in touch has changed", "A trip to Delhi", "Buying a new phone"],
          answer: 0,
        },
        {
          prompt: { en: "Where was the only landline in Salma's street?", te: "సల్మా గారి వీధిలో ఉన్న ఒకే landline ఎక్కడ ఉండేది?" },
          options: ["At the schoolteacher's house", "At the post office", "At the temple"],
          answer: 0,
        },
        {
          prompt: { en: "What was the telegram from Delhi about?", te: "ఢిల్లీ నుంచి వచ్చిన telegram దేని గురించి?" },
          options: ["Her brother's promotion", "Her brother's illness", "A wedding in Delhi"],
          answer: 0,
        },
        {
          prompt: { en: "What did Salma do when a caller asked for her OTP?", te: "ఒకాయన OTP అడిగినప్పుడు సల్మా గారు ఏం చేశారు?" },
          options: ["She refused and cut the call", "She gave him the OTP", "She went to the bank at once"],
          answer: 0,
        },
      ],
    },
  ],
};
