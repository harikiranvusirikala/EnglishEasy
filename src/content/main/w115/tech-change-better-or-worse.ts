import type { Lesson } from "../../types";

/** Week 115, Day 4 (CURRICULUM §6): benefits and problems with although and however — Although phones keep us connected, people talk less face to face. */
export const day: Lesson = {
  id: "tech-change-better-or-worse",
  kind: "lesson",
  title: { en: "Better or Worse?", te: "మంచికా, చెడుకా?" },
  subtitle: "Although …, … However, …",
  summary: {
    en: "Weigh the good and the bad of new technology: Although phones keep us connected, people talk less face to face.",
    te: "కొత్త టెక్నాలజీలో మంచీ చెడూ రెండూ చెప్పడం నేర్చుకుందాం: Although phones keep us connected, people talk less face to face.",
  },
  seo: {
    title: "Good and Bad Sides With Although and However in English for Telugu Speakers",
    description:
      "Say Although phones are useful, we talk less face to face, and However, it's hard for some people. Simple lessons for Telugu speakers.",
  },
  pattern: [
    { text: "Although phones keep us connected,", role: "when" },
    { text: "people", role: "who" },
    { text: "talk less", role: "action" },
    { text: "face to face.", role: "what" },
  ],
  core: [
    { en: "Phones are useful. However, they waste a lot of time.", te: "ఫోన్లు ఉపయోగమే. అయితే, చాలా టైమ్ వృథా చేస్తాయి.", extra: ["Although"] },
    { en: "Although phones keep us connected, people talk less face to face.", te: "ఫోన్లు మనల్ని కలిపి ఉంచుతున్నా, ఎదురెదురుగా మాట్లాడుకోవడం తగ్గిపోయింది.", extra: ["but"] },
    { en: "Online booking is faster; however, it's hard for people who don't read English.", te: "online booking వేగంగా అయిపోతుంది; అయితే, ఇంగ్లీష్ చదవలేనివాళ్ళకి కష్టం.", extra: ["although"] },
    { en: "Although UPI is quick, I always check the amount.", te: "UPI వేగంగా అయిపోయినా, నేను ఎప్పుడూ మొత్తం చెక్ చేసుకుంటాను.", extra: ["but"] },
    { en: "Video calls are wonderful. However, nothing beats meeting in person.", te: "video calls అద్భుతమే. అయినా, ఎదురుగా కలవడానికి ఏదీ సాటి రాదు.", extra: ["Although"] },
    { en: "Too much screen time is bad for the eyes.", te: "ఎక్కువసేపు screen చూడటం కళ్ళకి మంచిది కాదు.", extra: ["are"] },
    { en: "The upside is that we can see relatives far away.", te: "మంచి విషయం ఏంటంటే, దూరంగా ఉన్న బంధువుల్ని కూడా చూడగలుగుతున్నాం.", extra: ["seeing"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Tell a friend one good side and one bad side of phones in one sentence with although.",
    te: "ఫోన్ల వల్ల ఒక మంచి, ఒక చెడు, although తో ఒకే వాక్యంలో స్నేహితులకి చెప్పండి.",
  },
  words: [
    { en: "disadvantage", te: "నష్టం, ఇబ్బంది" },
    { en: "upside", te: "మంచి వైపు, లాభం" },
    { en: "face to face", te: "ఎదురెదురుగా, ముఖాముఖి" },
    { en: "screen time", te: "ఫోన్, TV చూస్తూ గడిపే టైమ్" },
    { en: "stay connected", te: "అందరితో టచ్‌లో ఉండటం" },
  ],
  grammar: ["connectors", "present-simple"],
  topics: ["technology", "phone", "people"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Although and however: two sides", te: "Although, however: రెండు వైపులు" },
      body: {
        en: "Although joins the two sides in one sentence, like Telugu … ఉన్నా. However starts a new sentence for the other side, with a short pause after it.",
        te: "Although రెండు వైపుల్ని ఒకే వాక్యంలో కలుపుతుంది, తెలుగు '… ఉన్నా' లాగా. However కొత్త వాక్యం మొదట్లో వస్తుంది, తర్వాత చిన్న విరామం.",
      },
      bridge: {
        te: ["ఫోన్లు మనల్ని కలిపి ఉంచుతున్నా,", "మనుషులు", "తక్కువ మాట్లాడుకుంటున్నారు", "ఎదురెదురుగా"],
        en: [
          { text: "Although phones keep us connected,", role: "when" },
          { text: "people", role: "who" },
          { text: "talk less", role: "action" },
          { text: "face to face.", role: "what" },
        ],
      },
      examples: [
        { en: "Phones are useful. However, they waste a lot of time.", te: "ఫోన్లు ఉపయోగమే. అయితే, చాలా టైమ్ వృథా చేస్తాయి." },
        { en: "Although phones keep us connected, people talk less face to face.", te: "ఫోన్లు మనల్ని కలిపి ఉంచుతున్నా, ఎదురెదురుగా మాట్లాడుకోవడం తగ్గిపోయింది." },
        { en: "The upside is that we can see relatives far away.", te: "మంచి విషయం ఏంటంటే, దూరంగా ఉన్న బంధువుల్ని కూడా చూడగలుగుతున్నాం." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Although, however or but?", te: "Although ఆ, however ఆ, but ఆ?" },
      items: [
        {
          form: "Although …, …",
          useFor: { en: "Both sides in one sentence; no but after it.", te: "రెండు వైపులూ ఒకే వాక్యంలో; తర్వాత but రాదు." },
          example: { en: "Although UPI is quick, I always check the amount.", te: "UPI వేగంగా అయిపోయినా, నేను ఎప్పుడూ మొత్తం చెక్ చేసుకుంటాను." },
        },
        {
          form: "… However, …",
          useFor: { en: "A new sentence for the other side; a little formal.", te: "రెండో వైపుకి కొత్త వాక్యం; కొంచెం ఫార్మల్." },
          example: { en: "Video calls are wonderful. However, nothing beats meeting in person.", te: "video calls అద్భుతమే. అయినా, ఎదురుగా కలవడానికి ఏదీ సాటి రాదు." },
        },
        {
          form: "…, but …",
          useFor: { en: "The everyday way, in the middle of one sentence.", te: "మామూలుగా మాట్లాడే పద్ధతి, వాక్యం మధ్యలో." },
          example: { en: "Net banking is quick, but I still visit the bank.", te: "net banking వేగంగా అయిపోతుంది, కానీ నేను ఇప్పటికీ బ్యాంక్‌కి వెళ్తాను." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      wrong: "Although phones are useful, but they waste time.",
      right: "Although phones are useful, they waste time.",
      why: {
        en: "Telugu often says … ఉన్నా and కానీ together, but English uses only one of them: although or but, never both.",
        te: "తెలుగులో '… ఉన్నా', 'కానీ' రెండూ కలిపి అంటాం, కానీ ఇంగ్లీష్‌లో ఒక్కటే: although లేదా but, రెండూ కాదు.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "indian-english",
      wrong: "The app lets me prepone my doctor's appointment.",
      right: "The app lets me bring forward my doctor's appointment.",
      why: {
        en: "Prepone is heard only in India; people everywhere understand bring forward, the opposite of put off.",
        te: "prepone అనేది మన దేశంలోనే వినిపిస్తుంది; అందరికీ అర్థమయ్యేది bring forward, put off కి వ్యతిరేకం.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "be",
      prompt: {
        en: "A friend asks what you think of online booking. Say it is faster, and name one problem.",
        te: "online booking గురించి మీ అభిప్రాయం ఏంటని స్నేహితులు అడిగారు. వేగంగా అవుతుందని చెప్పి, ఒక ఇబ్బంది చెప్పండి.",
      },
      options: [
        "Online booking is faster; however, the app is confusing.",
        "Online booking faster; however, the app is confusing.",
        "Although online booking is faster, but the app is confusing.",
      ],
      answer: 0,
      why: {
        en: "English needs is between booking and faster, though Telugu needs no such word; and although never takes but after it.",
        te: "booking, faster మధ్య is కావాలి, తెలుగులో అలాంటి పదం అక్కర్లేకపోయినా; although తర్వాత but రాదు.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "___ the app is quick, I always check the amount before I pay.",
      te: "app వేగంగా అయిపోయినా, pay చేసే ముందు ఎప్పుడూ మొత్తం చెక్ చేసుకుంటాను.",
      options: ["Although", "However", "But"],
      answer: 0,
      why: {
        en: "Only although can join both sides into one sentence from the start; however and but cannot begin it this way.",
        te: "రెండు వైపుల్ని మొదటి నుంచే ఒకే వాక్యంగా కలపగలిగేది although ఒక్కటే; however, but అలా మొదలుపెట్టలేవు.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "article",
      prompt: {
        en: "A friend asks about the downside of online-only banking. Say it is hard for elders who live alone.",
        te: "బ్యాంక్ పనులన్నీ online లోనే అయితే వచ్చే ఇబ్బంది ఏంటని స్నేహితులు అడిగారు. ఒంటరిగా ఉండే పెద్దవాళ్ళకి కష్టమని చెప్పండి.",
      },
      options: [
        "It's a big disadvantage for elders who live alone.",
        "It's big disadvantage for elders who live alone.",
        "It's a big disadvantages for elders who live alone.",
      ],
      answer: 0,
      why: {
        en: "One disadvantage needs a before it and no s at the end; Telugu needs neither, so both get dropped or mixed up.",
        te: "ఒక disadvantage కాబట్టి ముందు a, చివర s ఉండదు; తెలుగులో ఈ రెండూ అక్కర్లేదు, అందుకే పొరపాటు చేస్తాం.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      sentence: "Although video calls are wonderful, but nothing beats meeting in person.",
      wrongIndex: 5,
      fix: "Although video calls are wonderful, nothing beats meeting in person.",
      why: {
        en: "Although already joins the two sides, so but is extra here; use one of them, not both.",
        te: "although రెండు వైపుల్నీ అప్పటికే కలిపింది, అందుకే ఇక్కడ but అదనం; రెండిట్లో ఒక్కటే వాడాలి.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      situation: {
        en: "In a park chat, someone says phones are bad. Give one good side and one bad side, using although.",
        te: "పార్క్‌లో కబుర్లలో ఒకరు ఫోన్లు చెడ్డవి అన్నారు. although వాడి ఒక మంచి, ఒక చెడు చెప్పండి.",
      },
      expected: [
        "Although phones are useful, we talk less face to face.",
        "Although phones keep us connected, people talk less face to face.",
        "Although phones are useful, they waste a lot of time.",
      ],
      options: [
        "Although phones are useful, we talk less face to face.",
        "Although phones are useful, but we talk less face to face.",
        "However phones are useful, we talk less face to face.",
      ],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "he-she-s",
      situation: {
        en: "Tell a friend that your cousin watches videos on the phone till late every night.",
        te: "మీ కజిన్ రోజూ రాత్రి చాలా సేపటి వరకు ఫోన్‌లో videos చూస్తారని స్నేహితులకి చెప్పండి.",
      },
      expected: ["My cousin watches videos on the phone till late every night.", "My cousin watches videos till late every night.", "My cousin watches videos every night."],
      options: [
        "My cousin watches videos on the phone till late every night.",
        "My cousin watch videos on the phone till late every night.",
        "My cousin is watching videos on the phone till late every night always.",
      ],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "A friendly debate", te: "స్నేహపూర్వక చర్చ" },
    scene: {
      en: "You are sitting on a bench at the park after your walk. Radha, a walker you know well, sits next to you.",
      te: "నడక తర్వాత పార్క్‌లో బెంచ్ మీద కూర్చున్నారు. మీకు బాగా తెలిసిన వాకర్ రాధ గారు మీ పక్కన కూర్చున్నారు.",
    },
    partner: { en: "Radha (a walker)", te: "రాధ (వాకర్)" },
    skills: [
      { id: "sides", label: { en: "Although and however", te: "although, however వాడటం" } },
      { id: "polite", label: { en: "Disagreeing kindly", te: "మర్యాదగా భిన్నాభిప్రాయం చెప్పడం" } },
    ],
    turns: [
      {
        partner: "Good morning! Look at those young people, all on their phones in the park!",
        te: "గుడ్ మార్నింగ్! ఆ యువకుల్ని చూడండి, పార్క్‌లో కూడా అందరూ ఫోన్లలోనే!",
        hint: { en: "Agree a little, and give one good side of phones, using however.", te: "కొంచెం ఒప్పుకుని, however వాడి ఫోన్ల వల్ల ఒక మంచి చెప్పండి." },
        replies: [
          { say: "True. However, phones help us stay connected with relatives far away.", good: true, skill: "sides" },
          { say: "True. Although phones help us stay connected with relatives far away.", good: false, skill: "sides" },
        ],
      },
      {
        partner: "Connected? People don't even talk face to face anymore!",
        te: "కలిపి ఉంచడమా? మనుషులు ఎదురెదురుగా మాట్లాడుకోవడమే మానేశారు!",
        hint: { en: "Agree with her point, and give both sides, using although.", te: "ఆవిడ మాటతో ఒప్పుకుని, although వాడి రెండు వైపులూ చెప్పండి." },
        replies: [
          { say: "You're right. Although phones are useful, we talk less face to face.", good: true, skill: "sides" },
          {
            say: "That's nonsense. You don't understand technology.",
            good: false,
            skill: "polite",
            react: { en: "Nonsense? I use WhatsApp every day, you know!", te: "అర్థం లేని మాటా? నేను రోజూ WhatsApp వాడతాను, తెలుసా!" },
          },
        ],
      },
      {
        partner: "And what about online booking? Is it good or bad?",
        te: "మరి online booking సంగతి? అది మంచిదా, చెడ్డదా?",
        hint: { en: "Give one good side and one problem, using however.", te: "however వాడి ఒక మంచి, ఒక ఇబ్బంది చెప్పండి." },
        replies: [
          { say: "It's faster. However, it's hard for people who don't read English.", good: true, skill: "sides" },
          { say: "It faster. However, it's hard for people who don't read English.", good: false, skill: "sides", fixIt: "be" },
        ],
      },
      {
        partner: "Well, both sides have a point. Shall we walk one more round?",
        te: "సరే, రెండు వైపులా నిజం ఉంది. ఇంకో రౌండ్ నడుద్దామా?",
        hint: { en: "Agree happily, and say you enjoyed the chat.", te: "సంతోషంగా ఒప్పుకుని, ఈ కబుర్లు నచ్చాయని చెప్పండి." },
        replies: [
          { say: "Yes, let's. I enjoyed our little debate!", good: true, skill: "polite" },
          { say: "Yes, let's. I enjoyed our little debate, isn't it?", good: false, skill: "polite", fixIt: "indian-english" },
        ],
      },
    ],
  },
};
