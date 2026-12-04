import type { Lesson } from "../../types";

/** Week 101, Day 2 (CURRICULUM §6): airport announcements: boarding, a gate change, the final call — Passengers on the IndiGo flight to Delhi, please proceed to gate twelve. */
export const day: Lesson = {
  id: "announcements-now-boarding",
  kind: "lesson",
  title: { en: "Now Boarding", te: "బోర్డింగ్ మొదలైంది" },
  subtitle: "boarding, gate change, final call",
  summary: {
    en: "Learn to follow airport announcements, boarding, a gate change and the final call, and to ask the staff when you miss one.",
    te: "ఎయిర్‌పోర్ట్ అనౌన్స్‌మెంట్లు అర్థం చేసుకోవడం నేర్చుకుందాం: బోర్డింగ్, గేట్ మార్పు, final call; ఏదైనా వినపడకపోతే సిబ్బందిని అడగడం కూడా.",
  },
  seo: {
    title: "Airport Boarding Announcements in English for Telugu Speakers",
    description:
      "Follow airport announcements: Passengers to Delhi, please proceed to gate twelve. This is the final call. Lessons for Telugu speakers.",
  },
  pattern: [
    { text: "Passengers to Delhi,", role: "who" },
    { text: "please proceed", role: "action" },
    { text: "to gate twelve", role: "what" },
  ],
  core: [
    { en: "Has boarding started for the Delhi flight?", te: "ఢిల్లీ ఫ్లైట్ బోర్డింగ్ మొదలైందా?", extra: ["did"] },
    {
      en: "Passengers on the IndiGo flight to Delhi, please proceed to gate twelve.",
      te: "IndiGo ఢిల్లీ ఫ్లైట్ ప్రయాణికులు, దయచేసి పన్నెండో గేట్‌కి వెళ్ళండి.",
      extra: ["for"],
    },
    { en: "This is the final call for passengers to Bengaluru.", te: "బెంగళూరు ప్రయాణికులకి ఇదే చివరి పిలుపు.", extra: ["at"] },
    { en: "The gate has been changed to gate twenty.", te: "గేట్‌ని ఇరవయ్యో గేట్‌కి మార్చారు.", extra: ["is"] },
    { en: "Please keep your boarding pass and ID card ready.", te: "దయచేసి మీ బోర్డింగ్ పాస్, ID కార్డ్ సిద్ధంగా ఉంచుకోండి.", extra: ["keeping"] },
    {
      en: "Sorry, I missed the announcement. Which gate is the Delhi flight from?",
      te: "సారీ, అనౌన్స్‌మెంట్ మిస్ అయ్యాను. ఢిల్లీ ఫ్లైట్ ఏ గేట్ నుంచి?",
      extra: ["where"],
    },
    { en: "Boarding will begin in ten minutes at gate twelve.", te: "పది నిమిషాల్లో పన్నెండో గేట్ దగ్గర బోర్డింగ్ మొదలవుతుంది.", extra: ["after"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Imagine you missed an announcement at an airport. Say aloud, twice, how you would ask a staff member about your gate.",
    te: "ఎయిర్‌పోర్ట్‌లో ఒక అనౌన్స్‌మెంట్ మిస్ అయ్యారనుకోండి. మీ గేట్ గురించి సిబ్బందిని ఎలా అడుగుతారో రెండుసార్లు గట్టిగా చెప్పండి.",
  },
  words: [
    { en: "boarding pass", te: "బోర్డింగ్ పాస్, విమానం ఎక్కడానికి ఇచ్చే చీటీ" },
    { en: "final call", te: "చివరి పిలుపు" },
    { en: "proceed", te: "ముందుకు వెళ్ళడం (ఫార్మల్ మాట)" },
    { en: "security check", te: "సెక్యూరిటీ తనిఖీ" },
    { en: "cabin baggage", te: "మనతో పాటు విమానంలోకి తీసుకెళ్ళే బ్యాగ్" },
  ],
  grammar: ["imperatives", "present-perfect", "passive-voice", "will"],
  topics: ["travel", "transport"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "What airport announcements tell you", te: "ఎయిర్‌పోర్ట్ అనౌన్స్‌మెంట్లు ఏం చెప్తాయి" },
      body: {
        en: "First they say the airline and the city, so wait for your city. Then they say what to do and which gate.",
        te: "ముందు airline, ఊరి పేరు చెప్తారు; మీ ఊరి పేరు వినగానే జాగ్రత్తగా వినండి. తర్వాత ఏం చేయాలో, ఏ గేట్‌కో చెప్తారు.",
      },
      bridge: {
        te: ["ఢిల్లీ ప్రయాణికులు,", "దయచేసి", "పన్నెండో గేట్‌కి", "వెళ్ళండి"],
        en: [
          { text: "Passengers to Delhi,", role: "who" },
          { text: "please proceed", role: "action" },
          { text: "to gate twelve", role: "what" },
        ],
      },
      examples: [
        {
          en: "Passengers on the IndiGo flight to Delhi, please proceed to gate twelve.",
          te: "IndiGo ఢిల్లీ ఫ్లైట్ ప్రయాణికులు, దయచేసి పన్నెండో గేట్‌కి వెళ్ళండి.",
        },
        { en: "This is the final call for passengers to Bengaluru.", te: "బెంగళూరు ప్రయాణికులకి ఇదే చివరి పిలుపు." },
        { en: "Boarding will begin in ten minutes at gate twelve.", te: "పది నిమిషాల్లో పన్నెండో గేట్ దగ్గర బోర్డింగ్ మొదలవుతుంది." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Boarding, gate change or final call?", te: "బోర్డింగ్, గేట్ మార్పు, final call: ఏది?" },
      items: [
        {
          form: "is now boarding",
          useFor: { en: "The doors are open; you can get on the plane now.", te: "డోర్లు తెరిచారు; ఇప్పుడు విమానం ఎక్కొచ్చు." },
          example: {
            en: "The IndiGo flight to Delhi is now boarding at gate twelve.",
            te: "ఢిల్లీ వెళ్ళే IndiGo ఫ్లైట్‌కి ఇప్పుడు పన్నెండో గేట్ దగ్గర బోర్డింగ్ జరుగుతోంది.",
          },
        },
        {
          form: "has been changed to",
          useFor: { en: "Go to the new gate; the old gate is not right now.", te: "కొత్త గేట్‌కి వెళ్ళండి; పాత గేట్ ఇక పనికిరాదు." },
          example: { en: "The gate has been changed to gate twenty.", te: "గేట్‌ని ఇరవయ్యో గేట్‌కి మార్చారు." },
        },
        {
          form: "final call",
          useFor: { en: "The last chance. Go to the gate at once.", te: "ఇదే చివరి అవకాశం. వెంటనే గేట్‌కి వెళ్ళండి." },
          example: { en: "This is the final call for passengers to Bengaluru.", te: "బెంగళూరు ప్రయాణికులకి ఇదే చివరి పిలుపు." },
        },
        {
          form: "proceed to",
          useFor: { en: "A formal word for go, used in announcements.", te: "go కి ఫార్మల్ మాట; అనౌన్స్‌మెంట్లలో వాడతారు." },
          example: { en: "Please proceed to the security check.", te: "దయచేసి సెక్యూరిటీ చెక్‌కి వెళ్ళండి." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "state-ing",
      wrong: "Sorry, I am not knowing which gate it is.",
      right: "Sorry, I don't know which gate it is.",
      why: {
        en: "Know is a state of mind, not an action, so it never takes -ing.",
        te: "know అనేది మనసులో ఉండే స్థితి, పని కాదు; అందుకే దానికి -ing రాదు.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "article",
      wrong: "I'm on IndiGo flight to Delhi.",
      right: "I'm on the IndiGo flight to Delhi.",
      why: {
        en: "One known flight takes the; Telugu has no word like the, so we drop it.",
        te: "అందరికీ తెలిసిన ఒక ఫ్లైట్ కాబట్టి the కావాలి; తెలుగులో the లేదు, అందుకే వదిలేస్తాం.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "listenChoose",
      say: "Good evening, passengers. The IndiGo flight to Delhi is now boarding. Please note, the gate has been changed to gate twenty. Please keep your boarding pass and ID card ready. Senior citizens and passengers with small children may board first.",
      prompt: { en: "Listen to the airport announcement. What is it about?", te: "ఎయిర్‌పోర్ట్ అనౌన్స్‌మెంట్ వినండి. ఇది దేని గురించి?" },
      options: ["Boarding at a new gate", "A delayed flight", "A lost bag"],
      answer: 0,
    },
    {
      id: "p2",
      type: "choose",
      say: "Good evening, passengers. The IndiGo flight to Delhi is now boarding. Please note, the gate has been changed to gate twenty. Please keep your boarding pass and ID card ready. Senior citizens and passengers with small children may board first.",
      prompt: { en: "Listen again. Which gate should Delhi passengers go to?", te: "మళ్ళీ వినండి. ఢిల్లీ ప్రయాణికులు ఏ గేట్‌కి వెళ్ళాలి?" },
      options: ["Gate twenty", "Gate twelve", "Gate two"],
      answer: 0,
      why: {
        en: "The new gate comes right after has been changed to, so the old one no longer counts.",
        te: "has been changed to తర్వాత వచ్చేదే కొత్త గేట్; పాత గేట్ ఇక పనికిరాదు.",
      },
    },
    {
      id: "p3",
      type: "readIt",
      kind: "sign",
      heading: "Departures",
      lines: [
        "Delhi, 18:40, Gate 12, Boarding",
        "Mumbai, 19:05, Gate 7, Delayed, new time 20:15",
        "Bengaluru, 19:20, Gate changed, now Gate 20",
        "Chennai, 19:45, Gate 5, On time",
      ],
      prompt: { en: "You are flying to Bengaluru. Where should you go now?", te: "మీరు బెంగళూరు వెళ్తున్నారు. ఇప్పుడు ఎక్కడికి వెళ్ళాలి?" },
      options: ["Gate 20", "Gate 12", "Gate 7"],
      answer: 0,
      why: {
        en: "The Bengaluru line says the gate was changed, and it shows the new number.",
        te: "బెంగళూరు లైన్‌లో గేట్ మార్చారని ఉంది, కొత్త నంబర్ కూడా ఉంది.",
      },
      say: "The gate for the Bengaluru flight has been changed to gate twenty.",
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "be",
      sentence: "The flight to Mumbai delayed by one hour.",
      wrongIndex: 4,
      fix: "The flight to Mumbai is delayed by one hour.",
      why: {
        en: "Delayed here needs is before it; Telugu ఆలస్యం needs no such word.",
        te: "ఇక్కడ delayed ముందు is కావాలి; తెలుగు 'ఆలస్యం' కి అలాంటి మాట అక్కర్లేదు.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "question",
      situation: {
        en: "You missed the announcement. Ask a staff member politely which gate the Delhi flight is boarding from.",
        te: "మీకు అనౌన్స్‌మెంట్ వినపడలేదు. ఢిల్లీ ఫ్లైట్ ఏ గేట్ నుంచి బోర్డింగ్ అవుతోందో సిబ్బందిని మర్యాదగా అడగండి.",
      },
      expected: [
        "Excuse me, which gate is the Delhi flight boarding from?",
        "Sorry, which gate is the Delhi flight from?",
        "Excuse me, where is the Delhi flight boarding?",
      ],
      options: ["Excuse me, which gate is the Delhi flight boarding from?", "Excuse me, which gate the Delhi flight is boarding from?", "Which gate? Tell me fast."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "state-ing",
      situation: {
        en: "At the gate, the staff ask for your boarding pass. You know it is in your bag. Ask them to wait a moment.",
        te: "గేట్ దగ్గర సిబ్బంది మీ బోర్డింగ్ పాస్ అడిగారు. అది మీ బ్యాగ్‌లో ఉందని మీకు తెలుసు. ఒక్క నిమిషం ఆగమని అడగండి.",
      },
      expected: ["Just a moment, please. It's in my bag.", "One minute, please. It's in my bag.", "Sorry, just a moment. I have it in my bag."],
      options: ["Just a moment, please. It's in my bag.", "Just a moment, please. I am having it in my bag.", "Wait. Don't rush me."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "I missed the announcement", te: "అనౌన్స్‌మెంట్ మిస్ అయ్యాను" },
    scene: {
      en: "You are at Hyderabad airport for a flight to Delhi. You missed an announcement, so you go to Ruth at the help desk.",
      te: "మీరు ఢిల్లీ ఫ్లైట్ కోసం హైదరాబాద్ ఎయిర్‌పోర్ట్‌లో ఉన్నారు. ఒక అనౌన్స్‌మెంట్ మిస్ అయ్యారు, అందుకే help desk దగ్గర రూత్ గారి దగ్గరికి వెళ్ళారు.",
    },
    partner: { en: "Ruth (airport staff)", te: "రూత్ (ఎయిర్‌పోర్ట్ సిబ్బంది)" },
    skills: [
      { id: "ask", label: { en: "Asking about your flight", te: "మీ ఫ్లైట్ గురించి అడగడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Good evening. How can I help you?",
        te: "గుడ్ ఈవెనింగ్. చెప్పండి, ఏం సాయం కావాలి?",
        hint: { en: "Say you missed the announcement, and ask about boarding for Delhi.", te: "అనౌన్స్‌మెంట్ మిస్ అయ్యారని చెప్పి, ఢిల్లీ బోర్డింగ్ గురించి అడగండి." },
        replies: [
          { say: "Sorry, I missed the announcement. Has boarding started for Delhi?", good: true, skill: "ask" },
          { say: "Sorry, I missed the announcement. Boarding started for Delhi?", good: false, skill: "ask", fixIt: "question" },
        ],
      },
      {
        partner: "Yes, it has. But the gate has been changed to gate twenty.",
        te: "అవును, మొదలైంది. కానీ గేట్‌ని ఇరవయ్యో గేట్‌కి మార్చారు.",
        hint: { en: "Check the gate number, to be sure you heard it right.", te: "సరిగ్గా విన్నారో లేదో, గేట్ నంబర్ ఇంకోసారి అడిగి నిర్ధారించుకోండి." },
        replies: [
          { say: "Sorry, did you say gate twenty or gate twelve?", good: true, skill: "ask" },
          {
            say: "What? Speak properly. I can't hear you.",
            good: false,
            skill: "polite",
            react: { en: "I'm sorry. I'll say it again slowly: gate twenty.", te: "సారీ అండీ. మళ్ళీ నెమ్మదిగా చెప్తాను: ఇరవయ్యో గేట్." },
          },
        ],
      },
      {
        partner: "Gate twenty. It's at the end of this hall, on the left.",
        te: "ఇరవయ్యో గేట్. ఈ హాల్ చివర, ఎడమ వైపు ఉంది.",
        hint: { en: "Ask if you can take your small bag on the plane.", te: "మీ చిన్న బ్యాగ్ విమానంలోకి తీసుకెళ్ళొచ్చా అని అడగండి." },
        replies: [
          { say: "Thank you. Can I take this bag on the plane?", good: true, skill: "ask" },
          { say: "Thank you. Is this bag okay as cabin baggage?", good: true, skill: "ask" },
          { say: "Thank you. Can I take this bag on plane?", good: false, skill: "ask", fixIt: "article" },
        ],
      },
      {
        partner: "Yes, one small bag is fine. Please hurry. The final call will be soon.",
        te: "అవును, ఒక చిన్న బ్యాగ్ పర్వాలేదు. త్వరగా వెళ్ళండి. కాసేపట్లో final call ఇస్తారు.",
        hint: { en: "Thank her, and say you are going now.", te: "ఆవిడకి థాంక్స్ చెప్పి, ఇప్పుడే వెళ్తున్నానని చెప్పండి." },
        replies: [
          { say: "Thank you so much. I'm going right now.", good: true, skill: "polite" },
          { say: "Thank you so much. I'm going to there now.", good: false, skill: "polite", fixIt: "preposition" },
        ],
      },
    ],
  },
};
