import type { Lesson } from "../../types";

/** Week 93, Day 5 (CURRICULUM §6): summing up a meeting and fixing the next steps — So we've agreed to hire a security guard. Who will talk to the agency, and by when? */
export const day: Lesson = {
  id: "decide-together-weve-decided",
  kind: "lesson",
  title: { en: "So, We've Decided", te: "మొత్తానికి ఇదీ నిర్ణయం" },
  subtitle: "So we've agreed …, Who will …, and by when?",
  summary: {
    en: "Learn to sum up a meeting and share out the jobs: So we've agreed to hire a security guard. Who will talk to the agency, and by when?",
    te: "మీటింగ్ చివర్లో అంతా ఒకసారి చెప్పి, పనులు పంచడం నేర్చుకుందాం: So we've agreed to hire a security guard. Who will talk to the agency, and by when?",
  },
  seo: {
    title: "Summing Up a Meeting in English for Telugu Speakers",
    description:
      "Say So we've agreed to hire a security guard and Who will talk to the agency, and by when? Simple lessons for Telugu speakers.",
  },
  pattern: [
    { text: "So we've", role: "who" },
    { text: "agreed to hire", role: "action" },
    { text: "a security guard", role: "what" },
    { text: "from next month.", role: "when" },
  ],
  core: [
    { en: "So we've agreed to hire a security guard.", te: "మొత్తానికి, ఒక security guard ని పెట్టుకోవడానికి అందరం ఒప్పుకున్నాం.", extra: ["hiring"] },
    { en: "Who will talk to the agency, and by when?", te: "agency తో ఎవరు మాట్లాడతారు, ఎప్పటిలోగా?", extra: ["talks"] },
    { en: "Imran will call the agency by Friday.", te: "ఇమ్రాన్ గారు శుక్రవారంలోగా agency కి ఫోన్ చేస్తారు.", extra: ["till"] },
    { en: "Let's meet again next Sunday to check.", te: "ఎలా జరిగిందో చూసుకోవడానికి వచ్చే ఆదివారం మళ్ళీ కలుద్దాం.", extra: ["on"] },
    { en: "We've decided to collect five hundred rupees from each house.", te: "ఒక్కో ఇంటి నుంచి ఐదొందల రూపాయలు వసూలు చేయాలని నిర్ణయించాం.", extra: ["rupee"] },
    { en: "Sita, could you put the decisions in the WhatsApp group tonight?", te: "సీత గారూ, ఈ నిర్ణయాలు ఈ రాత్రి WhatsApp గ్రూప్‌లో పెడతారా?", extra: ["putting"] },
    { en: "The treasurer will collect the money before the fifth.", te: "ఐదో తారీఖు లోపు treasurer గారు డబ్బులు వసూలు చేస్తారు.", extra: ["collects"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Think of one job you must do this week. Say aloud what it is and by when you will do it: I will … by Friday.",
    te: "ఈ వారం చేయాల్సిన ఒక పని ఆలోచించండి. అది ఏంటో, ఎప్పటిలోగా చేస్తారో గట్టిగా చెప్పండి: I will … by Friday.",
  },
  words: [
    { en: "treasurer", te: "కోశాధికారి, డబ్బు లెక్కలు చూసేవారు" },
    { en: "agency", te: "ఏజెన్సీ (పనివాళ్ళని పంపే సంస్థ)" },
    { en: "sum up", te: "జరిగినదంతా క్లుప్తంగా చెప్పడం" },
    { en: "next steps", te: "తర్వాత చేయాల్సిన పనులు" },
    { en: "finalise", te: "ఖరారు చేయడం" },
  ],
  grammar: ["present-perfect", "will", "question-words"],
  topics: ["neighbours", "money", "time"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Sum up, then share the jobs", te: "అంతా ఒకసారి చెప్పి, తర్వాత పనులు పంచడం" },
      body: {
        en: "At the end, say what the group decided with So we've agreed … Then ask Who will …? and By when? so every job has a name and a day.",
        te: "చివర్లో గ్రూప్ ఏం నిర్ణయించిందో So we've agreed … తో చెప్పండి. తర్వాత Who will …?, By when? అడగండి; ప్రతి పనికీ ఒక పేరు, ఒక రోజు ఉండాలి.",
      },
      bridge: {
        te: ["మొత్తానికి", "అందరం", "ఒక security guard ని పెట్టుకోవడానికి", "ఒప్పుకున్నాం."],
        en: [
          { text: "So we've", role: "who" },
          { text: "agreed to hire", role: "action" },
          { text: "a security guard", role: "what" },
          { text: "from next month.", role: "when" },
        ],
      },
      examples: [
        { en: "So we've agreed to hire a security guard.", te: "మొత్తానికి, ఒక security guard ని పెట్టుకోవడానికి అందరం ఒప్పుకున్నాం." },
        { en: "Who will talk to the agency, and by when?", te: "agency తో ఎవరు మాట్లాడతారు, ఎప్పటిలోగా?" },
        { en: "Imran will call the agency by Friday.", te: "ఇమ్రాన్ గారు శుక్రవారంలోగా agency కి ఫోన్ చేస్తారు." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Agreed, decided or will?", te: "agreed నా, decided నా, will నా?" },
      items: [
        {
          form: "So we've agreed to …",
          useFor: { en: "Everyone in the meeting said yes.", te: "మీటింగ్‌లో అందరూ ఒప్పుకున్నారు." },
          example: { en: "So we've agreed to hire a security guard.", te: "మొత్తానికి, ఒక security guard ని పెట్టుకోవడానికి అందరం ఒప్పుకున్నాం." },
        },
        {
          form: "We've decided to …",
          useFor: { en: "The group has made a choice, maybe by a vote.", te: "గ్రూప్ ఒక నిర్ణయం తీసుకుంది, ఓటింగ్‌తో కావచ్చు." },
          example: { en: "We've decided to collect five hundred rupees from each house.", te: "ఒక్కో ఇంటి నుంచి ఐదొందల రూపాయలు వసూలు చేయాలని నిర్ణయించాం." },
        },
        {
          form: "Name will … by day",
          useFor: { en: "One person's job, with its last day.", te: "ఒకరి పని, దాని చివరి రోజుతో సహా." },
          example: { en: "Imran will call the agency by Friday.", te: "ఇమ్రాన్ గారు శుక్రవారంలోగా agency కి ఫోన్ చేస్తారు." },
        },
        {
          form: "Who will …, and by when?",
          useFor: { en: "To give a job to someone and fix the day.", te: "ఒకరికి పని అప్పగించి, రోజు ఖరారు చేయడానికి." },
          example: { en: "Who will talk to the agency, and by when?", te: "agency తో ఎవరు మాట్లాడతారు, ఎప్పటిలోగా?" },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "preposition",
      wrong: "Imran will call the agency till Friday.",
      right: "Imran will call the agency by Friday.",
      why: {
        en: "Use by for the last day of a job; till means the whole time up to that day.",
        te: "పని చివరి రోజుకి by; till అంటే ఆ రోజు దాకా ఆగకుండా అని అర్థం.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "duration",
      wrong: "We are discussing this guard problem since June.",
      right: "We have been discussing this guard problem since June.",
      why: {
        en: "With since, use have been for talk that started then and still goes on; Telugu uses the present.",
        te: "since తో, అప్పుడు మొదలై ఇంకా జరుగుతున్నదానికి have been వాడాలి; తెలుగులో వర్తమానమే వాడతాం.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "he-she-s",
      prompt: {
        en: "Ruth is a friend of the agency's manager. Tell the group she will make the call.",
        te: "రూత్ గారికి agency మేనేజర్ బాగా తెలుసు. ఫోన్ ఆవిడే చేస్తారని గ్రూప్‌కి చెప్పండి.",
      },
      options: [
        "Ruth knows the manager there, so she will call.",
        "Ruth know the manager there, so she will call.",
        "Ruth is knowing the manager there, so she will call.",
      ],
      answer: 0,
      why: {
        en: "One person takes s on the verb, and know never takes -ing, so knows is right.",
        te: "ఒక్కరైతే verb కి s వస్తుంది; know కి ఎప్పుడూ -ing రాదు, అందుకే knows సరైనది.",
      },
    },
    {
      id: "p2",
      type: "passage",
      kind: "notice",
      heading: "Sai Nagar Residents' Association",
      lines: [
        "Dear residents,",
        "At Sunday's meeting, we decided the following.",
        "We have agreed to hire a night security guard from 1 March.",
        "Each house will pay 500 rupees a month for the guard.",
        "Imran, our treasurer, will collect the money by the fifth of every month.",
        "Radha will talk to two agencies and finalise one by 20 February.",
        "We will try the guard for three months, and then decide again.",
        "The next meeting is on Sunday, 2 March, at 6 pm in the park.",
        "Secretary, Sai Nagar Residents' Association",
      ],
      questions: [
        {
          prompt: { en: "Who will collect the money?", te: "డబ్బులు ఎవరు వసూలు చేస్తారు?" },
          options: ["Imran, the treasurer", "Radha", "The security guard"],
          answer: 0,
          why: {
            en: "The fifth line says the treasurer takes the money by the fifth of each month.",
            te: "ఐదో లైన్ ప్రకారం ప్రతి నెల ఐదో తారీఖు లోపు treasurer డబ్బు తీసుకుంటారు.",
          },
        },
        {
          prompt: { en: "What is Radha's deadline?", te: "రాధ గారి గడువు ఎప్పుడు?" },
          options: ["20 February", "1 March", "2 March"],
          answer: 0,
          why: {
            en: "The sixth line gives her until the twentieth of February to choose an agency.",
            te: "ఆరో లైన్ ప్రకారం agency ని ఖరారు చేయడానికి ఆవిడకి ఫిబ్రవరి ఇరవై దాకా గడువు ఉంది.",
          },
        },
        {
          prompt: { en: "What will happen after three months?", te: "మూడు నెలల తర్వాత ఏం జరుగుతుంది?" },
          options: ["They will decide again.", "The guard will leave.", "Each house will pay more."],
          answer: 0,
          why: {
            en: "The seventh line makes the first three months a trial, with a fresh choice after it.",
            te: "ఏడో లైన్ ప్రకారం మొదటి మూడు నెలలు ప్రయోగంగా చూస్తారు, ఆ తర్వాత మళ్ళీ ఆలోచిస్తారు.",
          },
        },
      ],
    },
    {
      id: "p3",
      type: "fillBlank",
      sentence: "So we've agreed ___ the gate at ten every night.",
      te: "మొత్తానికి రోజూ రాత్రి పదింటికి గేట్ మూసేయడానికి అందరం ఒప్పుకున్నాం.",
      options: ["to close", "closing", "for closing"],
      answer: 0,
      why: {
        en: "Agree is followed by to and the plain verb, never by -ing or for.",
        te: "agree తర్వాత to, ఆపైన verb నేరుగా వస్తుంది; -ing గానీ for గానీ రావు.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "article",
      sentence: "Who will put notice on the gate?",
      wrongIndex: 3,
      fix: "Who will put a notice on the gate?",
      why: {
        en: "One notice needs a before it; Telugu has no word like a, so we drop it.",
        te: "ఒక నోటీస్ కాబట్టి ముందు a కావాలి; తెలుగులో a లాంటి పదం లేదు, అందుకే వదిలేస్తాం.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "preposition",
      situation: {
        en: "The meeting is ending, and the gate needs a new lock. Give the job to someone and fix the day.",
        te: "మీటింగ్ ముగుస్తోంది, గేట్‌కి కొత్త తాళం కావాలి. ఆ పని ఎవరికైనా అప్పగించి, రోజు ఖరారు చేయండి.",
      },
      expected: ["Who will buy the new lock, and by when?", "Who will buy the lock, and by when?", "Who can buy the new lock, and by when?"],
      options: ["Who will buy the new lock, and by when?", "Who will buys the new lock, and by when?", "Who will buy the new lock, and till when?"],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      situation: {
        en: "At the end of the meeting, sum up the main decision: a night guard from next month.",
        te: "మీటింగ్ చివర్లో ముఖ్య నిర్ణయం ఒకసారి చెప్పండి: వచ్చే నెల నుంచి రాత్రి guard.",
      },
      expected: [
        "So we've agreed to hire a night guard from next month.",
        "So we've decided to hire a night guard from next month.",
        "So we've agreed on a night guard from next month.",
      ],
      options: [
        "So we've agreed to hire a night guard from next month.",
        "So we've agreed hiring a night guard from next month.",
        "So we agreeing to hire a night guard from next month.",
      ],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Summing up the meeting", te: "మీటింగ్ సారాంశం చెప్పడం" },
    scene: {
      en: "You are the secretary of your residents' association. The meeting is ending, and Anitha, the president, asks you to sum up.",
      te: "మీరు రెసిడెంట్స్ అసోసియేషన్ secretary. మీటింగ్ ముగుస్తోంది; ప్రెసిడెంట్ అనిత గారు అంతా ఒకసారి చెప్పమన్నారు.",
    },
    partner: { en: "Anitha (the association president)", te: "అనిత (అసోసియేషన్ ప్రెసిడెంట్)" },
    skills: [
      { id: "sumup", label: { en: "Summing up and sharing jobs", te: "సారాంశం చెప్పడం, పనులు పంచడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "We've talked for two hours! Could you sum up what we decided?",
        te: "రెండు గంటలు మాట్లాడాం! ఏం నిర్ణయించామో ఒకసారి చెప్తారా?",
        hint: { en: "Give the main decision: a night guard from next month.", te: "ముఖ్య నిర్ణయం చెప్పండి: వచ్చే నెల నుంచి రాత్రి guard." },
        replies: [
          { say: "Sure. So we've agreed to hire a night guard from next month.", good: true, skill: "sumup" },
          { say: "Sure. So we've agreed hiring a night guard from next month.", good: false, skill: "sumup" },
        ],
      },
      {
        partner: "Good. Now the next steps. Who will talk to the agency?",
        te: "మంచిది. ఇప్పుడు తర్వాతి పనులు. agency తో ఎవరు మాట్లాడతారు?",
        hint: { en: "Say Radha will do it, and give her deadline: the twentieth.", te: "రాధ గారు మాట్లాడతారని చెప్పి, ఆవిడ గడువు చెప్పండి: ఇరవయ్యో తారీఖు." },
        replies: [
          { say: "Radha will talk to the agency by the twentieth.", good: true, skill: "sumup" },
          { say: "Radha will talk to the agency till the twentieth.", good: false, skill: "sumup", fixIt: "preposition" },
        ],
      },
      {
        partner: "And the money? Some people haven't paid last year's dues yet.",
        te: "మరి డబ్బుల సంగతి? కొంతమంది పోయిన సంవత్సరం బాకీ ఇంకా కట్టలేదు.",
        hint: { en: "Say the treasurer will collect from each house by the fifth.", te: "ప్రతి ఇంటి నుంచి ఐదో తారీఖు లోపు treasurer వసూలు చేస్తారని చెప్పండి." },
        replies: [
          { say: "Our treasurer, Imran, will collect from each house by the fifth.", good: true, skill: "sumup" },
          { say: "Our treasurer, Imran, collect from each house by the fifth.", good: false, skill: "sumup", fixIt: "he-she-s" },
          {
            say: "Let's write the late payers' names on the notice board!",
            good: false,
            skill: "polite",
            react: { en: "No, no. That would hurt people. Let's talk to them quietly.", te: "వద్దు వద్దు. అలా చేస్తే బాధపడతారు. వాళ్ళతో నెమ్మదిగా మాట్లాడదాం." },
          },
        ],
      },
      {
        partner: "Perfect. Is there anything else before we finish?",
        te: "చాలా బాగుంది. ముగించే ముందు ఇంకేమైనా ఉందా?",
        hint: { en: "Suggest meeting again next Sunday to check, and thank everyone.", te: "చూసుకోవడానికి వచ్చే ఆదివారం మళ్ళీ కలుద్దామని చెప్పి, అందరికీ థాంక్స్ చెప్పండి." },
        replies: [
          { say: "Just one thing. Let's meet again next Sunday to check. Thank you all!", good: true, skill: "polite" },
          { say: "Just one thing. Let's meet again on next Sunday to check. Thank you all!", good: false, skill: "polite", fixIt: "preposition" },
        ],
      },
    ],
  },
};
