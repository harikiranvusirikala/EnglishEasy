import type { ConversationDay } from "../../types";

/** Week 96, Day 6 (CURRICULUM §6): Conversation Day — moving or staying: a friend weighs selling a village house; a property agent shows a flat in Vijayawada. */
export const day: ConversationDay = {
  id: "w96-conversation",
  kind: "conversation",
  title: { en: "Moving or Staying?", te: "మారాలా, ఉండాలా?" },
  summary: {
    en: "Use the whole week: help a friend decide about selling a village house, and look at a flat in Vijayawada.",
    te: "ఈ వారం నేర్చుకున్నదంతా వాడండి: ఊరి ఇల్లు అమ్మాలా అని ఆలోచిస్తున్న స్నేహితుడికి సాయం చేయండి, విజయవాడలో ఒక ఫ్లాట్ చూడండి.",
  },
  topics: ["home", "people", "money"],
  dialogue: {
    id: "d1",
    type: "dialogue",
    title: { en: "City life after the village", te: "ఊరి నుంచి వచ్చాక సిటీ జీవితం" },
    lines: [
      { speaker: { en: "Imran", te: "ఇమ్రాన్" }, voice: "b", en: "Sarala! You moved to Vijayawada last month, didn't you? How is city life?", te: "సరళ గారూ! పోయిన నెల విజయవాడకి మారారు కదా? సిటీ జీవితం ఎలా ఉంది?" },
      { speaker: { en: "Sarala", te: "సరళ" }, voice: "a", en: "Yes, I did. Although I miss the village, I like it here.", te: "అవునండి. ఊరు గుర్తొస్తున్నా, ఇక్కడ నాకు నచ్చింది." },
      { speaker: { en: "Imran", te: "ఇమ్రాన్" }, voice: "b", en: "What do you like about it?", te: "ఇక్కడ మీకు ఏం నచ్చింది?" },
      { speaker: { en: "Sarala", te: "సరళ" }, voice: "a", en: "Everything is close by. The hospital is just ten minutes away.", te: "అన్నీ దగ్గర్లోనే. ఆసుపత్రి పది నిమిషాల దూరమే." },
      { speaker: { en: "Imran", te: "ఇమ్రాన్" }, voice: "b", en: "That's important at our age. But isn't the traffic terrible?", te: "మన వయసులో అది చాలా ముఖ్యం. కానీ ట్రాఫిక్ ఘోరంగా ఉండదా?" },
      { speaker: { en: "Sarala", te: "సరళ" }, voice: "a", en: "It is. Despite the traffic, I go for a walk every evening.", te: "ఉంటుంది. ట్రాఫిక్ ఉన్నా, రోజూ సాయంత్రం walk కి వెళ్తాను." },
      { speaker: { en: "Imran", te: "ఇమ్రాన్" }, voice: "b", en: "Good for you! And what about the rent?", te: "చాలా మంచిది! మరి అద్దె సంగతి?" },
      { speaker: { en: "Sarala", te: "సరళ" }, voice: "a", en: "It's higher than in the village. However, my flat is small and easy to clean.", te: "ఊరి కంటే ఎక్కువే. అయితే, నా ఫ్లాట్ చిన్నది, శుభ్రం చేయడం తేలిక." },
      { speaker: { en: "Imran", te: "ఇమ్రాన్" }, voice: "b", en: "So, do you think you'll stay?", te: "అయితే, ఇక్కడే ఉంటారంటారా?" },
      { speaker: { en: "Sarala", te: "సరళ" }, voice: "a", en: "Yes. If I went back, I'd miss the doctors and my new friends here.", te: "అవును. తిరిగి వెళ్తే, ఇక్కడి doctors నీ, కొత్త స్నేహితులనీ miss అవుతాను." },
    ],
    questions: [
      {
        prompt: { en: "What are they talking about?", te: "వీళ్ళు దేని గురించి మాట్లాడుకుంటున్నారు?" },
        options: ["Sarala's move to the city", "A trip to a village fair", "Buying a new car"],
        answer: 0,
      },
      {
        prompt: { en: "How far is the hospital from Sarala's place?", te: "సరళ గారి ఇంటి నుంచి ఆసుపత్రి ఎంత దూరం?" },
        options: ["Ten minutes", "Twenty minutes", "An hour"],
        answer: 0,
      },
      {
        prompt: { en: "What does Sarala do every evening?", te: "సరళ గారు రోజూ సాయంత్రం ఏం చేస్తారు?" },
        options: ["She goes for a walk", "She visits the hospital", "She cleans the flat"],
        answer: 0,
      },
      {
        prompt: { en: "Why is Sarala's flat easy to clean?", te: "సరళ గారి ఫ్లాట్ శుభ్రం చేయడం ఎందుకు తేలిక?" },
        options: ["It is small", "It is new", "It has a lift"],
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
        en: "A neighbour asks: You don't want to sell your village house, do you? You don't.",
        te: "పక్కింటివారు You don't want to sell your village house, do you? అని అడిగారు. మీకు అమ్మాలని లేదు.",
      },
      expected: ["No, I don't. I want to keep it.", "No, I don't.", "No, I'd like to keep it."],
      options: ["No, I don't. I want to keep it.", "Yes, I don't. I want to keep it.", "No, I am not wanting to sell it."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "article",
      situation: {
        en: "A friend asks what kind of home you'd like. Say a house with a garden, although it would cost more.",
        te: "మీకు ఎలాంటి ఇల్లు కావాలని స్నేహితులు అడిగారు. ఖర్చు ఎక్కువైనా, తోట ఉన్న ఇల్లు కావాలని చెప్పండి.",
      },
      expected: [
        "I'd like a house with a garden, although it would cost more.",
        "I'd like a house with a garden, even though it costs more.",
        "Although it costs more, I'd like a house with a garden.",
      ],
      options: [
        "I'd like a house with a garden, although it would cost more.",
        "I'd like house with garden, although it would cost more.",
        "I'd like a house with a garden, despite it would cost more.",
      ],
      answer: 0,
    },
    {
      id: "s3",
      type: "situation",
      fixIt: "plural",
      situation: {
        en: "The agent asks how many bedrooms you need. Say two, because your relatives visit often.",
        te: "ఎన్ని bedrooms కావాలని ఏజెంట్ అడిగారు. మీ బంధువులు తరచూ వస్తుంటారు కాబట్టి రెండు కావాలని చెప్పండి.",
      },
      expected: [
        "I need two bedrooms, because my relatives visit often.",
        "Two bedrooms, please. My relatives visit often.",
        "I need two bedrooms. My relatives often come to stay.",
      ],
      options: [
        "I need two bedrooms, because my relatives visit often.",
        "I need two bedroom, because my relatives visit often.",
        "I need two bedrooms, because my relatives visits often.",
      ],
      answer: 0,
    },
  ],
  roleplays: [
    {
      id: "r1",
      type: "roleplay",
      title: { en: "Sell the village house?", te: "ఊరి ఇల్లు అమ్మాలా?" },
      scene: {
        en: "Your friend Krishna calls you. Someone wants to buy his old house in his village near Khammam.",
        te: "మీ స్నేహితుడు కృష్ణ గారు ఫోన్ చేశారు. ఖమ్మం దగ్గర వాళ్ళ ఊర్లో ఉన్న పాత ఇల్లు ఎవరో కొంటామంటున్నారు.",
      },
      partner: { en: "Krishna (a friend)", te: "కృష్ణ (స్నేహితుడు)" },
      voice: "b",
      skills: [
        { id: "weigh", label: { en: "Weighing both sides", te: "రెండు వైపులూ బేరీజు వేయడం" } },
        { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
      ],
      turns: [
        {
          partner: "Hello! Do you have a minute? I need some advice about my village house.",
          te: "హలో! ఒక నిమిషం ఉందా? మా ఊరి ఇంటి గురించి మీ సలహా కావాలి.",
          hint: { en: "Say of course, and ask him what the matter is.", te: "తప్పకుండా అని చెప్పి, విషయం ఏంటో అడగండి." },
          replies: [
            { say: "Of course, Krishna. What's the matter?", good: true, skill: "polite" },
            { say: "Of course, Krishna. What the matter is?", good: false, skill: "polite", fixIt: "question" },
          ],
        },
        {
          partner: "Someone wants to buy it. The price is good, but it was my father's house.",
          te: "ఎవరో కొంటామంటున్నారు. ధర బాగానే ఉంది, కానీ అది మా నాన్నగారి ఇల్లు.",
          hint: { en: "Say you understand it's hard, even though the price is good.", te: "ధర బాగున్నా, అది కష్టమేనని అర్థమైందని చెప్పండి." },
          replies: [
            { say: "I understand. Even though the price is good, it's hard to let go.", good: true, skill: "weigh" },
            {
              say: "Just sell it. Old houses are useless.",
              good: false,
              skill: "polite",
              react: { en: "Useless? I grew up in that house!", te: "పనికిరానిదా? నేను ఆ ఇంట్లోనే పెరిగాను!" },
            },
          ],
        },
        {
          partner: "Exactly. Even so, nobody lives there now, and it's falling apart.",
          te: "అదే కదా. అయినా కూడా, ఇప్పుడు అక్కడ ఎవరూ ఉండటం లేదు, ఇల్లు పాడైపోతోంది.",
          hint: { en: "Say repairs are costly, and give him another idea with however.", te: "రిపేర్లకి ఖర్చు ఎక్కువని చెప్పి, however తో ఇంకో ఆలోచన చెప్పండి." },
          replies: [
            { say: "Repairs are costly. However, you could repair it and rent it out.", good: true, skill: "weigh" },
            { say: "Repairs are costly. Therefore, you could repair it and rent it out.", good: false, skill: "weigh" },
          ],
        },
        {
          partner: "Rent it out? Hmm. Didn't you rent out your old house in Guntur?",
          te: "అద్దెకా? హ్మ్. మీరు గుంటూరులో మీ పాత ఇల్లు అద్దెకి ఇవ్వలేదా?",
          hint: { en: "Say no, you didn't: you sold it.", te: "లేదు అని చెప్పండి: మీరు దాన్ని అమ్మేశారు." },
          replies: [
            { say: "No, I didn't. I sold it, and I still miss it sometimes.", good: true, skill: "weigh" },
            { say: "Yes, I didn't. I sold it, and I still miss it sometimes.", good: false, skill: "weigh", fixIt: "negative-answer" },
          ],
        },
        {
          partner: "Then I won't rush. Thank you, my friend. You've really helped.",
          te: "అయితే తొందరపడను. థాంక్స్ అండీ. మీరు నిజంగా సాయం చేశారు.",
          hint: { en: "Say you're glad, and tell him to take his time.", te: "సంతోషం అని చెప్పి, తొందర లేకుండా ఆలోచించమని చెప్పండి." },
          replies: [
            { say: "I'm glad. Take your time, and think it over.", good: true, skill: "polite" },
            { say: "I'm glad. Take rest, and think it over.", good: false, skill: "polite", fixIt: "indian-english" },
          ],
        },
      ],
    },
    {
      id: "r2",
      type: "roleplay",
      title: { en: "A flat in Vijayawada", te: "విజయవాడలో ఒక ఫ్లాట్" },
      scene: {
        en: "A property agent, Anitha, is showing you a two-bedroom flat near Benz Circle in Vijayawada.",
        te: "property agent అనిత గారు విజయవాడలో బెంజ్ సర్కిల్ దగ్గర ఒక రెండు bedrooms ఫ్లాట్ చూపిస్తున్నారు.",
      },
      partner: { en: "Anitha (a property agent)", te: "అనిత (property agent)" },
      skills: [
        { id: "link", label: { en: "However and although", te: "However, although వాడటం" } },
        { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
      ],
      turns: [
        {
          partner: "Good morning! This is the flat. It's 1,100 square feet, with two bedrooms.",
          te: "గుడ్ మార్నింగ్! ఇదే ఫ్లాట్. 1,100 square feet, రెండు bedrooms.",
          hint: { en: "Greet her, and say the flat looks bright.", te: "ఆవిడకి నమస్కారం చెప్పి, ఫ్లాట్ బాగా వెలుతురుగా ఉందని చెప్పండి." },
          replies: [
            { say: "Good morning. The flat looks very bright and airy.", good: true, skill: "polite" },
            { say: "Good morning. Flat looks very bright and airy.", good: false, skill: "polite", fixIt: "article" },
          ],
        },
        {
          partner: "Yes, it gets the morning sun. And the bus stand is just five minutes away.",
          te: "అవును, పొద్దుటి ఎండ వస్తుంది. బస్టాండ్ కూడా ఐదు నిమిషాల దూరమే.",
          hint: { en: "Say that's good, and ask about the rent.", te: "బాగుంది అని చెప్పి, అద్దె గురించి అడగండి." },
          replies: [
            { say: "That's good. How much is the rent?", good: true, skill: "polite" },
            { say: "That's good. How much the rent is?", good: false, skill: "polite", fixIt: "question" },
          ],
        },
        {
          partner: "It's fifteen thousand a month. The building is new, so it's a little high.",
          te: "నెలకి పదిహేను వేలు. బిల్డింగ్ కొత్తది, అందుకే కొంచెం ఎక్కువ.",
          hint: { en: "Say the rent is high but the place is good, and ask about a lift.", te: "అద్దె ఎక్కువే కానీ చోటు బాగుందని చెప్పి, lift గురించి అడగండి." },
          replies: [
            { say: "It's a bit costly. However, the location is good. Is there a lift?", good: true, skill: "link" },
            {
              say: "Fifteen thousand? That's daylight robbery!",
              good: false,
              skill: "polite",
              react: { en: "I understand it feels high. Let me speak to the owner.", te: "ఎక్కువ అనిపిస్తుందని అర్థమైందండీ. ఓనర్‌తో మాట్లాడతాను." },
            },
          ],
        },
        {
          partner: "Yes, there's a lift, and a generator for power cuts.",
          te: "ఉంది, lift ఉంది; కరెంట్ పోతే generator కూడా ఉంది.",
          hint: { en: "Say you like it, but you need a day to decide.", te: "నచ్చిందని, కానీ నిర్ణయించుకోవడానికి ఒక రోజు కావాలని చెప్పండి." },
          replies: [
            { say: "I like it. However, I need a day to think about it.", good: true, skill: "link" },
            { say: "I like it. However, I need a day to discuss about it.", good: false, skill: "link", fixIt: "preposition" },
          ],
        },
        {
          partner: "Of course. Call me tomorrow. Here's my card.",
          te: "తప్పకుండా. రేపు ఫోన్ చేయండి. ఇదిగో నా card.",
          hint: { en: "Thank her for showing you the flat, and say you'll call.", te: "ఫ్లాట్ చూపించినందుకు థాంక్స్ చెప్పి, ఫోన్ చేస్తానని చెప్పండి." },
          replies: [
            { say: "Thank you for showing me the flat. I'll call you tomorrow.", good: true, skill: "polite" },
            { say: "Thank you for showing me the flat. I'll revert back tomorrow.", good: false, skill: "polite", fixIt: "indian-english" },
          ],
        },
      ],
    },
  ],
};
