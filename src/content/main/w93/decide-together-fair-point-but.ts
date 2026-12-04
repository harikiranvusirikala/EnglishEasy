import type { Lesson } from "../../types";

/** Week 93, Day 4 (CURRICULUM §6): agreeing fully, partly and not, and finding a middle way — That's a fair point, but the cost is too high. Why don't we try it for one month and then decide? */
export const day: Lesson = {
  id: "decide-together-fair-point-but",
  kind: "lesson",
  title: { en: "Fair Point, But …", te: "నిజమే, కానీ …" },
  subtitle: "agree fully, partly or not, then meet in the middle",
  summary: {
    en: "Learn to agree fully, partly or not at all, and find a middle way: That's a fair point, but the cost is too high. Why don't we try it for one month and then decide?",
    te: "పూర్తిగా, కొంతవరకు ఒప్పుకోవడం, ఒప్పుకోకపోవడం, మధ్యే మార్గం వెతకడం నేర్చుకుందాం: That's a fair point, but the cost is too high. Why don't we try it for one month and then decide?",
  },
  seo: {
    title: "Agreeing Partly and Finding a Middle Way in English for Telugu Speakers",
    description:
      "Say That's a fair point, but the cost is too high and Why don't we try it for one month? Simple lessons for Telugu speakers.",
  },
  pattern: [
    { text: "That's", role: "who" },
    { text: "a fair point,", role: "what" },
    { text: "but the cost", role: "who" },
    { text: "is too high.", role: "action" },
  ],
  core: [
    { en: "That's a fair point, but the cost is too high.", te: "మీరు చెప్పింది నిజమే, కానీ ఖర్చు మరీ ఎక్కువ.", extra: ["much"] },
    { en: "Why don't we try it for one month and then decide?", te: "ఒక నెల చేసి చూసి, తర్వాత నిర్ణయిద్దామా?", extra: ["not"] },
    { en: "I agree with you up to a point.", te: "మీరు చెప్పినదానితో కొంతవరకు ఒప్పుకుంటాను.", extra: ["agreeing"] },
    { en: "How about a smaller idol and a bigger lunch for everyone?", te: "విగ్రహం కొంచెం చిన్నదిగా, అందరికీ భోజనం కొంచెం పెద్దగా పెడితే ఎలా ఉంటుంది?", extra: ["more"] },
    { en: "I'm afraid I don't agree with that.", te: "సారీ అండీ, దానితో నేను ఒప్పుకోలేను.", extra: ["am"] },
    { en: "We could have a clay idol this year, as a middle way.", te: "ఈ సంవత్సరం మధ్యే మార్గంగా మట్టి విగ్రహం పెట్టొచ్చు.", extra: ["mud"] },
    { en: "Let's agree to disagree on the music and move on.", te: "మ్యూజిక్ విషయంలో ఎవరి అభిప్రాయం వారిదే అనుకుని ముందుకు వెళ్దాం.", extra: ["moving"] },
  ],
  key: [0, 1, 2, 4],
  tryToday: {
    en: "When you hear an idea today, on TV or from a friend, tell yourself in English how far you agree: completely, up to a point, or not.",
    te: "ఈ రోజు TV లోనో, స్నేహితుల దగ్గరో ఒక ఆలోచన విన్నప్పుడు, మీరు ఎంతవరకు ఒప్పుకుంటారో ఇంగ్లీష్‌లో మనసులో చెప్పుకోండి: పూర్తిగా, కొంతవరకు, లేదా అస్సలు ఒప్పుకోరు.",
  },
  words: [
    { en: "fair point", te: "సరైన మాట, నిజమే" },
    { en: "compromise", te: "రాజీ, ఇద్దరూ కొంచెం తగ్గడం" },
    { en: "middle way", te: "మధ్యే మార్గం" },
    { en: "trial period", te: "ప్రయోగంగా చూసే గడువు" },
    { en: "agree to disagree", te: "ఎవరి అభిప్రాయం వారిదే అని వదిలేయడం" },
  ],
  grammar: ["politeness-softening", "connectors", "comparatives-superlatives"],
  topics: ["festivals", "money", "neighbours"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Agree a little, then add but", te: "కొంచెం ఒప్పుకుని, తర్వాత but" },
      body: {
        en: "First show you heard the other person: That's a fair point. Then give your worry after but. It sounds kind, not rude.",
        te: "ముందు అవతలివారి మాట విన్నారని చూపించండి: That's a fair point. తర్వాత but తో మీ అభ్యంతరం చెప్పండి. ఇది మర్యాదగా ఉంటుంది.",
      },
      bridge: {
        te: ["మీరు చెప్పింది నిజమే,", "కానీ ఖర్చు", "మరీ ఎక్కువ."],
        en: [
          { text: "That's", role: "who" },
          { text: "a fair point,", role: "what" },
          { text: "but the cost", role: "who" },
          { text: "is too high.", role: "action" },
        ],
      },
      examples: [
        { en: "That's a fair point, but the cost is too high.", te: "మీరు చెప్పింది నిజమే, కానీ ఖర్చు మరీ ఎక్కువ." },
        { en: "I agree with you up to a point.", te: "మీరు చెప్పినదానితో కొంతవరకు ఒప్పుకుంటాను." },
        { en: "Why don't we try it for one month and then decide?", te: "ఒక నెల చేసి చూసి, తర్వాత నిర్ణయిద్దామా?" },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "How much do you agree?", te: "మీరు ఎంతవరకు ఒప్పుకుంటున్నారు?" },
      items: [
        {
          form: "I completely agree.",
          useFor: { en: "You agree fully.", te: "పూర్తిగా ఒప్పుకుంటున్నారు." },
          example: { en: "I completely agree. A clay idol is better for the lake.", te: "పూర్తిగా ఒప్పుకుంటాను. చెరువుకి మట్టి విగ్రహమే మంచిది." },
        },
        {
          form: "That's a fair point, but …",
          useFor: { en: "You agree partly, and add your worry.", te: "కొంతవరకు ఒప్పుకుని, మీ అభ్యంతరం చేరుస్తున్నారు." },
          example: { en: "That's a fair point, but the cost is too high.", te: "మీరు చెప్పింది నిజమే, కానీ ఖర్చు మరీ ఎక్కువ." },
        },
        {
          form: "I'm afraid I don't agree.",
          useFor: { en: "You don't agree, but you say it kindly.", te: "ఒప్పుకోవట్లేదు, కానీ మర్యాదగా చెప్తున్నారు." },
          example: { en: "I'm afraid I don't agree with that.", te: "సారీ అండీ, దానితో నేను ఒప్పుకోలేను." },
        },
        {
          form: "Why don't we …?",
          useFor: { en: "You offer a middle way both sides can accept.", te: "రెండు వైపులవాళ్ళూ ఒప్పుకునే మధ్యే మార్గం సూచిస్తున్నారు." },
          example: { en: "Why don't we have a one-month trial period first?", te: "ముందు ఒక నెల ప్రయోగంగా చూద్దామా?" },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "state-ing",
      wrong: "I am understanding your point, but it's too costly.",
      right: "I understand your point, but it's too costly.",
      why: {
        en: "Understand happens in the mind, so it takes no -ing, even right now.",
        te: "understand మనసులో జరిగే పని, దానికి -ing రాదు, ఇప్పుడు జరుగుతున్నా సరే.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "question",
      wrong: "I am not agree with the music plan.",
      right: "I don't agree with the music plan.",
      why: {
        en: "Agree is a verb, so English says don't agree, not am not agree.",
        te: "agree ఒక verb, అందుకే am not agree కాదు, don't agree అనాలి.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "be",
      prompt: {
        en: "Mohan wants a big sound system for the festival. You are worried about the cost. Reply kindly.",
        te: "పండగకి పెద్ద sound system కావాలని మోహన్ గారు అంటున్నారు. ఖర్చు గురించి మీకు ఆందోళన. మర్యాదగా జవాబు చెప్పండి.",
      },
      options: [
        "That's a fair point, but the cost is a worry.",
        "That's a fair point, but the cost a worry.",
        "You are wrong. The cost is a worry.",
      ],
      answer: 0,
      why: {
        en: "Agree first, then add your worry; the cost needs is, which Telugu leaves out.",
        te: "ముందు ఒప్పుకుని తర్వాత మీ ఆందోళన చెప్పండి; the cost తర్వాత is కావాలి, తెలుగులో అది ఉండదు.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "Why don't we ___ a smaller idol this year?",
      te: "ఈ సంవత్సరం కొంచెం చిన్న విగ్రహం తెచ్చుకుందామా?",
      options: ["get", "getting", "to get"],
      answer: 0,
      why: {
        en: "Why don't we is followed by the plain verb, with no -ing and no to.",
        te: "Why don't we తర్వాత verb నేరుగా వస్తుంది; -ing గానీ to గానీ రావు.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "question",
      prompt: {
        en: "Half the members want loud music every night, and half want none. Offer a middle way.",
        te: "సగం మంది రోజూ రాత్రి పెద్ద సౌండ్‌తో మ్యూజిక్ కావాలంటున్నారు, సగం మంది అసలు వద్దంటున్నారు. మధ్యే మార్గం సూచించండి.",
      },
      options: [
        "Why don't we have music on one evening only?",
        "Why we don't have music on one evening only?",
        "We will have music every evening. That's final.",
      ],
      answer: 0,
      why: {
        en: "In a suggestion, don't comes right after why and before we; Telugu has no such order.",
        te: "సూచనలో why తర్వాత వెంటనే don't, ఆ తర్వాతే we; తెలుగులో ఈ వరుస ఉండదు.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "he-she-s",
      sentence: "Mohan want a bigger stage, but I think it's too costly.",
      wrongIndex: 1,
      fix: "Mohan wants a bigger stage, but I think it's too costly.",
      why: {
        en: "One person, like he or she, takes s on the verb, so want becomes wants.",
        te: "ఒక్కరైతే (he, she లాగా) verb కి s వస్తుంది: want కాదు, wants.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "state-ing",
      situation: {
        en: "Fatima says a good lunch for everyone is better than fireworks. You agree with her completely.",
        te: "బాణసంచా కంటే అందరికీ మంచి భోజనం పెట్టడం మేలని ఫాతిమా గారు అంటున్నారు. మీరు పూర్తిగా ఒప్పుకుంటున్నారు.",
      },
      expected: ["I completely agree with Fatima.", "I completely agree.", "I agree with you completely, Fatima."],
      options: ["I completely agree with Fatima.", "I am completely agreeing with Fatima.", "I completely agree to Fatima."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      situation: {
        en: "Kumar wants to cancel the cultural programme to save money. You don't agree. Say so kindly.",
        te: "డబ్బు మిగల్చడానికి సాంస్కృతిక కార్యక్రమం రద్దు చేద్దామని కుమార్ గారు అంటున్నారు. మీరు ఒప్పుకోరు. మర్యాదగా చెప్పండి.",
      },
      expected: ["I'm afraid I don't agree.", "I'm afraid I don't agree with that.", "Sorry, I don't agree with that."],
      options: ["I'm afraid I don't agree.", "I'm afraid I am not agree.", "No, that is a stupid idea."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "The Ganesh festival budget", te: "వినాయక చవితి బడ్జెట్" },
    scene: {
      en: "The colony's Ganesh festival committee is planning the budget. Srinivas wants to spend much more than last year.",
      te: "కాలనీ వినాయక చవితి కమిటీ బడ్జెట్ ప్లాన్ చేస్తోంది. పోయిన సంవత్సరం కంటే చాలా ఎక్కువ ఖర్చు పెడదామని శ్రీనివాస్ గారు అంటున్నారు.",
    },
    partner: { en: "Srinivas (a committee member)", te: "శ్రీనివాస్ (కమిటీ మెంబర్)" },
    voice: "b",
    skills: [
      { id: "agree", label: { en: "Agreeing partly and finding a middle way", te: "కొంతవరకు ఒప్పుకోవడం, మధ్యే మార్గం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "People from other colonies come too. We need a ten-foot idol and a DJ!",
        te: "వేరే కాలనీలవాళ్ళు కూడా వస్తారు. పది అడుగుల విగ్రహం, DJ కావాలి!",
        hint: { en: "Accept his point, then say the cost worries you.", te: "ఆయన మాటని ఒప్పుకుని, ఖర్చే మీ ఆందోళన అని చెప్పండి." },
        replies: [
          { say: "That's a fair point, but the cost is too high.", good: true, skill: "agree" },
          {
            say: "You are wrong. Nobody comes from other colonies.",
            good: false,
            skill: "polite",
            react: { en: "Last year two hundred people came! I counted them myself.", te: "పోయిన సంవత్సరం రెండొందల మంది వచ్చారు! నేనే లెక్కపెట్టాను." },
          },
        ],
      },
      {
        partner: "But it's only once a year. Everyone gives five hundred rupees anyway.",
        te: "కానీ సంవత్సరానికి ఒక్కసారే కదా. ఎలాగూ అందరూ ఐదొందలు ఇస్తారు.",
        hint: { en: "Agree only partly, and say some neighbours can't give more this year.", te: "కొంతవరకే ఒప్పుకుని, కొందరు ఇరుగుపొరుగు ఈసారి ఎక్కువ ఇవ్వలేరని చెప్పండి." },
        replies: [
          { say: "I agree up to a point, but some neighbours can't give more.", good: true, skill: "agree" },
          { say: "I am agreeing up to a point, but some neighbours can't give more.", good: false, skill: "agree", fixIt: "state-ing" },
        ],
      },
      {
        partner: "Hmm. So what do you suggest?",
        te: "హ్మ్. అయితే మీరేం సూచిస్తారు?",
        hint: { en: "Offer a middle way: a smaller clay idol, and music on the last day only.", te: "మధ్యే మార్గం సూచించండి: చిన్న మట్టి విగ్రహం, చివరి రోజు మాత్రమే మ్యూజిక్." },
        replies: [
          { say: "Why don't we get a smaller clay idol, and have music on the last day?", good: true, skill: "agree" },
          { say: "Why we don't get a smaller clay idol, and have music on the last day?", good: false, skill: "agree", fixIt: "question" },
        ],
      },
      {
        partner: "A clay idol is better for the lake too. All right, it's a fair compromise.",
        te: "మట్టి విగ్రహం చెరువుకి కూడా మంచిది. సరే, ఇది సరైన రాజీ.",
        hint: { en: "Say you're glad, and suggest taking the plan to the committee on Sunday.", te: "సంతోషమని చెప్పి, ఆదివారం ఈ plan ని కమిటీ ముందు పెడదామని సూచించండి." },
        replies: [
          { say: "I'm glad. Shall we take it to the committee on Sunday?", good: true, skill: "polite" },
          { say: "I'm glad. Shall we take it to the committee in Sunday?", good: false, skill: "polite", fixIt: "preposition" },
        ],
      },
    ],
  },
};
