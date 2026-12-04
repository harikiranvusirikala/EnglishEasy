import type { ConversationDay } from "../../types";

/** Week 104, Day 6 (CURRICULUM §6): Conversation Day — too many requests: a pushy water purifier salesman at the door, and a big job at the club turned into a smaller one. */
export const day: ConversationDay = {
  id: "w104-conversation",
  kind: "conversation",
  title: { en: "Too Many Requests", te: "ఒకేసారి చాలా రిక్వెస్ట్‌లు" },
  summary: {
    en: "Use the whole week: say no firmly to a pushy salesman at the door, and turn down a big job at the club while offering a smaller one.",
    te: "ఈ వారం నేర్చుకున్నదంతా వాడండి: ఇంటికి వచ్చిన సేల్స్‌మన్‌కి గట్టిగా వద్దని చెప్పండి, క్లబ్‌లో పెద్ద బాధ్యత కుదరదని చెప్పి చిన్న పని చేస్తాననండి.",
  },
  topics: ["people", "neighbours", "shopping"],
  dialogue: {
    id: "d1",
    type: "dialogue",
    title: { en: "A busy week of saying no", te: "వద్దంటూనే గడిచిన వారం" },
    lines: [
      { speaker: { en: "Prasad", te: "ప్రసాద్" }, voice: "b", en: "Jyothi, you look tired today. Is everything all right?", te: "జ్యోతి గారూ, ఈ రోజు అలసిపోయినట్టున్నారు. అంతా బాగానే ఉందా?" },
      { speaker: { en: "Jyothi", te: "జ్యోతి" }, voice: "a", en: "Too many requests this week! Everyone wants something from me.", te: "ఈ వారం చాలా రిక్వెస్ట్‌లు! అందరికీ నా దగ్గర నుంచి ఏదో ఒకటి కావాలి." },
      { speaker: { en: "Prasad", te: "ప్రసాద్" }, voice: "b", en: "Really? What kind of requests?", te: "అవునా? ఎలాంటి రిక్వెస్ట్‌లు?" },
      { speaker: { en: "Jyothi", te: "జ్యోతి" }, voice: "a", en: "First, a salesman came to sell a water purifier. He wouldn't leave!", te: "ముందు ఒక సేల్స్‌మన్ వాటర్ ప్యూరిఫైయర్ అమ్మడానికి వచ్చారు. ఎంతకీ వెళ్ళలేదు!" },
      { speaker: { en: "Prasad", te: "ప్రసాద్" }, voice: "b", en: "You didn't buy it, did you?", te: "మీరు కొనలేదు కదా?" },
      { speaker: { en: "Jyothi", te: "జ్యోతి" }, voice: "a", en: "No, I didn't. I said, No, thank you, I'm not interested, and closed the door.", te: "లేదు, కొనలేదు. 'వద్దండీ, థ్యాంక్స్, నాకు అవసరం లేదు' అని చెప్పి తలుపు వేసేశాను." },
      { speaker: { en: "Prasad", te: "ప్రసాద్" }, voice: "b", en: "Good for you. And who else asked you for something?", te: "మంచి పని చేశారు. ఇంకా ఎవరు ఏం అడిగారు?" },
      { speaker: { en: "Jyothi", te: "జ్యోతి" }, voice: "a", en: "The temple committee wanted me to run the whole festival.", te: "పండగ మొత్తం నన్నే చూసుకోమని గుడి కమిటీ వాళ్ళు అడిగారు." },
      { speaker: { en: "Prasad", te: "ప్రసాద్" }, voice: "b", en: "That's a big job. What did you tell them?", te: "అది చాలా పెద్ద పని. మీరు వాళ్ళకి ఏం చెప్పారు?" },
      { speaker: { en: "Jyothi", te: "జ్యోతి" }, voice: "a", en: "I told them I couldn't run it all, but I could help with the flowers.", te: "మొత్తం నేను చూసుకోలేను, కానీ పూల పనిలో సాయం చేస్తానని చెప్పాను." },
    ],
    questions: [
      {
        prompt: { en: "What are they talking about?", te: "వీళ్ళు దేని గురించి మాట్లాడుకుంటున్నారు?" },
        options: ["Saying no to many requests", "Buying a new water purifier", "Planning a trip together"],
        answer: 0,
      },
      {
        prompt: { en: "What did the salesman want to sell?", te: "సేల్స్‌మన్ ఏం అమ్మాలనుకున్నారు?" },
        options: ["A water purifier", "A credit card", "A new phone"],
        answer: 0,
      },
      {
        prompt: { en: "Did Jyothi buy anything from him?", te: "జ్యోతి గారు ఆయన దగ్గర ఏమైనా కొన్నారా?" },
        options: ["No, she didn't.", "Yes, she did.", "She will buy it next week."],
        answer: 0,
      },
      {
        prompt: { en: "What will Jyothi do for the festival?", te: "పండగకి జ్యోతి గారు ఏం చేస్తారు?" },
        options: ["Help with the flowers", "Run the whole festival", "Cook for all the guests"],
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
        en: "A salesman at the door asks: You don't have a water purifier, do you? You do have one.",
        te: "తలుపు దగ్గర సేల్స్‌మన్ You don't have a water purifier, do you? అని అడిగారు. మీ దగ్గర ఒకటి ఉంది.",
      },
      expected: ["Yes, I do. I don't need another one.", "Yes, I do. Thank you.", "Yes, I already have one."],
      options: ["Yes, I do. I don't need another one.", "No, I do. I don't need another one.", "Yes, I don't. I don't need another one."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "he-she-s",
      situation: {
        en: "A neighbour asks to borrow your brother's car. Your brother uses it every day. Say no for him, politely.",
        te: "పక్కింటివారు మీ అన్నయ్య కారు అడిగారు. మీ అన్నయ్య దాన్ని రోజూ వాడతారు. ఆయన తరఫున మర్యాదగా కాదనండి.",
      },
      expected: ["I'm afraid he can't. He uses it every day.", "Sorry, he needs it every day.", "I'm afraid not. He drives it every day."],
      options: ["I'm afraid he can't. He uses it every day.", "I'm afraid he can't. He use it every day.", "I'm afraid he can't. He is using it every day."],
      answer: 0,
    },
    {
      id: "s3",
      type: "situation",
      fixIt: "article",
      situation: {
        en: "A woman at the door wants to show you a free demo of a water purifier. You don't want one. Say no firmly.",
        te: "తలుపు దగ్గర ఒకావిడ వాటర్ ప్యూరిఫైయర్ ఫ్రీ డెమో చూపిస్తానంటున్నారు. మీకు అక్కర్లేదు. గట్టిగా వద్దనండి.",
      },
      expected: ["No, thank you. I don't need a water purifier.", "No, thank you. I'm not interested.", "No, thank you. I don't need a demo."],
      options: ["No, thank you. I don't need a water purifier.", "No, thank you. I don't need water purifier.", "Okay, come in. But I won't buy anything."],
      answer: 0,
    },
  ],
  roleplays: [
    {
      id: "r1",
      type: "roleplay",
      title: { en: "A salesman at the door", te: "తలుపు దగ్గర సేల్స్‌మన్" },
      scene: {
        en: "Your doorbell rings in the afternoon. A young man with a big bag is standing outside.",
        te: "మధ్యాహ్నం మీ డోర్‌బెల్ మోగింది. పెద్ద బ్యాగ్ పట్టుకుని ఒక యువకుడు బయట నిలబడి ఉన్నారు.",
      },
      partner: { en: "Kumar (a water purifier salesman)", te: "కుమార్ (వాటర్ ప్యూరిఫైయర్ సేల్స్‌మన్)" },
      voice: "b",
      skills: [
        { id: "firm", label: { en: "Saying no firmly", te: "గట్టిగా వద్దనడం" } },
        { id: "polite", label: { en: "Staying polite", te: "మర్యాద తప్పకుండా ఉండటం" } },
      ],
      turns: [
        {
          partner: "Good afternoon! I'm from AquaPure. Can I show you our new water purifier? Only five minutes!",
          te: "గుడ్ ఆఫ్టర్‌నూన్! నేను ఆక్వాప్యూర్ నుంచి వచ్చాను. మా కొత్త వాటర్ ప్యూరిఫైయర్ చూపించొచ్చా? ఐదు నిమిషాలే!",
          hint: { en: "Greet him, and say no politely.", te: "నమస్కారం చెప్పి, మర్యాదగా వద్దనండి." },
          replies: [
            { say: "Good afternoon. No, thank you. I'm not interested.", good: true, skill: "firm" },
            { say: "Good afternoon. No, thank you. I'm not interesting.", good: false, skill: "firm" },
          ],
        },
        {
          partner: "But tap water is not safe! Every home needs a purifier.",
          te: "కానీ కుళాయి నీళ్ళు సురక్షితం కాదండీ! ప్రతి ఇంటికీ ప్యూరిఫైయర్ కావాలి.",
          hint: { en: "Say you already have one at home.", te: "మీ ఇంట్లో ఇప్పటికే ఒకటి ఉందని చెప్పండి." },
          replies: [
            { say: "Thank you, but I already have one at home.", good: true, skill: "firm" },
            { say: "Thank you, but I am already having one at home.", good: false, skill: "firm", fixIt: "state-ing" },
          ],
        },
        {
          partner: "Just let me come in and test your water. It's free!",
          te: "ఒక్కసారి లోపలికి వచ్చి మీ నీళ్ళు టెస్ట్ చేస్తాను. ఫ్రీ!",
          hint: { en: "Don't let him in. Say no firmly, and ask him not to push.", te: "లోపలికి రానివ్వకండి. గట్టిగా వద్దని చెప్పి, బలవంతం చేయొద్దని అడగండి." },
          replies: [
            { say: "No, thank you. Please don't insist.", good: true, skill: "firm" },
            {
              say: "Get out of here! You people are all cheats!",
              good: false,
              skill: "polite",
              react: { en: "Sorry! I'm only doing my job.", te: "సారీ అండీ! నా ఉద్యోగం నేను చేస్తున్నాను, అంతే." },
            },
          ],
        },
        {
          partner: "Okay, okay. Can I at least leave my card?",
          te: "సరే, సరే. కనీసం నా కార్డ్ ఇచ్చి వెళ్ళొచ్చా?",
          hint: { en: "Say yes, thank him, and say goodbye.", te: "సరే అని, థ్యాంక్స్ చెప్పి, వెళ్ళిరమ్మని చెప్పండి." },
          replies: [
            { say: "Yes, you can. Thank you. Goodbye.", good: true, skill: "polite" },
            { say: "Yes, you can. Thanks you. Goodbye.", good: false, skill: "polite" },
          ],
        },
      ],
    },
    {
      id: "r2",
      type: "roleplay",
      title: { en: "A big job at the club", te: "క్లబ్‌లో పెద్ద బాధ్యత" },
      scene: {
        en: "It is the monthly meeting of the senior citizens' club. Radha, the club president, calls you over.",
        te: "సీనియర్ సిటిజన్స్ క్లబ్ నెలవారీ మీటింగ్ జరుగుతోంది. క్లబ్ ప్రెసిడెంట్ రాధ గారు మిమ్మల్ని దగ్గరికి పిలిచారు.",
      },
      partner: { en: "Radha (the club president)", te: "రాధ (క్లబ్ ప్రెసిడెంట్)" },
      skills: [
        { id: "offer", label: { en: "Saying no, offering help", te: "కుదరదని చెప్పి, సాయం చేస్తాననడం" } },
        { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
      ],
      turns: [
        {
          partner: "Good evening! Come, sit with me. I want to ask you something important.",
          te: "గుడ్ ఈవెనింగ్! రండి, కూర్చోండి. మిమ్మల్ని ఒక ముఖ్యమైన విషయం అడగాలి.",
          hint: { en: "Thank her, and ask what it is.", te: "థ్యాంక్స్ చెప్పి, ఏంటో అడగండి." },
          replies: [
            { say: "Thank you, Radha. What is it?", good: true, skill: "polite" },
            { say: "Thank you, Radha. What it is?", good: false, skill: "polite", fixIt: "question" },
          ],
        },
        {
          partner: "We need someone to run the whole Ugadi programme for the club. Will you do it?",
          te: "క్లబ్ తరఫున ఉగాది కార్యక్రమం మొత్తం చూసుకోవడానికి ఒకరు కావాలి. మీరు చేస్తారా?",
          hint: { en: "Thank her, and say kindly that the whole programme is too big for you.", te: "థ్యాంక్స్ చెప్పి, కార్యక్రమం మొత్తం మీకు చాలా పెద్ద పని అని మర్యాదగా చెప్పండి." },
          replies: [
            { say: "Thanks for asking, but I can't take on the whole programme.", good: true, skill: "offer" },
            { say: "That's sweet of you, but the whole programme is too much for me.", good: true, skill: "offer" },
            {
              say: "Why always me? Ask somebody else for once.",
              good: false,
              skill: "polite",
              react: { en: "I'm sorry. I asked because you're so good at these things.", te: "సారీ అండీ. మీరు ఇలాంటివి బాగా చేస్తారని అడిగాను." },
            },
          ],
        },
        {
          partner: "I understand. But could you do some part of it?",
          te: "అర్థమైంది. కానీ అందులో ఏదైనా ఒక భాగం చేస్తారా?",
          hint: { en: "Offer one small part of the programme: the welcome speech.", te: "కార్యక్రమంలో ఒక చిన్న భాగం చేస్తానని చెప్పండి: స్వాగత ప్రసంగం." },
          replies: [
            { say: "I can't run it all, but I can give the welcome speech.", good: true, skill: "offer" },
            { say: "I can't run it all, but I can give welcome speech.", good: false, skill: "offer", fixIt: "article" },
          ],
        },
        {
          partner: "Wonderful! Can you also bring the sweets for the guests?",
          te: "చాలా బాగుంది! అతిథుల కోసం స్వీట్లు కూడా తీసుకొస్తారా?",
          hint: { en: "Say no kindly, with a short reason: you will be in Rajahmundry the day before.", te: "చిన్న కారణంతో మర్యాదగా కాదనండి: ముందు రోజు మీరు రాజమండ్రిలో ఉంటారు." },
          replies: [
            { say: "I'm afraid I can't. I'll be in Rajahmundry the day before.", good: true, skill: "offer" },
            { say: "I'm afraid I can't. I have to reach to Rajahmundry the day before.", good: false, skill: "offer", fixIt: "preposition" },
          ],
        },
        {
          partner: "No problem. Thank you for the speech. That's a big help!",
          te: "పర్వాలేదండీ. ప్రసంగానికి థ్యాంక్స్. అది చాలా పెద్ద సాయం!",
          hint: { en: "Say you are happy to help, and say good night.", te: "సాయం చేయడం సంతోషం అని చెప్పి, గుడ్ నైట్ చెప్పండి." },
          replies: [
            { say: "My pleasure, Radha. Good night!", good: true, skill: "polite" },
            {
              say: "Fine. But please don't ask me for anything next year.",
              good: false,
              skill: "polite",
              react: { en: "Oh! I'm sorry. I thought you enjoyed helping.", te: "అయ్యో! సారీ అండీ. మీకు సాయం చేయడం ఇష్టమనుకున్నాను." },
            },
          ],
        },
      ],
    },
  ],
};
