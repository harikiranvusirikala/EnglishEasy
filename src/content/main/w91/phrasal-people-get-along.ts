import type { Lesson } from "../../types";

/** Week 91, Day 1 (CURRICULUM §6): get along with, fall out, make up — I get along well with my new neighbours. They fell out last year, but they've made up now. */
export const day: Lesson = {
  id: "phrasal-people-get-along",
  kind: "lesson",
  title: { en: "We Get Along Well", te: "బాగా కలిసిపోతాం" },
  subtitle: "get along with, fall out, make up",
  summary: {
    en: "Talk about friends and neighbours: I get along well with my new neighbours. They fell out last year, but they've made up now.",
    te: "స్నేహితులు, పక్కింటివాళ్ళ గురించి మాట్లాడదాం: I get along well with my new neighbours. They fell out last year, but they've made up now.",
  },
  seo: {
    title: "Get Along, Fall Out and Make Up in English for Telugu Speakers",
    description:
      "Say I get along well with my neighbours and They've made up now. Simple lessons for Telugu speakers on phrasal verbs about friends.",
  },
  pattern: [
    { text: "I", role: "who" },
    { text: "get along well", role: "action" },
    { text: "with my new neighbours", role: "what" },
  ],
  core: [
    { en: "I get along well with my new neighbours.", te: "మా కొత్త పక్కింటివాళ్ళతో నేను బాగా కలిసిపోతాను.", extra: ["good"] },
    { en: "They fell out last year, but they've made up now.", te: "వాళ్ళు పోయిన ఏడాది గొడవ పడ్డారు, కానీ ఇప్పుడు మళ్ళీ కలిసిపోయారు.", extra: ["falled"] },
    { en: "Geetha gets along with everyone in our walking group.", te: "మా walking group లో గీత గారు అందరితో బాగా కలిసిపోతారు.", extra: ["get"] },
    { en: "We had a small quarrel, but we made up the next day.", te: "మా మధ్య చిన్న గొడవ అయింది, కానీ మర్నాడే మళ్ళీ కలిసిపోయాం.", extra: ["make"] },
    { en: "Don't fall out with old friends over small things.", te: "చిన్న చిన్న విషయాలకి పాత స్నేహితులతో గొడవ పెట్టుకోకండి.", extra: ["for"] },
    { en: "I have known Venkat since our school days, and we still get along.", te: "వెంకట్ గారు నాకు స్కూల్ రోజుల నుంచి తెలుసు, ఇప్పటికీ మేము బాగా కలిసిపోతాం.", extra: ["am"] },
    { en: "Are you on good terms with your neighbours now?", te: "ఇప్పుడు మీ పక్కింటివాళ్ళతో మంచిగా ఉంటున్నారా?", extra: ["in"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Tell someone today about a friend you get along with, and how long you have known them: I get along well with Padma. I've known her for twenty years.",
    te: "మీకు బాగా కుదిరే ఒక స్నేహితుల గురించి, వాళ్ళు ఎన్నేళ్ళుగా తెలుసో ఈ రోజు ఎవరికైనా చెప్పండి: I get along well with Padma. I've known her for twenty years.",
  },
  words: [
    { en: "get along", te: "బాగా కలిసిపోవడం, కుదరడం" },
    { en: "fall out", te: "గొడవ పడి దూరం అవ్వడం" },
    { en: "make up", te: "గొడవ తర్వాత మళ్ళీ కలిసిపోవడం" },
    { en: "quarrel", te: "గొడవ" },
    { en: "on good terms", te: "మంచి సంబంధాలతో ఉండటం" },
  ],
  grammar: ["phrasal-verbs", "present-perfect", "present-simple"],
  topics: ["people", "neighbours", "feelings"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Get along, fall out, make up", te: "కలిసిపోవడం, గొడవ, మళ్ళీ కలవడం" },
      body: {
        en: "Get along with someone means you are friendly and happy together. Fall out means you quarrel and stop talking. Make up means you become friends again.",
        te: "get along with అంటే ఒకరితో బాగా కుదరడం. fall out అంటే గొడవ పడి మాట్లాడటం మానేయడం; make up అంటే మళ్ళీ కలిసిపోవడం.",
      },
      bridge: {
        te: ["నేను", "మా కొత్త పక్కింటివాళ్ళతో", "బాగా కలిసిపోతాను"],
        en: [
          { text: "I", role: "who" },
          { text: "get along well", role: "action" },
          { text: "with my new neighbours", role: "what" },
        ],
      },
      examples: [
        { en: "I get along well with my new neighbours.", te: "మా కొత్త పక్కింటివాళ్ళతో నేను బాగా కలిసిపోతాను." },
        { en: "They fell out last year, but they've made up now.", te: "వాళ్ళు పోయిన ఏడాది గొడవ పడ్డారు, కానీ ఇప్పుడు మళ్ళీ కలిసిపోయారు." },
        { en: "Geetha gets along with everyone in our walking group.", te: "మా walking group లో గీత గారు అందరితో బాగా కలిసిపోతారు." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Friends, quarrels and friends again", te: "స్నేహం, గొడవ, మళ్ళీ స్నేహం" },
      items: [
        {
          form: "get along with",
          useFor: { en: "You are friendly with someone, with no problems.", te: "ఎవరితోనైనా ఏ గొడవా లేకుండా బాగా కుదిరితే." },
          example: { en: "Geetha gets along with everyone in our walking group.", te: "మా walking group లో గీత గారు అందరితో బాగా కలిసిపోతారు." },
        },
        {
          form: "fall out with",
          useFor: { en: "A quarrel, and you stop talking for a while.", te: "గొడవ పడి కొన్నాళ్ళు మాట్లాడుకోకపోతే." },
          example: { en: "Ramesh fell out with his cousin over a small loan.", te: "చిన్న అప్పు విషయంలో రమేష్ గారు వాళ్ళ కజిన్‌తో గొడవ పడ్డారు." },
        },
        {
          form: "make up",
          useFor: { en: "You become friends again after a quarrel.", te: "గొడవ తర్వాత మళ్ళీ కలిసిపోతే." },
          example: { en: "We had a small quarrel, but we made up the next day.", te: "మా మధ్య చిన్న గొడవ అయింది, కానీ మర్నాడే మళ్ళీ కలిసిపోయాం." },
        },
        {
          form: "be on good terms with",
          useFor: { en: "A calm, polite friendship, maybe not very close.", te: "ప్రశాంతమైన, మర్యాదైన సంబంధం; మరీ దగ్గర కాకపోయినా." },
          example: { en: "We are on good terms with everyone in the colony.", te: "కాలనీలో అందరితో మాకు మంచి సంబంధాలు ఉన్నాయి." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "duration",
      wrong: "I know Venkat since our school days.",
      right: "I have known Venkat since our school days.",
      why: {
        en: "With since or for, English uses have known. Telugu తెలుసు stays in the present, so we copy it.",
        te: "since, for ఉంటే have known వాడాలి. తెలుగులో 'తెలుసు' present లోనే ఉంటుంది, అందుకే ఈ తప్పు వస్తుంది.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "state-ing",
      wrong: "I am knowing Geetha very well.",
      right: "I know Geetha very well.",
      why: {
        en: "Know is a state, not an action, so English never puts -ing on it.",
        te: "know ఒక స్థితి, పని కాదు; అందుకే ఇంగ్లీష్‌లో దానికి -ing రాదు.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "A friend asks about your new neighbours. Say you are friendly with them.",
        te: "మీ కొత్త పక్కింటివాళ్ళ గురించి ఒక స్నేహితులు అడిగారు. వాళ్ళతో బాగా కుదిరిందని చెప్పండి.",
      },
      options: ["I get along well with them.", "I get along good with them.", "I get well along with them."],
      answer: 0,
      why: {
        en: "Get along stays together, and the word that tells how is well, not good.",
        te: "get along కలిసే ఉండాలి; ఎలా అని చెప్పే మాట well, good కాదు.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "They fell out last year, but they've ___ up now.",
      te: "వాళ్ళు పోయిన ఏడాది గొడవ పడ్డారు, కానీ ఇప్పుడు మళ్ళీ కలిసిపోయారు.",
      options: ["made", "make", "did"],
      answer: 0,
      why: {
        en: "After they've comes the done form of the verb, and for make that is made.",
        te: "they've తర్వాత verb మూడో రూపం వస్తుంది; make కి అది made.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "he-she-s",
      prompt: {
        en: "Tell a new walker about Geetha in your group.",
        te: "మీ గ్రూప్‌లోని గీత గారి గురించి ఒక కొత్త వాకర్‌కి చెప్పండి.",
      },
      options: ["Geetha gets along with everyone.", "Geetha get along with everyone.", "Geetha is get along with everyone."],
      answer: 0,
      why: {
        en: "One person, like Geetha, adds s to the verb; Telugu has no such change.",
        te: "ఒక్కరైతే (గీత గారి లాగా) verb కి s చేర్చాలి; తెలుగులో ఇలాంటి మార్పు ఉండదు.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "preposition",
      sentence: "Don't fall out with old friends for small things.",
      wrongIndex: 6,
      fix: "Don't fall out with old friends over small things.",
      why: {
        en: "For the cause of a quarrel, English says over. Telugu విషయాలకి makes us say for.",
        te: "గొడవకి కారణం చెప్పేటప్పుడు over వాడాలి. తెలుగు 'విషయాలకి' వల్ల for అనేస్తాం.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "duration",
      situation: {
        en: "Someone asks how long you have known your friend Venkat. You met him at school.",
        te: "మీ స్నేహితుడు వెంకట్ గారు ఎన్నేళ్ళుగా తెలుసని ఒకరు అడిగారు. ఆయన్ని స్కూల్‌లో కలిశారు.",
      },
      expected: ["I have known him since our school days.", "I've known him since school.", "I've known Venkat since our school days."],
      options: ["I have known him since our school days.", "I know him since our school days.", "I am knowing him from our school days."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "indian-english",
      situation: {
        en: "Two friends in your group had a quarrel. Now they are friends again. Tell Usha.",
        te: "మీ గ్రూప్‌లో ఇద్దరు స్నేహితులు గొడవ పడ్డారు. ఇప్పుడు మళ్ళీ కలిసిపోయారు. ఉష గారికి చెప్పండి.",
      },
      expected: ["They've made up now.", "They have made up now.", "They are friends again now."],
      options: ["They've made up now.", "They've make up now.", "They have made up now itself."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "A new face in the walking group", te: "walking group లో కొత్త ముఖం" },
    scene: {
      en: "It is six in the morning at the park gate. Mohan joined your walking group yesterday, and he walks next to you.",
      te: "పొద్దున ఆరింటికి పార్క్ గేట్ దగ్గర ఉన్నారు. మోహన్ గారు నిన్ననే మీ walking group లో చేరారు, మీ పక్కనే నడుస్తున్నారు.",
    },
    partner: { en: "Mohan (a new walker)", te: "మోహన్ (కొత్త వాకర్)" },
    voice: "b",
    skills: [
      { id: "phrasal", label: { en: "Talking about friends", te: "స్నేహితుల గురించి మాట్లాడటం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Good morning! I'm Mohan. I joined your group yesterday.",
        te: "గుడ్ మార్నింగ్! నేను మోహన్. నిన్ననే మీ గ్రూప్‌లో చేరాను.",
        hint: { en: "Welcome him, and tell him your name.", te: "ఆయనకి స్వాగతం చెప్పి, మీ పేరు చెప్పండి." },
        replies: [
          { say: "Good morning, Mohan! Welcome. I'm Kiran.", good: true, skill: "polite" },
          { say: "Good morning. Myself Kiran.", good: false, skill: "polite", fixIt: "indian-english" },
        ],
      },
      {
        partner: "Everyone seems very friendly here.",
        te: "ఇక్కడ అందరూ చాలా స్నేహంగా ఉన్నట్టున్నారు.",
        hint: { en: "Agree, and say the whole group is friendly with each other.", te: "ఒప్పుకుని, గ్రూప్‌లో అందరూ ఒకరితో ఒకరు బాగా కలిసిపోతారని చెప్పండి." },
        replies: [
          { say: "Yes, we all get along very well.", good: true, skill: "phrasal" },
          { say: "Yes, we all get along very good.", good: false, skill: "phrasal" },
        ],
      },
      {
        partner: "But Ramana and Suresh walk separately. Did they fall out?",
        te: "కానీ రమణ గారు, సురేష్ గారు విడివిడిగా నడుస్తున్నారు. గొడవ పడ్డారా?",
        hint: { en: "Say yes, they quarrelled last year, but they are friends again now.", te: "అవును, పోయిన ఏడాది గొడవ పడ్డారు, కానీ ఇప్పుడు మళ్ళీ స్నేహంగా ఉన్నారని చెప్పండి." },
        replies: [
          { say: "Yes, they fell out last year, but they've made up now.", good: true, skill: "phrasal" },
          { say: "Yes, they falled out last year, but they've made up now.", good: false, skill: "phrasal" },
          {
            say: "Those two fight like children. Don't talk to them.",
            good: false,
            skill: "polite",
            react: { en: "Oh! Well, I'll just be friendly with both of them.", te: "అయ్యో! సరే, నేను ఇద్దరితోనూ స్నేహంగానే ఉంటాను." },
          },
        ],
      },
      {
        partner: "That's good to hear. Shall we walk one more round?",
        te: "వినడానికి సంతోషంగా ఉంది. ఇంకో రౌండ్ నడుద్దామా?",
        hint: { en: "Agree happily, and say it is nice to have him in the group.", te: "సంతోషంగా ఒప్పుకుని, ఆయన గ్రూప్‌లో ఉండటం బాగుందని చెప్పండి." },
        replies: [
          { say: "Sure, let's go! It's nice to have you in the group.", good: true, skill: "polite" },
          { say: "Sure, let's go! It nice to have you in the group.", good: false, skill: "polite", fixIt: "be" },
        ],
      },
    ],
  },
};
