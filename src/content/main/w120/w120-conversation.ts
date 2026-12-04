import type { ConversationDay } from "../../types";

/** Week 120, Day 6 (CURRICULUM §6): Conversation Day — the English club's annual day: welcoming the chief guest and chatting; telling a visitor about your English journey and giving advice. */
export const day: ConversationDay = {
  id: "w120-conversation",
  kind: "conversation",
  title: { en: "The English Club's Annual Day", te: "ఇంగ్లీష్ క్లబ్ వార్షికోత్సవం" },
  summary: {
    en: "Use everything from Stage 4 at the English club's annual day: welcome the chief guest, chat with members, and tell a visitor about your English journey.",
    te: "స్టేజ్ 4 లో నేర్చుకున్నదంతా ఇంగ్లీష్ క్లబ్ వార్షికోత్సవంలో వాడండి: ముఖ్య అతిథికి స్వాగతం చెప్పండి, మెంబర్లతో కబుర్లు చెప్పండి, ఒక అతిథికి మీ ఇంగ్లీష్ ప్రయాణం గురించి చెప్పండి.",
  },
  topics: ["people", "festivals", "feelings"],
  dialogue: {
    id: "d1",
    type: "dialogue",
    title: { en: "Before the programme starts", te: "కార్యక్రమం మొదలయ్యే ముందు" },
    lines: [
      { speaker: { en: "Joseph", te: "జోసెఫ్" }, voice: "b", en: "Radha, the hall looks wonderful! You must have worked all night.", te: "రాధ గారూ, హాల్ అద్భుతంగా ఉంది! రాత్రంతా పనిచేసి ఉంటారు." },
      { speaker: { en: "Radha", te: "రాధ" }, voice: "a", en: "Almost! We should have started decorating earlier. Is the chief guest here?", te: "దాదాపు అంతే! అలంకరణ ఇంకా ముందే మొదలుపెట్టాల్సింది. ముఖ్య అతిథి వచ్చారా?" },
      { speaker: { en: "Joseph", te: "జోసెఫ్" }, voice: "b", en: "Not yet. His bus is running late, but he'll be here by six.", te: "ఇంకా లేదు. ఆయన బస్సు ఆలస్యంగా వస్తోంది, కానీ ఆరింటికల్లా ఇక్కడ ఉంటారు." },
      { speaker: { en: "Radha", te: "రాధ" }, voice: "a", en: "Good. I hope the mic works this time. Last year, it kept cutting out.", te: "సరే. ఈసారి మైక్ సరిగ్గా పనిచేస్తుందనుకుంటాను. పోయిన సంవత్సరం మాటిమాటికీ ఆగిపోయింది." },
      { speaker: { en: "Joseph", te: "జోసెఫ్" }, voice: "b", en: "Don't worry. I checked both mics twice, and they're working perfectly.", te: "కంగారు పడకండి. రెండు మైకులూ రెండుసార్లు చెక్ చేశాను, బాగా పనిచేస్తున్నాయి." },
      { speaker: { en: "Radha", te: "రాధ" }, voice: "a", en: "Thank you. By the way, are you telling a story tonight?", te: "థాంక్స్. అన్నట్టు, ఈ రోజు మీరు కథ చెప్తున్నారా?" },
      { speaker: { en: "Joseph", te: "జోసెఫ్" }, voice: "b", en: "Yes, a folk tale my grandfather used to tell. I've been practicing for weeks.", te: "అవును, మా తాతయ్య చెప్పే ఒక జానపద కథ. వారాలుగా ప్రాక్టీస్ చేస్తున్నాను." },
      { speaker: { en: "Radha", te: "రాధ" }, voice: "a", en: "Lovely! Neither of us could speak on a stage when we joined, remember?", te: "చాలా బాగుంది! మనం చేరినప్పుడు మన ఇద్దరిలో ఎవరమూ స్టేజ్ మీద మాట్లాడలేకపోయేవాళ్ళం, గుర్తుందా?" },
      { speaker: { en: "Joseph", te: "జోసెఫ్" }, voice: "b", en: "How could I forget? I was so nervous that I forgot my own name!", te: "ఎలా మర్చిపోతాను? ఎంత టెన్షన్ పడ్డానంటే, నా పేరే మర్చిపోయాను!" },
      { speaker: { en: "Radha", te: "రాధ" }, voice: "a", en: "Look how far we've come! Oh, the chief guest is here. Let's go and welcome him.", te: "మనం ఎంత దూరం వచ్చామో చూడండి! ఓ, ముఖ్య అతిథి వచ్చేశారు. వెళ్ళి స్వాగతం చెబుదాం." },
    ],
    questions: [
      {
        prompt: { en: "Where are they?", te: "వీళ్ళు ఎక్కడ ఉన్నారు?" },
        options: ["At the English club's annual day", "At a wedding function", "At the bus stand"],
        answer: 0,
      },
      {
        prompt: { en: "Why is the chief guest late?", te: "ముఖ్య అతిథి ఎందుకు ఆలస్యంగా వస్తున్నారు?" },
        options: ["His bus is running late.", "He forgot the date.", "His car broke down."],
        answer: 0,
      },
      {
        prompt: { en: "What will Joseph do tonight?", te: "ఈ రోజు జోసెఫ్ గారు ఏం చేస్తారు?" },
        options: ["Tell a folk tale", "Sing a film song", "Give the welcome speech"],
        answer: 0,
      },
      {
        prompt: { en: "What happened when Joseph first spoke on a stage?", te: "జోసెఫ్ గారు మొదటిసారి స్టేజ్ మీద మాట్లాడినప్పుడు ఏమైంది?" },
        options: ["He forgot his own name.", "The mic stopped working.", "Nobody came to listen."],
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
        en: "A guest asks about your club secretary, Radha. She organises the annual day every year.",
        te: "ఒక అతిథి మీ క్లబ్ సెక్రటరీ రాధ గారి గురించి అడుగుతున్నారు. ప్రతి సంవత్సరం వార్షికోత్సవం ఆవిడే ఏర్పాటు చేస్తారు.",
      },
      expected: ["Radha organises it every year.", "She organises the annual day every year.", "Radha does it every year."],
      options: ["Radha organises it every year.", "Radha organise it every year.", "Radha organising it every year."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "duration",
      situation: {
        en: "The chief guest asks how long you have been a member of the club. You joined three years ago.",
        te: "క్లబ్‌లో ఎన్నాళ్ళుగా మెంబర్‌గా ఉన్నారని ముఖ్య అతిథి అడుగుతున్నారు. మీరు మూడేళ్ళ క్రితం చేరారు.",
      },
      expected: ["I've been a member for three years.", "For three years.", "I have been a member for three years."],
      options: ["I've been a member for three years.", "I am a member since three years.", "I am being a member for three years."],
      answer: 0,
    },
    {
      id: "s3",
      type: "situation",
      fixIt: "article",
      situation: {
        en: "A guest asks what the gift on the table is. It's a book for the best storyteller.",
        te: "టేబుల్ మీద ఉన్న బహుమతి ఏంటని ఒక అతిథి అడుగుతున్నారు. అది అందరికంటే బాగా కథ చెప్పినవాళ్ళకి ఇచ్చే పుస్తకం.",
      },
      expected: ["It's a book for the best storyteller.", "A book for the best storyteller.", "It's a prize for the best storyteller."],
      options: ["It's a book for the best storyteller.", "It's book for the best storyteller.", "It's a book for a best storyteller."],
      answer: 0,
    },
  ],
  roleplays: [
    {
      id: "r1",
      type: "roleplay",
      title: { en: "Welcoming the chief guest", te: "ముఖ్య అతిథికి స్వాగతం" },
      scene: {
        en: "The chief guest, Narayana, a retired headmaster, has just arrived at the annual day. You meet him at the door.",
        te: "ముఖ్య అతిథి, రిటైర్డ్ హెడ్‌మాస్టర్ నారాయణ గారు, ఇప్పుడే వార్షికోత్సవానికి వచ్చారు. మీరు గుమ్మం దగ్గర ఆయన్ని కలుస్తున్నారు.",
      },
      partner: { en: "Narayana (the chief guest)", te: "నారాయణ (ముఖ్య అతిథి)" },
      voice: "b",
      skills: [
        { id: "welcome", label: { en: "Welcoming a guest", te: "అతిథికి స్వాగతం" } },
        { id: "club", label: { en: "Talking about the club", te: "క్లబ్ గురించి చెప్పడం" } },
      ],
      turns: [
        {
          partner: "Good evening. I'm Narayana. I'm so sorry I'm late; my bus was held up.",
          te: "నమస్కారం. నేను నారాయణ. ఆలస్యమైనందుకు సారీ; నా బస్సు ఆగిపోయింది.",
          hint: { en: "Welcome him warmly, and tell him not to worry.", te: "ఆప్యాయంగా స్వాగతం చెప్పి, కంగారు పడొద్దని చెప్పండి." },
          replies: [
            { say: "Good evening, sir. Welcome! Please don't worry; we haven't started yet.", good: true, skill: "welcome" },
            {
              say: "You're very late. Everyone has been waiting for you.",
              good: false,
              skill: "welcome",
              react: { en: "Oh dear, I'm really sorry. The traffic was terrible.", te: "అయ్యో, నిజంగా సారీ. ట్రాఫిక్ దారుణంగా ఉంది." },
            },
          ],
        },
        {
          partner: "Thank you. What a beautiful hall! Who decorated it?",
          te: "థాంక్స్. హాల్ ఎంత అందంగా ఉంది! ఎవరు అలంకరించారు?",
          hint: { en: "Tell him it was the secretary, Radha, with some members, the night before.", te: "సెక్రటరీ రాధ గారు కొంతమంది మెంబర్లతో కలిసి ముందు రోజు రాత్రి చేశారని చెప్పండి." },
          replies: [
            { say: "Radha and a few members decorated it last night.", good: true, skill: "club" },
            { say: "Radha and a little members decorated it last night.", good: false, skill: "club", fixIt: "plural" },
          ],
        },
        {
          partner: "Wonderful. Tell me, how long has the club been running?",
          te: "చాలా బాగుంది. చెప్పండి, క్లబ్ ఎన్నాళ్ళుగా నడుస్తోంది?",
          hint: { en: "Say it has been running for ten years, and that it meets every Sunday.", te: "పదేళ్ళుగా నడుస్తోందని, ప్రతి ఆదివారం కలుస్తారని చెప్పండి." },
          replies: [
            { say: "It has been running for ten years. We meet every Sunday.", good: true, skill: "club" },
            { say: "It is running since ten years. We meet every Sunday.", good: false, skill: "club", fixIt: "duration" },
          ],
        },
        {
          partner: "Ten years! And what do the members do at the meetings?",
          te: "పదేళ్ళా! మరి మీటింగ్‌లలో మెంబర్లు ఏం చేస్తారు?",
          hint: { en: "Say you practice speaking, tell stories and help the newcomers.", te: "మాట్లాడటం ప్రాక్టీస్ చేస్తారని, కథలు చెప్తారని, కొత్తవాళ్ళకి సాయం చేస్తారని చెప్పండి." },
          replies: [
            { say: "We practice speaking, tell stories and help the newcomers.", good: true, skill: "club" },
            { say: "We practicing speaking, telling stories and helping the newcomers.", good: false, skill: "club", fixIt: "be" },
          ],
        },
        {
          partner: "How lovely. I hope I can join you one Sunday.",
          te: "ఎంత బాగుంది. ఏదో ఒక ఆదివారం నేనూ మీతో చేరతాననుకుంటున్నాను.",
          hint: { en: "Say he is most welcome, and show him to his seat in the front row.", te: "ఆయనకి ఎప్పుడైనా స్వాగతమేనని చెప్పి, ముందు వరుసలో ఆయన సీటు చూపించండి." },
          replies: [
            { say: "You're most welcome, sir. Please come this way; your seat is in the front row.", good: true, skill: "welcome" },
            { say: "You're most welcome, sir. Please come this way; your seat is on the front row.", good: false, skill: "welcome", fixIt: "preposition" },
          ],
        },
      ],
    },
    {
      id: "r2",
      type: "roleplay",
      title: { en: "A visitor asks about your journey", te: "మీ ప్రయాణం గురించి ఒక అతిథి ప్రశ్న" },
      scene: {
        en: "After the programme, a visitor, Fatima, comes up to you. She is thinking of learning English, and she asks about your journey.",
        te: "కార్యక్రమం అయ్యాక, ఫాతిమా గారు అనే అతిథి మీ దగ్గరికి వచ్చారు. ఆవిడ ఇంగ్లీష్ నేర్చుకోవాలనుకుంటున్నారు; మీ ప్రయాణం గురించి అడుగుతున్నారు.",
      },
      partner: { en: "Fatima (a visitor)", te: "ఫాతిమా (అతిథి)" },
      skills: [
        { id: "journey", label: { en: "Your English journey", te: "మీ ఇంగ్లీష్ ప్రయాణం" } },
        { id: "advise", label: { en: "Giving advice", te: "సలహా ఇవ్వడం" } },
        { id: "kind", label: { en: "Encouraging", te: "ధైర్యం చెప్పడం" } },
      ],
      turns: [
        {
          partner: "Excuse me, I loved the programme! Have you always spoken English so well?",
          te: "ఎక్స్‌క్యూజ్ మీ, కార్యక్రమం చాలా నచ్చింది! మీరు ఎప్పటి నుంచో ఇంత బాగా ఇంగ్లీష్ మాట్లాడుతున్నారా?",
          hint: { en: "Thank her, and say you started learning only four years ago.", te: "థాంక్స్ చెప్పి, నాలుగేళ్ళ క్రితమే నేర్చుకోవడం మొదలుపెట్టారని చెప్పండి." },
          replies: [
            { say: "Thank you so much! No, I started learning only four years ago.", good: true, skill: "journey" },
            { say: "Thank you so much! No, I started learning only before four years.", good: false, skill: "journey", fixIt: "indian-english" },
          ],
        },
        {
          partner: "Really? What was the hardest part?",
          te: "అవునా? అన్నిటికంటే కష్టమైనది ఏంటి?",
          hint: { en: "Say you were too shy at first, and you should have joined the club earlier.", te: "మొదట్లో చాలా మొహమాటపడ్డారని, క్లబ్‌లో ఇంకా ముందే చేరాల్సిందని చెప్పండి." },
          replies: [
            { say: "I was too shy to speak at first. I should have joined the club earlier.", good: true, skill: "journey" },
            { say: "I was too shy to speak at first. I should have join the club earlier.", good: false, skill: "journey" },
          ],
        },
        {
          partner: "I'm sixty-five. Do you think it's too late for me?",
          te: "నాకు అరవై ఐదేళ్ళు. నాకు ఇక ఆలస్యం అయిపోయిందంటారా?",
          hint: { en: "Encourage her, and say it is never too late.", te: "ధైర్యం చెప్పి, నేర్చుకోవడానికి ఎప్పుడూ ఆలస్యం అవ్వదని చెప్పండి." },
          replies: [
            { say: "Not at all! It's never too late. Better late than never.", good: true, skill: "kind" },
            {
              say: "Well, at sixty-five it will be very hard for you.",
              good: false,
              skill: "kind",
              react: { en: "Oh. That's not very encouraging.", te: "అయ్యో. ఇది అంత ధైర్యం ఇచ్చే మాట కాదు." },
            },
          ],
        },
        {
          partner: "So, what would you advise me to do first?",
          te: "అయితే, ముందు ఏం చేయమని సలహా ఇస్తారు?",
          hint: { en: "Give her advice with If I were you, about the Sunday meetings.", te: "ఆదివారం మీటింగ్‌ల గురించి If I were you తో సలహా ఇవ్వండి." },
          replies: [
            { say: "If I were you, I'd come to our Sunday meetings and just listen at first.", good: true, skill: "advise" },
            { say: "If I am you, I'd come to our Sunday meetings and just listen at first.", good: false, skill: "advise" },
          ],
        },
        {
          partner: "Thank you! I'll come this Sunday.",
          te: "థాంక్స్! ఈ ఆదివారం వస్తాను.",
          hint: { en: "Say you'll be waiting for her at the door, and say goodbye.", te: "గుమ్మం దగ్గర ఆవిడ కోసం ఎదురుచూస్తుంటానని చెప్పి, బై చెప్పండి." },
          replies: [
            { say: "Wonderful! I'll be waiting for you at the door. See you on Sunday!", good: true, skill: "kind" },
            { say: "Wonderful! I'll waiting for you at the door. See you on Sunday!", good: false, skill: "kind" },
          ],
        },
      ],
    },
  ],
};
