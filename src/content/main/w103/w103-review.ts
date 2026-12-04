import type { Activity, Bi, FixIt, ReviewDay } from "../../types";

/** Week 103, Day 7 (CURRICULUM §6): the automatic review (with a role play from the Conversation Day), a quick round on the week's Fix-it errors, and a story. */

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
  id: "w103-review",
  kind: "review",
  title: { en: "The Right Tone, Every Time", te: "ప్రతిసారీ సరైన మాట తీరు" },
  extras: [
    pick(
      "q1",
      "Please ___ to me by Monday.",
      "సోమవారం లోపు నాకు జవాబు చెప్పండి.",
      ["get back", "revert back", "reply back"],
      0,
      {
        en: "Revert and reply already mean answer, so back is extra; get back to me is clear everywhere.",
        te: "revert, reply అంటేనే జవాబు ఇవ్వడం, back అదనం; get back to me అంటే ఎక్కడైనా అర్థమవుతుంది.",
      },
      "indian-english",
    ),
    pick(
      "q2",
      "I ___ for my pension papers since June.",
      "జూన్ నుంచి నా పెన్షన్ కాగితాల కోసం ఎదురుచూస్తున్నాను.",
      ["have been waiting", "am waiting", "wait"],
      0,
      {
        en: "Since June shows a wait that is still going on, so English uses have been, not the present.",
        te: "since June అంటే ఇంకా కొనసాగుతున్న ఎదురుచూపు, అందుకే వర్తమానం కాదు, have been వాడాలి.",
      },
      "duration",
    ),
    pick(
      "q3",
      "Our secretary ___ the minutes on WhatsApp after every meeting.",
      "ప్రతి మీటింగ్ తర్వాత మా secretary గారు minutes ని WhatsApp లో పంపుతారు.",
      ["sends", "send", "sending"],
      0,
      {
        en: "One secretary is he or she, so the verb takes s, though Telugu పంపుతారు sounds like many.",
        te: "ఒక్క secretary అంటే he లేదా she, అందుకే verb కి s; తెలుగు 'పంపుతారు' ఎక్కువమందిలా వినిపించినా ఒక్కరే.",
      },
      "he-she-s",
    ),
    pick(
      "q4",
      "I am ___ old student of this college.",
      "నేను ఈ కాలేజీ పూర్వ విద్యార్థిని.",
      ["an", "a", "the"],
      0,
      {
        en: "Old starts with a vowel sound, so it takes an; Telugu has no word like a or an.",
        te: "old అచ్చు శబ్దంతో మొదలవుతుంది, అందుకే an; తెలుగులో a, an లాంటి పదాలు ఉండవు.",
      },
      "article",
    ),
    pick(
      "q5",
      "I ___ the secretary very well, so I'll call her.",
      "secretary గారు నాకు బాగా తెలుసు, అందుకే నేనే ఫోన్ చేస్తాను.",
      ["know", "am knowing", "knowing"],
      0,
      {
        en: "Know is a state, not an action, so it never takes -ing in English.",
        te: "know ఒక స్థితి, పని కాదు; అందుకే ఇంగ్లీష్‌లో దానికి -ing రాదు.",
      },
      "state-ing",
    ),
    pick(
      "q6",
      "Sorry, Padma, I ___ busy tonight. Let's meet tomorrow!",
      "సారీ పద్మా, ఈ రాత్రి నేను బిజీ. రేపు కలుద్దాం!",
      ["am", "is", "be"],
      0,
      {
        en: "With I, always use am; Telugu నేను బిజీ needs no extra word, but English does.",
        te: "I తో ఎప్పుడూ am; తెలుగులో 'నేను బిజీ' అని ఊరికే అంటాం, కానీ ఇంగ్లీష్‌లో am తప్పనిసరి.",
      },
      "be",
    ),
    {
      id: "story",
      type: "story",
      title: { en: "Dear Sir, My Old Friend", te: "డియర్ సర్, నా పాత స్నేహితుడు" },
      teller: { en: "Narayana", te: "నారాయణ" },
      voice: "b",
      parts: [
        {
          en: "Last month, I had two emails to write. The first was to my bank manager. The second was to my old friend Joseph. He was moving to Hyderabad, and I wanted to wish him well.",
          te: "పోయిన నెల నేను రెండు email లు రాయాలి. మొదటిది నా బ్యాంక్ మేనేజర్ గారికి. రెండోది నా పాత స్నేహితుడు జోసెఫ్‌కి. ఆయన హైదరాబాద్‌కి వెళ్ళిపోతున్నారు, ఆయనకి మంచి జరగాలని చెప్పాలనుకున్నాను.",
        },
        {
          en: "I wrote to the bank first, very carefully. Dear Sir or Madam, I am writing regarding my pension account. I would be grateful if you could give me an appointment on Monday. Yours faithfully, Narayana.",
          te: "ముందు బ్యాంక్‌కి చాలా జాగ్రత్తగా రాశాను. 'సర్ లేదా మేడమ్ గారికి, నా పెన్షన్ అకౌంట్ గురించి రాస్తున్నాను. సోమవారం నాకు అపాయింట్‌మెంట్ ఇస్తే చాలా ఉపకారం. ఇట్లు, నారాయణ.'",
        },
        {
          en: "Then I wrote to Joseph: Hi Joseph, all the best in Hyderabad! Don't forget us, and take care! It was late, and my reading glasses were on the table. I pressed send twice and went to bed.",
          te: "తర్వాత జోసెఫ్‌కి రాశాను. 'హాయ్ జోసెఫ్, హైదరాబాద్‌లో అంతా మంచి జరగాలి! మమ్మల్ని మర్చిపోకండి, జాగ్రత్త!' అప్పటికే ఆలస్యమైంది, నా కళ్ళద్దాలు టేబుల్ మీద ఉన్నాయి. రెండుసార్లు send నొక్కి పడుకున్నాను.",
        },
        {
          en: "The next morning, my phone rang. It was Joseph, and he was laughing. Narayana, he said, since when do you call me Sir? And why do you want an appointment with me on Monday?",
          te: "మర్నాడు పొద్దున నా ఫోన్ మోగింది. జోసెఫ్, నవ్వుతున్నారు. 'నారాయణా, నన్ను ఎప్పటి నుంచి Sir అని పిలుస్తున్నారు? సోమవారం నాతో అపాయింట్‌మెంట్ ఎందుకు?' అన్నారు.",
        },
        {
          en: "I checked my phone. Oh no! I had sent the bank email to Joseph. And the bank manager had my message: Hi, all the best in Hyderabad! Don't forget us.",
          te: "ఫోన్ చూశాను. అయ్యో! బ్యాంక్ email ని జోసెఫ్‌కి పంపేశాను. బ్యాంక్ మేనేజర్ గారికి నా మెసేజ్ వెళ్ళింది: 'హాయ్, హైదరాబాద్‌లో అంతా మంచి జరగాలి! మమ్మల్ని మర్చిపోకండి.'",
        },
        {
          en: "I called the bank at once. Good morning, I said, I'm calling regarding an email I sent by mistake. The manager, Mrs Salma, was very kind. She said, Don't worry, sir, it made our whole office smile.",
          te: "వెంటనే బ్యాంక్‌కి ఫోన్ చేశాను. 'గుడ్ మార్నింగ్, పొరపాటున పంపిన ఒక email గురించి ఫోన్ చేస్తున్నాను' అన్నాను. మేనేజర్ సల్మా గారు చాలా మంచిగా మాట్లాడారు. 'పర్వాలేదు సర్, మా ఆఫీసంతా నవ్వుకున్నాం' అన్నారు.",
        },
        {
          en: "She gave me an appointment for Monday, and Joseph still teases me about it. Now I check every message twice before I press send. Dear Sir for the bank, Hi for my friends, and my glasses always on my nose!",
          te: "ఆవిడ సోమవారం అపాయింట్‌మెంట్ ఇచ్చారు, జోసెఫ్ ఇప్పటికీ దీని గురించి ఏడిపిస్తూనే ఉన్నారు. ఇప్పుడు send నొక్కే ముందు ప్రతి మెసేజ్ రెండుసార్లు చూస్తాను. బ్యాంక్‌కి Dear Sir, స్నేహితులకి Hi, కళ్ళద్దాలు ఎప్పుడూ ముక్కు మీదే!",
        },
      ],
      questions: [
        {
          prompt: { en: "What is the story about?", te: "ఈ కథ దేని గురించి?" },
          options: ["Two emails sent to the wrong people", "Opening a new bank account", "A trip to Hyderabad with a friend"],
          answer: 0,
        },
        {
          prompt: { en: "Why did Narayana write to the bank?", te: "నారాయణ గారు బ్యాంక్‌కి ఎందుకు రాశారు?" },
          options: ["To ask for an appointment", "To close his account", "To ask for a loan"],
          answer: 0,
        },
        {
          prompt: { en: "Why was Joseph laughing?", te: "జోసెఫ్ గారు ఎందుకు నవ్వుతున్నారు?" },
          options: ["He got the formal bank email.", "He saw a funny photo.", "He heard a joke at the bank."],
          answer: 0,
        },
        {
          prompt: { en: "What does Narayana do now?", te: "ఇప్పుడు నారాయణ గారు ఏం చేస్తారు?" },
          options: ["He checks every message twice.", "He only writes letters by post.", "He asks Joseph to write for him."],
          answer: 0,
        },
      ],
    },
  ],
};
