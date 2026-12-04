import type { ConversationDay } from "../../types";

/** Week 83, Day 6 (CURRICULUM §6): Conversation Day — stories on the night bus: swapping stories with a fellow passenger, and the story of a lost purse that came back. */
export const day: ConversationDay = {
  id: "w83-conversation",
  kind: "conversation",
  title: { en: "Stories on the Night Bus", te: "రాత్రి బస్సులో కథలు" },
  summary: {
    en: "Use the whole week: swap stories with fellow passengers on a night bus, and tell the story of a lost purse that came back.",
    te: "ఈ వారం నేర్చుకున్నదంతా వాడండి: రాత్రి బస్సులో తోటి ప్రయాణికులతో కథలు పంచుకోండి, పోయి మళ్ళీ దొరికిన పర్సు కథ చెప్పండి.",
  },
  topics: ["transport", "travel", "people"],
  dialogue: {
    id: "d1",
    type: "dialogue",
    title: { en: "Two passengers on the night bus", te: "రాత్రి బస్సులో ఇద్దరు ప్రయాణికులు" },
    lines: [
      { speaker: { en: "Swapna", te: "స్వప్న" }, voice: "a", en: "Excuse me, is this seat twelve? Good. Are you going to Visakhapatnam too?", te: "ఎక్స్‌క్యూజ్ మీ, ఇది పన్నెండో సీటేనా? మంచిది. మీరు కూడా విశాఖపట్నం వెళ్తున్నారా?" },
      { speaker: { en: "Mohan", te: "మోహన్" }, voice: "b", en: "Yes. I go every month, but I can never sleep on night buses.", te: "అవును. ప్రతి నెలా వెళ్తాను, కానీ రాత్రి బస్సుల్లో నాకు అస్సలు నిద్ర పట్టదు." },
      { speaker: { en: "Swapna", te: "స్వప్న" }, voice: "a", en: "Neither can I. Last time, something funny happened on this same bus.", te: "నాకు కూడా పట్టదు. పోయినసారి ఇదే బస్సులో ఒక తమాషా జరిగింది." },
      { speaker: { en: "Mohan", te: "మోహన్" }, voice: "b", en: "Really? Then tell me. We have eight hours!", te: "నిజమా? అయితే చెప్పండి. మనకి ఎనిమిది గంటలు ఉంది!" },
      { speaker: { en: "Swapna", te: "స్వప్న" }, voice: "a", en: "It was raining heavily, and everyone was sleeping. Just then, the bus stopped.", te: "జోరుగా వర్షం పడుతోంది, అందరూ నిద్రపోతున్నారు. అంతలో బస్సు ఆగిపోయింది." },
      { speaker: { en: "Mohan", te: "మోహన్" }, voice: "b", en: "Oh no! Had it broken down?", te: "అయ్యో! బస్సు చెడిపోయిందా?" },
      { speaker: { en: "Swapna", te: "స్వప్న" }, voice: "a", en: "No! A goat was standing in the middle of the road. It just wouldn't move.", te: "లేదు! రోడ్డు మధ్యలో ఒక మేక నిలబడి ఉంది. అది అస్సలు కదల్లేదు." },
      { speaker: { en: "Mohan", te: "మోహన్" }, voice: "b", en: "Ha ha! Then what happened?", te: "హ హ! తర్వాత ఏమైంది?" },
      { speaker: { en: "Swapna", te: "స్వప్న" }, voice: "a", en: "The driver got down and carried it to the side. A moment later, the whole bus was clapping.", te: "డ్రైవర్ గారు దిగి దాన్ని ఎత్తుకుని పక్కకి తీసుకెళ్ళారు. మరుక్షణం బస్సంతా చప్పట్లు కొడుతోంది." },
      { speaker: { en: "Mohan", te: "మోహన్" }, voice: "b", en: "What a story! I've never heard of a goat stopping a bus.", te: "ఎంత కథ! మేక బస్సుని ఆపడం గురించి నేను ఎప్పుడూ వినలేదు." },
    ],
    questions: [
      {
        prompt: { en: "What are they talking about?", te: "వీళ్ళు దేని గురించి మాట్లాడుకుంటున్నారు?" },
        options: ["A funny night on a bus", "The price of bus tickets", "A trip to a temple"],
        answer: 0,
      },
      {
        prompt: { en: "What was the weather like that night?", te: "ఆ రాత్రి వాతావరణం ఎలా ఉంది?" },
        options: ["It was raining heavily.", "It was very hot.", "It was cold and foggy."],
        answer: 0,
      },
      {
        prompt: { en: "Why did the bus stop?", te: "బస్సు ఎందుకు ఆగింది?" },
        options: ["A goat was standing on the road.", "The bus had broken down.", "The driver was very tired."],
        answer: 0,
      },
      {
        prompt: { en: "What did the passengers do in the end?", te: "చివరికి ప్రయాణికులు ఏం చేశారు?" },
        options: ["They clapped.", "They got down.", "They went to sleep."],
        answer: 0,
      },
    ],
  },
  situations: [
    {
      id: "s1",
      type: "situation",
      fixIt: "be",
      situation: {
        en: "A passenger asks if you slept on the bus. Say no, the road was very bumpy.",
        te: "బస్సులో నిద్రపోయారా అని ఒక ప్రయాణికులు అడిగారు. లేదు, రోడ్డు చాలా గతుకులుగా ఉందని చెప్పండి.",
      },
      expected: ["No, the road was very bumpy.", "No, I couldn't sleep. The road was very bumpy.", "No, the road was too bumpy."],
      options: ["No, the road was very bumpy.", "No, the road very bumpy.", "No, the road is being very bumpy."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "negative-answer",
      situation: {
        en: "The conductor asks: You haven't lost your ticket, have you? You still have it.",
        te: "కండక్టర్ గారు You haven't lost your ticket, have you? అని అడిగారు. టికెట్ ఇంకా మీ దగ్గరే ఉంది.",
      },
      expected: ["No, I haven't. Here it is.", "No, I haven't.", "No, here it is."],
      options: ["No, I haven't. Here it is.", "Yes, I haven't. Here it is.", "No, I have. Here it is."],
      answer: 0,
    },
    {
      id: "s3",
      type: "situation",
      fixIt: "he-she-s",
      situation: {
        en: "Your friend Ramana is great at telling funny stories. Tell the passenger about him.",
        te: "మీ స్నేహితుడు రమణ గారు తమాషా కథలు బాగా చెప్తారు. ఆయన గురించి పక్క ప్రయాణికులకి చెప్పండి.",
      },
      expected: ["My friend Ramana tells very funny stories.", "Ramana tells funny stories.", "My friend Ramana tells great stories."],
      options: ["My friend Ramana tells very funny stories.", "My friend Ramana tell very funny stories.", "My friend Ramana is telling very funny stories daily."],
      answer: 0,
    },
  ],
  roleplays: [
    {
      id: "r1",
      type: "roleplay",
      title: { en: "Swapping stories", te: "కథలు పంచుకోవడం" },
      scene: {
        en: "It is late at night on the RTC bus to Kurnool. The man next to you, Krishna, can't sleep either.",
        te: "కర్నూలు వెళ్ళే RTC బస్సులో రాత్రి బాగా పొద్దుపోయింది. మీ పక్కనున్న కృష్ణ గారికి కూడా నిద్ర పట్టట్లేదు.",
      },
      partner: { en: "Krishna (a fellow passenger)", te: "కృష్ణ (తోటి ప్రయాణికులు)" },
      voice: "b",
      skills: [
        { id: "story", label: { en: "Telling a story", te: "కథ చెప్పడం" } },
        { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
      ],
      turns: [
        {
          partner: "Can't sleep? Neither can I. Are you going all the way to Kurnool?",
          te: "నిద్ర పట్టట్లేదా? నాకూ పట్టట్లేదు. మీరు కర్నూలు దాకా వెళ్తున్నారా?",
          hint: { en: "Say yes, and that you are going to a friend's wedding.", te: "అవును అని చెప్పి, స్నేహితుల పెళ్ళికి వెళ్తున్నారని చెప్పండి." },
          replies: [
            { say: "Yes, I'm going to a friend's wedding.", good: true, skill: "story" },
            { say: "Yes, I going to a friend's wedding.", good: false, skill: "story", fixIt: "be" },
          ],
        },
        {
          partner: "Nice! Long journeys always remind me of stories. Do you have a good one?",
          te: "బాగుంది! పెద్ద ప్రయాణాలంటే నాకు కథలు గుర్తొస్తాయి. మీ దగ్గర ఏదైనా మంచి కథ ఉందా?",
          hint: { en: "Start a story: set the scene with the weather and where you were.", te: "ఒక కథ మొదలుపెట్టండి: వాతావరణం, మీరు ఎక్కడ ఉన్నారో చెప్పి నేపథ్యం చెప్పండి." },
          replies: [
            { say: "Yes! It was a stormy night, and I was waiting for a bus in Guntur.", good: true, skill: "story" },
            { say: "Yes! It was a stormy night, and I was waiting for bus in Guntur.", good: false, skill: "story", fixIt: "article" },
          ],
        },
        {
          partner: "A stormy night! Then what happened?",
          te: "తుఫాను రాత్రి! తర్వాత ఏమైంది?",
          hint: { en: "Say what happened just then, and that you had never seen the town like that.", te: "అంతలో ఏం జరిగిందో, ఊరిని అంతకుముందు ఎప్పుడూ అలా చూడలేదని చెప్పండి." },
          replies: [
            { say: "Just then, the power went off. I had never seen the town so dark.", good: true, skill: "story" },
            { say: "Just then, the power went off. I have never seen the town so dark.", good: false, skill: "story" },
            {
              say: "I'll tell you later. Let me sleep now.",
              good: false,
              skill: "polite",
              react: { en: "Oh, okay. Sorry for disturbing you.", te: "ఓ, సరే. డిస్టర్బ్ చేసినందుకు సారీ." },
            },
          ],
        },
        {
          partner: "That sounds scary! Were you alone?",
          te: "భయంగా ఉంది! మీరు ఒక్కరే ఉన్నారా?",
          hint: { en: "Say no, and say who stayed with you until the bus came.", te: "లేదు అని చెప్పి, బస్సు వచ్చే వరకు మీతో ఎవరు ఉన్నారో చెప్పండి." },
          replies: [
            { say: "No, a kind tea seller stayed with me until the bus came.", good: true, skill: "story" },
            { say: "Yes, a kind tea seller stayed with me until the bus came.", good: false, skill: "story" },
          ],
        },
        {
          partner: "What a kind man! Well, let's try to sleep a little now. Good night.",
          te: "ఎంత మంచి మనిషి! సరే, ఇప్పుడు కొంచెం నిద్రపోవడానికి ప్రయత్నిద్దాం. గుడ్ నైట్.",
          hint: { en: "Agree, thank him for the chat, and say good night.", te: "ఒప్పుకుని, మాట్లాడినందుకు థాంక్స్ చెప్పి, గుడ్ నైట్ చెప్పండి." },
          replies: [
            { say: "Yes, let's. Thank you for the chat. Good night!", good: true, skill: "polite" },
            { say: "Yes, let's. Thank you for the chat. Take rest!", good: false, skill: "polite", fixIt: "indian-english" },
          ],
        },
      ],
    },
    {
      id: "r2",
      type: "roleplay",
      title: { en: "The purse that came back", te: "తిరిగి వచ్చిన పర్సు" },
      scene: {
        en: "Your bus stops for tea at a roadside hotel. Fatima, a fellow passenger, is holding her bag very tightly.",
        te: "టీ కోసం బస్సు రోడ్డు పక్కన ఒక హోటల్ దగ్గర ఆగింది. తోటి ప్రయాణికురాలు ఫాతిమా గారు తన బ్యాగ్‌ని గట్టిగా పట్టుకుని ఉన్నారు.",
      },
      partner: { en: "Fatima (a fellow passenger)", te: "ఫాతిమా (తోటి ప్రయాణికురాలు)" },
      skills: [
        { id: "story", label: { en: "Telling a story", te: "కథ చెప్పడం" } },
        { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
      ],
      turns: [
        {
          partner: "I always hold my bag tightly on journeys. Have you ever lost anything?",
          te: "ప్రయాణాల్లో నా బ్యాగ్‌ని ఎప్పుడూ గట్టిగా పట్టుకుంటాను. మీరు ఎప్పుడైనా ఏమైనా పోగొట్టుకున్నారా?",
          hint: { en: "Say yes, and begin the story: when and where you lost your purse.", te: "అవును అని చెప్పి, కథ మొదలుపెట్టండి: పర్సు ఎప్పుడు, ఎక్కడ పోయిందో." },
          replies: [
            { say: "Yes! Years ago, I lost my purse at Vijayawada station.", good: true, skill: "story" },
            { say: "Yes! Before many years, I lost my purse at Vijayawada station.", good: false, skill: "story", fixIt: "indian-english" },
          ],
        },
        {
          partner: "Oh no! How did it happen?",
          te: "అయ్యో! ఎలా జరిగింది?",
          hint: { en: "Say why you put the purse down on a bench.", te: "పర్సుని బెంచ్ మీద ఎందుకు పెట్టారో చెప్పండి." },
          replies: [
            { say: "I had two heavy bags, so I put my purse down on a bench.", good: true, skill: "story" },
            { say: "I was having two heavy bags, so I put my purse down on a bench.", good: false, skill: "story", fixIt: "state-ing" },
          ],
        },
        {
          partner: "Then what happened? Did you find it?",
          te: "తర్వాత ఏమైంది? దొరికిందా?",
          hint: { en: "Say who had found it first, and what the station master did.", te: "దాన్ని ముందే ఎవరు చూశారో, స్టేషన్ మాస్టర్ గారు ఏం చేశారో చెప్పండి." },
          replies: [
            { say: "Yes! A porter had found it. The station master announced my name.", good: true, skill: "story" },
            { say: "Yes! A porter has found it. The station master announced my name.", good: false, skill: "story" },
            {
              say: "Why are you asking? It's my story, so wait.",
              good: false,
              skill: "polite",
              react: { en: "Sorry! I just want to know what happened.", te: "సారీ అండీ! ఏమైందో తెలుసుకోవాలని ఆత్రం, అంతే." },
            },
          ],
        },
        {
          partner: "What a relief! Was everything still inside?",
          te: "హమ్మయ్య! లోపల అన్నీ అలాగే ఉన్నాయా?",
          hint: { en: "Say yes, and how you thanked the porter.", te: "అవును అని చెప్పి, పోర్టర్‌కి ఎలా థాంక్స్ చెప్పారో చెప్పండి." },
          replies: [
            { say: "Yes, everything was there. I thanked him and gave him a box of sweets.", good: true, skill: "story" },
            { say: "Yes, everything were there. I thanked him and gave him a box of sweets.", good: false, skill: "story" },
          ],
        },
        {
          partner: "There are still good people in the world! Oh, the bus is leaving. Let's go.",
          te: "లోకంలో ఇంకా మంచివాళ్ళు ఉన్నారు! ఓ, బస్సు బయలుదేరుతోంది. పదండి.",
          hint: { en: "Agree with her, and tell her to hurry because of the driver.", te: "ఆవిడతో ఒప్పుకుని, డ్రైవర్ గారు ఎక్కువసేపు ఆగరు కాబట్టి త్వరగా రమ్మని చెప్పండి." },
          replies: [
            { say: "Yes, that's true. Come quickly, this driver never waits long.", good: true, skill: "polite" },
            { say: "Yes, that's true. Come quickly, this driver never wait long.", good: false, skill: "polite", fixIt: "he-she-s" },
          ],
        },
      ],
    },
  ],
};
