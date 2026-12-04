import type { Lesson } from "../../types";

/** Week 111, Day 4 (CURRICULUM §6): a few or few, a little or little (enough or almost none) — getting ready for a club meeting. */
export const day: Lesson = {
  id: "both-either-a-few-or-few",
  kind: "lesson",
  title: { en: "A Few or Few?", te: "కొన్ని ఉన్నాయా, దాదాపు లేవా?" },
  subtitle: "a few came early; few came",
  summary: {
    en: "Learn the difference between some and almost none: A few people came early, so we started on time. There's little water in the tank.",
    te: "'కొంచెం ఉంది', 'దాదాపు లేదు' మధ్య తేడా నేర్చుకుందాం: A few people came early, so we started on time. There's little water in the tank.",
  },
  seo: {
    title: "A Few or Few, A Little or Little in English for Telugu Speakers",
    description:
      "Say A few people came early and There's little water in the tank. Simple lessons for Telugu speakers on a few, few, a little and little.",
  },
  pattern: [
    { text: "A few people", role: "who" },
    { text: "came", role: "action" },
    { text: "early.", role: "when" },
  ],
  core: [
    { en: "A few people came early, so we started on time.", te: "కొంతమంది ముందే వచ్చారు, అందుకే టైమ్‌కి మొదలుపెట్టాం.", extra: ["peoples"] },
    { en: "There's little water in the tank, so let's use it carefully.", te: "ట్యాంక్‌లో నీళ్ళు చాలా తక్కువ ఉన్నాయి, జాగ్రత్తగా వాడదాం.", extra: ["few"] },
    { en: "Few members came because of the rain.", te: "వర్షం వల్ల ఎక్కువమంది సభ్యులు రాలేదు.", extra: ["less"] },
    { en: "We have a little time before the meeting starts.", te: "మీటింగ్ మొదలవ్వడానికి ఇంకా కొంచెం టైమ్ ఉంది.", extra: ["few"] },
    { en: "Only a few chairs are left. Let's bring some more.", te: "కొన్ని కుర్చీలే మిగిలాయి. ఇంకొన్ని తెద్దాం.", extra: ["is"] },
    { en: "There's hardly any tea left, but we have plenty of biscuits.", te: "టీ దాదాపు అయిపోయింది, కానీ బిస్కెట్లు బోలెడు ఉన్నాయి.", extra: ["little"] },
    { en: "Quite a few members offered to help.", te: "చాలామంది సభ్యులు సాయం చేస్తామన్నారు.", extra: ["much"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Look in your kitchen today. Say one thing you have a little of, and one you have little of: There's a little rice, but little sugar.",
    te: "ఈ రోజు మీ వంటింట్లో చూడండి. కొంచెం ఉన్నది ఒకటి, దాదాపు లేనిది ఒకటి చెప్పండి: There's a little rice, but little sugar.",
  },
  words: [
    { en: "few", te: "చాలా తక్కువ (లెక్కపెట్టేవి), దాదాపు లేవు" },
    { en: "little", te: "చాలా తక్కువ (లెక్కపెట్టలేనివి), దాదాపు లేదు" },
    { en: "hardly any", te: "దాదాపు ఏమీ లేదు" },
    { en: "quite a few", te: "చాలానే, బాగానే" },
    { en: "turnout", te: "వచ్చినవాళ్ళ సంఖ్య, హాజరు" },
  ],
  grammar: ["plurals-countable", "articles", "there-is-are"],
  topics: ["neighbours", "people", "food"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "A few is some; few is not enough", te: "A few అంటే కొన్ని; few అంటే దాదాపు లేవు" },
      body: {
        en: "A few and a little are happy words: some, enough. Few and little are sad words: almost none. Use few for things you count, and little for things you can't count.",
        te: "A few, a little అంటే కొంచెం ఉంది, సరిపోతుంది. Few, little అంటే దాదాపు లేదు. లెక్కపెట్టేవాటికి few, లెక్కపెట్టలేనివాటికి little.",
      },
      bridge: {
        te: ["కొంతమంది", "ముందే", "వచ్చారు"],
        en: [
          { text: "A few people", role: "who" },
          { text: "came", role: "action" },
          { text: "early.", role: "when" },
        ],
      },
      examples: [
        { en: "A few people came early, so we started on time.", te: "కొంతమంది ముందే వచ్చారు, అందుకే టైమ్‌కి మొదలుపెట్టాం." },
        { en: "There's hardly any tea left, but we have plenty of biscuits.", te: "టీ దాదాపు అయిపోయింది, కానీ బిస్కెట్లు బోలెడు ఉన్నాయి." },
        { en: "Quite a few members offered to help.", te: "చాలామంది సభ్యులు సాయం చేస్తామన్నారు." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Some or almost none?", te: "కొంచెం ఉందా, దాదాపు లేదా?" },
      items: [
        {
          form: "a few + people, chairs",
          useFor: { en: "Some, and that is good.", te: "కొన్ని ఉన్నాయి, అది మంచిదే." },
          example: { en: "A few people came early, so we started on time.", te: "కొంతమంది ముందే వచ్చారు, అందుకే టైమ్‌కి మొదలుపెట్టాం." },
        },
        {
          form: "few + people, chairs",
          useFor: { en: "Not many, and that is a pity.", te: "ఎక్కువ లేవు, అది బాధగా." },
          example: { en: "Few members came because of the rain.", te: "వర్షం వల్ల ఎక్కువమంది సభ్యులు రాలేదు." },
        },
        {
          form: "a little + water, time",
          useFor: { en: "Some of a thing you can't count; enough.", te: "లెక్కపెట్టలేనిది కొంచెం ఉంది; సరిపోతుంది." },
          example: { en: "We have a little time before the meeting starts.", te: "మీటింగ్ మొదలవ్వడానికి ఇంకా కొంచెం టైమ్ ఉంది." },
        },
        {
          form: "little + water, time",
          useFor: { en: "Almost none of it; be careful.", te: "దాదాపు లేదు; జాగ్రత్త." },
          example: { en: "There's little water in the tank, so let's use it carefully.", te: "ట్యాంక్‌లో నీళ్ళు చాలా తక్కువ ఉన్నాయి, జాగ్రత్తగా వాడదాం." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "plural",
      wrong: "There's a few water in the tank.",
      right: "There's a little water in the tank.",
      why: {
        en: "Water can't be counted, so it takes a little; a few is for things like chairs or people.",
        te: "నీళ్ళని లెక్కపెట్టలేం, అందుకే a little; a few అనేది కుర్చీలు, మనుషులు లాంటివాటికి.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "he-she-s",
      wrong: "Our secretary always arrive early.",
      right: "Our secretary always arrives early.",
      why: {
        en: "For one person and a habit, the verb takes s; Telugu shows the person in the verb ending instead.",
        te: "ఒక్కరి అలవాటు గురించి అయితే verb కి s; తెలుగులో ఎవరో verb చివర్లోనే తెలుస్తుంది.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "Only three members came to the meeting. The secretary is sad that almost nobody came. What does he say?",
        te: "మీటింగ్‌కి ముగ్గురే వచ్చారు. దాదాపు ఎవరూ రాలేదని secretary గారు బాధపడుతున్నారు. ఆయన ఏమంటారు?",
      },
      options: ["Few people came today.", "A few people came today.", "Little people came today."],
      answer: 0,
      why: {
        en: "Few without a shows it was not enough; a few sounds content, and little is for things you can't count.",
        te: "a లేని few అంటే సరిపోలేదని; a few అంటే సంతోషంగా, little లెక్కపెట్టలేనివాటికి.",
      },
    },
    {
      id: "p2",
      type: "passage",
      kind: "notice",
      heading: "Gandhi Nagar Senior Citizens Club",
      lines: [
        "Dear members,",
        "Our monthly meeting is on Sunday, 14 July, at 5 pm in the community hall.",
        "Last month, few members came because of the heavy rain.",
        "We hope for a good turnout this time, so please bring a friend along.",
        "We have only a few chairs, so please bring a folding chair if you can.",
        "There is little space for parking, so please come by auto or on foot.",
        "Tea and a few snacks will be served after the meeting.",
        "Mr Narayana will talk about safe banking for senior citizens.",
        "Secretary, Gandhi Nagar Senior Citizens Club",
      ],
      questions: [
        {
          prompt: { en: "Why did few members come last month?", te: "పోయిన నెల ఎక్కువమంది ఎందుకు రాలేదు?" },
          options: ["Because of the rain", "Because of the parking", "Because there were no chairs"],
          answer: 0,
          why: {
            en: "The third line gives the weather as the reason for the small group.",
            te: "మూడో లైన్ ప్రకారం తక్కువమంది రావడానికి కారణం వాతావరణం.",
          },
        },
        {
          prompt: { en: "Why should members come by auto or on foot?", te: "సభ్యులు auto లో గానీ నడిచి గానీ ఎందుకు రావాలి?" },
          options: ["There's little space for parking.", "The hall is next to the bus stand.", "Autos are free on Sundays."],
          answer: 0,
          why: {
            en: "The sixth line says there is almost no room to keep vehicles.",
            te: "ఆరో లైన్ ప్రకారం బండ్లు పెట్టడానికి దాదాపు చోటు లేదు.",
          },
        },
        {
          prompt: { en: "What can members bring to the meeting?", te: "సభ్యులు మీటింగ్‌కి ఏం తీసుకురావచ్చు?" },
          options: ["A friend and a folding chair", "Tea and snacks", "Their bank passbook"],
          answer: 0,
          why: {
            en: "Lines four and five ask for one more person and a seat, as the club is short of chairs.",
            te: "నాలుగు, ఐదు లైన్లలో ఇంకొకరిని, ఒక కుర్చీని తెమ్మన్నారు; club లో కుర్చీలు తక్కువ.",
          },
        },
      ],
    },
    {
      id: "p3",
      type: "fillBlank",
      sentence: "We have ___ time before the meeting, so let's set up the chairs.",
      te: "మీటింగ్‌కి ఇంకా కొంచెం టైమ్ ఉంది, కుర్చీలు సర్దేద్దాం.",
      options: ["a little", "a few", "few"],
      answer: 0,
      why: {
        en: "Time can't be counted, so it takes a little; the word so shows there is still enough.",
        te: "టైమ్‌ని లెక్కపెట్టలేం, అందుకే a little; so అన్న మాట ఇంకా సరిపడా ఉందని చూపిస్తుంది.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "article",
      sentence: "We need few more chairs for the meeting.",
      wrongIndex: 2,
      fix: "We need a few more chairs for the meeting.",
      why: {
        en: "You want some more chairs, so English needs a before few; few alone would mean almost none.",
        te: "ఇంకొన్ని కుర్చీలు కావాలి, అందుకే few ముందు a కావాలి; few ఒక్కటే అంటే దాదాపు లేవని.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "plural",
      situation: {
        en: "Your friend asks if there's any milk for tea. There's some, enough for two cups.",
        te: "టీకి పాలు ఉన్నాయా అని స్నేహితులు అడిగారు. రెండు కప్పులకి సరిపడా కొంచెం ఉన్నాయి.",
      },
      expected: ["Yes, there's a little milk.", "There's a little milk left.", "Yes, a little. Enough for two cups."],
      options: ["Yes, there's a little milk.", "Yes, there's a few milk.", "Yes, there's little milk."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "negative-answer",
      situation: {
        en: "A club member who missed the meeting asks: Not many people came, did they? Only five came.",
        te: "మీటింగ్‌కి రాలేకపోయిన ఒక club member Not many people came, did they? అని అడిగారు. ఐదుగురే వచ్చారు.",
      },
      expected: ["No, only a few came.", "No, very few people came.", "No, only five came."],
      options: ["No, only a few came.", "Yes, only a few came.", "No, only a little came."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Getting ready for the club meeting", te: "club మీటింగ్‌కి ఏర్పాట్లు" },
    scene: {
      en: "The club meeting starts in an hour. Imran, the club secretary, is arranging things with you in the hall.",
      te: "club మీటింగ్ ఇంకో గంటలో మొదలవుతుంది. club secretary ఇమ్రాన్ గారు హాల్‌లో మీతో కలిసి ఏర్పాట్లు చేస్తున్నారు.",
    },
    partner: { en: "Imran (the club secretary)", te: "ఇమ్రాన్ (club secretary)" },
    voice: "b",
    skills: [
      { id: "few", label: { en: "A few, a little, hardly any", te: "కొంచెం, దాదాపు లేదు" } },
      { id: "polite", label: { en: "Helping kindly", te: "మర్యాదగా సాయం చేయడం" } },
    ],
    turns: [
      {
        partner: "Hello! Thanks for coming early. How many chairs do we have?",
        te: "హలో! ముందే వచ్చినందుకు థాంక్స్. మన దగ్గర ఎన్ని కుర్చీలు ఉన్నాయి?",
        hint: { en: "Say there are only some chairs, and about twenty more are needed.", te: "కొన్ని కుర్చీలే ఉన్నాయని, ఇంకో ఇరవై దాకా కావాలని చెప్పండి." },
        replies: [
          { say: "We have only a few chairs. We need about twenty more.", good: true, skill: "few" },
          { say: "We have only a few chair. We need about twenty more.", good: false, skill: "few", fixIt: "plural" },
        ],
      },
      {
        partner: "I'll ask the temple office for more. What about snacks?",
        te: "గుడి ఆఫీస్ వాళ్ళని ఇంకొన్ని అడుగుతాను. snacks సంగతేంటి?",
        hint: { en: "Say there are some packets of biscuits, but almost no samosas.", te: "కొన్ని బిస్కెట్ ప్యాకెట్లు ఉన్నాయని, కానీ సమోసాలు దాదాపు లేవని చెప్పండి." },
        replies: [
          { say: "There are a few packets of biscuits, but hardly any samosas.", good: true, skill: "few" },
          { say: "There are a little packets of biscuits, but hardly any samosas.", good: false, skill: "few" },
        ],
      },
      {
        partner: "Hmm. And is there enough water for tea?",
        te: "హ్మ్. టీకి సరిపడా నీళ్ళు ఉన్నాయా?",
        hint: { en: "Say there's very little, and offer to buy a water can.", te: "చాలా తక్కువ ఉన్నాయని చెప్పి, ఒక water can కొనుక్కొస్తానని చెప్పండి." },
        replies: [
          { say: "There's very little water. I'll buy a water can from the shop.", good: true, skill: "few" },
          {
            say: "Why are you asking me? You're the secretary!",
            good: false,
            skill: "polite",
            react: { en: "Sorry, I thought we were doing this together.", te: "సారీ అండీ, మనం కలిసి చేస్తున్నాం అనుకున్నాను." },
          },
        ],
      },
      {
        partner: "Thank you so much. Very few members help like you do.",
        te: "చాలా థాంక్స్. మీలాగా సాయం చేసేవాళ్ళు చాలా తక్కువ.",
        hint: { en: "Say it's no trouble, and say when you will be back.", te: "ఇబ్బందేమీ లేదని చెప్పి, ఎప్పుడు తిరిగి వస్తారో చెప్పండి." },
        replies: [
          { say: "It's no trouble at all. I'll be back in ten minutes.", good: true, skill: "polite" },
          { say: "It's no trouble at all. I will back in ten minutes.", good: false, skill: "polite", fixIt: "be" },
        ],
      },
    ],
  },
};
