import type { Lesson } from "../../types";

/** Week 95, Day 2 (CURRICULUM §6): opinions with reasons — In my view, the new bus route is a good idea. The way I see it, the town needs more parks, not more malls. */
export const day: Lesson = {
  id: "news-society-in-my-view",
  kind: "lesson",
  title: { en: "In My View", te: "నా ఉద్దేశంలో" },
  subtitle: "In my view, … The way I see it, … That's why …",
  summary: {
    en: "Give your view on local news, with a reason: In my view, the new bus route is a good idea. The way I see it, the town needs more parks, not more malls.",
    te: "ఊరి వార్తల మీద మీ అభిప్రాయం కారణంతో చెప్పండి: In my view, the new bus route is a good idea. The way I see it, the town needs more parks, not more malls.",
  },
  seo: {
    title: "Giving Your View in English for Telugu Speakers",
    description:
      "Say In my view … and The way I see it … and give a reason with because or that's why. Simple spoken English lessons for Telugu speakers.",
  },
  pattern: [
    { text: "In my view,", role: "what" },
    { text: "the new bus route", role: "who" },
    { text: "is", role: "action" },
    { text: "a good idea", role: "what" },
  ],
  core: [
    { en: "In my view, the new bus route is a good idea.", te: "నా ఉద్దేశంలో, కొత్త బస్ రూట్ మంచి ఆలోచన.", extra: ["On"] },
    { en: "The way I see it, the town needs more parks, not more malls.", te: "నాకు అనిపించేదేంటంటే, ఊరికి కావాల్సింది ఇంకొన్ని పార్కులు, ఇంకొన్ని మాల్స్ కాదు.", extra: ["need"] },
    { en: "It's a good idea, because many people need it.", te: "ఇది మంచి ఆలోచన, ఎందుకంటే చాలామందికి ఇది అవసరం.", extra: ["so"] },
    { en: "That's why I think the library should open on Sundays.", te: "అందుకే లైబ్రరీ ఆదివారాలు తెరవాలని నా అభిప్రాయం.", extra: ["in"] },
    { en: "In my view, the reading room should stay quiet.", te: "నా ఉద్దేశంలో, రీడింగ్ రూమ్ నిశ్శబ్దంగా ఉండాలి.", extra: ["staying"] },
    { en: "The way I see it, phones should be on silent in the library.", te: "నాకు అనిపించేదేంటంటే, లైబ్రరీలో ఫోన్లు silent లో ఉండాలి.", extra: ["silence"] },
    { en: "I may be wrong, but I feel the new rule is fair.", te: "నేను పొరపడొచ్చు, కానీ కొత్త rule న్యాయంగానే ఉందని నాకు అనిపిస్తోంది.", extra: ["feeling"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Think of one change in your town. Say your view aloud with In my view, and add a reason with because.",
    te: "మీ ఊరిలో వచ్చిన ఒక మార్పు గుర్తు చేసుకోండి. In my view తో మీ అభిప్రాయం గట్టిగా చెప్పి, because తో ఒక కారణం చేర్చండి.",
  },
  words: [
    { en: "in my view", te: "నా ఉద్దేశంలో, నా అభిప్రాయంలో" },
    { en: "the way I see it", te: "నాకు అనిపించేదేంటంటే" },
    { en: "bus route", te: "బస్సు వెళ్ళే దారి, బస్ రూట్" },
    { en: "reading room", te: "చదువుకునే గది (లైబ్రరీలో)" },
    { en: "mall", te: "మాల్ (పెద్ద షాపింగ్ భవనం)" },
  ],
  grammar: ["connectors", "should-must-have-to", "present-simple"],
  topics: ["people", "neighbours", "offices"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Your view, then the reason", te: "మీ అభిప్రాయం, తర్వాత కారణం" },
      body: {
        en: "Start with In my view or The way I see it. Then give a reason with because, or start the next sentence with That's why.",
        te: "In my view లేదా The way I see it తో మొదలుపెట్టండి. తర్వాత because తో కారణం చెప్పండి, లేదా తర్వాతి వాక్యాన్ని That's why తో మొదలుపెట్టండి.",
      },
      bridge: {
        te: ["నా ఉద్దేశంలో,", "కొత్త బస్ రూట్", "మంచి ఆలోచన"],
        en: [
          { text: "In my view,", role: "what" },
          { text: "the new bus route", role: "who" },
          { text: "is", role: "action" },
          { text: "a good idea", role: "what" },
        ],
      },
      examples: [
        { en: "In my view, the new bus route is a good idea.", te: "నా ఉద్దేశంలో, కొత్త బస్ రూట్ మంచి ఆలోచన." },
        { en: "The way I see it, the town needs more parks, not more malls.", te: "నాకు అనిపించేదేంటంటే, ఊరికి కావాల్సింది ఇంకొన్ని పార్కులు, ఇంకొన్ని మాల్స్ కాదు." },
        { en: "It's a good idea, because many people need it.", te: "ఇది మంచి ఆలోచన, ఎందుకంటే చాలామందికి ఇది అవసరం." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Which one?", te: "ఏది ఎప్పుడు?" },
      items: [
        {
          form: "In my view, …",
          useFor: { en: "A calm, polite way to give your opinion.", te: "మీ అభిప్రాయాన్ని నెమ్మదిగా, మర్యాదగా చెప్పడానికి." },
          example: { en: "In my view, the reading room should stay quiet.", te: "నా ఉద్దేశంలో, రీడింగ్ రూమ్ నిశ్శబ్దంగా ఉండాలి." },
        },
        {
          form: "The way I see it, …",
          useFor: { en: "When your view is a little different from others.", te: "మీ అభిప్రాయం ఇతరులకంటే కొంచెం వేరుగా ఉన్నప్పుడు." },
          example: { en: "The way I see it, phones should be on silent in the library.", te: "నాకు అనిపించేదేంటంటే, లైబ్రరీలో ఫోన్లు silent లో ఉండాలి." },
        },
        {
          form: "…, because …",
          useFor: { en: "The view first, then the reason in the same sentence.", te: "ముందు అభిప్రాయం, అదే వాక్యంలో తర్వాత కారణం." },
          example: { en: "It's a good idea, because many people need it.", te: "ఇది మంచి ఆలోచన, ఎందుకంటే చాలామందికి ఇది అవసరం." },
        },
        {
          form: "That's why …",
          useFor: { en: "The reason first; then That's why and your view.", te: "ముందు కారణం; తర్వాత That's why తో మీ అభిప్రాయం." },
          example: {
            en: "Many elders read there in the evening. That's why it should stay open till eight.",
            te: "సాయంత్రం చాలామంది పెద్దవాళ్ళు అక్కడ చదువుకుంటారు. అందుకే ఎనిమిది వరకు తెరిచి ఉంచాలి.",
          },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "indian-english",
      wrong: "According to me, the new rule is good.",
      right: "In my view, the new rule is good.",
      why: {
        en: "According to is for news and for other people; for your own opinion, say In my view or I think.",
        te: "According to వార్తలకి, ఇతరుల మాటలకి; మీ సొంత అభిప్రాయానికి In my view లేదా I think అనండి.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "state-ing",
      wrong: "I am thinking the bus route is a good idea.",
      right: "I think the bus route is a good idea.",
      why: {
        en: "Think for an opinion is a state, so it takes no -ing; Telugu అనుకుంటున్నాను makes us add it.",
        te: "అభిప్రాయం చెప్పే think ఒక స్థితి, దానికి -ing రాదు; తెలుగు 'అనుకుంటున్నాను' వల్ల -ing చేర్చేస్తాం.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "he-she-s",
      prompt: {
        en: "A friend asks about the new bus route. Say you like it, and give a reason.",
        te: "కొత్త బస్ రూట్ గురించి స్నేహితులు అడిగారు. మీకు నచ్చిందని చెప్పి, ఒక కారణం చెప్పండి.",
      },
      options: [
        "In my view, it's useful, because it goes to the hospital.",
        "In my view, it's useful, because it go to the hospital.",
        "In my view, it's useful, so it goes to the hospital.",
      ],
      answer: 0,
      why: {
        en: "Because brings in the reason, and one route, like it, takes goes with s.",
        te: "because తర్వాత కారణం వస్తుంది; ఒక్క రూట్ (it లాగా), అందుకే goes, s తో.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "Most readers come after work. ___ the reading room should close at nine.",
      te: "చాలామంది పని అయ్యాక వస్తారు. అందుకే రీడింగ్ రూమ్ తొమ్మిదింటికి మూయాలి.",
      options: ["That's why", "Because", "According to"],
      answer: 0,
      why: {
        en: "The reason came first, so the view starts with That's why; because would go before a reason.",
        te: "కారణం ముందే చెప్పాం, అందుకే అభిప్రాయం That's why తో మొదలవుతుంది; because అయితే కారణానికి ముందు వస్తుంది.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "article",
      prompt: {
        en: "A neighbour says the town needs a new mall. You think a park is better. Say so politely.",
        te: "ఊరికి కొత్త మాల్ కావాలని పక్కింటివారు అంటున్నారు. పార్క్ మంచిదని మీకు అనిపిస్తోంది. మర్యాదగా చెప్పండి.",
      },
      options: [
        "The way I see it, the town needs a park more than a mall.",
        "The way I see it, the town needs park more than mall.",
        "You are wrong. Nobody here needs a mall.",
      ],
      answer: 0,
      why: {
        en: "Give your view calmly, and put a before one park or one mall; Telugu has no word for a.",
        te: "మీ అభిప్రాయం నెమ్మదిగా చెప్పండి; ఒక పార్క్, ఒక మాల్ ముందు a కావాలి; తెలుగులో a లాంటి పదం లేదు.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "preposition",
      sentence: "We discussed about the new rule at the library.",
      wrongIndex: 2,
      fix: "We discussed the new rule at the library.",
      why: {
        en: "Discuss means talk about, so it never takes about after it, even in the past.",
        te: "discuss అంటేనే 'గురించి మాట్లాడటం', అందుకే గతంలో కూడా దాని తర్వాత about రాదు.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "state-ing",
      situation: {
        en: "Your friend asks: What do you think about the new bus route? You like it. Give your view.",
        te: "మీ స్నేహితులు What do you think about the new bus route? అని అడిగారు. మీకు నచ్చింది. మీ అభిప్రాయం చెప్పండి.",
      },
      expected: ["In my view, it's a good idea.", "I think it's a good idea.", "In my view, the new bus route is a good idea."],
      options: ["In my view, it's a good idea.", "I am thinking it's a good idea.", "According to me, it's a good idea."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "he-she-s",
      situation: {
        en: "At a colony meeting, someone wants a new mall. Say the town needs more parks, starting with The way I see it.",
        te: "కాలనీ మీటింగ్‌లో ఒకరు కొత్త మాల్ కావాలంటున్నారు. The way I see it తో మొదలుపెట్టి, ఊరికి ఇంకా పార్కులు కావాలని చెప్పండి.",
      },
      expected: [
        "The way I see it, the town needs more parks, not more malls.",
        "The way I see it, the town needs more parks.",
        "The way I see it, we need more parks, not malls.",
      ],
      options: [
        "The way I see it, the town needs more parks, not more malls.",
        "The way I see it, the town need more parks, not more malls.",
        "The way I see, the town needs more parks, not more malls.",
      ],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "A new rule in the reading room", te: "రీడింగ్ రూమ్‌లో కొత్త rule" },
    scene: {
      en: "A new notice at the library says each reader may keep a newspaper for only twenty minutes. Geetha, another reader, comes to talk about it.",
      te: "ఒక్కొక్కరు పేపర్‌ని ఇరవై నిమిషాలే ఉంచుకోవాలని లైబ్రరీలో కొత్త notice పెట్టారు. ఇంకో రీడర్ గీత గారు దాని గురించి మాట్లాడటానికి వచ్చారు.",
    },
    partner: { en: "Geetha (another reader)", te: "గీత (ఇంకో రీడర్)" },
    skills: [
      { id: "view", label: { en: "Giving your view", te: "అభిప్రాయం చెప్పడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Good morning. Have you seen the new notice? Only twenty minutes for each newspaper!",
        te: "గుడ్ మార్నింగ్. కొత్త notice చూశారా? ఒక్కో పేపర్‌కి ఇరవై నిమిషాలే!",
        hint: { en: "Say yes, and give your view of the rule politely.", te: "చూశానని చెప్పి, ఆ rule మీద మీ అభిప్రాయం మర్యాదగా చెప్పండి." },
        replies: [
          { say: "Yes, I saw it. In my view, it's a fair rule.", good: true, skill: "view" },
          { say: "Yes, I saw it. According to me, it's a fair rule.", good: false, skill: "view", fixIt: "indian-english" },
        ],
      },
      {
        partner: "Really? Why do you think so?",
        te: "అవునా? మీకు ఎందుకు అలా అనిపిస్తోంది?",
        hint: { en: "Give a reason: many readers want the same paper in the morning.", te: "కారణం చెప్పండి: పొద్దున చాలామంది అదే పేపర్ కోసం చూస్తుంటారు." },
        replies: [
          { say: "Because many people wait for the same paper every morning.", good: true, skill: "view" },
          {
            say: "Why should I explain everything to you?",
            good: false,
            skill: "polite",
            react: { en: "Sorry, I only wanted to understand your view.", te: "సారీ అండీ, మీ అభిప్రాయం తెలుసుకోవాలనే అడిగాను." },
          },
        ],
      },
      {
        partner: "That's true. But I read slowly. Twenty minutes is too short for me.",
        te: "నిజమే. కానీ నేను మెల్లగా చదువుతాను. నాకు ఇరవై నిమిషాలు చాలా తక్కువ.",
        hint: { en: "Show you understand her, and suggest asking the librarian for half an hour.", te: "ఆవిడ మాట అర్థమైందని చూపించి, అరగంట ఇవ్వమని లైబ్రేరియన్‌ని అడుగుదామని చెప్పండి." },
        replies: [
          { say: "I see your point. Let's ask the librarian for thirty minutes.", good: true, skill: "view" },
          { say: "I see your point. Let's ask to the librarian for thirty minutes.", good: false, skill: "view", fixIt: "preposition" },
        ],
      },
      {
        partner: "Good idea. The way I see it, half an hour is fair for everyone.",
        te: "మంచి ఆలోచన. నాకు అనిపించేదేంటంటే, అరగంట అందరికీ న్యాయంగా ఉంటుంది.",
        hint: { en: "Agree with her, and say you can both go to the librarian now.", te: "ఆవిడతో ఒప్పుకుని, ఇద్దరూ ఇప్పుడే లైబ్రేరియన్ దగ్గరికి వెళ్దామని చెప్పండి." },
        replies: [
          { say: "I agree. Let's go and talk to her now.", good: true, skill: "polite" },
          { say: "I am agreeing. Let's go and talk to her now.", good: false, skill: "polite", fixIt: "state-ing" },
        ],
      },
    ],
  },
};
