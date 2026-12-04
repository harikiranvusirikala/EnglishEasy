import type { Activity, Bi, FixIt, ReviewDay } from "../../types";

/** Week 91, Day 7 (CURRICULUM §6): the automatic review (with a role play from the Conversation Day), a quick round on the week's phrasal verbs and the Fix-it errors, and a story. */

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
  id: "w91-review",
  kind: "review",
  title: { en: "Friends We Can Count On", te: "మనం నమ్ముకునే స్నేహితులు" },
  extras: [
    pick("q1", "We had a small quarrel, but we made ___ the next day.", "మా మధ్య చిన్న గొడవ అయింది, కానీ మర్నాడే మళ్ళీ కలిసిపోయాం.", ["up", "off", "down"], 0, {
      en: "Make up means become friends again after a quarrel, and it always takes up.",
      te: "make up అంటే గొడవ తర్వాత మళ్ళీ కలిసిపోవడం; దానికి ఎప్పుడూ up వస్తుంది.",
    }),
    pick("q2", "The rain was so heavy that the match was called ___.", "వర్షం చాలా ఎక్కువగా ఉండటంతో మ్యాచ్‌ని రద్దు చేశారు.", ["off", "on", "up"], 0, {
      en: "Call off means cancel, so the match will not happen at all.",
      te: "call off అంటే రద్దు చేయడం; మ్యాచ్ అసలు జరగదు.",
    }),
    pick("q3", "Smoking is bad for you. Please ___.", "సిగరెట్ ఆరోగ్యానికి మంచిది కాదు. దాన్ని మానేయండి.", ["give it up", "give up it", "give it"], 0, {
      en: "With it, the small word sits in the middle of give up, and up stays at the end.",
      te: "it వస్తే give up మధ్యలో వస్తుంది; up చివర ఉండాల్సిందే.",
    }),
    pick(
      "q4",
      "Dr Prasad ___ after everyone in our colony.",
      "డాక్టర్ ప్రసాద్ గారు మా కాలనీలో అందరినీ చూసుకుంటారు.",
      ["looks", "look", "is look"],
      0,
      {
        en: "One person, like Dr Prasad, adds s to the verb; Telugu has no such change.",
        te: "ఒక్కరైతే (డాక్టర్ ప్రసాద్ గారి లాగా) verb కి s చేర్చాలి; తెలుగులో ఇలాంటి మార్పు ఉండదు.",
      },
      "he-she-s",
    ),
    pick(
      "q5",
      "I ___ Venkat since our school days.",
      "వెంకట్ గారు నాకు స్కూల్ రోజుల నుంచి తెలుసు.",
      ["have known", "know", "am knowing"],
      0,
      {
        en: "With since, English needs have known. Telugu తెలుసు stays in the present, so we copy it.",
        te: "since ఉంటే have known కావాలి. తెలుగు 'తెలుసు' present లోనే ఉంటుంది, అందుకే ఈ తప్పు.",
      },
      "duration",
    ),
    pick(
      "q6",
      "I'll be ___ next week, so please look after my plants.",
      "వచ్చే వారం నేను ఊళ్ళో ఉండను, అందుకే నా మొక్కల్ని చూసుకోండి.",
      ["out of town", "out of station", "out from town"],
      0,
      {
        en: "Out of station is old Indian office English; everyone understands out of town.",
        te: "out of station పాత Indian office మాట; out of town అందరికీ అర్థమవుతుంది.",
      },
      "indian-english",
    ),
    {
      id: "story",
      type: "story",
      title: { en: "Two Old Friends", te: "ఇద్దరు పాత స్నేహితులు" },
      teller: { en: "Srinivas", te: "శ్రీనివాస్" },
      voice: "b",
      parts: [
        {
          en: "Our walking group in Warangal has twelve members. We meet at the park gate at six every morning. Most of us are retired, and we all get along very well. But last winter, two of our members fell out.",
          te: "వరంగల్‌లో మా walking group లో పన్నెండు మంది ఉన్నారు. రోజూ పొద్దున ఆరింటికి పార్క్ గేట్ దగ్గర కలుస్తాం. మాలో చాలా మంది రిటైర్ అయినవాళ్ళే, అందరం బాగా కలిసిపోతాం. కానీ పోయిన చలికాలం మాలో ఇద్దరు గొడవ పడ్డారు.",
        },
        {
          en: "Ramana and Gopal have been friends since their school days. One morning at tea, Gopal brought up the parking problem in our colony. Ramana didn't agree with him at all. They had a big quarrel, and after that they stopped talking.",
          te: "రమణ గారు, గోపాల్ గారు స్కూల్ రోజుల నుంచి స్నేహితులు. ఒక రోజు పొద్దున టీ తాగుతుండగా గోపాల్ గారు మా కాలనీ parking సమస్య గురించి ప్రస్తావించారు. రమణ గారు అస్సలు ఒప్పుకోలేదు. ఇద్దరూ పెద్ద గొడవ పడ్డారు, ఆ తర్వాత మాట్లాడుకోవడం మానేశారు.",
        },
        {
          en: "For two months, they walked at different times. We had planned a picnic, but we kept putting it off. Without those two, it didn't feel right.",
          te: "రెండు నెలలు వాళ్ళు వేరు వేరు టైమ్‌లలో నడిచారు. మేము picnic అనుకున్నాం, కానీ వాయిదా వేస్తూనే ఉన్నాం. వాళ్ళిద్దరూ లేకుండా అది సరిగ్గా అనిపించలేదు.",
        },
        {
          en: "Then one wet morning, Gopal slipped on the track and hurt his ankle. He couldn't walk for three weeks. Guess who looked after him? It was Ramana. He brought fruit, did his shopping and sat with him every evening.",
          te: "ఒక రోజు పొద్దున వర్షానికి తడిసిన track మీద గోపాల్ గారు జారిపడి, చీలమండ దెబ్బ తగిలించుకున్నారు. మూడు వారాలు నడవలేకపోయారు. ఆయన్ని ఎవరు చూసుకున్నారో ఊహించండి? రమణ గారే. పండ్లు తెచ్చారు, సరుకులు తెచ్చిపెట్టారు, రోజూ సాయంత్రం ఆయన దగ్గర కూర్చున్నారు.",
        },
        {
          en: "Gopal was surprised. He said, I let you down, but you didn't let me down. Ramana just laughed. He said, Friends look out for each other. They made up that very day.",
          te: "గోపాల్ గారు ఆశ్చర్యపోయారు. 'నేను మిమ్మల్ని నిరాశపరిచాను, కానీ మీరు నన్ను నిరాశపరచలేదు' అన్నారు. రమణ గారు నవ్వేశారు. 'స్నేహితులు ఒకరినొకరు కనిపెట్టుకుని ఉంటారు' అన్నారు. ఆ రోజే ఇద్దరూ మళ్ళీ కలిసిపోయారు.",
        },
        {
          en: "Gopal gave up something that month. He gave up arguing at tea! And Ramana took up a new habit. Now he walks Gopal home every morning.",
          te: "ఆ నెల గోపాల్ గారు ఒకటి మానేశారు. టీ దగ్గర వాదించడం మానేశారు! రమణ గారు ఒక కొత్త అలవాటు మొదలుపెట్టారు. ఇప్పుడు రోజూ పొద్దున గోపాల్ గారిని ఇంటి దాకా దింపి వస్తారు.",
        },
        {
          en: "Last Sunday, we finally went ahead with our picnic at the lake. Ramana and Gopal sat together and shared one plate of pulihora. Everyone in the group looks up to them now. Old friends are worth keeping, aren't they?",
          te: "పోయిన ఆదివారం చివరికి చెరువు దగ్గర మా picnic జరిపాం. రమణ గారు, గోపాల్ గారు పక్కపక్కనే కూర్చుని ఒకే ప్లేట్ పులిహోర పంచుకున్నారు. ఇప్పుడు గ్రూప్‌లో అందరూ వాళ్ళని గౌరవిస్తారు. పాత స్నేహాలు నిలబెట్టుకోవాలి కదా?",
        },
      ],
      questions: [
        {
          prompt: { en: "What is the story mainly about?", te: "ఈ కథ ముఖ్యంగా దేని గురించి?" },
          options: ["Two old friends who fell out and made up", "A picnic that was called off", "A new member of the walking group"],
          answer: 0,
        },
        {
          prompt: { en: "What did Ramana and Gopal quarrel about?", te: "రమణ గారు, గోపాల్ గారు దేని గురించి గొడవ పడ్డారు?" },
          options: ["The parking problem in the colony", "The date of the picnic", "The walking time"],
          answer: 0,
        },
        {
          prompt: { en: "Who looked after Gopal when he hurt his ankle?", te: "గోపాల్ గారికి దెబ్బ తగిలినప్పుడు ఎవరు చూసుకున్నారు?" },
          options: ["Ramana", "Srinivas", "A nurse"],
          answer: 0,
        },
        {
          prompt: { en: "Where did the group have their picnic?", te: "గ్రూప్ picnic ఎక్కడ జరిగింది?" },
          options: ["At the lake", "At the park gate", "At Gopal's house"],
          answer: 0,
        },
      ],
    },
  ],
};
