import type { Lesson } from "../../types";

/** Week 114, Day 3 (CURRICULUM §6): stress the word that corrects or contrasts — I ordered the veg biryani, not the chicken. The meeting is on Tuesday, not Thursday. */
export const day: Lesson = {
  id: "tone-of-voice-stress-for-meaning",
  kind: "lesson",
  title: { en: "I Said Tuesday", te: "ముఖ్యమైన పదం మీద ఒత్తి" },
  subtitle: "the veg biryani, not the chicken",
  summary: {
    en: "Learn to correct a mistake calmly by making the right word strong: I ordered the veg biryani, not the chicken. The meeting is on Tuesday, not Thursday.",
    te: "సరైన పదాన్ని ఒత్తి పలికి, తప్పుని ప్రశాంతంగా సరిచేయడం నేర్చుకుందాం: I ordered the veg biryani, not the chicken. The meeting is on Tuesday, not Thursday.",
  },
  seo: {
    title: "Stressing the Key Word in English for Telugu Speakers",
    description:
      "Say I ordered the veg biryani, not the chicken, and make the right word strong. Simple lessons for Telugu speakers on correcting calmly.",
  },
  pattern: [
    { text: "I", role: "who" },
    { text: "ordered", role: "action" },
    { text: "the veg biryani,", role: "what" },
    { text: "not the chicken.", role: "what" },
  ],
  core: [
    { en: "I ordered the veg biryani, not the chicken.", te: "నేను వెజ్ బిర్యానీ ఆర్డర్ చేశాను, చికెన్ కాదు.", extra: ["order"] },
    { en: "The meeting is on Tuesday, not Thursday.", te: "మీటింగ్ మంగళవారం, గురువారం కాదు.", extra: ["in"] },
    { en: "I said two plates, not three.", te: "నేను రెండు ప్లేట్లు అన్నాను, మూడు కాదు.", extra: ["plate"] },
    { en: "Sorry, I meant the small one, not the big one.", te: "sorry, నేను చెప్పింది చిన్నది, పెద్దది కాదు.", extra: ["mean"] },
    { en: "The train leaves at 7:15, not 7:50.", te: "రైలు 7:15 కి బయలుదేరుతుంది, 7:50 కి కాదు.", extra: ["on"] },
    { en: "I asked for less oil, not more.", te: "నేను నూనె తక్కువ అడిగాను, ఎక్కువ కాదు.", extra: ["fewer"] },
    { en: "This isn't my order. Mine was the curd rice.", te: "ఇది నా ఆర్డర్ కాదు. నాది పెరుగన్నం.", extra: ["My"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "If someone gets a detail wrong today, correct it calmly with not: It's five hundred, not fifteen hundred.",
    te: "ఈ రోజు ఎవరైనా ఒక వివరం తప్పుగా చెప్తే, not తో ప్రశాంతంగా సరిచేయండి: It's five hundred, not fifteen hundred.",
  },
  words: [
    { en: "emphasis", te: "ఒత్తి చెప్పడం" },
    { en: "calmly", te: "ప్రశాంతంగా" },
    { en: "non-veg", te: "మాంసాహారం, నాన్‌వెజ్" },
    { en: "salted", te: "ఉప్పు వేసిన" },
    { en: "send back", te: "వెనక్కి పంపడం" },
  ],
  grammar: ["pronunciation", "past-simple", "present-simple"],
  topics: ["food", "people", "time"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Make the right word strong", te: "సరైన పదాన్ని ఒత్తి పలకండి" },
      body: {
        en: "To correct a mistake, put the emphasis on the right word: say it a little louder and longer, the VEG biryani. Keep the rest calm and low.",
        te: "తప్పు సరిచేయాలంటే సరైన పదాన్ని కొంచెం గట్టిగా, సాగదీసి అనండి: the VEG biryani. మిగతా వాక్యం ప్రశాంతంగా, మెల్లగా.",
      },
      bridge: {
        te: ["నేను", "వెజ్ బిర్యానీ", "ఆర్డర్ చేశాను,", "చికెన్ కాదు"],
        en: [
          { text: "I", role: "who" },
          { text: "ordered", role: "action" },
          { text: "the veg biryani,", role: "what" },
          { text: "not the chicken.", role: "what" },
        ],
      },
      examples: [
        { en: "I ordered the veg biryani, not the chicken.", te: "నేను వెజ్ బిర్యానీ ఆర్డర్ చేశాను, చికెన్ కాదు." },
        { en: "The meeting is on Tuesday, not Thursday.", te: "మీటింగ్ మంగళవారం, గురువారం కాదు." },
        { en: "I said two plates, not three.", te: "నేను రెండు ప్లేట్లు అన్నాను, మూడు కాదు." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Ways to correct calmly", te: "ప్రశాంతంగా సరిచేసే మార్గాలు" },
      items: [
        {
          form: "…, not …",
          useFor: { en: "Say the right word first, then the wrong one with not.", te: "ముందు సరైన పదం, తర్వాత not తో తప్పు పదం." },
          example: { en: "The meeting is on Tuesday, not Thursday.", te: "మీటింగ్ మంగళవారం, గురువారం కాదు." },
        },
        {
          form: "I said …",
          useFor: { en: "The other person heard you wrong.", te: "ఎదుటివాళ్ళు మీ మాట తప్పుగా విన్నారు." },
          example: { en: "I said two plates, not three.", te: "నేను రెండు ప్లేట్లు అన్నాను, మూడు కాదు." },
        },
        {
          form: "Sorry, I meant …",
          useFor: { en: "You said the wrong word yourself.", te: "మీరే తప్పు పదం అన్నారు." },
          example: { en: "Sorry, I meant the small one, not the big one.", te: "sorry, నేను చెప్పింది చిన్నది, పెద్దది కాదు." },
        },
        {
          form: "This isn't my …",
          useFor: { en: "The wrong thing has come to you.", te: "మీకు వేరేది వచ్చింది." },
          example: { en: "This isn't my order. Mine was the curd rice.", te: "ఇది నా ఆర్డర్ కాదు. నాది పెరుగన్నం." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "plural",
      wrong: "I said two plate, not three.",
      right: "I said two plates, not three.",
      why: {
        en: "After two or more, the thing you count takes s; Telugu రెండు ప్లేట్ often drops it.",
        te: "రెండు, మూడు అన్న తర్వాత లెక్కపెట్టే వస్తువుకి s వస్తుంది; తెలుగులో 'రెండు ప్లేట్' అని వదిలేస్తాం.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      wrong: "This is wrong! You people never listen!",
      right: "Sorry, I think there's a mix-up. I ordered the veg biryani.",
      why: {
        en: "Blaming sounds angry and rude; a calm correction with one strong word gets it fixed faster.",
        te: "నిందిస్తే కోపంగా, మొరటుగా ఉంటుంది; ఒక పదాన్ని ఒత్తి ప్రశాంతంగా సరిచేస్తే పని త్వరగా అవుతుంది.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "The waiter brings a non-veg biryani, but you ordered veg. Which word do you make strong when you correct him?",
        te: "వెయిటర్ నాన్‌వెజ్ బిర్యానీ తెచ్చారు, కానీ మీరు వెజ్ ఆర్డర్ చేశారు. సరిచేసేటప్పుడు ఏ పదాన్ని ఒత్తి పలుకుతారు?",
      },
      options: ["veg", "ordered", "biryani"],
      answer: 0,
      why: {
        en: "Stress the word that fixes the mistake; he already knows it is a biryani.",
        te: "తప్పుని సరిచేసే పదాన్నే ఒత్తి పలకాలి; అది బిర్యానీ అని ఆయనకి ముందే తెలుసు.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "I asked for tea, ___ coffee.",
      te: "నేను టీ అడిగాను, కాఫీ కాదు.",
      options: ["not", "no", "don't"],
      answer: 0,
      why: {
        en: "To correct one word, put not before the wrong word; Telugu కాదు comes after it instead.",
        te: "ఒక పదాన్ని సరిచేయాలంటే తప్పు పదానికి ముందు not పెట్టాలి; తెలుగులో 'కాదు' తర్వాత వస్తుంది.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "he-she-s",
      prompt: {
        en: "Your friend thinks the doctor comes on Friday. He comes on Monday. Correct your friend calmly.",
        te: "డాక్టర్ గారు శుక్రవారం వస్తారని మీ స్నేహితులు అనుకుంటున్నారు. ఆయన సోమవారం వస్తారు. ప్రశాంతంగా సరిచేయండి.",
      },
      options: ["No, he comes on Monday, not Friday.", "No, he come on Monday, not Friday.", "No, he comes in Monday, not Friday."],
      answer: 0,
      why: {
        en: "One person takes s on the verb, and days take on; each wrong reply breaks one of these rules.",
        te: "ఒక్కరైతే verb కి s, రోజులకి on; తప్పు జవాబుల్లో ఒక్కొక్కటి ఒక్కో రూల్ తప్పుతుంది.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      sentence: "This isn't my order. My was the lemon rice.",
      wrongIndex: 4,
      fix: "This isn't my order. Mine was the lemon rice.",
      why: {
        en: "With no thing after it, say mine; my always needs a word like order or plate after it.",
        te: "దాని తర్వాత వస్తువు పేరు లేకపోతే mine అనాలి; my తర్వాత ఎప్పుడూ order, plate లాంటి పదం ఉండాలి.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "plural",
      situation: {
        en: "The bill says three coffees, but you had two. Tell the cashier calmly.",
        te: "బిల్లులో మూడు కాఫీలు అని ఉంది, కానీ మీరు రెండే తాగారు. క్యాషియర్ గారికి ప్రశాంతంగా చెప్పండి.",
      },
      expected: ["Sorry, I had two coffees, not three.", "Excuse me, I had two coffees, not three.", "I think there's a mistake. I had two coffees, not three."],
      options: ["Sorry, I had two coffees, not three.", "Sorry, I had two coffee, not three.", "Why you are cheating? Two only!"],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "article",
      situation: {
        en: "A friend thinks the function is on the fifth. It is on the fifteenth. Correct him gently.",
        te: "ఫంక్షన్ ఐదో తారీఖు అని మీ స్నేహితుడు అనుకుంటున్నారు. అది పదిహేనో తారీఖు. మెల్లగా సరిచేయండి.",
      },
      expected: ["No, it's on the fifteenth, not the fifth.", "It's on the fifteenth, not the fifth.", "Sorry, it's on the fifteenth."],
      options: ["No, it's on the fifteenth, not the fifth.", "No, it's on fifteenth, not fifth.", "No, it's in the fifteenth, not the fifth."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "The wrong order", te: "తప్పు ఆర్డర్" },
    scene: {
      en: "You are having lunch at a hotel in Nellore. David, the waiter, brings your food, but it is not what you ordered.",
      te: "మీరు నెల్లూరులో ఒక హోటల్‌లో భోజనం చేస్తున్నారు. వెయిటర్ డేవిడ్ గారు భోజనం తెచ్చారు, కానీ అది మీరు ఆర్డర్ చేసింది కాదు.",
    },
    partner: { en: "David (the waiter)", te: "డేవిడ్ (వెయిటర్)" },
    voice: "b",
    skills: [
      { id: "correct", label: { en: "Correcting calmly", te: "ప్రశాంతంగా సరిచేయడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Here you are: one chicken biryani and one salted lassi.",
        te: "ఇదిగోండి: ఒక చికెన్ బిర్యానీ, ఒక ఉప్పు లస్సీ.",
        hint: { en: "Say sorry, and tell him calmly that you ordered the veg biryani.", te: "sorry చెప్పి, మీరు వెజ్ బిర్యానీ ఆర్డర్ చేశారని ప్రశాంతంగా చెప్పండి." },
        replies: [
          { say: "Sorry, I ordered the veg biryani, not the chicken.", good: true, skill: "correct" },
          {
            say: "What is this? Can't you listen properly?",
            good: false,
            skill: "polite",
            react: { en: "Please don't be angry. I'll change it right away.", te: "కోప్పడకండి అండీ. ఇప్పుడే మార్చేస్తాను." },
          },
        ],
      },
      {
        partner: "Oh, I'm so sorry. I'll send it back. And the salted lassi is right?",
        te: "అయ్యో, sorry అండీ. దీన్ని వెనక్కి పంపిస్తాను. ఉప్పు లస్సీ సరైనదేనా?",
        hint: { en: "Say no politely: you asked for a sweet one.", te: "మర్యాదగా సరిచేయండి: మీరు తీపి లస్సీ అడిగారు." },
        replies: [
          { say: "Sorry, no. I asked for a sweet lassi, not salted.", good: true, skill: "correct" },
          { say: "Sorry, no. I asked a sweet lassi, not salted.", good: false, skill: "correct", fixIt: "preposition" },
        ],
      },
      {
        partner: "I'll change both. It will take ten minutes. Is that okay?",
        te: "రెండూ మార్చేస్తాను. పది నిమిషాలు పడుతుంది. పర్వాలేదా?",
        hint: { en: "Say that's fine, and thank him for changing them.", te: "పర్వాలేదని చెప్పి, మార్చి ఇస్తున్నందుకు థాంక్స్ చెప్పండి." },
        replies: [
          { say: "That's fine. Thank you for changing them.", good: true, skill: "polite" },
          { say: "No problem. Thank you.", good: true, skill: "polite" },
          { say: "That's fine. Thank you for change them.", good: false, skill: "polite" },
        ],
      },
      {
        partner: "Here you are: one veg biryani and one sweet lassi. Enjoy your meal!",
        te: "ఇదిగోండి: ఒక వెజ్ బిర్యానీ, ఒక తీపి లస్సీ. బాగా తినండి!",
        hint: { en: "Thank him by name, and say the food looks good.", te: "పేరు పెట్టి థాంక్స్ చెప్పి, భోజనం బాగుందని చెప్పండి." },
        replies: [
          { say: "Thank you, David. It looks delicious.", good: true, skill: "polite" },
          { say: "Thank you, David. It look delicious.", good: false, skill: "polite", fixIt: "he-she-s" },
        ],
      },
    ],
  },
};
