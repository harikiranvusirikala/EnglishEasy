import type { ConversationDay } from "../../types";

/** Week 84, Day 6 (CURRICULUM §6): Conversation Day — lessons from mistakes: telling the bank manager about a fake KYC call, and talking a friend through a lost-phone scare. */
export const day: ConversationDay = {
  id: "w84-conversation",
  kind: "conversation",
  title: { en: "Lessons from Mistakes", te: "తప్పుల నుండి పాఠాలు" },
  summary: {
    en: "Use the whole week: talk about a scam call and a missed check-up, and help a friend in a panic.",
    te: "ఈ వారం నేర్చుకున్నదంతా వాడండి: మోసం call, మానేసిన చెకప్ గురించి మాట్లాడండి, కంగారులో ఉన్న స్నేహితురాలికి సహాయం చేయండి.",
  },
  topics: ["bank", "health", "phone", "people"],
  dialogue: {
    id: "d1",
    type: "dialogue",
    title: { en: "Two friends on a bench", te: "బెంచ్ మీద ఇద్దరు స్నేహితులు" },
    lines: [
      { speaker: { en: "Sarala", te: "సరళ" }, voice: "a", en: "Narayana, you look worried. Is everything all right?", te: "నారాయణ గారూ, కంగారుగా కనిపిస్తున్నారు. అంతా బాగానే ఉందా?" },
      { speaker: { en: "Narayana", te: "నారాయణ" }, voice: "b", en: "Yesterday I got a call about my KYC. The caller said my account would be blocked.", te: "నిన్న నా KYC గురించి ఒక call వచ్చింది. నా account block అవుతుందని ఆ call చేసినవాళ్ళు చెప్పారు." },
      { speaker: { en: "Sarala", te: "సరళ" }, voice: "a", en: "Oh no! You didn't share the OTP, did you?", te: "అయ్యో! OTP చెప్పలేదు కదా?" },
      { speaker: { en: "Narayana", te: "నారాయణ" }, voice: "b", en: "No, I didn't. But I almost clicked the link they sent.", te: "లేదు, చెప్పలేదు. కానీ వాళ్ళు పంపిన link దాదాపు నొక్కబోయాను." },
      { speaker: { en: "Sarala", te: "సరళ" }, voice: "a", en: "Thank God! If you had clicked it, they would have taken your money.", te: "దేవుడి దయ! అది నొక్కుంటే, మీ డబ్బులు తీసేసేవాళ్ళు." },
      { speaker: { en: "Narayana", te: "నారాయణ" }, voice: "b", en: "I know. So I called the bank. They said banks never send such links.", te: "అవును. అందుకే బ్యాంక్‌కి ఫోన్ చేశాను. బ్యాంకులు అలాంటి links ఎప్పుడూ పంపవని చెప్పారు." },
      { speaker: { en: "Sarala", te: "సరళ" }, voice: "a", en: "Good. I learned a lesson this year too. I missed my check-up, and my BP went up.", te: "మంచిది. నేను కూడా ఈ ఏడాది ఒక పాఠం నేర్చుకున్నాను. చెకప్ మానేశాను, BP పెరిగింది." },
      { speaker: { en: "Narayana", te: "నారాయణ" }, voice: "b", en: "Oh! Is it under control now?", te: "అయ్యో! ఇప్పుడు కంట్రోల్‌లో ఉందా?" },
      { speaker: { en: "Sarala", te: "సరళ" }, voice: "a", en: "Yes. But if I had gone earlier, the doctor would have found it sooner.", te: "ఉంది. కానీ ఇంకా ముందే వెళ్ళి ఉంటే, డాక్టర్ గారు త్వరగా కనిపెట్టేవారు." },
      { speaker: { en: "Narayana", te: "నారాయణ" }, voice: "b", en: "Well, from now on, we'll both be more careful!", te: "సరే, ఇక నుంచి ఇద్దరం ఇంకా జాగ్రత్తగా ఉందాం!" },
    ],
    questions: [
      {
        prompt: { en: "What are they talking about?", te: "వీళ్ళు దేని గురించి మాట్లాడుకుంటున్నారు?" },
        options: ["Lessons from their mistakes", "A new loan from the bank", "A doctor's new clinic"],
        answer: 0,
      },
      {
        prompt: { en: "What did Narayana almost do?", te: "నారాయణ గారు దాదాపు ఏం చేయబోయారు?" },
        options: ["Click the link", "Share the OTP", "Close his account"],
        answer: 0,
      },
      {
        prompt: { en: "Who did Narayana call?", te: "నారాయణ గారు ఎవరికి ఫోన్ చేశారు?" },
        options: ["The bank", "The police", "Sarala"],
        answer: 0,
      },
      {
        prompt: { en: "What did Sarala miss this year?", te: "ఈ ఏడాది సరళ గారు ఏం మానేశారు?" },
        options: ["Her check-up", "Her bus", "A friend's function"],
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
        en: "A friend asks how the scam call ended. Say you called the bank and it was a fake call.",
        te: "ఆ మోసం call ఏమైందని స్నేహితులు అడిగారు. బ్యాంక్‌కి ఫోన్ చేశారని, అది నకిలీ call అని చెప్పండి.",
      },
      expected: ["I called the bank. It was a fake call.", "It was a fake call. I checked with the bank.", "I called the bank, and it was a scam."],
      options: ["I called the bank. It was a fake call.", "I called bank. It was a fake call.", "I called the bank. It was fake call."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "he-she-s",
      situation: {
        en: "Tell a friend that your neighbour Rahim goes for a check-up every year.",
        te: "మీ పక్కింటి రహీమ్ గారు ప్రతి ఏడాది చెకప్‌కి వెళ్తారని ఒక స్నేహితులకి చెప్పండి.",
      },
      expected: ["Rahim goes for a check-up every year.", "He goes for a check-up every year.", "Rahim gets a check-up every year."],
      options: ["Rahim goes for a check-up every year.", "Rahim go for a check-up every year.", "Rahim goes for a check-up every years."],
      answer: 0,
    },
    {
      id: "s3",
      type: "situation",
      fixIt: "negative-answer",
      situation: {
        en: "Your friend asks: You didn't click that link, did you? You didn't.",
        te: "మీ స్నేహితులు 'ఆ link నొక్కలేదు కదా?' అని అడిగారు. మీరు నొక్కలేదు.",
      },
      expected: ["No, I didn't. I deleted the message.", "No, I didn't.", "No, I didn't click it."],
      options: ["No, I didn't. I deleted the message.", "Yes, I didn't. I deleted the message.", "No, I didn't clicked it."],
      answer: 0,
    },
  ],
  roleplays: [
    {
      id: "r1",
      type: "roleplay",
      title: { en: "After a fake KYC call", te: "నకిలీ KYC call తర్వాత" },
      scene: {
        en: "Yesterday a caller asked you to update your KYC and sent a link. You clicked it, but you shared no OTP. You tell the bank manager.",
        te: "నిన్న ఒకరు KYC update చేయమని ఫోన్ చేసి ఒక link పంపారు. మీరు అది నొక్కారు, కానీ OTP ఏదీ చెప్పలేదు. బ్యాంక్ మేనేజర్‌కి చెప్తున్నారు.",
      },
      partner: { en: "David (the bank manager)", te: "డేవిడ్ (బ్యాంక్ మేనేజర్)" },
      voice: "b",
      skills: [
        { id: "report", label: { en: "Explaining what happened", te: "జరిగింది చెప్పడం" } },
        { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
      ],
      turns: [
        {
          partner: "Good morning. Please sit down. How can I help you?",
          te: "గుడ్ మార్నింగ్. కూర్చోండి. చెప్పండి, ఏం కావాలి?",
          hint: { en: "Say you got a fake KYC call yesterday.", te: "నిన్న మీకు నకిలీ KYC call వచ్చిందని చెప్పండి." },
          replies: [
            { say: "Good morning. I got a fake KYC call yesterday.", good: true, skill: "report" },
            { say: "Good morning. Yesterday I got fake KYC call.", good: false, skill: "report", fixIt: "article" },
          ],
        },
        {
          partner: "I'm sorry. Did you share any OTP or PIN with the caller?",
          te: "అయ్యో. ఆ call చేసినవాళ్ళకి OTP కానీ PIN కానీ ఏమైనా చెప్పారా?",
          hint: { en: "Say no, but say you clicked the link they sent.", te: "లేదు అని, కానీ వాళ్ళు పంపిన link నొక్కారని చెప్పండి." },
          replies: [
            { say: "No, I didn't. But I clicked the link they sent.", good: true, skill: "report" },
            { say: "No, I don't. But I clicked the link they sent.", good: false, skill: "report" },
          ],
        },
        {
          partner: "All right. Don't worry. Many people get these calls.",
          te: "సరే. కంగారు పడకండి. చాలా మందికి ఇలాంటి calls వస్తాయి.",
          hint: { en: "Say you would not have clicked it if you had known it was fake.", te: "నకిలీ అని ముందే తెలిసుంటే, ఆ link నొక్కను కదా అని చెప్పండి." },
          replies: [
            { say: "If I had known it was fake, I wouldn't have clicked it.", good: true, skill: "report" },
            { say: "If I would have known, I wouldn't have clicked it.", good: false, skill: "report" },
          ],
        },
        {
          partner: "I understand. We'll block your card now and send you a new one.",
          te: "అర్థమైంది. ఇప్పుడే మీ card block చేసి, కొత్తది పంపిస్తాం.",
          hint: { en: "Thank him, and ask how many days the new card will take.", te: "థ్యాంక్స్ చెప్పి, కొత్త card రావడానికి ఎన్ని రోజులు పడుతుందని అడగండి." },
          replies: [
            { say: "Thank you. How many days will the new card take?", good: true, skill: "polite" },
            { say: "Thank you. How many day will the new card take?", good: false, skill: "polite", fixIt: "plural" },
          ],
        },
        {
          partner: "About a week. Please change your UPI PIN today as well.",
          te: "దాదాపు ఒక వారం. ఈ రోజే మీ UPI PIN కూడా మార్చండి.",
          hint: { en: "Promise to do it today, thank him, and say goodbye.", te: "ఈ రోజే చేస్తానని చెప్పి, థ్యాంక్స్ చెప్పి, బై చెప్పండి." },
          replies: [
            { say: "I'll do it today. Thank you for your help. Goodbye.", good: true, skill: "polite" },
            {
              say: "Fine. Your bank should stop these calls.",
              good: false,
              skill: "polite",
              react: { en: "We do our best. But these callers are not from our bank.", te: "మేము చేయగలిగింది చేస్తున్నాం. కానీ ఈ calls మా బ్యాంక్ నుంచి రావు." },
            },
          ],
        },
      ],
    },
    {
      id: "r2",
      type: "roleplay",
      title: { en: "A lost-phone scare", te: "ఫోన్ పోయిందనే కంగారు" },
      scene: {
        en: "Your friend Geetha calls you from a neighbour's phone. She can't find her own phone, and her bank apps are on it.",
        te: "మీ స్నేహితురాలు గీత గారు పక్కింటివాళ్ళ ఫోన్ నుంచి కాల్ చేశారు. ఆవిడ ఫోన్ కనిపించట్లేదు, అందులో బ్యాంక్ apps ఉన్నాయి.",
      },
      partner: { en: "Geetha (a friend)", te: "గీత (స్నేహితురాలు)" },
      skills: [
        { id: "calm", label: { en: "Calming and advising", te: "ధైర్యం, సలహా" } },
        { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
      ],
      turns: [
        {
          partner: "Hello, it's Geetha. I'm calling from my neighbour's phone. I can't find my phone!",
          te: "హలో, నేను గీతని. పక్కింటివాళ్ళ ఫోన్ నుంచి చేస్తున్నాను. నా ఫోన్ కనిపించట్లేదు!",
          hint: { en: "Tell her not to worry, and ask where she last used it.", te: "కంగారు పడొద్దని చెప్పి, చివరిసారి ఎక్కడ వాడారని అడగండి." },
          replies: [
            { say: "Don't worry, Geetha. Where did you last use it?", good: true, skill: "calm" },
            { say: "Don't worry, Geetha. Where you last used it?", good: false, skill: "calm", fixIt: "question" },
          ],
        },
        {
          partner: "At the vegetable shop, I think. My bank apps are on it!",
          te: "కూరగాయల షాపులో అనుకుంటా. అందులో నా బ్యాంక్ apps ఉన్నాయి!",
          hint: { en: "Tell her to call the shop first, and to call her bank if it isn't there.", te: "ముందు షాపుకి ఫోన్ చేయమని, అక్కడ లేకపోతే బ్యాంక్‌కి ఫోన్ చేయమని చెప్పండి." },
          replies: [
            { say: "Call the shop first. If it isn't there, call your bank at once.", good: true, skill: "calm" },
            {
              say: "How could you lose it? You should be more careful.",
              good: false,
              skill: "polite",
              react: { en: "Please, I'm already so worried!", te: "అయ్యో, ఇప్పటికే చాలా కంగారుగా ఉంది!" },
            },
          ],
        },
        {
          partner: "Good idea. I'll call the shop now and call you back.",
          te: "మంచి ఆలోచన. ఇప్పుడే షాపుకి ఫోన్ చేసి, మళ్ళీ మీకు చేస్తాను.",
          hint: { en: "Agree, and say you will wait for her call.", te: "సరే అని, ఆవిడ ఫోన్ కోసం ఎదురుచూస్తానని చెప్పండి." },
          replies: [
            { say: "Sure. I'll wait for your call.", good: true, skill: "calm" },
            { say: "Sure. I'll wait your call.", good: false, skill: "calm", fixIt: "preposition" },
          ],
        },
        {
          partner: "Good news! The shopkeeper found it. He kept it safe for me.",
          te: "శుభవార్త! షాపు ఆయనకి దొరికింది. నా కోసం జాగ్రత్తగా దాచారు.",
          hint: { en: "Say you are happy, and tell her to keep a lock on her phone from now on.", te: "సంతోషం అని చెప్పి, ఇక నుంచి ఫోన్‌కి lock పెట్టుకోమని చెప్పండి." },
          replies: [
            { say: "I'm so happy! From now on, keep a lock on your phone.", good: true, skill: "calm" },
            { say: "I'm so happy! From now on, keep lock on your phone.", good: false, skill: "calm", fixIt: "article" },
          ],
        },
        {
          partner: "You're right. If I had lost it, it would have been a big problem. Thank you!",
          te: "నిజమే. పోయుంటే, పెద్ద సమస్య అయ్యేది. థ్యాంక్యూ!",
          hint: { en: "Say she is welcome, and say goodbye kindly.", te: "పర్వాలేదు అని, మర్యాదగా బై చెప్పండి." },
          replies: [
            { say: "You're welcome, Geetha. Take care. Bye!", good: true, skill: "polite" },
            { say: "No mention, Geetha. Take care. Bye!", good: false, skill: "polite", fixIt: "indian-english" },
          ],
        },
      ],
    },
  ],
};
