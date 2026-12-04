import type { ConversationDay } from "../../types";

/** Week 113, Day 6 (CURRICULUM §6): Conversation Day — a call from far away: explaining a problem to a call-centre agent in another state, and guiding a visitor from abroad by phone. */
export const day: ConversationDay = {
  id: "w113-conversation",
  kind: "conversation",
  title: { en: "A Call from Far Away", te: "దూరం నుండి ఫోన్" },
  summary: {
    en: "Use the whole week: explain a problem to a call-centre agent in another state, and guide a visitor from abroad to your house by phone.",
    te: "ఈ వారం నేర్చుకున్నదంతా వాడండి: వేరే రాష్ట్రంలో ఉన్న కాల్ సెంటర్ ఏజెంట్‌కి సమస్య వివరించండి, విదేశం నుంచి వచ్చినవారికి ఫోన్‌లో మీ ఇంటి దారి చెప్పండి.",
  },
  topics: ["phone", "directions", "people"],
  dialogue: {
    id: "d1",
    type: "dialogue",
    title: { en: "A call to the service centre", te: "సర్వీస్ సెంటర్‌కి ఫోన్" },
    lines: [
      {
        speaker: { en: "Joseph", te: "జోసెఫ్" },
        voice: "b",
        en: "Good afternoon, this is Joseph from Shine Appliances, Chennai. How can I help you?",
        te: "గుడ్ ఆఫ్టర్‌నూన్, నేను చెన్నై షైన్ అప్లయన్సెస్ నుంచి జోసెఫ్. చెప్పండి, ఏం సహాయం కావాలి?",
      },
      {
        speaker: { en: "Sarala", te: "సరళ" },
        voice: "a",
        en: "Hello. My washing machine has stopped working. It makes a loud noise.",
        te: "హలో. మా వాషింగ్ మెషీన్ పనిచేయడం ఆగిపోయింది. పెద్ద శబ్దం చేస్తోంది.",
      },
      {
        speaker: { en: "Joseph", te: "జోసెఫ్" },
        voice: "b",
        en: "I'm sorry to hear that. May I have your name, please?",
        te: "అయ్యో, సారీ అండీ. మీ పేరు చెప్తారా?",
      },
      {
        speaker: { en: "Sarala", te: "సరళ" },
        voice: "a",
        en: "Sarala. S for sugar, A for apple, R for rose, A, L for lemon, A.",
        te: "సరళ. sugar లో S, apple లో A, rose లో R, A, lemon లో L, A.",
      },
      {
        speaker: { en: "Joseph", te: "జోసెఫ్" },
        voice: "b",
        en: "Thank you. And your pin code, please?",
        te: "థాంక్స్ అండీ. మీ pin code చెప్తారా?",
      },
      {
        speaker: { en: "Sarala", te: "సరళ" },
        voice: "a",
        en: "Five three zero, zero one six. It's in Visakhapatnam.",
        te: "ఐదు మూడు సున్నా, సున్నా ఒకటి ఆరు. విశాఖపట్నంలో.",
      },
      {
        speaker: { en: "Joseph", te: "జోసెఫ్" },
        voice: "b",
        en: "Five three zero, zero six one?",
        te: "ఐదు మూడు సున్నా, సున్నా ఆరు ఒకటా?",
      },
      {
        speaker: { en: "Sarala", te: "సరళ" },
        voice: "a",
        en: "No, zero one six. The last digit is six.",
        te: "లేదండీ, సున్నా ఒకటి ఆరు. చివరి అంకె ఆరు.",
      },
      {
        speaker: { en: "Joseph", te: "జోసెఫ్" },
        voice: "b",
        en: "Got it. Our technician will visit on Wednesday, between ten and twelve.",
        te: "అర్థమైంది. మా technician బుధవారం పది నుంచి పన్నెండు మధ్యలో వస్తారు.",
      },
      {
        speaker: { en: "Sarala", te: "సరళ" },
        voice: "a",
        en: "Wednesday, between ten and twelve. Could you send me a message too?",
        te: "బుధవారం, పది నుంచి పన్నెండు మధ్య. నాకు ఒక మెసేజ్ కూడా పంపిస్తారా?",
      },
    ],
    questions: [
      {
        prompt: { en: "What is the call about?", te: "ఈ ఫోన్ దేని గురించి?" },
        options: ["A broken washing machine", "A new phone connection", "A gas cylinder booking"],
        answer: 0,
      },
      {
        prompt: { en: "What did Joseph get wrong?", te: "జోసెఫ్ గారు ఏది తప్పుగా విన్నారు?" },
        options: ["The pin code", "Sarala's name", "The day of the visit"],
        answer: 0,
      },
      {
        prompt: { en: "When will the technician come?", te: "technician ఎప్పుడు వస్తారు?" },
        options: ["On Wednesday, between ten and twelve", "On Thursday, between ten and twelve", "On Wednesday evening"],
        answer: 0,
      },
      {
        prompt: { en: "What does Sarala ask for at the end?", te: "చివర్లో సరళ గారు ఏం అడిగారు?" },
        options: ["A message", "A new machine", "A call from Joseph's manager"],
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
        en: "The agent is speaking very fast. Ask him politely to slow down.",
        te: "ఏజెంట్ చాలా వేగంగా మాట్లాడుతున్నారు. కొంచెం మెల్లగా మాట్లాడమని మర్యాదగా అడగండి.",
      },
      expected: ["Could you speak a little more slowly, please?", "Sorry, could you speak more slowly?", "Could you slow down a little, please?"],
      options: ["Could you speak a little more slowly, please?", "You could speak a little more slowly, please?", "Speak slowly. I can't follow you."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "state-ing",
      situation: {
        en: "Your visitor asks if you know the Kanaka Durga temple. Say yes, you know it very well.",
        te: "మీ అతిథి కనకదుర్గ గుడి మీకు తెలుసా అని అడిగారు. అవును, బాగా తెలుసు అని చెప్పండి.",
      },
      expected: ["Yes, I know it very well.", "Yes, I know it well.", "Yes, of course. I know it very well."],
      options: ["Yes, I know it very well.", "Yes, I am knowing it very well.", "Yes, I know very well it."],
      answer: 0,
    },
    {
      id: "s3",
      type: "situation",
      fixIt: "article",
      situation: {
        en: "Tell the visitor there is a big temple at the end of your street.",
        te: "మీ వీధి చివర ఒక పెద్ద గుడి ఉందని అతిథికి చెప్పండి.",
      },
      expected: ["There's a big temple at the end of my street.", "There is a big temple at the end of my street.", "A big temple is at the end of my street."],
      options: ["There's a big temple at the end of my street.", "There's big temple at the end of my street.", "There's a big temple in the end of my street."],
      answer: 0,
    },
  ],
  roleplays: [
    {
      id: "r1",
      type: "roleplay",
      title: { en: "The internet helpline", te: "ఇంటర్నెట్ హెల్ప్‌లైన్" },
      scene: {
        en: "Your home internet stopped two days ago. You call the helpline. The agent, Ayesha, works in Pune. Your customer ID is Z four zero nine.",
        te: "రెండు రోజుల క్రితం మీ ఇంటి ఇంటర్నెట్ ఆగిపోయింది. హెల్ప్‌లైన్‌కి ఫోన్ చేశారు. ఏజెంట్ ఆయేషా గారు పుణెలో పనిచేస్తారు. మీ customer ID Z నాలుగు సున్నా తొమ్మిది.",
      },
      partner: { en: "Ayesha (call-centre agent)", te: "ఆయేషా (కాల్ సెంటర్ ఏజెంట్)" },
      skills: [
        { id: "clear", label: { en: "Slow and clear", te: "మెల్లగా, స్పష్టంగా" } },
        { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
      ],
      turns: [
        {
          partner: "Good morning, thank you for calling. How may I help you?",
          te: "గుడ్ మార్నింగ్, ఫోన్ చేసినందుకు థాంక్స్. చెప్పండి, ఏం సహాయం కావాలి?",
          hint: { en: "Greet her, and say your internet has not worked for two days.", te: "నమస్కారం చెప్పి, రెండు రోజులుగా మీ ఇంటర్నెట్ పనిచేయట్లేదని చెప్పండి." },
          replies: [
            { say: "Good morning. My internet hasn't worked for two days.", good: true, skill: "clear" },
            {
              say: "Your internet is useless. Nothing works!",
              good: false,
              skill: "polite",
              react: { en: "I'm sorry for the trouble. Let me help you.", te: "ఇబ్బందికి సారీ అండీ. నేను సహాయం చేస్తాను." },
            },
          ],
        },
        {
          partner: "Could you tell me your customer ID, please? It's on your bill.",
          te: "మీ customer ID చెప్తారా? అది మీ bill మీద ఉంటుంది.",
          hint: { en: "Read your customer ID slowly, giving a word for the letter.", te: "మీ customer ID ని మెల్లగా, అక్షరానికి ఒక పదంతో చదవండి." },
          replies: [
            { say: "Yes. Z for zebra, four, zero, nine.", good: true, skill: "clear" },
            { say: "Yes. Z for zebra, four, nine, zero.", good: false, skill: "clear" },
          ],
        },
        {
          partner: "Thank you. Is the light on your router red or green?",
          te: "థాంక్స్. మీ router మీద లైట్ ఎరుపా, పచ్చా?",
          hint: { en: "Say it is red, and that it has been red since Monday.", te: "ఎరుపు అని చెప్పి, సోమవారం నుంచి ఎరుపుగానే ఉందని చెప్పండి." },
          replies: [
            { say: "It's red. It has been red since Monday.", good: true, skill: "clear" },
            { say: "It's red. It is red since Monday.", good: false, skill: "clear", fixIt: "duration" },
          ],
        },
        {
          partner: "I see. Our technician in Vijayawada will visit you tomorrow morning.",
          te: "అర్థమైంది. విజయవాడలోని మా technician రేపు పొద్దున మీ ఇంటికి వస్తారు.",
          hint: { en: "Thank her, and ask what time the technician will come.", te: "థాంక్స్ చెప్పి, technician ఎన్నింటికి వస్తారో అడగండి." },
          replies: [
            { say: "Thank you. What time will the technician come?", good: true, skill: "clear" },
            { say: "Thank you. What time the technician will come?", good: false, skill: "clear", fixIt: "question" },
          ],
        },
        {
          partner: "Between nine and eleven. Is there anything else?",
          te: "తొమ్మిది నుంచి పదకొండు మధ్యలో. ఇంకేమైనా కావాలా?",
          hint: { en: "Say that's all, and thank her for her help.", te: "అంతే అని చెప్పి, సహాయానికి థాంక్స్ చెప్పండి." },
          replies: [
            { say: "No, that's all. Thank you for your help.", good: true, skill: "polite" },
            { say: "No, that's all. Kindly do the needful.", good: false, skill: "polite", fixIt: "indian-english" },
          ],
        },
      ],
    },
    {
      id: "r2",
      type: "roleplay",
      title: { en: "Guiding a visitor by phone", te: "ఫోన్‌లో దారి చెప్పడం" },
      scene: {
        en: "David, your cousin's friend from Australia, is visiting Vijayawada. He calls you from an auto at the bus stand.",
        te: "మీ కజిన్ స్నేహితుడు డేవిడ్ గారు ఆస్ట్రేలియా నుంచి విజయవాడ వచ్చారు. bus stand దగ్గర ఒక auto లోంచి మీకు ఫోన్ చేశారు.",
      },
      partner: { en: "David (a visitor from Australia)", te: "డేవిడ్ (ఆస్ట్రేలియా నుంచి వచ్చినవారు)" },
      voice: "b",
      skills: [
        { id: "clear", label: { en: "Clear sounds, clear spelling", te: "స్పష్టమైన sounds, spelling" } },
        { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
      ],
      turns: [
        {
          partner: "Hi, it's David! I'm in an auto at the bus stand. Where do I go now?",
          te: "హాయ్, నేను డేవిడ్! bus stand దగ్గర auto లో ఉన్నాను. ఇప్పుడు ఎటు వెళ్ళాలి?",
          hint: { en: "Welcome him, and ask him to tell the driver your road: Vivekananda Road.", te: "ఆయనకి స్వాగతం చెప్పి, మీ రోడ్ పేరు, వివేకానంద రోడ్, డ్రైవర్‌కి చెప్పమనండి." },
          replies: [
            { say: "Welcome, David! Please tell the driver Vivekananda Road.", good: true, skill: "clear" },
            { say: "Welcome, David! Please tell to the driver Vivekananda Road.", good: false, skill: "clear", fixIt: "preposition" },
          ],
        },
        {
          partner: "Sorry, Vive what? Could you spell that for me?",
          te: "సారీ, వివే ఏంటి? అది spell చేస్తారా?",
          hint: { en: "Spell the first part slowly, with a word for each letter.", te: "మొదటి భాగాన్ని మెల్లగా, ఒక్కో అక్షరానికి ఒక పదంతో spell చేయండి." },
          replies: [
            { say: "V for village, I for India, V for village, E for egg.", good: true, skill: "clear" },
            {
              say: "It's simple! Everyone here knows it.",
              good: false,
              skill: "polite",
              react: { en: "Sorry, it's all new to me. I'm not from here!", te: "సారీ అండీ, నాకు అంతా కొత్త. నేను ఇక్కడివాడిని కాదు!" },
            },
          ],
        },
        {
          partner: "Got it, thanks. And what's near your house?",
          te: "అర్థమైంది, థాంక్స్. మీ ఇంటి దగ్గర ఏముంది?",
          hint: { en: "Tell him about the big water tank by the west gate of the park.", te: "పార్క్ పడమటి గేట్ దగ్గర ఉన్న పెద్ద వాటర్ ట్యాంక్ గురించి చెప్పండి." },
          replies: [
            { say: "There's a big water tank near the west gate of the park.", good: true, skill: "clear" },
            { say: "There's big water tank near the west gate of the park.", good: false, skill: "clear", fixIt: "article" },
          ],
        },
        {
          partner: "Great. The driver says ten minutes. Shall I call you when I reach?",
          te: "బాగుంది. డ్రైవర్ గారు పది నిమిషాలు అంటున్నారు. చేరగానే ఫోన్ చేయనా?",
          hint: { en: "Say yes, and say you will wait for him at the gate.", te: "అవును అని చెప్పి, గేట్ దగ్గర ఆయన కోసం వెయిట్ చేస్తానని చెప్పండి." },
          replies: [
            { say: "Yes, please. I'll wait for you at the gate.", good: true, skill: "polite" },
            { say: "Yes, please. I will wait you at the gate.", good: false, skill: "polite" },
          ],
        },
        {
          partner: "Perfect! See you in ten minutes.",
          te: "చాలా బాగుంది! పది నిమిషాల్లో కలుద్దాం.",
          hint: { en: "Say goodbye warmly, and wish him a safe ride.", te: "ఆప్యాయంగా బై చెప్పి, జాగ్రత్తగా రమ్మని చెప్పండి." },
          replies: [
            { say: "See you soon, David. Have a safe ride.", good: true, skill: "polite" },
            { say: "See you soon, David. Come fast, okay?", good: false, skill: "polite" },
          ],
        },
      ],
    },
  ],
};
