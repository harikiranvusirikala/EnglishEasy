import type { ConversationDay } from "../../types";

/** Week 85, Day 6 (CURRICULUM §6): Conversation Day — a cyclone is coming: getting the house and an elderly neighbour ready, and stocking up at the kirana shop. */
export const day: ConversationDay = {
  id: "w85-conversation",
  kind: "conversation",
  title: { en: "The Cyclone Is Coming", te: "తుఫాను వస్తోంది" },
  summary: {
    en: "Use the whole week: get the house and an elderly neighbour ready for a cyclone, and stock up at the kirana shop.",
    te: "ఈ వారం నేర్చుకున్నదంతా వాడండి: తుఫానుకి ఇంటిని, ఒంటరిగా ఉండే పెద్దాయన్ని సిద్ధం చేయండి, కిరాణా షాప్‌లో సరుకులు కొనండి.",
  },
  topics: ["weather", "neighbours", "shopping"],
  dialogue: {
    id: "d1",
    type: "dialogue",
    title: { en: "Two neighbours get ready", te: "సిద్ధమవుతున్న ఇద్దరు పక్కింటివాళ్ళు" },
    lines: [
      { speaker: { en: "Rani", te: "రాణి" }, voice: "a", en: "Venkat, did you hear? The cyclone may reach Visakhapatnam tomorrow night.", te: "వెంకట్ గారూ, విన్నారా? రేపు రాత్రి తుఫాను విశాఖపట్నం తీరాన్ని తాకొచ్చట." },
      { speaker: { en: "Venkat", te: "వెంకట్" }, voice: "b", en: "Yes, I saw it on the news. I'm filling buckets in case the water stops.", te: "అవును, వార్తల్లో చూశాను. నీళ్ళు ఆగిపోతాయేమో అని బకెట్లు నింపుతున్నాను." },
      { speaker: { en: "Rani", te: "రాణి" }, voice: "a", en: "Good idea. I've charged my phone and my power bank too.", te: "మంచి పని. నేను phone, power bank రెండూ ఛార్జ్ చేసుకున్నాను." },
      { speaker: { en: "Venkat", te: "వెంకట్" }, voice: "b", en: "What about Narayana? He lives alone, doesn't he?", te: "నారాయణ గారి సంగతి ఏంటి? ఆయన ఒక్కరే ఉంటారు కదా?" },
      { speaker: { en: "Rani", te: "రాణి" }, voice: "a", en: "Yes. Let's check on him, in case he needs anything.", te: "అవును. ఆయనకి ఏమైనా అవసరమేమో, ఒకసారి వెళ్ళి చూద్దాం." },
      { speaker: { en: "Venkat", te: "వెంకట్" }, voice: "b", en: "His tablets are almost finished. Unless we buy them today, he'll have none.", te: "ఆయన tablets దాదాపు అయిపోయాయి. ఈ రోజే కొనకపోతే, ఆయన దగ్గర ఒక్కటీ ఉండదు." },
      { speaker: { en: "Rani", te: "రాణి" }, voice: "a", en: "I'll go to the pharmacy, as long as you go to the kirana shop.", te: "మీరు కిరాణా షాప్‌కి వెళ్తే చాలు, నేను pharmacy కి వెళ్తాను." },
      { speaker: { en: "Venkat", te: "వెంకట్" }, voice: "b", en: "Done. I'll get rice, candles and biscuits, just in case.", te: "సరే. ఎందుకైనా మంచిది, బియ్యం, కొవ్వొత్తులు, బిస్కెట్లు తెస్తాను." },
      { speaker: { en: "Rani", te: "రాణి" }, voice: "a", en: "If the power goes tonight, call me. I have an emergency light.", te: "ఈ రాత్రి కరెంట్ పోతే నాకు ఫోన్ చేయండి. నా దగ్గర emergency light ఉంది." },
      { speaker: { en: "Venkat", te: "వెంకట్" }, voice: "b", en: "Thanks, Rani. And if they ask us to leave, we'll take Narayana with us.", te: "థాంక్స్, రాణి గారూ. ఖాళీ చేయమని చెప్తే, నారాయణ గారిని మనతో తీసుకెళ్దాం." },
    ],
    questions: [
      {
        prompt: { en: "What are they talking about?", te: "వీళ్ళు దేని గురించి మాట్లాడుకుంటున్నారు?" },
        options: ["Getting ready for a cyclone", "Planning a trip to Visakhapatnam", "A high power bill"],
        answer: 0,
      },
      {
        prompt: { en: "Why is Venkat filling buckets?", te: "వెంకట్ గారు బకెట్లు ఎందుకు నింపుతున్నారు?" },
        options: ["In case the water stops", "To wash the terrace", "Because the tap is broken"],
        answer: 0,
      },
      {
        prompt: { en: "Who lives alone?", te: "ఒక్కరే ఉండేది ఎవరు?" },
        options: ["Narayana", "Rani", "Venkat"],
        answer: 0,
      },
      {
        prompt: { en: "What will Venkat buy?", te: "వెంకట్ గారు ఏం కొంటారు?" },
        options: ["Rice, candles and biscuits", "Tablets from the pharmacy", "A new power bank"],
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
        en: "Your neighbour is going to the kirana shop and asks what you need. You want candles and a matchbox.",
        te: "పక్కింటివారు కిరాణా షాప్‌కి వెళ్తూ మీకేం కావాలని అడిగారు. మీకు కొవ్వొత్తులు, ఒక అగ్గిపెట్టె కావాలి.",
      },
      expected: ["A packet of candles and a matchbox, please.", "Please get me some candles and a matchbox.", "Candles and a matchbox, please."],
      options: ["A packet of candles and a matchbox, please.", "A packet of candles and matchbox, please.", "A packet of candle and a matchbox, please."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "he-she-s",
      situation: {
        en: "The shopkeeper asks why you are buying so much rice. Some of it is for an elderly neighbour who lives alone.",
        te: "ఇంత బియ్యం ఎందుకని షాప్‌వారు అడిగారు. కొంత ఒంటరిగా ఉండే పెద్దాయన కోసం.",
      },
      expected: ["Some of it is for my neighbour. He lives alone.", "It's for my neighbour too. He lives alone.", "My neighbour lives alone, so I'm buying for him too."],
      options: ["It's for my neighbour too. He lives alone.", "It's for my neighbour too. He live alone.", "It's for my neighbour too. He living alone."],
      answer: 0,
    },
    {
      id: "s3",
      type: "situation",
      fixIt: "state-ing",
      situation: {
        en: "Geetha, the colony secretary, asks if you have a torch at home. You do.",
        te: "ఇంట్లో టార్చ్ ఉందా అని కాలనీ సెక్రటరీ గీత గారు అడిగారు. మీ దగ్గర ఉంది.",
      },
      expected: ["Yes, I have a torch.", "Yes, I have one.", "Yes, I have a torch and some candles."],
      options: ["Yes, I have a torch.", "Yes, I am having a torch.", "Yes, I have torch."],
      answer: 0,
    },
  ],
  roleplays: [
    {
      id: "r1",
      type: "roleplay",
      title: { en: "Getting Narayana ready", te: "నారాయణ గారిని సిద్ధం చేయడం" },
      scene: {
        en: "The cyclone may come tonight. You visit Narayana, an elderly neighbour who lives alone.",
        te: "ఈ రాత్రి తుఫాను రావచ్చు. ఒంటరిగా ఉండే పెద్దాయన, పక్కింటి నారాయణ గారి దగ్గరికి వెళ్ళారు.",
      },
      partner: { en: "Narayana (an elderly neighbour)", te: "నారాయణ (పక్కింటి పెద్దాయన)" },
      voice: "b",
      skills: [
        { id: "ready", label: { en: "In case, unless and if", te: "in case, unless, if వాడటం" } },
        { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
      ],
      turns: [
        {
          partner: "Oh, come in, come in! Is the cyclone really coming tonight?",
          te: "రండి, రండి! తుఫాను నిజంగా ఈ రాత్రే వస్తోందా?",
          hint: { en: "Say yes, it may, and say you came to help him get ready.", te: "రావచ్చు అని చెప్పి, ఆయన్ని సిద్ధం చేయడానికి వచ్చారని చెప్పండి." },
          replies: [
            { say: "Yes, it may come tonight. I came to help you get ready.", good: true, skill: "ready" },
            { say: "Yes, it may come tonight. I came for helping you get ready.", good: false, skill: "ready" },
          ],
        },
        {
          partner: "That's very kind of you. What should I keep ready?",
          te: "చాలా మంచి మనసు మీది. నేను ఏం సిద్ధంగా పెట్టుకోవాలి?",
          hint: { en: "Tell him where to keep a torch, and why.", te: "టార్చ్ ఎక్కడ పెట్టుకోవాలో, ఎందుకో చెప్పండి." },
          replies: [
            { say: "Keep a torch near your bed in case the power goes.", good: true, skill: "ready" },
            { say: "Keep a torch near your bed in case the power will go.", good: false, skill: "ready" },
          ],
        },
        {
          partner: "I have one. But my tablets are almost over.",
          te: "టార్చ్ ఉంది. కానీ నా tablets దాదాపు అయిపోయాయి.",
          hint: { en: "Say you will get them today, and ask for his prescription.", te: "ఈ రోజే తెస్తానని చెప్పి, ఆయన prescription అడగండి." },
          replies: [
            { say: "I'll get them from the pharmacy today. Can I take your prescription?", good: true, skill: "polite" },
            {
              say: "Why didn't you buy them earlier? That's so careless!",
              good: false,
              skill: "polite",
              react: { en: "I know, I know. I forgot. Please don't scold me.", te: "తెలుసండీ, మర్చిపోయాను. తిట్టకండి, ప్లీజ్." },
            },
          ],
        },
        {
          partner: "Here it is. And if water comes into the house, what should I do?",
          te: "ఇదిగోండి. ఇంట్లోకి నీళ్ళు వస్తే, నేనేం చేయాలి?",
          hint: { en: "Promise to take him to the relief camp if everyone has to move.", te: "అందరూ ఖాళీ చేయాల్సి వస్తే, ఆయన్ని relief camp కి తీసుకెళ్తానని మాటివ్వండి." },
          replies: [
            { say: "If we have to leave, I'll take you to the relief camp myself.", good: true, skill: "ready" },
            { say: "If we will have to leave, I'll take you to the relief camp myself.", good: false, skill: "ready" },
          ],
        },
        {
          partner: "Thank you. I feel much better now.",
          te: "థాంక్యూ. ఇప్పుడు నాకు చాలా ధైర్యంగా ఉంది.",
          hint: { en: "Say goodbye kindly, and tell him to call you if he needs anything.", te: "మర్యాదగా బై చెప్పి, ఏమైనా కావాలంటే ఫోన్ చేయమని చెప్పండి." },
          replies: [
            { say: "You're welcome. Call me if you need anything.", good: true, skill: "polite" },
            { say: "You're welcome. Call to me if you need anything.", good: false, skill: "polite", fixIt: "preposition" },
          ],
        },
      ],
    },
    {
      id: "r2",
      type: "roleplay",
      title: { en: "Stocking up at the kirana shop", te: "కిరాణా షాప్‌లో సరుకులు" },
      scene: {
        en: "Everyone is buying before the cyclone. You go to Swapna's kirana shop down the road.",
        te: "తుఫాను ముందు అందరూ సరుకులు కొంటున్నారు. మీరు రోడ్డు చివర ఉన్న స్వప్న గారి కిరాణా షాప్‌కి వెళ్ళారు.",
      },
      partner: { en: "Swapna (the kirana shop owner)", te: "స్వప్న (కిరాణా షాప్ యజమాని)" },
      skills: [
        { id: "shop", label: { en: "Buying what you need", te: "కావాల్సినవి కొనడం" } },
        { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
      ],
      turns: [
        {
          partner: "Good evening! Everyone is stocking up for the cyclone today. What do you need?",
          te: "గుడ్ ఈవెనింగ్! ఈ రోజు అందరూ తుఫాను కోసం సరుకులు కొంటున్నారు. మీకేం కావాలి?",
          hint: { en: "Ask for rice and biscuits, and say how much.", te: "బియ్యం, బిస్కెట్లు అడిగి, ఎంతెంత కావాలో చెప్పండి." },
          replies: [
            { say: "Five kilos of rice and two packets of biscuits, please.", good: true, skill: "shop" },
            { say: "Five kilo of rice and two packet of biscuits, please.", good: false, skill: "shop", fixIt: "plural" },
          ],
        },
        {
          partner: "Here you are. Anything else?",
          te: "ఇదిగోండి. ఇంకేమైనా కావాలా?",
          hint: { en: "Ask if she has candles, for when the power goes.", te: "కరెంట్ పోతే పనికొస్తాయని, కొవ్వొత్తులు ఉన్నాయా అని అడగండి." },
          replies: [
            { say: "Do you have candles? Just in case the power goes.", good: true, skill: "shop" },
            { say: "You have candles? Just in case the power goes.", good: false, skill: "shop", fixIt: "question" },
          ],
        },
        {
          partner: "Only a few are left. I can give you six.",
          te: "కొన్నే మిగిలాయి. ఆరు ఇస్తాను.",
          hint: { en: "Say six is fine, and ask for a matchbox too.", te: "ఆరు చాలని చెప్పి, ఒక అగ్గిపెట్టె కూడా అడగండి." },
          replies: [
            { say: "Six is fine. And a matchbox, please.", good: true, skill: "shop" },
            {
              say: "Only six? You're hiding them to sell at a higher price!",
              good: false,
              skill: "polite",
              react: { en: "Not at all! Everyone bought them this morning.", te: "అయ్యో, అలా ఏం లేదండీ! పొద్దున్నే అందరూ కొనేశారు." },
            },
          ],
        },
        {
          partner: "That's 640 rupees. Do you want a bag?",
          te: "640 రూపాయలు అయింది. బ్యాగ్ కావాలా?",
          hint: { en: "Say you brought your own bag, and pay with 700 rupees.", te: "మీ సొంత బ్యాగ్ తెచ్చుకున్నారని చెప్పి, 700 రూపాయలు ఇవ్వండి." },
          replies: [
            { say: "No, thanks. I've brought my own bag. Here's 700.", good: true, skill: "shop" },
            { say: "No, thanks. I've brought my own cover. Here's 700.", good: false, skill: "shop", fixIt: "indian-english" },
          ],
        },
        {
          partner: "Here's your change, 60 rupees. Stay safe tonight!",
          te: "ఇదిగోండి మీ చిల్లర, 60 రూపాయలు. ఈ రాత్రి జాగ్రత్తగా ఉండండి!",
          hint: { en: "Thank her, and wish her the same.", te: "థాంక్స్ చెప్పి, ఆవిడకీ అదే చెప్పండి." },
          replies: [
            { say: "Thank you. You stay safe too!", good: true, skill: "polite" },
            { say: "Thank you. Same to same!", good: false, skill: "polite", fixIt: "indian-english" },
          ],
        },
      ],
    },
  ],
};
