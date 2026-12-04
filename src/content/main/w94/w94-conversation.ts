import type { ConversationDay } from "../../types";

/** Week 94, Day 6 (CURRICULUM §6): Conversation Day — a long afternoon chat: an old friend visits and you swap news and stories; planning a trip and a repair together. */
export const day: ConversationDay = {
  id: "w94-conversation",
  kind: "conversation",
  title: { en: "A Long Afternoon Chat", te: "సాయంత్రం దాకా కబుర్లు" },
  summary: {
    en: "Use everything from Weeks 81 to 93: an old friend visits, you swap news and stories, and you plan a trip and a repair together.",
    te: "81 నుంచి 93 వారాల్లో నేర్చుకున్నదంతా వాడండి: పాత స్నేహితులు ఇంటికి వస్తారు, విశేషాలు, కథలు చెప్పుకుంటారు, కలిసి ఒక ట్రిప్, ఒక రిపేర్ ప్లాన్ చేస్తారు.",
  },
  topics: ["people", "home", "travel"],
  dialogue: {
    id: "d1",
    type: "dialogue",
    title: { en: "An old friend drops in", te: "పాత స్నేహితులు ఇంటికి వచ్చారు" },
    lines: [
      { speaker: { en: "Ramana", te: "రమణ" }, voice: "b", en: "Jyothi! What a surprise! Come in, come in. How long has it been?", te: "జ్యోతి గారూ! ఏం సర్‌ప్రైజ్! రండి, రండి. ఎన్నాళ్ళయింది?" },
      { speaker: { en: "Jyothi", te: "జ్యోతి" }, voice: "a", en: "Almost five years! I've been meaning to visit since you moved here.", te: "దాదాపు ఐదేళ్ళు! మీరు ఇక్కడికి మారినప్పటి నుంచి రావాలనుకుంటున్నాను." },
      { speaker: { en: "Ramana", te: "రమణ" }, voice: "b", en: "So, what have you been up to? Are you still teaching?", te: "అయితే, ఏంటి సంగతులు? ఇంకా పాఠాలు చెప్తున్నారా?" },
      { speaker: { en: "Jyothi", te: "జ్యోతి" }, voice: "a", en: "No, I retired last year. These days I'm learning to paint.", te: "లేదు, పోయిన సంవత్సరం రిటైర్ అయ్యాను. ఈ మధ్య బొమ్మలు వేయడం నేర్చుకుంటున్నాను." },
      { speaker: { en: "Ramana", te: "రమణ" }, voice: "b", en: "Good for you! Did you hear about my Shirdi trip? We missed the train.", te: "మంచి పని! నా షిర్డీ ట్రిప్ గురించి విన్నారా? మేము రైలు మిస్ అయ్యాం." },
      { speaker: { en: "Jyothi", te: "జ్యోతి" }, voice: "a", en: "Oh no! How did that happen?", te: "అయ్యో! అదెలా జరిగింది?" },
      { speaker: { en: "Ramana", te: "రమణ" }, voice: "b", en: "Our auto got stuck in traffic. By the time we reached, the train had left.", te: "మా ఆటో ట్రాఫిక్‌లో ఇరుక్కుపోయింది. మేము చేరేసరికి రైలు వెళ్ళిపోయింది." },
      { speaker: { en: "Jyothi", te: "జ్యోతి" }, voice: "a", en: "Next time, leave an hour early, just in case. So, how's the new house?", te: "ఈసారి ఎందుకైనా మంచిది, గంట ముందే బయల్దేరండి. సరే, కొత్త ఇల్లు ఎలా ఉంది?" },
      { speaker: { en: "Ramana", te: "రమణ" }, voice: "b", en: "It's nice, but the roof leaks. I'm getting it repaired next week.", te: "బాగుంది, కానీ పైకప్పు కారుతోంది. వచ్చే వారం రిపేర్ చేయిస్తున్నాను." },
      { speaker: { en: "Jyothi", te: "జ్యోతి" }, voice: "a", en: "My cousin is a mason. I'll ask him to have a look.", te: "మా కజిన్ తాపీ మేస్త్రి. ఒకసారి వచ్చి చూడమని ఆయనకి చెప్తాను." },
    ],
    questions: [
      {
        prompt: { en: "Where are they?", te: "వీళ్ళు ఎక్కడ ఉన్నారు?" },
        options: ["At Ramana's new house", "At the railway station", "At Jyothi's school"],
        answer: 0,
      },
      {
        prompt: { en: "What is Jyothi doing these days?", te: "జ్యోతి గారు ఈ మధ్య ఏం చేస్తున్నారు?" },
        options: ["Learning to paint", "Teaching at a school", "Working in a bank"],
        answer: 0,
      },
      {
        prompt: { en: "Why did Ramana miss the train?", te: "రమణ గారు రైలు ఎందుకు మిస్ అయ్యారు?" },
        options: ["The auto got stuck in traffic.", "He forgot his ticket.", "The train left early."],
        answer: 0,
      },
      {
        prompt: { en: "What is wrong with Ramana's house?", te: "రమణ గారి ఇంట్లో సమస్య ఏంటి?" },
        options: ["The roof leaks.", "The fan is broken.", "The meter is faulty."],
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
        en: "Your old friend asks if you still remember your school headmaster. You remember him well.",
        te: "మీ స్కూల్ హెడ్‌మాస్టర్ గారు ఇంకా గుర్తున్నారా అని పాత స్నేహితులు అడుగుతున్నారు. మీకు బాగా గుర్తున్నారు.",
      },
      expected: ["Yes, I still remember him well.", "Of course I remember him.", "Yes, I remember him very well."],
      options: ["Yes, I still remember him well.", "Yes, I am still remembering him well.", "Yes, still I remember him well."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "question",
      situation: {
        en: "Your friend asks what the plumber asked you. He asked when the leak had started.",
        te: "ప్లంబర్ మిమ్మల్ని ఏం అడిగారని స్నేహితులు అడుగుతున్నారు. లీక్ ఎప్పుడు మొదలైందని ఆయన అడిగారు.",
      },
      expected: ["He asked when the leak had started.", "He asked me when the leak started.", "He wanted to know when it had started."],
      options: ["He asked when the leak had started.", "He asked when had the leak started.", "He asked when did the leak start."],
      answer: 0,
    },
    {
      id: "s3",
      type: "situation",
      fixIt: "duration",
      situation: {
        en: "Your friend asks how long you have known your neighbour Salma. You met her in two thousand twelve.",
        te: "పక్కింటి సల్మా గారు మీకు ఎన్నాళ్ళుగా తెలుసని స్నేహితులు అడుగుతున్నారు. 2012 లో పరిచయం అయ్యారు.",
      },
      expected: ["I've known her since two thousand twelve.", "I have known Salma since two thousand twelve.", "Since two thousand twelve."],
      options: ["I've known her since two thousand twelve.", "I know her since two thousand twelve.", "I am knowing her since two thousand twelve."],
      answer: 0,
    },
  ],
  roleplays: [
    {
      id: "r1",
      type: "roleplay",
      title: { en: "Planning a day trip", te: "ఒక రోజు ట్రిప్ ప్లాన్" },
      scene: {
        en: "Your old friend David is visiting. Over tea, you both decide to take a day trip to Bhadrachalam next month.",
        te: "మీ పాత స్నేహితుడు డేవిడ్ గారు ఇంటికి వచ్చారు. టీ తాగుతూ, వచ్చే నెల భద్రాచలానికి ఒక రోజు ట్రిప్ వెళ్దామని అనుకున్నారు.",
      },
      partner: { en: "David (an old friend)", te: "డేవిడ్ (పాత స్నేహితుడు)" },
      voice: "b",
      skills: [
        { id: "plan", label: { en: "Making plans", te: "ప్లాన్ వేయడం" } },
        { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
      ],
      turns: [
        {
          partner: "We haven't gone anywhere together for years. Shall we go to Bhadrachalam?",
          te: "మనం కలిసి ఎక్కడికైనా వెళ్ళి ఏళ్ళయింది. భద్రాచలం వెళ్దామా?",
          hint: { en: "Agree happily, and suggest going by bus.", te: "సంతోషంగా ఒప్పుకుని, బస్సులో వెళ్దామని చెప్పండి." },
          replies: [
            { say: "What a lovely idea! Let's take the early morning bus.", good: true, skill: "plan" },
            { say: "What a lovely idea! Let's take early morning bus.", good: false, skill: "plan", fixIt: "article" },
          ],
        },
        {
          partner: "Good. Should we book the tickets now or later?",
          te: "సరే. టికెట్లు ఇప్పుడే బుక్ చేద్దామా, తర్వాతా?",
          hint: { en: "Say book them now, because the bus may get full.", te: "బస్సు నిండిపోవచ్చు, అందుకే ఇప్పుడే బుక్ చేద్దామని చెప్పండి." },
          replies: [
            { say: "Let's book them now, in case the bus gets full.", good: true, skill: "plan" },
            { say: "Let's book them now, in case the bus will get full.", good: false, skill: "plan" },
          ],
        },
        {
          partner: "Done. What about food? The temple canteen gets very crowded.",
          te: "అయిపోయింది. మరి భోజనం సంగతి? గుడి క్యాంటీన్ చాలా రద్దీగా ఉంటుంది.",
          hint: { en: "Offer to cook some lemon rice and bring it.", te: "పులిహోర వండి తీసుకొస్తానని చెప్పండి." },
          replies: [
            { say: "I'll make some lemon rice and bring it in a tiffin box.", good: true, skill: "plan" },
            { say: "I'll do some lemon rice and bring it in a tiffin box.", good: false, skill: "plan" },
            {
              say: "Food is your problem. I'll eat at the canteen.",
              good: false,
              skill: "polite",
              react: { en: "Oh! Then I'll just bring something for myself.", te: "ఓ! అయితే నాకు కావాల్సింది నేనే తెచ్చుకుంటాను." },
            },
          ],
        },
        {
          partner: "Perfect. But my knees are weak these days. Can we walk slowly?",
          te: "బాగుంది. కానీ ఈ మధ్య నా మోకాళ్ళు బలహీనంగా ఉన్నాయి. మెల్లగా నడుద్దామా?",
          hint: { en: "Say slow is fine, with one condition: you must catch the evening bus.", te: "మెల్లగా నడవొచ్చని చెప్పండి, ఒక్క షరతుతో: సాయంత్రం బస్సు అందుకోవాలి." },
          replies: [
            { say: "Of course. We can walk slowly, as long as we catch the evening bus.", good: true, skill: "plan" },
            { say: "Of course. We can walk slowly, as long as we will catch the evening bus.", good: false, skill: "plan" },
          ],
        },
        {
          partner: "Great. I'm so glad we're doing this!",
          te: "బాగుంది. మనం ఇలా వెళ్తున్నందుకు చాలా సంతోషంగా ఉంది!",
          hint: { en: "Say you are glad too, and that you will message him the bus time.", te: "మీకూ సంతోషమేనని, బస్సు టైమ్ ఆయనకి మెసేజ్ చేస్తానని చెప్పండి." },
          replies: [
            { say: "Me too! I'll message you the bus time tonight.", good: true, skill: "polite" },
            { say: "Me too! I'll message you the bus time today night.", good: false, skill: "polite", fixIt: "indian-english" },
          ],
        },
      ],
    },
    {
      id: "r2",
      type: "roleplay",
      title: { en: "Fixing the shared wall", te: "ఉమ్మడి గోడ రిపేర్" },
      scene: {
        en: "The wall between your house and your neighbour Fatima's house cracked in the rain. You plan the repair together.",
        te: "మీ ఇంటికి, పక్కింటి ఫాతిమా గారి ఇంటికి మధ్య ఉన్న గోడ వర్షానికి పగిలింది. ఇద్దరూ కలిసి రిపేర్ ప్లాన్ చేస్తున్నారు.",
      },
      partner: { en: "Fatima (a neighbour)", te: "ఫాతిమా (పక్కింటావిడ)" },
      skills: [
        { id: "repair", label: { en: "Getting it repaired", te: "రిపేర్ చేయించడం" } },
        { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
      ],
      turns: [
        {
          partner: "Have you seen the crack in our wall? It's getting bigger.",
          te: "మన గోడకి పడిన పగులు చూశారా? పెద్దదవుతోంది.",
          hint: { en: "Say yes, and that you should get it repaired before the next rain.", te: "అవును అని చెప్పి, వచ్చే వర్షానికి ముందే రిపేర్ చేయించాలని చెప్పండి." },
          replies: [
            { say: "Yes, I saw it. We should get it repaired before the next rain.", good: true, skill: "repair" },
            { say: "Yes, I saw it. We should get it repair before the next rain.", good: false, skill: "repair" },
          ],
        },
        {
          partner: "I agree. Do you know a good mason?",
          te: "నిజమే. మంచి తాపీ మేస్త్రి ఎవరైనా తెలుసా?",
          hint: { en: "Say a mason called Raju repaired your kitchen last year, and he was good.", te: "పోయిన సంవత్సరం రాజు అనే మేస్త్రితో మీ కిచెన్ రిపేర్ చేయించారని, ఆయన బాగా చేశారని చెప్పండి." },
          replies: [
            { say: "Yes. I had my kitchen repaired by Raju last year. He's very good.", good: true, skill: "repair" },
            { say: "Yes. I had my kitchen repaired by Raju last year. He very good.", good: false, skill: "repair", fixIt: "be" },
          ],
        },
        {
          partner: "Good. How should we share the cost?",
          te: "సరే. ఖర్చు ఎలా పంచుకుందాం?",
          hint: { en: "Suggest sharing it equally, since the wall belongs to both of you.", te: "గోడ ఇద్దరిదీ కాబట్టి, ఖర్చు సమానంగా పంచుకుందామని సూచించండి." },
          replies: [
            { say: "Why don't we share it half and half? It's our common wall.", good: true, skill: "repair" },
            { say: "Let's split it fifty-fifty, if that's fine with you.", good: true, skill: "repair" },
            {
              say: "You should pay more. Your tree caused the crack.",
              good: false,
              skill: "polite",
              react: { en: "My tree? Let's ask the mason what caused it first.", te: "నా చెట్టా? ముందు అసలు కారణం ఏంటో మేస్త్రిని అడుగుదాం." },
            },
          ],
        },
        {
          partner: "That's fair. Can you call Raju and fix a day?",
          te: "అది న్యాయమే. రాజుకి ఫోన్ చేసి ఒక రోజు ఫిక్స్ చేస్తారా?",
          hint: { en: "Say yes, you will phone him this evening and tell her.", te: "అవును, ఈ సాయంత్రం ఆయనకి ఫోన్ చేసి ఆవిడకి చెప్తానని అనండి." },
          replies: [
            { say: "Sure. I'll call him this evening and let you know.", good: true, skill: "repair" },
            { say: "Sure. I'll call him today evening and let you know.", good: false, skill: "repair", fixIt: "indian-english" },
          ],
        },
        {
          partner: "Thank you. It's so nice to have a good neighbour.",
          te: "థాంక్స్. మంచి పొరుగువాళ్ళు ఉండటం ఎంత బాగుంటుందో.",
          hint: { en: "Thank her back kindly.", te: "మీరూ మర్యాదగా థాంక్స్ చెప్పండి." },
          replies: [
            { say: "Thank you too. I'm lucky to have you next door.", good: true, skill: "polite" },
            { say: "Thanks you. I'm lucky to have you next door.", good: false, skill: "polite" },
          ],
        },
      ],
    },
  ],
};
