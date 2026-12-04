import type { Lesson } from "../../types";

/** Week 115, Day 5 (CURRICULUM §6): the present perfect about your own learning, and getting used to — I've learned to book train tickets on the app. */
export const day: Lesson = {
  id: "tech-change-ive-learned-to",
  kind: "lesson",
  title: { en: "I've Learned to Book Tickets Online", te: "ఆన్‌లైన్‌లో టికెట్లు బుక్ చేయడం నేర్చుకున్నాను" },
  subtitle: "I've learned to … I'm getting used to …",
  summary: {
    en: "Talk about the new things you can do: I've learned to book train tickets on the app. I'm slowly getting used to paying by phone.",
    te: "మీరు కొత్తగా నేర్చుకున్న పనుల గురించి మాట్లాడదాం: I've learned to book train tickets on the app. I'm slowly getting used to paying by phone.",
  },
  seo: {
    title: "I've Learned To and Getting Used To in English for Telugu Speakers",
    description:
      "Say I've learned to book tickets on the app and I'm getting used to paying by phone. Simple lessons for Telugu speakers on new skills.",
  },
  pattern: [
    { text: "I've", role: "who" },
    { text: "learned to book", role: "action" },
    { text: "train tickets", role: "what" },
    { text: "on the app.", role: "what" },
  ],
  core: [
    { en: "I've learned to book train tickets on the app.", te: "app లో train టికెట్లు బుక్ చేయడం నేర్చుకున్నాను.", extra: ["booking"] },
    { en: "I'm slowly getting used to paying by phone.", te: "ఫోన్‌తో pay చేయడం నాకు మెల్లగా అలవాటవుతోంది.", extra: ["pay"] },
    { en: "I've learned to make video calls on my own.", te: "ఎవరి సహాయం లేకుండా video calls చేయడం నేర్చుకున్నాను.", extra: ["by"] },
    { en: "Have you learned to use the new app?", te: "కొత్త app వాడటం నేర్చుకున్నారా?", extra: ["Did"] },
    { en: "My neighbour has shown me how to download the app.", te: "app ని ఎలా download చేయాలో మా పక్కింటాయన చూపించారు.", extra: ["show"] },
    { en: "At first it was difficult, but now I'm used to it.", te: "మొదట్లో కష్టంగా ఉండేది, కానీ ఇప్పుడు అలవాటైపోయింది.", extra: ["using"] },
    { en: "I still haven't learned to pay bills online.", te: "online లో bills కట్టడం ఇంకా నేర్చుకోలేదు.", extra: ["didn't"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Tell someone one thing you have learned to do on your phone, starting with I've learned to.",
    te: "మీ ఫోన్‌లో కొత్తగా నేర్చుకున్న ఒక పని గురించి I've learned to తో మొదలుపెట్టి ఎవరికైనా చెప్పండి.",
  },
  words: [
    { en: "download", te: "డౌన్‌లోడ్ చేయడం (ఫోన్‌లోకి తెచ్చుకోవడం)" },
    { en: "password", te: "పాస్‌వర్డ్ (రహస్య పదం)" },
    { en: "notification", te: "ఫోన్ పైన వచ్చే చిన్న సందేశం" },
    { en: "home screen", te: "ఫోన్ తెరవగానే కనిపించే మొదటి స్క్రీన్" },
    { en: "online booking", te: "ఆన్‌లైన్‌లో బుక్ చేయడం" },
  ],
  grammar: ["present-perfect", "gerunds-infinitives"],
  topics: ["technology", "phone", "travel"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "I've learned to …: a new skill", te: "I've learned to …: కొత్తగా నేర్చుకున్నది" },
      body: {
        en: "For a new skill you have now, say I've learned to + verb. For something new that feels easier day by day, say I'm getting used to + -ing.",
        te: "ఇప్పుడు వచ్చిన కొత్త పనికి I've learned to + verb. రోజురోజుకీ అలవాటవుతున్న కొత్త విషయానికి I'm getting used to + -ing.",
      },
      bridge: {
        te: ["నేను", "app లో", "train టికెట్లు", "బుక్ చేయడం నేర్చుకున్నాను"],
        en: [
          { text: "I've", role: "who" },
          { text: "learned to book", role: "action" },
          { text: "train tickets", role: "what" },
          { text: "on the app.", role: "what" },
        ],
      },
      examples: [
        { en: "I've learned to book train tickets on the app.", te: "app లో train టికెట్లు బుక్ చేయడం నేర్చుకున్నాను." },
        { en: "I'm slowly getting used to paying by phone.", te: "ఫోన్‌తో pay చేయడం నాకు మెల్లగా అలవాటవుతోంది." },
        { en: "At first it was difficult, but now I'm used to it.", te: "మొదట్లో కష్టంగా ఉండేది, కానీ ఇప్పుడు అలవాటైపోయింది." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Learned to, getting used to or used to?", te: "learned to, getting used to, used to: తేడా" },
      items: [
        {
          form: "I've learned to + verb",
          useFor: { en: "A new skill you have now.", te: "ఇప్పుడు మీకు వచ్చిన కొత్త పని." },
          example: { en: "I've learned to make video calls on my own.", te: "ఎవరి సహాయం లేకుండా video calls చేయడం నేర్చుకున్నాను." },
        },
        {
          form: "I'm getting used to + -ing",
          useFor: { en: "Something new that feels easier day by day.", te: "రోజురోజుకీ సులువవుతున్న కొత్త విషయం." },
          example: { en: "I'm getting used to the new home screen.", te: "కొత్త home screen నాకు అలవాటవుతోంది." },
        },
        {
          form: "used to + verb",
          useFor: { en: "An old habit that has stopped.", te: "ఇప్పుడు ఆగిపోయిన పాత అలవాటు." },
          example: { en: "We used to stand in the queue for train tickets.", te: "train టికెట్ల కోసం క్యూలో నిలబడేవాళ్ళం." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "duration",
      wrong: "I am using this app for two months.",
      right: "I've been using this app for two months.",
      why: {
        en: "With for or since, English needs have been + -ing; am using fits only what is happening right now.",
        te: "for, since ఉంటే have been + -ing కావాలి; am using ఇప్పుడు ఈ క్షణం జరిగేదానికే సరిపోతుంది.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      wrong: "I'm getting used to pay by phone.",
      right: "I'm getting used to paying by phone.",
      why: {
        en: "In getting used to, the to is not the to of to go, so the verb after it takes -ing.",
        te: "getting used to లోని to అనేది to go లోని to కాదు, అందుకే తర్వాత వచ్చే verb కి -ing.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "he-she-s",
      prompt: {
        en: "A friend asks who helps you with the phone. Say your young neighbour Imran shows you every new feature.",
        te: "ఫోన్ విషయంలో మీకు ఎవరు సహాయం చేస్తారని స్నేహితులు అడిగారు. పక్కింటి యువకుడు ఇమ్రాన్ ప్రతి కొత్త feature చూపిస్తారని చెప్పండి.",
      },
      options: [
        "My neighbour Imran shows me every new feature.",
        "My neighbour Imran show me every new feature.",
        "My neighbour Imran is showing me every new feature always.",
      ],
      answer: 0,
      why: {
        en: "One person takes s on the verb, and a habit takes the plain verb, not -ing.",
        te: "ఒక్కరి గురించి అయితే verb కి s; అలవాటుకి -ing కాదు, మామూలు verb.",
      },
    },
    {
      id: "p2",
      type: "readIt",
      kind: "message",
      heading: "Rail Tickets App",
      lines: ["This app has been updated.", "Tap to see what's new.", "New: bigger letters for easy reading.", "Your saved passengers are safe."],
      prompt: { en: "This notification came on your phone. What does it ask you to do?", te: "ఈ notification మీ ఫోన్‌కి వచ్చింది. ఇది మిమ్మల్ని ఏం చేయమంటోంది?" },
      options: ["Tap to see what's new", "Pay to update the app", "Save your passengers again"],
      answer: 0,
      why: {
        en: "The second line asks you to tap the message to see the changes; it asks for no money.",
        te: "రెండో లైన్ మార్పులు చూడటానికి message మీద tap చేయమంటోంది; డబ్బులు ఏమీ అడగడం లేదు.",
      },
      say: "This app has been updated. Tap to see what's new.",
    },
    {
      id: "p3",
      type: "fillBlank",
      sentence: "___ you learned to book tickets online yet?",
      te: "ఆన్‌లైన్‌లో టికెట్లు బుక్ చేయడం నేర్చుకున్నారా?",
      options: ["Have", "Did", "Are"],
      answer: 0,
      why: {
        en: "Learned with yet needs have, and in a question have comes before you.",
        te: "learned, yet ఉంటే have కావాలి; ప్రశ్నలో have, you కంటే ముందు వస్తుంది.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "state-ing",
      sentence: "Now I am knowing the password for my bank app.",
      wrongIndex: 3,
      fix: "Now I know the password for my bank app.",
      why: {
        en: "Know is a state of the mind, so it never takes -ing, even when you mean now.",
        te: "know మనసులో ఉండే స్థితి, అందుకే ఇప్పటి గురించి అయినా దానికి -ing రాదు.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "article",
      situation: {
        en: "A friend asks what new thing you can do. Say you can book bus tickets on the phone now.",
        te: "కొత్తగా ఏం చేయగలుగుతున్నారని స్నేహితులు అడిగారు. ఇప్పుడు ఫోన్‌లో bus టికెట్లు బుక్ చేయగలరని చెప్పండి.",
      },
      expected: ["I've learned to book bus tickets on the phone.", "I've learned to book bus tickets online.", "I can book bus tickets on the phone now."],
      options: ["I've learned to book bus tickets on the phone.", "I've learned to book bus tickets on phone.", "I've learned booking bus tickets on the phone."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "be",
      situation: {
        en: "Imran asks if paying by phone is still hard for you. Say it is getting easier slowly.",
        te: "ఫోన్‌తో pay చేయడం ఇంకా కష్టంగా ఉందా అని ఇమ్రాన్ అడిగారు. మెల్లగా సులువవుతోందని చెప్పండి.",
      },
      expected: ["I'm slowly getting used to it.", "I'm getting used to paying by phone.", "It's getting easier day by day."],
      options: ["I'm slowly getting used to it.", "I slowly getting used to it.", "I slowly got used to it since last month."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "A new app screen", te: "app లో కొత్త స్క్రీన్" },
    scene: {
      en: "You use a train app for online booking, but today it looks different. Imran, your young neighbour, is going past your door.",
      te: "online booking కోసం మీరు ఒక train app వాడతారు, కానీ ఈ రోజు అది వేరేగా కనిపిస్తోంది. పక్కింటి యువకుడు ఇమ్రాన్ మీ ఇంటి ముందు నుంచి వెళ్తున్నారు.",
    },
    partner: { en: "Imran (a young neighbour)", te: "ఇమ్రాన్ (పక్కింటి యువకుడు)" },
    voice: "b",
    skills: [
      { id: "learn", label: { en: "Talking about new skills", te: "కొత్తగా నేర్చుకున్నవి చెప్పడం" } },
      { id: "polite", label: { en: "Asking politely", te: "మర్యాదగా అడగడం" } },
    ],
    turns: [
      {
        partner: "Hello! Is everything okay? You look a little worried.",
        te: "హలో! అంతా బాగానే ఉందా? కొంచెం కంగారుగా కనిపిస్తున్నారు.",
        hint: { en: "Say your train app has changed, and ask him politely for help.", te: "మీ train app మారిపోయిందని చెప్పి, సహాయం చేయమని మర్యాదగా అడగండి." },
        replies: [
          { say: "Hello, Imran. My train app has been updated. Could you help me, please?", good: true, skill: "polite" },
          { say: "My train app has changed. Can you show me the new screen, please?", good: true, skill: "polite" },
          {
            say: "Come and fix my phone. It's not working again.",
            good: false,
            skill: "polite",
            react: { en: "Oh! Sure, but please tell me what's wrong first.", te: "ఓ! సరే అండీ, కానీ ముందు ఏమైందో చెప్పండి." },
          },
        ],
      },
      {
        partner: "Of course. See this notification? Tap it to see what's new.",
        te: "తప్పకుండా. ఈ notification చూశారా? కొత్తవేంటో చూడటానికి దాని మీద tap చేయండి.",
        hint: { en: "Say you have done it, and ask where to book a ticket now.", te: "చేశానని చెప్పి, ఇప్పుడు టికెట్ ఎక్కడ బుక్ చేయాలో అడగండి." },
        replies: [
          { say: "I've tapped it. Where do I book a ticket now?", good: true, skill: "learn" },
          { say: "I've tapped it. Where I book a ticket now?", good: false, skill: "learn", fixIt: "question" },
        ],
      },
      {
        partner: "Tap Book Ticket on the home screen, then choose your train. It's easy!",
        te: "home screen మీద Book Ticket నొక్కి, మీ train ఎంచుకోండి. చాలా సులువు!",
        hint: { en: "Say you have done it, and say how the app feels to you now.", te: "చేశానని చెప్పి, ఇప్పుడు ఆ app మీకు ఎలా అనిపిస్తోందో చెప్పండి." },
        replies: [
          { say: "Done! I'm slowly getting used to this app.", good: true, skill: "learn" },
          { say: "Done! Now this app very easy for me.", good: false, skill: "learn", fixIt: "be" },
        ],
      },
      {
        partner: "Great! One more thing: never share your password or OTP with anyone.",
        te: "బాగుంది! ఇంకో విషయం: మీ password గానీ, OTP గానీ ఎవరికీ చెప్పకండి.",
        hint: { en: "Say the bank tells you the same, thank him, and say goodbye.", te: "బ్యాంక్ కూడా అదే చెప్తుందని చెప్పి, థాంక్స్ చెప్పి, బై చెప్పండి." },
        replies: [
          { say: "Yes, the bank tells us that too. Thank you so much, Imran!", good: true, skill: "polite" },
          { say: "Yes, the bank tell us that too. Thank you so much, Imran!", good: false, skill: "polite", fixIt: "he-she-s" },
        ],
      },
    ],
  },
};
