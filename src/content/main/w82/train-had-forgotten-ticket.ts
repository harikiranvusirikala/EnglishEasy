import type { Lesson } from "../../types";

/** Week 82, Day 2 (CURRICULUM §6): the past perfect for the earlier cause — I realised I had forgotten my ticket. Halfway there, I remembered I hadn't locked the door. */
export const day: Lesson = {
  id: "train-had-forgotten-ticket",
  kind: "lesson",
  title: { en: "I Had Forgotten My Ticket", te: "టికెట్ ఇంట్లోనే మర్చిపోయాను" },
  subtitle: "I realised I had left it at home.",
  summary: {
    en: "Learn to say a mistake you found out about later: I realised I had forgotten my ticket. Halfway there, I remembered I hadn't locked the door.",
    te: "తర్వాత తెలిసిన పొరపాటు గురించి చెప్పడం నేర్చుకుందాం: I realised I had forgotten my ticket. Halfway there, I remembered I hadn't locked the door.",
  },
  seo: {
    title: "I Realised I Had Forgotten in English for Telugu Speakers",
    description:
      "Say I realised I had forgotten my ticket and I remembered I hadn't locked the door. Simple lessons for Telugu speakers on the past perfect.",
  },
  pattern: [
    { text: "I", role: "who" },
    { text: "realised", role: "action" },
    { text: "I had forgotten my ticket.", role: "what" },
  ],
  core: [
    { en: "I realised I had forgotten my ticket.", te: "టికెట్ మర్చిపోయానని అప్పుడు అర్థమైంది.", extra: ["forget"] },
    { en: "Halfway there, I remembered I hadn't locked the door.", te: "సగం దారిలో, తలుపుకి తాళం వేయలేదని గుర్తొచ్చింది.", extra: ["haven't"] },
    { en: "When the TTE came, my phone had switched off.", te: "TTE వచ్చేసరికి నా ఫోన్ ఆఫ్ అయిపోయింది.", extra: ["has"] },
    { en: "I went back home, because I had forgotten my glasses.", te: "కళ్ళద్దాలు మర్చిపోయాను, అందుకే మళ్ళీ ఇంటికి వెళ్ళాను.", extra: ["forget"] },
    { en: "I had booked an e-ticket a week before.", te: "వారం ముందే e-ticket బుక్ చేశాను.", extra: ["book"] },
    { en: "Luckily, I had saved the ticket on my phone.", te: "అదృష్టం కొద్దీ, టికెట్‌ని ముందే ఫోన్‌లో సేవ్ చేసుకున్నాను.", extra: ["save"] },
    { en: "I hadn't eaten anything, so I bought idli at the station.", te: "నేను ఏమీ తినలేదు, అందుకే స్టేషన్‌లో ఇడ్లీ కొనుక్కున్నాను.", extra: ["didn't"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Before you go out today, check your bag. Then say one true sentence about a past trip: I realised I had left my glasses at home.",
    te: "ఈ రోజు బయటికి వెళ్ళే ముందు మీ బ్యాగ్ చూసుకోండి. తర్వాత పాత ప్రయాణం గురించి ఒక నిజమైన వాక్యం చెప్పండి: I realised I had left my glasses at home.",
  },
  words: [
    { en: "realise", te: "అర్థమవడం, గుర్తించడం" },
    { en: "halfway", te: "సగం దారిలో" },
    { en: "TTE", te: "రైలులో టికెట్ చెక్ చేసే అధికారి" },
    { en: "e-ticket", te: "online లో బుక్ చేసిన టికెట్" },
    { en: "switched off", te: "ఆఫ్ అయిపోయింది" },
  ],
  grammar: ["past-perfect", "past-simple"],
  topics: ["travel", "transport", "phone"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "The mistake came first, you found out later", te: "పొరపాటు ముందు, తెలిసింది తర్వాత" },
      body: {
        en: "The mistake happened first, so it takes had: I had forgotten. The moment you knew came later: I realised. Telugu says మర్చిపోయానని గుర్తొచ్చింది.",
        te: "పొరపాటు ముందే జరిగింది, అందుకే had: I had forgotten. మీకు తెలిసింది తర్వాత: I realised. 'మర్చిపోయానని గుర్తొచ్చింది' అదే.",
      },
      bridge: {
        te: ["టికెట్ మర్చిపోయానని", "అప్పుడు అర్థమైంది"],
        en: [
          { text: "I", role: "who" },
          { text: "realised", role: "action" },
          { text: "I had forgotten my ticket.", role: "what" },
        ],
      },
      examples: [
        { en: "I realised I had forgotten my ticket.", te: "టికెట్ మర్చిపోయానని అప్పుడు అర్థమైంది." },
        { en: "Halfway there, I remembered I hadn't locked the door.", te: "సగం దారిలో, తలుపుకి తాళం వేయలేదని గుర్తొచ్చింది." },
        { en: "I hadn't eaten anything, so I bought idli at the station.", te: "నేను ఏమీ తినలేదు, అందుకే స్టేషన్‌లో ఇడ్లీ కొనుక్కున్నాను." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "realised, remembered, found", te: "realised, remembered, found వాడకం" },
      items: [
        {
          form: "I realised I had …",
          useFor: { en: "You suddenly understood a mistake.", te: "ఒక పొరపాటు ఒక్కసారిగా అర్థమైనప్పుడు." },
          example: { en: "I realised I had forgotten my ticket.", te: "టికెట్ మర్చిపోయానని అప్పుడు అర్థమైంది." },
        },
        {
          form: "I remembered I hadn't …",
          useFor: { en: "You thought of something you did not do.", te: "చేయని పని ఒకటి గుర్తొచ్చినప్పుడు." },
          example: { en: "Halfway there, I remembered I hadn't locked the door.", te: "సగం దారిలో, తలుపుకి తాళం వేయలేదని గుర్తొచ్చింది." },
        },
        {
          form: "I found that I had …",
          useFor: { en: "You saw it with your own eyes later.", te: "తర్వాత మీ కళ్ళతో చూసి తెలుసుకున్నప్పుడు." },
          example: { en: "I opened my bag and found that I had brought the wrong ticket.", te: "బ్యాగ్ తెరిచి చూస్తే, తప్పు టికెట్ తెచ్చానని తెలిసింది." },
        },
        {
          form: "because I had …",
          useFor: { en: "Give the earlier reason for a problem.", te: "సమస్యకి ముందే జరిగిన కారణం చెప్పడానికి." },
          example: { en: "I went back home, because I had forgotten my glasses.", te: "కళ్ళద్దాలు మర్చిపోయాను, అందుకే మళ్ళీ ఇంటికి వెళ్ళాను." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      wrong: "I realised I had forget my ticket.",
      right: "I realised I had forgotten my ticket.",
      why: {
        en: "After had, use forms like forgotten, left and eaten; had forget is never right.",
        te: "had తర్వాత forgotten, left, eaten లాంటి form వస్తుంది; had forget ఎప్పుడూ తప్పే.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "negative-answer",
      wrong: "You didn't bring the ticket? Yes, I left it at home.",
      right: "You didn't bring the ticket? No, I left it at home.",
      why: {
        en: "You did not bring it, so English starts with No; Telugu అవును agrees with the question instead.",
        te: "మీరు తేలేదు, అందుకే ఇంగ్లీష్‌లో No; తెలుగు 'అవును' ప్రశ్నతో ఒప్పుకుంటుంది.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "question",
      prompt: {
        en: "Your phone has switched off. Ask the TTE politely if you can show your Aadhaar card.",
        te: "మీ ఫోన్ ఆఫ్ అయిపోయింది. Aadhaar card చూపించొచ్చా అని TTE గారిని మర్యాదగా అడగండి.",
      },
      options: ["Can I show my Aadhaar card instead?", "I can show my Aadhaar card instead?", "Can I showing my Aadhaar card instead?"],
      answer: 0,
      why: {
        en: "In a question, can comes before I; Telugu keeps the same order and only adds ఆ at the end.",
        te: "ప్రశ్నలో can, I కంటే ముందు వస్తుంది; తెలుగులో వరుస మారదు, చివర 'ఆ?' చేరుస్తాం అంతే.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "Halfway there, I remembered I ___ locked the door.",
      te: "సగం దారిలో, తలుపుకి తాళం వేయలేదని గుర్తొచ్చింది.",
      options: ["hadn't", "haven't", "wasn't"],
      answer: 0,
      why: {
        en: "Not locking came before remembering, and the story is past, so use hadn't.",
        te: "తాళం వేయకపోవడం గుర్తురావడం కంటే ముందు జరిగింది; కథ గతంలో, అందుకే hadn't.",
      },
    },
    {
      id: "p3",
      type: "choose",
      prompt: {
        en: "Your friend Swapna says: When I got to the station, I realised I had left my glasses at home. What happened first?",
        te: "మీ స్నేహితురాలు స్వప్న గారు When I got to the station, I realised I had left my glasses at home అన్నారు. ముందు ఏం జరిగింది?",
      },
      options: ["She left her glasses at home.", "She got to the station.", "She bought new glasses."],
      answer: 0,
      why: {
        en: "Had left shows the earlier event: the glasses stayed at home before the trip began.",
        te: "had left ముందు జరిగిన పనిని చూపిస్తుంది: ప్రయాణం మొదలవకముందే కళ్ళద్దాలు ఇంట్లో ఉండిపోయాయి.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "he-she-s",
      sentence: "The TTE check every ticket, so I always carry my ID.",
      wrongIndex: 2,
      fix: "The TTE checks every ticket, so I always carry my ID.",
      why: {
        en: "The TTE is one person, like he, so the verb takes s.",
        te: "TTE ఒక్కరే, he లాగా; అందుకే verb కి s వస్తుంది.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "preposition",
      situation: {
        en: "The TTE asks for your ticket. You found out on the train that you had left it at home. Tell him.",
        te: "TTE గారు టికెట్ అడిగారు. టికెట్ ఇంట్లోనే వదిలేశారని మీకు రైలులోనే తెలిసింది. ఆయనకి చెప్పండి.",
      },
      expected: [
        "Sorry, I realised I had left my ticket at home.",
        "Sorry, I had forgotten my ticket at home.",
        "Sorry, I realised on the train that I had left my ticket at home.",
      ],
      options: [
        "Sorry, I realised I had left my ticket at home.",
        "Sorry, I realised I had leave my ticket at home.",
        "Sorry, I realised I had left my ticket in home.",
      ],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "plural",
      situation: {
        en: "The TTE asks how many tickets you have. You booked one for yourself and one for your cousin.",
        te: "మీ దగ్గర ఎన్ని టికెట్లు ఉన్నాయని TTE గారు అడిగారు. మీకొకటి, మీ కజిన్‌కి ఒకటి బుక్ చేశారు.",
      },
      expected: ["I have two tickets, for me and my cousin.", "Two tickets, for me and my cousin.", "I booked two tickets online."],
      options: [
        "I have two tickets, for me and my cousin.",
        "I have two ticket, for me and my cousin.",
        "I am having two tickets, for me and my cousin.",
      ],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "The TTE on the night train", te: "రాత్రి రైలులో TTE" },
    scene: {
      en: "You are on the night train to Hyderabad. You had booked an e-ticket, but your phone died on the way. The TTE comes to your berth.",
      te: "మీరు హైదరాబాద్ వెళ్ళే రాత్రి రైలులో ఉన్నారు. e-ticket బుక్ చేశారు, కానీ దారిలో ఫోన్ ఆఫ్ అయిపోయింది. TTE గారు మీ బెర్త్ దగ్గరికి వచ్చారు.",
    },
    partner: { en: "Gopal (the TTE)", te: "గోపాల్ (TTE)" },
    voice: "b",
    skills: [
      { id: "had", label: { en: "Explaining what had happened", te: "ముందే జరిగింది వివరించడం" } },
      { id: "polite", label: { en: "Staying polite", te: "మర్యాదగా ఉండటం" } },
    ],
    turns: [
      {
        partner: "Good evening. Ticket, please.",
        te: "గుడ్ ఈవెనింగ్. టికెట్ చూపించండి.",
        hint: { en: "Say sorry: you booked online, but your phone stopped working on the way.", te: "సారీ చెప్పండి: online లో బుక్ చేశారు, కానీ దారిలో ఫోన్ ఆగిపోయింది." },
        replies: [
          { say: "Sorry, sir. I had booked online, but my phone died on the way.", good: true, skill: "had" },
          { say: "Sorry, sir. I had book online, but my phone died on the way.", good: false, skill: "had" },
        ],
      },
      {
        partner: "I see. Do you have any ID with you?",
        te: "అలాగా. మీ దగ్గర ఏదైనా ID ఉందా?",
        hint: { en: "Say yes, and offer your Aadhaar card.", te: "ఉంది అని చెప్పి, మీ Aadhaar card ఇవ్వండి." },
        replies: [
          { say: "Yes, sir. Here is my Aadhaar card.", good: true, skill: "polite" },
          {
            say: "Why are you asking? I told you I booked online!",
            good: false,
            skill: "polite",
            react: { en: "Sorry, but I have to check. The rules are the same for everyone.", te: "సారీ అండీ, కానీ చెక్ చేయాలి. రూల్స్ అందరికీ ఒకటే." },
          },
        ],
      },
      {
        partner: "Thank you. Your name is on the chart. Coach S3, berth 24.",
        te: "థ్యాంక్యూ. చార్ట్‌లో మీ పేరు ఉంది. కోచ్ S3, బెర్త్ 24.",
        hint: { en: "Thank him, and say you were afraid you had lost your seat.", te: "ఆయనకి థ్యాంక్స్ చెప్పి, మీ సీటు పోయిందేమో అని భయపడ్డారని చెప్పండి." },
        replies: [
          { say: "Thank you so much. I thought I had lost my seat.", good: true, skill: "had" },
          { say: "Thank you so much. I thought I had lose my seat.", good: false, skill: "had" },
        ],
      },
      {
        partner: "No problem. Next time, charge your phone before the journey.",
        te: "పర్లేదండీ. ఈసారి ప్రయాణానికి ముందే ఫోన్ ఛార్జ్ చేసుకోండి.",
        hint: { en: "Agree, and say you will also keep a paper copy.", te: "ఒప్పుకుని, ఒక పేపర్ కాపీ కూడా దగ్గర ఉంచుకుంటానని చెప్పండి." },
        replies: [
          { say: "Yes, I will. I'll keep a printout too.", good: true, skill: "polite" },
          { say: "Yes, I will. I'll keep printout too.", good: false, skill: "polite", fixIt: "article" },
        ],
      },
    ],
  },
};
