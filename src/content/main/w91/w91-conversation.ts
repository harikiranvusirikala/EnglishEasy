import type { ConversationDay } from "../../types";

/** Week 91, Day 6 (CURRICULUM §6): Conversation Day — helping a friend, Satish, pack and move house; asking a neighbour to look after your dog while you travel. */
export const day: ConversationDay = {
  id: "w91-conversation",
  kind: "conversation",
  title: { en: "Helping Satish Move House", te: "సతీష్ ఇల్లు మారుతున్నారు" },
  summary: {
    en: "Use the whole week: help a friend pack and move house, and ask a neighbour to look after your dog while you travel.",
    te: "ఈ వారం నేర్చుకున్నదంతా వాడండి: ఇల్లు మారుతున్న స్నేహితులకి సామాను సర్దడంలో సాయం చేయండి, మీరు ఊరికి వెళ్ళినప్పుడు మీ కుక్కని చూసుకోమని పక్కింటివాళ్ళని అడగండి.",
  },
  topics: ["people", "home", "neighbours"],
  dialogue: {
    id: "d1",
    type: "dialogue",
    title: { en: "Packing the last boxes", te: "చివరి డబ్బాలు సర్దడం" },
    lines: [
      { speaker: { en: "Anitha", te: "అనిత" }, voice: "a", en: "Satish, you've packed so much already! When is the van coming?", te: "సతీష్ గారూ, ఇప్పటికే చాలా సర్దేశారు! వ్యాన్ ఎప్పుడు వస్తుంది?" },
      { speaker: { en: "Satish", te: "సతీష్" }, voice: "b", en: "Tomorrow at eight. I've put off this move twice already.", te: "రేపు ఎనిమిదింటికి. ఈ మార్పుని ఇప్పటికే రెండుసార్లు వాయిదా వేశాను." },
      { speaker: { en: "Anitha", te: "అనిత" }, voice: "a", en: "Twice? Why did you put it off?", te: "రెండుసార్లా? ఎందుకు వాయిదా వేశారు?" },
      { speaker: { en: "Satish", te: "సతీష్" }, voice: "b", en: "My new flat wasn't ready. The painters let me down.", te: "నా కొత్త ఫ్లాట్ రెడీ కాలేదు. పెయింటర్లు మాట తప్పారు." },
      { speaker: { en: "Anitha", te: "అనిత" }, voice: "a", en: "Oh no! But the new colony is nice. You'll get along with everyone there.", te: "అయ్యో! కానీ కొత్త కాలనీ బాగుంటుంది. అక్కడ అందరితో మీరు బాగా కలిసిపోతారు." },
      { speaker: { en: "Satish", te: "సతీష్" }, voice: "b", en: "I hope so. I'll miss all of you here.", te: "అలాగే అనుకుంటున్నాను. ఇక్కడ మీ అందరినీ మిస్ అవుతాను." },
      { speaker: { en: "Anitha", te: "అనిత" }, voice: "a", en: "We'll miss you too. Who's going to look after your plants?", te: "మేము కూడా మిమ్మల్ని మిస్ అవుతాం. మీ మొక్కల్ని ఎవరు చూసుకుంటారు?" },
      { speaker: { en: "Satish", te: "సతీష్" }, voice: "b", en: "I'm giving most of them away. Would you like the tulsi plant?", te: "చాలా వరకు ఇచ్చేస్తున్నాను. తులసి మొక్క మీరు తీసుకుంటారా?" },
      { speaker: { en: "Anitha", te: "అనిత" }, voice: "a", en: "Of course! And you can count on me tomorrow. I'll bring breakfast for everyone.", te: "తప్పకుండా! రేపు మీరు నా మీద ఆధారపడొచ్చు. అందరికీ టిఫిన్ తెస్తాను." },
      { speaker: { en: "Satish", te: "సతీష్" }, voice: "b", en: "Thank you, Anitha. You've always looked out for me.", te: "థాంక్స్, అనిత గారూ. మీరు ఎప్పుడూ నన్ను కనిపెట్టుకుని ఉన్నారు." },
    ],
    questions: [
      {
        prompt: { en: "What is happening?", te: "ఏం జరుగుతోంది?" },
        options: ["Satish is moving house.", "Satish is painting his flat.", "Satish is selling his plants."],
        answer: 0,
      },
      {
        prompt: { en: "Why did Satish put off the move?", te: "సతీష్ గారు ఇల్లు మారడం ఎందుకు వాయిదా వేశారు?" },
        options: ["His new flat wasn't ready.", "The van didn't come.", "He was not well."],
        answer: 0,
      },
      {
        prompt: { en: "What will Anitha take from Satish?", te: "సతీష్ గారి దగ్గర నుంచి అనిత గారు ఏం తీసుకుంటారు?" },
        options: ["The tulsi plant", "His old books", "His spare key"],
        answer: 0,
      },
      {
        prompt: { en: "What will Anitha bring tomorrow?", te: "రేపు అనిత గారు ఏం తెస్తారు?" },
        options: ["Breakfast for everyone", "Boxes for packing", "The painters"],
        answer: 0,
      },
    ],
  },
  situations: [
    {
      id: "s1",
      type: "situation",
      fixIt: "duration",
      situation: {
        en: "Satish is leaving the colony. Tell a neighbour that he has lived here for twenty years.",
        te: "సతీష్ గారు కాలనీ వదిలి వెళ్తున్నారు. ఆయన ఇక్కడ ఇరవై ఏళ్ళుగా ఉంటున్నారని పక్కింటివాళ్ళకి చెప్పండి.",
      },
      expected: ["He has lived here for twenty years.", "Satish has lived here for twenty years.", "He's lived here for twenty years."],
      options: ["He has lived here for twenty years.", "He is living here since twenty years.", "He lives here for twenty years."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      situation: {
        en: "You promised to help Satish on Sunday, but now you can't come. Say sorry to him.",
        te: "ఆదివారం సతీష్ గారికి సాయం చేస్తానని మాట ఇచ్చారు, కానీ ఇప్పుడు రాలేరు. ఆయనకి సారీ చెప్పండి.",
      },
      expected: ["I'm so sorry to let you down. I can't come on Sunday.", "I'm sorry to let you down.", "I'm really sorry. I can't make it on Sunday."],
      options: ["I'm sorry to let you down.", "I'm sorry to let down you.", "I'm not coming. Manage on your own."],
      answer: 0,
    },
    {
      id: "s3",
      type: "situation",
      fixIt: "he-she-s",
      situation: {
        en: "Satish asks who could look after his cat for a day. Tell him your neighbour Mary is good with pets.",
        te: "ఒక రోజు తన పిల్లిని ఎవరు చూసుకోగలరని సతీష్ గారు అడిగారు. పక్కింటి మేరీ గారు పెంపుడు జంతువుల్ని బాగా చూసుకుంటారని చెప్పండి.",
      },
      expected: ["Mary takes care of pets very well.", "Mary looks after pets very well.", "Ask Mary. She is very good with pets."],
      options: ["Mary takes care of pets very well.", "Mary take care of pets very well.", "Mary takes care pets very well."],
      answer: 0,
    },
  ],
  roleplays: [
    {
      id: "r1",
      type: "roleplay",
      title: { en: "Packing with Satish", te: "సతీష్‌తో కలిసి సర్దడం" },
      scene: {
        en: "Your friend Satish is moving to a new flat tomorrow. You come over in the morning to help him pack.",
        te: "మీ స్నేహితుడు సతీష్ గారు రేపు కొత్త ఫ్లాట్‌కి మారుతున్నారు. సామాను సర్దడంలో సాయం చేయడానికి పొద్దున్నే వెళ్ళారు.",
      },
      partner: { en: "Satish (a friend)", te: "సతీష్ (స్నేహితుడు)" },
      voice: "b",
      skills: [
        { id: "phrasal", label: { en: "Helping a friend", te: "స్నేహితులకి సాయం" } },
        { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
      ],
      turns: [
        {
          partner: "Thank you for coming! I'm so tired already.",
          te: "వచ్చినందుకు థాంక్స్! ఇప్పటికే బాగా అలసిపోయాను.",
          hint: { en: "Say it's no problem, and ask how you can help.", te: "పర్వాలేదని చెప్పి, ఏం సాయం చేయాలో అడగండి." },
          replies: [
            { say: "No problem, Satish. How can I help?", good: true, skill: "polite" },
            { say: "No problem, Satish. How I can help?", good: false, skill: "polite", fixIt: "question" },
          ],
        },
        {
          partner: "Could you pack the books into these boxes?",
          te: "ఈ పుస్తకాలు ఈ డబ్బాల్లో సర్దుతారా?",
          hint: { en: "Agree, and ask what to do with the old newspapers.", te: "ఒప్పుకుని, పాత న్యూస్‌పేపర్లు ఏం చేయాలో అడగండి." },
          replies: [
            { say: "Sure. What shall I do with the old newspapers?", good: true, skill: "polite" },
            {
              say: "So many books! Do you even read them?",
              good: false,
              skill: "polite",
              react: { en: "Every one of them! That's why I can't give them up.", te: "ప్రతి ఒక్కటీ చదివాను! అందుకే వాటిని వదులుకోలేను." },
            },
          ],
        },
        {
          partner: "Throw them away, please. My new flat is much smaller.",
          te: "వాటిని పడేయండి. నా కొత్త ఫ్లాట్ చాలా చిన్నది.",
          hint: { en: "Say this is a good time to give away the things he doesn't use.", te: "వాడని వస్తువులు ఇచ్చేయడానికి ఇదే మంచి సమయం అని చెప్పండి." },
          replies: [
            { say: "Then it's a good time to give away things you don't use.", good: true, skill: "phrasal" },
            { say: "Then it's good time to give away things you don't use.", good: false, skill: "phrasal", fixIt: "article" },
          ],
        },
        {
          partner: "True. I'll miss this colony, though. Everyone here has looked after me.",
          te: "నిజమే. కానీ ఈ కాలనీని మిస్ అవుతాను. ఇక్కడ అందరూ నన్ను బాగా చూసుకున్నారు.",
          hint: { en: "Say you will all miss him too, and promise he can always trust you for help.", te: "మీరందరూ కూడా ఆయన్ని మిస్ అవుతారని చెప్పి, సాయానికి ఎప్పుడైనా మిమ్మల్ని నమ్మొచ్చని మాట ఇవ్వండి." },
          replies: [
            { say: "We'll miss you too. You can always count on us.", good: true, skill: "phrasal" },
            { say: "We'll miss you too. You can always count us.", good: false, skill: "phrasal", fixIt: "preposition" },
          ],
        },
        {
          partner: "Thank you. That means a lot. Shall we carry on, then?",
          te: "థాంక్స్. అది నాకు చాలా పెద్ద మాట. ఇక పని కొనసాగిద్దామా?",
          hint: { en: "Agree, and say you will finish before lunch.", te: "ఒప్పుకుని, భోజనం లోపు పూర్తి చేద్దామని చెప్పండి." },
          replies: [
            { say: "Yes, let's carry on. We'll finish before lunch.", good: true, skill: "phrasal" },
            { say: "Yes, let's carry. We'll finish before lunch.", good: false, skill: "phrasal" },
          ],
        },
      ],
    },
    {
      id: "r2",
      type: "roleplay",
      title: { en: "Who will look after Tommy?", te: "టామీని ఎవరు చూసుకుంటారు?" },
      scene: {
        en: "You are going to Visakhapatnam for four days. Your neighbour Mary sees you with a suitcase at the gate.",
        te: "మీరు నాలుగు రోజులు విశాఖపట్నం వెళ్తున్నారు. గేట్ దగ్గర సూట్‌కేస్‌తో ఉన్న మిమ్మల్ని పక్కింటి మేరీ గారు చూశారు.",
      },
      partner: { en: "Mary (your neighbour)", te: "మేరీ (పక్కింటావిడ)" },
      skills: [
        { id: "phrasal", label: { en: "Asking for help", te: "సాయం అడగడం" } },
        { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
      ],
      turns: [
        {
          partner: "Good morning! Are you going somewhere?",
          te: "గుడ్ మార్నింగ్! ఎక్కడికైనా వెళ్తున్నారా?",
          hint: { en: "Say yes, you are going to Visakhapatnam for four days.", te: "అవును, నాలుగు రోజులు విశాఖపట్నం వెళ్తున్నానని చెప్పండి." },
          replies: [
            { say: "Yes, I'm going to Visakhapatnam for four days.", good: true, skill: "polite" },
            { say: "Yes, I'm going out of station for four days.", good: false, skill: "polite", fixIt: "indian-english" },
          ],
        },
        {
          partner: "How nice! But who will look after Tommy?",
          te: "చాలా బాగుంది! కానీ టామీని ఎవరు చూసుకుంటారు?",
          hint: { en: "Ask her politely if she could look after your dog.", te: "మీ కుక్కని చూసుకుంటారా అని ఆవిడని మర్యాదగా అడగండి." },
          replies: [
            { say: "Could you look after him, if it's not too much trouble?", good: true, skill: "phrasal" },
            { say: "Would you mind looking after him for four days?", good: true, skill: "phrasal" },
            {
              say: "You're at home all day. You can look after him.",
              good: false,
              skill: "polite",
              react: { en: "Well, I'm busy too, but all right.", te: "నాకూ పనులుంటాయండీ, కానీ సరే." },
            },
          ],
        },
        {
          partner: "Of course. I love Tommy. What does he eat?",
          te: "తప్పకుండా. నాకు టామీ అంటే చాలా ఇష్టం. వాడు ఏం తింటాడు?",
          hint: { en: "Tell her he has rice and curd, two times a day.", te: "రోజుకి రెండుసార్లు అన్నం, పెరుగు పెడతారని చెప్పండి." },
          replies: [
            { say: "He eats rice and curd twice a day.", good: true, skill: "phrasal" },
            { say: "He eat rice and curd twice a day.", good: false, skill: "phrasal", fixIt: "he-she-s" },
          ],
        },
        {
          partner: "Easy. And he doesn't bite, does he?",
          te: "సులువే. వాడు కరవడు కదా?",
          hint: { en: "Say no, he doesn't, and that he is very gentle.", te: "లేదు, కరవడు అని చెప్పి, చాలా సాధువని చెప్పండి." },
          replies: [
            { say: "No, he doesn't. He's very gentle.", good: true, skill: "polite" },
            { say: "Yes, he doesn't. He's very gentle.", good: false, skill: "polite", fixIt: "negative-answer" },
          ],
        },
        {
          partner: "Then don't worry about him. Have a lovely trip!",
          te: "అయితే వాడి గురించి దిగులు పడకండి. ప్రయాణం బాగా జరగాలి!",
          hint: { en: "Thank her, and say you will bring her some sweets.", te: "ఆవిడకి థాంక్స్ చెప్పి, స్వీట్లు తెస్తానని చెప్పండి." },
          replies: [
            { say: "Thank you, Mary. I'll bring you some sweets from Visakhapatnam.", good: true, skill: "polite" },
            { say: "Thanks you, Mary. I'll bring you some sweets from Visakhapatnam.", good: false, skill: "polite" },
          ],
        },
      ],
    },
  ],
};
