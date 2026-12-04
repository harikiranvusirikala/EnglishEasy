import type { Lesson } from "../../types";

/** Week 103, Day 5 (CURRICULUM §6): the right tone for the person — a doctor, an official, an elder, a friend, a young shop assistant. */
export const day: Lesson = {
  id: "formal-informal-right-tone",
  kind: "lesson",
  title: { en: "The Right Tone for the Person", te: "మనిషిని బట్టి మాట" },
  subtitle: "Good afternoon, Doctor; Namaste, uncle; Hi Ramesh",
  summary: {
    en: "Learn to choose your words by the person: Good afternoon, Doctor. Thank you for seeing me at short notice. Hi Ramesh, long time! How are things?",
    te: "మనిషిని బట్టి మాటలు ఎంచుకోవడం నేర్చుకుందాం: Good afternoon, Doctor. Thank you for seeing me at short notice. Hi Ramesh, long time! How are things?",
  },
  seo: {
    title: "The Right Tone in English for Telugu Speakers",
    description:
      "Speak formally to a doctor or an official, with respect to an elder and warmly to a friend. Simple lessons for Telugu speakers.",
  },
  pattern: [
    { text: "Good afternoon, Doctor.", role: "who" },
    { text: "Thank you for seeing me", role: "action" },
    { text: "at short notice.", role: "when" },
  ],
  core: [
    { en: "Good afternoon, Doctor. Thank you for seeing me at short notice.", te: "గుడ్ ఆఫ్టర్‌నూన్ డాక్టర్ గారూ. ముందుగా చెప్పకపోయినా నన్ను చూసినందుకు ధన్యవాదాలు.", extra: ["in"] },
    { en: "Hi Ramesh, long time! How are things?", te: "హాయ్ రమేష్, చాలా రోజులైంది! అంతా ఎలా ఉంది?", extra: ["is"] },
    { en: "Namaste, uncle. How is your health these days?", te: "నమస్తే అంకుల్, ఈ మధ్య ఆరోగ్యం ఎలా ఉంది?", extra: ["are"] },
    { en: "Excuse me, could you show me that blue shirt, please?", te: "ఎక్స్‌క్యూజ్ మీ, ఆ నీలం షర్ట్ కొంచెం చూపిస్తారా, ప్లీజ్?", extra: ["showing"] },
    { en: "Good morning, ma'am. I have an appointment with the officer at eleven.", te: "గుడ్ మార్నింగ్ మేడమ్. పదకొండింటికి ఆఫీసర్ గారితో అపాయింట్‌మెంట్ ఉంది.", extra: ["on"] },
    { en: "My friend Ramesh calls me every Sunday without fail.", te: "నా స్నేహితుడు రమేష్ ప్రతి ఆదివారం తప్పకుండా ఫోన్ చేస్తారు.", extra: ["call"] },
    { en: "Doctor, may I ask one more question?", te: "డాక్టర్ గారూ, ఇంకొక్క ప్రశ్న అడగొచ్చా?", extra: ["doubt"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Greet three different people today in three different ways: an elder, a friend, and someone at a shop or office.",
    te: "ఈ రోజు ముగ్గురిని మూడు రకాలుగా పలకరించండి: ఒక పెద్దవారిని, ఒక స్నేహితుణ్ణి, షాప్‌లో లేదా ఆఫీసులో ఒకరిని.",
  },
  words: [
    { en: "at short notice", te: "ముందుగా చెప్పకుండా, హఠాత్తుగా" },
    { en: "How are things?", te: "అంతా ఎలా ఉంది? (చనువుగా)" },
    { en: "ma'am", te: "మేడమ్ (మర్యాదగా పిలవడం)" },
    { en: "first name", te: "అసలు పేరు (ఇంటిపేరు కాకుండా)" },
    { en: "without fail", te: "తప్పకుండా, ఎప్పుడూ మానకుండా" },
  ],
  grammar: ["politeness-softening", "question-words", "present-simple"],
  topics: ["people", "doctor", "offices", "shopping"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Who are you talking to?", te: "ఎవరితో మాట్లాడుతున్నారు?" },
      body: {
        en: "Choose your words by the person. A doctor or an official gets Good morning and full sentences. An elder gets respect. A friend gets Hi, a first name and warm, short words.",
        te: "మనిషిని బట్టి మాటలు ఎంచుకోండి. డాక్టర్‌కి, ఆఫీసర్‌కి Good morning, పూర్తి వాక్యాలు; పెద్దవారికి గౌరవం; స్నేహితులకి Hi, పేరు, చిన్న ఆప్యాయమైన మాటలు.",
      },
      bridge: {
        te: ["గుడ్ ఆఫ్టర్‌నూన్ డాక్టర్ గారూ.", "ముందుగా చెప్పకపోయినా", "నన్ను చూసినందుకు ధన్యవాదాలు"],
        en: [
          { text: "Good afternoon, Doctor.", role: "who" },
          { text: "at short notice.", role: "when" },
          { text: "Thank you for seeing me", role: "action" },
        ],
      },
      examples: [
        { en: "Good afternoon, Doctor. Thank you for seeing me at short notice.", te: "గుడ్ ఆఫ్టర్‌నూన్ డాక్టర్ గారూ. ముందుగా చెప్పకపోయినా నన్ను చూసినందుకు ధన్యవాదాలు." },
        { en: "Hi Ramesh, long time! How are things?", te: "హాయ్ రమేష్, చాలా రోజులైంది! అంతా ఎలా ఉంది?" },
        { en: "Good morning, ma'am. I have an appointment with the officer at eleven.", te: "గుడ్ మార్నింగ్ మేడమ్. పదకొండింటికి ఆఫీసర్ గారితో అపాయింట్‌మెంట్ ఉంది." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Which tone for whom?", te: "ఎవరికి ఏ తీరు?" },
      items: [
        {
          form: "Good afternoon, Doctor.",
          useFor: { en: "Doctors and officials: formal and full.", te: "డాక్టర్లు, ఆఫీసర్లు: ఫార్మల్‌గా, పూర్తిగా." },
          example: { en: "Good afternoon, Doctor. Thank you for seeing me at short notice.", te: "గుడ్ ఆఫ్టర్‌నూన్ డాక్టర్ గారూ. ముందుగా చెప్పకపోయినా నన్ను చూసినందుకు ధన్యవాదాలు." },
        },
        {
          form: "Namaste, uncle.",
          useFor: { en: "Elders you know: warm, with respect.", te: "తెలిసిన పెద్దవారు: ఆప్యాయంగా, గౌరవంగా." },
          example: { en: "Namaste, uncle. How is your health these days?", te: "నమస్తే అంకుల్, ఈ మధ్య ఆరోగ్యం ఎలా ఉంది?" },
        },
        {
          form: "Hi Ramesh, long time!",
          useFor: { en: "Old friends: casual and happy.", te: "పాత స్నేహితులు: చనువుగా, సంతోషంగా." },
          example: { en: "Hi Ramesh, long time! How are things?", te: "హాయ్ రమేష్, చాలా రోజులైంది! అంతా ఎలా ఉంది?" },
        },
        {
          form: "Excuse me, could you …, please?",
          useFor: { en: "A young shop assistant: friendly, and still polite.", te: "షాప్‌లో పనిచేసే యువకులు: స్నేహంగా, అయినా మర్యాదగా." },
          example: { en: "Excuse me, could you show me that blue shirt, please?", te: "ఎక్స్‌క్యూజ్ మీ, ఆ నీలం షర్ట్ కొంచెం చూపిస్తారా, ప్లీజ్?" },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "question",
      wrong: "Doctor, what I should eat now?",
      right: "Doctor, what should I eat now?",
      why: {
        en: "In a question, should comes before I; Telugu keeps the order of a statement.",
        te: "ప్రశ్నలో should, I కంటే ముందు వస్తుంది; తెలుగులో మామూలు వాక్యం క్రమమే ఉంటుంది.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "he-she-s",
      wrong: "The doctor see patients only till one.",
      right: "The doctor sees patients only till one.",
      why: {
        en: "One doctor is he or she, so the verb takes s; Telugu చూస్తారు, said for respect, hides that.",
        te: "ఒక్క డాక్టర్ అంటే he లేదా she, అందుకే verb కి s; గౌరవంగా 'చూస్తారు' అనడం వల్ల ఇది మర్చిపోతాం.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "preposition",
      prompt: {
        en: "Your doctor saw you today without an appointment. Greet her and thank her.",
        te: "అపాయింట్‌మెంట్ లేకపోయినా డాక్టర్ గారు ఈ రోజు మిమ్మల్ని చూశారు. ఆవిడని పలకరించి థాంక్స్ చెప్పండి.",
      },
      options: [
        "Good afternoon, Doctor. Thank you for seeing me at short notice.",
        "Good afternoon, Doctor. Thank you for seeing me in short notice.",
        "Hi Doctor, what's up? Thanks for seeing me.",
      ],
      answer: 0,
      why: {
        en: "A doctor gets a formal greeting, and the fixed phrase always uses at, never in.",
        te: "డాక్టర్‌ని ఫార్మల్‌గా పలకరించాలి; ఈ మాటలో ఎప్పుడూ at వస్తుంది, in కాదు.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "Hi Ramesh, long time! How ___ things?",
      te: "హాయ్ రమేష్, చాలా రోజులైంది! అంతా ఎలా ఉంది?",
      options: ["are", "is", "do"],
      answer: 0,
      why: {
        en: "Things is more than one, so it takes are; is goes with one thing only.",
        te: "things ఒకటి కంటే ఎక్కువ, అందుకే are; is ఒక్కదానికే.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "article",
      prompt: {
        en: "A young shop assistant is helping you choose a shirt. Ask to see the blue one.",
        te: "షాప్‌లో ఒక యువకుడు మీకు షర్ట్ చూపిస్తున్నారు. నీలం రంగుది చూపించమని అడగండి.",
      },
      options: [
        "Excuse me, could you show me the blue one, please?",
        "Excuse me, could you show me blue one, please?",
        "Hey boy, show me the blue one.",
      ],
      answer: 0,
      why: {
        en: "A young assistant still deserves please, and the shirt you point at needs the.",
        te: "యువకులైనా please అనాలి; మీరు చూపిస్తున్న షర్ట్ కాబట్టి ముందు the కావాలి.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "he-she-s",
      sentence: "Our neighbour Kamala live alone, so I visit her every week.",
      wrongIndex: 3,
      fix: "Our neighbour Kamala lives alone, so I visit her every week.",
      why: {
        en: "Kamala is one person, so live takes s, even though Telugu says ఉంటారు with respect.",
        te: "కమల గారు ఒక్కరే, అందుకే live కి s; తెలుగులో గౌరవంగా 'ఉంటారు' అన్నా ఇంగ్లీష్‌లో ఒక్కరే.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "question",
      situation: {
        en: "An elderly neighbour, Narayana, asks how you are after your fever. Answer politely and ask about him.",
        te: "పెద్దవారైన పక్కింటి నారాయణ గారు జ్వరం తర్వాత ఎలా ఉన్నారని అడిగారు. మర్యాదగా జవాబు చెప్పి, ఆయన గురించి అడగండి.",
      },
      expected: ["I'm much better now, thank you. How are you?", "I'm fine now, thank you. How about you?", "Much better now, thank you. How are you, uncle?"],
      options: ["I'm much better now, thank you. How are you?", "I'm much better now, thank you. How you are?", "Fine, fine. Okay, bye."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "state-ing",
      situation: {
        en: "An official asks if you know your application number. You do: four four seven one.",
        te: "మీ అప్లికేషన్ నంబర్ తెలుసా అని ఒక ఆఫీసర్ అడిగారు. తెలుసు: నాలుగు నాలుగు ఏడు ఒకటి.",
      },
      expected: ["Yes, I know it. It's four four seven one.", "Yes. It's four four seven one.", "Yes, my application number is four four seven one."],
      options: [
        "Yes, I know it. It's four four seven one.",
        "Yes, I am knowing it. It's four four seven one.",
        "Yes, I know it. It four four seven one.",
      ],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "A morning of calls", te: "ఫోన్ కాల్స్ ఉదయం" },
    scene: {
      en: "Three men call you one after another this morning: your doctor, an officer from the municipal office, and your old friend Ramesh.",
      te: "ఈ ఉదయం ముగ్గురు ఒకరి తర్వాత ఒకరు ఫోన్ చేశారు: మీ డాక్టర్ గారు, మున్సిపల్ ఆఫీసు ఆఫీసర్ గారు, మీ పాత స్నేహితుడు రమేష్ గారు.",
    },
    partner: { en: "Dr Kumar, Mr Gopal and Ramesh", te: "డాక్టర్ కుమార్, గోపాల్ గారు, రమేష్" },
    voice: "b",
    skills: [
      { id: "tone", label: { en: "The right tone", te: "సరైన మాట తీరు" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Hello, this is Dr Kumar. Your blood test reports are ready. Can you come at five today?",
        te: "హలో, నేను డాక్టర్ కుమార్‌ని. మీ blood test reports వచ్చాయి. ఈ రోజు ఐదింటికి వస్తారా?",
        hint: { en: "Greet the doctor formally, say yes, and thank him for fitting you in so quickly.", te: "డాక్టర్ గారిని ఫార్మల్‌గా పలకరించి, వస్తానని చెప్పి, ఇంత త్వరగా టైమ్ ఇచ్చినందుకు థాంక్స్ చెప్పండి." },
        replies: [
          { say: "Good morning, Doctor. Yes, I'll be there. Thank you for seeing me at short notice.", good: true, skill: "tone" },
          { say: "Hi Doc, okay, five. See you.", good: false, skill: "tone" },
        ],
      },
      {
        partner: "Good morning. This is Gopal from the municipal office, about your water connection.",
        te: "గుడ్ మార్నింగ్. నేను మున్సిపల్ ఆఫీసు నుంచి గోపాల్‌ని, మీ వాటర్ కనెక్షన్ గురించి.",
        hint: { en: "Greet him formally, and say you are free to talk now.", te: "ఆయనని ఫార్మల్‌గా పలకరించి, ఇప్పుడు మాట్లాడొచ్చని చెప్పండి." },
        replies: [
          { say: "Good morning, Mr Gopal. Yes, please go ahead.", good: true, skill: "tone" },
          {
            say: "Hi Gopal, what's up?",
            good: false,
            skill: "tone",
            react: { en: "Er, good morning. This is an official call about your application.", te: "అదీ, గుడ్ మార్నింగ్. ఇది మీ అప్లికేషన్ గురించి ఆఫీసు కాల్ అండీ." },
          },
        ],
      },
      {
        partner: "Your new connection is approved. A lineman will come on Thursday.",
        te: "మీ కొత్త కనెక్షన్ approve అయింది. గురువారం ఒక lineman వస్తారు.",
        hint: { en: "Check politely what time he will come.", te: "ఆయన ఎన్నింటికి వస్తారో మర్యాదగా అడగండి." },
        replies: [
          { say: "Thank you. Could you tell me what time he will come?", good: true, skill: "polite" },
          { say: "Thank you. Could you tell me what time will he come?", good: false, skill: "polite", fixIt: "question" },
        ],
      },
      {
        partner: "Hey! It's Ramesh. Long time! How are things?",
        te: "హేయ్! నేను రమేష్‌ని. చాలా రోజులైంది! అంతా ఎలా ఉంది?",
        hint: { en: "Greet your old friend warmly and casually, and ask about him.", te: "మీ పాత స్నేహితుణ్ణి చనువుగా, ఆప్యాయంగా పలకరించి, ఆయన గురించి అడగండి." },
        replies: [
          { say: "Ramesh! What a surprise! Things are good. How about you?", good: true, skill: "tone" },
          {
            say: "Good morning, Mr Ramesh. Thank you for your call.",
            good: false,
            skill: "tone",
            react: { en: "Mr Ramesh? Since when am I Mr Ramesh?", te: "మిస్టర్ రమేష్ ఆ? నేను ఎప్పటి నుంచి మిస్టర్ రమేష్‌ని అయ్యాను?" },
          },
        ],
      },
    ],
  },
};
