import type { ConversationDay } from "../../types";

/** Week 90, Day 6 (CURRICULUM §6): Conversation Day — errands before a trip: making a list and sharing the jobs with a friend, and making a complaint at the bank about a wrong charge. */
export const day: ConversationDay = {
  id: "w90-conversation",
  kind: "conversation",
  title: { en: "Errands Before a Trip", te: "ప్రయాణానికి ముందు పనులు" },
  summary: {
    en: "Use the whole week: make a list and share the errands before a trip, and make a complaint at the bank about a wrong charge.",
    te: "ఈ వారం నేర్చుకున్నదంతా వాడండి: ప్రయాణానికి ముందు లిస్ట్ రాసుకుని పనులు పంచుకోండి, బ్యాంక్‌లో తప్పుగా పడిన charge గురించి complaint ఇవ్వండి.",
  },
  topics: ["travel", "bank", "people"],
  dialogue: {
    id: "d1",
    type: "dialogue",
    title: { en: "Two friends plan a trip", te: "ప్రయాణం ప్లాన్ చేస్తున్న ఇద్దరు స్నేహితులు" },
    lines: [
      { speaker: { en: "Swapna", te: "స్వప్న" }, voice: "a", en: "Gopal, our train to Tirupati is on Friday. Shall we make a list?", te: "గోపాల్ గారూ, శుక్రవారం మన తిరుపతి ట్రైన్. లిస్ట్ రాసుకుందామా?" },
      { speaker: { en: "Gopal", te: "గోపాల్" }, voice: "b", en: "Good idea. There's a lot to do before we leave.", te: "మంచి ఆలోచన. బయలుదేరే ముందు చాలా పనులున్నాయి." },
      { speaker: { en: "Swapna", te: "స్వప్న" }, voice: "a", en: "I'll do the packing on Thursday night.", te: "గురువారం రాత్రి నేను సామాన్లు సర్దుకుంటాను." },
      { speaker: { en: "Gopal", te: "గోపాల్" }, voice: "b", en: "And I'll go to the bank tomorrow and get some cash.", te: "నేను రేపు బ్యాంక్‌కి వెళ్ళి కొంచెం డబ్బు తీసుకొస్తాను." },
      { speaker: { en: "Swapna", te: "స్వప్న" }, voice: "a", en: "Have you made the hotel booking yet?", te: "హోటల్ బుకింగ్ చేసేశారా?" },
      { speaker: { en: "Gopal", te: "గోపాల్" }, voice: "b", en: "Not yet. I'll do it online tonight.", te: "ఇంకా లేదు. ఈ రాత్రి online లో చేస్తాను." },
      { speaker: { en: "Swapna", te: "స్వప్న" }, voice: "a", en: "Don't forget to take your BP tablets with you.", te: "మీ BP మాత్రలు తీసుకెళ్ళడం మర్చిపోకండి." },
      { speaker: { en: "Gopal", te: "గోపాల్" }, voice: "b", en: "Thanks for reminding me! Can you do me a favour?", te: "గుర్తు చేసినందుకు థాంక్స్! నాకొక సహాయం చేస్తారా?" },
      { speaker: { en: "Swapna", te: "స్వప్న" }, voice: "a", en: "Of course. What is it?", te: "తప్పకుండా. ఏంటది?" },
      { speaker: { en: "Gopal", te: "గోపాల్" }, voice: "b", en: "Could you ask your neighbour to water my plants while we're away?", te: "మనం లేనప్పుడు నా మొక్కలకి నీళ్ళు పోయమని మీ పక్కింటివాళ్ళకి చెప్తారా?" },
    ],
    questions: [
      {
        prompt: { en: "What are they talking about?", te: "వీళ్ళు దేని గురించి మాట్లాడుకుంటున్నారు?" },
        options: ["Getting ready for a trip", "A problem at the bank", "A visit to the doctor"],
        answer: 0,
      },
      {
        prompt: { en: "When will Swapna do the packing?", te: "స్వప్న గారు సామాన్లు ఎప్పుడు సర్దుకుంటారు?" },
        options: ["On Thursday night", "On Friday morning", "Tonight"],
        answer: 0,
      },
      {
        prompt: { en: "What hasn't Gopal done yet?", te: "గోపాల్ గారు ఇంకా ఏం చేయలేదు?" },
        options: ["The hotel booking", "His packing", "The train booking"],
        answer: 0,
      },
      {
        prompt: { en: "What favour does Gopal ask for?", te: "గోపాల్ గారు ఏ సహాయం అడిగారు?" },
        options: ["Someone to water his plants", "A lift to the station", "Some cash for the trip"],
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
        en: "Before a trip, you want to write down everything you need. Suggest it to your friend.",
        te: "ప్రయాణానికి ముందు కావలసినవన్నీ రాసుకోవాలి. మీ స్నేహితులకి ఆ మాట చెప్పండి.",
      },
      expected: ["Let's make a list first.", "Shall we make a list?", "Let's make a list of things to take."],
      options: ["Let's make a list first.", "Let's make list first.", "Let's do a list first."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "plural",
      situation: {
        en: "At the bank counter, you want to take out five thousand rupees for your trip.",
        te: "బ్యాంక్ కౌంటర్ దగ్గర ఉన్నారు. ప్రయాణం కోసం ఐదు వేల రూపాయలు తీసుకోవాలి.",
      },
      expected: ["I'd like to withdraw five thousand rupees, please.", "Can I withdraw five thousand rupees, please?", "I want to withdraw five thousand rupees."],
      options: ["I'd like to withdraw five thousand rupees, please.", "I'd like to withdraw five thousands rupees, please.", "I'd like to withdraw five thousand rupee, please."],
      answer: 0,
    },
    {
      id: "s3",
      type: "situation",
      fixIt: "question",
      situation: {
        en: "Your friend is going to Tirupati next week. Ask if she has booked her hotel room.",
        te: "మీ స్నేహితురాలు వచ్చే వారం తిరుపతి వెళ్తున్నారు. హోటల్ బుకింగ్ చేశారా అని అడగండి.",
      },
      expected: ["Have you made the hotel booking?", "Have you booked the hotel yet?", "Have you made the hotel booking yet?"],
      options: ["Have you made the hotel booking?", "Did you made the hotel booking?", "Has you made the hotel booking?"],
      answer: 0,
    },
  ],
  roleplays: [
    {
      id: "r1",
      type: "roleplay",
      title: { en: "Sharing the jobs before a trip", te: "ప్రయాణానికి ముందు పనులు పంచుకోవడం" },
      scene: {
        en: "You and your friend Imran are going to Visakhapatnam by train next week. He calls you to share the jobs.",
        te: "మీరూ, మీ స్నేహితుడు ఇమ్రాన్ గారూ వచ్చే వారం ట్రైన్‌లో విశాఖపట్నం వెళ్తున్నారు. పనులు పంచుకోవడానికి ఆయన ఫోన్ చేశారు.",
      },
      partner: { en: "Imran (your friend)", te: "ఇమ్రాన్ (మీ స్నేహితుడు)" },
      voice: "b",
      skills: [
        { id: "errands", label: { en: "Sharing errands", te: "పనులు పంచుకోవడం" } },
        { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
      ],
      turns: [
        {
          partner: "Hello! Only five days left for our trip. Have you started packing?",
          te: "హలో! మన ప్రయాణానికి ఇంకా ఐదు రోజులే ఉంది. సామాన్లు సర్దడం మొదలుపెట్టారా?",
          hint: { en: "Say no, and say what you plan to do tonight.", te: "లేదు అని చెప్పి, ఈ రాత్రి ఏం చేయబోతున్నారో చెప్పండి." },
          replies: [
            { say: "Not yet. I'll make a list tonight.", good: true, skill: "errands" },
            { say: "Not yet. I'll do a list tonight.", good: false, skill: "errands" },
          ],
        },
        {
          partner: "Good. I'll book the taxi to the station. Can you get some cash from the bank?",
          te: "మంచిది. స్టేషన్‌కి టాక్సీ నేను బుక్ చేస్తాను. మీరు బ్యాంక్ నుంచి కొంచెం డబ్బు తెస్తారా?",
          hint: { en: "Agree, and say when you will go to the bank.", te: "ఒప్పుకుని, బ్యాంక్‌కి ఎప్పుడు వెళ్తారో చెప్పండి." },
          replies: [
            { say: "Sure. I'll go to the bank tomorrow morning.", good: true, skill: "errands" },
            { say: "Sure. I'll go to bank tomorrow morning.", good: false, skill: "errands", fixIt: "article" },
            {
              say: "Why me? You go to the bank.",
              good: false,
              skill: "polite",
              react: { en: "Okay, okay. I only asked because the bank is near your house.", te: "సరే, సరే. బ్యాంక్ మీ ఇంటి దగ్గర ఉందని అడిగానంతే." },
            },
          ],
        },
        {
          partner: "Thanks. And who will look after your plants while we're away?",
          te: "థాంక్స్. మనం లేనప్పుడు మీ మొక్కల సంగతి ఎవరు చూస్తారు?",
          hint: { en: "Say your neighbour has agreed to water them.", te: "మీ పక్కింటివాళ్ళు నీళ్ళు పోయడానికి ఒప్పుకున్నారని చెప్పండి." },
          replies: [
            { say: "My neighbour has agreed to water them.", good: true, skill: "errands" },
            { say: "My neighbour have agreed to water them.", good: false, skill: "errands", fixIt: "he-she-s" },
          ],
        },
        {
          partner: "Perfect. And don't forget your medicines. It's a five-day trip.",
          te: "బాగుంది. మందులు మర్చిపోకండి. ఐదు రోజుల ప్రయాణం.",
          hint: { en: "Say you won't forget, and say goodbye until tomorrow.", te: "మర్చిపోనని చెప్పి, రేపు మాట్లాడుకుందామని బై చెప్పండి." },
          replies: [
            { say: "I won't forget. Thanks, Imran. Talk to you tomorrow!", good: true, skill: "polite" },
            { say: "I won't forget. Thanks, Imran. Talk to you in tomorrow!", good: false, skill: "polite", fixIt: "preposition" },
          ],
        },
      ],
    },
    {
      id: "r2",
      type: "roleplay",
      title: { en: "A wrong charge at the bank", te: "బ్యాంక్‌లో తప్పుడు charge" },
      scene: {
        en: "Your passbook shows a charge of 500 rupees that you don't understand. You are at the bank's help desk.",
        te: "మీ passbook లో మీకు అర్థం కాని 500 రూపాయల charge పడింది. మీరు బ్యాంక్ help desk దగ్గర ఉన్నారు.",
      },
      partner: { en: "Kavitha (a bank officer)", te: "కవిత (బ్యాంక్ ఆఫీసర్)" },
      skills: [
        { id: "complain", label: { en: "Making a complaint", te: "complaint ఇవ్వడం" } },
        { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
      ],
      turns: [
        {
          partner: "Good morning. How can I help you?",
          te: "గుడ్ మార్నింగ్. మీకేం సహాయం కావాలి?",
          hint: { en: "Greet her, and say you want to report a problem formally.", te: "నమస్కారం చెప్పి, ఒక సమస్య గురించి complaint ఇవ్వాలని చెప్పండి." },
          replies: [
            { say: "Good morning. I'd like to make a complaint, please.", good: true, skill: "complain" },
            { say: "Good morning. I want to give a complaint.", good: false, skill: "complain" },
          ],
        },
        {
          partner: "I'm sorry to hear that. What's the problem?",
          te: "అయ్యో, చెప్పండి. సమస్య ఏంటి?",
          hint: { en: "Say there is a charge of 500 rupees in your passbook, and you don't know why.", te: "మీ passbook లో 500 రూపాయల charge ఉందని, ఎందుకో తెలీదని చెప్పండి." },
          replies: [
            { say: "There's a charge of 500 rupees in my passbook. I don't know why.", good: true, skill: "complain" },
            { say: "There is charge of 500 rupees in my passbook. I don't know why.", good: false, skill: "complain", fixIt: "article" },
          ],
        },
        {
          partner: "Let me have a look. It's a charge for a new cheque book.",
          te: "ఒకసారి చూస్తాను. ఇది కొత్త cheque book కి వేసిన charge.",
          hint: { en: "Say politely that you never asked for one.", te: "మీరు అసలు అడగలేదని మర్యాదగా చెప్పండి." },
          replies: [
            { say: "But I didn't ask for a new cheque book.", good: true, skill: "complain" },
            {
              say: "This bank always cheats old people!",
              good: false,
              skill: "polite",
              react: { en: "Please don't say that. I'll check it carefully for you.", te: "అలా అనకండి. మీ కోసం జాగ్రత్తగా చెక్ చేస్తాను." },
            },
            { say: "But I didn't asked for a new cheque book.", good: false, skill: "complain" },
          ],
        },
        {
          partner: "You're right. We made a mistake. The money will come back in three days.",
          te: "మీరు చెప్పింది నిజమే. మా పొరపాటు. మూడు రోజుల్లో డబ్బు తిరిగి వస్తుంది.",
          hint: { en: "Thank her, and ask her to send you a message when it's done.", te: "థాంక్స్ చెప్పి, అయిపోగానే మెసేజ్ పంపమని అడగండి." },
          replies: [
            { say: "Thank you. Could you send me a message when it's done?", good: true, skill: "polite" },
            { say: "Thank you. Please do the needful.", good: false, skill: "polite", fixIt: "indian-english" },
          ],
        },
        {
          partner: "Of course. Is there anything else I can do for you?",
          te: "తప్పకుండా. ఇంకేమైనా చేయాలా?",
          hint: { en: "Say no, and thank her for her help.", te: "ఇంకేమీ లేదని చెప్పి, ఆవిడ సహాయానికి థాంక్స్ చెప్పండి." },
          replies: [
            { say: "No, that's all. Thank you for your help.", good: true, skill: "polite" },
            { say: "No, that's all. Thank you for your helps.", good: false, skill: "polite", fixIt: "plural" },
          ],
        },
      ],
    },
  ],
};
