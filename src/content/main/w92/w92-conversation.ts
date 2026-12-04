import type { ConversationDay } from "../../types";

/** Week 92, Day 6 (CURRICULUM §6): Conversation Day — at the hospital insurance desk: helping a neighbour use his Aarogyasri card, and renewing a health policy with an agent. */
export const day: ConversationDay = {
  id: "w92-conversation",
  kind: "conversation",
  title: { en: "At the Hospital Insurance Desk", te: "ఆసుపత్రిలో ఇన్సూరెన్స్ డెస్క్" },
  summary: {
    en: "Use the whole week at a hospital insurance desk. Help your neighbour Rahim with his Aarogyasri card, and renew a health policy with an agent.",
    te: "ఈ వారం నేర్చుకున్నదంతా వాడండి: ఆసుపత్రి insurance desk లో మాటలు వినండి, పక్కింటి రహీమ్ గారికి ఆరోగ్యశ్రీ card వాడటంలో సహాయం చేయండి, agent తో health policy renew చేయండి.",
  },
  topics: ["health", "offices", "money"],
  dialogue: {
    id: "d1",
    type: "dialogue",
    title: { en: "At the insurance desk", te: "insurance desk దగ్గర" },
    lines: [
      { speaker: { en: "Swapna", te: "స్వప్న" }, voice: "a", en: "Good morning. This is the insurance desk. How can I help you?", te: "నమస్కారం. ఇది insurance desk. మీకు ఏం కావాలి?" },
      { speaker: { en: "Venkat", te: "వెంకట్" }, voice: "b", en: "Good morning. I'm having a knee operation here on Monday.", te: "నమస్కారం. సోమవారం ఇక్కడ నాకు మోకాలి operation ఉంది." },
      { speaker: { en: "Swapna", te: "స్వప్న" }, voice: "a", en: "Do you have health insurance, or are you using a scheme?", te: "మీకు health insurance ఉందా, లేక ఏదైనా పథకం వాడుతున్నారా?" },
      { speaker: { en: "Venkat", te: "వెంకట్" }, voice: "b", en: "I have a health policy. Is this a network hospital?", te: "నాకు health policy ఉంది. ఇది network hospital ఆ?" },
      { speaker: { en: "Swapna", te: "స్వప్న" }, voice: "a", en: "Yes, it is. So your treatment can be cashless.", te: "అవునండి. అందుకే మీ treatment cashless అవ్వొచ్చు." },
      { speaker: { en: "Venkat", te: "వెంకట్" }, voice: "b", en: "That's good news. Which documents do you need from me?", te: "మంచి వార్త. నా దగ్గర నుంచి మీకు ఏ పేపర్లు కావాలి?" },
      { speaker: { en: "Swapna", te: "స్వప్న" }, voice: "a", en: "You'll need your health card, your Aadhaar and the doctor's letter.", te: "మీ health card, ఆధార్, doctor ఇచ్చిన letter కావాలి." },
      { speaker: { en: "Venkat", te: "వెంకట్" }, voice: "b", en: "Here they are. Is the room covered too?", te: "ఇవిగోండి. రూమ్ ఖర్చు కూడా కవర్ అవుతుందా?" },
      { speaker: { en: "Swapna", te: "స్వప్న" }, voice: "a", en: "Only a general room is covered. And make sure you keep all the bills.", te: "general room మాత్రమే కవర్ అవుతుంది. bills అన్నీ జాగ్రత్తగా ఉంచుకోండి." },
      { speaker: { en: "Venkat", te: "వెంకట్" }, voice: "b", en: "Thank you so much. You've made it very easy for me.", te: "చాలా థాంక్స్ అండీ. మీ వల్ల నా పని చాలా తేలికైంది." },
    ],
    questions: [
      {
        prompt: { en: "Where are they?", te: "వీళ్ళు ఎక్కడ ఉన్నారు?" },
        options: ["At a hospital insurance desk", "At a bank", "At a common service centre"],
        answer: 0,
      },
      {
        prompt: { en: "Why is Venkat at the hospital?", te: "వెంకట్ గారు ఆసుపత్రికి ఎందుకు వచ్చారు?" },
        options: ["He's having a knee operation.", "He's visiting a friend.", "He's applying for a scheme card."],
        answer: 0,
      },
      {
        prompt: { en: "Why can his treatment be cashless?", te: "ఆయన treatment cashless ఎందుకు అవ్వొచ్చు?" },
        options: ["It's a network hospital.", "He has paid the bill already.", "He has an Aarogyasri card."],
        answer: 0,
      },
      {
        prompt: { en: "Which room is covered?", te: "ఏ రూమ్ కవర్ అవుతుంది?" },
        options: ["Only a general room", "Any room he wants", "No room at all"],
        answer: 0,
      },
    ],
  },
  situations: [
    {
      id: "s1",
      type: "situation",
      fixIt: "he-she-s",
      situation: {
        en: "Rahim asks if his Aarogyasri card pays for the medicines too. Tell him the scheme covers them.",
        te: "ఆరోగ్యశ్రీ card మందులకి కూడా కడుతుందా అని రహీమ్ గారు అడిగారు. పథకం వాటిని కవర్ చేస్తుందని చెప్పండి.",
      },
      expected: ["Yes, the scheme covers them.", "Yes, the scheme covers the medicines too.", "Yes, they are covered."],
      options: ["Yes, the scheme covers them.", "Yes, the scheme cover them.", "Yes, the scheme is cover them."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "article",
      situation: {
        en: "You are in a big hospital with your papers. Ask a nurse for the insurance desk.",
        te: "మీ పేపర్లతో ఒక పెద్ద ఆసుపత్రిలో ఉన్నారు. insurance desk ఎక్కడ అని ఒక nurse ని అడగండి.",
      },
      expected: ["Where is the insurance desk, please?", "Excuse me, where is the insurance desk?", "Could you tell me where the insurance desk is?"],
      options: ["Where is the insurance desk, please?", "Where is insurance desk, please?", "Where the insurance desk is, please?"],
      answer: 0,
    },
    {
      id: "s3",
      type: "situation",
      fixIt: "negative-answer",
      situation: {
        en: "Your agent asks: You haven't renewed your policy yet, have you? You haven't.",
        te: "మీ agent గారు You haven't renewed your policy yet, have you? అని అడిగారు. మీరు ఇంకా చేయలేదు.",
      },
      expected: ["No, I haven't. I'd like to do it today.", "No, I haven't.", "No, not yet."],
      options: ["No, I haven't. I'd like to do it today.", "Yes, I haven't. I'd like to do it today.", "No, I have. I'd like to do it today."],
      answer: 0,
    },
  ],
  roleplays: [
    {
      id: "r1",
      type: "roleplay",
      title: { en: "Helping Rahim with his Aarogyasri card", te: "రహీమ్ గారికి ఆరోగ్యశ్రీ card తో సహాయం" },
      scene: {
        en: "Your neighbour Rahim needs a hernia operation. He has an Aarogyasri card, but he is worried about the cost. You go with him to the hospital.",
        te: "పక్కింటి రహీమ్ గారికి hernia operation కావాలి. ఆయన దగ్గర ఆరోగ్యశ్రీ card ఉంది, కానీ ఖర్చు గురించి భయపడుతున్నారు. మీరు ఆయనతో ఆసుపత్రికి వెళ్ళారు.",
      },
      partner: { en: "Rahim (a neighbour)", te: "రహీమ్ (పక్కింటివారు)" },
      voice: "b",
      skills: [
        { id: "scheme", label: { en: "Explaining the scheme", te: "పథకం గురించి చెప్పడం" } },
        { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
      ],
      turns: [
        {
          partner: "I'm so worried about the cost of this operation. Will the card really help?",
          te: "ఈ operation ఖర్చు గురించి చాలా భయంగా ఉంది. card నిజంగా పనికొస్తుందా?",
          hint: { en: "Calm him, and explain the one condition for the card.", te: "ఆయనకి ధైర్యం చెప్పి, card కి ఉన్న ఒక్క షరతు చెప్పండి." },
          replies: [
            { say: "Don't worry. The card works as long as the hospital is on the list.", good: true, skill: "scheme" },
            { say: "Don't worry. The card work as long as the hospital is on the list.", good: false, skill: "scheme", fixIt: "he-she-s" },
          ],
        },
        {
          partner: "This hospital is on the list, isn't it?",
          te: "ఈ ఆసుపత్రి list లో ఉంది కదా?",
          hint: { en: "Say yes, and tell him who to see first.", te: "అవును అని చెప్పి, ముందు ఎవరిని కలవాలో చెప్పండి." },
          replies: [
            { say: "Yes, it is. Let's see the Aarogyamitra at the desk first.", good: true, skill: "scheme" },
            { say: "Yes, it is. Let's see Aarogyamitra at desk first.", good: false, skill: "scheme", fixIt: "article" },
          ],
        },
        {
          partner: "Which documents should I show them?",
          te: "వాళ్ళకి ఏ పేపర్లు చూపించాలి?",
          hint: { en: "Tell him the papers he will need.", te: "ఆయనకి కావాల్సిన పేపర్లు చెప్పండి." },
          replies: [
            { say: "You'll need your Aarogyasri card, your Aadhaar and the doctor's letter.", good: true, skill: "scheme" },
            {
              say: "I don't know. Why didn't you find out before coming?",
              good: false,
              skill: "polite",
              react: { en: "Sorry. I was so worried, I forgot to ask.", te: "sorry అండీ. కంగారులో అడగడం మర్చిపోయాను." },
            },
          ],
        },
        {
          partner: "And if they ask me to pay for something, what should I do?",
          te: "ఏదైనా కట్టమని అడిగితే, నేనేం చేయాలి?",
          hint: { en: "Tell him to check with the Aarogyamitra first, and to keep every bill.", te: "ముందు ఆరోగ్యమిత్ర గారిని అడగమని, ప్రతి bill ఉంచుకోమని చెప్పండి." },
          replies: [
            { say: "Ask the Aarogyamitra first. And make sure you keep every bill.", good: true, skill: "scheme" },
            { say: "Ask to the Aarogyamitra first. And make sure you keep every bill.", good: false, skill: "scheme", fixIt: "preposition" },
          ],
        },
        {
          partner: "Thank you so much. I feel much better now.",
          te: "చాలా థాంక్స్ అండీ. ఇప్పుడు చాలా ధైర్యంగా ఉంది.",
          hint: { en: "Say you are happy to help, and that you will stay with him.", te: "సహాయం చేయడం సంతోషమని చెప్పి, ఆయనతోనే ఉంటానని చెప్పండి." },
          replies: [
            { say: "You're welcome. I'll stay with you till the operation is over.", good: true, skill: "polite" },
            { say: "You're welcome. I'll stay with you till the operation will be over.", good: false, skill: "polite" },
          ],
        },
      ],
    },
    {
      id: "r2",
      type: "roleplay",
      title: { en: "Renewing a health policy", te: "health policy renew చేయడం" },
      scene: {
        en: "Your health policy ends next week. Kavitha, your insurance agent, comes to your house to renew it.",
        te: "మీ health policy వచ్చే వారం అయిపోతుంది. మీ insurance agent కవిత గారు renew చేయడానికి మీ ఇంటికి వచ్చారు.",
      },
      partner: { en: "Kavitha (insurance agent)", te: "కవిత (insurance agent)" },
      skills: [
        { id: "renew", label: { en: "Renewing a policy", te: "policy renew చేయడం" } },
        { id: "polite", label: { en: "Speaking politely", te: "మర్యాదగా మాట్లాడటం" } },
      ],
      turns: [
        {
          partner: "Good evening! Your policy ends next week. Shall we renew it today?",
          te: "గుడ్ ఈవెనింగ్! మీ policy వచ్చే వారం అయిపోతుంది. ఈ రోజే renew చేద్దామా?",
          hint: { en: "Say yes, and say how long you have had this policy.", te: "అవును అని చెప్పి, ఈ policy ఎన్నాళ్ళుగా ఉందో చెప్పండి." },
          replies: [
            { say: "Yes, please. I've had this policy for twelve years now.", good: true, skill: "renew" },
            { say: "Yes, please. I have this policy since twelve years.", good: false, skill: "renew", fixIt: "duration" },
          ],
        },
        {
          partner: "That's a long time! Do you want the same cover as last year?",
          te: "చాలా కాలం! పోయిన ఏడాది లాగే అదే cover కావాలా?",
          hint: { en: "Ask whether it pays for knee operations.", te: "మోకాలి operation లకి డబ్బు కడుతుందా అని అడగండి." },
          replies: [
            { say: "Does it cover knee operations too?", good: true, skill: "renew" },
            { say: "Are knee operations covered under it?", good: true, skill: "renew" },
            { say: "Does it covers knee operations too?", good: false, skill: "renew", fixIt: "question" },
          ],
        },
        {
          partner: "Yes, they are covered, but only if you are admitted.",
          te: "అవునండి, కవర్ అవుతాయి, కానీ అడ్మిట్ అయితేనే.",
          hint: { en: "Ask whether the price has gone up this year.", te: "ఈ ఏడాది ధర పెరిగిందా అని అడగండి." },
          replies: [
            { say: "I see. Has the premium gone up this year?", good: true, skill: "renew" },
            {
              say: "Every year you agents just want more money.",
              good: false,
              skill: "polite",
              react: { en: "I understand. Let me show you the amount first.", te: "అర్థమైందండీ. ముందు ఎంతో చూపిస్తాను." },
            },
          ],
        },
        {
          partner: "Only a little, because of your age. Here is the amount.",
          te: "కొంచెమే, మీ వయసు వల్ల. ఇదిగోండి amount.",
          hint: { en: "Say you will pay online, and ask her to send the receipt.", te: "online లో కడతానని చెప్పి, receipt పంపమని అడగండి." },
          replies: [
            { say: "Okay. I'll pay online now. Please send me the receipt.", good: true, skill: "renew" },
            { say: "Okay. I'll pay online now. Please send me receipt.", good: false, skill: "renew", fixIt: "article" },
          ],
        },
        {
          partner: "Done! Your policy is renewed for one more year.",
          te: "అయిపోయింది! మీ policy ఇంకో ఏడాదికి renew అయింది.",
          hint: { en: "Thank her, and say goodbye kindly.", te: "ఆవిడకి థాంక్స్ చెప్పి, మర్యాదగా బై చెప్పండి." },
          replies: [
            { say: "Thank you, Kavitha. See you next year!", good: true, skill: "polite" },
            { say: "Thank you, Kavitha. Do the needful next year also.", good: false, skill: "polite", fixIt: "indian-english" },
          ],
        },
      ],
    },
  ],
};
