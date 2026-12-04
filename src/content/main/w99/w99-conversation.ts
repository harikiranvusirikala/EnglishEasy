import type { ConversationDay } from "../../types";

/** Week 99, Day 6 (CURRICULUM §6): Conversation Day — travellers at a guest house in Araku: swapping travel stories at breakfast, and recommending places to a young traveller. */
export const day: ConversationDay = {
  id: "w99-conversation",
  kind: "conversation",
  title: { en: "Travellers at a Guest House", te: "గెస్ట్‌హౌస్‌లో ప్రయాణికులు" },
  summary: {
    en: "Use the whole week: swap travel stories with other guests at breakfast. Then recommend places to a young traveller.",
    te: "ఈ వారం నేర్చుకున్నదంతా వాడండి: బ్రేక్‌ఫాస్ట్ దగ్గర ఇతర అతిథులతో ప్రయాణ కబుర్లు చెప్పండి. తర్వాత ఒక యువ ప్రయాణికురాలికి చూడాల్సిన చోట్లు సూచించండి.",
  },
  topics: ["travel", "people", "food"],
  dialogue: {
    id: "d1",
    type: "dialogue",
    title: { en: "Breakfast at the guest house", te: "గెస్ట్‌హౌస్‌లో బ్రేక్‌ఫాస్ట్" },
    lines: [
      { speaker: { en: "Salma", te: "సల్మా" }, voice: "a", en: "Good morning! Is this your first time in Araku?", te: "గుడ్ మార్నింగ్! అరకుకి రావడం ఇదే మొదటిసారా?" },
      { speaker: { en: "Venkat", te: "వెంకట్" }, voice: "b", en: "No, this is my third visit. I first came in two thousand twelve.", te: "లేదండీ, ఇది మూడోసారి. మొదటిసారి 2012 లో వచ్చాను." },
      { speaker: { en: "Salma", te: "సల్మా" }, voice: "a", en: "It's my first time. It's the most beautiful place I've ever seen.", te: "నాకు ఇదే మొదటిసారి. నేను ఇప్పటివరకు చూసిన చోట్లలో ఇదే అన్నిటికంటే అందమైనది." },
      { speaker: { en: "Venkat", te: "వెంకట్" }, voice: "b", en: "Have you been to Borra Caves yet?", te: "బొర్రా గుహలు చూశారా ఇంకా?" },
      { speaker: { en: "Salma", te: "సల్మా" }, voice: "a", en: "Yes, we went yesterday. They were the highlight of the trip so far.", te: "అవును, నిన్న వెళ్ళాం. ఇప్పటివరకు ట్రిప్‌లో అవే బాగా నచ్చాయి." },
      { speaker: { en: "Venkat", te: "వెంకట్" }, voice: "b", en: "Did you take the train from Vizag?", te: "వైజాగ్ నుంచి రైల్లో వచ్చారా?" },
      { speaker: { en: "Salma", te: "సల్మా" }, voice: "a", en: "We did. The worst part was the delay. It was two hours late.", te: "అవును. అసలు ఇబ్బంది ఆలస్యమే. రైలు రెండు గంటలు లేట్." },
      { speaker: { en: "Venkat", te: "వెంకట్" }, voice: "b", en: "That happens. But the view from the train is worth it, isn't it?", te: "అలా జరుగుతూ ఉంటుంది. కానీ రైలు నుంచి కనిపించే దృశ్యం కోసం అది విలువైనదే కదా?" },
      { speaker: { en: "Salma", te: "సల్మా" }, voice: "a", en: "Absolutely. So where should we go today?", te: "నిజమే. మరి ఈ రోజు ఎక్కడికి వెళ్ళాలి?" },
      { speaker: { en: "Venkat", te: "వెంకట్" }, voice: "b", en: "Don't miss the coffee museum. And you have to try the bamboo chicken!", te: "coffee museum మిస్ చేసుకోకండి. బొంగు చికెన్ తప్పకుండా రుచి చూడండి!" },
    ],
    questions: [
      {
        prompt: { en: "Where are they?", te: "వీళ్ళు ఎక్కడ ఉన్నారు?" },
        options: ["At a guest house in Araku", "On a train to Vizag", "At Borra Caves"],
        answer: 0,
      },
      {
        prompt: { en: "Which visit to Araku is this for Venkat?", te: "వెంకట్ గారు అరకుకి రావడం ఇది ఎన్నోసారి?" },
        options: ["His third", "His first", "His second"],
        answer: 0,
      },
      {
        prompt: { en: "What was the worst part of Salma's trip?", te: "సల్మా గారి ట్రిప్‌లో అసలు ఇబ్బంది ఏంటి?" },
        options: ["The train was late.", "The caves were closed.", "The food was too spicy."],
        answer: 0,
      },
      {
        prompt: { en: "Which food does Venkat say she has to try?", te: "ఏ ఆహారం తప్పకుండా రుచి చూడాలని వెంకట్ గారు చెప్పారు?" },
        options: ["Bamboo chicken", "Filter coffee", "Pesarattu"],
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
        en: "A guest asks about your trips to Araku. You first came in two thousand fifteen, and you have come every winter since then.",
        te: "అరకు ప్రయాణాల గురించి ఒక అతిథి అడిగారు. మీరు మొదటిసారి 2015 లో వచ్చారు, అప్పటి నుంచి ప్రతి చలికాలం వస్తున్నారు.",
      },
      expected: [
        "I've been coming here every winter since two thousand fifteen.",
        "I've come here every winter since two thousand fifteen.",
        "Every winter since two thousand fifteen.",
      ],
      options: [
        "I've been coming here every winter since two thousand fifteen.",
        "I am coming here every winter since two thousand fifteen.",
        "I was coming here every winter since two thousand fifteen.",
      ],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "state-ing",
      situation: {
        en: "At breakfast, a guest asks if you know a good guide here. You do: his name is Raju.",
        te: "బ్రేక్‌ఫాస్ట్ దగ్గర ఇక్కడ మంచి guide ఎవరైనా తెలుసా అని ఒక అతిథి అడిగారు. మీకు తెలుసు: ఆయన పేరు రాజు.",
      },
      expected: ["Yes, I know a good guide. His name is Raju.", "Yes, I know one. His name is Raju.", "Yes, Raju is a good guide."],
      options: [
        "Yes, I know a good guide. His name is Raju.",
        "Yes, I am knowing a good guide. His name is Raju.",
        "Yes, I know good guide. His name is Raju.",
      ],
      answer: 0,
    },
    {
      id: "s3",
      type: "situation",
      fixIt: "article",
      situation: {
        en: "A young traveller asks what to see in Vizag. Tell her Kailasagiri is one place she must not miss.",
        te: "వైజాగ్‌లో ఏం చూడాలని ఒక యువ ప్రయాణికురాలు అడిగారు. కైలాసగిరి తప్పకుండా చూడాల్సిన చోటు అని చెప్పండి.",
      },
      expected: ["Kailasagiri is a must-see.", "Don't miss Kailasagiri.", "You have to see Kailasagiri."],
      options: ["Kailasagiri is a must-see.", "Kailasagiri is must-see.", "Kailasagiri, you must see it compulsory."],
      answer: 0,
    },
  ],
  roleplays: [
    {
      id: "r1",
      type: "roleplay",
      title: { en: "Travel stories at breakfast", te: "బ్రేక్‌ఫాస్ట్ దగ్గర ప్రయాణ కబుర్లు" },
      scene: {
        en: "You are having breakfast at a guest house in Araku. Mohan, another guest, comes to your table.",
        te: "మీరు అరకులో ఒక గెస్ట్‌హౌస్‌లో బ్రేక్‌ఫాస్ట్ చేస్తున్నారు. ఇంకో అతిథి మోహన్ గారు మీ టేబుల్ దగ్గరికి వచ్చారు.",
      },
      partner: { en: "Mohan (another guest)", te: "మోహన్ (ఇంకో అతిథి)" },
      voice: "b",
      skills: [
        { id: "trips", label: { en: "Talking about trips", te: "ప్రయాణాల గురించి మాట్లాడటం" } },
        { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
      ],
      turns: [
        {
          partner: "Good morning! May I share your table?",
          te: "గుడ్ మార్నింగ్! మీ టేబుల్ దగ్గర కూర్చోవచ్చా?",
          hint: { en: "Say yes warmly, and ask him to sit.", te: "ఆప్యాయంగా సరే అని, కూర్చోమని చెప్పండి." },
          replies: [
            { say: "Of course. Please sit down.", good: true, skill: "polite" },
            {
              say: "Hmm. If you really have to.",
              good: false,
              skill: "polite",
              react: { en: "Oh, sorry. I can find another table.", te: "అయ్యో, సారీ అండీ. ఇంకో టేబుల్ చూసుకుంటాను." },
            },
          ],
        },
        {
          partner: "Thank you. Have you been to Araku before?",
          te: "థాంక్స్. మీరు ఇంతకుముందు అరకు వచ్చారా?",
          hint: { en: "Say it's your first time, and how you came.", te: "ఇదే మొదటిసారి అని, ఎలా వచ్చారో చెప్పండి." },
          replies: [
            { say: "No, this is my first time. I came by train from Vizag.", good: true, skill: "trips" },
            { say: "No, this is my first time. I came by the train from Vizag.", good: false, skill: "trips", fixIt: "article" },
          ],
        },
        {
          partner: "How was the train journey?",
          te: "రైలు ప్రయాణం ఎలా ఉంది?",
          hint: { en: "Say it was long, but the view made it worth it.", te: "చాలా సేపు పట్టింది, కానీ దృశ్యం కోసం విలువైనదే అని చెప్పండి." },
          replies: [
            { say: "It was long, but the view was breathtaking. It was worth it.", good: true, skill: "trips" },
            { say: "It was long, but the view was breathtaking. It was worth to go.", good: false, skill: "trips" },
          ],
        },
        {
          partner: "I've been here many times. I come every winter.",
          te: "నేను చాలాసార్లు వచ్చాను. ప్రతి చలికాలం వస్తాను.",
          hint: { en: "Ask him which place here he likes more than any other.", te: "ఇక్కడ అన్నిటికంటే ఆయనకి ఏ చోటు బాగా నచ్చిందో అడగండి." },
          replies: [
            { say: "Really? What's the best place you've seen here?", good: true, skill: "trips" },
            { say: "Really? Which is the most best place here?", good: false, skill: "trips" },
          ],
        },
        {
          partner: "Borra Caves, without a doubt. Don't miss them.",
          te: "బొర్రా గుహలు, సందేహమే లేదు. మిస్ చేసుకోకండి.",
          hint: { en: "Thank him for the tip, and say you'll go today.", te: "సలహాకి థాంక్స్ చెప్పి, ఈ రోజే వెళ్తానని చెప్పండి." },
          replies: [
            { say: "Thank you for the tip. I'll go there today.", good: true, skill: "polite" },
            { say: "Thank you for the tip. I'll go to there today.", good: false, skill: "polite", fixIt: "preposition" },
          ],
        },
      ],
    },
    {
      id: "r2",
      type: "roleplay",
      title: { en: "A young traveller asks for tips", te: "యువ ప్రయాణికురాలికి సలహాలు" },
      scene: {
        en: "Ruth, a young traveller at the guest house, is going to Vizag tomorrow. She asks you for ideas.",
        te: "గెస్ట్‌హౌస్‌లో ఉన్న యువ ప్రయాణికురాలు రూత్ గారు రేపు వైజాగ్ వెళ్తున్నారు. మిమ్మల్ని సలహాలు అడుగుతున్నారు.",
      },
      partner: { en: "Ruth (a young traveller)", te: "రూత్ (యువ ప్రయాణికురాలు)" },
      skills: [
        { id: "advice", label: { en: "Recommending places", te: "చోట్లని సూచించడం" } },
        { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
      ],
      turns: [
        {
          partner: "Excuse me. I'm going to Vizag tomorrow. Have you been there?",
          te: "ఎక్స్‌క్యూజ్ మీ. రేపు వైజాగ్ వెళ్తున్నాను. మీరు అక్కడికి వెళ్ళారా?",
          hint: { en: "Say yes, and say when you went last.", te: "అవును అని చెప్పి, చివరిసారి ఎప్పుడు వెళ్ళారో చెప్పండి." },
          replies: [
            { say: "Yes, I have. The last time I went was in January.", good: true, skill: "advice" },
            { say: "Yes, I have. The last time I've been was in January.", good: false, skill: "advice" },
          ],
        },
        {
          partner: "What should I see there?",
          te: "అక్కడ ఏం చూడాలి?",
          hint: { en: "Recommend the submarine museum, and say Kailasagiri is lovely in the evening.", te: "submarine museum చూడమని సూచించి, సాయంత్రం కైలాసగిరి బాగుంటుందని చెప్పండి." },
          replies: [
            { say: "Don't miss the submarine museum. And Kailasagiri is lovely at sunset.", good: true, skill: "advice" },
            { say: "Don't miss the submarine museum. And Kailasagiri lovely at sunset.", good: false, skill: "advice", fixIt: "be" },
          ],
        },
        {
          partner: "Is the ropeway expensive?",
          te: "రోప్‌వే ఖరీదా?",
          hint: { en: "Say you are not sure of today's price, but it's worth it.", te: "ఇప్పటి ధర సరిగ్గా తెలీదని, కానీ విలువైనదే అని చెప్పండి." },
          replies: [
            { say: "I'm not sure of the price now, but it's worth it.", good: true, skill: "advice" },
            {
              say: "Young people always worry about money!",
              good: false,
              skill: "polite",
              react: { en: "Well, I'm a student, so I have to!", te: "నేను student ని కదండీ, తప్పదు!" },
            },
          ],
        },
        {
          partner: "Thank you so much. You've travelled a lot!",
          te: "చాలా థాంక్స్. మీరు చాలా ప్రయాణాలు చేశారు!",
          hint: { en: "Agree, say travelling makes you feel young, and wish her a good trip.", te: "ఒప్పుకుని, ప్రయాణాలతో మీకు ఉత్సాహం వస్తుందని చెప్పి, ట్రిప్ బాగా జరగాలని చెప్పండి." },
          replies: [
            { say: "Yes, travel keeps me young! Have a good trip.", good: true, skill: "polite" },
            { say: "Yes, travel keep me young! Have a good trip.", good: false, skill: "polite", fixIt: "he-she-s" },
          ],
        },
      ],
    },
  ],
};
