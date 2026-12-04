import type { Lesson } from "../../types";

/**
 * Week 94, Day 2 (CURRICULUM §6): Checkpoint 7 — ready for anything: in case, unless and as long as (Week 85) for a
 * pilgrimage, with the health card and bills of Week 92. Keep the health card in your bag in case you need it.
 */
export const day: Lesson = {
  id: "longer-talk-ready-for-anything",
  kind: "lesson",
  title: { en: "Ready for Anything", te: "దేనికైనా సిద్ధం" },
  subtitle: "in case, unless, as long as",
  summary: {
    en: "Get ready for a trip and its problems with in case, unless and as long as: Keep the health card in your bag in case you need it.",
    te: "in case, unless, as long as తో ప్రయాణానికి, దాని ఇబ్బందులకి సిద్ధమవ్వండి: Keep the health card in your bag in case you need it.",
  },
  seo: {
    title: "Getting Ready for a Trip With In Case and Unless in English for Telugu Speakers",
    description:
      "Say Keep the health card in your bag in case you need it. A lesson for Telugu speakers on in case, unless and as long as.",
  },
  pattern: [
    { text: "Keep", role: "action" },
    { text: "the health card", role: "what" },
    { text: "in your bag", role: "what" },
    { text: "in case you need it", role: "when" },
  ],
  core: [
    { en: "Keep the health card in your bag in case you need it.", te: "అవసరం పడుతుందేమో, health card మీ బ్యాగ్‌లో పెట్టుకోండి.", extra: ["if"] },
    { en: "They won't refund it unless the bill is in your name.", te: "బిల్లు మీ పేరు మీద లేకపోతే వాళ్ళు డబ్బులు తిరిగి ఇవ్వరు.", extra: ["don't"] },
    { en: "Take your spare glasses too, just in case.", te: "ఎందుకైనా మంచిది, మీ దగ్గరున్న ఇంకో జత కళ్ళద్దాలు కూడా తీసుకెళ్ళండి.", extra: ["glass"] },
    { en: "You can join the group as long as you're at the bus by five.", te: "ఐదింటికల్లా బస్సు దగ్గర ఉంటే చాలు, గ్రూప్‌లో చేరొచ్చు.", extra: ["until"] },
    { en: "Put the medicine list and an emergency contact in your pouch.", te: "మందుల లిస్ట్, ఒక ఎమర్జెన్సీ కాంటాక్ట్ నంబర్ మీ పౌచ్‌లో పెట్టుకోండి.", extra: ["a"] },
    { en: "Unless the doctor says so, don't stop your BP tablets on the trip.", te: "డాక్టర్ చెప్పకపోతే, ప్రయాణంలో BP మాత్రలు ఆపకండి.", extra: ["if"] },
    { en: "Keep two copies of your Aadhaar in case the original gets lost.", te: "ఒరిజినల్ పోతుందేమో, మీ ఆధార్ కాపీలు రెండు దగ్గర పెట్టుకోండి.", extra: ["copy"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Make a small checklist for your next trip: three things to take in case something goes wrong.",
    te: "మీ తర్వాతి ప్రయాణానికి ఒక చిన్న checklist రాసుకోండి: ఏదైనా ఇబ్బంది వస్తే పనికొచ్చే మూడు వస్తువులు.",
  },
  words: [
    { en: "checklist", te: "తీసుకెళ్ళాల్సినవి, చేయాల్సినవి రాసుకునే లిస్ట్" },
    { en: "spare", te: "అదనంగా ఉంచుకునే (ఇంకొకటి)" },
    { en: "pouch", te: "చిన్న సంచి, పౌచ్" },
    { en: "emergency contact", te: "అవసరమైతే ఫోన్ చేయాల్సిన మనిషి నంబర్" },
    { en: "in your name", te: "మీ పేరు మీద" },
  ],
  grammar: ["conditionals", "imperatives", "should-must-have-to", "articles"],
  topics: ["travel", "health", "pharmacy"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "In case, unless, as long as", te: "ముందు జాగ్రత్త మాటలు: in case, unless, as long as" },
      body: {
        en: "In case: do it now, because something might happen. Unless: if not. As long as: yes, but only with this condition.",
        te: "in case: ఏదైనా జరగొచ్చు, అందుకే ఇప్పుడే చేయండి. unless: … అయితే తప్ప; as long as: ఈ ఒక్క షరతు ఉంటే చాలు.",
      },
      bridge: {
        te: ["అవసరం పడుతుందేమో,", "health card", "మీ బ్యాగ్‌లో", "పెట్టుకోండి"],
        en: [
          { text: "Keep", role: "action" },
          { text: "the health card", role: "what" },
          { text: "in your bag", role: "what" },
          { text: "in case you need it", role: "when" },
        ],
      },
      examples: [
        { en: "Keep the health card in your bag in case you need it.", te: "అవసరం పడుతుందేమో, health card మీ బ్యాగ్‌లో పెట్టుకోండి." },
        { en: "They won't refund it unless the bill is in your name.", te: "బిల్లు మీ పేరు మీద లేకపోతే వాళ్ళు డబ్బులు తిరిగి ఇవ్వరు." },
        { en: "You can join the group as long as you're at the bus by five.", te: "ఐదింటికల్లా బస్సు దగ్గర ఉంటే చాలు, గ్రూప్‌లో చేరొచ్చు." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Which one fits?", te: "ఏది సరిపోతుంది?" },
      items: [
        {
          form: "in case",
          useFor: { en: "Get ready before a problem comes.", te: "సమస్య రాకముందే సిద్ధంగా ఉండటానికి." },
          example: { en: "Keep two copies of your Aadhaar in case the original gets lost.", te: "ఒరిజినల్ పోతుందేమో, మీ ఆధార్ కాపీలు రెండు దగ్గర పెట్టుకోండి." },
        },
        {
          form: "if",
          useFor: { en: "What to do when the problem really comes.", te: "సమస్య నిజంగా వచ్చినప్పుడు ఏం చేయాలో చెప్పడానికి." },
          example: { en: "If you feel dizzy on the bus, call me.", te: "బస్సులో కళ్ళు తిరిగినట్టు అనిపిస్తే నాకు ఫోన్ చేయండి." },
        },
        {
          form: "unless",
          useFor: { en: "It means if not, so don't add another not.", te: "దీని అర్థం 'కాకపోతే'; అందుకే ఇంకో not కలపొద్దు." },
          example: { en: "Unless the doctor says so, don't stop your BP tablets on the trip.", te: "డాక్టర్ చెప్పకపోతే, ప్రయాణంలో BP మాత్రలు ఆపకండి." },
        },
        {
          form: "as long as",
          useFor: { en: "Yes, but only with this condition.", te: "సరే, కానీ ఈ షరతుతో మాత్రమే." },
          example: { en: "You can join the group as long as you're at the bus by five.", te: "ఐదింటికల్లా బస్సు దగ్గర ఉంటే చాలు, గ్రూప్‌లో చేరొచ్చు." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      wrong: "They won't refund it unless the bill is not in your name.",
      right: "They won't refund it unless the bill is in your name.",
      why: {
        en: "Unless already means if not, so a second not turns the meaning upside down.",
        te: "unless అంటేనే 'కాకపోతే'; ఇంకో not కలిపితే అర్థం తలకిందులవుతుంది.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "plural",
      wrong: "Pack three strip of tablets, just in case.",
      right: "Pack three strips of tablets, just in case.",
      why: {
        en: "After a number above one, the word takes s. Telugu మూడు స్ట్రిప్ has none, so we forget it.",
        te: "ఒకటి కంటే ఎక్కువ సంఖ్య తర్వాత పదానికి s కావాలి; తెలుగులో 'మూడు స్ట్రిప్' అంటాం కాబట్టి s మర్చిపోతాం.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "fillBlank",
      sentence: "You can travel with the group ___ your doctor says it's fine.",
      te: "మీ డాక్టర్ సరే అంటే చాలు, గ్రూప్‌తో ప్రయాణం చేయొచ్చు.",
      options: ["as long as", "in case", "unless"],
      answer: 0,
      why: {
        en: "The doctor's yes is the one condition for the trip, and as long as means only with this condition.",
        te: "డాక్టర్ సరే అనడమే ప్రయాణానికి ఒక్క షరతు; as long as అంటే 'ఈ షరతు ఉంటే చాలు'.",
      },
    },
    {
      id: "p2",
      type: "readIt",
      kind: "message",
      heading: "Sri Sai Travels",
      lines: [
        "Namaskaram! Srisailam group trip on Friday.",
        "Bus leaves from Benz Circle at 5 am sharp.",
        "Please carry your Aadhaar card and one copy.",
        "Bring your own medicines for three days.",
        "Keep a shawl in case it is cold at night.",
        "No refund unless you cancel by Wednesday.",
      ],
      prompt: { en: "Can you get your money back if you cancel on Thursday?", te: "గురువారం క్యాన్సిల్ చేస్తే డబ్బులు తిరిగి వస్తాయా?" },
      options: ["No, only if you cancel by Wednesday.", "Yes, the full amount.", "Yes, if you bring your Aadhaar."],
      answer: 0,
      why: {
        en: "The last line gives money back only for cancelling until Wednesday, and Thursday is too late.",
        te: "చివరి లైన్ ప్రకారం బుధవారం లోగా క్యాన్సిల్ చేస్తేనే డబ్బులు; గురువారం ఆలస్యం అయిపోతుంది.",
      },
    },
    {
      id: "p3",
      type: "choose",
      prompt: {
        en: "Tell Sita to pack a torch. The power may go at the guest house.",
        te: "టార్చ్ సర్దుకోమని సీత గారికి చెప్పండి. గెస్ట్ హౌస్‌లో కరెంట్ పోవచ్చు.",
      },
      options: ["Pack a torch in case the power goes.", "Pack a torch if the power will go.", "Pack a torch unless the power goes."],
      answer: 0,
      why: {
        en: "She packs it now, before anything happens, so use in case with the present form goes.",
        te: "ఏదైనా జరగకముందే ఇప్పుడే సర్దుకుంటారు, అందుకే in case తో పాటు present form: goes.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "article",
      sentence: "Write a emergency contact on the first page of your diary.",
      wrongIndex: 1,
      fix: "Write an emergency contact on the first page of your diary.",
      why: {
        en: "Before a vowel sound, like the e in emergency, English uses an; a sounds broken there.",
        te: "emergency లోని e లాంటి అచ్చు శబ్దం ముందు an వస్తుంది; అక్కడ a అంటే విరిగినట్టు వినిపిస్తుంది.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "be",
      situation: {
        en: "Sita asks if you are ready for the trip. You are ready, and your bag is packed.",
        te: "ప్రయాణానికి సిద్ధమేనా అని సీత గారు అడుగుతున్నారు. మీరు సిద్ధం, బ్యాగ్ కూడా సర్దేశారు.",
      },
      expected: ["Yes, I'm ready. My bag is packed.", "Yes, I'm ready.", "Yes, my bag is already packed."],
      options: ["Yes, I'm ready. My bag is packed.", "Yes, I ready. My bag packed.", "Yes, I'm ready. My bag is packing."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      situation: {
        en: "The pharmacist says he can give these tablets only with a prescription. Check you understood, using unless.",
        te: "ప్రిస్క్రిప్షన్ ఉంటేనే ఈ మాత్రలు ఇస్తానని ఫార్మసిస్ట్ గారు చెప్పారు. unless వాడి, మీకు అర్థమైందని నిర్ధారించుకోండి.",
      },
      expected: [
        "So you can't give them unless I show the prescription?",
        "So I can't buy them unless I have a prescription?",
        "Not unless I have the prescription, right?",
      ],
      options: [
        "So you can't give them unless I show the prescription?",
        "So you can't give them unless I don't show the prescription?",
        "So you can't give them in case I show the prescription?",
      ],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Getting Sita ready for the trip", te: "సీత గారి ప్రయాణం ఏర్పాట్లు" },
    scene: {
      en: "Your friend Sita is going to Srisailam with a group tomorrow. You are helping her pack her medicines and papers.",
      te: "మీ స్నేహితురాలు సీత గారు రేపు ఒక గ్రూప్‌తో శ్రీశైలం వెళ్తున్నారు. ఆవిడ మందులు, కాగితాలు సర్దడంలో మీరు సాయం చేస్తున్నారు.",
    },
    partner: { en: "Sita (a friend)", te: "సీత (స్నేహితురాలు)" },
    skills: [
      { id: "prepare", label: { en: "Planning ahead", te: "ముందు జాగ్రత్త" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Thank you for coming! I've packed my clothes, but I'm worried about the medicines.",
        te: "వచ్చినందుకు థాంక్స్! బట్టలు సర్దేశాను, కానీ మందుల గురించే కంగారుగా ఉంది.",
        hint: {
          en: "Tell her to take tablets for a few extra days, in case the trip gets longer.",
          te: "ట్రిప్ పొడిగిస్తారేమో, ఇంకో కొన్ని రోజులకి సరిపడా మాత్రలు ఎక్కువ తీసుకెళ్ళమని చెప్పండి.",
        },
        replies: [
          { say: "Take tablets for two extra days, in case the trip gets longer.", good: true, skill: "prepare" },
          { say: "Take tablet for two extra day, in case the trip gets longer.", good: false, skill: "prepare", fixIt: "plural" },
        ],
      },
      {
        partner: "Good idea. Should I take my health card too? I've never used it.",
        te: "మంచి ఆలోచన. నా health card కూడా తీసుకెళ్ళాలా? ఇంతవరకు ఎప్పుడూ వాడలేదు.",
        hint: { en: "Say yes: she may need it at a hospital on the way.", te: "అవును అని చెప్పండి: దారిలో ఏ ఆసుపత్రిలోనైనా అవసరం పడొచ్చు." },
        replies: [
          { say: "Yes, keep it in your handbag in case you need it on the way.", good: true, skill: "prepare" },
          {
            say: "No need. Nothing will happen to you, don't worry.",
            good: false,
            skill: "polite",
            react: { en: "I hope not! But I'd feel safer with it.", te: "ఏమీ కాకూడదనే కోరుకుంటున్నాను! కానీ దగ్గర ఉంటే ధైర్యంగా ఉంటుంది." },
          },
        ],
      },
      {
        partner: "What if the group leaves without me in the morning? I'm so slow!",
        te: "పొద్దున్నే గ్రూప్ నన్ను వదిలేసి వెళ్ళిపోతే? నేను చాలా నెమ్మది!",
        hint: { en: "Calm her: they will wait, but only if she is there on time.", te: "ధైర్యం చెప్పండి: టైమ్‌కి అక్కడ ఉంటే వాళ్ళు ఆగుతారు." },
        replies: [
          { say: "Don't worry. They won't leave without you, as long as you're there by five.", good: true, skill: "prepare" },
          { say: "Don't worry. They won't leave without you, as long as you will be there by five.", good: false, skill: "prepare" },
        ],
      },
      {
        partner: "You're right. I feel much better now. Thank you so much!",
        te: "నిజమే. ఇప్పుడు చాలా ధైర్యంగా ఉంది. చాలా థాంక్స్!",
        hint: { en: "Wish her a safe trip, and ask her to call you when she gets there.", te: "ప్రయాణం క్షేమంగా జరగాలని చెప్పి, అక్కడికి చేరాక ఫోన్ చేయమని అడగండి." },
        replies: [
          { say: "Have a safe trip! Call me when you reach Srisailam.", good: true, skill: "polite" },
          { say: "Have a safe trip! Call me when you reach to Srisailam.", good: false, skill: "polite", fixIt: "preposition" },
        ],
      },
    ],
  },
};
