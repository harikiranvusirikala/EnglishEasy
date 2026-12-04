import type { ConversationDay } from "../../types";

/** Week 93, Day 6 (CURRICULUM §6): Conversation Day — planning the colony's New Year get-together: the date, food and budget with the committee, and choosing between two places for a club trip. */
export const day: ConversationDay = {
  id: "w93-conversation",
  kind: "conversation",
  title: { en: "Planning the New Year Get-Together", te: "న్యూ ఇయర్ గెట్-టుగెదర్ ప్లాన్" },
  summary: {
    en: "Use the whole week: plan the colony's New Year get-together with the committee, and choose between two places for a club trip.",
    te: "ఈ వారం నేర్చుకున్నదంతా వాడండి: కమిటీతో కలిసి కాలనీ న్యూ ఇయర్ గెట్-టుగెదర్ ప్లాన్ చేయండి, క్లబ్ ట్రిప్‌కి రెండు చోట్లలో ఒకటి ఎంచుకోండి.",
  },
  topics: ["neighbours", "festivals", "money"],
  dialogue: {
    id: "d1",
    type: "dialogue",
    title: { en: "The committee plans the New Year get-together", te: "న్యూ ఇయర్ గెట్-టుగెదర్ కోసం కమిటీ ప్లాన్" },
    lines: [
      { speaker: { en: "Jyothi", te: "జ్యోతి" }, voice: "a", en: "Good evening, Gopal. Shall we start with the New Year get-together?", te: "గుడ్ ఈవెనింగ్, గోపాల్ గారూ. న్యూ ఇయర్ గెట్-టుగెదర్‌తో మొదలుపెడదామా?" },
      { speaker: { en: "Gopal", te: "గోపాల్" }, voice: "b", en: "Yes. Should we have it on the thirty-first night, or on New Year's Day?", te: "అలాగే. ముప్పై ఒకటో తేదీ రాత్రి పెట్టాలా, లేక జనవరి ఒకటో తేదీనా?" },
      { speaker: { en: "Jyothi", te: "జ్యోతి" }, voice: "a", en: "Many elders don't like staying up late. So I'd say New Year's Day, in the evening.", te: "చాలామంది పెద్దవాళ్ళకి రాత్రి ఆలస్యంగా మెలకువగా ఉండటం ఇష్టం ఉండదు. అందుకే జనవరి ఒకటి సాయంత్రం అయితే బాగుంటుంది." },
      { speaker: { en: "Gopal", te: "గోపాల్" }, voice: "b", en: "That's a fair point. What about the food? Last year the caterer was very expensive.", te: "నిజమే. మరి భోజనం సంగతి? పోయిన సంవత్సరం caterer చాలా ఖరీదు." },
      { speaker: { en: "Jyothi", te: "జ్యోతి" }, voice: "a", en: "Why don't we cook together this time? Fatima makes wonderful biryani.", te: "ఈసారి అందరం కలిసి వంట చేద్దామా? ఫాతిమా గారు బిర్యానీ అద్భుతంగా చేస్తారు." },
      { speaker: { en: "Gopal", te: "గోపాల్" }, voice: "b", en: "Good idea, and I'll make the payasam. Besides, cooking together is more fun.", te: "మంచి ఆలోచన, పాయసం నేను చేస్తాను. పైగా, కలిసి వంట చేస్తే సరదాగా కూడా ఉంటుంది." },
      { speaker: { en: "Jyothi", te: "జ్యోతి" }, voice: "a", en: "Exactly. Now the budget. Shall we ask each house for three hundred rupees?", te: "అవును. ఇప్పుడు బడ్జెట్. ఒక్కో ఇంటి నుంచి మూడొందల రూపాయలు అడుగుదామా?" },
      { speaker: { en: "Gopal", te: "గోపాల్" }, voice: "b", en: "I agree up to a point, but some neighbours may find it hard. How about two hundred?", te: "కొంతవరకు ఒప్పుకుంటాను, కానీ కొందరికి కష్టం కావచ్చు. రెండొందలు అయితే ఎలా ఉంటుంది?" },
      { speaker: { en: "Jyothi", te: "జ్యోతి" }, voice: "a", en: "All right. So we've agreed on New Year's Day, home cooking and two hundred rupees.", te: "సరే. మొత్తానికి జనవరి ఒకటి, ఇంటి వంట, రెండొందల రూపాయలు అని ఒప్పుకున్నాం." },
      { speaker: { en: "Gopal", te: "గోపాల్" }, voice: "b", en: "Yes. I'll put up a poll in the group tonight, to check with everyone.", te: "అవును. అందరితో ఒకసారి చెక్ చేయడానికి ఈ రాత్రి గ్రూప్‌లో poll పెడతాను." },
    ],
    questions: [
      {
        prompt: { en: "What are they planning?", te: "వీళ్ళు దేని గురించి ప్లాన్ చేస్తున్నారు?" },
        options: ["A New Year get-together for the colony", "A trip to Tirupati", "A meeting about security"],
        answer: 0,
      },
      {
        prompt: { en: "Why does Jyothi want the evening of New Year's Day?", te: "జ్యోతి గారు జనవరి ఒకటి సాయంత్రం ఎందుకు కావాలంటున్నారు?" },
        options: ["Many elders don't like staying up late.", "The caterer is free that day.", "The park is closed on the thirty-first."],
        answer: 0,
      },
      {
        prompt: { en: "Who will make the payasam?", te: "పాయసం ఎవరు చేస్తారు?" },
        options: ["Gopal", "Fatima", "Jyothi"],
        answer: 0,
      },
      {
        prompt: { en: "How much will each house give?", te: "ఒక్కో ఇల్లు ఎంత ఇస్తుంది?" },
        options: ["Two hundred rupees", "Three hundred rupees", "Five hundred rupees"],
        answer: 0,
      },
    ],
  },
  situations: [
    {
      id: "s1",
      type: "situation",
      fixIt: "he-she-s",
      situation: {
        en: "Fatima always makes very good biryani. Suggest asking her to cook it for the get-together.",
        te: "ఫాతిమా గారు ఎప్పుడూ బిర్యానీ చాలా బాగా చేస్తారు. గెట్-టుగెదర్‌కి ఆవిడని చేయమని అడుగుదామని సూచించండి.",
      },
      expected: ["Fatima makes very good biryani. Shall we ask her?", "Fatima makes great biryani, so let's ask her.", "Fatima makes very good biryani."],
      options: [
        "Fatima makes very good biryani. Shall we ask her?",
        "Fatima make very good biryani. Shall we ask her?",
        "Fatima is making very good biryani always. Shall we ask her?",
      ],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "duration",
      situation: {
        en: "A new member asks how long the colony has had this New Year get-together. It started in two thousand fifteen.",
        te: "ఈ న్యూ ఇయర్ గెట్-టుగెదర్ ఎప్పటి నుంచి జరుగుతోందని ఒక కొత్త మెంబర్ అడిగారు. ఇది 2015 లో మొదలైంది.",
      },
      expected: [
        "We've had it every year since two thousand fifteen.",
        "We have had it since two thousand fifteen.",
        "Since two thousand fifteen.",
      ],
      options: [
        "We've had it every year since two thousand fifteen.",
        "We are having it every year since two thousand fifteen.",
        "We have it every year from two thousand fifteen.",
      ],
      answer: 0,
    },
    {
      id: "s3",
      type: "situation",
      fixIt: "article",
      situation: {
        en: "Someone suggests a hall, but the rent is high. Offer the colony park as a middle way.",
        te: "ఒకరు హాల్ సూచించారు, కానీ అద్దె ఎక్కువ. మధ్యే మార్గంగా కాలనీ పార్క్‌ని సూచించండి.",
      },
      expected: ["Why don't we have it in the park?", "How about the park instead?", "Why don't we use the park? It's free."],
      options: ["Why don't we have it in the park?", "Why don't we have it in park?", "Why we don't have it in the park?"],
      answer: 0,
    },
  ],
  roleplays: [
    {
      id: "r1",
      type: "roleplay",
      title: { en: "Fixing the details with the committee", te: "కమిటీతో వివరాలు ఖరారు చేయడం" },
      scene: {
        en: "Ramana, the committee's treasurer, stops you at the colony gate. He wants to finalise the New Year plan.",
        te: "కమిటీ treasurer రమణ గారు కాలనీ గేట్ దగ్గర మిమ్మల్ని ఆపారు. న్యూ ఇయర్ ప్లాన్ ఖరారు చేయాలనుకుంటున్నారు.",
      },
      partner: { en: "Ramana (the committee's treasurer)", te: "రమణ (కమిటీ treasurer)" },
      voice: "b",
      skills: [
        { id: "decide", label: { en: "Deciding together", te: "కలిసి నిర్ణయించడం" } },
        { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
      ],
      turns: [
        {
          partner: "Hello! Have you got a few minutes? We need to fix the date for the get-together.",
          te: "హలో! కొన్ని నిమిషాలు ఉన్నాయా? గెట్-టుగెదర్ తేదీ ఖరారు చేయాలి.",
          hint: { en: "Say yes, and ask him to choose between the thirty-first and the first.", te: "సరే అని చెప్పి, ముప్పై ఒకటో తేదీనా, ఒకటో తేదీనా అని ఆయన్నే ఎంచుకోమని అడగండి." },
          replies: [
            { say: "Of course. Should we have it on the thirty-first or on the first?", good: true, skill: "decide" },
            { say: "Of course. We should have it on the thirty-first or the first?", good: false, skill: "decide", fixIt: "question" },
          ],
        },
        {
          partner: "Most people want the first, in the evening.",
          te: "చాలామంది జనవరి ఒకటి సాయంత్రమే కావాలంటున్నారు.",
          hint: { en: "Agree, and give one reason: the elders can go home early.", te: "ఒప్పుకుని, ఒక కారణం చెప్పండి: పెద్దవాళ్ళు తొందరగా ఇంటికి వెళ్ళొచ్చు." },
          replies: [
            { say: "Good. For one thing, the elders can go home early.", good: true, skill: "decide" },
            { say: "Good. For one thing, the elders can goes home early.", good: false, skill: "decide" },
          ],
        },
        {
          partner: "Now, Krishna wants a DJ with loud music till midnight.",
          te: "ఇప్పుడు, అర్ధరాత్రి దాకా పెద్ద సౌండ్‌తో DJ కావాలని కృష్ణ గారు అంటున్నారు.",
          hint: { en: "Agree only partly, and offer a middle way about the music.", te: "కొంతవరకే ఒప్పుకుని, మ్యూజిక్ గురించి మధ్యే మార్గం సూచించండి." },
          replies: [
            { say: "Music is nice, but why don't we keep it soft and stop at nine?", good: true, skill: "decide" },
            {
              say: "Krishna always wants silly things. Just ignore him.",
              good: false,
              skill: "polite",
              react: { en: "Let's not talk about him like that. He means well.", te: "ఆయన గురించి అలా మాట్లాడొద్దండీ. ఆయన ఉద్దేశం మంచిదే." },
            },
          ],
        },
        {
          partner: "Fine. And who will buy the plates and cups?",
          te: "సరే. ప్లేట్లు, కప్పులు ఎవరు కొంటారు?",
          hint: { en: "Offer to buy them yourself, and say by when.", te: "మీరే కొంటానని చెప్పి, ఎప్పటిలోగానో చెప్పండి." },
          replies: [
            { say: "I'll buy them by Saturday. How many people are coming?", good: true, skill: "decide" },
            { say: "I'll buy them till Saturday. How many people are coming?", good: false, skill: "decide", fixIt: "preposition" },
          ],
        },
        {
          partner: "About sixty. Thank you! I'll tell the others tonight.",
          te: "దాదాపు అరవై మంది. థాంక్స్! ఈ రాత్రి మిగతావాళ్ళకి చెప్తాను.",
          hint: { en: "Say you're welcome, and that you're looking forward to the evening.", te: "పర్వాలేదని చెప్పి, ఆ సాయంత్రం కోసం ఎదురుచూస్తున్నారని చెప్పండి." },
          replies: [
            { say: "You're welcome. I'm really looking forward to it!", good: true, skill: "polite" },
            { say: "You're welcome. I'm really looking forward to see it!", good: false, skill: "polite" },
          ],
        },
      ],
    },
    {
      id: "r2",
      type: "roleplay",
      title: { en: "Choosing a place for the club trip", te: "క్లబ్ ట్రిప్‌కి చోటు ఎంచుకోవడం" },
      scene: {
        en: "The walkers' club is planning a two-day trip. Ruth, a club member, calls you about the two choices.",
        te: "వాకర్స్ క్లబ్ రెండు రోజుల ట్రిప్ ప్లాన్ చేస్తోంది. క్లబ్ మెంబర్ రూత్ గారు రెండు ఆప్షన్ల గురించి మీకు ఫోన్ చేశారు.",
      },
      partner: { en: "Ruth (a club member)", te: "రూత్ (క్లబ్ మెంబర్)" },
      skills: [
        { id: "decide", label: { en: "Weighing two choices", te: "రెండు ఆప్షన్లు పోల్చడం" } },
        { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
      ],
      turns: [
        {
          partner: "Hi! The club trip is next month. Have you seen the two choices?",
          te: "హాయ్! క్లబ్ ట్రిప్ వచ్చే నెల. రెండు ఆప్షన్లు చూశారా?",
          hint: { en: "Say yes, and ask which of the two she prefers.", te: "చూశానని చెప్పి, రెండిట్లో ఆవిడకి ఏది ఇష్టమో అడగండి." },
          replies: [
            { say: "Yes, I have. Which do you prefer, Araku or Nagarjuna Sagar?", good: true, skill: "decide" },
            { say: "Yes, I have. Which you prefer, Araku or Nagarjuna Sagar?", good: false, skill: "decide", fixIt: "question" },
          ],
        },
        {
          partner: "Araku, of course! It's cool and green, and the views are lovely.",
          te: "అరకు, ఇంకేంటి! చల్లగా, పచ్చగా ఉంటుంది, చుట్టూ చాలా అందంగా ఉంటుంది.",
          hint: { en: "Agree partly, and give your worry: the long journey for the older members.", te: "కొంతవరకు ఒప్పుకుని, మీ ఆందోళన చెప్పండి: పెద్దవాళ్ళకి ప్రయాణం చాలా దూరం." },
          replies: [
            { say: "That's a fair point, but the journey is very long for the older members.", good: true, skill: "decide" },
            { say: "True, but it's a very long journey for the older members.", good: true, skill: "decide" },
            {
              say: "You're wrong. Araku is too far for people like us.",
              good: false,
              skill: "polite",
              react: { en: "Wrong? I only said I like it!", te: "తప్పా? నాకు నచ్చిందని మాత్రమే అన్నానండీ!" },
            },
          ],
        },
        {
          partner: "Hmm, that's true. Nagarjuna Sagar is much closer. But it's very hot there.",
          te: "హ్మ్, నిజమే. నాగార్జున సాగర్ చాలా దగ్గర. కానీ అక్కడ చాలా ఎండగా ఉంటుంది.",
          hint: { en: "Suggest a cooler month, and add one more reason for Nagarjuna Sagar.", te: "చల్లగా ఉండే నెల సూచించి, నాగార్జున సాగర్‌కి ఇంకో కారణం చేర్చండి." },
          replies: [
            { say: "Why don't we go in December? Besides, the bus fare is lower.", good: true, skill: "decide" },
            { say: "Why don't we go on December? Besides, the bus fare is lower.", good: false, skill: "decide", fixIt: "preposition" },
          ],
        },
        {
          partner: "December sounds good. So, shall we put it to the club?",
          te: "డిసెంబర్ బాగుంటుంది. అయితే, క్లబ్ ముందు పెడదామా?",
          hint: { en: "Agree, and suggest a vote in the group so every member can choose.", te: "ఒప్పుకుని, ప్రతి మెంబర్ ఎంచుకునేలా గ్రూప్‌లో ఓటింగ్ పెడదామని సూచించండి." },
          replies: [
            { say: "Yes. Let's put up a poll, so every member can choose.", good: true, skill: "decide" },
            { say: "Yes. Let's put up poll, so every member can choose.", good: false, skill: "decide", fixIt: "article" },
          ],
        },
        {
          partner: "Perfect. I'll put up the poll this evening. Bye for now!",
          te: "చాలా బాగుంది. ఈ సాయంత్రం poll పెడతాను. ఉంటాను మరి!",
          hint: { en: "Thank her, and say you'll see her at the walk tomorrow.", te: "ఆవిడకి థాంక్స్ చెప్పి, రేపు వాకింగ్‌లో కలుద్దామని చెప్పండి." },
          replies: [
            { say: "Thanks, Ruth. See you at the walk tomorrow!", good: true, skill: "polite" },
            { say: "Thanks you, Ruth. See you at the walk tomorrow!", good: false, skill: "polite" },
          ],
        },
      ],
    },
  ],
};
