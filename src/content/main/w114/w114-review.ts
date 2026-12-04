import type { Activity, Bi, FixIt, ReviewDay } from "../../types";

/** Week 114, Day 7 (CURRICULUM §6): the automatic review (with a role play from the Conversation Day), a quick round on questions, soft requests and calm corrections, and a story. */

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
  id: "w114-review",
  kind: "review",
  title: { en: "Say It Kindly", te: "మర్యాదగా చెప్పండి" },
  extras: [
    pick(
      "q1",
      "Excuse me, ___ this the bus to Kurnool?",
      "ఎక్స్‌క్యూజ్ మీ, ఇది కర్నూలు బస్సేనా?",
      ["is", "does", "are"],
      0,
      {
        en: "With this and a thing after it, a yes or no question starts with is, not does.",
        te: "this, దాని తర్వాత ఒక వస్తువు ఉంటే అవునా కాదా ప్రశ్న does తో కాదు, is తో మొదలవుతుంది.",
      },
      "question",
    ),
    pick(
      "q2",
      "Could I ___ use your phone for a minute?",
      "వీలైతే మీ ఫోన్ ఒక నిమిషం వాడుకోవచ్చా?",
      ["possibly", "once", "kindly"],
      0,
      {
        en: "Possibly softens your own request; once comes from Telugu ఒకసారి, and kindly is for the other person.",
        te: "possibly మీ అభ్యర్థనని మెత్తబరుస్తుంది; once అనేది 'ఒకసారి' అలవాటు, kindly ఎదుటివాళ్ళ పని గురించి మాత్రమే.",
      },
      "indian-english",
    ),
    pick("q3", "I ordered three ___, not two.", "నేను మూడు దోసెలు ఆర్డర్ చేశాను, రెండు కాదు.", ["dosas", "dosa", "a dosa"], 0, {
      en: "After three, the thing you count takes s, even when Telugu drops it.",
      te: "మూడు అన్న తర్వాత లెక్కపెట్టే వస్తువుకి s వస్తుంది, తెలుగులో వదిలేసినా సరే.",
    }, "plural"),
    pick("q4", "The clinic is open ___ Monday, not Sunday.", "క్లినిక్ సోమవారం తెరిచి ఉంటుంది, ఆదివారం కాదు.", ["on", "in", "at"], 0, {
      en: "Days of the week take on in English; in is for months and years.",
      te: "వారంలో రోజులకి on వాడాలి; in నెలలకి, సంవత్సరాలకి.",
    }, "preposition"),
    pick("q5", "Geetha always ___ to callers in a warm voice.", "గీత గారు ఫోన్ చేసేవాళ్ళతో ఎప్పుడూ ఆప్యాయంగా మాట్లాడతారు.", ["speaks", "speak", "speaking"], 0, {
      en: "One person, like she, takes s on the verb, even with always before it.",
      te: "ఒక్కరైతే (she లాగా) verb కి s వస్తుంది, ముందు always ఉన్నా సరే.",
    }, "he-she-s"),
    pick(
      "q6",
      "You didn't hear the news, did you? ___, I didn't. What happened?",
      "మీకు ఆ వార్త తెలీదు కదా? లేదు, తెలీదు. ఏం జరిగింది?",
      ["No", "Yes", "Not"],
      0,
      {
        en: "You did not hear it, so the answer starts with No, to match didn't.",
        te: "మీరు వినలేదు, అందుకే didn't కి తగ్గట్టు జవాబు No తో మొదలవుతుంది.",
      },
      "negative-answer",
    ),
    {
      id: "story",
      type: "story",
      title: { en: "Same Words, New Friends", te: "అవే మాటలు, కొత్త స్నేహాలు" },
      teller: { en: "Gopal", te: "గోపాల్" },
      voice: "b",
      parts: [
        {
          en: "Last year, I moved to Warangal to live near my brother. I didn't know anyone in our street. I'm a quiet man, and my voice is a little flat.",
          te: "పోయిన సంవత్సరం మా అన్నయ్య దగ్గర ఉండటానికి వరంగల్ వచ్చాను. మా వీధిలో నాకు ఎవరూ తెలీదు. నేను మాట తక్కువ మనిషిని, నా గొంతు కూడా కొంచెం ఒకేలా ఉంటుంది.",
        },
        {
          en: "One day, I went to the pharmacy near our house. I said, Give me BP tablets. The young pharmacist, Ayesha, didn't smile. She gave me the tablets and said nothing.",
          te: "ఒక రోజు మా ఇంటి దగ్గర మందుల షాప్‌కి వెళ్ళాను. 'BP మాత్రలు ఇవ్వండి' అన్నాను. అక్కడ ఉన్న ఆయేషా గారు నవ్వలేదు. మాత్రలు ఇచ్చారు, ఏమీ మాట్లాడలేదు.",
        },
        {
          en: "That evening, I told my neighbour Kavitha about it. She laughed kindly. She said, You sound angry, but you aren't! Try Could I have, and let your voice go up and down.",
          te: "ఆ సాయంత్రం మా పక్కింటి కవిత గారికి ఈ విషయం చెప్పాను. ఆవిడ నవ్వి, 'మీరు కోపంగా వినిపిస్తారు, కానీ మీకు కోపం లేదు! Could I have అని, గొంతు ఎక్కిస్తూ దించుతూ అనండి' అన్నారు.",
        },
        {
          en: "The next week, I went back to the pharmacy. I smiled and said, Good morning. Could I possibly have my BP tablets, please? Ayesha smiled back. She said, Of course! How are you today?",
          te: "తర్వాతి వారం మళ్ళీ మందుల షాప్‌కి వెళ్ళాను. నవ్వుతూ, 'గుడ్ మార్నింగ్. వీలైతే నా BP మాత్రలు ఇస్తారా, ప్లీజ్?' అన్నాను. ఆయేషా గారు కూడా నవ్వి, 'తప్పకుండా! ఈ రోజు ఎలా ఉన్నారు?' అన్నారు.",
        },
        {
          en: "Then she said, Sorry, we have only two strips, not three. I said, That's fine, thank you. I'll come back on Friday. After that, we chatted every time I went there.",
          te: "తర్వాత ఆవిడ, 'sorry, రెండు strips మాత్రమే ఉన్నాయి, మూడు లేవు' అన్నారు. 'పర్వాలేదు, థాంక్స్. శుక్రవారం మళ్ళీ వస్తాను' అన్నాను. అప్పటి నుంచి వెళ్ళిన ప్రతిసారీ కబుర్లు చెప్పుకునేవాళ్ళం.",
        },
        {
          en: "Last month, Ayesha told me she got a job at a big hospital in Hyderabad. I said, Oh, that's wonderful news! Congratulations! My voice went up, and I really meant it.",
          te: "పోయిన నెల ఆయేషా గారు హైదరాబాద్‌లో ఒక పెద్ద హాస్పిటల్‌లో ఉద్యోగం వచ్చిందని చెప్పారు. 'ఓ, ఎంత మంచి వార్త! congratulations!' అన్నాను. నా గొంతు పైకి లేచింది, మనస్ఫూర్తిగా అన్నాను.",
        },
        {
          en: "The same words, in a warmer voice, gave me new friends in a new town. Even at my age, I'm still learning.",
          te: "అవే మాటలు, కొంచెం ఆప్యాయమైన గొంతుతో అంటే, కొత్త ఊళ్ళో కొత్త స్నేహాలు దొరికాయి. ఈ వయసులో కూడా ఇంకా నేర్చుకుంటూనే ఉన్నాను.",
        },
      ],
      questions: [
        {
          prompt: { en: "What is the story about?", te: "ఈ కథ దేని గురించి?" },
          options: ["How a warmer voice brought Gopal new friends", "Buying cheap medicines online", "A new hospital in Warangal"],
          answer: 0,
        },
        {
          prompt: { en: "Why did Gopal move to Warangal?", te: "గోపాల్ గారు వరంగల్ ఎందుకు వచ్చారు?" },
          options: ["To live near his brother", "For a new job", "To open a pharmacy"],
          answer: 0,
        },
        {
          prompt: { en: "What did Gopal say at the pharmacy the second time?", te: "రెండోసారి మందుల షాప్‌లో గోపాల్ గారు ఏమన్నారు?" },
          options: ["Could I possibly have my BP tablets, please?", "Give me BP tablets.", "Only two strips? Why not three?"],
          answer: 0,
        },
        {
          prompt: { en: "Where did Ayesha get a job?", te: "ఆయేషా గారికి ఉద్యోగం ఎక్కడ వచ్చింది?" },
          options: ["At a big hospital in Hyderabad", "At a clinic in Warangal", "At a pharmacy in Guntur"],
          answer: 0,
        },
      ],
    },
  ],
};
