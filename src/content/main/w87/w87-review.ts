import type { Activity, Bi, FixIt, ReviewDay } from "../../types";

/** Week 87, Day 7 (CURRICULUM §6): the automatic review (with a role play from the Conversation Day), a quick round on the passive in every tense, and a story. */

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
  id: "w87-review",
  kind: "review",
  title: { en: "Has It Been Done?", te: "పని అయిందా?" },
  extras: [
    pick(
      "q1",
      "My parcel has ___ sent, but it hasn't come.",
      "నా పార్సెల్ పంపించేశారు, కానీ ఇంకా రాలేదు.",
      ["been", "being", "be"],
      0,
      {
        en: "After has, use been with the done word; being is for work going on now.",
        te: "has తర్వాత been, done word రావాలి; being ఇప్పుడు జరుగుతున్న పనికి.",
      },
      "be",
    ),
    pick("q2", "Your certificate will ___ issued on Friday.", "మీ సర్టిఫికెట్ శుక్రవారం ఇస్తారు.", ["be", "been", "is"], 0, {
      en: "After will, use be and then the done word; been never comes straight after will.",
      te: "will తర్వాత be, తర్వాత done word; will తర్వాత నేరుగా been రాదు.",
    }),
    pick("q3", "The road outside is ___ dug up for new pipes.", "కొత్త పైపుల కోసం బయట రోడ్డు తవ్వుతున్నారు.", ["being", "been", "be"], 0, {
      en: "Work going on now uses is being; is been is never correct English.",
      te: "ఇప్పుడు జరుగుతున్న పనికి is being; is been ఎప్పుడూ తప్పే.",
    }),
    pick("q4", "The cheque ___ deposited last Monday.", "పోయిన సోమవారం చెక్కు డిపాజిట్ అయింది.", ["was", "has been", "is"], 0, {
      en: "Last Monday is a finished time, so use was, never has been.",
      te: "last Monday అయిపోయిన సమయం, అందుకే was; has been కాదు.",
    }),
    pick(
      "q5",
      "My complaint has been pending ___ three weeks.",
      "మూడు వారాలుగా నా కంప్లైంట్ పెండింగ్‌లో ఉంది.",
      ["for", "since", "from"],
      0,
      {
        en: "For goes with a length of time like three weeks; since needs a starting point like Monday.",
        te: "three weeks లాంటి కాలానికి for; since కి Monday లాంటి మొదలైన రోజు కావాలి.",
      },
      "duration",
    ),
    pick(
      "q6",
      "The delivery person usually ___ before noon.",
      "డెలివరీ చేసేవారు మామూలుగా మధ్యాహ్నం లోపు వస్తారు.",
      ["comes", "come", "is coming"],
      0,
      {
        en: "One person with a habit takes s on the verb; usually never goes with is coming.",
        te: "ఒక్కరి అలవాటుకి verb కి s కావాలి; usually తో is coming రాదు.",
      },
      "he-she-s",
    ),
    {
      id: "story",
      type: "story",
      title: { en: "The Parcel From Warangal", te: "వరంగల్ నుంచి పార్సెల్" },
      teller: { en: "Ramesh", te: "రమేష్" },
      voice: "b",
      parts: [
        {
          en: "Last month, I needed my old school certificate for my pension papers. It was kept safely at my sister's house in Warangal. So she sent it to me in Vijayawada by courier.",
          te: "పోయిన నెల నా పెన్షన్ కాగితాల కోసం నా పాత స్కూల్ సర్టిఫికెట్ అవసరమైంది. అది వరంగల్‌లో మా అక్కయ్య ఇంట్లో భద్రంగా ఉంది. అందుకే ఆవిడ దాన్ని courier లో విజయవాడకి పంపించారు.",
        },
        {
          en: "The next day, she sent me the tracking number. I checked it every morning. The page said, Your parcel has been dispatched. Then for four days, nothing changed.",
          te: "మర్నాడు ఆవిడ నాకు tracking number పంపించారు. నేను రోజూ పొద్దున చెక్ చేశాను. 'మీ పార్సెల్ dispatch అయింది' అని పేజీలో ఉంది. తర్వాత నాలుగు రోజులు ఏమీ మారలేదు.",
        },
        {
          en: "I was worried. The certificate was more than fifty years old, and I had no copy. I called the courier office. A young man said, Your parcel is being checked at the Hyderabad office. Please don't worry.",
          te: "నాకు కంగారుగా ఉంది. ఆ సర్టిఫికెట్ యాభై ఏళ్ళ కంటే పాతది, దాని కాపీ కూడా లేదు. courier ఆఫీస్‌కి ఫోన్ చేశాను. 'మీ పార్సెల్‌ని హైదరాబాద్ ఆఫీస్‌లో చెక్ చేస్తున్నారు. కంగారు పడకండి' అని ఒక యువకుడు చెప్పారు.",
        },
        {
          en: "Two more days passed. I called again, firmly but politely. I said, I was told it would come in three days, but it hasn't been delivered. Could you tell me where it is?",
          te: "ఇంకో రెండు రోజులు గడిచాయి. మళ్ళీ ఫోన్ చేశాను, గట్టిగా కానీ మర్యాదగా. 'మూడు రోజుల్లో వస్తుందని నాకు చెప్పారు, కానీ ఇంకా డెలివరీ కాలేదు. అది ఎక్కడుందో చెప్తారా?' అన్నాను.",
        },
        {
          en: "This time, a lady checked very carefully. She said, I'm sorry. Your parcel was sent to Vizianagaram by mistake. It will be sent back to Vijayawada today.",
          te: "ఈసారి ఒకావిడ చాలా జాగ్రత్తగా చూశారు. 'సారీ అండీ. పొరపాటున మీ పార్సెల్ విజయనగరం పంపించారు. ఈ రోజే తిరిగి విజయవాడకి పంపిస్తారు' అన్నారు.",
        },
        {
          en: "On Saturday morning, the doorbell rang. My parcel was finally here! The certificate was safe, wrapped in plastic. I called my sister at once, and we both laughed.",
          te: "శనివారం పొద్దున డోర్‌బెల్ మోగింది. చివరికి నా పార్సెల్ వచ్చింది! సర్టిఫికెట్ ప్లాస్టిక్‌లో చుట్టి భద్రంగా ఉంది. వెంటనే మా అక్కయ్యకి ఫోన్ చేశాను, ఇద్దరం నవ్వుకున్నాం.",
        },
        {
          en: "Now I tell everyone: keep your tracking number, and follow up politely. Don't shout, but don't give up either.",
          te: "ఇప్పుడు అందరికీ చెప్తాను: tracking number దగ్గర పెట్టుకోండి, మర్యాదగా ఫాలో అప్ చేయండి. అరవకండి, కానీ వదిలేయకండి కూడా.",
        },
      ],
      questions: [
        {
          prompt: { en: "What is the story about?", te: "ఈ కథ దేని గురించి?" },
          options: ["A parcel that went to the wrong town", "A new pension scheme", "A holiday in Warangal"],
          answer: 0,
        },
        {
          prompt: { en: "What was in the parcel?", te: "పార్సెల్‌లో ఏముంది?" },
          options: ["His old school certificate", "His pension book", "A gift from his sister"],
          answer: 0,
        },
        {
          prompt: { en: "Where was the parcel sent by mistake?", te: "పొరపాటున పార్సెల్ ఎక్కడికి పంపించారు?" },
          options: ["To Vizianagaram", "To Hyderabad", "To Warangal"],
          answer: 0,
        },
        {
          prompt: { en: "How did Ramesh speak on his second call?", te: "రెండోసారి ఫోన్ చేసినప్పుడు రమేష్ గారు ఎలా మాట్లాడారు?" },
          options: ["Firmly but politely", "Angrily, with shouting", "Very softly, in Telugu"],
          answer: 0,
        },
      ],
    },
  ],
};
