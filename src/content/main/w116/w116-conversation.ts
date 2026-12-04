import type { ConversationDay } from "../../types";

/** Week 116, Day 6 (CURRICULUM §6): Conversation Day — advice over tea: a young neighbour's first salary, a first flat, and a new volunteer at the library. */
export const day: ConversationDay = {
  id: "w116-conversation",
  kind: "conversation",
  title: { en: "Advice Over Tea", te: "టీ తాగుతూ సలహాలు" },
  summary: {
    en: "Use the whole week: share advice from your life over tea, help a young neighbour think about a first flat, and guide a new library volunteer.",
    te: "ఈ వారం నేర్చుకున్నదంతా వాడండి: టీ తాగుతూ మీ అనుభవంతో సలహా ఇవ్వండి, మొదటి ఫ్లాట్ గురించి పక్కింటి యువతికి సాయం చేయండి, library లో కొత్త volunteer కి దారి చూపండి.",
  },
  topics: ["people", "neighbours", "money"],
  dialogue: {
    id: "d1",
    type: "dialogue",
    title: { en: "A first salary", te: "మొదటి జీతం" },
    lines: [
      { speaker: { en: "Venkat", te: "వెంకట్" }, voice: "b", en: "Thank you for the tea, Aunty. Can I ask you something?", te: "టీ కి థాంక్స్ ఆంటీ. మిమ్మల్ని ఒకటి అడగొచ్చా?" },
      { speaker: { en: "Sarala", te: "సరళ" }, voice: "a", en: "Of course, Venkat. What's on your mind?", te: "తప్పకుండా, వెంకట్. ఏంటి విషయం?" },
      { speaker: { en: "Venkat", te: "వెంకట్" }, voice: "b", en: "I got my first salary last week. I want to buy a big TV on EMI.", te: "పోయిన వారం నా మొదటి జీతం వచ్చింది. EMI మీద ఒక పెద్ద TV కొనాలనుకుంటున్నాను." },
      { speaker: { en: "Sarala", te: "సరళ" }, voice: "a", en: "Congratulations! But if I were you, I'd wait a few months.", te: "అభినందనలు! కానీ నేనైతే, కొన్ని నెలలు ఆగుతాను." },
      { speaker: { en: "Venkat", te: "వెంకట్" }, voice: "b", en: "Why, Aunty? All my friends have one.", te: "ఎందుకు ఆంటీ? నా స్నేహితులందరి దగ్గరా ఉంది." },
      { speaker: { en: "Sarala", te: "సరళ" }, voice: "a", en: "When I was your age, I bought a scooter on loan just to show off.", te: "మీ వయసులో ఉన్నప్పుడు, గొప్పగా కనిపించడానికే loan మీద ఒక scooter కొన్నాను." },
      { speaker: { en: "Venkat", te: "వెంకట్" }, voice: "b", en: "Really? What happened?", te: "నిజమా? తర్వాత ఏమైంది?" },
      { speaker: { en: "Sarala", te: "సరళ" }, voice: "a", en: "Then I lost my job, and I couldn't pay the EMI. I learned the hard way.", te: "తర్వాత నా ఉద్యోగం పోయింది, EMI కట్టలేకపోయాను. దెబ్బ తిన్నాకే నేర్చుకున్నాను." },
      { speaker: { en: "Venkat", te: "వెంకట్" }, voice: "b", en: "So what would you do in my place?", te: "అయితే నా స్థానంలో మీరుంటే ఏం చేస్తారు?" },
      { speaker: { en: "Sarala", te: "సరళ" }, voice: "a", en: "Save for an emergency first. Then buy the TV with cash. It's up to you, of course.", te: "ముందు అత్యవసరాల కోసం దాచుకోండి. తర్వాత TV క్యాష్ ఇచ్చి కొనండి. నిర్ణయం మీదే అనుకోండి." },
    ],
    questions: [
      {
        prompt: { en: "What are they talking about?", te: "వీళ్ళు దేని గురించి మాట్లాడుకుంటున్నారు?" },
        options: ["Whether Venkat should buy a TV now", "Where to buy good tea", "Sarala's new scooter"],
        answer: 0,
      },
      {
        prompt: { en: "When did Venkat get his first salary?", te: "వెంకట్‌కి మొదటి జీతం ఎప్పుడు వచ్చింది?" },
        options: ["Last week", "Last month", "Yesterday"],
        answer: 0,
      },
      {
        prompt: { en: "Why did Sarala buy a scooter when she was young?", te: "సరళ గారు చిన్నప్పుడు scooter ఎందుకు కొన్నారు?" },
        options: ["To show off", "Her office was far", "Her friends gave her a loan"],
        answer: 0,
      },
      {
        prompt: { en: "What does Sarala tell Venkat to do first?", te: "ముందు ఏం చేయమని సరళ గారు వెంకట్‌కి చెప్పారు?" },
        options: ["Save for an emergency", "Buy the TV on EMI", "Ask his friends"],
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
        en: "A young neighbour asks: You didn't take a loan for your flat, did you? You saved and paid cash.",
        te: "పక్కింటి యువకుడు You didn't take a loan for your flat, did you? అని అడిగారు. మీరు దాచుకుని క్యాష్ కట్టారు.",
      },
      expected: ["No, I didn't. I saved and paid cash.", "No, I didn't.", "No, I paid cash."],
      options: ["No, I didn't. I saved and paid cash.", "Yes, I didn't. I saved and paid cash.", "No, I don't. I saved and paid cash."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "state-ing",
      situation: {
        en: "A young volunteer at the library asks if you like reading. Say yes, you love books, and you read every evening.",
        te: "library లో ఒక యువ volunteer మీకు చదవడం ఇష్టమా అని అడిగారు. అవును, పుస్తకాలంటే చాలా ఇష్టం, రోజూ సాయంత్రం చదువుతారని చెప్పండి.",
      },
      expected: ["Yes, I love books. I read every evening.", "Yes, I read every evening.", "I love books. I read every night."],
      options: ["Yes, I love books. I read every evening.", "Yes, I am loving books. I read every evening.", "Yes, I love book. I read every evening."],
      answer: 0,
    },
    {
      id: "s3",
      type: "situation",
      fixIt: "plural",
      situation: {
        en: "Your friend's son asks how long you saved before you bought your first scooter. Say it took ten years.",
        te: "మీ స్నేహితుల అబ్బాయి, మొదటి scooter కొనే ముందు ఎంత కాలం దాచుకున్నారని అడిగారు. పది సంవత్సరాలు పట్టిందని చెప్పండి.",
      },
      expected: ["It took me ten years to save.", "It took me ten years.", "I saved for ten years."],
      options: ["It took me ten years to save.", "It took me ten year to save.", "It took to me ten years to save."],
      answer: 0,
    },
  ],
  roleplays: [
    {
      id: "r1",
      type: "roleplay",
      title: { en: "A first flat", te: "మొదటి ఫ్లాట్" },
      scene: {
        en: "It is Sunday morning. Anitha, a young woman from your street, comes to see you. She is thinking of buying her first flat.",
        te: "ఆదివారం పొద్దున. మీ వీధిలో ఉండే యువతి అనిత గారు మిమ్మల్ని చూడటానికి వచ్చారు. ఆవిడ మొదటి ఫ్లాట్ కొనాలని ఆలోచిస్తున్నారు.",
      },
      partner: { en: "Anitha (a young neighbour)", te: "అనిత (పక్కింటి యువతి)" },
      skills: [
        { id: "advice", label: { en: "Advice from experience", te: "అనుభవంతో సలహా" } },
        { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
      ],
      turns: [
        {
          partner: "Hello! Are you free for a few minutes? I need your advice about a flat.",
          te: "హలో! మీకు కొన్ని నిమిషాలు ఖాళీ ఉందా? ఒక ఫ్లాట్ గురించి మీ సలహా కావాలి.",
          hint: { en: "Say yes, ask her to sit, and offer her some tea.", te: "సరే అని, కూర్చోమని చెప్పి, టీ ఇవ్వండి." },
          replies: [
            { say: "Of course, Anitha. Please sit. Will you have some tea?", good: true, skill: "polite" },
            {
              say: "Not today. I'm busy.",
              good: false,
              skill: "polite",
              react: { en: "Oh, sorry. Shall I come back in the evening?", te: "అయ్యో, sorry అండీ. సాయంత్రం రమ్మంటారా?" },
            },
          ],
        },
        {
          partner: "Thank you. I want to buy my first flat, but I'm confused.",
          te: "థాంక్స్ అండీ. నా మొదటి ఫ్లాట్ కొనాలనుకుంటున్నాను, కానీ అయోమయంగా ఉంది.",
          hint: { en: "Say it is great news, and ask what is confusing her.", te: "మంచి వార్త అని చెప్పి, ఆవిడకి దేని గురించి అయోమయంగా ఉందో అడగండి." },
          replies: [
            { say: "That's great news! What are you confused about?", good: true, skill: "polite" },
            { say: "That's great news! Why you are confused?", good: false, skill: "polite", fixIt: "question" },
          ],
        },
        {
          partner: "One flat is near my office, but it's expensive. The other is cheaper, but very far.",
          te: "ఒక ఫ్లాట్ మా ఆఫీస్ దగ్గర, కానీ ఖరీదు ఎక్కువ. ఇంకోటి తక్కువ, కానీ చాలా దూరం.",
          hint: { en: "Give your view from experience about living close to work.", te: "పనికి దగ్గరగా ఉండటం గురించి మీ అనుభవంతో అభిప్రాయం చెప్పండి." },
          replies: [
            { say: "In my experience, a short journey to work makes life much easier.", good: true, skill: "advice" },
            { say: "In my experience, a short journey to work make life much easier.", good: false, skill: "advice", fixIt: "he-she-s" },
          ],
        },
        {
          partner: "But the near one needs a much bigger loan.",
          te: "కానీ దగ్గరి ఫ్లాట్‌కి ఇంకా చాలా పెద్ద loan కావాలి.",
          hint: { en: "Advise her gently against a loan that is too big for her.", te: "మరీ పెద్ద loan వద్దని మెత్తగా సలహా ఇవ్వండి." },
          replies: [
            { say: "If I were you, I wouldn't take a loan that's too big.", good: true, skill: "advice" },
            { say: "You might want to check the EMI against your salary first.", good: true, skill: "advice" },
            { say: "If I were you, I won't take a loan that's too big.", good: false, skill: "advice" },
          ],
        },
        {
          partner: "That makes sense. I'll visit both flats again this weekend.",
          te: "అది నిజమే. ఈ వారాంతం రెండు ఫ్లాట్లూ మళ్ళీ చూసొస్తాను.",
          hint: { en: "Say it is a good plan, and remind her that the choice is hers.", te: "మంచి ప్లాన్ అని చెప్పి, నిర్ణయం ఆవిడదే అని గుర్తు చేయండి." },
          replies: [
            { say: "That's a good plan. It's your decision, of course.", good: true, skill: "advice" },
            { say: "Good plan. But do exactly what I said, okay?", good: false, skill: "polite" },
          ],
        },
        {
          partner: "Thank you so much! Your advice really helps.",
          te: "చాలా థాంక్స్ అండీ! మీ సలహా చాలా ఉపయోగపడుతుంది.",
          hint: { en: "Say you are happy to help, and wish her luck.", te: "సాయం చేయడం సంతోషం అని చెప్పి, ఆవిడకి all the best చెప్పండి." },
          replies: [
            { say: "You're welcome, Anitha. Good luck with the flat!", good: true, skill: "polite" },
            { say: "You're welcome, Anitha. Good luck with flat!", good: false, skill: "polite", fixIt: "article" },
          ],
        },
      ],
    },
    {
      id: "r2",
      type: "roleplay",
      title: { en: "A new library volunteer", te: "library లో కొత్త volunteer" },
      scene: {
        en: "You help at the colony library every Saturday. Joseph, a young man, has just joined as a volunteer.",
        te: "ప్రతి శనివారం మీరు కాలనీ library లో సాయం చేస్తారు. యువకుడు జోసెఫ్ ఇప్పుడే volunteer గా చేరారు.",
      },
      partner: { en: "Joseph (a new volunteer)", te: "జోసెఫ్ (కొత్త volunteer)" },
      voice: "b",
      skills: [
        { id: "guide", label: { en: "Guiding gently", te: "మెత్తగా దారి చూపడం" } },
        { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
      ],
      turns: [
        {
          partner: "Good morning! It's my first day here. What should I do first?",
          te: "గుడ్ మార్నింగ్! ఇక్కడ ఇది నా మొదటి రోజు. ముందు ఏం చేయాలి?",
          hint: { en: "Welcome him, and gently suggest a place to start.", te: "ఆయనకి స్వాగతం చెప్పి, ఎక్కడ మొదలుపెట్టాలో మెత్తగా సూచించండి." },
          replies: [
            { say: "Welcome, Joseph! You might want to start with the new books.", good: true, skill: "guide" },
            {
              say: "First, arrange all the books. Quickly.",
              good: false,
              skill: "polite",
              react: { en: "Oh. All right, I'll try.", te: "ఓ. సరే, ప్రయత్నిస్తాను." },
            },
          ],
        },
        {
          partner: "Sure. How do you arrange them on the shelves?",
          te: "సరే. వాటిని అలమారల్లో ఎలా సర్దుతారు?",
          hint: { en: "Share your own way of putting the books in order.", te: "పుస్తకాలు వరుసగా పెట్టడంలో మీ సొంత పద్ధతి చెప్పండి." },
          replies: [
            { say: "What worked for me was arranging them by subject.", good: true, skill: "guide" },
            { say: "What worked for me was arrange them by subject.", good: false, skill: "guide" },
          ],
        },
        {
          partner: "Some readers don't return books on time. Do you call them?",
          te: "కొంతమంది పాఠకులు పుస్తకాలు టైమ్‌కి తిరిగి ఇవ్వరు. మీరు వాళ్ళకి ఫోన్ చేస్తారా?",
          hint: { en: "Say yes, and say when you usually call them.", te: "అవును అని చెప్పి, మామూలుగా ఎప్పుడు ఫోన్ చేస్తారో చెప్పండి." },
          replies: [
            { say: "Yes, I do. I call them after two weeks.", good: true, skill: "guide" },
            { say: "Yes, I do. I call them after two week.", good: false, skill: "guide", fixIt: "plural" },
          ],
        },
        {
          partner: "Should I be strict with them?",
          te: "వాళ్ళతో కఠినంగా ఉండాలా?",
          hint: { en: "From your experience, advise him to be friendly.", te: "మీ అనుభవంతో, స్నేహంగా ఉండమని సలహా ఇవ్వండి." },
          replies: [
            { say: "In my experience, a friendly call works better than a strict one.", good: true, skill: "guide" },
            { say: "In my experience, friendly call works better than strict one.", good: false, skill: "guide", fixIt: "article" },
          ],
        },
        {
          partner: "Thank you. I feel much more confident now.",
          te: "థాంక్స్ అండీ. ఇప్పుడు నాకు చాలా ధైర్యంగా ఉంది.",
          hint: { en: "Encourage him, and say you will see him next Saturday.", te: "ఆయన్ని ప్రోత్సహించి, వచ్చే శనివారం కలుద్దామని చెప్పండి." },
          replies: [
            { say: "Good! Keep at it, Joseph. See you next Saturday.", good: true, skill: "polite" },
            { say: "Good! Keep at it, Joseph. See you on next Saturday.", good: false, skill: "polite", fixIt: "preposition" },
          ],
        },
      ],
    },
  ],
};
