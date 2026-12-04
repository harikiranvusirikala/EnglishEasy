import type { ConversationDay } from "../../types";

/** Week 105, Day 6 (CURRICULUM §6): Conversation Day — buying a second-hand scooter: agreeing a price with its owner, and settling a painting quote with a contractor. */
export const day: ConversationDay = {
  id: "w105-conversation",
  kind: "conversation",
  title: { en: "Buying a Second-Hand Scooter", te: "సెకండ్ హ్యాండ్ స్కూటర్ కొనడం" },
  summary: {
    en: "Use the whole week: agree a fair price for a used scooter with its owner. Then settle a painting quote with a contractor.",
    te: "ఈ వారం నేర్చుకున్నదంతా వాడండి: వాడిన స్కూటర్‌కి దాని ఓనర్‌తో న్యాయమైన ధర కుదుర్చుకోండి, painting contractor తో ధర తేల్చుకోండి.",
  },
  topics: ["money", "transport", "home"],
  dialogue: {
    id: "d1",
    type: "dialogue",
    title: { en: "A scooter for sale", te: "అమ్మకానికి స్కూటర్" },
    lines: [
      { speaker: { en: "Radha", te: "రాధ" }, voice: "a", en: "Good morning. I saw your ad for the scooter. Is it still available?", te: "గుడ్ మార్నింగ్. మీ స్కూటర్ ad చూశాను. బండి ఇంకా ఉందా?" },
      { speaker: { en: "Gopal", te: "గోపాల్" }, voice: "b", en: "Yes, it is. It's five years old, and I've looked after it well.", te: "ఉందండీ. ఐదేళ్ళ బండి, బాగా చూసుకున్నాను." },
      { speaker: { en: "Radha", te: "రాధ" }, voice: "a", en: "It looks clean. What's your best price?", te: "శుభ్రంగా కనిపిస్తోంది. మీ చివరి ధర ఎంత?" },
      { speaker: { en: "Gopal", te: "గోపాల్" }, voice: "b", en: "I'm asking 45,000. The tyres are new.", te: "45,000 అడుగుతున్నాను. టైర్లు కొత్తవి." },
      { speaker: { en: "Radha", te: "రాధ" }, voice: "a", en: "That's more than I expected. I've seen the same model for 38,000 online.", te: "నేను అనుకున్నదానికంటే ఎక్కువే. ఇదే model online లో 38,000 కి చూశాను." },
      { speaker: { en: "Gopal", te: "గోపాల్" }, voice: "b", en: "But that one may not have new tyres. I can do 43,000.", te: "కానీ దానికి కొత్త టైర్లు ఉండకపోవచ్చు. 43,000 కి ఇస్తాను." },
      { speaker: { en: "Radha", te: "రాధ" }, voice: "a", en: "If you give me all the service papers, I can pay 41,000.", te: "service papers అన్నీ ఇస్తే, 41,000 ఇవ్వగలను." },
      { speaker: { en: "Gopal", te: "గోపాల్" }, voice: "b", en: "Let's meet in the middle at 42,000. That's my final offer.", te: "42,000 దగ్గర మధ్యలో కుదుర్చుకుందాం. అదే నా చివరి మాట." },
      { speaker: { en: "Radha", te: "రాధ" }, voice: "a", en: "Okay, it's a deal. I'll bring a mechanic to check it tomorrow.", te: "సరే, బేరం కుదిరింది. రేపు ఒక mechanic ని తీసుకొచ్చి చూపిస్తాను." },
      { speaker: { en: "Gopal", te: "గోపాల్" }, voice: "b", en: "Sure. Come at ten, and bring your licence for a test ride.", te: "సరే. పది గంటలకి రండి, test ride కోసం మీ licence తెచ్చుకోండి." },
    ],
    questions: [
      {
        prompt: { en: "What are they talking about?", te: "వీళ్ళు దేని గురించి మాట్లాడుకుంటున్నారు?" },
        options: ["Buying a used scooter", "Renting a house", "Repairing a scooter"],
        answer: 0,
      },
      {
        prompt: { en: "Why does Gopal say his price is fair?", te: "తన ధర న్యాయమైనదని గోపాల్ గారు ఎందుకు అంటున్నారు?" },
        options: ["The tyres are new.", "The scooter is only one year old.", "It has a new battery."],
        answer: 0,
      },
      {
        prompt: { en: "What does Radha want with the scooter?", te: "స్కూటర్‌తో పాటు రాధ గారికి ఏం కావాలి?" },
        options: ["All the service papers", "A new helmet", "Free petrol"],
        answer: 0,
      },
      {
        prompt: { en: "What price do they agree on?", te: "ఏ ధరకి ఒప్పుకున్నారు?" },
        options: ["42,000", "45,000", "41,000"],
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
        en: "The scooter owner asks if you can ride well. You have ridden scooters for thirty years.",
        te: "మీరు బాగా నడపగలరా అని స్కూటర్ ఓనర్ అడిగారు. మీరు ముప్పై ఏళ్ళుగా స్కూటర్ నడుపుతున్నారు.",
      },
      expected: ["I've ridden scooters for thirty years.", "I have been riding scooters for thirty years.", "I've been riding for thirty years."],
      options: ["I've ridden scooters for thirty years.", "I am riding scooters for thirty years.", "I ride scooters since thirty years."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "he-she-s",
      situation: {
        en: "A friend asks about Swapna, the painting contractor. Say she always gives a fair price.",
        te: "painting contractor స్వప్న గారి గురించి మీ స్నేహితులు ఒకరు అడిగారు. ఆవిడ ఎప్పుడూ న్యాయమైన ధర చెప్తారని చెప్పండి.",
      },
      expected: ["She always gives a fair price.", "She gives a fair price.", "Swapna always gives a fair price."],
      options: ["She always gives a fair price.", "She always give a fair price.", "She is always giving fair price."],
      answer: 0,
    },
    {
      id: "s3",
      type: "situation",
      fixIt: "state-ing",
      situation: {
        en: "You have agreed on the scooter. Tell the owner you need the RC and the service papers too.",
        te: "స్కూటర్ బేరం కుదిరింది. RC, service papers కూడా కావాలని ఓనర్‌కి చెప్పండి.",
      },
      expected: [
        "I need the RC and the service papers too.",
        "Please give me the RC and the service papers too.",
        "I'll need the RC and the service papers as well.",
      ],
      options: ["I need the RC and the service papers too.", "I am needing the RC and the service papers too.", "Give RC and service papers also."],
      answer: 0,
    },
  ],
  roleplays: [
    {
      id: "r1",
      type: "roleplay",
      title: { en: "A price for the scooter", te: "స్కూటర్‌కి ధర" },
      scene: {
        en: "You want a second-hand scooter for short trips. David is selling his, and you have come to see it.",
        te: "చిన్న చిన్న పనులకి మీకు ఒక సెకండ్ హ్యాండ్ స్కూటర్ కావాలి. డేవిడ్ గారు తన స్కూటర్ అమ్ముతున్నారు, మీరు చూడటానికి వచ్చారు.",
      },
      partner: { en: "David (the scooter owner)", te: "డేవిడ్ (స్కూటర్ ఓనర్)" },
      voice: "b",
      skills: [
        { id: "deal", label: { en: "Offers and counter-offers", te: "offer పెట్టడం, బదులు offer" } },
        { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
      ],
      turns: [
        {
          partner: "Hello! You called about the scooter, right? Here it is.",
          te: "హలో! స్కూటర్ గురించి మీరే ఫోన్ చేశారు కదా? ఇదిగోండి.",
          hint: { en: "Greet him, and ask how old the scooter is.", te: "నమస్కారం చెప్పి, స్కూటర్ ఎన్నేళ్ళదో అడగండి." },
          replies: [
            { say: "Hello. Yes, I did. How old is it?", good: true, skill: "deal" },
            { say: "Hello. Yes, I did. It is how old?", good: false, skill: "deal", fixIt: "question" },
          ],
        },
        {
          partner: "Four years. I'm asking 48,000.",
          te: "నాలుగేళ్ళు. 48,000 అడుగుతున్నాను.",
          hint: { en: "Say it is more than you expected, and ask for his best price.", te: "మీరు అనుకున్నదానికంటే ఎక్కువ అని చెప్పి, ఆయన చివరి ధర అడగండి." },
          replies: [
            { say: "That's more than I expected. What's your best price?", good: true, skill: "deal" },
            {
              say: "48,000 for this old thing? No way.",
              good: false,
              skill: "polite",
              react: { en: "It's not an old thing. It runs very well.", te: "ఇది పాత సామాను కాదండీ. చాలా బాగా నడుస్తుంది." },
            },
          ],
        },
        {
          partner: "For you, 46,000.",
          te: "మీకోసం 46,000.",
          hint: { en: "Offer a lower price if he gives you the helmet and all the papers.", te: "helmet, papers అన్నీ ఇస్తే తక్కువ ధర ఇస్తానని offer పెట్టండి." },
          replies: [
            { say: "If you give me the helmet and all the papers, I can pay 43,000.", good: true, skill: "deal" },
            { say: "If you will give me the helmet and all the papers, I can pay 43,000.", good: false, skill: "deal" },
          ],
        },
        {
          partner: "43,000 is too low. 45,000 is my final offer.",
          te: "43,000 చాలా తక్కువ. 45,000 నా చివరి మాట.",
          hint: { en: "Suggest meeting halfway between your price and his.", te: "మీ ధరకి, ఆయన ధరకి సరిగ్గా మధ్యలో కుదుర్చుకుందామని సూచించండి." },
          replies: [
            { say: "Let's meet in the middle at 44,000.", good: true, skill: "deal" },
            { say: "Let's meet in middle at 44,000.", good: false, skill: "deal", fixIt: "article" },
          ],
        },
        {
          partner: "Okay, 44,000. Done!",
          te: "సరే, 44,000. ఖాయం!",
          hint: { en: "Agree, and say you'll bring the money tomorrow morning.", te: "ఒప్పుకుని, రేపు పొద్దున డబ్బు తెస్తానని చెప్పండి." },
          replies: [
            { say: "It's a deal. I'll bring the money tomorrow morning.", good: true, skill: "polite" },
            { say: "It's a deal. I'll bring the money today morning.", good: false, skill: "polite", fixIt: "indian-english" },
          ],
        },
      ],
    },
    {
      id: "r2",
      type: "roleplay",
      title: { en: "Painting the house", te: "ఇంటికి రంగులు" },
      scene: {
        en: "Your house needs painting before Sankranti. Swapna, a painting contractor, has looked at every room.",
        te: "సంక్రాంతి లోపు మీ ఇంటికి రంగులు వేయించాలి. painting contractor స్వప్న గారు అన్ని గదులూ చూశారు.",
      },
      partner: { en: "Swapna (a painting contractor)", te: "స్వప్న (painting contractor)" },
      skills: [
        { id: "quote", label: { en: "Checking the quote", te: "ధర సరిచూసుకోవడం" } },
        { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
      ],
      turns: [
        {
          partner: "Good morning. For the whole house, painting will be 60,000 rupees.",
          te: "గుడ్ మార్నింగ్. ఇల్లంతా రంగులు వేయడానికి 60,000 రూపాయలు అవుతుంది.",
          hint: { en: "Ask her to split the cost into paint and labour.", te: "ఖర్చుని paint, labour గా విడదీసి చెప్పమని అడగండి." },
          replies: [
            { say: "Could you break down the cost for paint and labour?", good: true, skill: "quote" },
            { say: "Could you break down cost for paint and labour?", good: false, skill: "quote", fixIt: "article" },
          ],
        },
        {
          partner: "Paint is 35,000, and labour is 25,000. It takes ten days.",
          te: "paint కి 35,000, కూలీ 25,000. పది రోజులు పడుతుంది.",
          hint: { en: "Ask if the price covers putty and two coats of paint.", te: "ధరలో putty, రెండు coats కలిసి ఉన్నాయా అని అడగండి." },
          replies: [
            { say: "Does the price include putty and two coats?", good: true, skill: "quote" },
            { say: "The price is including putty and two coats?", good: false, skill: "quote", fixIt: "state-ing" },
          ],
        },
        {
          partner: "Yes, it does. Everything is included.",
          te: "అవునండీ. అన్నీ కలిసే.",
          hint: { en: "Say another painter asked for less, and suggest a lower price.", te: "ఇంకో painter తక్కువ చెప్పారని చెప్పి, తక్కువ ధర సూచించండి." },
          replies: [
            { say: "Another painter quoted 52,000. Could you do it for 55,000?", good: true, skill: "quote" },
            {
              say: "Your price is too much. Everyone says you overcharge.",
              good: false,
              skill: "polite",
              react: { en: "I don't overcharge. My work lasts for years.", te: "నేను ఎక్కువ తీసుకోనండీ. నా పని ఏళ్ళ తరబడి ఉంటుంది." },
            },
          ],
        },
        {
          partner: "I'm sorry, 57,000 is my final offer. I use the best paint.",
          te: "సారీ అండీ, 57,000 నా చివరి మాట. నేను మంచి paint వాడతాను.",
          hint: { en: "Thank her, and ask politely for a day to think.", te: "థాంక్స్ చెప్పి, ఆలోచించడానికి ఒక రోజు మర్యాదగా అడగండి." },
          replies: [
            { say: "Thank you. Let me think about it and call you tomorrow.", good: true, skill: "polite" },
            { say: "Fine. I'll go to the cheaper painter, then.", good: false, skill: "polite" },
          ],
        },
      ],
    },
  ],
};
