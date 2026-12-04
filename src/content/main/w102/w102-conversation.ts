import type { ConversationDay } from "../../types";

/** Week 102, Day 6 (CURRICULUM §6): Conversation Day — the residents' meeting: a one-minute talk about the water supply, and a few words of thanks to a retiring watchman. */
export const day: ConversationDay = {
  id: "w102-conversation",
  kind: "conversation",
  title: { en: "The Residents' Meeting", te: "రెసిడెంట్స్ మీటింగ్" },
  summary: {
    en: "Use the whole week: speak for one minute about the water supply at the residents' meeting, and say a few words of thanks to a retiring watchman.",
    te: "ఈ వారం నేర్చుకున్నదంతా వాడండి: రెసిడెంట్స్ మీటింగ్‌లో నీళ్ళ సరఫరా గురించి ఒక నిమిషం మాట్లాడండి, రిటైర్ అవుతున్న వాచ్‌మన్‌కి రెండు మాటలు థాంక్స్ చెప్పండి.",
  },
  topics: ["neighbours", "people", "home"],
  dialogue: {
    id: "d1",
    type: "dialogue",
    title: { en: "One minute on the water supply", te: "నీళ్ళ సరఫరా మీద ఒక నిమిషం" },
    lines: [
      { speaker: { en: "Narayana", te: "నారాయణ" }, voice: "b", en: "Good evening, everyone. Next on the agenda is the water supply. Swapna, please go ahead.", te: "అందరికీ నమస్కారం. agenda లో తర్వాతి విషయం నీళ్ళ సరఫరా. స్వప్న గారూ, చెప్పండి." },
      { speaker: { en: "Swapna", te: "స్వప్న" }, voice: "a", en: "Thank you. Good evening, everyone. I have three points about our water supply.", te: "థాంక్స్. అందరికీ నమస్కారం. మన నీళ్ళ సరఫరా గురించి నాకు మూడు పాయింట్లు ఉన్నాయి." },
      { speaker: { en: "Narayana", te: "నారాయణ" }, voice: "b", en: "Please go on. Each speaker has about one minute.", te: "చెప్పండి. ఒక్కొక్కరికి దాదాపు ఒక నిమిషం ఉంది." },
      { speaker: { en: "Swapna", te: "స్వప్న" }, voice: "a", en: "First, the water comes at five in the morning. That's too early for many elders.", te: "మొదట, నీళ్ళు పొద్దున ఐదింటికి వస్తున్నాయి. చాలా మంది పెద్దవాళ్ళకి అది మరీ పొద్దున్నే." },
      { speaker: { en: "Narayana", te: "నారాయణ" }, voice: "b", en: "That's true. What's your second point?", te: "నిజమే. మీ రెండో పాయింట్ ఏంటి?" },
      { speaker: { en: "Swapna", te: "స్వప్న" }, voice: "a", en: "Also, the tank on Block B is leaking. This means we lose water every day.", te: "అలాగే, Block B మీద ట్యాంక్ లీక్ అవుతోంది. అంటే రోజూ నీళ్ళు వృథా అవుతున్నాయి." },
      { speaker: { en: "Narayana", te: "నారాయణ" }, voice: "b", en: "I see. And your last point?", te: "అలాగా. మీ చివరి పాయింట్?" },
      { speaker: { en: "Swapna", te: "స్వప్న" }, voice: "a", en: "Finally, we need a fixed time, such as six to eight in the morning.", te: "చివరగా, పొద్దున ఆరు నుంచి ఎనిమిది లాంటి ఒక నిర్ణీత టైమ్ కావాలి." },
      { speaker: { en: "Narayana", te: "నారాయణ" }, voice: "b", en: "Good. Can you sum it up for us?", te: "బాగుంది. మొత్తం క్లుప్తంగా చెప్తారా?" },
      { speaker: { en: "Swapna", te: "స్వప్న" }, voice: "a", en: "To sum up, a fixed time and a repaired tank will help us all. Thank you.", te: "మొత్తం మీద, ఒక నిర్ణీత టైమ్, రిపేర్ అయిన ట్యాంక్ ఉంటే మనందరికీ మేలు. థాంక్స్." },
    ],
    questions: [
      {
        prompt: { en: "What is Swapna talking about?", te: "స్వప్న గారు దేని గురించి మాట్లాడుతున్నారు?" },
        options: ["The water supply in the colony", "A new bench for the park", "The colony's festival"],
        answer: 0,
      },
      {
        prompt: { en: "What time does the water come now?", te: "ఇప్పుడు నీళ్ళు ఎన్నింటికి వస్తున్నాయి?" },
        options: ["At five in the morning", "At six in the evening", "At eight in the morning"],
        answer: 0,
      },
      {
        prompt: { en: "What is wrong with the tank on Block B?", te: "Block B మీద ట్యాంక్‌కి ఏమైంది?" },
        options: ["It is leaking.", "It is empty.", "It is too small."],
        answer: 0,
      },
      {
        prompt: { en: "What time does Swapna want for the water?", te: "నీళ్ళకి స్వప్న గారు ఏ టైమ్ కావాలంటున్నారు?" },
        options: ["Six to eight in the morning", "Five to six in the morning", "Six to eight in the evening"],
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
        en: "A neighbour has just finished a talk about new lights. Ask her politely about the cost.",
        te: "పక్కింటావిడ ఇప్పుడే కొత్త లైట్ల గురించి మాట్లాడారు. ఖర్చు ఎంతో ఆవిడని మర్యాదగా అడగండి.",
      },
      expected: ["How much will it cost?", "Could you tell us how much it will cost?", "Do you know how much it will cost?"],
      options: ["How much will it cost?", "How much it will cost?", "How much it is costing?"],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "negative-answer",
      situation: {
        en: "The president asks: You aren't ready to speak yet, are you? You are ready.",
        te: "ప్రెసిడెంట్ గారు You aren't ready to speak yet, are you? అని అడిగారు. మీరు సిద్ధంగా ఉన్నారు.",
      },
      expected: ["Yes, I am. Shall I start?", "Yes, I am.", "Yes, I'm ready now."],
      options: ["Yes, I am. Shall I start?", "No, I am. Shall I start?", "Yes, I'm not. Shall I start?"],
      answer: 0,
    },
    {
      id: "s3",
      type: "situation",
      fixIt: "plural",
      situation: {
        en: "Tell the meeting you have two points about the water supply.",
        te: "నీళ్ళ సరఫరా గురించి మీకు రెండు పాయింట్లు ఉన్నాయని మీటింగ్‌లో చెప్పండి.",
      },
      expected: ["I have two points about the water supply.", "I'd like to make two points about the water supply.", "I have two points to make."],
      options: ["I have two points about the water supply.", "I have two point about the water supply.", "I am having two points about the water supply."],
      answer: 0,
    },
  ],
  roleplays: [
    {
      id: "r1",
      type: "roleplay",
      title: { en: "One minute about the water", te: "నీళ్ళ గురించి ఒక నిమిషం" },
      scene: {
        en: "At the residents' meeting, Salma, the president, gives you one minute to speak about the water supply.",
        te: "రెసిడెంట్స్ మీటింగ్‌లో ప్రెసిడెంట్ సల్మా గారు నీళ్ళ సరఫరా గురించి మాట్లాడటానికి మీకు ఒక నిమిషం ఇచ్చారు.",
      },
      partner: { en: "Salma (the association president)", te: "సల్మా (అసోసియేషన్ ప్రెసిడెంట్)" },
      skills: [
        { id: "talk", label: { en: "Speaking for one minute", te: "ఒక నిమిషం మాట్లాడటం" } },
        { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
      ],
      turns: [
        {
          partner: "Good evening. You wanted to speak about the water supply?",
          te: "నమస్కారం. నీళ్ళ సరఫరా గురించి మాట్లాడాలనుకున్నారు కదా?",
          hint: { en: "Say yes, greet everyone, and say how many points you have.", te: "అవును అని, అందరినీ పలకరించి, మీకు ఎన్ని పాయింట్లు ఉన్నాయో చెప్పండి." },
          replies: [
            { say: "Yes. Good evening, everyone. I have two points about the water.", good: true, skill: "talk" },
            { say: "Yes. Respected madam, respected elders, I am having two points.", good: false, skill: "talk", fixIt: "indian-english" },
          ],
        },
        {
          partner: "Please go ahead. What is your first point?",
          te: "చెప్పండి. మీ మొదటి పాయింట్ ఏంటి?",
          hint: { en: "Say the water comes too early, at five in the morning.", te: "నీళ్ళు మరీ పొద్దున్నే, ఐదింటికి వస్తున్నాయని చెప్పండి." },
          replies: [
            { say: "First, the water comes at five in the morning. That's too early for elders.", good: true, skill: "talk" },
            { say: "First, the water come at five in the morning. That's too early for elders.", good: false, skill: "talk", fixIt: "he-she-s" },
          ],
        },
        {
          partner: "Hmm. Can you give us an example?",
          te: "హ్మ్. ఒక ఉదాహరణ చెప్తారా?",
          hint: { en: "Give a real example about a neighbour who got no water last week.", te: "పోయిన వారం నీళ్ళు దొరకని ఒక పక్కింటివాళ్ళ గురించి నిజమైన ఉదాహరణ చెప్పండి." },
          replies: [
            { say: "For example, my neighbour Kamala couldn't fill her pots last week.", good: true, skill: "talk" },
            {
              say: "An example? Everyone knows this. Why are you asking?",
              good: false,
              skill: "polite",
              react: { en: "I'm asking so the water board will listen to us.", te: "water board వాళ్ళు మన మాట వినాలని అడుగుతున్నానండీ." },
            },
          ],
        },
        {
          partner: "I see. And your second point?",
          te: "అలాగా. మీ రెండో పాయింట్?",
          hint: { en: "Say you would like a fixed time, like six to eight in the morning.", te: "పొద్దున ఆరు నుంచి ఎనిమిది లాంటి ఒక నిర్ణీత టైమ్ కావాలని చెప్పండి." },
          replies: [
            { say: "Also, we'd like a fixed time, such as six to eight in the morning.", good: true, skill: "talk" },
            { say: "Also, we'd like a fixed time, such as six to eight on the morning.", good: false, skill: "talk", fixIt: "preposition" },
          ],
        },
        {
          partner: "Thank you. Anything else before we move on?",
          te: "థాంక్స్. తర్వాతి విషయానికి వెళ్ళే ముందు ఇంకేమైనా?",
          hint: { en: "Sum up in one sentence, and thank everyone for listening.", te: "ఒక్క వాక్యంలో మొత్తం చెప్పి, విన్నందుకు అందరికీ థాంక్స్ చెప్పండి." },
          replies: [
            { say: "To sum up, a fixed time will help everyone. Thank you for listening.", good: true, skill: "talk" },
            { say: "To sum up, fixed time will help everyone. Thank you for listening.", good: false, skill: "talk", fixIt: "article" },
          ],
        },
      ],
    },
    {
      id: "r2",
      type: "roleplay",
      title: { en: "A few words for the watchman", te: "వాచ్‌మన్ కోసం రెండు మాటలు" },
      scene: {
        en: "Raju, the colony watchman, retires today. At the small farewell, you are asked to say a few words. Raju stands next to you.",
        te: "కాలనీ వాచ్‌మన్ రాజు గారు ఈ రోజు రిటైర్ అవుతున్నారు. చిన్న వీడ్కోలు సభలో మిమ్మల్ని రెండు మాటలు చెప్పమన్నారు. రాజు గారు మీ పక్కనే ఉన్నారు.",
      },
      partner: { en: "Raju (the retiring watchman)", te: "రాజు (రిటైర్ అవుతున్న వాచ్‌మన్)" },
      voice: "b",
      skills: [
        { id: "talk", label: { en: "A short talk of thanks", te: "థాంక్స్ చెప్పే చిన్న ప్రసంగం" } },
        { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
      ],
      turns: [
        {
          partner: "Namaste. They say you will speak about me today?",
          te: "నమస్తే. ఈ రోజు మీరు నా గురించి మాట్లాడతారని చెప్పారు?",
          hint: { en: "Say yes, and say you'd like to say a few words of thanks.", te: "అవును అని, రెండు మాటలు థాంక్స్ చెప్పాలనుకుంటున్నానని చెప్పండి." },
          replies: [
            { say: "Yes. I'd like to say a few words of thanks.", good: true, skill: "talk" },
            { say: "Yes. I will tell a few words about you.", good: false, skill: "talk" },
          ],
        },
        {
          partner: "Thank you. I'm a little shy, but please go ahead.",
          te: "థాంక్స్. నాకు కొంచెం సిగ్గుగా ఉంది, కానీ చెప్పండి.",
          hint: { en: "Greet everyone, and say how long he has looked after the colony: fifteen years.", te: "అందరినీ పలకరించి, ఆయన ఎన్నేళ్ళుగా కాలనీని చూసుకుంటున్నారో చెప్పండి: పదిహేనేళ్ళు." },
          replies: [
            { say: "Good evening, everyone. Raju has looked after our colony for fifteen years.", good: true, skill: "talk" },
            { say: "Good evening, everyone. Raju is looking after our colony since fifteen years.", good: false, skill: "talk", fixIt: "duration" },
          ],
        },
        {
          partner: "Fifteen years! Time goes so fast.",
          te: "పదిహేనేళ్ళు! టైమ్ ఎంత త్వరగా గడిచిపోయింది.",
          hint: { en: "Give one example of his help: one night he took you to the hospital.", te: "ఆయన సహాయానికి ఒక ఉదాహరణ చెప్పండి: ఒక రాత్రి మిమ్మల్ని హాస్పిటల్‌కి తీసుకెళ్ళారు." },
          replies: [
            { say: "For example, one night he took me to the hospital when I was ill.", good: true, skill: "talk" },
            {
              say: "For example, he slept on duty only a few times!",
              good: false,
              skill: "polite",
              react: { en: "Ha! That's not a nice thing to say today.", te: "హా! ఈ రోజు అలా అనడం బాగోలేదండీ." },
            },
          ],
        },
        {
          partner: "Oh, I remember that night. You were very sick.",
          te: "ఓ, ఆ రాత్రి నాకు గుర్తుంది. మీకు చాలా ఒంట్లో బాలేదు.",
          hint: { en: "Sum up: say you will all miss him, and wish him a happy retirement.", te: "మొత్తం చెప్పండి: అందరం ఆయన్ని మిస్ అవుతామని, రిటైర్మెంట్ సంతోషంగా సాగాలని." },
          replies: [
            { say: "To sum up, we will all miss you. We wish you a happy retirement.", good: true, skill: "talk" },
            { say: "To sum up, we will all miss you. We wish you happy retirement.", good: false, skill: "talk", fixIt: "article" },
          ],
        },
        {
          partner: "Thank you, everyone. I will never forget this colony.",
          te: "అందరికీ థాంక్స్. ఈ కాలనీని ఎప్పటికీ మర్చిపోను.",
          hint: { en: "Ask everyone to clap for him.", te: "ఆయన కోసం చప్పట్లు కొట్టమని అందరినీ అడగండి." },
          replies: [
            { say: "Let's all give Raju a big round of applause.", good: true, skill: "talk" },
            { say: "Let's all giving Raju a big round of applause.", good: false, skill: "talk" },
          ],
        },
      ],
    },
  ],
};
