import type { Lesson } from "../../types";

/** Week 108, Day 5 (CURRICULUM §6): from regret to a plan, and kind words for someone else's mistake — I should have asked more questions, so next time I'll make a list. */
export const day: Lesson = {
  id: "should-have-next-time",
  kind: "lesson",
  title: { en: "Next Time, I'll …", te: "ఈసారి ఇలా చేస్తాను" },
  subtitle: "from regret to a plan",
  summary: {
    en: "Learn to turn a regret into a plan, and to comfort a friend: I should have asked more questions, so next time I'll make a list. Don't worry, it was an honest mistake.",
    te: "బాధని ప్లాన్‌గా మార్చడం, స్నేహితులకి ధైర్యం చెప్పడం నేర్చుకుందాం: I should have asked more questions, so next time I'll make a list. Don't worry, it was an honest mistake.",
  },
  seo: {
    title: "From Regret to a Plan in English for Telugu Speakers",
    description:
      "Say I should have asked more questions, so next time I'll make a list, and comfort a friend kindly. Simple lessons for Telugu speakers.",
  },
  pattern: [
    { text: "Next time,", role: "when" },
    { text: "I'll make", role: "action" },
    { text: "a list.", role: "what" },
  ],
  core: [
    { en: "Next time, I'll make a list.", te: "ఈసారి ఒక list రాసుకుంటాను.", extra: ["will"] },
    { en: "I should have kept my bag near my seat.", te: "బ్యాగ్‌ని నా సీటు దగ్గరే పెట్టుకోవాల్సింది.", extra: ["keep"] },
    { en: "Don't worry, anyone could have made that mistake.", te: "బాధపడకండి, ఆ పొరపాటు ఎవరైనా చేసుండొచ్చు.", extra: ["make"] },
    { en: "It was an honest mistake. Don't be so hard on yourself.", te: "అది తెలీక జరిగిన పొరపాటు. మిమ్మల్ని మీరు అంతగా నిందించుకోకండి.", extra: ["with"] },
    { en: "From now on, I'll put my name on my bag.", te: "ఇక నుంచి నా బ్యాగ్ మీద నా పేరు రాస్తాను.", extra: ["in"] },
    { en: "I should have asked more questions, so next time I'll make a list.", te: "ఇంకా ప్రశ్నలు అడగాల్సింది; అందుకే వచ్చేసారి ఒక list రాసుకుంటాను.", extra: ["ask"] },
    { en: "Let's report it to the railway police at once.", te: "వెంటనే railway police కి ఫిర్యాదు చేద్దాం.", extra: ["about"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Think of one small mistake from this week. Say the regret and a plan aloud: I should have …, so next time I'll …",
    te: "ఈ వారం జరిగిన ఒక చిన్న పొరపాటు గుర్తు చేసుకోండి. బాధని, ప్లాన్‌ని గట్టిగా చెప్పండి: I should have …, so next time I'll …",
  },
  words: [
    { en: "honest mistake", te: "తెలీక జరిగిన పొరపాటు" },
    { en: "absent-minded", te: "మతిమరుపుగా ఉండే" },
    { en: "belongings", te: "మన సామాన్లు, వస్తువులు" },
    { en: "overhead rack", te: "పైన సామాన్లు పెట్టే అర" },
    { en: "keep track of", te: "ఓ కన్నేసి ఉంచడం, గుర్తుంచుకోవడం" },
  ],
  grammar: ["modal-perfects", "will", "should-must-have-to"],
  topics: ["travel", "transport", "feelings"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "From regret to a plan", te: "బాధ నుంచి ప్లాన్ కి" },
      body: {
        en: "Say the regret with should have. Then say the plan with Next time, I'll or From now on, I'll and the plain verb.",
        te: "బాధని should have తో చెప్పండి. తర్వాత ప్లాన్‌ని Next time, I'll లేదా From now on, I'll తో, verb మామూలు రూపంతో చెప్పండి.",
      },
      bridge: {
        te: ["ఈసారి", "ఒక list", "రాసుకుంటాను"],
        en: [
          { text: "Next time,", role: "when" },
          { text: "I'll make", role: "action" },
          { text: "a list.", role: "what" },
        ],
      },
      examples: [
        { en: "Next time, I'll make a list.", te: "ఈసారి ఒక list రాసుకుంటాను." },
        { en: "I should have kept my bag near my seat.", te: "బ్యాగ్‌ని నా సీటు దగ్గరే పెట్టుకోవాల్సింది." },
        { en: "I should have asked more questions, so next time I'll make a list.", te: "ఇంకా ప్రశ్నలు అడగాల్సింది; అందుకే వచ్చేసారి ఒక list రాసుకుంటాను." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Kind words for someone else's mistake", te: "ఇంకొకరి పొరపాటుకి మంచి మాటలు" },
      items: [
        {
          form: "Don't worry, …",
          useFor: { en: "Comfort first, before anything else.", te: "అన్నిటికంటే ముందు ధైర్యం చెప్పండి." },
          example: { en: "Don't worry, anyone could have made that mistake.", te: "బాధపడకండి, ఆ పొరపాటు ఎవరైనా చేసుండొచ్చు." },
        },
        {
          form: "It was an honest mistake.",
          useFor: { en: "Say they did not do it on purpose.", te: "కావాలని చేయలేదని చెప్పడానికి." },
          example: { en: "It was an honest mistake. Don't be so hard on yourself.", te: "అది తెలీక జరిగిన పొరపాటు. మిమ్మల్ని మీరు అంతగా నిందించుకోకండి." },
        },
        {
          form: "Next time, you could …",
          useFor: { en: "A gentle idea for the future, not a lecture.", te: "తర్వాతి కోసం మెత్తగా ఒక సలహా, ఉపన్యాసం కాదు." },
          example: { en: "Next time, you could keep the bag on your lap.", te: "వచ్చేసారి బ్యాగ్ ఒళ్ళో పెట్టుకోవచ్చు." },
        },
        {
          form: "Let's …",
          useFor: { en: "Offer to help fix it now.", te: "ఇప్పుడే సరిచేయడానికి సాయం చేస్తామని చెప్పడానికి." },
          example: { en: "Let's report it to the railway police at once.", te: "వెంటనే railway police కి ఫిర్యాదు చేద్దాం." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      wrong: "Next time, I will making a list.",
      right: "Next time, I'll make a list.",
      why: {
        en: "After will, use the plain verb make, with no -ing.",
        te: "will తర్వాత verb మామూలు రూపం make వస్తుంది; -ing రాదు.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "preposition",
      wrong: "Mary reached to Vijayawada and then saw her bag was gone.",
      right: "Mary reached Vijayawada and then saw her bag was gone.",
      why: {
        en: "Reach needs no to after it; Telugu విజయవాడకి makes people add to.",
        te: "reach తర్వాత to రాదు; తెలుగులో 'విజయవాడకి' అనడం వల్ల to చేర్చేస్తాం.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "Your neighbour left her umbrella in the auto and feels bad. What is the kindest thing to say?",
        te: "పక్కింటావిడ ఆటోలో గొడుగు మర్చిపోయి బాధపడుతున్నారు. అన్నిటికంటే మంచి మాట ఏది?",
      },
      options: ["Don't worry, anyone could have made that mistake.", "You should have been more careful.", "How could you forget it again?"],
      answer: 0,
      why: {
        en: "The first one comforts her; the other two blame her when she already feels bad.",
        te: "మొదటిది ఆవిడకి ధైర్యం చెప్తుంది; మిగతా రెండూ అప్పటికే బాధలో ఉన్న ఆవిడని నిందిస్తాయి.",
      },
    },
    {
      id: "p2",
      type: "passage",
      kind: "notice",
      heading: "Lost Property Office, Vijayawada Railway Station",
      lines: [
        "Dear passengers,",
        "Every week, many bags, phones and umbrellas are left behind on trains.",
        "Before you get down, please check your seat and the overhead rack.",
        "Do not leave your belongings alone on the platform.",
        "If you lose something, come to the Lost Property Office on platform one.",
        "The office is open from 8 am to 8 pm, every day.",
        "Please bring a photo ID and tell us what the bag looks like.",
        "Station Manager, Vijayawada",
      ],
      questions: [
        {
          prompt: { en: "Where should you look before you get down?", te: "రైలు దిగే ముందు ఎక్కడ చూసుకోవాలి?" },
          options: ["Your seat and the overhead rack", "The platform and the office", "The ticket counter"],
          answer: 0,
          why: {
            en: "The third line asks you to check where you sat and the shelf above you.",
            te: "మూడో లైన్ ప్రకారం మీరు కూర్చున్న చోటు, పైన ఉన్న అర చూసుకోవాలి.",
          },
        },
        {
          prompt: { en: "What should you bring to the office?", te: "ఆఫీస్‌కి ఏం తీసుకెళ్ళాలి?" },
          options: ["A photo ID", "Your train ticket", "A letter from the police"],
          answer: 0,
          why: {
            en: "The seventh line asks for an ID card with your picture, and a description of the bag.",
            te: "ఏడో లైన్ ప్రకారం మీ ఫోటో ఉన్న ID, బ్యాగ్ ఎలా ఉంటుందో వివరాలు కావాలి.",
          },
        },
        {
          prompt: { en: "When is the office open?", te: "ఆఫీస్ ఎప్పుడు తెరిచి ఉంటుంది?" },
          options: ["8 am to 8 pm, every day", "Only on weekdays", "Day and night"],
          answer: 0,
          why: {
            en: "The sixth line gives twelve hours in the day, all seven days of the week.",
            te: "ఆరో లైన్ ప్రకారం రోజుకి పన్నెండు గంటలు, వారంలో ఏడు రోజులూ.",
          },
        },
      ],
    },
    {
      id: "p3",
      type: "fillBlank",
      fixIt: "plural",
      sentence: "Mary had three ___ with her on the train.",
      te: "రైల్లో మేరీ గారి దగ్గర మూడు బ్యాగులు ఉన్నాయి.",
      options: ["bags", "bag", "baggages"],
      answer: 0,
      why: {
        en: "After three, the word takes s; baggage never takes s, so baggages is wrong too.",
        te: "three తర్వాత పదానికి s వస్తుంది; baggage కి s ఎప్పుడూ రాదు, అందుకే baggages కూడా తప్పు.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "he-she-s",
      sentence: "Mary always keep her bag on the top rack.",
      wrongIndex: 2,
      fix: "Mary always keeps her bag on the top rack.",
      why: {
        en: "For one person's habit, like she, the verb takes s; always does not change that.",
        te: "ఒక్కరి అలవాటు అయితే (she లాగా) verb కి s వస్తుంది; always ఉన్నా అది మారదు.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "question",
      situation: {
        en: "Your neighbour Mary lost her bag on the train. Ask her where she kept it.",
        te: "పక్కింటి మేరీ గారు రైల్లో బ్యాగ్ పోగొట్టుకున్నారు. దాన్ని ఎక్కడ పెట్టారో అడగండి.",
      },
      expected: ["Where did you keep the bag?", "Where did you keep your bag on the train?", "Where was your bag?"],
      options: ["Where did you keep the bag?", "Where you kept the bag?", "Where did you kept the bag?"],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      situation: {
        en: "You forgot to ask the doctor about your new tablets. Say your regret and your plan.",
        te: "కొత్త మాత్రల గురించి డాక్టర్ గారిని అడగడం మర్చిపోయారు. మీ బాధ, మీ ప్లాన్ చెప్పండి.",
      },
      expected: [
        "I should have asked more questions, so next time I'll make a list.",
        "I should have asked more questions.",
        "Next time, I'll make a list.",
      ],
      options: [
        "I should have asked more questions, so next time I'll make a list.",
        "I should have ask more questions, so next time I'll make a list.",
        "I should asked more questions, so next time I'll make a list.",
      ],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "A bag lost on the train", te: "రైల్లో పోయిన బ్యాగ్" },
    scene: {
      en: "Your neighbour Mary came back from Rajahmundry yesterday. She looks upset at the gate.",
      te: "పక్కింటి మేరీ గారు నిన్న రాజమండ్రి నుంచి తిరిగి వచ్చారు. గేట్ దగ్గర బాధగా కనిపిస్తున్నారు.",
    },
    partner: { en: "Mary (a neighbour)", te: "మేరీ (పక్కింటివారు)" },
    skills: [
      { id: "comfort", label: { en: "Comforting kindly", te: "మర్యాదగా ధైర్యం చెప్పడం" } },
      { id: "plan", label: { en: "Making a plan", te: "ప్లాన్ చెప్పడం" } },
    ],
    turns: [
      {
        partner: "Hello. I lost my bag on the train yesterday.",
        te: "హలో. నిన్న రైల్లో నా బ్యాగ్ పోయింది.",
        hint: { en: "Say you are sorry to hear it, and ask what was in it.", te: "విని బాధగా ఉందని చెప్పి, అందులో ఏమున్నాయో అడగండి." },
        replies: [
          { say: "Oh no, I'm so sorry! What was in it?", good: true, skill: "comfort" },
          {
            say: "Again? You always lose things.",
            good: false,
            skill: "comfort",
            react: { en: "That's not true! This is the first time.", te: "అది నిజం కాదండీ! ఇదే మొదటిసారి." },
          },
        ],
      },
      {
        partner: "My clothes and my medicines. I'm so absent-minded these days.",
        te: "నా బట్టలు, నా మందులు. ఈ మధ్య నాకు మతిమరుపు ఎక్కువైపోయింది.",
        hint: { en: "Comfort her, and say it was not her fault.", te: "ఆవిడకి ధైర్యం చెప్పి, అందులో ఆవిడ తప్పేమీ లేదని చెప్పండి." },
        replies: [
          { say: "Don't worry. It was an honest mistake.", good: true, skill: "comfort" },
          { say: "Don't worry, anyone could have made that mistake.", good: true, skill: "comfort" },
          { say: "Don't worry. It was a honest mistake.", good: false, skill: "comfort", fixIt: "article" },
        ],
      },
      {
        partner: "Thank you. But what should I do now?",
        te: "థాంక్స్. కానీ ఇప్పుడు నేనేం చేయాలి?",
        hint: { en: "Suggest reporting it to the railway police today.", te: "ఈ రోజే railway police కి ఫిర్యాదు చేద్దామని చెప్పండి." },
        replies: [
          { say: "Let's report it to the railway police today.", good: true, skill: "plan" },
          { say: "Let's report about it to the railway police today.", good: false, skill: "plan", fixIt: "preposition" },
        ],
      },
      {
        partner: "Good idea. And from now on, I'll keep track of my things.",
        te: "మంచి ఆలోచన. ఇక నుంచి నా వస్తువుల మీద ఓ కన్నేసి ఉంచుతాను.",
        hint: { en: "Say it's a good plan, and offer to go with her.", te: "మంచి ప్లాన్ అని చెప్పి, ఆవిడతో వస్తానని చెప్పండి." },
        replies: [
          { say: "That's a good plan. I'll come with you to the station.", good: true, skill: "plan" },
          { say: "That's a good plan. I'll come with you to station.", good: false, skill: "plan", fixIt: "article" },
        ],
      },
    ],
  },
};
