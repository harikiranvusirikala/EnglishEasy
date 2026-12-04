import type { ConversationDay } from "../../types";

/** Week 88, Day 6 (CURRICULUM §6): Conversation Day — getting ready for Ugadi: having the house painted and the fans cleaned; collecting glasses from the optician. */
export const day: ConversationDay = {
  id: "w88-conversation",
  kind: "conversation",
  title: { en: "Getting Ready for Ugadi", te: "ఉగాదికి ఇల్లు సిద్ధం" },
  summary: {
    en: "Use the whole week: talk about jobs you got done for Ugadi, book a painter, and collect your glasses from the optician.",
    te: "ఈ వారం నేర్చుకున్నదంతా వాడండి: ఉగాదికి చేయించిన పనుల గురించి మాట్లాడండి, పెయింటర్‌ని మాట్లాడుకోండి, ఆప్టీషియన్ దగ్గర కళ్ళజోడు తీసుకోండి.",
  },
  topics: ["festivals", "home", "neighbours"],
  dialogue: {
    id: "d1",
    type: "dialogue",
    title: { en: "Two neighbours before Ugadi", te: "ఉగాది ముందు ఇద్దరు పక్కింటివాళ్ళు" },
    lines: [
      { speaker: { en: "Padma", te: "పద్మ" }, voice: "a", en: "Good morning, Narayana! Your house looks lovely. Did you get it painted?", te: "గుడ్ మార్నింగ్, నారాయణ గారూ! మీ ఇల్లు చాలా బాగుంది. పెయింట్ వేయించారా?" },
      { speaker: { en: "Narayana", te: "నారాయణ" }, voice: "b", en: "Yes, I had it painted for Ugadi. The painters finished on Friday.", te: "అవునండీ, ఉగాది కోసం పెయింట్ వేయించాను. పెయింటర్లు శుక్రవారం పూర్తి చేశారు." },
      { speaker: { en: "Padma", te: "పద్మ" }, voice: "a", en: "It looks great. I'm having my hall painted on Monday.", te: "చాలా బాగుంది. నేను సోమవారం మా హాల్‌కి పెయింట్ వేయిస్తున్నాను." },
      { speaker: { en: "Narayana", te: "నారాయణ" }, voice: "b", en: "Who is doing it? Jyothi's team did mine, and they were very neat.", te: "ఎవరు వేస్తున్నారు? మా ఇంటికి జ్యోతి గారి టీమ్ వేశారు, చాలా నీట్‌గా చేశారు." },
      { speaker: { en: "Padma", te: "పద్మ" }, voice: "a", en: "Can you give me her number? The man I called wants too much.", te: "ఆవిడ నంబర్ ఇస్తారా? నేను పిలిచిన ఆయన మరీ ఎక్కువ అడుగుతున్నారు." },
      { speaker: { en: "Narayana", te: "నారాయణ" }, voice: "b", en: "Sure. Get a quote from her first. She doesn't charge for the visit.", te: "తప్పకుండా. ముందు ఆవిడ దగ్గర కొటేషన్ తీసుకోండి. చూడటానికి వస్తే డబ్బులు తీసుకోరు." },
      { speaker: { en: "Padma", te: "పద్మ" }, voice: "a", en: "Thank you! I also need to get my glasses repaired. The frame is loose.", te: "థాంక్స్! నా కళ్ళజోడు కూడా రిపేర్ చేయించాలి. ఫ్రేమ్ లూజ్ అయింది." },
      { speaker: { en: "Narayana", te: "నారాయణ" }, voice: "b", en: "Go to Mohan Opticals near the bus stand. I got mine fixed there in ten minutes.", te: "బస్ స్టాండ్ దగ్గర మోహన్ ఆప్టికల్స్‌కి వెళ్ళండి. నాది అక్కడ పది నిమిషాల్లో రిపేర్ చేయించాను." },
      { speaker: { en: "Padma", te: "పద్మ" }, voice: "a", en: "Ten minutes? That's wonderful. Did he charge you much?", te: "పది నిమిషాలా? భలే. ఎక్కువ తీసుకున్నారా?" },
      { speaker: { en: "Narayana", te: "నారాయణ" }, voice: "b", en: "Nothing at all. He only tightened a small screw.", te: "ఏమీ తీసుకోలేదు. ఒక చిన్న స్క్రూ బిగించారు, అంతే." },
    ],
    questions: [
      {
        prompt: { en: "What are they talking about?", te: "వీళ్ళు దేని గురించి మాట్లాడుకుంటున్నారు?" },
        options: ["Getting jobs done before Ugadi", "Buying a new house", "A trip for Ugadi"],
        answer: 0,
      },
      {
        prompt: { en: "Who painted Narayana's house?", te: "నారాయణ గారి ఇంటికి ఎవరు పెయింట్ వేశారు?" },
        options: ["Jyothi's team", "Narayana himself", "The man Padma called"],
        answer: 0,
      },
      {
        prompt: { en: "When is Padma having her hall painted?", te: "పద్మ గారు హాల్‌కి ఎప్పుడు పెయింట్ వేయిస్తున్నారు?" },
        options: ["On Monday", "On Friday", "After Ugadi"],
        answer: 0,
      },
      {
        prompt: { en: "How much did Narayana pay to get his glasses fixed?", te: "కళ్ళజోడు రిపేర్‌కి నారాయణ గారు ఎంత ఇచ్చారు?" },
        options: ["Nothing", "100 rupees", "Ten rupees"],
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
        en: "A neighbour asks: You didn't have the fans cleaned, did you? You didn't, but you will tomorrow.",
        te: "పక్కింటివారు You didn't have the fans cleaned, did you? అని అడిగారు. మీరు చేయించలేదు, కానీ రేపు చేయిస్తారు.",
      },
      expected: ["No, I didn't. I'll get them cleaned tomorrow.", "No, I didn't.", "No, not yet. I'll have them cleaned tomorrow."],
      options: ["No, I didn't. I'll get them cleaned tomorrow.", "Yes, I didn't. I'll get them cleaned tomorrow.", "No, I didn't. I'll get cleaned them tomorrow."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "he-she-s",
      situation: {
        en: "A friend needs a painter. Suggest Jyothi, and say she does very neat work.",
        te: "మీ స్నేహితుల్లో ఒకరికి పెయింటర్ కావాలి. జ్యోతి గారిని సూచించి, ఆవిడ చాలా నీట్‌గా పని చేస్తారని చెప్పండి.",
      },
      expected: ["Call Jyothi. She does very neat work.", "Try Jyothi. She does very neat work.", "Jyothi does very neat work."],
      options: ["Call Jyothi. She does very neat work.", "Call Jyothi. She do very neat work.", "Call Jyothi. She does very neat works."],
      answer: 0,
    },
    {
      id: "s3",
      type: "situation",
      fixIt: "preposition",
      situation: {
        en: "The optician says your glasses will be ready at four. Tell your friend you'll collect them then.",
        te: "మీ కళ్ళజోడు నాలుగింటికి రెడీ అవుతుందని ఆప్టీషియన్ చెప్పారు. అప్పుడు తీసుకుంటానని స్నేహితులకి చెప్పండి.",
      },
      expected: ["I'll collect my glasses at four.", "I'll collect them at four.", "My glasses will be ready at four."],
      options: ["I'll collect my glasses at four.", "I'll collect my glasses on four.", "I'll collect my glass at four."],
      answer: 0,
    },
  ],
  roleplays: [
    {
      id: "r1",
      type: "roleplay",
      title: { en: "Booking the painter", te: "పెయింటర్‌ని మాట్లాడుకోవడం" },
      scene: {
        en: "Ugadi is two weeks away. You call Jyothi, the painter your neighbour suggested, about your hall and fans.",
        te: "ఉగాదికి ఇంకా రెండు వారాలు ఉంది. పక్కింటివారు చెప్పిన పెయింటర్ జ్యోతి గారికి మీ హాల్, ఫ్యాన్ల గురించి ఫోన్ చేశారు.",
      },
      partner: { en: "Jyothi (painter)", te: "జ్యోతి (పెయింటర్)" },
      voice: "a",
      skills: [
        { id: "done", label: { en: "Arranging a job", te: "పని ఏర్పాటు చేయడం" } },
        { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
      ],
      turns: [
        {
          partner: "Hello, Jyothi Painters. How can I help you?",
          te: "హలో, జ్యోతి పెయింటర్స్. చెప్పండి, ఏం కావాలి?",
          hint: { en: "Greet her. Say a neighbour gave you her number, and you want your hall painted.", te: "నమస్కారం చెప్పండి. పక్కింటివారు నంబర్ ఇచ్చారని, మీ హాల్‌కి పెయింట్ వేయించాలని చెప్పండి." },
          replies: [
            { say: "Good morning. My neighbour gave me your number. I'd like to have my hall painted.", good: true, skill: "done" },
            { say: "Good morning. My neighbour gave me your number. I want to paint my hall from you.", good: false, skill: "done" },
          ],
        },
        {
          partner: "Sure. When do you want it done?",
          te: "సరేనండీ. ఎప్పుడు చేయించాలి?",
          hint: { en: "Say before Ugadi, next week if possible.", te: "ఉగాది ముందు, వీలైతే వచ్చే వారం అని చెప్పండి." },
          replies: [
            { say: "Before Ugadi, please. Next week, if possible.", good: true, skill: "done" },
            { say: "Before Ugadi, please. In next week, if possible.", good: false, skill: "done", fixIt: "preposition" },
          ],
        },
        {
          partner: "I can start on Monday. Do you want the fans cleaned too? We do that as well.",
          te: "సోమవారం మొదలుపెడతాను. ఫ్యాన్లు కూడా శుభ్రం చేయాలా? అది కూడా చేస్తాం.",
          hint: { en: "Say yes, and ask how much it will cost to get both done.", te: "అవును అని చెప్పి, రెండూ చేయించడానికి ఎంత అవుతుందో అడగండి." },
          replies: [
            { say: "Yes, please. How much will it cost to get both done?", good: true, skill: "done" },
            {
              say: "Yes, but don't charge too much. Painters always cheat.",
              good: false,
              skill: "polite",
              react: { en: "Please don't say that. I'll give you a fair quote.", te: "అలా అనకండి. మీకు న్యాయమైన కొటేషనే ఇస్తాను." },
            },
          ],
        },
        {
          partner: "About 8,000 rupees for the hall and 500 for the fans. I'll come and give you an exact quote.",
          te: "హాల్‌కి సుమారు 8,000 రూపాయలు, ఫ్యాన్లకి 500. నేను వచ్చి చూసి సరైన కొటేషన్ ఇస్తాను.",
          hint: { en: "Say that sounds fair, and ask her politely to come this evening.", te: "అది న్యాయంగానే ఉందని చెప్పి, ఈ రోజు సాయంత్రం రమ్మని మర్యాదగా అడగండి." },
          replies: [
            { say: "That sounds fair. Could you come this evening to see the hall?", good: true, skill: "polite" },
            { say: "That sounds fair. You could come this evening to see the hall?", good: false, skill: "polite", fixIt: "question" },
          ],
        },
        {
          partner: "Yes, I'll come at six. Please move the small things out of the hall before Monday.",
          te: "అలాగే, ఆరింటికి వస్తాను. సోమవారం లోపు హాల్‌లో చిన్న చిన్న వస్తువులు బయటికి తీసి పెట్టండి.",
          hint: { en: "Agree, thank her, and say goodbye.", te: "ఒప్పుకుని, థాంక్స్ చెప్పి, బై చెప్పండి." },
          replies: [
            { say: "Sure, I'll do that. Thank you. See you at six.", good: true, skill: "polite" },
            { say: "Sure, I'll do that. Thank you. See you evening six.", good: false, skill: "polite" },
          ],
        },
      ],
    },
    {
      id: "r2",
      type: "roleplay",
      title: { en: "Collecting your glasses", te: "కళ్ళజోడు తీసుకోవడం" },
      scene: {
        en: "You left your glasses at Mohan Opticals on Tuesday to get the frame fixed. Now you have come to collect them.",
        te: "ఫ్రేమ్ రిపేర్ కోసం మంగళవారం మోహన్ ఆప్టికల్స్‌లో కళ్ళజోడు ఇచ్చారు. ఇప్పుడు తీసుకోవడానికి వచ్చారు.",
      },
      partner: { en: "Mohan (optician)", te: "మోహన్ (ఆప్టీషియన్)" },
      voice: "b",
      skills: [
        { id: "done", label: { en: "Collecting a repair", te: "రిపేర్ అయినది తీసుకోవడం" } },
        { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
      ],
      turns: [
        {
          partner: "Good afternoon. Have you come for your glasses?",
          te: "గుడ్ ఆఫ్టర్‌నూన్. కళ్ళజోడు కోసం వచ్చారా?",
          hint: { en: "Say yes, and say you left them here on Tuesday to get the frame fixed.", te: "అవును అని చెప్పి, ఫ్రేమ్ రిపేర్ కోసం మంగళవారం ఇక్కడ ఇచ్చారని చెప్పండి." },
          replies: [
            { say: "Yes. I left them here on Tuesday to get the frame fixed.", good: true, skill: "done" },
            { say: "Yes. I left them here on Tuesday to get the frame fix.", good: false, skill: "done" },
          ],
        },
        {
          partner: "Here they are. I've tightened the screws and changed the nose pads.",
          te: "ఇదిగోండి. స్క్రూలు బిగించి, ముక్కు దగ్గర ప్యాడ్లు మార్చాను.",
          hint: { en: "Thank him, and ask if they have been cleaned too.", te: "థాంక్స్ చెప్పి, అవి శుభ్రం కూడా చేశారా అని అడగండి." },
          replies: [
            { say: "Thank you. Have they been cleaned too?", good: true, skill: "done" },
            { say: "Thank you. They have been cleaned too?", good: false, skill: "done", fixIt: "question" },
          ],
        },
        {
          partner: "Yes, they have. Please try them on.",
          te: "అవునండీ, చేశాను. ఒకసారి పెట్టుకుని చూడండి.",
          hint: { en: "Say they fit well now, and ask how much you need to pay.", te: "ఇప్పుడు సరిగ్గా సరిపోయాయని చెప్పి, ఎంత ఇవ్వాలో అడగండి." },
          replies: [
            { say: "They fit well now. How much do I need to pay?", good: true, skill: "done" },
            { say: "They fits well now. How much do I need to pay?", good: false, skill: "done", fixIt: "he-she-s" },
          ],
        },
        {
          partner: "Only 150 rupees. Would you like to get your eyes tested too? It's free this week.",
          te: "150 రూపాయలే. కళ్ళు కూడా టెస్ట్ చేయించుకుంటారా? ఈ వారం ఫ్రీ.",
          hint: { en: "Say not today, because you have to collect your kurta from the tailor.", te: "ఈ రోజు కాదని, టైలర్ దగ్గర కుర్తా తీసుకోవాలని చెప్పండి." },
          replies: [
            { say: "Not today, thank you. I have to collect my kurta from the tailor.", good: true, skill: "polite" },
            {
              say: "Free? Then you must be making money some other way.",
              good: false,
              skill: "polite",
              react: { en: "No, no! It's just a free eye camp for senior citizens this week.", te: "అయ్యో, అదేం లేదండీ! ఈ వారం సీనియర్ సిటిజన్లకి ఫ్రీ ఐ క్యాంప్, అంతే." },
            },
          ],
        },
        {
          partner: "No problem. Come any day this week, before six.",
          te: "పర్వాలేదు. ఈ వారంలో ఏ రోజైనా ఆరింటి లోపు రండి.",
          hint: { en: "Say you'll come on Friday, and say goodbye.", te: "శుక్రవారం వస్తానని చెప్పి, బై చెప్పండి." },
          replies: [
            { say: "Then I'll come on Friday. Thank you. Goodbye!", good: true, skill: "polite" },
            { say: "Then I'll come in Friday. Thank you. Goodbye!", good: false, skill: "polite", fixIt: "preposition" },
          ],
        },
      ],
    },
  ],
};
