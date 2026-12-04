import type { Lesson } from "../../types";

/** Week 81, Day 5 (CURRICULUM §6): present simple, continuous and perfect together in a long catch-up; keeping it going — I've been keeping busy, and I go to yoga three days a week now. What about you? */
export const day: Lesson = {
  id: "old-friend-whats-new-with-you",
  kind: "lesson",
  title: { en: "So, What's New with You?", te: "మీ విశేషాలేంటి?" },
  subtitle: "Really? What about you? Are you still …?",
  summary: {
    en: "Keep a long catch-up going: I've been keeping busy, and I go to yoga three days a week now. What about you? Are you still with the bank?",
    te: "పెద్ద కబుర్లు ఆగకుండా సాగించండి: I've been keeping busy, and I go to yoga three days a week now. What about you? Are you still with the bank?",
  },
  seo: {
    title: "Catching Up With an Old Friend in English for Telugu Speakers",
    description:
      "Ask What have you been up to? and keep the talk going with Really? and What about you? Simple lessons for Telugu speakers.",
  },
  pattern: [
    { text: "What", role: "what" },
    { text: "have you been", role: "action" },
    { text: "up to?", role: "action" },
  ],
  core: [
    { en: "What have you been up to?", te: "ఇన్నాళ్ళుగా ఏం చేస్తున్నారు? ఏంటి సంగతులు?", extra: ["did"] },
    { en: "Really? What about you?", te: "అవునా? మరి మీ సంగతి?", extra: ["your"] },
    { en: "Are you still with the bank?", te: "మీరు ఇంకా బ్యాంక్‌లోనే పనిచేస్తున్నారా?", extra: ["Do"] },
    {
      en: "I've been keeping busy, and I go to yoga three days a week now.",
      te: "బిజీగానే ఉంటున్నాను; ఇప్పుడు వారానికి మూడు రోజులు యోగాకి వెళ్తున్నాను.",
      extra: ["going"],
    },
    { en: "My cousin has opened a sweet shop in Rajahmundry.", te: "మా కజిన్ రాజమండ్రిలో ఒక స్వీట్ షాప్ పెట్టారు.", extra: ["have"] },
    { en: "That's good to hear. Is he enjoying it?", te: "విని సంతోషంగా ఉంది. ఆయనకి అది నచ్చుతోందా?", extra: ["Does"] },
    { en: "We've been meeting every Sunday since we retired.", te: "రిటైర్ అయినప్పటి నుంచి మేము ప్రతి ఆదివారం కలుస్తున్నాం.", extra: ["from"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Ask a neighbour or friend: What have you been up to? After their answer, say Really? and then What about you? if they ask.",
    te: "పక్కింటివారిని గానీ స్నేహితులని గానీ What have you been up to? అని అడగండి. వాళ్ళు చెప్పాక Really? అనండి; వాళ్ళు అడిగితే మీ సంగతి చెప్పండి.",
  },
  words: [
    { en: "What about you?", te: "మరి మీ సంగతి? మీరు?" },
    { en: "been up to", te: "(ఈ మధ్య) ఏం చేస్తున్నారు" },
    { en: "busy with", te: "(దేనితోనో) బిజీగా ఉండటం" },
    { en: "same as ever", te: "ఎప్పటిలాగే" },
    { en: "good to hear", te: "విని సంతోషంగా ఉంది" },
  ],
  grammar: ["present-perfect-continuous", "present-perfect", "present-simple", "present-continuous"],
  topics: ["people", "food", "feelings"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Three forms in one chat", te: "ఒకే కబుర్లలో మూడు forms" },
      body: {
        en: "A good catch-up mixes them: I go (every week), I'm learning (these days), I've been keeping busy (from then until now). Then ask back: What about you?",
        te: "మంచి కబుర్లలో ఇవి కలిసి వస్తాయి: I go (ప్రతి వారం), I'm learning (ఈ మధ్య), I've been keeping busy (అప్పటి నుంచి ఇప్పటి వరకు). తర్వాత తిరిగి అడగండి: What about you?",
      },
      bridge: {
        te: ["ఇన్నాళ్ళుగా", "ఏం", "చేస్తున్నారు?"],
        en: [
          { text: "What", role: "what" },
          { text: "have you been", role: "action" },
          { text: "up to?", role: "action" },
        ],
      },
      examples: [
        { en: "What have you been up to?", te: "ఇన్నాళ్ళుగా ఏం చేస్తున్నారు? ఏంటి సంగతులు?" },
        { en: "I've been keeping busy, and I go to yoga three days a week now.", te: "బిజీగానే ఉంటున్నాను; ఇప్పుడు వారానికి మూడు రోజులు యోగాకి వెళ్తున్నాను." },
        { en: "Are you still with the bank?", te: "మీరు ఇంకా బ్యాంక్‌లోనే పనిచేస్తున్నారా?" },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Keeping the talk going", te: "మాటలు ఆగకుండా సాగించడం" },
      items: [
        {
          form: "What have you been up to?",
          useFor: { en: "Ask about everything since you last met.", te: "చివరిసారి కలిసినప్పటి నుంచి జరిగినదంతా అడగడానికి." },
          example: { en: "What have you been up to?", te: "ఇన్నాళ్ళుగా ఏం చేస్తున్నారు? ఏంటి సంగతులు?" },
        },
        {
          form: "Really? / That's good to hear.",
          useFor: { en: "Show interest in their news.", te: "వాళ్ళ విశేషాల మీద ఆసక్తి చూపించడానికి." },
          example: { en: "That's good to hear. Is he enjoying it?", te: "విని సంతోషంగా ఉంది. ఆయనకి అది నచ్చుతోందా?" },
        },
        {
          form: "What about you?",
          useFor: { en: "Pass the talk back after your news.", te: "మీ విశేషం చెప్పాక, మాటని వాళ్ళకి ఇవ్వడానికి." },
          example: { en: "Really? What about you?", te: "అవునా? మరి మీ సంగతి?" },
        },
        {
          form: "Are you still …?",
          useFor: { en: "Check if old news is still true.", te: "పాత విషయం ఇంకా నిజమేనా అని అడగడానికి." },
          example: { en: "Are you still with the bank?", te: "మీరు ఇంకా బ్యాంక్‌లోనే పనిచేస్తున్నారా?" },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "indian-english",
      wrong: "I was out of station, so I missed the reunion.",
      right: "I was out of town, so I missed the reunion.",
      why: {
        en: "Out of station is Indian office English; people elsewhere say out of town or away.",
        te: "out of station మన ఆఫీసుల ఇంగ్లీష్; బయటివాళ్ళు out of town లేదా away అంటారు.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "he-she-s",
      wrong: "My cousin run a sweet shop in Rajahmundry.",
      right: "My cousin runs a sweet shop in Rajahmundry.",
      why: {
        en: "One person needs s on the verb. Telugu verbs don't change like that, so the s is easy to forget.",
        te: "ఒక్కరైతే verb కి s కావాలి. తెలుగులో verb అలా మారదు, అందుకే s మర్చిపోతాం.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "be",
      prompt: {
        en: "Your friend says: I've retired, and I'm learning to play the veena. Show interest and ask more.",
        te: "మీ స్నేహితులు I've retired, and I'm learning to play the veena అన్నారు. ఆసక్తి చూపించి, ఇంకా అడగండి.",
      },
      options: ["Really? Are you enjoying it?", "Really? You enjoying it?", "Really? Do you enjoying it?"],
      answer: 0,
      why: {
        en: "A question with -ing needs are before you, and do never goes with -ing.",
        te: "-ing ప్రశ్నలో you ముందు are కావాలి; -ing తో do ఎప్పుడూ రాదు.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      fixIt: "duration",
      sentence: "We ___ friends since our school days.",
      te: "స్కూల్ రోజుల నుంచి మనం స్నేహితులం.",
      options: ["have been", "are", "were"],
      answer: 0,
      why: {
        en: "Since joins the past to now, so English needs have been; Telugu స్నేహితులం shows no time.",
        te: "since గతాన్ని ఇప్పటితో కలుపుతుంది, అందుకే have been; తెలుగు 'స్నేహితులం' లో కాలం కనిపించదు.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "article",
      prompt: {
        en: "Give your friend some news: your cousin has opened a sweet shop in Rajahmundry.",
        te: "మీ స్నేహితులకి ఒక విశేషం చెప్పండి: మీ కజిన్ రాజమండ్రిలో స్వీట్ షాప్ పెట్టారు.",
      },
      options: [
        "My cousin has opened a sweet shop in Rajahmundry.",
        "My cousin has opened sweet shop in Rajahmundry.",
        "My cousin have opened a sweet shop in Rajahmundry.",
      ],
      answer: 0,
      why: {
        en: "One shop needs a before it, and one cousin takes has, not have.",
        te: "ఒక్క షాప్ కాబట్టి a; ఒక్క కజిన్ కాబట్టి has, have కాదు.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "state-ing",
      sentence: "I am having two brothers and one sister.",
      wrongIndex: 2,
      fix: "I have two brothers and one sister.",
      why: {
        en: "Have for people or things you have is a state, so drop am and -ing.",
        te: "మనకున్న మనుషులు, వస్తువుల గురించి have ఒక స్థితి; am, -ing తీసేయాలి.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "be",
      situation: {
        en: "Your old friend asks: Are you still in Guntur? You live in Vijayawada now.",
        te: "పాత స్నేహితులు Are you still in Guntur? అని అడిగారు. మీరు ఇప్పుడు విజయవాడలో ఉంటున్నారు.",
      },
      expected: ["No, I live in Vijayawada now.", "No, I'm in Vijayawada now.", "No, I've moved to Vijayawada."],
      options: ["No, I live in Vijayawada now.", "No, I living in Vijayawada now.", "No, I am live in Vijayawada now."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "question",
      situation: {
        en: "You have told Anitha your news. Now pass the talk back and ask about her life.",
        te: "మీ విశేషాలు అనిత గారికి చెప్పారు. ఇప్పుడు మాట ఆవిడకి ఇచ్చి, ఆవిడ సంగతులు అడగండి.",
      },
      expected: ["What about you? What have you been up to?", "What about you?", "And you? What's new with you?"],
      options: ["What about you? What have you been up to?", "What about you? What you have been up to?", "What about you? What have you been up?"],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Filter coffee with an old friend", te: "పాత స్నేహితురాలితో filter coffee" },
    scene: {
      en: "You are in a small coffee shop in Visakhapatnam with Anitha, an old friend. You haven't met for years.",
      te: "విశాఖపట్నంలో ఒక చిన్న కాఫీ షాప్‌లో పాత స్నేహితురాలు అనిత గారితో ఉన్నారు. మీరు కలిసి చాలా ఏళ్ళు అయింది.",
    },
    partner: { en: "Anitha (an old friend)", te: "అనిత (పాత స్నేహితురాలు)" },
    skills: [
      { id: "catchup", label: { en: "Catching up", te: "కబుర్లు చెప్పుకోవడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "You look the same as ever! This coffee is just like old times. So, what have you been up to?",
        te: "మీరు ఎప్పటిలాగే ఉన్నారు! ఈ కాఫీ అచ్చం పాత రోజుల్లో లాగే ఉంది. ఇంతకీ ఇన్నాళ్ళుగా ఏం చేస్తున్నారు?",
        hint: { en: "Say you have been keeping busy, and name one thing you do every week.", te: "బిజీగా ఉంటున్నారని చెప్పి, ప్రతి వారం చేసే ఒక పని చెప్పండి." },
        replies: [
          { say: "I've been keeping busy. I go to yoga three days a week now.", good: true, skill: "catchup" },
          { say: "I keeping busy. I go to yoga three days a week now.", good: false, skill: "catchup", fixIt: "be" },
        ],
      },
      {
        partner: "Yoga! That's wonderful.",
        te: "యోగా! చాలా బాగుంది.",
        hint: { en: "Pass the talk back to her, and check if she still works at the bank.", te: "మాట ఆవిడకి ఇచ్చి, ఇంకా బ్యాంక్‌లోనే పనిచేస్తున్నారా అని అడగండి." },
        replies: [
          { say: "What about you? Are you still with the bank?", good: true, skill: "catchup" },
          { say: "What about you? Do you still with the bank?", good: false, skill: "catchup", fixIt: "question" },
          {
            say: "Enough about me. Are you still at that boring bank?",
            good: false,
            skill: "polite",
            react: { en: "Boring? I liked my work there very much!", te: "బోరింగా? అక్కడ నా పని నాకు చాలా ఇష్టం!" },
          },
        ],
      },
      {
        partner: "No, I retired last year. These days I'm busy with Carnatic music classes!",
        te: "లేదండీ, పోయిన ఏడాది రిటైర్ అయ్యాను. ఈ మధ్య కర్ణాటక సంగీతం క్లాసులతో బిజీగా ఉన్నాను!",
        hint: { en: "Show interest, and ask how long she has been learning.", te: "ఆసక్తి చూపించి, ఎన్నాళ్ళుగా నేర్చుకుంటున్నారో అడగండి." },
        replies: [
          { say: "Really? How long have you been learning?", good: true, skill: "catchup" },
          { say: "Really? Since how long you are learning?", good: false, skill: "catchup", fixIt: "duration" },
        ],
      },
      {
        partner: "For six months. My teacher says I sing well! Shall we meet again next week?",
        te: "ఆరు నెలలుగా. నేను బాగా పాడుతున్నానని మా టీచర్ అంటారు! వచ్చే వారం మళ్ళీ కలుద్దామా?",
        hint: { en: "Agree happily, and say you were glad to hear her news.", te: "సంతోషంగా ఒప్పుకుని, ఆవిడ విశేషాలు విని సంతోషంగా ఉందని చెప్పండి." },
        replies: [
          { say: "Yes, let's! It was so good to hear your news.", good: true, skill: "polite" },
          { say: "Yes, let's! It was so good to hearing your news.", good: false, skill: "polite" },
        ],
      },
    ],
  },
};
