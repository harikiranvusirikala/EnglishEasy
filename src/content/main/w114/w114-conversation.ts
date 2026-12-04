import type { ConversationDay } from "../../types";

/** Week 114, Day 6 (CURRICULUM §6): Conversation Day — a difficult customer call: staying polite about delayed luggage, and calming a neighbour upset about parking. */
export const day: ConversationDay = {
  id: "w114-conversation",
  kind: "conversation",
  title: { en: "A Difficult Customer Call", te: "కష్టమైన కస్టమర్ కాల్" },
  summary: {
    en: "Use the whole week: stay calm and polite when your bag does not arrive after a flight, and calm an upset neighbour kindly.",
    te: "ఈ వారం నేర్చుకున్నదంతా వాడండి: విమానం దిగాక బ్యాగ్ రాకపోతే ప్రశాంతంగా, మర్యాదగా మాట్లాడండి; కోపంగా ఉన్న పక్కింటివాళ్ళని మెల్లగా శాంతపరచండి.",
  },
  topics: ["travel", "phone", "neighbours"],
  dialogue: {
    id: "d1",
    type: "dialogue",
    title: { en: "A call about a missing bag", te: "రాని బ్యాగ్ గురించి ఫోన్" },
    lines: [
      { speaker: { en: "Imran", te: "ఇమ్రాన్" }, voice: "b", en: "Good afternoon, customer care. This is Imran. How can I help you?", te: "గుడ్ ఆఫ్టర్‌నూన్, కస్టమర్ కేర్. నేను ఇమ్రాన్. చెప్పండి, ఏం సాయం కావాలి?" },
      { speaker: { en: "Jyothi", te: "జ్యోతి" }, voice: "a", en: "Good afternoon. I flew from Delhi to Hyderabad yesterday, but my bag didn't come.", te: "గుడ్ ఆఫ్టర్‌నూన్. నిన్న ఢిల్లీ నుంచి హైదరాబాద్ వచ్చాను, కానీ నా బ్యాగ్ రాలేదు." },
      { speaker: { en: "Imran", te: "ఇమ్రాన్" }, voice: "b", en: "I'm so sorry to hear that. Did you report it at the airport?", te: "అయ్యో, sorry అండీ. ఎయిర్‌పోర్ట్‌లో కంప్లైంట్ ఇచ్చారా?" },
      { speaker: { en: "Jyothi", te: "జ్యోతి" }, voice: "a", en: "Yes, I did. My complaint number is four five two one.", te: "ఇచ్చాను. నా కంప్లైంట్ నంబర్ 4521." },
      { speaker: { en: "Imran", te: "ఇమ్రాన్" }, voice: "b", en: "Thank you. Your bag is still in Delhi. It will come on tonight's flight.", te: "థాంక్స్. మీ బ్యాగ్ ఇంకా ఢిల్లీలోనే ఉంది. ఈ రాత్రి ఫ్లైట్‌లో వస్తుంది." },
      { speaker: { en: "Jyothi", te: "జ్యోతి" }, voice: "a", en: "Tonight? Yesterday they said it would come this morning, not tonight.", te: "ఈ రాత్రా? ఈ రోజు పొద్దునే వస్తుందని నిన్న చెప్పారు, రాత్రి కాదు." },
      { speaker: { en: "Imran", te: "ఇమ్రాన్" }, voice: "b", en: "I understand, and I'm really sorry. We'll deliver it to your house tomorrow.", te: "అర్థమైందండీ, నిజంగా sorry. రేపు మీ ఇంటికి తెచ్చి ఇస్తాం." },
      { speaker: { en: "Jyothi", te: "జ్యోతి" }, voice: "a", en: "Sorry, could you say that again? The line isn't clear.", te: "sorry, ఇంకోసారి చెప్తారా? లైన్ సరిగ్గా లేదు." },
      { speaker: { en: "Imran", te: "ఇమ్రాన్" }, voice: "b", en: "Of course. We'll bring it to your house tomorrow, before 11 o'clock.", te: "తప్పకుండా. రేపు పదకొండు లోపు మీ ఇంటికి తెచ్చి ఇస్తాం." },
      { speaker: { en: "Jyothi", te: "జ్యోతి" }, voice: "a", en: "That's fine. Thank you for your help, Imran.", te: "సరే. మీ సాయానికి థాంక్స్, ఇమ్రాన్ గారూ." },
    ],
    questions: [
      {
        prompt: { en: "What is the call about?", te: "ఈ ఫోన్ దేని గురించి?" },
        options: ["A bag that didn't arrive", "A cancelled flight", "A wrong ticket price"],
        answer: 0,
      },
      {
        prompt: { en: "Where is the bag now?", te: "బ్యాగ్ ఇప్పుడు ఎక్కడ ఉంది?" },
        options: ["In Delhi", "In Hyderabad", "At Jyothi's house"],
        answer: 0,
      },
      {
        prompt: { en: "Why does Jyothi ask him to say it again?", te: "జ్యోతి గారు మళ్ళీ చెప్పమని ఎందుకు అడిగారు?" },
        options: ["The line isn't clear.", "He spoke too fast.", "She didn't believe him."],
        answer: 0,
      },
      {
        prompt: { en: "When will they bring the bag?", te: "బ్యాగ్ ఎప్పుడు తెచ్చి ఇస్తారు?" },
        options: ["Tomorrow, before 11 o'clock", "Tonight", "This morning"],
        answer: 0,
      },
    ],
  },
  situations: [
    {
      id: "s1",
      type: "situation",
      fixIt: "negative-answer",
      situation: {
        en: "An agent asks: You didn't get a complaint number at the airport, did you? You did get one.",
        te: "ఏజెంట్ You didn't get a complaint number at the airport, did you? అని అడిగారు. మీకు నంబర్ ఇచ్చారు.",
      },
      expected: ["Yes, I did.", "Yes, I did. It's four five two one.", "Yes, I got one."],
      options: ["Yes, I did.", "No, I did.", "Yes, I didn't."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "question",
      situation: {
        en: "Your neighbour looks angry and is standing at your gate. Ask calmly what the problem is.",
        te: "మీ పక్కింటివాళ్ళు కోపంగా మీ గేట్ దగ్గర నిల్చున్నారు. సమస్య ఏంటో ప్రశాంతంగా అడగండి.",
      },
      expected: ["Sorry, what's the problem?", "Could you tell me what the problem is?", "I'm sorry. What's the problem?"],
      options: ["Sorry, what's the problem?", "Sorry, what the problem is?", "What? What happened now?"],
      answer: 0,
    },
    {
      id: "s3",
      type: "situation",
      fixIt: "plural",
      situation: {
        en: "The airline says your bag will come late. Ask how many days it will take.",
        te: "మీ బ్యాగ్ ఆలస్యంగా వస్తుందని ఎయిర్‌లైన్ వాళ్ళు చెప్పారు. ఎన్ని రోజులు పడుతుందో అడగండి.",
      },
      expected: ["How many days will it take?", "Sorry, how many days will it take?", "How long will it take?"],
      options: ["How many days will it take?", "How many day will it take?", "How much days will it take?"],
      answer: 0,
    },
  ],
  roleplays: [
    {
      id: "r1",
      type: "roleplay",
      title: { en: "My bag didn't arrive", te: "నా బ్యాగ్ రాలేదు" },
      scene: {
        en: "You flew from Delhi to Visakhapatnam yesterday, but your bag didn't come. You call the airline. Anitha answers.",
        te: "నిన్న మీరు ఢిల్లీ నుంచి విశాఖపట్నం విమానంలో వచ్చారు, కానీ మీ బ్యాగ్ రాలేదు. ఎయిర్‌లైన్‌కి ఫోన్ చేశారు. అనిత గారు ఎత్తారు.",
      },
      partner: { en: "Anitha (airline customer care)", te: "అనిత (ఎయిర్‌లైన్ కస్టమర్ కేర్)" },
      skills: [
        { id: "calm", label: { en: "Staying calm and polite", te: "ప్రశాంతంగా, మర్యాదగా ఉండటం" } },
        { id: "clear", label: { en: "Saying it clearly", te: "స్పష్టంగా చెప్పడం" } },
      ],
      turns: [
        {
          partner: "Good morning, customer care. This is Anitha. How can I help you?",
          te: "గుడ్ మార్నింగ్, కస్టమర్ కేర్. నేను అనిత. చెప్పండి, ఏం సాయం కావాలి?",
          hint: { en: "Greet her, and say your bag didn't arrive after your flight yesterday.", te: "నమస్కారం చెప్పి, నిన్నటి ఫ్లైట్ తర్వాత మీ బ్యాగ్ రాలేదని చెప్పండి." },
          replies: [
            { say: "Good morning. My bag didn't arrive after my flight yesterday.", good: true, skill: "clear" },
            { say: "Good morning. My bag didn't arrived after my flight yesterday.", good: false, skill: "clear" },
          ],
        },
        {
          partner: "I'm sorry to hear that. Which flight were you on?",
          te: "అయ్యో, sorry అండీ. మీరు ఏ ఫ్లైట్‌లో వచ్చారు?",
          hint: { en: "Tell her which flight: the one that left Delhi in the morning.", te: "ఏ ఫ్లైట్ అని చెప్పండి: పొద్దున ఢిల్లీ నుంచి బయలుదేరింది." },
          replies: [
            { say: "It was the morning flight from Delhi to Visakhapatnam.", good: true, skill: "clear" },
            { say: "It was morning flight from Delhi to Visakhapatnam.", good: false, skill: "clear", fixIt: "article" },
          ],
        },
        {
          partner: "Thank you. Your bag will reach you in two or three days.",
          te: "థాంక్స్. మీ బ్యాగ్ రెండు మూడు రోజుల్లో మీకు చేరుతుంది.",
          hint: { en: "Say calmly that you need it sooner, and give the reason: your medicines are in it.", te: "మీకు అది త్వరగా కావాలని ప్రశాంతంగా చెప్పి, కారణం చెప్పండి: మీ మందులు అందులో ఉన్నాయి." },
          replies: [
            { say: "Sorry, but I need it sooner. My medicines are in it.", good: true, skill: "calm" },
            {
              say: "Three days? This is useless! You people are hopeless!",
              good: false,
              skill: "calm",
              react: { en: "Please don't shout. I'm trying to help you.", te: "అరవకండి అండీ. నేను మీకు సాయం చేయడానికే చూస్తున్నాను." },
            },
          ],
        },
        {
          partner: "I understand. I'll ask them to send it on today's flight.",
          te: "అర్థమైంది. ఈ రోజు ఫ్లైట్‌లోనే పంపమని చెప్తాను.",
          hint: { en: "Thank her, and ask if they will bring it to your house.", te: "థాంక్స్ చెప్పి, మీ ఇంటికి తెచ్చి ఇస్తారా అని అడగండి." },
          replies: [
            { say: "Thank you. Will you bring it to my house?", good: true, skill: "clear" },
            { say: "Thank you. Will you bring it at my house?", good: false, skill: "clear", fixIt: "preposition" },
          ],
        },
        {
          partner: "Yes, we'll deliver it this evening. Is there anything else?",
          te: "అవును, ఈ సాయంత్రం ఇంటికి తెచ్చి ఇస్తాం. ఇంకేమైనా కావాలా?",
          hint: { en: "Say that's all, and thank her for her help.", te: "అంతే అని చెప్పి, సాయం చేసినందుకు థాంక్స్ చెప్పండి." },
          replies: [
            { say: "No, that's all. Thank you for your help.", good: true, skill: "calm" },
            { say: "That's all. Thanks a lot for your help, Anitha.", good: true, skill: "calm" },
            { say: "No, that's all. Please do the needful.", good: false, skill: "calm", fixIt: "indian-english" },
          ],
        },
      ],
    },
    {
      id: "r2",
      type: "roleplay",
      title: { en: "An upset neighbour", te: "కోపంగా ఉన్న పక్కింటాయన" },
      scene: {
        en: "Your car is parked in front of your neighbour Ramesh's gate. He comes out, and he looks upset.",
        te: "మీ కారు పక్కింటి రమేష్ గారి గేట్ ముందు ఆగి ఉంది. ఆయన బయటికి వచ్చారు, కోపంగా కనిపిస్తున్నారు.",
      },
      partner: { en: "Ramesh (a neighbour)", te: "రమేష్ (పక్కింటాయన)" },
      voice: "b",
      skills: [
        { id: "calm", label: { en: "Calming someone kindly", te: "మెల్లగా శాంతపరచడం" } },
        { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
      ],
      turns: [
        {
          partner: "Excuse me! Is this your car? It's blocking my gate again!",
          te: "ఏమండీ! ఇది మీ కారేనా? మళ్ళీ నా గేట్‌కి అడ్డంగా పెట్టారు!",
          hint: { en: "Say sorry calmly, and say you will move it now.", te: "ప్రశాంతంగా sorry చెప్పి, ఇప్పుడే తీస్తానని చెప్పండి." },
          replies: [
            { say: "I'm so sorry. I'll move it right now.", good: true, skill: "calm" },
            {
              say: "So what? Park your car somewhere else.",
              good: false,
              skill: "polite",
              react: { en: "Please don't talk to me like that. This is my gate!", te: "అలా మాట్లాడకండి. ఇది నా గేటు!" },
            },
          ],
        },
        {
          partner: "This is the third time this week! I was late for the hospital.",
          te: "ఈ వారంలో ఇది మూడోసారి! హాస్పిటల్‌కి ఆలస్యమైంది.",
          hint: { en: "Say sorry again softly, and ask if he got there in time.", te: "మళ్ళీ మెల్లగా sorry చెప్పి, టైమ్‌కి చేరారా అని అడగండి." },
          replies: [
            { say: "I'm really sorry. Did you get there in time?", good: true, skill: "calm" },
            { say: "I'm really sorry. Did you got there in time?", good: false, skill: "calm", fixIt: "question" },
          ],
        },
        {
          partner: "Yes, just in time. But please don't park here again.",
          te: "ఆ, సరిగ్గా టైమ్‌కి చేరాను. కానీ ఇంకెప్పుడూ ఇక్కడ పెట్టకండి.",
          hint: { en: "Promise you won't, and say where you will park from now on.", te: "ఇంకెప్పుడూ పెట్టనని మాటిచ్చి, ఇక నుంచి ఎక్కడ పెడతారో చెప్పండి." },
          replies: [
            { say: "I won't. I'll park near the temple wall from now on.", good: true, skill: "calm" },
            { say: "I won't. I'll park near temple wall from now on.", good: false, skill: "calm", fixIt: "article" },
          ],
        },
        {
          partner: "Thank you. And I'm sorry I shouted.",
          te: "థాంక్స్. నేను అరిచినందుకు sorry.",
          hint: { en: "Tell him kindly that it's all right, and that you understand.", te: "పర్వాలేదని, మీకు అర్థమైందని మెల్లగా చెప్పండి." },
          replies: [
            { say: "That's all right. I understand.", good: true, skill: "polite" },
            { say: "That's all right. I am understanding.", good: false, skill: "polite", fixIt: "state-ing" },
          ],
        },
        {
          partner: "Thanks. Have a good evening.",
          te: "థాంక్స్. సాయంత్రం బాగా గడపండి.",
          hint: { en: "Wish him the same, and say goodbye by name.", te: "ఆయనకి కూడా అలాగే అని, పేరు పెట్టి బై చెప్పండి." },
          replies: [
            { say: "You too, Ramesh. See you tomorrow.", good: true, skill: "polite" },
            { say: "Same to same, Ramesh. See you tomorrow.", good: false, skill: "polite" },
          ],
        },
      ],
    },
  ],
};
