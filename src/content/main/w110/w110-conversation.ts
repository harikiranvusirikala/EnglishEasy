import type { ConversationDay } from "../../types";

/** Week 110, Day 6 (CURRICULUM §6): Conversation Day — a farewell for a neighbour: wishing a neighbour who is moving to Bengaluru, and a get-well visit at the hospital. */
export const day: ConversationDay = {
  id: "w110-conversation",
  kind: "conversation",
  title: { en: "A Farewell for a Neighbour", te: "పొరుగువారికి వీడ్కోలు" },
  summary: {
    en: "Use the whole week: wish a neighbour who is moving to Bengaluru, and visit a friend in hospital with kind hopes.",
    te: "ఈ వారం నేర్చుకున్నదంతా వాడండి: బెంగళూరు వెళ్ళిపోతున్న పొరుగువారికి మంచి మాటలు చెప్పండి, హాస్పిటల్‌లో ఉన్న స్నేహితురాలిని పలకరించండి.",
  },
  topics: ["neighbours", "feelings", "health"],
  dialogue: {
    id: "d1",
    type: "dialogue",
    title: { en: "News at the gate", te: "గేట్ దగ్గర కబుర్లు" },
    lines: [
      { speaker: { en: "Salma", te: "సల్మా" }, voice: "a", en: "Srinivas, I heard you're moving to Bengaluru. Is it true?", te: "శ్రీనివాస్ గారూ, మీరు బెంగళూరు వెళ్ళిపోతున్నారని విన్నాను. నిజమేనా?" },
      { speaker: { en: "Srinivas", te: "శ్రీనివాస్" }, voice: "b", en: "Yes, next Friday. My brother has a big house there.", te: "అవును, వచ్చే శుక్రవారం. మా అన్నయ్యకి అక్కడ పెద్ద ఇల్లు ఉంది." },
      { speaker: { en: "Salma", te: "సల్మా" }, voice: "a", en: "Oh, I wish you weren't going! The colony won't be the same.", te: "అయ్యో, మీరు వెళ్ళకపోతే బాగుండేది! మీరు లేకపోతే కాలనీ ఇలా ఉండదు." },
      { speaker: { en: "Srinivas", te: "శ్రీనివాస్" }, voice: "b", en: "I'll miss it too. Thirty years in one house is a long time.", te: "నాకూ గుర్తొస్తుంది. ఒకే ఇంట్లో ముప్పై ఏళ్ళు అంటే చాలా కాలం." },
      { speaker: { en: "Salma", te: "సల్మా" }, voice: "a", en: "We're having a small farewell for you on Wednesday evening.", te: "బుధవారం సాయంత్రం మీ కోసం చిన్న వీడ్కోలు పెడుతున్నాం." },
      { speaker: { en: "Srinivas", te: "శ్రీనివాస్" }, voice: "b", en: "That's so kind. I hope it doesn't rain like last week!", te: "చాలా మంచి మనసు మీది. పోయిన వారంలాగా వర్షం పడకూడదని కోరుకుంటున్నాను!" },
      { speaker: { en: "Salma", te: "సల్మా" }, voice: "a", en: "Let's hope not. How is your knee now, by the way?", te: "అలా జరగకూడదనే ఆశిద్దాం. అన్నట్టు, మీ మోకాలు ఇప్పుడు ఎలా ఉంది?" },
      { speaker: { en: "Srinivas", te: "శ్రీనివాస్" }, voice: "b", en: "Much better, thanks. I hope I can start my morning walks again soon.", te: "చాలా నయం, థాంక్స్. త్వరలోనే మళ్ళీ పొద్దుటి నడక మొదలుపెట్టగలనని ఆశిస్తున్నాను." },
      { speaker: { en: "Salma", te: "సల్మా" }, voice: "a", en: "I'm glad. Wishing you good health and a happy new home.", te: "సంతోషం. మీకు మంచి ఆరోగ్యం, కొత్త ఇంట్లో సంతోషం కలగాలి." },
      { speaker: { en: "Srinivas", te: "శ్రీనివాస్" }, voice: "b", en: "Thank you, Salma. Please visit us when you come to Bengaluru.", te: "థాంక్స్ సల్మా గారూ. బెంగళూరు వచ్చినప్పుడు తప్పకుండా మా ఇంటికి రండి." },
    ],
    questions: [
      {
        prompt: { en: "What are they talking about?", te: "వీళ్ళు దేని గురించి మాట్లాడుకుంటున్నారు?" },
        options: ["Srinivas is moving to Bengaluru.", "Salma is going to a wedding.", "Srinivas is going into hospital."],
        answer: 0,
      },
      {
        prompt: { en: "When is the farewell?", te: "వీడ్కోలు ఎప్పుడు?" },
        options: ["On Wednesday evening", "Next Friday", "Last week"],
        answer: 0,
      },
      {
        prompt: { en: "What does Srinivas hope about the farewell?", te: "వీడ్కోలు గురించి శ్రీనివాస్ గారు ఏం కోరుకుంటున్నారు?" },
        options: ["That it doesn't rain", "That his brother comes", "That it is a big party"],
        answer: 0,
      },
      {
        prompt: { en: "How long has Srinivas lived in his house?", te: "శ్రీనివాస్ గారు ఆ ఇంట్లో ఎన్నేళ్ళుగా ఉంటున్నారు?" },
        options: ["Thirty years", "Three years", "Thirteen years"],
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
        en: "Your neighbour Gopal is moving to Bengaluru. Ask him politely when he is leaving.",
        te: "మీ పొరుగాయన గోపాల్ గారు బెంగళూరు వెళ్ళిపోతున్నారు. ఎప్పుడు బయలుదేరుతున్నారో మర్యాదగా అడగండి.",
      },
      expected: ["When are you leaving for Bengaluru?", "When are you leaving?", "When do you leave for Bengaluru?"],
      options: ["When are you leaving for Bengaluru?", "When you are leaving for Bengaluru?", "When are you leaving to Bengaluru?"],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "he-she-s",
      situation: {
        en: "Your friend Rani is in hospital after a small operation. Her sister says the doctor is happy with her. Reply.",
        te: "మీ స్నేహితురాలు రాణి గారు చిన్న ఆపరేషన్ తర్వాత హాస్పిటల్‌లో ఉన్నారు. డాక్టర్ గారు సంతృప్తిగా ఉన్నారని ఆవిడ అక్క చెప్పారు. జవాబు చెప్పండి.",
      },
      expected: ["That's good news. I hope she comes home soon.", "I'm so glad. I hope she gets well soon.", "Good! I hope she comes home soon."],
      options: ["That's good news. I hope she comes home soon.", "That's good news. I hope she come home soon.", "That's good news. I wish she comes home soon."],
      answer: 0,
    },
    {
      id: "s3",
      type: "situation",
      fixIt: "indian-english",
      situation: {
        en: "You can't go to Gopal's farewell, because you'll be out of town. Tell the organiser, Fatima.",
        te: "మీరు ఊళ్ళో ఉండరు, అందుకే గోపాల్ గారి వీడ్కోలుకి వెళ్ళలేరు. నిర్వాహకురాలు ఫాతిమా గారికి చెప్పండి.",
      },
      expected: ["I wish I could come, but I'll be out of town.", "I'm sorry, I'll be out of town. I wish I could come.", "Sorry, I can't come. I'll be out of town that day."],
      options: ["I wish I could come, but I'll be out of town.", "I wish I could come, but I'll be out of station.", "I hope I could come, but I'll be out of town."],
      answer: 0,
    },
  ],
  roleplays: [
    {
      id: "r1",
      type: "roleplay",
      title: { en: "Goodbye to Gopal", te: "గోపాల్ గారికి వీడ్కోలు" },
      scene: {
        en: "Your neighbour Gopal and his family move to Bengaluru tomorrow. You go to his house to say goodbye.",
        te: "మీ పొరుగాయన గోపాల్ గారి కుటుంబం రేపు బెంగళూరు వెళ్ళిపోతోంది. బై చెప్పడానికి మీరు వాళ్ళ ఇంటికి వెళ్ళారు.",
      },
      partner: { en: "Gopal (your neighbour)", te: "గోపాల్ (పొరుగాయన)" },
      voice: "b",
      skills: [
        { id: "wish", label: { en: "Wishes and hopes", te: "కోరికలు, మంచి మాటలు" } },
        { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
      ],
      turns: [
        {
          partner: "Come in, come in! Sorry, the house is full of boxes.",
          te: "రండి, రండి! సారీ, ఇల్లంతా డబ్బాలతో నిండిపోయింది.",
          hint: { en: "Say it's fine, and say why you came.", te: "పర్వాలేదని చెప్పి, ఎందుకు వచ్చారో చెప్పండి." },
          replies: [
            { say: "That's okay. I just came to say goodbye.", good: true, skill: "polite" },
            { say: "That's okay. I just came for say goodbye.", good: false, skill: "polite", fixIt: "preposition" },
          ],
        },
        {
          partner: "That's kind of you. We leave early tomorrow morning.",
          te: "చాలా మంచి మనసు మీది. రేపు పొద్దున్నే బయలుదేరుతున్నాం.",
          hint: { en: "Say, as a wish, that you're sad to see them go.", te: "వాళ్ళు వెళ్ళిపోతున్నారని బాధగా ఉందని wish తో చెప్పండి." },
          replies: [
            { say: "I wish you weren't leaving. We'll all miss you.", good: true, skill: "wish" },
            { say: "I wish you aren't leaving. We'll all miss you.", good: false, skill: "wish" },
          ],
        },
        {
          partner: "We'll miss you too. Bengaluru will be very new for us.",
          te: "మాకూ మీరు గుర్తొస్తారు. బెంగళూరు మాకు చాలా కొత్త.",
          hint: { en: "Say a hope about their new life there.", te: "అక్కడ వాళ్ళ కొత్త జీవితం గురించి ఒక మంచి మాట అనండి." },
          replies: [
            { say: "I hope you settle in quickly and make new friends.", good: true, skill: "wish" },
            {
              say: "Bengaluru traffic is terrible. Good luck with that!",
              good: false,
              skill: "polite",
              react: { en: "Please don't scare me! We're nervous already.", te: "భయపెట్టకండి! ఇప్పటికే కంగారుగా ఉంది." },
            },
          ],
        },
        {
          partner: "Thank you. You won't forget us, will you?",
          te: "థాంక్స్ అండీ. మమ్మల్ని మర్చిపోరు కదా?",
          hint: { en: "Promise you won't, and say how often you'll call.", te: "మర్చిపోనని మాట ఇచ్చి, ఎంత తరచుగా ఫోన్ చేస్తారో చెప్పండి." },
          replies: [
            { say: "No, I won't! I'll call you every Sunday.", good: true, skill: "polite" },
            { say: "Yes, I won't! I'll call you every Sunday.", good: false, skill: "polite", fixIt: "negative-answer" },
          ],
        },
        {
          partner: "Please do. And here's our new address.",
          te: "తప్పకుండా చేయండి. ఇదిగో మా కొత్త address.",
          hint: { en: "Thank him, and bless them for the journey and the new home.", te: "థాంక్స్ చెప్పి, ప్రయాణానికీ కొత్త ఇంటికీ ఆశీర్వదించండి." },
          replies: [
            { say: "Thank you. Wishing you a safe journey and a happy new home.", good: true, skill: "wish" },
            { say: "Thank you. Wishing you safe journey and happy new home.", good: false, skill: "wish", fixIt: "article" },
          ],
        },
      ],
    },
    {
      id: "r2",
      type: "roleplay",
      title: { en: "A get-well visit", te: "హాస్పిటల్‌లో పలకరింపు" },
      scene: {
        en: "Your friend Rani had a knee operation yesterday. You visit her in the hospital ward.",
        te: "మీ స్నేహితురాలు రాణి గారికి నిన్న మోకాలి ఆపరేషన్ జరిగింది. హాస్పిటల్ వార్డ్‌లో ఆవిడని చూడటానికి వెళ్ళారు.",
      },
      partner: { en: "Rani (a friend)", te: "రాణి (స్నేహితురాలు)" },
      skills: [
        { id: "hope", label: { en: "Kind hopes", te: "మంచి జరగాలని చెప్పడం" } },
        { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
      ],
      turns: [
        {
          partner: "Oh, hello! I didn't expect you here.",
          te: "ఓ, హలో! మీరు వస్తారని అనుకోలేదు.",
          hint: { en: "Greet her, and ask how she is feeling now.", te: "పలకరించి, ఇప్పుడు ఎలా ఉందో అడగండి." },
          replies: [
            { say: "Hello, Rani. How are you feeling now?", good: true, skill: "polite" },
            { say: "Hello, Rani. How you are feeling now?", good: false, skill: "polite", fixIt: "question" },
          ],
        },
        {
          partner: "Better, thank you. The operation went well.",
          te: "బాగానే ఉంది, థాంక్స్. ఆపరేషన్ బాగా జరిగింది.",
          hint: { en: "Say you are glad, and say a hope about going home.", te: "సంతోషమని చెప్పి, ఇంటికి వెళ్ళడం గురించి ఒక మంచి మాట అనండి." },
          replies: [
            { say: "I'm so glad. I hope you can go home soon.", good: true, skill: "hope" },
            { say: "I'm so glad. I wish you can go home soon.", good: false, skill: "hope" },
          ],
        },
        {
          partner: "Maybe on Friday, the doctor says. But I'm so bored here!",
          te: "శుక్రవారం పంపొచ్చని డాక్టర్ గారు చెప్పారు. కానీ ఇక్కడ చాలా బోర్ కొడుతోంది!",
          hint: { en: "Say what you brought her to read and eat.", te: "ఆవిడ కోసం చదవడానికీ తినడానికీ ఏం తెచ్చారో చెప్పండి." },
          replies: [
            { say: "I brought you a magazine and two bananas.", good: true, skill: "polite" },
            { say: "I brought you a magazine and two banana.", good: false, skill: "polite", fixIt: "plural" },
            {
              say: "Bored? At least you're getting a free holiday!",
              good: false,
              skill: "polite",
              react: { en: "A holiday? My knee doesn't think so!", te: "హాలిడే నా? నా మోకాలికి అలా అనిపించట్లేదు!" },
            },
          ],
        },
        {
          partner: "That's sweet of you. You didn't come by bus in this heat, did you?",
          te: "ఎంత మంచివారు మీరు. ఈ ఎండలో బస్సులో రాలేదు కదా?",
          hint: { en: "Say no, and say you came by auto.", te: "లేదు అని చెప్పి, auto లో వచ్చానని చెప్పండి." },
          replies: [
            { say: "No, I didn't. I came by auto.", good: true, skill: "polite" },
            { say: "Yes, I didn't. I came by auto.", good: false, skill: "polite", fixIt: "negative-answer" },
          ],
        },
        {
          partner: "Good. Thank you for coming. It means a lot to me.",
          te: "మంచిది. వచ్చినందుకు థాంక్స్. నాకు చాలా సంతోషంగా ఉంది.",
          hint: { en: "Say goodbye, and bless her to get well fast.", te: "బై చెప్పి, త్వరగా కోలుకోవాలని ఆశీర్వదించండి." },
          replies: [
            { say: "Take care, Rani. I wish you a speedy recovery.", good: true, skill: "hope" },
            { say: "Take care, Rani. I wish you get well soon.", good: false, skill: "hope" },
          ],
        },
      ],
    },
  ],
};
