import type { Lesson } from "../../types";

/** Week 85, Day 2 (CURRICULUM §6): unless = if not — Don't open the link unless you know the sender. */
export const day: Lesson = {
  id: "just-in-case-unless",
  kind: "lesson",
  title: { en: "Unless …", te: "… అయితే తప్ప" },
  subtitle: "unless you know the sender",
  summary: {
    en: "Learn unless, which means if not: Don't open the link unless you know the sender. The pharmacy won't give it unless you show the prescription.",
    te: "'if not' అనే అర్థం ఇచ్చే unless నేర్చుకుందాం: Don't open the link unless you know the sender. The pharmacy won't give it unless you show the prescription.",
  },
  seo: {
    title: "Unless in English for Telugu Speakers",
    description:
      "Say Don't open the link unless you know the sender and Don't take an antibiotic unless the doctor tells you to. Simple lessons for Telugu speakers.",
  },
  pattern: [
    { text: "Don't open", role: "action" },
    { text: "the link", role: "what" },
    { text: "unless you know the sender.", role: "when" },
  ],
  core: [
    { en: "Don't open the link unless you know the sender.", te: "పంపినవారు మీకు తెలిస్తే తప్ప, ఆ link ఓపెన్ చేయకండి.", extra: ["don't"] },
    { en: "The pharmacy won't give it unless you show the prescription.", te: "prescription చూపిస్తే తప్ప, pharmacy లో అది ఇవ్వరు.", extra: ["will"] },
    { en: "Don't take an antibiotic unless the doctor tells you to.", te: "డాక్టర్ చెప్తే తప్ప antibiotic వేసుకోకండి.", extra: ["tell"] },
    { en: "I don't go out at noon unless it's really necessary.", te: "నిజంగా అవసరమైతే తప్ప, మధ్యాహ్నం బయటికి వెళ్ళను.", extra: ["isn't"] },
    { en: "Unless the fever comes down by tomorrow, please see a doctor.", te: "రేపటికి జ్వరం తగ్గకపోతే, డాక్టర్‌కి చూపించుకోండి.", extra: ["doesn't"] },
    { en: "Finish the full course, unless the doctor says you can stop.", te: "డాక్టర్ ఆపొచ్చు అంటే తప్ప, మొత్తం course పూర్తి చేయండి.", extra: ["say"] },
    { en: "Don't call back an unknown number unless you're sure it's genuine.", te: "నిజమైనదే అని ఖచ్చితంగా తెలిస్తే తప్ప, తెలియని నంబర్‌కి తిరిగి ఫోన్ చేయకండి.", extra: ["not"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Look at the messages on your phone today. Find one with a link, and say aloud: I won't open this unless I know the sender.",
    te: "ఈ రోజు మీ phone లో messages చూడండి. link ఉన్న ఒక message వెతికి, గట్టిగా చెప్పండి: I won't open this unless I know the sender.",
  },
  words: [
    { en: "unless", te: "… అయితే తప్ప" },
    { en: "antibiotic", te: "antibiotic మందు (ఇన్ఫెక్షన్ తగ్గించేది)" },
    { en: "sender", te: "పంపినవారు" },
    { en: "self-medication", te: "డాక్టర్‌ని అడగకుండా సొంతంగా మందులు వేసుకోవడం" },
    { en: "full course", te: "మందుల మొత్తం కోర్సు" },
  ],
  grammar: ["conditionals", "imperatives", "will"],
  topics: ["pharmacy", "health", "phone"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Unless means if not", te: "Unless అంటే 'అయితే తప్ప'" },
      body: {
        en: "Unless means if not. Don't open the link unless you know the sender: if you don't know the sender, don't open it. The part after unless has no not.",
        te: "Unless అంటే 'అయితే తప్ప', అంటే if not. పంపినవారు తెలీకపోతే link ఓపెన్ చేయొద్దు. unless తర్వాత వచ్చే భాగంలో not రాదు.",
      },
      bridge: {
        te: ["పంపినవారు తెలిస్తే తప్ప,", "ఆ link", "ఓపెన్ చేయకండి"],
        en: [
          { text: "Don't open", role: "action" },
          { text: "the link", role: "what" },
          { text: "unless you know the sender.", role: "when" },
        ],
      },
      examples: [
        { en: "Don't open the link unless you know the sender.", te: "పంపినవారు మీకు తెలిస్తే తప్ప, ఆ link ఓపెన్ చేయకండి." },
        { en: "The pharmacy won't give it unless you show the prescription.", te: "prescription చూపిస్తే తప్ప, pharmacy లో అది ఇవ్వరు." },
        { en: "Don't take an antibiotic unless the doctor tells you to.", te: "డాక్టర్ చెప్తే తప్ప antibiotic వేసుకోకండి." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Unless or if not?", te: "Unless ఆ, if not ఆ?" },
      items: [
        {
          form: "unless …",
          useFor: { en: "A firm rule with one way out.", te: "ఒక్క మినహాయింపు ఉన్న గట్టి నియమం." },
          example: { en: "The pharmacy won't give it unless you show the prescription.", te: "prescription చూపిస్తే తప్ప, pharmacy లో అది ఇవ్వరు." },
        },
        {
          form: "if … not …",
          useFor: { en: "The same meaning; both are correct.", te: "అదే అర్థం; రెండూ సరైనవే." },
          example: { en: "If you don't know the sender, don't open the link.", te: "పంపినవారు మీకు తెలీకపోతే, ఆ link ఓపెన్ చేయకండి." },
        },
        {
          form: "unless + present",
          useFor: { en: "Even for tomorrow, no will after unless.", te: "రేపటి గురించైనా, unless తర్వాత will రాదు." },
          example: { en: "Unless the fever comes down by tomorrow, please see a doctor.", te: "రేపటికి జ్వరం తగ్గకపోతే, డాక్టర్‌కి చూపించుకోండి." },
        },
        {
          form: "Not unless …",
          useFor: { en: "A short, polite no with one condition.", te: "ఒక షరతుతో చిన్నగా, మర్యాదగా 'వద్దు' అనడం." },
          example: { en: "Can I stop the tablets? Not unless the doctor says so.", te: "tablets ఆపేయొచ్చా? డాక్టర్ చెప్తే తప్ప వద్దు." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      wrong: "Don't open the link unless you don't know the sender.",
      right: "Don't open the link unless you know the sender.",
      why: {
        en: "Unless already means if not, so a second not turns the meaning upside down.",
        te: "unless లోనే 'not' అర్థం ఉంది; ఇంకో not పెడితే అర్థం తిరగబడుతుంది.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "indian-english",
      wrong: "Unless the fever comes down, take rest at home.",
      right: "Unless the fever comes down, get some rest at home.",
      why: {
        en: "English says get some rest, or just rest; take rest is an Indian habit that sounds odd to others.",
        te: "ఇంగ్లీష్‌లో get some rest, లేదా rest అంటారు; take rest మన అలవాటు, బయటివాళ్ళకి వింతగా అనిపిస్తుంది.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "he-she-s",
      prompt: {
        en: "Salma, the pharmacist, explains her shop's rule. Which sentence is correct?",
        te: "pharmacist సల్మా గారు తమ షాప్ నియమం చెప్తున్నారు. ఏ వాక్యం సరైనది?",
      },
      options: [
        "She doesn't sell antibiotics unless you have a prescription.",
        "She don't sell antibiotics unless you have a prescription.",
        "She doesn't sell antibiotics unless you don't have a prescription.",
      ],
      answer: 0,
      why: {
        en: "One person, like she, takes doesn't; and unless needs no second not.",
        te: "ఒక్కరైతే (she లాగా) doesn't; unless తర్వాత ఇంకో not అక్కర్లేదు.",
      },
    },
    {
      id: "p2",
      type: "passage",
      kind: "notice",
      heading: "Lakshmi Medical Stores, Guntur",
      lines: [
        "Dear customers,",
        "We do not sell antibiotics unless you show a doctor's prescription.",
        "Self-medication can harm you. Take medicines only when a doctor advises them.",
        "Always finish the full course of tablets, unless your doctor tells you to stop.",
        "Never give your tablets to a friend or neighbour.",
        "Check the expiry date before you leave the counter.",
        "We are open every day from 8 am to 10 pm.",
        "For an emergency at night, please call one zero eight.",
      ],
      questions: [
        {
          prompt: { en: "When will the shop sell you an antibiotic?", te: "షాప్‌లో antibiotic ఎప్పుడు అమ్ముతారు?" },
          options: ["Only with a doctor's prescription", "Whenever you ask for it", "Only after 10 pm"],
          answer: 0,
          why: {
            en: "The second line says they don't sell it without a doctor's paper.",
            te: "రెండో లైన్ ప్రకారం డాక్టర్ రాసిన చీటీ లేకుండా అమ్మరు.",
          },
        },
        {
          prompt: { en: "What should you do with a course of tablets?", te: "tablets కోర్సు విషయంలో ఏం చేయాలి?" },
          options: ["Finish it, unless the doctor says stop", "Stop it when you feel better", "Share it with a neighbour"],
          answer: 0,
          why: {
            en: "The fourth line says take all of them; only your doctor can stop them early.",
            te: "నాలుగో లైన్ ప్రకారం అన్నీ వేసుకోవాలి; ముందే ఆపమని చెప్పగలిగేది మీ డాక్టర్ మాత్రమే.",
          },
        },
        {
          prompt: { en: "What number should you call in an emergency at night?", te: "రాత్రి అత్యవసరమైతే ఏ నంబర్‌కి ఫోన్ చేయాలి?" },
          options: ["One zero eight", "One zero zero", "The shop's number"],
          answer: 0,
          why: {
            en: "The last line gives the ambulance number for emergencies at night.",
            te: "చివరి లైన్‌లో రాత్రి అత్యవసరానికి ambulance నంబర్ ఉంది.",
          },
        },
      ],
    },
    {
      id: "p3",
      type: "choose",
      prompt: {
        en: "Mohan says: I won't go to the wedding unless my knee feels better. What does he mean?",
        te: "మోహన్ గారు I won't go to the wedding unless my knee feels better అన్నారు. ఆయన ఉద్దేశం ఏంటి?",
      },
      options: ["If his knee isn't better, he won't go.", "He will go, even with the pain.", "His knee is better, so he is going."],
      answer: 0,
      why: {
        en: "Unless means if not: with no better knee, there is no wedding for Mohan.",
        te: "Unless అంటే if not: మోకాలు బాగవకపోతే, మోహన్ గారు పెళ్ళికి వెళ్ళరు.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "be",
      sentence: "Don't call back unless you sure the number is genuine.",
      wrongIndex: 5,
      fix: "Don't call back unless you are sure the number is genuine.",
      why: {
        en: "You needs are before sure; Telugu ఖచ్చితంగా తెలిస్తే has no such word.",
        te: "sure ముందు you are కావాలి; తెలుగు 'ఖచ్చితంగా తెలిస్తే' లో are లాంటి పదం ఉండదు.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      situation: {
        en: "A neighbour wants to take a friend's old antibiotics for her cold. Advise her gently.",
        te: "పక్కింటావిడ జలుబుకి స్నేహితుల దగ్గరున్న పాత antibiotics వేసుకోవాలనుకుంటున్నారు. మెల్లగా సలహా ఇవ్వండి.",
      },
      expected: ["Please don't take them unless the doctor tells you to.", "Don't take antibiotics unless a doctor says so.", "Please ask a doctor first."],
      options: [
        "Please don't take them unless the doctor tells you to.",
        "Please don't take them unless the doctor doesn't tell you to.",
        "Take them, no problem. It's only a cold.",
      ],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      situation: {
        en: "A message from a new number has a link. Your friend asks if she should open it. Advise her.",
        te: "కొత్త నంబర్ నుంచి వచ్చిన message లో ఒక link ఉంది. దాన్ని ఓపెన్ చేయాలా అని మీ స్నేహితురాలు అడుగుతున్నారు. సలహా ఇవ్వండి.",
      },
      expected: ["Don't open it unless you know the sender.", "Don't open the link unless you know who sent it.", "No, don't open it."],
      options: ["Don't open it unless you know the sender.", "Don't open it unless you don't know the sender.", "Open it unless you know the sender."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "No prescription", te: "prescription లేదు" },
    scene: {
      en: "You have had a sore throat for two days. You go to the pharmacy near your house and ask Salma, the pharmacist, for an antibiotic.",
      te: "రెండు రోజులుగా మీకు గొంతు నొప్పిగా ఉంది. ఇంటి దగ్గర pharmacy కి వెళ్ళి, pharmacist సల్మా గారిని antibiotic అడుగుతున్నారు.",
    },
    partner: { en: "Salma (the pharmacist)", te: "సల్మా (pharmacist)" },
    skills: [
      { id: "unless", label: { en: "Understanding unless", te: "unless అర్థం చేసుకోవడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Good morning. What can I get you?",
        te: "గుడ్ మార్నింగ్. ఏం కావాలండీ?",
        hint: { en: "Greet her, say how long your throat has hurt, and ask for an antibiotic.", te: "నమస్కారం చెప్పి, ఎన్ని రోజులుగా గొంతు నొప్పో చెప్పి, antibiotic అడగండి." },
        replies: [
          { say: "Good morning. I've had a sore throat for two days. Can I have an antibiotic?", good: true, skill: "polite" },
          { say: "Good morning. I have a sore throat since two days. Can I have an antibiotic?", good: false, skill: "polite", fixIt: "duration" },
        ],
      },
      {
        partner: "Sorry, I can't give antibiotics unless you have a prescription.",
        te: "సారీ అండీ, prescription ఉంటే తప్ప antibiotics ఇవ్వలేను.",
        hint: { en: "Say you understand, and ask for something else for your throat.", te: "అర్థమైందని చెప్పి, గొంతుకి వేరే ఏదైనా ఇవ్వమని అడగండి." },
        replies: [
          { say: "I understand. Could you give me something else for my throat?", good: true, skill: "unless" },
          {
            say: "Come on, every shop sells it. Just give it to me.",
            good: false,
            skill: "polite",
            react: { en: "Sorry, but it's the rule. It's for your own safety.", te: "సారీ అండీ, ఇది నియమం. మీ మంచి కోసమే." },
          },
        ],
      },
      {
        partner: "Gargle with warm salt water. See a doctor unless it gets better in two days.",
        te: "గోరువెచ్చని ఉప్పు నీళ్ళతో పుక్కిలించండి. రెండు రోజుల్లో తగ్గకపోతే డాక్టర్‌కి చూపించుకోండి.",
        hint: { en: "Check that you understood when to see a doctor.", te: "డాక్టర్ దగ్గరికి ఎప్పుడు వెళ్ళాలో సరిగ్గా అర్థమైందా అని నిర్ధారించుకోండి." },
        replies: [
          { say: "So, if it isn't better in two days, I should see a doctor?", good: true, skill: "unless" },
          { say: "So I should see a doctor unless it gets better?", good: true, skill: "unless" },
          { say: "So, if it won't be better in two days, I should see a doctor?", good: false, skill: "unless" },
        ],
      },
      {
        partner: "Yes, exactly. And please don't take old tablets from home.",
        te: "అవును, అంతే. ఇంట్లో ఉన్న పాత tablets మాత్రం వేసుకోకండి.",
        hint: { en: "Promise you won't, and thank her for her advice.", te: "వేసుకోనని మాటిచ్చి, సలహాకి థాంక్స్ చెప్పండి." },
        replies: [
          { say: "I won't. Thank you for your advice.", good: true, skill: "polite" },
          { say: "I won't. Thank you for your advices.", good: false, skill: "polite", fixIt: "plural" },
        ],
      },
    ],
  },
};
