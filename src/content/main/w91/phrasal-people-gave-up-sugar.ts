import type { Lesson } from "../../types";

/** Week 91, Day 4 (CURRICULUM §6): give up, take up, cut down on, keep up, and where the object goes (give it up, look after him) — I gave up sugar in my tea last year. I've taken up yoga, and I'm trying to keep it up. */
export const day: Lesson = {
  id: "phrasal-people-gave-up-sugar",
  kind: "lesson",
  title: { en: "I Gave Up Sugar", te: "షుగర్ మానేశాను" },
  subtitle: "give up, take up, cut down on, keep up",
  summary: {
    en: "Talk about old habits and new ones: I gave up sugar in my tea last year. I've taken up yoga, and I'm trying to keep it up.",
    te: "పాత అలవాట్లు, కొత్త అలవాట్ల గురించి మాట్లాడదాం: I gave up sugar in my tea last year. I've taken up yoga, and I'm trying to keep it up.",
  },
  seo: {
    title: "Give Up, Take Up and Keep Up in English for Telugu Speakers",
    description:
      "Say I gave up sugar last year and I've taken up yoga. Simple lessons for Telugu speakers on habits, and where it goes in give it up.",
  },
  pattern: [
    { text: "I", role: "who" },
    { text: "gave up", role: "action" },
    { text: "sugar in my tea", role: "what" },
    { text: "last year", role: "when" },
  ],
  core: [
    { en: "I gave up sugar in my tea last year.", te: "పోయిన ఏడాది టీలో షుగర్ మానేశాను.", extra: ["left"] },
    { en: "I've taken up yoga, and I'm trying to keep it up.", te: "యోగా మొదలుపెట్టాను, దాన్ని కొనసాగించడానికి ప్రయత్నిస్తున్నాను.", extra: ["taked"] },
    { en: "The doctor told me to cut down on salt.", te: "ఉప్పు తగ్గించమని డాక్టర్ గారు చెప్పారు.", extra: ["of"] },
    { en: "Don't give up. You're doing very well.", te: "వదిలేయకండి. మీరు చాలా బాగా చేస్తున్నారు.", extra: ["good"] },
    { en: "Narayana wants to give up smoking, but it's hard for him.", te: "నారాయణ గారు సిగరెట్ మానేయాలనుకుంటున్నారు, కానీ ఆయనకి కష్టంగా ఉంది.", extra: ["smoke"] },
    { en: "I have been walking every morning since January.", te: "జనవరి నుంచి రోజూ పొద్దున నడుస్తున్నాను.", extra: ["from"] },
    { en: "I had a sweet tooth, so I cut out sweets slowly.", te: "నాకు తీపి అంటే చాలా ఇష్టం ఉండేది, అందుకే స్వీట్లు కొంచెం కొంచెంగా మానేశాను.", extra: ["cutted"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Think of one habit you have given up and one you have taken up. Say both aloud: I gave up fried snacks. I've taken up walking.",
    te: "మీరు మానేసిన ఒక అలవాటు, కొత్తగా మొదలుపెట్టిన ఒక అలవాటు గుర్తు చేసుకోండి. రెండూ గట్టిగా చెప్పండి: I gave up fried snacks. I've taken up walking.",
  },
  words: [
    { en: "keep up", te: "కొనసాగించడం, ఆపకుండా చేయడం" },
    { en: "cut out", te: "పూర్తిగా మానేయడం" },
    { en: "give in", te: "ఆశకి లొంగిపోవడం" },
    { en: "sweet tooth", te: "తీపి మీద మక్కువ" },
    { en: "craving", te: "తినాలనే బలమైన కోరిక" },
  ],
  grammar: ["phrasal-verbs", "past-simple", "present-perfect-continuous"],
  topics: ["health", "food", "people"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Give up, take up, keep up", te: "మానేయడం, మొదలుపెట్టడం, కొనసాగించడం" },
      body: {
        en: "Give up means stop a habit. Take up means start a new one. Keep up means continue it, and cut down on means have less.",
        te: "give up అంటే అలవాటు మానేయడం, take up అంటే కొత్తది మొదలుపెట్టడం. keep up అంటే కొనసాగించడం; cut down on అంటే తగ్గించడం.",
      },
      bridge: {
        te: ["పోయిన ఏడాది", "టీలో షుగర్", "మానేశాను"],
        en: [
          { text: "I", role: "who" },
          { text: "gave up", role: "action" },
          { text: "sugar in my tea", role: "what" },
          { text: "last year", role: "when" },
        ],
      },
      examples: [
        { en: "I gave up sugar in my tea last year.", te: "పోయిన ఏడాది టీలో షుగర్ మానేశాను." },
        { en: "I've taken up yoga, and I'm trying to keep it up.", te: "యోగా మొదలుపెట్టాను, దాన్ని కొనసాగించడానికి ప్రయత్నిస్తున్నాను." },
        { en: "The doctor told me to cut down on salt.", te: "ఉప్పు తగ్గించమని డాక్టర్ గారు చెప్పారు." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Where do it and him go?", te: "it, him ఎక్కడ వస్తాయి?" },
      items: [
        {
          form: "give it up",
          useFor: { en: "Many of these verbs split: a short word like it goes in the middle.", te: "చాలా phrasal verbs విడిపోతాయి: it లాంటి చిన్న మాట మధ్యలో వస్తుంది." },
          example: { en: "Smoking is bad for you. Please give it up.", te: "సిగరెట్ ఆరోగ్యానికి మంచిది కాదు. దాన్ని మానేయండి." },
        },
        {
          form: "keep it up",
          useFor: { en: "The same with keep up and take up.", te: "keep up, take up కి కూడా అంతే." },
          example: { en: "I've taken up yoga, and I'm trying to keep it up.", te: "యోగా మొదలుపెట్టాను, దాన్ని కొనసాగించడానికి ప్రయత్నిస్తున్నాను." },
        },
        {
          form: "look after him",
          useFor: { en: "Look after and get along with never split: him comes at the end.", te: "look after, get along with విడిపోవు: him చివరే వస్తుంది." },
          example: { en: "My father is not well, so I look after him.", te: "మా నాన్నగారికి ఒంట్లో బాగాలేదు, అందుకే నేను ఆయన్ని చూసుకుంటాను." },
        },
        {
          form: "cut down on salt",
          useFor: { en: "Three-word verbs never split; the thing comes at the end.", te: "మూడు మాటల phrasal verbs విడిపోవు; వస్తువు చివరే వస్తుంది." },
          example: { en: "The doctor told me to cut down on salt.", te: "ఉప్పు తగ్గించమని డాక్టర్ గారు చెప్పారు." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "state-ing",
      wrong: "I am going for yoga daily.",
      right: "I go to yoga every day.",
      why: {
        en: "For a habit, English uses the plain verb, not -ing. Telugu వెళ్తున్నాను makes the -ing sound right.",
        te: "అలవాటుకి plain verb వాడాలి, -ing కాదు. తెలుగు 'వెళ్తున్నాను' వల్ల -ing సరైనట్టు అనిపిస్తుంది.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      wrong: "Smoking is bad for you. Please give up it.",
      right: "Smoking is bad for you. Please give it up.",
      why: {
        en: "With it, the small word sits in the middle, between give and up.",
        te: "it వస్తే అది మధ్యలో, give కి up కి మధ్య వస్తుంది.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "plural",
      prompt: {
        en: "A friend asks how much sugar you used to take in your tea. Say two spoons.",
        te: "టీలో ఎంత షుగర్ వేసుకునేవారని ఒక స్నేహితులు అడిగారు. రెండు చెంచాలు అని చెప్పండి.",
      },
      options: ["I used to take two spoons of sugar.", "I used to take two spoon of sugar.", "I use to taking two spoons of sugar."],
      answer: 0,
      why: {
        en: "After a number like two, the thing takes s, so spoon becomes spoons.",
        te: "రెండు లాంటి సంఖ్య తర్వాత వస్తువుకి s వస్తుంది; spoon కాదు spoons.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "I've taken up yoga, and I'm trying to keep ___ up.",
      te: "యోగా మొదలుపెట్టాను, దాన్ని కొనసాగించడానికి ప్రయత్నిస్తున్నాను.",
      options: ["it", "on", "them"],
      answer: 0,
      why: {
        en: "Yoga is one thing, so it goes in the middle of keep up; them is for many things.",
        te: "యోగా ఒక్కటే, అందుకే keep up మధ్యలో it వస్తుంది; them చాలా వాటికి.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "duration",
      prompt: {
        en: "Someone asks how long you have been walking every morning. You started in January.",
        te: "రోజూ పొద్దున ఎప్పటి నుంచి నడుస్తున్నారని ఒకరు అడిగారు. మీరు జనవరిలో మొదలుపెట్టారు.",
      },
      options: [
        "I've been walking every morning since January.",
        "I am walking every morning since January.",
        "I walked every morning since January.",
      ],
      answer: 0,
      why: {
        en: "From a start time up to now, English uses have been with -ing. Telugu uses the present, so we copy it.",
        te: "మొదలైన టైమ్ నుంచి ఇప్పటి వరకు అంటే have been, -ing వాడాలి. తెలుగులో present వాడతాం, అందుకే ఈ తప్పు.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "he-she-s",
      sentence: "Narayana want to give up smoking, but it's hard for him.",
      wrongIndex: 1,
      fix: "Narayana wants to give up smoking, but it's hard for him.",
      why: {
        en: "One person, like Narayana, adds s to the verb; Telugu has no such change.",
        te: "ఒక్కరైతే (నారాయణ గారి లాగా) verb కి s చేర్చాలి; తెలుగులో ఇలాంటి మార్పు ఉండదు.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "be",
      situation: {
        en: "A neighbour asks about your new habit. You do yoga every morning now.",
        te: "మీ కొత్త అలవాటు గురించి పక్కింటివాళ్ళు అడిగారు. ఇప్పుడు మీరు రోజూ పొద్దున యోగా చేస్తున్నారు.",
      },
      expected: ["I do yoga every morning now.", "I've taken up yoga.", "I do yoga every morning."],
      options: ["I do yoga every morning now.", "I does yoga every morning now.", "I doing yoga every morning now."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      situation: {
        en: "Narayana says: I want to stop smoking, but it's very hard. Encourage him.",
        te: "నారాయణ గారు I want to stop smoking, but it's very hard అన్నారు. ఆయన్ని ప్రోత్సహించండి.",
      },
      expected: ["Don't give up. You can do it.", "Keep trying. Don't give up.", "You can do it. Don't give up."],
      options: ["Don't give up. You can do it.", "Don't give it. You can do it.", "Smoking is so stupid. Just stop it."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Helping a friend quit", te: "స్నేహితులకి మానేయడంలో సాయం" },
    scene: {
      en: "You meet your old friend Narayana at the tea stall. He looks tired, and he is holding a cigarette.",
      te: "టీ కొట్టు దగ్గర పాత స్నేహితుడు నారాయణ గారు కలిశారు. ఆయన అలసిపోయినట్టున్నారు, చేతిలో సిగరెట్ ఉంది.",
    },
    partner: { en: "Narayana (an old friend)", te: "నారాయణ (పాత స్నేహితుడు)" },
    voice: "b",
    skills: [
      { id: "habits", label: { en: "Talking about habits", te: "అలవాట్ల గురించి మాట్లాడటం" } },
      { id: "polite", label: { en: "Encouraging kindly", te: "మర్యాదగా ప్రోత్సహించడం" } },
    ],
    turns: [
      {
        partner: "Hello! You look so fit these days. What's your secret?",
        te: "హలో! ఈ మధ్య మీరు చాలా fit గా కనిపిస్తున్నారు. రహస్యం ఏంటి?",
        hint: { en: "Thank him, and say you started yoga and you walk every day.", te: "థాంక్స్ చెప్పి, యోగా మొదలుపెట్టారని, రోజూ నడుస్తారని చెప్పండి." },
        replies: [
          { say: "Thank you! I've taken up yoga, and I walk every day.", good: true, skill: "habits" },
          { say: "Thank you! I've took up yoga, and I walk every day.", good: false, skill: "habits" },
        ],
      },
      {
        partner: "I want to give up smoking, but I just can't.",
        te: "నాకు సిగరెట్ మానేయాలని ఉంది, కానీ అస్సలు కుదరట్లేదు.",
        hint: { en: "Encourage him kindly, and tell him not to stop trying.", te: "ఆయన్ని మర్యాదగా ప్రోత్సహించి, ప్రయత్నం ఆపొద్దని చెప్పండి." },
        replies: [
          { say: "Many people have done it. Don't give up.", good: true, skill: "polite" },
          {
            say: "That's a dirty habit. Shame on you.",
            good: false,
            skill: "polite",
            react: { en: "I know it's bad. That's why I need help.", te: "అది చెడ్డదని నాకు తెలుసు. అందుకే సాయం కావాలి." },
          },
        ],
      },
      {
        partner: "When the craving comes, I give in. Maybe I should cut down first?",
        te: "తాగాలనే కోరిక వస్తే లొంగిపోతాను. ముందు కొంచెం తగ్గిస్తే మంచిదేమో?",
        hint: { en: "Agree, and suggest a little less every week.", te: "ఒప్పుకుని, ప్రతి వారం కొంచెం తగ్గించమని సూచించండి." },
        replies: [
          { say: "Good idea. Cut down a little every week.", good: true, skill: "habits" },
          { say: "Good idea. Cut down little little every week.", good: false, skill: "habits", fixIt: "indian-english" },
        ],
      },
      {
        partner: "Thank you. I'll try from tomorrow.",
        te: "థాంక్స్. రేపటి నుంచి ప్రయత్నిస్తాను.",
        hint: { en: "Say you are happy, and invite him to walk with you tomorrow morning.", te: "సంతోషంగా ఉందని చెప్పి, రేపు పొద్దున మీతో నడవడానికి రమ్మని పిలవండి." },
        replies: [
          { say: "Wonderful! Come for a walk with me tomorrow morning.", good: true, skill: "polite" },
          { say: "Wonderful! Come for walk with me tomorrow morning.", good: false, skill: "polite", fixIt: "article" },
        ],
      },
    ],
  },
};
