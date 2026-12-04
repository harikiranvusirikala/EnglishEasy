import type { Lesson } from "../../types";

/** Week 85, Day 3 (CURRICULUM §6): as long as for conditions — You can borrow my scooter as long as you bring it back by six. */
export const day: Lesson = {
  id: "just-in-case-as-long-as",
  kind: "lesson",
  title: { en: "As Long As …", te: "… అయితే చాలు" },
  subtitle: "as long as you bring it back by six",
  summary: {
    en: "Learn to say yes with a condition: You can borrow my scooter as long as you bring it back by six. The milk will stay fresh as long as it's in the fridge.",
    te: "ఒక షరతుతో 'సరే' అనడం నేర్చుకుందాం: You can borrow my scooter as long as you bring it back by six. The milk will stay fresh as long as it's in the fridge.",
  },
  seo: {
    title: "As Long As for Conditions in English for Telugu Speakers",
    description:
      "Say You can borrow my scooter as long as you bring it back by six. Simple lessons for Telugu speakers on saying yes with a condition.",
  },
  pattern: [
    { text: "You", role: "who" },
    { text: "can borrow", role: "action" },
    { text: "my scooter", role: "what" },
    { text: "as long as you bring it back.", role: "when" },
  ],
  core: [
    { en: "You can borrow my scooter as long as you bring it back by six.", te: "ఆరింటికల్లా తిరిగి తెచ్చిస్తే చాలు, నా scooter తీసుకెళ్ళొచ్చు.", extra: ["will"] },
    { en: "The milk will stay fresh as long as it's in the fridge.", te: "fridge లో ఉంటే చాలు, పాలు పాడవకుండా ఉంటాయి.", extra: ["stays"] },
    { en: "I don't mind the music as long as it stops by ten.", te: "పదింటికల్లా ఆగిపోతే చాలు, ఆ పాటలతో నాకు ఇబ్బంది లేదు.", extra: ["will"] },
    { en: "Any day is fine, as long as you call me first.", te: "ముందు ఫోన్ చేస్తే చాలు, ఏ రోజైనా పర్వాలేదు.", extra: ["calls"] },
    { en: "As long as we leave by seven, we'll reach on time.", te: "ఏడింటికల్లా బయలుదేరితే చాలు, టైమ్‌కి చేరుకుంటాం.", extra: ["leaves"] },
    { en: "You can keep the book for a week, as long as you take care of it.", te: "జాగ్రత్తగా చూసుకుంటే చాలు, పుస్తకం వారం రోజులు మీ దగ్గర ఉంచుకోవచ్చు.", extra: ["will"] },
    { en: "You can ride it as long as you wear a helmet.", te: "helmet పెట్టుకుంటే చాలు, నడపొచ్చు.", extra: ["wears"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Lend something small today, a pen or a book, and add one condition: You can take it as long as …",
    te: "ఈ రోజు ఎవరికైనా పెన్ను లాంటి చిన్న వస్తువు గానీ, పుస్తకం గానీ ఇవ్వండి; ఒక షరతు చేర్చండి: You can take it as long as …",
  },
  words: [
    { en: "as long as", te: "… అయితే చాలు" },
    { en: "lend", te: "ఎరువు ఇవ్వడం, కొన్నాళ్ళకి ఇవ్వడం" },
    { en: "full tank", te: "నిండా పెట్రోల్ ఉన్న ట్యాంక్" },
    { en: "scratch", te: "గీత, గీరుకుపోవడం" },
    { en: "take care of", te: "జాగ్రత్తగా చూసుకోవడం" },
  ],
  grammar: ["conditionals", "can-could", "present-perfect"],
  topics: ["neighbours", "home", "transport"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "As long as: yes, with one condition", te: "As long as: సరే, కానీ ఒక షరతు" },
      body: {
        en: "As long as means only if. You say yes and give one condition: You can borrow it as long as you bring it back. After as long as, use the present.",
        te: "As long as అంటే '… అయితే చాలు'. సరే అంటూనే ఒక షరతు పెడతాం. as long as తర్వాత present వాడాలి, will రాదు.",
      },
      bridge: {
        te: ["ఆరింటికల్లా తెచ్చిస్తే చాలు,", "నా scooter", "తీసుకెళ్ళొచ్చు"],
        en: [
          { text: "You", role: "who" },
          { text: "can borrow", role: "action" },
          { text: "my scooter", role: "what" },
          { text: "as long as you bring it back by six.", role: "when" },
        ],
      },
      examples: [
        { en: "You can borrow my scooter as long as you bring it back by six.", te: "ఆరింటికల్లా తిరిగి తెచ్చిస్తే చాలు, నా scooter తీసుకెళ్ళొచ్చు." },
        { en: "The milk will stay fresh as long as it's in the fridge.", te: "fridge లో ఉంటే చాలు, పాలు పాడవకుండా ఉంటాయి." },
        { en: "I don't mind the music as long as it stops by ten.", te: "పదింటికల్లా ఆగిపోతే చాలు, ఆ పాటలతో నాకు ఇబ్బంది లేదు." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "As long as, unless or in case?", te: "As long as, unless, in case: ఏది?" },
      items: [
        {
          form: "as long as",
          useFor: { en: "Yes, with one condition.", te: "సరే, కానీ ఒక షరతుతో." },
          example: { en: "You can borrow my scooter as long as you bring it back by six.", te: "ఆరింటికల్లా తిరిగి తెచ్చిస్తే చాలు, నా scooter తీసుకెళ్ళొచ్చు." },
        },
        {
          form: "unless",
          useFor: { en: "No, except in one case.", te: "వద్దు, ఒక్క సందర్భంలో తప్ప." },
          example: { en: "Don't ride it unless you have a licence.", te: "licence ఉంటే తప్ప, దాన్ని నడపకండి." },
        },
        {
          form: "in case",
          useFor: { en: "Getting ready for a problem.", te: "ఏదైనా సమస్య వస్తుందేమో అని ముందే సిద్ధం అవ్వడం." },
          example: { en: "Take my raincoat in case it rains.", te: "వర్షం పడుతుందేమో, నా raincoat తీసుకెళ్ళండి." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      wrong: "You can borrow it as long as you will bring it back by six.",
      right: "You can borrow it as long as you bring it back by six.",
      why: {
        en: "After as long as, use the present, even for later; Telugu తెచ్చిస్తే has no will in it either.",
        te: "as long as తర్వాత present మాత్రమే, తర్వాత జరిగేదైనా; తెలుగు 'తెచ్చిస్తే' లో కూడా will లేదు.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "duration",
      wrong: "I am using this scooter for ten years.",
      right: "I've had this scooter for ten years.",
      why: {
        en: "For a time that started in the past and goes on now, English uses have with for; Telugu పదేళ్ళుగా uses the present.",
        te: "గతంలో మొదలై ఇప్పటికీ సాగుతుంటే have, for వాడాలి; తెలుగు 'పదేళ్ళుగా వాడుతున్నాను' present లా ఉన్నా ఇంగ్లీష్‌లో అలా కాదు.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "be",
      prompt: {
        en: "Your neighbour Imran wants to borrow your ladder. Say yes, but he must be careful.",
        te: "పక్కింటి ఇమ్రాన్ గారు మీ నిచ్చెన అడుగుతున్నారు. సరే అనండి, కానీ ఆయన జాగ్రత్తగా ఉండాలి.",
      },
      options: ["Sure, as long as you are careful.", "Sure, as long as you careful.", "Sure, as long as you will be careful."],
      answer: 0,
      why: {
        en: "Careful needs are before it, and as long as takes the present, so there is no will.",
        te: "careful ముందు are కావాలి; as long as తర్వాత present, అందుకే will రాదు.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "The milk will stay fresh as long as it ___ in the fridge.",
      te: "fridge లో ఉంటే చాలు, పాలు పాడవకుండా ఉంటాయి.",
      options: ["is", "will be", "are"],
      answer: 0,
      why: {
        en: "After as long as, use the present; milk can't be counted, so it takes is, though Telugu పాలు sounds plural.",
        te: "as long as తర్వాత present వాడాలి; milk ని లెక్కపెట్టలేం, తెలుగులో 'పాలు' బహువచనంలా ఉన్నా ఇంగ్లీష్‌లో is.",
      },
    },
    {
      id: "p3",
      type: "choose",
      prompt: {
        en: "Your friend Anitha says: You can stay with me in Hyderabad as long as you don't mind a small room. What does she mean?",
        te: "మీ స్నేహితురాలు అనిత గారు You can stay with me in Hyderabad as long as you don't mind a small room అన్నారు. ఆవిడ ఉద్దేశం ఏంటి?",
      },
      options: [
        "You are welcome, if a small room is fine with you.",
        "You can stay only for a short time.",
        "You can't stay, because the room is small.",
      ],
      answer: 0,
      why: {
        en: "Here as long as gives a condition, not a time; she says yes if the room suits you.",
        te: "ఇక్కడ as long as ఒక షరతు, కాలం కాదు; గది మీకు సరిపోతే రమ్మంటున్నారు.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "he-she-s",
      sentence: "Imran lend his scooter to anyone, as long as they ride carefully.",
      wrongIndex: 1,
      fix: "Imran lends his scooter to anyone, as long as they ride carefully.",
      why: {
        en: "One person, like he, takes s on the verb, even in a sentence with as long as.",
        te: "ఒక్కరైతే (he లాగా) verb కి s చేర్చాలి; as long as ఉన్న వాక్యంలో కూడా అంతే.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      situation: {
        en: "Your friend Kavitha wants to borrow your umbrella. Say yes, with one condition: back by evening.",
        te: "మీ స్నేహితురాలు కవిత గారు మీ గొడుగు అడుగుతున్నారు. సరే అనండి, ఒక షరతుతో: సాయంత్రానికల్లా తిరిగివ్వాలి.",
      },
      expected: ["Sure, as long as you bring it back by evening.", "Yes, as long as you return it by evening.", "Of course, as long as I get it back by evening."],
      options: ["Sure, as long as you bring it back by evening.", "Sure, as long as you will bring it back by evening.", "Sure, unless you bring it back by evening."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "duration",
      situation: {
        en: "A friend asks how long you have had your old scooter. You bought it twelve years ago.",
        te: "మీ పాత scooter ఎన్నేళ్ళుగా మీ దగ్గర ఉందని స్నేహితులు అడిగారు. పన్నెండేళ్ళ క్రితం కొన్నారు.",
      },
      expected: ["I've had it for twelve years.", "I have had it for twelve years.", "For twelve years."],
      options: ["I've had it for twelve years.", "I am having it for twelve years.", "I've had it since twelve years."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Lending your scooter", te: "మీ scooter ఇవ్వడం" },
    scene: {
      en: "Your neighbour Imran's bike is at the mechanic's. He comes to your door to ask for your scooter.",
      te: "పక్కింటి ఇమ్రాన్ గారి బైక్ మెకానిక్ దగ్గర ఉంది. మీ scooter అడగడానికి ఆయన మీ ఇంటికి వచ్చారు.",
    },
    partner: { en: "Imran (a neighbour)", te: "ఇమ్రాన్ (పక్కింటాయన)" },
    voice: "b",
    skills: [
      { id: "aslong", label: { en: "Giving a condition", te: "షరతు పెట్టడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Hello! My bike is at the mechanic's. Could I borrow your scooter today?",
        te: "హలో! నా బైక్ మెకానిక్ దగ్గర ఉంది. ఈ రోజు మీ scooter ఇస్తారా?",
        hint: { en: "Say yes, with one condition: he brings it back by six.", te: "సరే అనండి, ఒక షరతుతో: ఆరింటికల్లా తిరిగి తేవాలి." },
        replies: [
          { say: "Sure, as long as you bring it back by six.", good: true, skill: "aslong" },
          { say: "Sure, as long as you will bring it back by six.", good: false, skill: "aslong" },
        ],
      },
      {
        partner: "Of course. I only need it for the bank and the market.",
        te: "తప్పకుండా. బ్యాంక్‌కి, మార్కెట్‌కి మాత్రమే కావాలి.",
        hint: { en: "Say that's fine if he wears the helmet, and tell him it's on the shelf.", te: "helmet పెట్టుకుంటే పర్వాలేదని చెప్పి, అది అలమారలో ఉందని చెప్పండి." },
        replies: [
          { say: "That's fine, as long as you wear the helmet. It's on the shelf.", good: true, skill: "aslong" },
          {
            say: "Fine. But last time you brought it back with a scratch.",
            good: false,
            skill: "polite",
            react: { en: "Oh, I'm sorry about that. I'll be very careful this time.", te: "అయ్యో, సారీ అండీ. ఈసారి చాలా జాగ్రత్తగా ఉంటాను." },
          },
        ],
      },
      {
        partner: "Thank you! Is there enough petrol in it?",
        te: "థాంక్యూ! దాంట్లో పెట్రోల్ సరిపోతుందా?",
        hint: { en: "Say there is a little, and ask him to fill it up on the way back.", te: "కొంచెం ఉందని చెప్పి, తిరిగి వచ్చేటప్పుడు నింపించమని అడగండి." },
        replies: [
          { say: "There's a little. Please fill the tank on the way back.", good: true, skill: "polite" },
          { say: "There's a little. Could you fill the tank on the way back?", good: true, skill: "polite" },
          { say: "There's a little. Please fill tank on the way back.", good: false, skill: "polite", fixIt: "article" },
        ],
      },
      {
        partner: "No problem. I'll bring it back by five with a full tank. Thanks a lot!",
        te: "పర్వాలేదు. ఐదింటికల్లా ట్యాంక్ నిండా పెట్రోల్‌తో తెచ్చిస్తాను. చాలా థాంక్స్!",
        hint: { en: "Say it's no trouble, and wish him a good day.", te: "ఇబ్బందేమీ లేదని చెప్పి, ఆయనకి మంచి రోజు కావాలని చెప్పండి." },
        replies: [
          { say: "No trouble at all. Have a good day!", good: true, skill: "polite" },
          { say: "No trouble at all. Have good day!", good: false, skill: "polite" },
        ],
      },
    ],
  },
};
