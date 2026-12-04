import type { ConversationDay } from "../../types";

/** Week 109, Day 6 (CURRICULUM §6): Conversation Day — meeting at the station: guiding a visiting friend by phone to the exit, and planning a long road trip with a driver. */
export const day: ConversationDay = {
  id: "w109-conversation",
  kind: "conversation",
  title: { en: "Meeting at the Station", te: "స్టేషన్‌లో కలవడం" },
  summary: {
    en: "Use the whole week: plan a pickup at the station, guide a friend by phone to where you'll be waiting, and plan a road trip with a driver.",
    te: "ఈ వారం నేర్చుకున్నదంతా వాడండి: స్టేషన్‌లో ఎక్కడ కలవాలో ప్లాన్ చేయండి, మీరు ఎదురుచూస్తున్న చోటుకి స్నేహితులని ఫోన్‌లో దారి చూపించండి, డ్రైవర్‌తో road trip ప్లాన్ చేయండి.",
  },
  topics: ["travel", "transport", "phone"],
  dialogue: {
    id: "d1",
    type: "dialogue",
    title: { en: "A call the night before", te: "ముందు రోజు రాత్రి ఒక ఫోన్" },
    lines: [
      { speaker: { en: "Radha", te: "రాధ" }, voice: "a", en: "Hello, Mohan! Are you on the train now?", te: "హలో, మోహన్ గారూ! ఇప్పుడు train లో ఉన్నారా?" },
      { speaker: { en: "Mohan", te: "మోహన్" }, voice: "b", en: "Yes, it just left Chennai. I'll be reaching Vijayawada at six tomorrow morning.", te: "అవును, ఇప్పుడే చెన్నై నుంచి బయలుదేరింది. రేపు పొద్దున ఆరింటికి విజయవాడ చేరుకుంటాను." },
      { speaker: { en: "Radha", te: "రాధ" }, voice: "a", en: "Good. I'll be waiting for you outside, near the main exit.", te: "మంచిది. నేను బయట, మెయిన్ exit దగ్గర మీ కోసం ఎదురుచూస్తూ ఉంటాను." },
      { speaker: { en: "Mohan", te: "మోహన్" }, voice: "b", en: "There are two exits, aren't there? Which one?", te: "రెండు exits ఉన్నాయి కదా? ఏది?" },
      { speaker: { en: "Radha", te: "రాధ" }, voice: "a", en: "The one on the Platform 1 side. Take the foot overbridge and follow the Exit signs.", te: "Platform 1 వైపు ఉన్నది. foot overbridge ఎక్కి, Exit బోర్డులు చూస్తూ రండి." },
      { speaker: { en: "Mohan", te: "మోహన్" }, voice: "b", en: "Okay. But how will I find you in the crowd?", te: "సరే. కానీ ఆ రద్దీలో మిమ్మల్ని ఎలా కనిపెట్టాలి?" },
      { speaker: { en: "Radha", te: "రాధ" }, voice: "a", en: "I'll be wearing a green saree, and I'll be standing near the auto stand.", te: "నేను ఆకుపచ్చ చీర కట్టుకుని, auto stand దగ్గర నిలబడి ఉంటాను." },
      { speaker: { en: "Mohan", te: "మోహన్" }, voice: "b", en: "Great. If the train is late, I'll call you.", te: "బాగుంది. train ఆలస్యమైతే మీకు ఫోన్ చేస్తాను." },
      { speaker: { en: "Radha", te: "రాధ" }, voice: "a", en: "Don't worry, I'll check the train status myself. Sleep well!", te: "కంగారు పడకండి, train status నేనే చూసుకుంటాను. బాగా నిద్రపోండి!" },
      { speaker: { en: "Mohan", te: "మోహన్" }, voice: "b", en: "Thank you. This time tomorrow, I'll be drinking your filter coffee!", te: "థాంక్స్. రేపు ఈ టైమ్‌కి మీ ఇంట్లో filter coffee తాగుతూ ఉంటాను!" },
    ],
    questions: [
      {
        prompt: { en: "What are they talking about?", te: "వీళ్ళు దేని గురించి మాట్లాడుకుంటున్నారు?" },
        options: ["Meeting at the station tomorrow", "Buying train tickets", "A trip to Chennai next week"],
        answer: 0,
      },
      {
        prompt: { en: "What time will Mohan reach Vijayawada?", te: "మోహన్ గారు విజయవాడ ఎన్నింటికి చేరుకుంటారు?" },
        options: ["At six in the morning", "At six in the evening", "At nine in the morning"],
        answer: 0,
      },
      {
        prompt: { en: "Where will Radha be standing?", te: "రాధ గారు ఎక్కడ నిలబడి ఉంటారు?" },
        options: ["Near the auto stand", "On Platform 1", "Near the ticket counter"],
        answer: 0,
      },
      {
        prompt: { en: "What will Mohan do if the train is late?", te: "train ఆలస్యమైతే మోహన్ గారు ఏం చేస్తారు?" },
        options: ["He will call Radha.", "He will take an auto.", "He will wait on the platform."],
        answer: 0,
      },
    ],
  },
  situations: [
    {
      id: "s1",
      type: "situation",
      fixIt: "state-ing",
      situation: {
        en: "A friend asks if you'll know the platform number before the train comes. Say yes, you'll know it by six.",
        te: "train వచ్చే ముందే platform నంబర్ తెలుస్తుందా అని ఒక స్నేహితులు అడిగారు. అవును, ఆరింటికల్లా తెలుస్తుందని చెప్పండి.",
      },
      expected: ["Yes, I'll know it by six.", "Yes, I'll know the platform number by six.", "Yes, by six I'll know it."],
      options: ["Yes, I'll know it by six.", "Yes, I'll be knowing it by six.", "Yes, I knowing it by six."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "he-she-s",
      situation: {
        en: "Your visitor asks when the train gets in. The timetable says ten past seven. Tell him.",
        te: "train ఎప్పుడు వస్తుందని మీ దగ్గరికి వస్తున్న అతిథి అడిగారు. timetable లో ఏడు పది అని ఉంది. ఆయనకి చెప్పండి.",
      },
      expected: ["It reaches at ten past seven.", "The train reaches at ten past seven.", "It arrives at ten past seven."],
      options: ["It reaches at ten past seven.", "It reach at ten past seven.", "It reaching at ten past seven."],
      answer: 0,
    },
    {
      id: "s3",
      type: "situation",
      fixIt: "preposition",
      situation: {
        en: "Ask your driver, Kumar, what time he'll get to your house tomorrow.",
        te: "రేపు మీ ఇంటికి ఎన్నింటికి వస్తారో మీ డ్రైవర్ కుమార్ గారిని అడగండి.",
      },
      expected: [
        "What time will you reach my house tomorrow?",
        "What time will you be reaching my house tomorrow?",
        "When will you reach my house tomorrow?",
      ],
      options: [
        "What time will you reach my house tomorrow?",
        "What time will you reach to my house tomorrow?",
        "What time you will reach my house tomorrow?",
      ],
      answer: 0,
    },
  ],
  roleplays: [
    {
      id: "r1",
      type: "roleplay",
      title: { en: "Guiding a friend to the exit", te: "స్నేహితులకి exit దారి చూపించడం" },
      scene: {
        en: "Your friend David is visiting Visakhapatnam. His train has just come in. You are waiting outside and he calls you.",
        te: "మీ స్నేహితుడు డేవిడ్ గారు విశాఖపట్నం వస్తున్నారు. ఆయన train ఇప్పుడే వచ్చింది. మీరు బయట ఎదురుచూస్తున్నారు, ఆయన ఫోన్ చేశారు.",
      },
      partner: { en: "David (a friend)", te: "డేవిడ్ (స్నేహితుడు)" },
      voice: "b",
      skills: [
        { id: "guide", label: { en: "Guiding and saying where you'll be", te: "దారి చెప్పడం, మీరు ఎక్కడ ఉంటారో చెప్పడం" } },
        { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
      ],
      turns: [
        {
          partner: "Hello! The train has just stopped. I'm on Platform 4.",
          te: "హలో! train ఇప్పుడే ఆగింది. నేను Platform 4 లో ఉన్నాను.",
          hint: { en: "Welcome him, and say where you'll be waiting.", te: "ఆయనకి స్వాగతం చెప్పి, మీరు ఎక్కడ ఎదురుచూస్తూ ఉంటారో చెప్పండి." },
          replies: [
            { say: "Welcome to Vizag, David! I'll be waiting at the main exit.", good: true, skill: "guide" },
            { say: "Welcome to Vizag, David! I'll be waiting at main exit.", good: false, skill: "guide", fixIt: "article" },
          ],
        },
        {
          partner: "Okay. How do I get there from Platform 4?",
          te: "సరే. Platform 4 నుంచి అక్కడికి ఎలా రావాలి?",
          hint: { en: "Tell him which way to walk to the exit.", te: "exit కి ఎటు నడవాలో చెప్పండి." },
          replies: [
            { say: "Take the foot overbridge and follow the Exit signs.", good: true, skill: "guide" },
            {
              say: "Just ask somebody. I can't explain on the phone.",
              good: false,
              skill: "polite",
              react: { en: "Oh. Okay, I'll ask a porter, then.", te: "ఓ. సరే, అయితే ఎవరైనా porter ని అడుగుతాను." },
            },
          ],
        },
        {
          partner: "I'm on the bridge now. There's a big crowd. How will I find you?",
          te: "ఇప్పుడు bridge మీద ఉన్నాను. చాలా రద్దీగా ఉంది. మిమ్మల్ని ఎలా కనిపెట్టాలి?",
          hint: { en: "Say what you'll be wearing, and where exactly you'll be standing.", te: "మీరు ఏం వేసుకుని ఉంటారో, సరిగ్గా ఎక్కడ నిలబడి ఉంటారో చెప్పండి." },
          replies: [
            { say: "I'll be wearing a yellow shirt. I'll be standing near the bookstall.", good: true, skill: "guide" },
            { say: "I'll be wearing a yellow shirt. I'll be stand near the bookstall.", good: false, skill: "guide" },
          ],
        },
        {
          partner: "Ah, I can see a yellow shirt! Are you waving?",
          te: "ఆ, ఒక పసుపు షర్ట్ కనిపిస్తోంది! మీరు చేయి ఊపుతున్నారా?",
          hint: { en: "Say yes, and tell him to come straight down the steps.", te: "అవును అని చెప్పి, మెట్లు దిగి నేరుగా రమ్మని చెప్పండి." },
          replies: [
            { say: "Yes, that's me! Come straight down the steps.", good: true, skill: "guide" },
            { say: "Yes, that's me! Come down straight the steps.", good: false, skill: "guide" },
          ],
        },
        {
          partner: "There you are! It's so good to see you again.",
          te: "అదిగో మీరు! మళ్ళీ మిమ్మల్ని చూడటం చాలా సంతోషంగా ఉంది.",
          hint: { en: "Say you're happy to see him too, and offer to carry a bag.", te: "మీకూ సంతోషంగా ఉందని చెప్పి, ఒక bag మోస్తానని అనండి." },
          replies: [
            { say: "So good to see you too! Let me carry one bag.", good: true, skill: "polite" },
            { say: "So good to see you too! Let me carrying one bag.", good: false, skill: "polite" },
          ],
        },
      ],
    },
    {
      id: "r2",
      type: "roleplay",
      title: { en: "Planning a road trip with a driver", te: "డ్రైవర్‌తో road trip ప్లాన్" },
      scene: {
        en: "You and two friends are going from Vijayawada to Araku Valley. Kumar, the driver from the travel agency, calls the evening before.",
        te: "మీరు, ఇద్దరు స్నేహితులు విజయవాడ నుంచి అరకు వ్యాలీ వెళ్తున్నారు. travel agency డ్రైవర్ కుమార్ గారు ముందు రోజు సాయంత్రం ఫోన్ చేశారు.",
      },
      partner: { en: "Kumar (the driver)", te: "కుమార్ (డ్రైవర్)" },
      voice: "b",
      skills: [
        { id: "plan", label: { en: "Planning with times", te: "టైమ్‌లతో ప్లాన్ చెప్పడం" } },
        { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
      ],
      turns: [
        {
          partner: "Good evening. I'm Kumar, the driver for your trip tomorrow.",
          te: "గుడ్ ఈవెనింగ్. నేను కుమార్, రేపు మీ ట్రిప్‌కి డ్రైవర్‌ని.",
          hint: { en: "Greet him, and say when you'll be starting.", te: "నమస్కారం చెప్పి, ఎన్నింటికి బయలుదేరుతున్నారో చెప్పండి." },
          replies: [
            { say: "Good evening, Kumar. We'll be starting at six tomorrow morning.", good: true, skill: "plan" },
            { say: "Good evening, Kumar. We'll be start at six tomorrow morning.", good: false, skill: "plan" },
          ],
        },
        {
          partner: "Okay. Where should I pick you up?",
          te: "సరే. మిమ్మల్ని ఎక్కడ ఎక్కించుకోవాలి?",
          hint: { en: "Tell him where you'll be waiting, with a landmark.", te: "ఒక గుర్తు చెప్తూ, మీరు ఎక్కడ ఎదురుచూస్తూ ఉంటారో చెప్పండి." },
          replies: [
            { say: "I'll be waiting outside my gate, opposite the water tank.", good: true, skill: "plan" },
            { say: "I'll be waiting outside my gate, opposite to the water tank.", good: false, skill: "plan", fixIt: "preposition" },
          ],
        },
        {
          partner: "It's a long drive, about nine hours. Will you be stopping for lunch?",
          te: "చాలా దూరం, దాదాపు తొమ్మిది గంటలు. భోజనానికి ఆగుతారా?",
          hint: { en: "Say yes, and ask him to stop at a clean hotel around one.", te: "అవును అని చెప్పి, ఒంటి గంట ప్రాంతంలో శుభ్రమైన హోటల్ దగ్గర ఆపమని అడగండి." },
          replies: [
            { say: "Yes, please stop at a clean hotel around one.", good: true, skill: "plan" },
            {
              say: "Yes, but don't stop for your own tea every hour.",
              good: false,
              skill: "polite",
              react: { en: "Don't worry, I only stop when you need a break.", te: "కంగారు పడకండి, మీకు అవసరమైనప్పుడే ఆపుతాను." },
            },
          ],
        },
        {
          partner: "Sure. We'll probably be on the ghat road by four.",
          te: "తప్పకుండా. నాలుగింటికల్లా బహుశా ghat road మీద ఉంటాం.",
          hint: { en: "Ask him politely to drive slowly there.", te: "అక్కడ నెమ్మదిగా నడపమని మర్యాదగా అడగండి." },
          replies: [
            { say: "That's fine. Please drive slowly on the ghat road.", good: true, skill: "polite" },
            { say: "That's fine. Please drive slow slow on the ghat road.", good: false, skill: "polite", fixIt: "indian-english" },
          ],
        },
        {
          partner: "Of course. See you at six tomorrow, then.",
          te: "తప్పకుండా. అయితే రేపు ఆరింటికి కలుద్దాం.",
          hint: { en: "Thank him, and say goodbye.", te: "థాంక్స్ చెప్పి, బై చెప్పండి." },
          replies: [
            { say: "Thank you, Kumar. See you tomorrow morning.", good: true, skill: "polite" },
            { say: "Thank you, Kumar. See you tomorrow at morning.", good: false, skill: "polite", fixIt: "preposition" },
          ],
        },
      ],
    },
  ],
};
