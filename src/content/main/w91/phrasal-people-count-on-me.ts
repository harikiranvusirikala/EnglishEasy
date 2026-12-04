import type { Lesson } from "../../types";

/** Week 91, Day 5 (CURRICULUM §6): helping others — count on, bring up a topic, turn down, let down — You can count on me for Sunday. Can I bring something up at the meeting? */
export const day: Lesson = {
  id: "phrasal-people-count-on-me",
  kind: "lesson",
  title: { en: "You Can Count on Me", te: "నా మీద ఆధారపడొచ్చు" },
  subtitle: "count on, bring up, turn down, let down",
  summary: {
    en: "Offer help and speak up at a meeting: You can count on me for Sunday. Can I bring something up at the meeting?",
    te: "సాయం చేస్తానని చెప్పడం, మీటింగ్‌లో ఒక విషయం లేవనెత్తడం నేర్చుకుందాం: You can count on me for Sunday. Can I bring something up at the meeting?",
  },
  seo: {
    title: "Count On, Bring Up and Let Down in English for Telugu Speakers",
    description:
      "Say You can count on me for Sunday and Can I bring something up at the meeting? Simple lessons for Telugu speakers on helping others.",
  },
  pattern: [
    { text: "You", role: "who" },
    { text: "can count on", role: "action" },
    { text: "me", role: "what" },
    { text: "for Sunday", role: "when" },
  ],
  core: [
    { en: "You can count on me for Sunday.", te: "ఆదివారానికి మీరు నా మీద ఆధారపడొచ్చు.", extra: ["at"] },
    { en: "Can I bring something up at the meeting?", te: "మీటింగ్‌లో ఒక విషయం ప్రస్తావించొచ్చా?", extra: ["in"] },
    { en: "Please don't let us down on Sunday.", te: "ఆదివారం మమ్మల్ని నిరాశపరచకండి.", extra: ["leave"] },
    { en: "I had to turn down the invitation because of my knee.", te: "మోకాలి నొప్పి వల్ల ఆ పిలుపుని వద్దనాల్సి వచ్చింది.", extra: ["off"] },
    { en: "Everyone pitched in, and the library got two hundred books.", te: "అందరూ తలా ఒక చెయ్యి వేశారు, లైబ్రరీకి రెండు వందల పుస్తకాలు వచ్చాయి.", extra: ["pitch"] },
    { en: "I was brought up in Nellore, and I studied at this school.", te: "నేను నెల్లూరులో పెరిగాను, ఈ స్కూల్‌లోనే చదువుకున్నాను.", extra: ["grown"] },
    { en: "Venkat has never let us down, so we can count on him.", te: "వెంకట్ గారు ఎప్పుడూ మమ్మల్ని నిరాశపరచలేదు, అందుకే ఆయన మీద ఆధారపడొచ్చు.", extra: ["ever"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Offer a small help to a friend or neighbour today, and say it in English: You can count on me for Sunday.",
    te: "ఈ రోజు ఒక స్నేహితులకి గానీ పక్కింటివాళ్ళకి గానీ చిన్న సాయం చేస్తానని ఇంగ్లీష్‌లో చెప్పండి: You can count on me for Sunday.",
  },
  words: [
    { en: "count on", te: "ఆధారపడటం, భరోసా పెట్టుకోవడం" },
    { en: "bring up", te: "ఒక విషయం ప్రస్తావించడం" },
    { en: "let down", te: "నిరాశపరచడం, మాట తప్పడం" },
    { en: "pitch in", te: "తలా ఒక చెయ్యి వేయడం" },
    { en: "donate", te: "దానంగా ఇవ్వడం" },
  ],
  grammar: ["phrasal-verbs", "can-could", "passive-voice"],
  topics: ["people", "neighbours"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Count on, bring up, let down", te: "ఆధారపడటం, ప్రస్తావించడం, నిరాశపరచడం" },
      body: {
        en: "Count on someone means trust them to help. Bring up a topic means start talking about it. Let someone down means not do what you promised.",
        te: "count on అంటే సాయం చేస్తారని నమ్మడం; bring up అంటే ఒక విషయం మాట్లాడటం మొదలుపెట్టడం. let down అంటే మాట ఇచ్చి చేయకపోవడం.",
      },
      bridge: {
        te: ["ఆదివారానికి", "మీరు", "నా మీద", "ఆధారపడొచ్చు"],
        en: [
          { text: "You", role: "who" },
          { text: "can count on", role: "action" },
          { text: "me", role: "what" },
          { text: "for Sunday", role: "when" },
        ],
      },
      examples: [
        { en: "You can count on me for Sunday.", te: "ఆదివారానికి మీరు నా మీద ఆధారపడొచ్చు." },
        { en: "Can I bring something up at the meeting?", te: "మీటింగ్‌లో ఒక విషయం ప్రస్తావించొచ్చా?" },
        { en: "Please don't let us down on Sunday.", te: "ఆదివారం మమ్మల్ని నిరాశపరచకండి." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Helping, asking and saying no", te: "సాయం, అడగడం, వద్దనడం" },
      items: [
        {
          form: "count on",
          useFor: { en: "You trust someone to be there and help.", te: "ఒకరు వచ్చి సాయం చేస్తారని నమ్మడం." },
          example: { en: "Venkat has never let us down, so we can count on him.", te: "వెంకట్ గారు ఎప్పుడూ మమ్మల్ని నిరాశపరచలేదు, అందుకే ఆయన మీద ఆధారపడొచ్చు." },
        },
        {
          form: "bring up",
          useFor: {
            en: "Start a topic at a meeting. I was brought up in means I grew up there.",
            te: "మీటింగ్‌లో ఒక విషయం మొదలుపెట్టడం. I was brought up in అంటే అక్కడ పెరిగాను అని.",
          },
          example: { en: "I was brought up in Nellore, and I studied at this school.", te: "నేను నెల్లూరులో పెరిగాను, ఈ స్కూల్‌లోనే చదువుకున్నాను." },
        },
        {
          form: "turn down",
          useFor: { en: "Say no to an offer or an invitation.", te: "ఒక offer కి గానీ పిలుపుకి గానీ వద్దనడం." },
          example: { en: "I had to turn down the invitation because of my knee.", te: "మోకాలి నొప్పి వల్ల ఆ పిలుపుని వద్దనాల్సి వచ్చింది." },
        },
        {
          form: "let down",
          useFor: { en: "You don't keep a promise, and people feel sad.", te: "మాట నిలబెట్టుకోకపోతే, వాళ్ళకి బాధ కలుగుతుంది." },
          example: { en: "Please don't let us down on Sunday.", te: "ఆదివారం మమ్మల్ని నిరాశపరచకండి." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "negative-answer",
      wrong: "Can't you come on Sunday? Yes. (meaning I can't)",
      right: "Can't you come on Sunday? No, I can't. I'm sorry.",
      why: {
        en: "Telugu అవును agrees with the question. English answers the fact: if you can't come, say No.",
        te: "తెలుగు 'అవును' ప్రశ్నతో ఒప్పుకుంటుంది. ఇంగ్లీష్‌లో జరిగేదే చెప్పాలి: రాలేకపోతే No అనాలి.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "preposition",
      wrong: "You can count me for Sunday.",
      right: "You can count on me for Sunday.",
      why: {
        en: "Count on needs on, like Telugu మీద. Without on, count only means add up numbers.",
        te: "count on లో on తప్పనిసరి, తెలుగులో 'మీద' లాగా. on లేకపోతే count అంటే లెక్కపెట్టడం మాత్రమే.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "passage",
      kind: "notice",
      heading: "Book Drive for the Government School Library",
      lines: [
        "Dear residents,",
        "Our colony is holding a book drive for the government school in Gandhi Nagar.",
        "The school library has very few books for its students.",
        "Please donate storybooks and dictionaries in Telugu or English.",
        "The books must be clean and in good condition.",
        "Drop them at the community hall on Saturday and Sunday, from 9 am to 1 pm.",
        "We also need volunteers to sort and pack the books.",
        "If you can pitch in, please give your name to Salma in Block B.",
        "Thank you for your support.",
        "Residents' Welfare Association",
      ],
      questions: [
        {
          prompt: { en: "What does the colony want people to give?", te: "కాలనీ వాళ్ళు ఏం ఇవ్వమంటున్నారు?" },
          options: ["Clean books in good condition", "Money for new books", "Old clothes for the students"],
          answer: 0,
          why: {
            en: "The fourth and fifth lines ask for storybooks and dictionaries that are clean.",
            te: "నాలుగో, ఐదో లైన్లలో శుభ్రంగా ఉన్న కథల పుస్తకాలు, డిక్షనరీలు అడిగారు.",
          },
        },
        {
          prompt: { en: "Where should you take the books?", te: "పుస్తకాలు ఎక్కడికి తీసుకెళ్ళాలి?" },
          options: ["To the community hall", "To the school library", "To Block B"],
          answer: 0,
          why: {
            en: "The sixth line names the place and the weekend times for dropping them.",
            te: "ఆరో లైన్‌లో ఇవ్వాల్సిన చోటు, వారాంతం టైమ్ ఉన్నాయి.",
          },
        },
        {
          prompt: { en: "What should you do if you want to help sort the books?", te: "పుస్తకాలు సర్దడానికి సాయం చేయాలంటే ఏం చేయాలి?" },
          options: ["Give your name to Salma", "Call the school", "Go to the school on Monday"],
          answer: 0,
          why: {
            en: "The eighth line tells helpers which person to see and where she lives.",
            te: "సాయం చేసేవాళ్ళు ఎవరిని కలవాలో, ఆవిడ ఎక్కడ ఉంటారో ఎనిమిదో లైన్ చెప్తుంది.",
          },
        },
      ],
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "Venkat has never let us down, so we can count ___ him.",
      te: "వెంకట్ గారు ఎప్పుడూ మమ్మల్ని నిరాశపరచలేదు, అందుకే ఆయన మీద ఆధారపడొచ్చు.",
      options: ["on", "for", "with"],
      answer: 0,
      why: {
        en: "Count on means trust, and Telugu మీద becomes on here, not for or with.",
        te: "count on అంటే నమ్మడం; ఇక్కడ తెలుగు 'మీద' on అవుతుంది, for, with కాదు.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "be",
      prompt: {
        en: "Your friend asks if you are free on Sunday for the book drive. Say yes, and promise to help.",
        te: "ఆదివారం book drive కి మీరు ఖాళీగా ఉన్నారా అని మీ స్నేహితులు అడిగారు. అవును అని చెప్పి, సాయం చేస్తానని మాట ఇవ్వండి.",
      },
      options: ["Yes, I'm free. You can count on me.", "Yes, I free. You can count on me.", "Yes, I'm free. You can count me."],
      answer: 0,
      why: {
        en: "English needs am before free, and count needs on before the person you trust.",
        te: "free ముందు am కావాలి; నమ్మే మనిషి ముందు count తో పాటు on కావాలి.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "article",
      sentence: "Can I bring up a small problem at meeting?",
      wrongIndex: 8,
      fix: "Can I bring up a small problem at the meeting?",
      why: {
        en: "The meeting you both know takes the. Telugu has no word like the, so we drop it.",
        te: "ఇద్దరికీ తెలిసిన మీటింగ్ కాబట్టి the కావాలి. తెలుగులో the లాంటి పదం లేదు, అందుకే వదిలేస్తాం.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "negative-answer",
      situation: {
        en: "Salma asks: Can't you help on Saturday? You can't, because you have a doctor's appointment.",
        te: "సల్మా గారు Can't you help on Saturday? అని అడిగారు. మీకు డాక్టర్ అపాయింట్‌మెంట్ ఉంది, రాలేరు.",
      },
      expected: ["No, I can't. I have a doctor's appointment.", "No, I can't. Sorry.", "Sorry, I can't. I have an appointment."],
      options: ["No, I can't. I have a doctor's appointment.", "Yes, I can't. I have a doctor's appointment.", "No, I can. I have a doctor's appointment."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      situation: {
        en: "A friend asks you to sing at the school function, but your throat is sore. Say no politely.",
        te: "స్కూల్ function లో పాడమని ఒక స్నేహితులు అడిగారు, కానీ మీ గొంతు నొప్పిగా ఉంది. మర్యాదగా వద్దని చెప్పండి.",
      },
      expected: ["Sorry, I can't sing this time. My throat is sore.", "I'm sorry, my throat is sore. Maybe next time.", "Sorry, I'll have to say no this time."],
      options: ["Sorry, I can't sing this time. My throat is sore.", "Sorry, I can't to sing this time. My throat is sore.", "No. I won't sing. Ask someone else."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Help for the book drive", te: "book drive కి సాయం" },
    scene: {
      en: "Your colony is collecting books for the government school library. You visit your friend Fatima to ask for help.",
      te: "మీ కాలనీ వాళ్ళు ప్రభుత్వ స్కూల్ లైబ్రరీ కోసం పుస్తకాలు సేకరిస్తున్నారు. సాయం అడగడానికి స్నేహితురాలు ఫాతిమా గారి ఇంటికి వెళ్ళారు.",
    },
    partner: { en: "Fatima (a friend)", te: "ఫాతిమా (స్నేహితురాలు)" },
    skills: [
      { id: "help", label: { en: "Asking for help", te: "సాయం అడగడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Hello! Come in. You sounded excited on the phone.",
        te: "హలో! రండి. ఫోన్‌లో చాలా ఉత్సాహంగా మాట్లాడారు.",
        hint: { en: "Greet her, and say you need help with the book drive on Sunday.", te: "ఆవిడని పలకరించి, ఆదివారం book drive కి సాయం కావాలని చెప్పండి." },
        replies: [
          { say: "Hello, Fatima! I need some help with the book drive on Sunday.", good: true, skill: "help" },
          { say: "Hello, Fatima! I am needing some help with the book drive on Sunday.", good: false, skill: "help", fixIt: "state-ing" },
        ],
      },
      {
        partner: "For the school library? Lovely. What can I do?",
        te: "స్కూల్ లైబ్రరీ కోసమా? చాలా మంచిది. నేను ఏం చేయాలి?",
        hint: { en: "Ask her to collect old books from her building.", te: "వాళ్ళ బిల్డింగ్‌లో పాత పుస్తకాలు సేకరించమని ఆవిడని అడగండి." },
        replies: [
          { say: "Could you collect old books from your building?", good: true, skill: "help" },
          {
            say: "Just give all your books. You don't read them anyway.",
            good: false,
            skill: "polite",
            react: { en: "Hey, I read every night! But okay, I'll find some.", te: "అదేంటండీ, నేను రోజూ రాత్రి చదువుతాను! సరే, కొన్ని వెతికి ఇస్తాను." },
          },
        ],
      },
      {
        partner: "Sure. I'll ask my neighbours too. Anything else?",
        te: "తప్పకుండా. మా పక్కింటివాళ్ళని కూడా అడుగుతాను. ఇంకేమైనా?",
        hint: { en: "Say you will also raise the topic at the colony meeting.", te: "కాలనీ మీటింగ్‌లో కూడా ఈ విషయం ప్రస్తావిస్తానని చెప్పండి." },
        replies: [
          { say: "Yes. I'll bring it up at the colony meeting too.", good: true, skill: "help" },
          { say: "Yes. I'll bring up it at the colony meeting too.", good: false, skill: "help" },
        ],
      },
      {
        partner: "Great idea. You can count on me for Sunday!",
        te: "మంచి ఆలోచన. ఆదివారానికి మీరు నా మీద ఆధారపడొచ్చు!",
        hint: { en: "Thank her warmly, and give the place and the time.", te: "మనసారా థాంక్స్ చెప్పి, చోటు, టైమ్ చెప్పండి." },
        replies: [
          { say: "Thank you so much! See you at the community hall at nine.", good: true, skill: "polite" },
          { say: "Thank you so much! See you at community hall at nine.", good: false, skill: "polite", fixIt: "article" },
        ],
      },
    ],
  },
};
