import type { Lesson } from "../../types";

/** Week 99, Day 1 (CURRICULUM §6): a superlative with the present perfect — Araku is the most beautiful place I've ever been to. */
export const day: Lesson = {
  id: "travel-best-trip-ive-ever-had",
  kind: "lesson",
  title: { en: "The Best Trip I've Ever Had", te: "ఇప్పటివరకు బెస్ట్ ట్రిప్" },
  subtitle: "the most beautiful place I've ever seen",
  summary: {
    en: "Learn to talk about the best trip of your life: Araku is the most beautiful place I've ever been to. That was the longest train journey I've ever taken.",
    te: "మీ జీవితంలో బెస్ట్ ట్రిప్ గురించి చెప్పడం నేర్చుకుందాం: Araku is the most beautiful place I've ever been to. That was the longest train journey I've ever taken.",
  },
  seo: {
    title: "The Best Trip I've Ever Had in English for Telugu Speakers",
    description:
      "Say Araku is the most beautiful place I've ever been to and It was the best trip I've ever had. Simple lessons for Telugu speakers.",
  },
  pattern: [
    { text: "Araku", role: "who" },
    { text: "is", role: "action" },
    { text: "the most beautiful place", role: "what" },
    { text: "I've ever been to.", role: "when" },
  ],
  core: [
    { en: "Araku is the most beautiful place I've ever been to.", te: "నేను ఇప్పటివరకు వెళ్ళిన చోట్లలో అరకు అన్నిటికంటే అందమైనది.", extra: ["more"] },
    { en: "That was the longest train journey I've ever taken.", te: "ఇప్పటివరకు నేను చేసిన వాటిలో అదే అన్నిటికంటే పెద్ద రైలు ప్రయాణం.", extra: ["took"] },
    { en: "It was the best trip I've ever had.", te: "ఇప్పటివరకు నేను చేసిన ట్రిప్పుల్లో అదే బెస్ట్.", extra: ["most"] },
    { en: "What's the most beautiful place you've ever seen?", te: "మీరు ఇప్పటివరకు చూసిన వాటిలో అన్నిటికంటే అందమైన చోటు ఏది?", extra: ["saw"] },
    { en: "The view from the train was breathtaking.", te: "రైలు నుంచి కనిపించిన దృశ్యం చూపు తిప్పుకోలేనంత అందంగా ఉంది.", extra: ["is"] },
    { en: "The train goes through many tunnels on the way to Araku.", te: "అరకు వెళ్ళే దారిలో రైలు చాలా సొరంగాల గుండా వెళ్తుంది.", extra: ["go"] },
    { en: "It's one of the most scenic hill stations in Andhra Pradesh.", te: "ఆంధ్రప్రదేశ్‌లో అందమైన hill stations లో ఇది ఒకటి.", extra: ["station"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Tell a neighbour the best place you've ever been to: Tirupati is the most peaceful place I've ever been to.",
    te: "మీరు ఇప్పటివరకు వెళ్ళిన వాటిలో బెస్ట్ చోటు ఏదో పక్కింటివాళ్ళకి చెప్పండి: Tirupati is the most peaceful place I've ever been to.",
  },
  words: [
    { en: "breathtaking", te: "చూపు తిప్పుకోలేనంత అందంగా" },
    { en: "scenic", te: "ప్రకృతి అందాలతో నిండిన" },
    { en: "hill station", te: "కొండల మీద చల్లగా ఉండే ఊరు, hill station" },
    { en: "tunnel", te: "సొరంగం" },
    { en: "waterfall", te: "జలపాతం" },
  ],
  grammar: ["comparatives-superlatives", "present-perfect"],
  topics: ["travel", "feelings", "people"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "The best … I've ever …", te: "ఇప్పటివరకు … అన్నిటికంటే" },
      body: {
        en: "Say the and -est or most, then I've ever and a word like seen, been or had. It means: the top one in my whole life so far.",
        te: "the తో -est లేదా most చెప్పి, తర్వాత I've ever, ఆ తర్వాత seen, been, had లాంటి పదం. అర్థం: నా జీవితంలో ఇప్పటివరకు అన్నిటికంటే.",
      },
      bridge: {
        te: ["నేను ఇప్పటివరకు వెళ్ళిన చోట్లలో", "అరకు", "అన్నిటికంటే అందమైనది"],
        en: [
          { text: "Araku", role: "who" },
          { text: "is", role: "action" },
          { text: "the most beautiful place", role: "what" },
          { text: "I've ever been to.", role: "when" },
        ],
      },
      examples: [
        { en: "Araku is the most beautiful place I've ever been to.", te: "నేను ఇప్పటివరకు వెళ్ళిన చోట్లలో అరకు అన్నిటికంటే అందమైనది." },
        { en: "That was the longest train journey I've ever taken.", te: "ఇప్పటివరకు నేను చేసిన వాటిలో అదే అన్నిటికంటే పెద్ద రైలు ప్రయాణం." },
        { en: "It was the best trip I've ever had.", te: "ఇప్పటివరకు నేను చేసిన ట్రిప్పుల్లో అదే బెస్ట్." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "-est, most or best?", te: "-est ఆ, most ఆ, best ఆ?" },
      items: [
        {
          form: "the long-est",
          useFor: { en: "Short words like long, cold and big add -est.", te: "long, cold, big లాంటి చిన్న పదాలకి -est చేరుతుంది." },
          example: { en: "That was the longest train journey I've ever taken.", te: "ఇప్పటివరకు నేను చేసిన వాటిలో అదే అన్నిటికంటే పెద్ద రైలు ప్రయాణం." },
        },
        {
          form: "the most beautiful",
          useFor: { en: "Long words like beautiful and scenic take most.", te: "beautiful, scenic లాంటి పెద్ద పదాలకి ముందు most వస్తుంది." },
          example: { en: "Araku is the most beautiful place I've ever been to.", te: "నేను ఇప్పటివరకు వెళ్ళిన చోట్లలో అరకు అన్నిటికంటే అందమైనది." },
        },
        {
          form: "the best, the worst",
          useFor: { en: "Good and bad change fully: best and worst.", te: "good, bad పూర్తిగా మారిపోతాయి: best, worst." },
          example: { en: "It was the best trip I've ever had.", te: "ఇప్పటివరకు నేను చేసిన ట్రిప్పుల్లో అదే బెస్ట్." },
        },
        {
          form: "one of the … + many",
          useFor: { en: "After one of the, the thing is always plural.", te: "one of the తర్వాత వచ్చే పదం ఎప్పుడూ బహువచనమే." },
          example: { en: "It's one of the most scenic hill stations in Andhra Pradesh.", te: "ఆంధ్రప్రదేశ్‌లో అందమైన hill stations లో ఇది ఒకటి." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "article",
      wrong: "Araku is most beautiful place I've ever been to.",
      right: "Araku is the most beautiful place I've ever been to.",
      why: {
        en: "Most and -est always need the before them; Telugu has no word like the, so we drop it.",
        te: "most, -est ముందు ఎప్పుడూ the ఉండాలి; తెలుగులో the లాంటి పదం లేదు కాబట్టి వదిలేస్తాం.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      wrong: "It was the most best trip I've ever had.",
      right: "It was the best trip I've ever had.",
      why: {
        en: "Best already means most good, so never put most before it.",
        te: "best అంటేనే 'అన్నిటికంటే మంచి'; దాని ముందు most రాదు.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "A fellow passenger asks about your trip to Lambasingi. It was colder than any place you have been to.",
        te: "లంబసింగి ట్రిప్ గురించి తోటి ప్రయాణికులు అడిగారు. మీరు వెళ్ళిన చోట్లన్నిటిలో అదే ఎక్కువ చలి.",
      },
      options: ["It's the coldest place I've ever been to.", "It's the most cold place I've ever been to.", "It's the coldest place I've ever went to."],
      answer: 0,
      why: {
        en: "Cold is a short word, so it takes -est, and after I've comes been, never went.",
        te: "cold చిన్న పదం, అందుకే -est; I've తర్వాత been వస్తుంది, went ఎప్పుడూ రాదు.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "It's the tallest waterfall I've ever ___.",
      te: "నేను ఇప్పటివరకు చూసిన వాటిలో అన్నిటికంటే ఎత్తైన జలపాతం ఇదే.",
      options: ["seen", "saw", "see"],
      answer: 0,
      why: {
        en: "After I've, use the third form of the verb: see, saw, seen.",
        te: "I've తర్వాత verb మూడో form వస్తుంది: see, saw, seen.",
      },
    },
    {
      id: "p3",
      type: "choose",
      prompt: {
        en: "Sita says: The Araku train is the most scenic ride I've ever taken. What does she mean?",
        te: "సీత గారు The Araku train is the most scenic ride I've ever taken అన్నారు. ఆవిడ ఉద్దేశం ఏంటి?",
      },
      options: [
        "No train ride she has taken is more beautiful.",
        "It is the fastest train she has ever taken.",
        "She is going to take that train next week.",
      ],
      answer: 0,
      why: {
        en: "The most scenic I've ever taken compares it with every ride in her life so far.",
        te: "the most scenic I've ever taken అంటే ఆవిడ జీవితంలో ఇప్పటివరకు చేసిన ప్రయాణాలన్నిటితో పోల్చడం.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "he-she-s",
      sentence: "The Araku train go through many tunnels.",
      wrongIndex: 3,
      fix: "The Araku train goes through many tunnels.",
      why: {
        en: "One train is like it, so the verb takes s, and go becomes goes.",
        te: "ఒక్క రైలు (it లాగా), అందుకే verb కి s చేరి go కాస్తా goes అవుతుంది.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "article",
      situation: {
        en: "Your neighbour asks about your trip to Srisailam. Say it was the best trip of your life so far.",
        te: "మీ శ్రీశైలం ట్రిప్ గురించి పక్కింటివాళ్ళు అడిగారు. మీ జీవితంలో ఇప్పటివరకు అదే బెస్ట్ ట్రిప్ అని చెప్పండి.",
      },
      expected: ["It was the best trip I've ever had.", "That was the best trip I've ever had.", "It was the best trip I've ever taken."],
      options: ["It was the best trip I've ever had.", "It was best trip I've ever had.", "It was the most best trip I've ever had."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "plural",
      situation: {
        en: "A visitor asks what Araku is like. Tell her it is among the most scenic hill stations in Andhra Pradesh.",
        te: "అరకు ఎలా ఉంటుందని ఒక visitor అడిగారు. ఆంధ్రప్రదేశ్‌లో అందమైన hill stations లో అది ఒకటి అని చెప్పండి.",
      },
      expected: [
        "It's one of the most scenic hill stations in Andhra Pradesh.",
        "Araku is one of the most scenic hill stations in Andhra Pradesh.",
        "It's one of the most beautiful hill stations here.",
      ],
      options: [
        "It's one of the most scenic hill stations in Andhra Pradesh.",
        "It's one of the most scenic hill station in Andhra Pradesh.",
        "It's one of most scenic hill stations in Andhra Pradesh.",
      ],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Trip talk on the Araku train", te: "అరకు రైల్లో ట్రిప్పుల కబుర్లు" },
    scene: {
      en: "You are on the morning train from Visakhapatnam to Araku. Krishna, the man in the next seat, starts a chat.",
      te: "మీరు విశాఖపట్నం నుంచి అరకు వెళ్ళే పొద్దుటి రైల్లో ఉన్నారు. పక్క సీట్లో ఉన్న కృష్ణ గారు మాట కలిపారు.",
    },
    partner: { en: "Krishna (a fellow passenger)", te: "కృష్ణ (తోటి ప్రయాణికులు)" },
    voice: "b",
    skills: [
      { id: "best", label: { en: "The best … I've ever …", te: "ఇప్పటివరకు అన్నిటికంటే" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Good morning! Are you going to Araku too?",
        te: "గుడ్ మార్నింగ్! మీరు కూడా అరకు వెళ్తున్నారా?",
        hint: { en: "Say yes, and that you have visited it once before.", te: "అవును అని చెప్పి, ఇంతకుముందు ఒకసారి వెళ్ళారని చెప్పండి." },
        replies: [
          { say: "Yes, I am. I've been there once before.", good: true, skill: "best" },
          { say: "Yes, I am. I've gone there once before.", good: false, skill: "best" },
        ],
      },
      {
        partner: "I've never been there. Is it really that beautiful?",
        te: "నేను ఎప్పుడూ వెళ్ళలేదు. నిజంగా అంత అందంగా ఉంటుందా?",
        hint: { en: "Say yes, and that no place in your life has been more beautiful.", te: "అవును అని చెప్పి, మీ జీవితంలో అంతకంటే అందమైన చోటు చూడలేదని చెప్పండి." },
        replies: [
          { say: "Yes! It's the most beautiful place I've ever been to.", good: true, skill: "best" },
          { say: "Yes! It's the beautifullest place I've ever been to.", good: false, skill: "best" },
          {
            say: "You've never been to Araku? That's strange!",
            good: false,
            skill: "polite",
            react: { en: "Well, not everyone gets the chance, you know.", te: "అందరికీ అవకాశం రాదు కదండీ." },
          },
        ],
      },
      {
        partner: "What did you like the most last time?",
        te: "పోయినసారి మీకు ఏది బాగా నచ్చింది?",
        hint: { en: "Say the view from the train, and that it passes through many tunnels.", te: "రైలు నుంచి కనిపించే దృశ్యం అని, అది చాలా సొరంగాల గుండా వెళ్తుందని చెప్పండి." },
        replies: [
          { say: "The view from the train. And it goes through so many tunnels!", good: true, skill: "best" },
          { say: "The view from the train. And it go through so many tunnels!", good: false, skill: "best", fixIt: "he-she-s" },
        ],
      },
      {
        partner: "I can't wait to see it. Thank you for telling me!",
        te: "ఎప్పుడెప్పుడు చూస్తానా అనిపిస్తోంది. చెప్పినందుకు థాంక్స్!",
        hint: { en: "Reply to his thanks, and wish him a good trip.", te: "ఆయన థాంక్స్‌కి జవాబు చెప్పి, ట్రిప్ బాగా జరగాలని కోరుకోండి." },
        replies: [
          { say: "You're welcome. Have a wonderful trip!", good: true, skill: "polite" },
          { say: "My pleasure. Enjoy the views!", good: true, skill: "polite" },
          { say: "You're welcome. Happy journey!", good: false, skill: "polite", fixIt: "indian-english" },
        ],
      },
    ],
  },
};
