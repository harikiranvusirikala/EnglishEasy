import type { ConversationDay } from "../../types";

/** Week 97, Day 6 (CURRICULUM §6): Conversation Day — a visitor at festival time: showing a foreign visitor around during Dasara, and explaining Bonalu to a new neighbour from Chennai. */
export const day: ConversationDay = {
  id: "w97-conversation",
  kind: "conversation",
  title: { en: "A Visitor at Festival Time", te: "పండుగ రోజు అతిథి" },
  summary: {
    en: "Use the whole week: show a visitor around at Dasara, explain customs and their reasons, and tell a new neighbour about Bonalu.",
    te: "ఈ వారం నేర్చుకున్నదంతా వాడండి: దసరాకి ఒక అతిథికి ఊరు చూపించండి, ఆచారాలు, వాటి కారణాలు వివరించండి, కొత్త పొరుగువారికి బోనాల గురించి చెప్పండి.",
  },
  topics: ["festivals", "people", "travel"],
  dialogue: {
    id: "d1",
    type: "dialogue",
    title: { en: "Dasara in Vijayawada", te: "విజయవాడలో దసరా" },
    lines: [
      { speaker: { en: "John", te: "జాన్" }, voice: "b", en: "Kavitha, why is the city so crowded this week?", te: "కవిత గారూ, ఈ వారం ఊరు ఇంత రద్దీగా ఎందుకు ఉంది?" },
      { speaker: { en: "Kavitha", te: "కవిత" }, voice: "a", en: "It's Dasara! It's celebrated for ten days, and the last day is Vijayadashami.", te: "దసరా కదా! పది రోజులు జరుపుకుంటారు, చివరి రోజు విజయదశమి." },
      { speaker: { en: "John", te: "జాన్" }, voice: "b", en: "Where are all these people going?", te: "ఈ జనమంతా ఎక్కడికి వెళ్తున్నారు?" },
      { speaker: { en: "Kavitha", te: "కవిత" }, voice: "a", en: "To the Kanaka Durga temple on the hill. The goddess is decorated differently every day.", te: "కొండ మీద ఉన్న కనకదుర్గ గుడికి. రోజుకో అలంకారంలో అమ్మవారిని అలంకరిస్తారు." },
      { speaker: { en: "John", te: "జాన్" }, voice: "b", en: "Every day? May I ask why that is done?", te: "రోజూనా? అలా ఎందుకు చేస్తారో అడగొచ్చా?" },
      { speaker: { en: "Kavitha", te: "కవిత" }, voice: "a", en: "Each form of the goddess has its own story. It's a way of honouring all of them.", te: "అమ్మవారి ఒక్కో రూపానికి ఒక్కో కథ ఉంది. అన్ని రూపాలనీ పూజించే పద్ధతి అది." },
      { speaker: { en: "John", te: "జాన్" }, voice: "b", en: "I saw dolls on steps in your neighbour's house. Is that for Dasara too?", te: "మీ పొరుగింట్లో మెట్ల మీద బొమ్మలు చూశాను. అది కూడా దసరా కోసమేనా?" },
      { speaker: { en: "Kavitha", te: "కవిత" }, voice: "a", en: "Yes, that's Bommala Koluvu. It's still kept in many homes.", te: "అవును, అది బొమ్మల కొలువు. ఇప్పటికీ చాలా ఇళ్ళలో పెడతారు." },
      { speaker: { en: "John", te: "జాన్" }, voice: "b", en: "It's beautiful. Can visitors go to the temple too?", te: "చాలా అందంగా ఉంది. బయటివాళ్ళు కూడా గుడికి వెళ్ళొచ్చా?" },
      { speaker: { en: "Kavitha", te: "కవిత" }, voice: "a", en: "Of course. Let's go early tomorrow so that we can avoid the crowd.", te: "తప్పకుండా. రద్దీ తప్పించుకోవడానికి రేపు పొద్దున్నే వెళ్దాం." },
    ],
    questions: [
      {
        prompt: { en: "What are they talking about?", te: "వీళ్ళు దేని గురించి మాట్లాడుకుంటున్నారు?" },
        options: ["Dasara in Vijayawada", "A wedding in Vijayawada", "Christmas in Vijayawada"],
        answer: 0,
      },
      {
        prompt: { en: "For how many days is Dasara celebrated?", te: "దసరా ఎన్ని రోజులు జరుపుకుంటారు?" },
        options: ["Ten days", "Three days", "Five days"],
        answer: 0,
      },
      {
        prompt: { en: "Where did John see the dolls?", te: "జాన్ గారు బొమ్మలు ఎక్కడ చూశారు?" },
        options: ["In a neighbour's house", "At the temple", "At a shop"],
        answer: 0,
      },
      {
        prompt: { en: "Why do they want to go early tomorrow?", te: "రేపు పొద్దున్నే ఎందుకు వెళ్ళాలనుకుంటున్నారు?" },
        options: ["To avoid the crowd", "To see the dolls", "To meet the priest"],
        answer: 0,
      },
    ],
  },
  situations: [
    {
      id: "s1",
      type: "situation",
      fixIt: "article",
      situation: {
        en: "A visitor asks what Vijayadashami is. Tell him it is the last day of Dasara.",
        te: "విజయదశమి అంటే ఏంటని ఒక అతిథి అడిగారు. అది దసరా చివరి రోజు అని చెప్పండి.",
      },
      expected: ["It's the last day of Dasara.", "Vijayadashami is the last day of Dasara.", "That's the last day of Dasara."],
      options: ["It's the last day of Dasara.", "It's last day of Dasara.", "It's the last day of the Dasara."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "he-she-s",
      situation: {
        en: "Tell a visitor that your neighbour Padma keeps a Bommala Koluvu every year.",
        te: "మీ పొరుగావిడ పద్మ గారు ప్రతి ఏడాది బొమ్మల కొలువు పెడతారని ఒక అతిథికి చెప్పండి.",
      },
      expected: ["Padma keeps a Bommala Koluvu every year.", "My neighbour Padma keeps a Bommala Koluvu every year.", "Padma keeps one every year."],
      options: ["Padma keeps a Bommala Koluvu every year.", "Padma keep a Bommala Koluvu every year.", "Padma is keeping a Bommala Koluvu every year."],
      answer: 0,
    },
    {
      id: "s3",
      type: "situation",
      fixIt: "indian-english",
      situation: {
        en: "It is evening. Tell your visitor that you went to the temple this morning.",
        te: "ఇప్పుడు సాయంత్రం. ఈ రోజు పొద్దున గుడికి వెళ్ళొచ్చానని మీ అతిథికి చెప్పండి.",
      },
      expected: ["I went to the temple this morning.", "I went to the temple early this morning.", "This morning I went to the temple."],
      options: ["I went to the temple this morning.", "I went to the temple today morning.", "I go to the temple this morning."],
      answer: 0,
    },
  ],
  roleplays: [
    {
      id: "r1",
      type: "roleplay",
      title: { en: "Dasara for a visitor", te: "అతిథికి దసరా" },
      scene: {
        en: "It is Vijayadashami in Warangal. Ruth, a visitor from Australia, is staying in your colony. She comes over in the morning.",
        te: "వరంగల్‌లో విజయదశమి రోజు. ఆస్ట్రేలియా నుంచి వచ్చిన రూత్ గారు మీ కాలనీలో ఉంటున్నారు. పొద్దున మీ దగ్గరికి వచ్చారు.",
      },
      partner: { en: "Ruth (a visitor from Australia)", te: "రూత్ (ఆస్ట్రేలియా నుంచి వచ్చిన అతిథి)" },
      skills: [
        { id: "explain", label: { en: "Explaining customs", te: "ఆచారాలు వివరించడం" } },
        { id: "polite", label: { en: "Speaking with respect", te: "గౌరవంగా మాట్లాడటం" } },
      ],
      turns: [
        {
          partner: "Happy Dasara! Why is everyone giving each other leaves today?",
          te: "హ్యాపీ దసరా! ఈ రోజు అందరూ ఒకరికొకరు ఆకులు ఎందుకు ఇచ్చుకుంటున్నారు?",
          hint: { en: "Wish her back, and tell her what the leaves are.", te: "ఆవిడకి తిరిగి శుభాకాంక్షలు చెప్పి, అవి ఏ ఆకులో చెప్పండి." },
          replies: [
            { say: "Happy Dasara to you too! These are jammi leaves.", good: true, skill: "polite" },
            { say: "Same to you! These are called as jammi leaves.", good: false, skill: "explain", fixIt: "indian-english" },
          ],
        },
        {
          partner: "Jammi leaves? Why are they given?",
          te: "జమ్మి ఆకులా? వాటిని ఎందుకు ఇస్తారు?",
          hint: { en: "Explain what the custom means.", te: "ఆ ఆచారం అర్థం ఏంటో చెప్పండి." },
          replies: [
            { say: "It's a way of wishing people success and good luck.", good: true, skill: "explain" },
            { say: "It's a way of wish people success and good luck.", good: false, skill: "explain" },
          ],
        },
        {
          partner: "That's sweet. Someone told me people look for a bird today?",
          te: "చాలా బాగుంది. ఈ రోజు జనం ఏదో పక్షి కోసం చూస్తారని ఎవరో చెప్పారు?",
          hint: { en: "Say yes, name the bird, and explain why people want to see it.", te: "అవును అని చెప్పి, ఆ పక్షి పేరు చెప్పి, దాన్ని ఎందుకు చూడాలనుకుంటారో చెప్పండి." },
          replies: [
            { say: "Yes, the palapitta. It's believed that seeing it on Dasara brings good luck.", good: true, skill: "explain" },
            { say: "Yes, the palapitta. It's believing that seeing it on Dasara brings good luck.", good: false, skill: "explain" },
          ],
        },
        {
          partner: "How interesting! Is this custom still followed in the cities?",
          te: "ఎంత ఆసక్తిగా ఉందో! సిటీల్లో కూడా ఈ ఆచారం ఇప్పటికీ పాటిస్తారా?",
          hint: { en: "Say it is still followed, but say how it was in villages before.", te: "ఇప్పటికీ పాటిస్తారని చెప్పి, ఒకప్పుడు పల్లెల్లో ఎలా ఉండేదో చెప్పండి." },
          replies: [
            { say: "Yes, it's still followed, but it used to be bigger in villages.", good: true, skill: "explain" },
            {
              say: "Who has time for such things in cities?",
              good: false,
              skill: "polite",
              react: { en: "Oh! But I saw so many people doing it today.", te: "అవునా! కానీ ఈ రోజు చాలామంది అలా చేయడం చూశాను." },
            },
          ],
        },
        {
          partner: "Thank you for explaining everything. This is my best Dasara ever!",
          te: "అన్నీ వివరించినందుకు థాంక్స్. ఇప్పటివరకు ఇదే నా బెస్ట్ దసరా!",
          hint: { en: "Say you are glad, and invite her to come again next year.", te: "సంతోషం అని చెప్పి, వచ్చే ఏడాది మళ్ళీ రమ్మని పిలవండి." },
          replies: [
            { say: "I'm so glad! Please come again next year.", good: true, skill: "polite" },
            { say: "I'm so glad! Please come again in next year.", good: false, skill: "polite", fixIt: "preposition" },
          ],
        },
      ],
    },
    {
      id: "r2",
      type: "roleplay",
      title: { en: "Bonalu for a new neighbour", te: "కొత్త పొరుగువారికి బోనాలు" },
      scene: {
        en: "It is a Sunday morning in July in Hyderabad. Krishna moved into the flat next door from Chennai last week. He hears drums in the street.",
        te: "హైదరాబాద్‌లో జులై నెల, ఆదివారం పొద్దున. కృష్ణ గారు పోయిన వారమే చెన్నై నుంచి పక్క ఫ్లాట్‌కి వచ్చారు. వీధిలో డప్పుల మోత వినిపిస్తోంది.",
      },
      partner: { en: "Krishna (a new neighbour from Chennai)", te: "కృష్ణ (చెన్నై నుంచి వచ్చిన కొత్త పొరుగువారు)" },
      voice: "b",
      skills: [
        { id: "explain", label: { en: "Explaining a festival", te: "పండుగని వివరించడం" } },
        { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
      ],
      turns: [
        {
          partner: "Good morning! What's all this drumming in the street?",
          te: "గుడ్ మార్నింగ్! వీధిలో ఈ డప్పుల మోత ఏంటి?",
          hint: { en: "Greet him, name the festival, and say when it is celebrated.", te: "నమస్కారం చెప్పి, పండుగ పేరు చెప్పి, అది ఎప్పుడు జరుపుకుంటారో చెప్పండి." },
          replies: [
            { say: "Good morning! It's Bonalu. It's celebrated in Hyderabad around July.", good: true, skill: "explain" },
            { say: "Good morning! It's Bonalu. It celebrated in Hyderabad around July.", good: false, skill: "explain", fixIt: "be" },
          ],
        },
        {
          partner: "I've never heard of it. What is done during Bonalu?",
          te: "నేనెప్పుడూ దీని గురించి వినలేదు. బోనాల రోజుల్లో ఏం చేస్తారు?",
          hint: { en: "Explain what is carried to the temple, and by whom.", te: "గుడికి ఏం తీసుకెళ్తారో, ఎవరు తీసుకెళ్తారో చెప్పండి." },
          replies: [
            { say: "Decorated pots of food are carried to the temple by women.", good: true, skill: "explain" },
            { say: "Decorated pots of food are carry to the temple by women.", good: false, skill: "explain" },
          ],
        },
        {
          partner: "Why is the food taken to the temple?",
          te: "గుడికి భోజనం ఎందుకు తీసుకెళ్తారు?",
          hint: { en: "Say what the food is, and what the custom means.", te: "ఆ భోజనం ఏంటో, ఆ ఆచారం అర్థం ఏంటో చెప్పండి." },
          replies: [
            { say: "It's an offering to the goddess. It's a way of giving thanks.", good: true, skill: "explain" },
            { say: "It's offering to the goddess. It's a way of giving thanks.", good: false, skill: "explain", fixIt: "article" },
          ],
        },
        {
          partner: "In Chennai, we have festivals for the goddess in this month too. Can I watch?",
          te: "చెన్నైలో కూడా ఈ నెలలో అమ్మవారికి పండుగలు చేస్తాం. నేను చూడొచ్చా?",
          hint: { en: "Say everyone is welcome, and suggest going together.", te: "అందరికీ స్వాగతం అని చెప్పి, కలిసి వెళ్దామని అనండి." },
          replies: [
            { say: "Of course, everyone is welcome. Let's go together this evening.", good: true, skill: "polite" },
            {
              say: "Chennai festivals are nothing like ours.",
              good: false,
              skill: "polite",
              react: { en: "Oh, I think they're quite similar, actually.", te: "అలా అంటారేంటండీ, నాకు రెండూ దాదాపు ఒకేలా అనిపిస్తున్నాయి." },
            },
          ],
        },
        {
          partner: "Thank you! I'm lucky to have a neighbour like you.",
          te: "థాంక్యూ! మీలాంటి పొరుగువారు ఉండటం నా అదృష్టం.",
          hint: { en: "Thank him kindly, and say when you will meet.", te: "ఆప్యాయంగా థాంక్స్ చెప్పి, ఎప్పుడు కలుద్దామో చెప్పండి." },
          replies: [
            { say: "That's very kind of you. See you at six!", good: true, skill: "polite" },
            { say: "That's very kind of you. See you on six!", good: false, skill: "polite", fixIt: "preposition" },
          ],
        },
      ],
    },
  ],
};
