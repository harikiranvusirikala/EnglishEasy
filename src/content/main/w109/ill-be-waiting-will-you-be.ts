import type { Lesson } from "../../types";

/** Week 109, Day 3 (CURRICULUM §6): future continuous for polite questions about plans — Will you be serving breakfast at seven? */
export const day: Lesson = {
  id: "ill-be-waiting-will-you-be",
  kind: "lesson",
  title: { en: "Will You Be Serving Breakfast?", te: "బ్రేక్‌ఫాస్ట్ ఉంటుందా?" },
  subtitle: "Will you be + -ing for polite questions",
  summary: {
    en: "Ask gently about other people's plans: Will you be serving breakfast at seven? Will you be coming back the same day?",
    te: "ఎదుటివారి ప్లాన్ల గురించి మెత్తగా అడగడం నేర్చుకుందాం: Will you be serving breakfast at seven? Will you be coming back the same day?",
  },
  seo: {
    title: "Polite Questions: Will You Be Coming? in English for Telugu Speakers",
    description:
      "Ask Will you be serving breakfast at seven? and Will you be coming back the same day? at a guest house. Simple lessons for Telugu speakers.",
  },
  pattern: [
    { text: "Will you be serving", role: "action" },
    { text: "breakfast", role: "what" },
    { text: "at seven?", role: "when" },
  ],
  core: [
    { en: "Will you be serving breakfast at seven?", te: "ఏడింటికి బ్రేక్‌ఫాస్ట్ పెడతారా?", extra: ["serve"] },
    { en: "Will you be coming back the same day?", te: "అదే రోజు తిరిగి వస్తారా?", extra: ["come"] },
    { en: "Will you be using the car tomorrow?", te: "రేపు మీరు కారు వాడతారా?", extra: ["use"] },
    { en: "Will you be staying for lunch?", te: "భోజనానికి ఉంటారా?", extra: ["stay"] },
    { en: "What time will you be closing the gate tonight?", te: "ఈ రాత్రి ఎన్నింటికి గేట్ మూసేస్తారు?", extra: ["close"] },
    { en: "We'll be leaving early, so could we have a packed breakfast?", te: "మేము పొద్దున్నే బయలుదేరుతాం, అందుకే packed breakfast ఇస్తారా?", extra: ["would"] },
    { en: "Should I leave the key at the reception when I check out?", te: "checkout చేసేటప్పుడు key ని reception లో ఇవ్వాలా?", extra: ["will"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Ask someone gently about a plan today: Will you be going to the market this evening?",
    te: "ఈ రోజు ఎవరినైనా వాళ్ళ ప్లాన్ గురించి మెత్తగా అడగండి: Will you be going to the market this evening?",
  },
  words: [
    { en: "guest house", te: "గెస్ట్ హౌస్, అతిథి గృహం" },
    { en: "caretaker", te: "చూసుకునే మనిషి, caretaker" },
    { en: "towel", te: "తువ్వాలు, towel" },
    { en: "dining hall", te: "భోజనాల హాల్" },
    { en: "vacate", te: "ఖాళీ చేయడం" },
  ],
  grammar: ["future-continuous-perfect", "politeness-softening", "present-simple"],
  topics: ["travel", "food", "time"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "A softer way to ask", te: "ఇంకా మర్యాదగా అడిగే పద్ధతి" },
      body: {
        en: "Will you be + -ing asks gently about someone's plan. Will you … ? alone can sound like you want them to do something.",
        te: "Will you be + -ing తో ఎదుటివారి ప్లాన్ గురించి మెత్తగా అడగొచ్చు. Will you … ? ఒక్కటే అయితే ఏదో పని చేయమని అడిగినట్టు వినిపించొచ్చు.",
      },
      bridge: {
        te: ["మీరు", "ఏడింటికి", "బ్రేక్‌ఫాస్ట్", "పెడతారా?"],
        en: [
          { text: "Will", role: "action" },
          { text: "you", role: "who" },
          { text: "be serving", role: "action" },
          { text: "breakfast", role: "what" },
          { text: "at seven?", role: "when" },
        ],
      },
      examples: [
        { en: "Will you be serving breakfast at seven?", te: "ఏడింటికి బ్రేక్‌ఫాస్ట్ పెడతారా?" },
        { en: "Will you be coming back the same day?", te: "అదే రోజు తిరిగి వస్తారా?" },
        { en: "Will you be staying for lunch?", te: "భోజనానికి ఉంటారా?" },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Will you … ? or Will you be …ing?", te: "Will you … ? నా, Will you be …ing? నా" },
      items: [
        {
          form: "Will you … ? (a request)",
          useFor: { en: "You are asking them to do something.", te: "ఏదో పని చేయమని అడుగుతున్నారు." },
          example: { en: "Will you open the gate for us, please?", te: "కొంచెం మాకోసం గేట్ తెరుస్తారా?" },
        },
        {
          form: "Will you be …ing? (their plan)",
          useFor: { en: "You only want to know their plan.", te: "వాళ్ళ ప్లాన్ ఏంటో తెలుసుకోవాలి, అంతే." },
          example: { en: "Will you be using the car tomorrow?", te: "రేపు మీరు కారు వాడతారా?" },
        },
        {
          form: "What time will you be …ing?",
          useFor: { en: "Ask the time of their plan.", te: "వాళ్ళ ప్లాన్ ఏ టైమ్‌కో అడగడానికి." },
          example: { en: "What time will you be closing the gate tonight?", te: "ఈ రాత్రి ఎన్నింటికి గేట్ మూసేస్తారు?" },
        },
        {
          form: "Are you …ing? (a fixed plan)",
          useFor: { en: "Also fine when the plan is already fixed.", te: "ప్లాన్ ముందే ఖాయమైతే ఇది కూడా బాగుంటుంది." },
          example: { en: "Are you coming back the same day?", te: "అదే రోజు తిరిగి వస్తున్నారా?" },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "article",
      wrong: "Will you be serving the breakfast at seven?",
      right: "Will you be serving breakfast at seven?",
      why: {
        en: "Meals like breakfast and lunch take no the when you talk about them in general.",
        te: "breakfast, lunch లాంటి భోజనాల గురించి మామూలుగా మాట్లాడేటప్పుడు ముందు the రాదు.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "state-ing",
      wrong: "Are you having a room for two?",
      right: "Do you have a room for two?",
      why: {
        en: "Have for owning something is a state, so ask with Do you have; Telugu ఉందా? leads to having.",
        te: "have అంటే 'దగ్గర ఉండటం' అయితే అది స్థితి, అందుకే Do you have అని అడగాలి; తెలుగు 'ఉందా?' వల్ల having అనేస్తాం.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "You want to borrow your friend Venkat's car tomorrow. First ask about his plan, politely.",
        te: "రేపు మీ స్నేహితుడు వెంకట్ గారి కారు అడగాలనుకుంటున్నారు. ముందు ఆయన ప్లాన్ గురించి మర్యాదగా అడగండి.",
      },
      options: ["Will you be using the car tomorrow?", "Will you using the car tomorrow?", "You are using the car tomorrow or not?"],
      answer: 0,
      why: {
        en: "Will you be + -ing asks about his plan gently before the favour; or not at the end sounds rude.",
        te: "Will you be + -ing తో సాయం అడిగే ముందు ఆయన ప్లాన్ మెత్తగా అడుగుతాం; చివర or not అంటే మొరటుగా ఉంటుంది.",
      },
    },
    {
      id: "p2",
      type: "passage",
      kind: "notice",
      heading: "Green Hills Guest House, Tirupati",
      lines: [
        "Dear guests, welcome to Green Hills Guest House.",
        "Breakfast is served in the dining hall from 7 to 9:30 am.",
        "Checkout time is 11 am. Please vacate your room by then.",
        "Guests who will be leaving before 7 can ask for a packed breakfast.",
        "Please tell the reception by 9 pm the night before.",
        "Hot water is available from 5 to 10 every morning.",
        "Clean towels are given every morning.",
        "Our caretaker, Mr Gopal, will be on duty at the gate all night.",
        "The gate will be closed from 11 pm to 5 am.",
        "Thank you. The Manager",
      ],
      questions: [
        {
          prompt: { en: "Who can ask for a packed breakfast?", te: "packed breakfast ఎవరు అడగొచ్చు?" },
          options: ["Guests leaving before seven", "Guests who arrive late at night", "Guests staying for more than a week"],
          answer: 0,
          why: {
            en: "The fourth line offers it to people who go out early, before the dining hall opens.",
            te: "నాలుగో లైన్ ప్రకారం dining hall తెరవక ముందే, పొద్దున్నే బయలుదేరేవాళ్ళకి ఇస్తారు.",
          },
        },
        {
          prompt: { en: "By what time must you leave your room?", te: "ఎన్నింటికల్లా room ఖాళీ చేయాలి?" },
          options: ["By 11 am", "By 9 pm", "By 9:30 am"],
          answer: 0,
          why: {
            en: "The third line gives the checkout time and asks guests to vacate by then.",
            te: "మూడో లైన్‌లో checkout time ఉంది; అప్పటికల్లా room ఖాళీ చేయమని రాశారు.",
          },
        },
        {
          prompt: { en: "Where will Mr Gopal be at night?", te: "రాత్రి గోపాల్ గారు ఎక్కడ ఉంటారు?" },
          options: ["At the gate", "In the dining hall", "At the reception"],
          answer: 0,
          why: {
            en: "The eighth line says the caretaker will be on duty there all night.",
            te: "ఎనిమిదో లైన్ ప్రకారం caretaker రాత్రంతా అక్కడే డ్యూటీలో ఉంటారు.",
          },
        },
      ],
    },
    {
      id: "p3",
      type: "fillBlank",
      sentence: "Will Mr Gopal ___ working at the gate tonight?",
      te: "ఈ రాత్రి గోపాల్ గారు గేట్ దగ్గర డ్యూటీలో ఉంటారా?",
      options: ["be", "is", "being"],
      answer: 0,
      why: {
        en: "After will, use plain be, never is or being; will already shows the time.",
        te: "will తర్వాత మామూలు be మాత్రమే, is లేదా being రావు; టైమ్‌ని will చూపిస్తుంది.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "he-she-s",
      sentence: "The caretaker lock the gate at eleven every night.",
      wrongIndex: 2,
      fix: "The caretaker locks the gate at eleven every night.",
      why: {
        en: "One person, the caretaker, does it every night, so the verb takes s.",
        te: "ఒక్కరు (caretaker) రోజూ రాత్రి చేసే పని, అందుకే verb కి s.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "article",
      situation: {
        en: "At the guest house, ask the owner politely if breakfast will be ready at seven.",
        te: "గెస్ట్ హౌస్‌లో ఏడింటికి బ్రేక్‌ఫాస్ట్ ఉంటుందా అని యజమానిని మర్యాదగా అడగండి.",
      },
      expected: ["Will you be serving breakfast at seven?", "Will breakfast be ready at seven?", "Is breakfast served at seven?"],
      options: ["Will you be serving breakfast at seven?", "Will you be serving the breakfast at seven?", "You serve breakfast at seven or not?"],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      situation: {
        en: "Your friend Usha has come for the day. Ask her gently if she plans to go back today.",
        te: "మీ స్నేహితురాలు ఉష గారు ఈ రోజు వచ్చారు. ఈ రోజే తిరిగి వెళ్తారా అని మెత్తగా అడగండి.",
      },
      expected: ["Will you be going back today?", "Will you be going back the same day?", "Are you going back today?"],
      options: ["Will you be going back today?", "Will you be go back today?", "You will go back today, no?"],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Breakfast and checkout", te: "బ్రేక్‌ఫాస్ట్, checkout" },
    scene: {
      en: "You have just reached a guest house in Tirupati. The owner, Narayana, comes to your room.",
      te: "మీరు ఇప్పుడే తిరుపతిలో ఒక గెస్ట్ హౌస్‌కి చేరుకున్నారు. యజమాని నారాయణ గారు మీ room దగ్గరికి వచ్చారు.",
    },
    partner: { en: "Narayana (the guest house owner)", te: "నారాయణ (గెస్ట్ హౌస్ యజమాని)" },
    voice: "b",
    skills: [
      { id: "ask", label: { en: "Asking about plans politely", te: "ప్లాన్ల గురించి మర్యాదగా అడగడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Good evening. Your room is ready. Is everything all right?",
        te: "గుడ్ ఈవెనింగ్. మీ room సిద్ధంగా ఉంది. అంతా బాగుందా?",
        hint: { en: "Say yes, and ask politely about the breakfast time.", te: "అవును అని చెప్పి, బ్రేక్‌ఫాస్ట్ టైమ్ గురించి మర్యాదగా అడగండి." },
        replies: [
          { say: "Yes, thank you. Will you be serving breakfast at seven?", good: true, skill: "ask" },
          {
            say: "Yes. Breakfast at seven. Bring it to my room.",
            good: false,
            skill: "polite",
            react: { en: "We serve breakfast in the dining hall, but I'll see what I can do.", te: "మేము dining hall లో పెడతామండీ, అయినా ఏం చేయగలనో చూస్తాను." },
          },
        ],
      },
      {
        partner: "Yes, from seven to half past nine, in the dining hall.",
        te: "అవునండీ, ఏడు నుంచి తొమ్మిదిన్నర వరకు, dining hall లో.",
        hint: { en: "Say you'll be leaving early tomorrow, and ask for a packed breakfast.", te: "రేపు పొద్దున్నే బయలుదేరుతారని చెప్పి, packed breakfast అడగండి." },
        replies: [
          { say: "We'll be leaving at six tomorrow. Could we have a packed breakfast?", good: true, skill: "ask" },
          { say: "We'll be leave at six tomorrow. Could we have a packed breakfast?", good: false, skill: "ask" },
        ],
      },
      {
        partner: "No problem. Will you be coming back to the room after darshan?",
        te: "పర్వాలేదు. దర్శనం తర్వాత room కి తిరిగి వస్తారా?",
        hint: { en: "Say yes, and ask when you have to leave the room.", te: "అవును అని చెప్పి, room ఎప్పటికల్లా ఖాళీ చేయాలో అడగండి." },
        replies: [
          { say: "Yes, around ten. What's the checkout time?", good: true, skill: "ask" },
          { say: "Yes. What time do we have to vacate the room?", good: true, skill: "ask" },
          { say: "Yes, around ten. What time we have to vacate the room?", good: false, skill: "ask", fixIt: "question" },
        ],
      },
      {
        partner: "Checkout is at eleven. Just leave the key at the reception.",
        te: "Checkout పదకొండింటికి. key ని reception లో ఇచ్చేయండి, చాలు.",
        hint: { en: "Say that's fine, thank him, and say good night.", te: "సరే అని, థాంక్స్ చెప్పి, గుడ్ నైట్ చెప్పండి." },
        replies: [
          { say: "That's fine. Thank you, and good night.", good: true, skill: "polite" },
          { say: "That's fine. Thanks you, and good night.", good: false, skill: "polite" },
        ],
      },
    ],
  },
};
