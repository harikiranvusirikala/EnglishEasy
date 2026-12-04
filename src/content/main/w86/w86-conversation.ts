import type { ConversationDay } from "../../types";

/** Week 86, Day 6 (CURRICULUM §6): Conversation Day — the doctor's questions: telling a pharmacist what the doctor asked and told you, and passing a bank officer's questions to a neighbour. */
export const day: ConversationDay = {
  id: "w86-conversation",
  kind: "conversation",
  title: { en: "The Doctor's Questions", te: "డాక్టర్ అడిగిన ప్రశ్నలు" },
  summary: {
    en: "Use the whole week: tell a pharmacist what the doctor asked and told you, and pass on a bank officer's questions to a neighbour who couldn't come.",
    te: "ఈ వారం నేర్చుకున్నదంతా వాడండి: డాక్టర్ గారు ఏం అడిగారో, ఏం చెప్పారో pharmacist కి చెప్పండి; రాలేకపోయిన పక్కింటివారికి బ్యాంక్ ఆఫీసర్ ప్రశ్నలు అందించండి.",
  },
  topics: ["doctor", "pharmacy", "bank"],
  dialogue: {
    id: "d1",
    type: "dialogue",
    title: { en: "After the doctor's visit", te: "డాక్టర్ దగ్గరి నుంచి వచ్చాక" },
    lines: [
      { speaker: { en: "Sarala", te: "సరళ" }, voice: "a", en: "Hello, Ramana! You went to the doctor this morning, didn't you?", te: "హలో, రమణ గారూ! ఈ రోజు పొద్దున డాక్టర్ దగ్గరికి వెళ్ళారు కదా?" },
      { speaker: { en: "Ramana", te: "రమణ" }, voice: "b", en: "Yes, I did. She asked me a lot of questions.", te: "అవును, వెళ్ళాను. ఆవిడ నన్ను చాలా ప్రశ్నలు అడిగారు." },
      { speaker: { en: "Sarala", te: "సరళ" }, voice: "a", en: "Really? What did she ask?", te: "అవునా? ఏం అడిగారు?" },
      { speaker: { en: "Ramana", te: "రమణ" }, voice: "b", en: "First, she asked when the cough had started.", te: "ముందు, దగ్గు ఎప్పుడు మొదలైందని అడిగారు." },
      { speaker: { en: "Sarala", te: "సరళ" }, voice: "a", en: "Did she ask if you smoked?", te: "మీరు smoke చేస్తారా అని అడిగారా?" },
      { speaker: { en: "Ramana", te: "రమణ" }, voice: "b", en: "Yes. I told her I had stopped smoking long ago.", te: "అవును. చాలా ఏళ్ళ క్రితమే smoking మానేశానని ఆవిడకి చెప్పాను." },
      { speaker: { en: "Sarala", te: "సరళ" }, voice: "a", en: "Good. And what did she tell you to do?", te: "మంచిది. మరి ఏం చేయమని చెప్పారు?" },
      { speaker: { en: "Ramana", te: "రమణ" }, voice: "b", en: "She told me to drink warm water and rest for three days.", te: "గోరువెచ్చని నీళ్ళు తాగమని, మూడు రోజులు విశ్రాంతి తీసుకోమని చెప్పారు." },
      { speaker: { en: "Sarala", te: "సరళ" }, voice: "a", en: "Did she ask you to come back?", te: "మళ్ళీ రమ్మన్నారా?" },
      { speaker: { en: "Ramana", te: "రమణ" }, voice: "b", en: "Yes. She asked me to come back next Monday with the X-ray.", te: "అవును. వచ్చే సోమవారం X-ray తో మళ్ళీ రమ్మన్నారు." },
    ],
    questions: [
      {
        prompt: { en: "What are they talking about?", te: "వీళ్ళు దేని గురించి మాట్లాడుతున్నారు?" },
        options: ["Ramana's visit to the doctor", "A trip to the bank", "Sarala's new job"],
        answer: 0,
      },
      {
        prompt: { en: "What did the doctor ask first?", te: "డాక్టర్ గారు మొదట ఏం అడిగారు?" },
        options: ["When the cough had started", "If he had eaten anything", "Where he lived"],
        answer: 0,
      },
      {
        prompt: { en: "What did the doctor tell him to do?", te: "డాక్టర్ గారు ఆయన్ని ఏం చేయమని చెప్పారు?" },
        options: ["Drink warm water and rest", "Stop eating rice", "Walk every morning"],
        answer: 0,
      },
      {
        prompt: { en: "When should Ramana go back to the doctor?", te: "రమణ గారు మళ్ళీ డాక్టర్ దగ్గరికి ఎప్పుడు వెళ్ళాలి?" },
        options: ["Next Monday", "Tomorrow", "After a month"],
        answer: 0,
      },
    ],
  },
  situations: [
    {
      id: "s1",
      type: "situation",
      fixIt: "question",
      situation: {
        en: "The doctor asked you: Do you take any tablets? Tell the pharmacist what she asked.",
        te: "డాక్టర్ గారు మిమ్మల్ని Do you take any tablets? అని అడిగారు. ఆవిడ ఏం అడిగారో pharmacist కి చెప్పండి.",
      },
      expected: ["She asked if I took any tablets.", "The doctor asked whether I took any tablets.", "She asked if I was taking any tablets."],
      options: ["She asked if I took any tablets.", "She asked do I take any tablets.", "She asked me that I took any tablets."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "plural",
      situation: {
        en: "The doctor told you to take the tablet twice a day for five days. Tell the pharmacist.",
        te: "ఈ tablet రోజుకి రెండు సార్లు, ఐదు రోజులు వేసుకోమని డాక్టర్ గారు చెప్పారు. pharmacist కి చెప్పండి.",
      },
      expected: ["She told me to take it twice a day for five days.", "The doctor told me to take it twice a day for five days.", "Twice a day for five days."],
      options: ["She told me to take it twice a day for five days.", "She told me to take it twice a day for five day.", "She told me take it twice a day for five days."],
      answer: 0,
    },
    {
      id: "s3",
      type: "situation",
      fixIt: "he-she-s",
      situation: {
        en: "Your neighbour Fatima asks about the bank officer. Say he needs her signature on the form.",
        te: "పక్కింటి ఫాతిమా గారు బ్యాంక్ ఆఫీసర్ గురించి అడుగుతున్నారు. form మీద ఆవిడ సంతకం ఆయనకి కావాలని చెప్పండి.",
      },
      expected: ["He needs your signature on the form.", "The officer needs your signature.", "He wants your signature on the form."],
      options: ["He needs your signature on the form.", "He need your signature on the form.", "He is needing your signature on the form."],
      answer: 0,
    },
  ],
  roleplays: [
    {
      id: "r1",
      type: "roleplay",
      title: { en: "At the medical shop", te: "మెడికల్ షాప్‌లో" },
      scene: {
        en: "You have just seen the doctor about a cough. Now you are at the medical shop with the prescription. Satish is the pharmacist.",
        te: "దగ్గు గురించి ఇప్పుడే డాక్టర్ గారిని కలిశారు. ఇప్పుడు prescription తో మెడికల్ షాప్‌లో ఉన్నారు. pharmacist సతీష్ గారు.",
      },
      partner: { en: "Satish (the pharmacist)", te: "సతీష్ (pharmacist)" },
      voice: "b",
      skills: [
        { id: "report", label: { en: "Passing on what the doctor said", te: "డాక్టర్ చెప్పింది అందించడం" } },
        { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
      ],
      turns: [
        {
          partner: "Good evening. Do you have a prescription?",
          te: "గుడ్ ఈవెనింగ్. prescription ఉందా?",
          hint: { en: "Say yes, give it to him, and say the doctor wrote it this morning.", te: "అవును అని చెప్పి, ఆయనకి ఇచ్చి, డాక్టర్ గారు ఈ రోజు పొద్దున రాశారని చెప్పండి." },
          replies: [
            { say: "Yes, here it is. The doctor wrote it this morning.", good: true, skill: "polite" },
            { say: "Yes, here it is. Doctor wrote it this morning.", good: false, skill: "polite", fixIt: "article" },
          ],
        },
        {
          partner: "Did the doctor say how many days to take this?",
          te: "ఇది ఎన్ని రోజులు వేసుకోవాలో డాక్టర్ గారు చెప్పారా?",
          hint: { en: "Say yes, and pass on her instruction: five days, after food.", te: "అవును అని చెప్పి, ఆవిడ చెప్పిన సూచన అందించండి: ఐదు రోజులు, భోజనం తర్వాత." },
          replies: [
            { say: "Yes. She told me to take it for five days, after food.", good: true, skill: "report" },
            { say: "Yes. She said me to take it for five days, after food.", good: false, skill: "report" },
          ],
        },
        {
          partner: "Okay. Did she ask if you had any allergies?",
          te: "సరే. మీకు ఏమైనా allergies ఉన్నాయా అని ఆవిడ అడిగారా?",
          hint: { en: "Say yes, and pass on what you told her about penicillin.", te: "అవును అని చెప్పి, penicillin గురించి ఆవిడకి ఏం చెప్పారో చెప్పండి." },
          replies: [
            { say: "Yes. I told her I was allergic to penicillin.", good: true, skill: "report" },
            {
              say: "Why are you asking? Just give me the tablets.",
              good: false,
              skill: "polite",
              react: { en: "I'm only checking that the medicine is safe for you.", te: "మందు మీకు పడుతుందో లేదో చూస్తున్నానండీ, అంతే." },
            },
          ],
        },
        {
          partner: "Good. This one has no penicillin. Anything else?",
          te: "మంచిది. దీంట్లో penicillin లేదు. ఇంకేమైనా కావాలా?",
          hint: { en: "Say the doctor wanted you to buy a thermometer too.", te: "ఒక thermometer కూడా కొనమని డాక్టర్ గారు చెప్పారని చెప్పండి." },
          replies: [
            { say: "Yes. She asked me to buy a thermometer as well.", good: true, skill: "report" },
            { say: "Yes. She asked me to buy thermometer as well.", good: false, skill: "report", fixIt: "article" },
          ],
        },
        {
          partner: "Here you are. That's 340 rupees in all.",
          te: "ఇదిగోండి. మొత్తం 340 రూపాయలు.",
          hint: { en: "Pay him, thank him, and say goodbye.", te: "డబ్బులు ఇచ్చి, థాంక్స్ చెప్పి, వెళ్ళొస్తానని చెప్పండి." },
          replies: [
            { say: "Here's 340 rupees. Thank you very much. Bye!", good: true, skill: "polite" },
            { say: "Here's 340 rupee. Thank you very much. Bye!", good: false, skill: "polite", fixIt: "plural" },
          ],
        },
      ],
    },
    {
      id: "r2",
      type: "roleplay",
      title: { en: "The bank officer's questions", te: "బ్యాంక్ ఆఫీసర్ ప్రశ్నలు" },
      scene: {
        en: "Your neighbour Fatima was unwell, so you went to her bank to ask about her pension account. Now you are back at her door.",
        te: "పక్కింటి ఫాతిమా గారికి ఒంట్లో బాగోలేదు, అందుకే ఆవిడ pension account గురించి అడగడానికి మీరు బ్యాంక్‌కి వెళ్ళారు. ఇప్పుడు ఆవిడ ఇంటికి తిరిగొచ్చారు.",
      },
      partner: { en: "Fatima (your neighbour)", te: "ఫాతిమా (పక్కింటివారు)" },
      skills: [
        { id: "report", label: { en: "Passing on questions", te: "అడిగిన ప్రశ్నలు చెప్పడం" } },
        { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
      ],
      turns: [
        {
          partner: "Thank you for going to the bank for me! What did the officer say?",
          te: "నా కోసం బ్యాంక్‌కి వెళ్ళినందుకు థాంక్స్ అండీ! ఆఫీసర్ ఏమన్నారు?",
          hint: { en: "Pass on his question about her KYC: the date she last did it.", te: "ఆవిడ KYC గురించి ఆయన ప్రశ్న చెప్పండి: చివరిసారి ఎప్పుడు చేయించారని." },
          replies: [
            { say: "He asked when you had last updated your KYC.", good: true, skill: "report" },
            { say: "He asked when did you last update your KYC.", good: false, skill: "report", fixIt: "question" },
          ],
        },
        {
          partner: "Two years ago, I think. Did he ask anything else?",
          te: "రెండేళ్ళ క్రితం అనుకుంటా. ఇంకా ఏమైనా అడిగారా?",
          hint: { en: "Say yes: he wanted to know whether she still lived at the same address.", te: "అవును అని చెప్పండి: ఆవిడ ఇంకా అదే address లో ఉంటున్నారా అని ఆయన తెలుసుకోవాలనుకున్నారు." },
          replies: [
            { say: "Yes. He asked if you still lived at the same address.", good: true, skill: "report" },
            { say: "He wanted to know whether you still lived here.", good: true, skill: "report" },
            { say: "Yes. He asked are you still living at the same address.", good: false, skill: "report", fixIt: "question" },
          ],
        },
        {
          partner: "Yes, I do. Is there anything I have to do?",
          te: "అవును, ఇక్కడే ఉంటున్నాను. నేను ఏమైనా చేయాలా?",
          hint: { en: "Pass on his request: she should come with her Aadhaar card and passbook.", te: "ఆయన అడిగింది చెప్పండి: ఆవిడ ఆధార్ కార్డ్, passbook తో రావాలి." },
          replies: [
            { say: "He asked you to come with your Aadhaar card and passbook.", good: true, skill: "report" },
            {
              say: "Next time please go yourself. I lost my whole morning.",
              good: false,
              skill: "polite",
              react: { en: "Oh! I'm so sorry. I was not well, that's all.", te: "అయ్యో! చాలా సారీ అండీ. నాకు ఒంట్లో బాగోలేదు, అంతే." },
            },
          ],
        },
        {
          partner: "Did he say when I should come?",
          te: "నేను ఎప్పుడు రావాలో ఆయన చెప్పారా?",
          hint: { en: "Pass on the time he gave: any weekday morning, before twelve.", te: "ఆయన చెప్పిన టైమ్ చెప్పండి: వారంలో ఏ రోజైనా పొద్దున, పన్నెండు లోపు." },
          replies: [
            { say: "He said you could come any weekday morning, before twelve.", good: true, skill: "report" },
            { say: "He told you could come any weekday morning, before twelve.", good: false, skill: "report" },
          ],
        },
        {
          partner: "That's easy. Thank you so much for your help.",
          te: "అది సులువే. మీ సహాయానికి చాలా థాంక్స్ అండీ.",
          hint: { en: "Say it was no trouble, and wish her good health.", te: "ఇబ్బంది ఏమీ లేదని చెప్పి, ఆవిడ ఆరోగ్యంగా ఉండాలని చెప్పండి." },
          replies: [
            { say: "It was no trouble at all. Take care of your health.", good: true, skill: "polite" },
            { say: "No mention. Take rest and get well soon.", good: false, skill: "polite", fixIt: "indian-english" },
          ],
        },
      ],
    },
  ],
};
