import type { Lesson } from "../../types";

/** Week 81, Day 2 (CURRICULUM §6): present perfect for life news — I've moved to Guntur and I've started a small tiffin centre. Have you retired yet? */
export const day: Lesson = {
  id: "old-friend-ive-moved",
  kind: "lesson",
  title: { en: "I've Moved to Guntur", te: "గుంటూరుకి మారిపోయాను" },
  subtitle: "I've moved, I've retired, I've started",
  summary: {
    en: "Share your life news with an old friend: I've moved to Guntur and I've started a small tiffin centre. Have you retired yet?",
    te: "పాత స్నేహితులకి మీ జీవితంలో కొత్త విశేషాలు చెప్పండి: I've moved to Guntur and I've started a small tiffin centre. Have you retired yet?",
  },
  seo: {
    title: "Sharing Life News in English for Telugu Speakers",
    description:
      "Say I've moved to Guntur, I've retired and Have you retired yet? Simple lessons for Telugu speakers on the present perfect for news.",
  },
  pattern: [
    { text: "I", role: "who" },
    { text: "have moved", role: "action" },
    { text: "to Guntur.", role: "what" },
  ],
  core: [
    { en: "I've moved to Guntur.", te: "నేను గుంటూరుకి మారిపోయాను.", extra: ["in"] },
    { en: "Have you retired yet?", te: "మీరు రిటైర్ అయిపోయారా?", extra: ["Did"] },
    { en: "I retired two years ago.", te: "రెండేళ్ళ క్రితం రిటైర్ అయ్యాను.", extra: ["have"] },
    {
      en: "I've moved to Guntur and I've started a small tiffin centre.",
      te: "గుంటూరుకి మారిపోయాను, ఒక చిన్న టిఫిన్ సెంటర్ కూడా పెట్టాను.",
      extra: ["start"],
    },
    { en: "My brother has bought a flat in Hyderabad.", te: "మా తమ్ముడు హైదరాబాద్‌లో ఒక ఫ్లాట్ కొన్నారు.", extra: ["have"] },
    { en: "Mohan has sold his old scooter.", te: "మోహన్ గారు ఆయన పాత స్కూటర్ అమ్మేశారు.", extra: ["sell"] },
    { en: "Have you heard? Ramesh has moved to Pune.", te: "విన్నారా? రమేష్ గారు పుణెకి మారిపోయారు.", extra: ["Did"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Think of two pieces of news from your life this year. Say each one aloud with I've: I've joined, I've moved, I've started.",
    te: "ఈ ఏడాది మీ జీవితంలో రెండు విశేషాలు గుర్తు చేసుకోండి. ఒక్కోదాన్ని I've తో గట్టిగా చెప్పండి: I've joined, I've moved, I've started.",
  },
  words: [
    { en: "lose touch", te: "కాంటాక్ట్ పోవడం, సంబంధం తెగిపోవడం" },
    { en: "after all these years", te: "ఇన్నేళ్ళ తర్వాత" },
    { en: "big change", te: "పెద్ద మార్పు" },
    { en: "take up", te: "(కొత్త అలవాటు, పని) మొదలుపెట్టడం" },
    { en: "fresh start", te: "కొత్త ప్రారంభం" },
  ],
  grammar: ["present-perfect", "past-simple"],
  topics: ["people", "phone"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "News about your life", te: "మీ జీవితంలో కొత్త విశేషాలు" },
      body: {
        en: "For news that is still true now, use have or has with a done word: I've moved, I've retired. Don't add a time like ago or last year.",
        te: "ఇప్పటికీ నిజమైన విశేషాలకి have, has తో moved, retired లాంటి మాట: I've moved, I've retired. ago, last year లాంటి టైమ్ మాటలు చేర్చకండి.",
      },
      bridge: {
        te: ["నేను", "గుంటూరుకి", "మారిపోయాను"],
        en: [
          { text: "I", role: "who" },
          { text: "have moved", role: "action" },
          { text: "to Guntur.", role: "what" },
        ],
      },
      examples: [
        { en: "I've moved to Guntur.", te: "నేను గుంటూరుకి మారిపోయాను." },
        { en: "Have you retired yet?", te: "మీరు రిటైర్ అయిపోయారా?" },
        { en: "I've moved to Guntur and I've started a small tiffin centre.", te: "గుంటూరుకి మారిపోయాను, ఒక చిన్న టిఫిన్ సెంటర్ కూడా పెట్టాను." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "I've moved or I moved?", te: "I've moved ఆ, I moved ఆ?" },
      items: [
        {
          form: "I've moved …",
          useFor: { en: "News; you don't say when.", te: "కొత్త విశేషం; ఎప్పుడో చెప్పట్లేదు." },
          example: { en: "I've moved to Guntur.", te: "నేను గుంటూరుకి మారిపోయాను." },
        },
        {
          form: "I retired … two years ago",
          useFor: { en: "You say when: ago, last year, in 2019.", te: "ఎప్పుడో చెప్తే: ago, last year, in 2019." },
          example: { en: "I retired two years ago.", te: "రెండేళ్ళ క్రితం రిటైర్ అయ్యాను." },
        },
        {
          form: "Have you … yet?",
          useFor: { en: "Ask if something has happened by now.", te: "ఇప్పటికి జరిగిందా అని అడగడానికి." },
          example: { en: "Have you retired yet?", te: "మీరు రిటైర్ అయిపోయారా?" },
        },
        {
          form: "He has bought …",
          useFor: { en: "One person: has, not have.", te: "ఒక్కరైతే has, have కాదు." },
          example: { en: "My brother has bought a flat in Hyderabad.", te: "మా తమ్ముడు హైదరాబాద్‌లో ఒక ఫ్లాట్ కొన్నారు." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "indian-english",
      wrong: "Hello, myself Kiran from the Nellore office.",
      right: "Hello, this is Kiran from the Nellore office.",
      why: {
        en: "On the phone, English says This is with your name; myself never starts a sentence.",
        te: "ఫోన్‌లో మీ పేరు ముందు This is అంటారు; myself తో వాక్యం మొదలవదు.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      wrong: "I have retired two years ago.",
      right: "I retired two years ago.",
      why: {
        en: "Ago gives a finished time, so use the past form retired, with no have.",
        te: "ago ఉంటే అయిపోయిన సమయం; అందుకే have లేకుండా past form retired.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "preposition",
      prompt: {
        en: "You moved to Guntur last year. An old colleague asks for your news. Give it as news.",
        te: "మీరు పోయిన ఏడాది గుంటూరుకి మారారు. పాత సహోద్యోగి మీ విశేషాలు అడిగారు. దాన్ని ఒక విశేషంగా చెప్పండి.",
      },
      options: ["I've moved to Guntur.", "I am moved to Guntur.", "I've moved in Guntur."],
      answer: 0,
      why: {
        en: "News takes have with moved, and moving to a new town takes to, like Telugu -కి.",
        te: "విశేషానికి have తో moved; కొత్త ఊరికి మారితే to, తెలుగులో '-కి' లాగా.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      fixIt: "question",
      sentence: "___ you retired yet?",
      te: "మీరు రిటైర్ అయిపోయారా?",
      options: ["Have", "Did", "Do"],
      answer: 0,
      why: {
        en: "Yet asks about news up to now, and retired with ed goes with have.",
        te: "yet ఇప్పటి వరకు జరిగిందా అని అడుగుతుంది; ed ఉన్న retired, have తోనే వస్తుంది.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "article",
      prompt: {
        en: "You have opened a small tiffin centre in Guntur. Tell your old friend this news.",
        te: "మీరు గుంటూరులో ఒక చిన్న టిఫిన్ సెంటర్ పెట్టారు. ఈ విశేషం పాత స్నేహితులకి చెప్పండి.",
      },
      options: ["I've started a small tiffin centre.", "I've started small tiffin centre.", "I've start a small tiffin centre."],
      answer: 0,
      why: {
        en: "One centre needs a before it, and have takes the done word started.",
        te: "ఒక్క సెంటర్ కాబట్టి ముందు a కావాలి; have తర్వాత started అనే మాట వస్తుంది.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "he-she-s",
      sentence: "My brother have bought a flat in Hyderabad.",
      wrongIndex: 2,
      fix: "My brother has bought a flat in Hyderabad.",
      why: {
        en: "One person, like he or she, takes has; have is for I, you, we and they.",
        te: "ఒక్కరైతే (he, she లాగా) has; have అనేది I, you, we, they కి.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      situation: {
        en: "An old friend asks: Have you retired yet? You retired last year.",
        te: "పాత స్నేహితులు Have you retired yet? అని అడిగారు. మీరు పోయిన ఏడాది రిటైర్ అయ్యారు.",
      },
      expected: ["Yes, I retired last year.", "Yes, I have. I retired last year.", "Yes, I have."],
      options: ["Yes, I retired last year.", "Yes, I have retired last year.", "Yes, I am retire last year."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "be",
      situation: {
        en: "You began going to yoga classes this year. Share this news with your friend.",
        te: "ఈ ఏడాది మీరు యోగా క్లాసులకి వెళ్ళడం మొదలుపెట్టారు. ఈ విశేషం మీ స్నేహితులకి చెప్పండి.",
      },
      expected: ["I've taken up yoga.", "I've started yoga.", "I've started going to yoga classes."],
      options: ["I've taken up yoga.", "I've took up yoga.", "I taking up yoga."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "A call after ten years", te: "పదేళ్ళ తర్వాత ఫోన్" },
    scene: {
      en: "You found the number of Salma, an old colleague from the Nellore office. You call her after ten years.",
      te: "నెల్లూరు ఆఫీస్‌లో మీతో పనిచేసిన సల్మా గారి నంబర్ దొరికింది. పదేళ్ళ తర్వాత ఆవిడకి ఫోన్ చేశారు.",
    },
    partner: { en: "Salma (an old colleague)", te: "సల్మా (పాత సహోద్యోగి)" },
    skills: [
      { id: "news", label: { en: "Giving your news", te: "మీ విశేషాలు చెప్పడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Hello? Who is speaking, please?",
        te: "హలో? ఎవరు మాట్లాడుతున్నారండీ?",
        hint: { en: "Give your name, and say you worked with her in the Nellore office.", te: "మీ పేరు చెప్పి, నెల్లూరు ఆఫీస్‌లో ఆవిడతో కలిసి పనిచేశారని చెప్పండి." },
        replies: [
          { say: "Hello, this is Kiran. We worked together in the Nellore office.", good: true, skill: "polite" },
          { say: "Hello, myself Kiran. We worked together in the Nellore office.", good: false, skill: "polite", fixIt: "indian-english" },
        ],
      },
      {
        partner: "Oh, what a lovely surprise! After all these years! We lost touch when I left Nellore.",
        te: "ఓ, ఎంత మంచి సర్‌ప్రైజ్! ఇన్నేళ్ళ తర్వాత! నేను నెల్లూరు వదిలేశాక మనకి కాంటాక్ట్ పోయింది.",
        hint: { en: "Agree, and ask how she is these days.", te: "ఒప్పుకుని, ఈ మధ్య ఆవిడ ఎలా ఉన్నారో అడగండి." },
        replies: [
          { say: "Yes, ten years! How are you these days?", good: true, skill: "polite" },
          { say: "Yes, ten years! How you are these days?", good: false, skill: "polite", fixIt: "question" },
        ],
      },
      {
        partner: "I'm fine. I've retired, and I've moved to Hyderabad. And you?",
        te: "బాగున్నాను. రిటైర్ అయ్యాను, హైదరాబాద్‌కి మారిపోయాను. మరి మీరు?",
        hint: { en: "Give your news: a new town and a new business.", te: "మీ విశేషాలు చెప్పండి: కొత్త ఊరు, కొత్త వ్యాపారం." },
        replies: [
          { say: "I've moved to Guntur and I've started a small tiffin centre.", good: true, skill: "news" },
          { say: "I've moved to Guntur and I've started small tiffin centre.", good: false, skill: "news", fixIt: "article" },
          {
            say: "Hyderabad? Too much traffic. I could never live there.",
            good: false,
            skill: "polite",
            react: { en: "Well, I like it here! My sister lives nearby.", te: "అదేంటండీ, నాకు ఇక్కడ బాగుంది! మా చెల్లెలు దగ్గర్లోనే ఉంటారు." },
          },
        ],
      },
      {
        partner: "That's a big change! A fresh start! I must come and taste your pesarattu.",
        te: "అది పెద్ద మార్పే! కొత్త ప్రారంభం! మీ పెసరట్టు రుచి చూడటానికి తప్పకుండా వస్తాను.",
        hint: { en: "Invite her warmly, and agree to stay in contact.", te: "ఆవిడని ఆప్యాయంగా ఇంటికి పిలిచి, టచ్‌లో ఉందామని చెప్పండి." },
        replies: [
          { say: "Please come any time! Let's keep in touch.", good: true, skill: "polite" },
          { say: "Please come any time! Let's keep touch.", good: false, skill: "polite", fixIt: "preposition" },
        ],
      },
    ],
  },
};
