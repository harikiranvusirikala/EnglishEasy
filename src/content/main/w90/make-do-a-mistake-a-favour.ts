import type { Lesson } from "../../types";

/** Week 90, Day 2 (CURRICULUM §6): make a mistake, a complaint, a decision, an appointment; do a favour, do your best — I made a mistake in the form. Could you do me a favour and post this letter? */
export const day: Lesson = {
  id: "make-do-a-mistake-a-favour",
  kind: "lesson",
  title: { en: "Make a Mistake, Do a Favour", te: "తప్పు చేయడం, సహాయం చేయడం" },
  subtitle: "make a mistake, make an appointment, do me a favour, do your best",
  summary: {
    en: "Learn the words that always go with make or do: I made a mistake in the form. Could you do me a favour and post this letter?",
    te: "make తో, do తో ఎప్పుడూ కలిసి వచ్చే మాటలు నేర్చుకుందాం: I made a mistake in the form. Could you do me a favour and post this letter?",
  },
  seo: {
    title: "Make a Mistake, Do a Favour in English for Telugu Speakers",
    description:
      "Say make an appointment, make a complaint and do me a favour, not take an appointment. Simple lessons for Telugu speakers on make and do.",
  },
  pattern: [
    { text: "I", role: "who" },
    { text: "made", role: "action" },
    { text: "a mistake", role: "what" },
    { text: "in the form.", role: "what" },
  ],
  core: [
    { en: "I made a mistake in the form.", te: "ఫారమ్‌లో నేను ఒక తప్పు చేశాను.", extra: ["did"] },
    { en: "Could you do me a favour and post this letter?", te: "నాకొక సహాయం చేసి, ఈ ఉత్తరం పోస్ట్ చేస్తారా?", extra: ["make"] },
    { en: "I'd like to make an appointment with the doctor.", te: "డాక్టర్ గారి దగ్గర appointment తీసుకోవాలండీ.", extra: ["take"] },
    { en: "Don't worry. Just do your best.", te: "కంగారు పడకండి. మీ వంతు ప్రయత్నం చేయండి, చాలు.", extra: ["make"] },
    { en: "I want to make a complaint about the water bill.", te: "water bill గురించి complaint ఇవ్వాలి.", extra: ["give"] },
    { en: "We made a decision at the colony meeting.", te: "కాలనీ మీటింగ్‌లో మేము ఒక నిర్ణయం తీసుకున్నాం.", extra: ["did"] },
    { en: "My neighbour has done me many favours.", te: "మా పక్కింటాయన నాకు చాలా సహాయాలు చేశారు.", extra: ["made"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Ask someone for a small favour in English today, starting with: Could you do me a favour?",
    te: "ఈ రోజు ఎవరినైనా ఒక చిన్న సహాయం ఇంగ్లీష్‌లో అడగండి. ఇలా మొదలుపెట్టండి: Could you do me a favour?",
  },
  words: [
    { en: "make a mistake", te: "తప్పు చేయడం, పొరపాటు పడటం" },
    { en: "make a complaint", te: "ఫిర్యాదు చేయడం, complaint ఇవ్వడం" },
    { en: "make an appointment", te: "appointment తీసుకోవడం" },
    { en: "do me a favour", te: "నాకొక సహాయం చేయండి" },
    { en: "do your best", te: "మీ వంతు ప్రయత్నం చేయడం" },
  ],
  grammar: ["idioms-collocations", "can-could", "past-simple"],
  topics: ["neighbours", "offices", "doctor"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Make a mistake, do a favour", te: "తప్పుకి make, సహాయానికి do" },
      body: {
        en: "Some words always go with make, and some always go with do. Learn them as pairs.",
        te: "కొన్ని మాటలు ఎప్పుడూ make తో, కొన్ని ఎప్పుడూ do తో వస్తాయి. వాటిని జంటలుగా గుర్తుపెట్టుకోండి.",
      },
      bridge: {
        te: ["ఫారమ్‌లో", "నేను", "ఒక తప్పు", "చేశాను"],
        en: [
          { text: "I", role: "who" },
          { text: "made", role: "action" },
          { text: "a mistake", role: "what" },
          { text: "in the form.", role: "what" },
        ],
      },
      examples: [
        { en: "I made a mistake in the form.", te: "ఫారమ్‌లో నేను ఒక తప్పు చేశాను." },
        { en: "Could you do me a favour and post this letter?", te: "నాకొక సహాయం చేసి, ఈ ఉత్తరం పోస్ట్ చేస్తారా?" },
        { en: "I'd like to make an appointment with the doctor.", te: "డాక్టర్ గారి దగ్గర appointment తీసుకోవాలండీ." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Which go with make, which with do?", te: "make తో ఏవి, do తో ఏవి?" },
      items: [
        {
          form: "make a mistake, make a decision",
          useFor: { en: "Something you choose, or get wrong.", te: "మీరు ఎంచుకునేది, లేదా పొరపాటు పడేది." },
          example: { en: "We made a decision at the colony meeting.", te: "కాలనీ మీటింగ్‌లో మేము ఒక నిర్ణయం తీసుకున్నాం." },
        },
        {
          form: "make an appointment, make a complaint",
          useFor: { en: "Something you arrange, or ask for formally.", te: "మీరు ఏర్పాటు చేసుకునేది, లేదా అధికారికంగా అడిగేది." },
          example: { en: "I want to make a complaint about the water bill.", te: "water bill గురించి complaint ఇవ్వాలి." },
        },
        {
          form: "do me a favour",
          useFor: { en: "Asking someone kindly for help.", te: "ఎవరినైనా మర్యాదగా సహాయం అడగడం." },
          example: { en: "My neighbour has done me many favours.", te: "మా పక్కింటాయన నాకు చాలా సహాయాలు చేశారు." },
        },
        {
          form: "do your best",
          useFor: { en: "Trying as hard as you can.", te: "మీకు చేతనైనంత ప్రయత్నించడం." },
          example: { en: "Don't worry. Just do your best.", te: "కంగారు పడకండి. మీ వంతు ప్రయత్నం చేయండి, చాలు." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "indian-english",
      wrong: "Please do the needful and correct my form.",
      right: "Could you please correct my form?",
      why: {
        en: "Say exactly what you want done; do the needful sounds old and unclear today.",
        te: "మీకు ఏం కావాలో సూటిగా చెప్పండి; do the needful ఇప్పుడు పాతగా, అస్పష్టంగా వినిపిస్తుంది.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      wrong: "I want to take an appointment with the doctor.",
      right: "I want to make an appointment with the doctor.",
      why: {
        en: "English says make an appointment, or book one; take comes from Telugu appointment తీసుకోవడం.",
        te: "ఇంగ్లీష్‌లో make an appointment లేదా book an appointment; take అనేది 'appointment తీసుకోవడం' నుంచి వస్తుంది.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "question",
      prompt: {
        en: "You need some help from your neighbour. Which question is right?",
        te: "మీకు పక్కింటివాళ్ళ సహాయం కావాలి. ఏ ప్రశ్న సరైనది?",
      },
      options: ["Could you do me a favour?", "Could you make me a favour?", "You could do me a favour?"],
      answer: 0,
      why: {
        en: "Favour goes with do, and a request starts with Could you, never with you.",
        te: "favour కి do; request ఎప్పుడూ Could you తో మొదలవుతుంది, you తో కాదు.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "Sorry, I think I've ___ a mistake in your bill.",
      te: "సారీ, మీ బిల్లులో నేను తప్పు చేశాననుకుంటా.",
      options: ["made", "done", "did"],
      answer: 0,
      why: {
        en: "Mistake always takes make, and after I've comes the third form, made.",
        te: "mistake కి ఎప్పుడూ make; I've తర్వాత మూడో form, made.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "negative-answer",
      prompt: {
        en: "A friend asks: You haven't made the appointment yet, have you? You haven't. What do you say?",
        te: "ఒక స్నేహితులు You haven't made the appointment yet, have you? అని అడిగారు. మీరు ఇంకా తీసుకోలేదు. ఏమంటారు?",
      },
      options: ["No, I haven't. I'll call today.", "Yes, I haven't. I'll call today.", "No, I have. I'll call today."],
      answer: 0,
      why: {
        en: "You have not made it, so start with No; Telugu అవును agrees with the question instead.",
        te: "మీరు తీసుకోలేదు, అందుకే No; తెలుగులో 'అవును' ప్రశ్నతో ఒప్పుకుంటుంది కాబట్టి Yes అనేస్తాం.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      sentence: "I want to give a complaint about the water bill.",
      wrongIndex: 3,
      fix: "I want to make a complaint about the water bill.",
      why: {
        en: "In English you make a complaint; Telugu complaint ఇవ్వడం turns into give by mistake.",
        te: "ఇంగ్లీష్‌లో make a complaint; తెలుగు 'complaint ఇవ్వడం' వల్ల give అనేస్తాం.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "article",
      situation: {
        en: "You wrote the wrong date of birth on a form. Tell the clerk.",
        te: "ఫారమ్‌లో పుట్టిన తేదీ తప్పుగా రాశారు. క్లర్క్ గారికి చెప్పండి.",
      },
      expected: ["Sorry, I made a mistake in the form.", "Sorry, I've made a mistake in my date of birth.", "I made a mistake in the form. Can I correct it?"],
      options: ["Sorry, I made a mistake in the form.", "Sorry, I did a mistake in the form.", "Sorry, I made mistake in the form."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      situation: {
        en: "Your friend Ayesha is nervous before her computer class test. Encourage her.",
        te: "మీ స్నేహితురాలు ఆయేషా గారు కంప్యూటర్ క్లాస్ టెస్ట్ ముందు కంగారు పడుతున్నారు. ధైర్యం చెప్పండి.",
      },
      expected: ["Don't worry. Just do your best.", "Just do your best. You'll be fine.", "Do your best, Ayesha. You'll do well."],
      options: ["Don't worry. Just do your best.", "Don't worry. Just make your best.", "Don't be worry. Just do your best."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "A favour from a neighbour", te: "పక్కింటాయన్ని సహాయం అడగడం" },
    scene: {
      en: "Your knee hurts today, and you must post an important letter. Your neighbour Srinivas is going out on his scooter.",
      te: "ఈ రోజు మీ మోకాలు నొప్పిగా ఉంది, ఒక ముఖ్యమైన ఉత్తరం పోస్ట్ చేయాలి. పక్కింటి శ్రీనివాస్ గారు స్కూటర్ మీద బయటికి వెళ్తున్నారు.",
    },
    partner: { en: "Srinivas (your neighbour)", te: "శ్రీనివాస్ (పక్కింటాయన)" },
    voice: "b",
    skills: [
      { id: "favour", label: { en: "Asking for a favour", te: "సహాయం అడగడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Good morning! I'm going to the market. Do you need anything?",
        te: "గుడ్ మార్నింగ్! మార్కెట్‌కి వెళ్తున్నాను. మీకేమైనా కావాలా?",
        hint: { en: "Greet him, and ask politely if he can help you with something.", te: "నమస్కారం చెప్పి, ఒక చిన్న సహాయం చేస్తారా అని మర్యాదగా అడగండి." },
        replies: [
          { say: "Good morning. Could you do me a small favour?", good: true, skill: "favour" },
          { say: "Good morning. Could you make me a small favour?", good: false, skill: "favour" },
        ],
      },
      {
        partner: "Of course. What is it?",
        te: "తప్పకుండా. ఏంటది?",
        hint: { en: "Ask him to post your letter on the way, and say why.", te: "దారిలో మీ ఉత్తరం పోస్ట్ చేయమని అడిగి, ఎందుకో చెప్పండి." },
        replies: [
          { say: "Could you post this letter for me? My knee is hurting today.", good: true, skill: "favour" },
          {
            say: "Post this letter. I can't walk today.",
            good: false,
            skill: "polite",
            react: { en: "Okay, but a please would be nice!", te: "సరే, కానీ ఒక please అంటే బాగుంటుందండీ!" },
          },
          { say: "Could you post this letter for me? My knee hurting today.", good: false, skill: "favour", fixIt: "be" },
        ],
      },
      {
        partner: "No problem. Is it speed post?",
        te: "పర్వాలేదు. speed post ఆ?",
        hint: { en: "Say yes, and give him the money for it.", te: "అవును అని చెప్పి, దానికి డబ్బులు ఇవ్వండి." },
        replies: [
          { say: "Yes, please. Here's a hundred rupees for it.", good: true, skill: "favour" },
          { say: "Yes, please. Here's a hundred rupee for it.", good: false, skill: "favour", fixIt: "plural" },
        ],
      },
      {
        partner: "Okay. I'll bring you the receipt in the evening.",
        te: "సరే. సాయంత్రం రసీదు తెచ్చిస్తాను.",
        hint: { en: "Thank him warmly for his help.", te: "ఆయన సహాయానికి మనస్ఫూర్తిగా థాంక్స్ చెప్పండి." },
        replies: [
          { say: "Thank you so much. You've done me a big favour.", good: true, skill: "polite" },
          { say: "Thank you so much. You've made me a big favour.", good: false, skill: "favour" },
        ],
      },
    ],
  },
};
