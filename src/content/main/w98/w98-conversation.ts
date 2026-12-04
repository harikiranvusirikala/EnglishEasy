import type { ConversationDay } from "../../types";

/** Week 98, Day 6 (CURRICULUM §6): Conversation Day — a food walk near Charminar, guiding a visitor through the stalls, and describing a Kuchipudi performance to a friend who missed it. */
export const day: ConversationDay = {
  id: "w98-conversation",
  kind: "conversation",
  title: { en: "A Food Walk in Old Hyderabad", te: "పాత హైదరాబాద్‌లో ఫుడ్ వాక్" },
  summary: {
    en: "Use the whole week: describe tastes and dishes on a food walk near Charminar, and tell a friend about a Kuchipudi show.",
    te: "ఈ వారం నేర్చుకున్నదంతా వాడండి: చార్మినార్ దగ్గర ఫుడ్ వాక్‌లో రుచులు, వంటకాల గురించి చెప్పండి, కూచిపూడి ప్రదర్శన గురించి స్నేహితులకి చెప్పండి.",
  },
  topics: ["food", "travel", "people"],
  dialogue: {
    id: "d1",
    type: "dialogue",
    title: { en: "Evening near Charminar", te: "చార్మినార్ దగ్గర సాయంత్రం" },
    lines: [
      { speaker: { en: "Fatima", te: "ఫాతిమా" }, voice: "a", en: "Welcome to the old city, Gopal! That's Charminar, right in front of us.", te: "పాత నగరానికి స్వాగతం, గోపాల్ గారూ! అదిగో, మన ఎదురుగా చార్మినార్." },
      { speaker: { en: "Gopal", te: "గోపాల్" }, voice: "b", en: "It's beautiful. So, what do we eat first?", te: "చాలా అందంగా ఉంది. సరే, ముందు ఏం తిందాం?" },
      { speaker: { en: "Fatima", te: "ఫాతిమా" }, voice: "a", en: "First, Irani chai. It's thick and creamy, and it's served with Osmania biscuits.", te: "ముందు ఇరానీ చాయ్. చిక్కగా, మీగడలా ఉంటుంది; దానితో ఉస్మానియా బిస్కెట్లు ఇస్తారు." },
      { speaker: { en: "Gopal", te: "గోపాల్" }, voice: "b", en: "These biscuits are sweet and a little salty. Lovely!", te: "ఈ బిస్కెట్లు తియ్యగా, కొంచెం ఉప్పగా ఉన్నాయి. భలే!" },
      { speaker: { en: "Fatima", te: "ఫాతిమా" }, voice: "a", en: "Next, double ka meetha. It's bread fried in ghee, then soaked in sweet milk.", te: "తర్వాత డబుల్ కా మీఠా. బ్రెడ్‌ని నెయ్యిలో వేయించి, తర్వాత తియ్యటి పాలలో నానబెడతారు." },
      { speaker: { en: "Gopal", te: "గోపాల్" }, voice: "b", en: "It's very rich! Compared to our bobbatlu, it's much softer.", te: "చాలా కమ్మగా ఉంది! మన బొబ్బట్లతో పోలిస్తే ఇది చాలా మెత్తగా ఉంది." },
      { speaker: { en: "Fatima", te: "ఫాతిమా" }, voice: "a", en: "During Ramzan, the stalls here also sell haleem till late at night.", te: "రంజాన్ నెలలో ఇక్కడి స్టాల్స్‌లో రాత్రి బాగా పొద్దుపోయే వరకు హలీమ్ కూడా అమ్ముతారు." },
      { speaker: { en: "Gopal", te: "గోపాల్" }, voice: "b", en: "I've heard it's cooked for hours. I'll come back in Ramzan, then!", te: "దాన్ని గంటల తరబడి వండుతారని విన్నాను. అయితే రంజాన్‌కి మళ్ళీ వస్తాను!" },
      { speaker: { en: "Fatima", te: "ఫాతిమా" }, voice: "a", en: "Do! Finally, try qubani ka meetha. It's made from dried apricots.", te: "తప్పకుండా రండి! చివరగా ఖుబానీ కా మీఠా రుచి చూడండి. దాన్ని ఎండు ఆప్రికాట్లతో చేస్తారు." },
      { speaker: { en: "Gopal", te: "గోపాల్" }, voice: "b", en: "Apricots! Our sweets use jaggery, whereas this is fruity. What a walk!", te: "ఆప్రికాట్లా! మన స్వీట్లలో బెల్లం వేస్తాం, ఇది మాత్రం పండ్ల రుచితో ఉంది. ఎంత మంచి నడకో!" },
    ],
    questions: [
      {
        prompt: { en: "What are Fatima and Gopal doing?", te: "ఫాతిమా గారు, గోపాల్ గారు ఏం చేస్తున్నారు?" },
        options: ["Tasting food near Charminar", "Shopping for bangles", "Watching a dance show"],
        answer: 0,
      },
      {
        prompt: { en: "What is Irani chai served with?", te: "ఇరానీ చాయ్‌తో పాటు ఏం ఇస్తారు?" },
        options: ["Osmania biscuits", "Double ka meetha", "Haleem"],
        answer: 0,
      },
      {
        prompt: { en: "What is double ka meetha made from?", te: "డబుల్ కా మీఠాని దేనితో చేస్తారు?" },
        options: ["Bread, ghee and sweet milk", "Dried apricots", "Rice and jaggery"],
        answer: 0,
      },
      {
        prompt: { en: "When do the stalls sell haleem?", te: "స్టాల్స్‌లో హలీమ్ ఎప్పుడు అమ్ముతారు?" },
        options: ["During Ramzan", "Every morning", "Only on Sundays"],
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
        en: "A visitor asks what Osmania biscuits taste like. Tell him: sweet and a little salty.",
        te: "ఉస్మానియా బిస్కెట్లు ఎలా ఉంటాయని ఒక అతిథి అడుగుతున్నారు. తియ్యగా, కొంచెం ఉప్పగా అని చెప్పండి.",
      },
      expected: ["They're sweet and a little salty.", "They taste sweet and a little salty.", "Sweet and a little salty."],
      options: ["They're sweet and a little salty.", "They're tasting sweet and a little salty.", "They sweet and a little salty."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "negative-answer",
      situation: {
        en: "Your friend missed the Kuchipudi show. She asks: Wasn't it too long? It wasn't long at all.",
        te: "మీ స్నేహితురాలు కూచిపూడి ప్రదర్శన చూడలేకపోయారు. Wasn't it too long? అని అడిగారు. అది అస్సలు ఎక్కువసేపు లేదు.",
      },
      expected: ["No, it wasn't. It was just right.", "No, it wasn't long at all.", "No, it wasn't."],
      options: ["No, it wasn't. It was just right.", "Yes, it wasn't. It was just right.", "No, it was. It was just right."],
      answer: 0,
    },
    {
      id: "s3",
      type: "situation",
      fixIt: "he-she-s",
      situation: {
        en: "A tourist asks where Kuchipudi comes from. Tell him.",
        te: "కూచిపూడి ఎక్కడిదని ఒక టూరిస్ట్ అడుగుతున్నారు. ఆయనకి చెప్పండి.",
      },
      expected: ["It comes from a village in Krishna district.", "It's from Andhra Pradesh.", "It's named after a village in Krishna district."],
      options: ["It comes from a village in Krishna district.", "It come from a village in Krishna district.", "It comes from village in Krishna district."],
      answer: 0,
    },
  ],
  roleplays: [
    {
      id: "r1",
      type: "roleplay",
      title: { en: "Guiding a visitor through the stalls", te: "అతిథికి స్టాల్స్ చూపించడం" },
      scene: {
        en: "You are showing David, a visitor from Chennai, the food stalls near Charminar one evening.",
        te: "ఒక సాయంత్రం చెన్నై నుంచి వచ్చిన డేవిడ్ గారికి చార్మినార్ దగ్గర ఫుడ్ స్టాల్స్ చూపిస్తున్నారు.",
      },
      partner: { en: "David (a visitor from Chennai)", te: "డేవిడ్ (చెన్నై నుంచి వచ్చిన అతిథి)" },
      voice: "b",
      skills: [
        { id: "describe", label: { en: "Describing dishes", te: "వంటకాల గురించి చెప్పడం" } },
        { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
      ],
      turns: [
        {
          partner: "So many stalls! Where do we start?",
          te: "ఎన్ని స్టాల్సో! ఎక్కడ మొదలుపెడదాం?",
          hint: { en: "Suggest Irani chai first, and describe it.", te: "ముందు ఇరానీ చాయ్ తాగుదామని చెప్పి, అది ఎలా ఉంటుందో చెప్పండి." },
          replies: [
            { say: "Let's start with Irani chai. It's thick and creamy.", good: true, skill: "describe" },
            { say: "Let's start with Irani chai. It thick and creamy.", good: false, skill: "describe", fixIt: "be" },
          ],
        },
        {
          partner: "Delicious! And what's in that big pot over there?",
          te: "అద్భుతం! అక్కడ ఆ పెద్ద గిన్నెలో ఏంటి?",
          hint: { en: "Tell him it's haleem, and say what it's made with.", te: "అది హలీమ్ అని చెప్పి, దాన్ని దేనితో చేస్తారో చెప్పండి." },
          replies: [
            { say: "That's haleem. It's made with meat, wheat and lentils.", good: true, skill: "describe" },
            { say: "That's haleem. It's made by meat, wheat and lentils.", good: false, skill: "describe", fixIt: "preposition" },
          ],
        },
        {
          partner: "Is it very spicy? I can't eat much chilli.",
          te: "అది చాలా కారంగా ఉంటుందా? నేను కారం ఎక్కువ తినలేను.",
          hint: { en: "Say it is milder than Andhra food, and suggest a small plate.", te: "ఆంధ్రా భోజనం కంటే కారం తక్కువ అని చెప్పి, ఒక చిన్న ప్లేట్ తీసుకోమనండి." },
          replies: [
            { say: "It's milder than Andhra food. Try a small plate first.", good: true, skill: "describe" },
            {
              say: "Then why did you come on a food walk?",
              good: false,
              skill: "polite",
              react: { en: "To learn, of course! Is there nothing mild here?", te: "నేర్చుకోవడానికే కదండీ! ఇక్కడ కారం తక్కువగా ఉండేది ఏదీ లేదా?" },
            },
          ],
        },
        {
          partner: "Mm, it's rich and soft. What's for dessert?",
          te: "మ్మ్, కమ్మగా, మెత్తగా ఉంది. స్వీట్ ఏంటి?",
          hint: { en: "Suggest double ka meetha, and say what it's made from.", te: "డబుల్ కా మీఠా తినమని చెప్పి, దాన్ని దేనితో చేస్తారో చెప్పండి." },
          replies: [
            { say: "Try double ka meetha. It's made from bread, ghee and milk.", good: true, skill: "describe" },
            { say: "Try double ka meetha. It's made from breads, ghee and milk.", good: false, skill: "describe", fixIt: "plural" },
          ],
        },
        {
          partner: "What a walk! Thank you for showing me around.",
          te: "ఎంత బాగుందో ఈ నడక! అన్నీ చూపించినందుకు థాంక్స్.",
          hint: { en: "Say you enjoyed it too, and wish him a good trip home.", te: "మీకూ నచ్చిందని చెప్పి, క్షేమంగా ఇంటికి వెళ్ళమని చెప్పండి." },
          replies: [
            { say: "I enjoyed it too. Have a safe journey!", good: true, skill: "polite" },
            { say: "I enjoyed it too. Happy journey!", good: false, skill: "polite", fixIt: "indian-english" },
          ],
        },
      ],
    },
    {
      id: "r2",
      type: "roleplay",
      title: { en: "The show your friend missed", te: "స్నేహితురాలు చూడని ప్రదర్శన" },
      scene: {
        en: "Last night you watched a Kuchipudi performance at the town hall. Your friend Geetha could not come. She calls you.",
        te: "నిన్న రాత్రి మీరు టౌన్ హాల్‌లో కూచిపూడి ప్రదర్శన చూశారు. మీ స్నేహితురాలు గీత గారు రాలేకపోయారు. ఆవిడ మీకు ఫోన్ చేశారు.",
      },
      partner: { en: "Geetha (a friend)", te: "గీత (స్నేహితురాలు)" },
      skills: [
        { id: "describe", label: { en: "Describing a show", te: "ప్రదర్శన గురించి చెప్పడం" } },
        { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
      ],
      turns: [
        {
          partner: "Hi! I'm so sorry I missed the Kuchipudi show. How was it?",
          te: "హాయ్! కూచిపూడి ప్రదర్శనకి రాలేకపోయాను, సారీ. ఎలా ఉంది?",
          hint: { en: "Say how it was, and say where it was held.", te: "ఎలా ఉందో చెప్పి, ఎక్కడ జరిగిందో చెప్పండి." },
          replies: [
            { say: "It was wonderful! It was held at the town hall.", good: true, skill: "describe" },
            { say: "It was wonderful! It held at the town hall.", good: false, skill: "describe", fixIt: "be" },
          ],
        },
        {
          partner: "Didn't it start late, like last time?",
          te: "పోయినసారి లాగా ఆలస్యంగా మొదలవలేదా?",
          hint: { en: "Say no: it started on time.", te: "లేదు అని చెప్పండి: టైమ్‌కే మొదలైంది." },
          replies: [
            { say: "No, it didn't. It started right on time.", good: true, skill: "describe" },
            { say: "Yes, it didn't. It started right on time.", good: false, skill: "describe", fixIt: "negative-answer" },
          ],
        },
        {
          partner: "Good. What story did they tell?",
          te: "మంచిది. ఏ కథ చెప్పారు?",
          hint: { en: "Name the story, and say how they told it.", te: "కథ పేరు చెప్పి, దాన్ని ఎలా చెప్పారో చెప్పండి." },
          replies: [
            { say: "It was the story of Satyabhama, told with hands and faces.", good: true, skill: "describe" },
            { say: "It was story of Satyabhama, told with hands and faces.", good: false, skill: "describe", fixIt: "article" },
          ],
        },
        {
          partner: "Lovely! Did anyone dance on a brass plate?",
          te: "భలే! ఎవరైనా ఇత్తడి పళ్ళెం మీద నాట్యం చేశారా?",
          hint: { en: "Say yes, and describe what the dancer did.", te: "అవును అని చెప్పి, ఆ నర్తకి ఏం చేశారో చెప్పండి." },
          replies: [
            { say: "Yes! One dancer danced on the edge of a brass plate.", good: true, skill: "describe" },
            {
              say: "Yes, but you missed it. Too bad for you!",
              good: false,
              skill: "polite",
              react: { en: "Oh, please don't say that. I really wanted to go.", te: "అయ్యో, అలా అనకండి. నేను నిజంగా రావాలనుకున్నాను." },
            },
          ],
        },
        {
          partner: "I wish I had seen it. Is there another show soon?",
          te: "నేను కూడా చూసుంటే బాగుండేది. త్వరలో ఇంకో ప్రదర్శన ఉందా?",
          hint: { en: "Say there is one next Sunday, and suggest going together.", te: "వచ్చే ఆదివారం ఒకటి ఉందని చెప్పి, కలిసి వెళ్దామని చెప్పండి." },
          replies: [
            { say: "Yes, next Sunday. Shall we go together?", good: true, skill: "polite" },
            { say: "Yes, on next Sunday. Shall we go together?", good: false, skill: "polite", fixIt: "preposition" },
          ],
        },
      ],
    },
  ],
};
