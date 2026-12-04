import type { Lesson } from "../../types";

/** Week 92, Day 3 (CURRICULUM §6): requirements — You'll need your Aadhaar, the ration card and the doctor's letter. Make sure you keep all the original bills. */
export const day: Lesson = {
  id: "insurance-which-documents",
  kind: "lesson",
  title: { en: "Which Documents Do I Need?", te: "ఏ పేపర్లు కావాలి?" },
  subtitle: "You'll need …, Make sure you …",
  summary: {
    en: "Learn to ask and tell which papers are needed: You'll need your Aadhaar, the ration card and the doctor's letter. Make sure you keep all the original bills.",
    te: "ఏ పేపర్లు కావాలో అడగడం, చెప్పడం నేర్చుకుందాం: You'll need your Aadhaar, the ration card and the doctor's letter. Make sure you keep all the original bills.",
  },
  seo: {
    title: "Asking Which Documents You Need in English for Telugu Speakers",
    description:
      "Say You'll need your Aadhaar and the ration card, and Make sure you keep all the original bills. Simple lessons for Telugu speakers.",
  },
  pattern: [
    { text: "You'll", role: "who" },
    { text: "need", role: "action" },
    { text: "your Aadhaar and the ration card.", role: "what" },
  ],
  core: [
    { en: "Which documents do I need for the card?", te: "card కోసం ఏ పేపర్లు కావాలి?", extra: ["am"] },
    {
      en: "You'll need your Aadhaar, the ration card and the doctor's letter.",
      te: "మీ ఆధార్, రేషన్ కార్డు, doctor ఇచ్చిన letter కావాలి.",
      extra: ["needs"],
    },
    { en: "Make sure you keep all the original bills.", te: "అసలు bills అన్నీ జాగ్రత్తగా ఉంచుకోండి.", extra: ["bill"] },
    { en: "Do I need to bring photocopies too?", te: "photocopies కూడా తేవాలా?", extra: ["Am"] },
    { en: "Make sure your mobile number is linked to Aadhaar.", te: "మీ మొబైల్ నంబర్ ఆధార్‌కి లింక్ అయి ఉండేలా చూసుకోండి.", extra: ["link"] },
    { en: "Keep a photocopy of every page in case the originals get lost.", te: "అసలువి పోతే పనికొస్తుందని, ప్రతి పేజీకి ఒక photocopy ఉంచుకోండి.", extra: ["will"] },
    { en: "Make sure the name on your Aadhaar matches the ration card.", te: "ఆధార్ మీద పేరు, రేషన్ కార్డు మీద పేరు ఒకటే ఉండేలా చూసుకోండి.", extra: ["match"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Put your Aadhaar, ration card and any health card in one folder. Check that the name is the same on all of them.",
    te: "మీ ఆధార్, రేషన్ కార్డు, ఏదైనా health card ఉంటే అన్నీ ఒకే folder లో పెట్టండి. అన్నిటి మీదా పేరు ఒకేలా ఉందో లేదో చూడండి.",
  },
  words: [
    { en: "Ayushman Bharat card", te: "ఆయుష్మాన్ భారత్ కార్డు" },
    { en: "common service centre", te: "ఆన్‌లైన్ సేవలు చేసే కేంద్రం, CSC" },
    { en: "doctor's letter", te: "doctor రాసిచ్చే లెటర్" },
    { en: "original bills", te: "అసలు బిల్లులు" },
    { en: "linked to Aadhaar", te: "ఆధార్‌కి లింక్ అయి ఉండటం" },
  ],
  grammar: ["will", "imperatives", "should-must-have-to"],
  topics: ["offices", "health", "money"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "You'll need … and Make sure you …", te: "కావాలి, … చూసుకోండి" },
      body: {
        en: "To list the papers, say You'll need and the things. To warn someone kindly, say Make sure you and an action: Make sure you keep the bills.",
        te: "ఏ పేపర్లు కావాలో చెప్పడానికి You'll need, తర్వాత వస్తువులు. జాగ్రత్త చెప్పడానికి Make sure you, తర్వాత పని: Make sure you keep the bills.",
      },
      bridge: {
        te: ["మీ ఆధార్, రేషన్ కార్డు, doctor letter", "కావాలి"],
        en: [
          { text: "You'll", role: "who" },
          { text: "need", role: "action" },
          { text: "your Aadhaar, the ration card and the doctor's letter.", role: "what" },
        ],
      },
      examples: [
        { en: "You'll need your Aadhaar, the ration card and the doctor's letter.", te: "మీ ఆధార్, రేషన్ కార్డు, doctor ఇచ్చిన letter కావాలి." },
        { en: "Make sure you keep all the original bills.", te: "అసలు bills అన్నీ జాగ్రత్తగా ఉంచుకోండి." },
        { en: "Do I need to bring photocopies too?", te: "photocopies కూడా తేవాలా?" },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Asking and telling", te: "అడగడం, చెప్పడం" },
      items: [
        {
          form: "Which documents do I need?",
          useFor: { en: "To ask for the whole list.", te: "మొత్తం list అడగడానికి." },
          example: { en: "Which documents do I need for the card?", te: "card కోసం ఏ పేపర్లు కావాలి?" },
        },
        {
          form: "Do I need to bring …?",
          useFor: { en: "To check one thing.", te: "ఒక్క దాని గురించి నిర్ధారించుకోవడానికి." },
          example: { en: "Do I need to bring photocopies too?", te: "photocopies కూడా తేవాలా?" },
        },
        {
          form: "You'll need …",
          useFor: { en: "To tell someone the list.", te: "ఎవరికైనా list చెప్పడానికి." },
          example: { en: "You'll need your Aadhaar, the ration card and the doctor's letter.", te: "మీ ఆధార్, రేషన్ కార్డు, doctor ఇచ్చిన letter కావాలి." },
        },
        {
          form: "Make sure you …",
          useFor: { en: "To warn about something important.", te: "ముఖ్యమైన జాగ్రత్త చెప్పడానికి." },
          example: { en: "Make sure your mobile number is linked to Aadhaar.", te: "మీ మొబైల్ నంబర్ ఆధార్‌కి లింక్ అయి ఉండేలా చూసుకోండి." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "article",
      wrong: "You'll need Aadhaar, ration card and doctor's letter.",
      right: "You'll need your Aadhaar, the ration card and the doctor's letter.",
      why: {
        en: "Each paper needs your, the or a before it; Telugu lists things without such words.",
        te: "ప్రతి పేపర్ ముందు your, the, a లాంటి పదం కావాలి; తెలుగులో అలాంటి పదాలు లేకుండానే list చెప్తాం.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "plural",
      wrong: "Make sure you keep all the original bill.",
      right: "Make sure you keep all the original bills.",
      why: {
        en: "After all, a thing you can count takes s; one bill can never be all.",
        te: "all తర్వాత లెక్కపెట్టే వస్తువుకి s కావాలి; ఒక్క bill ఎప్పుడూ all కాదు.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "question",
      prompt: {
        en: "You are at the common service centre. Ask which papers you need for an Ayushman Bharat card.",
        te: "మీరు common service centre లో ఉన్నారు. Ayushman Bharat card కి ఏ పేపర్లు కావాలో అడగండి.",
      },
      options: ["Which documents do I need for the card?", "Which documents I need for the card?", "Which documents am I need for the card?"],
      answer: 0,
      why: {
        en: "A which question needs do before I; Telugu keeps the plain order, so we drop it.",
        te: "which ప్రశ్నలో I ముందు do రావాలి; తెలుగులో మామూలు క్రమమే ఉంటుంది, అందుకే do వదిలేస్తాం.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      fixIt: "preposition",
      sentence: "I'd like to apply ___ an Ayushman Bharat card.",
      te: "నేను Ayushman Bharat card కి apply చేయాలనుకుంటున్నాను.",
      options: ["for", "to", "on"],
      answer: 0,
      why: {
        en: "You apply for the thing you want to get; the Telugu కి makes people say to.",
        te: "కావాల్సిన దానికి apply for అనాలి; తెలుగు 'కి' వల్ల to అనేస్తాం.",
      },
    },
    {
      id: "p3",
      type: "choose",
      prompt: {
        en: "The operator says: Make sure the name on your Aadhaar matches the ration card. What does he want?",
        te: "operator గారు Make sure the name on your Aadhaar matches the ration card అన్నారు. ఆయన ఉద్దేశం ఏంటి?",
      },
      options: ["The same name on both cards", "A new ration card", "Two photocopies of the Aadhaar"],
      answer: 0,
      why: {
        en: "Make sure asks you to check something, and matches means the two must be the same.",
        te: "Make sure అంటే సరిచూసుకోమని; matches అంటే రెండూ ఒకేలా ఉండాలని.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "he-she-s",
      sentence: "The operator need your Aadhaar and your ration card.",
      wrongIndex: 2,
      fix: "The operator needs your Aadhaar and your ration card.",
      why: {
        en: "One operator is like he or she, so the verb takes s.",
        te: "ఒక్క operator (ఆయన లేదా ఆవిడ), అందుకే verb కి s.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "preposition",
      situation: {
        en: "Your neighbour Geetha is going to apply for an Ayushman Bharat card. Tell her to take her Aadhaar and her ration card.",
        te: "పక్కింటి గీత గారు Ayushman Bharat card కి apply చేయబోతున్నారు. ఆధార్, రేషన్ కార్డు తీసుకెళ్ళమని చెప్పండి.",
      },
      expected: ["You'll need your Aadhaar and your ration card.", "You'll need your Aadhaar and ration card.", "Take your Aadhaar and your ration card."],
      options: ["You'll need your Aadhaar and your ration card.", "You'll need of your Aadhaar and your ration card.", "You'll needs your Aadhaar and your ration card."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "duration",
      situation: {
        en: "The operator asks how long you have lived at the address on your card. It is twenty years.",
        te: "card మీద ఉన్న address లో ఎన్నాళ్ళుగా ఉంటున్నారని operator గారు అడిగారు. ఇరవై ఏళ్ళు.",
      },
      expected: ["I've lived here for twenty years.", "I have lived here for twenty years.", "For twenty years."],
      options: ["I've lived here for twenty years.", "I live here since twenty years.", "I am living here for twenty years."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Applying for an Ayushman Bharat card", te: "Ayushman Bharat card కి apply చేయడం" },
    scene: {
      en: "You go to the common service centre near the bus stand to apply for an Ayushman Bharat card. Imran runs the centre.",
      te: "Ayushman Bharat card కి apply చేయడానికి bus stand దగ్గర ఉన్న common service centre కి వెళ్ళారు. ఆ centre ఇమ్రాన్ గారిది.",
    },
    partner: { en: "Imran (runs the centre)", te: "ఇమ్రాన్ (centre నడిపేవారు)" },
    voice: "b",
    skills: [
      { id: "documents", label: { en: "Asking about papers", te: "పేపర్ల గురించి అడగడం" } },
      { id: "polite", label: { en: "Speaking politely", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Good morning. Please sit down. What can I do for you?",
        te: "నమస్కారం. కూర్చోండి. మీకు ఏం కావాలి?",
        hint: { en: "Greet him, and say why you have come today.", te: "నమస్కారం చెప్పి, ఈ రోజు ఎందుకు వచ్చారో చెప్పండి." },
        replies: [
          { say: "Good morning. I'd like to apply for an Ayushman Bharat card.", good: true, skill: "documents" },
          { say: "Good morning. I'd like to apply an Ayushman Bharat card.", good: false, skill: "documents", fixIt: "preposition" },
        ],
      },
      {
        partner: "Sure. Have you brought your Aadhaar and your ration card?",
        te: "తప్పకుండా. మీ ఆధార్, రేషన్ కార్డు తెచ్చారా?",
        hint: { en: "Say yes, and ask if he needs photocopies too.", te: "అవును అని చెప్పి, photocopies కూడా కావాలా అని అడగండి." },
        replies: [
          { say: "Yes, here they are. Do you need photocopies too?", good: true, skill: "documents" },
          { say: "Yes, here they are. Are you need photocopies too?", good: false, skill: "documents", fixIt: "question" },
        ],
      },
      {
        partner: "No, the originals are enough. Please put your thumb here. The machine checks your Aadhaar.",
        te: "అక్కర్లేదండీ, అసలువి చాలు. ఇక్కడ మీ బొటనవేలు పెట్టండి. machine మీ ఆధార్ సరిచూస్తుంది.",
        hint: { en: "Say okay, and ask how long the card will take.", te: "సరే అని చెప్పి, card రావడానికి ఎన్ని రోజులు పడుతుందో అడగండి." },
        replies: [
          { say: "Okay. How long will the card take?", good: true, skill: "documents" },
          {
            say: "My thumb? Why? Don't you trust me?",
            good: false,
            skill: "polite",
            react: { en: "It's not that. The machine checks everyone's Aadhaar this way.", te: "అలా కాదండీ. machine అందరి ఆధార్‌నీ ఇలాగే సరిచూస్తుంది." },
          },
        ],
      },
      {
        partner: "It's done. The card will come in a few days. Make sure you keep this receipt.",
        te: "అయిపోయింది. కొన్ని రోజుల్లో card వస్తుంది. ఈ receipt జాగ్రత్తగా ఉంచుకోండి.",
        hint: { en: "Say you will, and thank him for his help.", te: "అలాగే అని చెప్పి, ఆయన సహాయానికి థాంక్స్ చెప్పండి." },
        replies: [
          { say: "Sure, I will. Thank you for your help.", good: true, skill: "polite" },
          { say: "Sure, I will. Thanks you for your help.", good: false, skill: "polite" },
        ],
      },
    ],
  },
};
