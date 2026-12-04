import type { Lesson } from "../../types";

/** Week 97, Day 2 (CURRICULUM §6): purpose with to, in order to and so that — During Ramzan, people eat sehri before dawn so that they can fast all day. */
export const day: Lesson = {
  id: "traditions-so-that",
  kind: "lesson",
  title: { en: "So That They Can Fast", te: "ఉపవాసం ఉండటానికి" },
  subtitle: "to, in order to, so that",
  summary: {
    en: "Say why a custom is followed: During Ramzan, people eat sehri before dawn so that they can fast all day.",
    te: "ఒక ఆచారం ఎందుకు పాటిస్తారో చెప్పడం నేర్చుకుందాం: During Ramzan, people eat sehri before dawn so that they can fast all day.",
  },
  seo: {
    title: "Saying Why With So That in English for Telugu Speakers",
    description:
      "Say People eat sehri before dawn so that they can fast all day. Learn to, in order to and so that. Simple lessons for Telugu speakers.",
  },
  pattern: [
    { text: "People", role: "who" },
    { text: "eat sehri", role: "action" },
    { text: "before dawn", role: "when" },
    { text: "so that they can fast", role: "what" },
  ],
  core: [
    { en: "Mango leaves are tied at the door to welcome the festival.", te: "పండుగకి స్వాగతం పలకడానికి గుమ్మానికి మామిడాకులు కడతారు.", extra: ["for"] },
    {
      en: "During Ramzan, people eat sehri before dawn so that they can fast all day.",
      te: "రంజాన్‌లో రోజంతా ఉపవాసం ఉండటానికి, తెల్లవారకముందే సెహ్రీ తింటారు.",
      extra: ["to"],
    },
    { en: "The fast is broken at sunset with dates and water.", te: "పొద్దుగూకగానే ఖర్జూరం, నీళ్ళతో ఉపవాసం విరమిస్తారు.", extra: ["in"] },
    { en: "Food is given to the poor so that everyone can enjoy Eid.", te: "అందరూ ఈద్ సంతోషంగా జరుపుకోవాలని పేదవాళ్ళకి ఆహారం ఇస్తారు.", extra: ["enjoys"] },
    { en: "I visit Salma on Eid to wish her and her family.", te: "ఈద్ రోజు సల్మా గారికి, వాళ్ళ ఇంట్లోవాళ్ళకి శుభాకాంక్షలు చెప్పడానికి వెళ్తాను.", extra: ["for"] },
    { en: "Iftar food is shared with neighbours so that nobody eats alone.", te: "ఎవరూ ఒంటరిగా తినకూడదని ఇఫ్తార్ భోజనం ఇరుగుపొరుగువాళ్ళతో పంచుకుంటారు.", extra: ["eat"] },
    { en: "People who are old or sick don't have to fast.", te: "పెద్దవయసువాళ్ళు, ఒంట్లో బాగాలేనివాళ్ళు ఉపవాసం ఉండక్కర్లేదు.", extra: ["doesn't"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Tell someone why you do one thing every day, with so that: I walk every morning so that I can stay fit.",
    te: "మీరు రోజూ చేసే ఒక పని ఎందుకు చేస్తారో so that తో ఎవరికైనా చెప్పండి: I walk every morning so that I can stay fit.",
  },
  words: [
    { en: "so that", te: "అలా జరగాలని (కారణం చెప్పడానికి)" },
    { en: "in order to", te: "చేయడానికి (కొంచెం ఫార్మల్‌గా)" },
    { en: "sehri", te: "సెహ్రీ: తెల్లవారకముందు తినే భోజనం" },
    { en: "iftar", te: "ఇఫ్తార్: సాయంత్రం ఉపవాసం విరమించే భోజనం" },
    { en: "sunset", te: "సూర్యాస్తమయం, పొద్దుగూకడం" },
  ],
  grammar: ["connectors", "gerunds-infinitives", "passive-voice"],
  topics: ["festivals", "neighbours", "food"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Saying why: to and so that", te: "ఎందుకో చెప్పడం: to, so that" },
      body: {
        en: "Telugu says ఉండటానికి or ఉండాలని. English uses to and a verb for a short reason, and so that with can for a longer one: so that they can fast.",
        te: "తెలుగులో 'ఉండటానికి', 'ఉండాలని' అంటాం. ఇంగ్లీష్‌లో చిన్న కారణానికి to + verb, పెద్దదానికి so that + can: so that they can fast.",
      },
      bridge: {
        te: ["రోజంతా ఉపవాసం ఉండటానికి", "తెల్లవారకముందే", "సెహ్రీ తింటారు"],
        en: [
          { text: "People", role: "who" },
          { text: "eat sehri", role: "action" },
          { text: "before dawn", role: "when" },
          { text: "so that they can fast", role: "what" },
        ],
      },
      examples: [
        { en: "Mango leaves are tied at the door to welcome the festival.", te: "పండుగకి స్వాగతం పలకడానికి గుమ్మానికి మామిడాకులు కడతారు." },
        { en: "During Ramzan, people eat sehri before dawn so that they can fast all day.", te: "రంజాన్‌లో రోజంతా ఉపవాసం ఉండటానికి, తెల్లవారకముందే సెహ్రీ తింటారు." },
        { en: "Food is given to the poor so that everyone can enjoy Eid.", te: "అందరూ ఈద్ సంతోషంగా జరుపుకోవాలని పేదవాళ్ళకి ఆహారం ఇస్తారు." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "To, in order to or so that?", te: "to ఆ, in order to ఆ, so that ఆ?" },
      items: [
        {
          form: "to + verb",
          useFor: { en: "The usual, short way to say why.", te: "ఎందుకో చెప్పే మామూలు, చిన్న పద్ధతి." },
          example: { en: "I visit Salma on Eid to wish her and her family.", te: "ఈద్ రోజు సల్మా గారికి, వాళ్ళ ఇంట్లోవాళ్ళకి శుభాకాంక్షలు చెప్పడానికి వెళ్తాను." },
        },
        {
          form: "in order to + verb",
          useFor: { en: "The same, a little more formal: for talks and notices.", te: "అదే అర్థం, కొంచెం ఫార్మల్‌గా: ప్రసంగాలు, నోటీసులకి." },
          example: { en: "Many people wake up at four in order to eat sehri.", te: "సెహ్రీ తినడానికి చాలామంది నాలుగింటికే లేస్తారు." },
        },
        {
          form: "so that + can",
          useFor: { en: "When the reason has its own who: so that they can, so that everyone can.", te: "కారణానికి వేరే మనిషి ఉన్నప్పుడు: so that they can, so that everyone can." },
          example: { en: "Food is given to the poor so that everyone can enjoy Eid.", te: "అందరూ ఈద్ సంతోషంగా జరుపుకోవాలని పేదవాళ్ళకి ఆహారం ఇస్తారు." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "preposition",
      wrong: "Mango leaves are tied at the door for welcome the festival.",
      right: "Mango leaves are tied at the door to welcome the festival.",
      why: {
        en: "Telugu పలకడానికి makes people say for, but before a verb English uses to.",
        te: "'పలకడానికి' లోని 'కి' వల్ల for అనేస్తాం; verb ముందు ఇంగ్లీష్‌లో to వాడాలి.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      wrong: "People eat sehri early so that they can to fast all day.",
      right: "People eat sehri early so that they can fast all day.",
      why: {
        en: "After can, use the plain verb with no to: can fast, can eat, can pray.",
        te: "can తర్వాత to రాదు, verb మాత్రమే: can fast, can eat, can pray.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "article",
      prompt: {
        en: "Your friend asks how the fast is ended in the evening during Ramzan. Tell him.",
        te: "రంజాన్‌లో సాయంత్రం ఉపవాసం ఎలా విరమిస్తారని మీ స్నేహితుడు అడిగారు. చెప్పండి.",
      },
      options: ["The fast is broken with dates and water.", "Fast is broken with dates and water.", "The fast is breaking with dates and water."],
      answer: 0,
      why: {
        en: "It is the day's fast that you both know, so it takes the; Telugu has no word like the.",
        te: "ఇద్దరికీ తెలిసిన ఆ రోజు ఉపవాసం కాబట్టి the కావాలి; తెలుగులో the లాంటి పదం లేదు.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "Food is given to the poor ___ everyone can enjoy Eid.",
      te: "అందరూ ఈద్ సంతోషంగా జరుపుకోవాలని పేదవాళ్ళకి ఆహారం ఇస్తారు.",
      options: ["so that", "in order to", "for"],
      answer: 0,
      why: {
        en: "A new who, everyone, comes next, so use so that; in order to needs a verb straight after it.",
        te: "తర్వాత everyone అనే కొత్త మనిషి వస్తున్నారు, అందుకే so that; in order to తర్వాత వెంటనే verb రావాలి.",
      },
    },
    {
      id: "p3",
      type: "choose",
      prompt: {
        en: "Your friend asks why Ayesha gets up so early during Ramzan. Explain.",
        te: "రంజాన్‌లో ఆయేషా గారు అంత పొద్దున్నే ఎందుకు లేస్తారని మీ స్నేహితుడు అడిగారు. వివరించండి.",
      },
      options: ["She wakes up early to eat sehri.", "She wakes up early for eat sehri.", "She wake up early to eat sehri."],
      answer: 0,
      why: {
        en: "For one person, wakes takes s, and a reason with a verb takes to, not for.",
        te: "ఒక్కరి గురించి wakes కి s; verb తో కారణం చెప్తే for కాదు, to.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "he-she-s",
      sentence: "Iftar food is shared with neighbours so that nobody eat alone.",
      wrongIndex: 9,
      fix: "Iftar food is shared with neighbours so that nobody eats alone.",
      why: {
        en: "Nobody works like one person, so the verb takes s: eats, comes, sits.",
        te: "nobody ఒక్కరి లాంటిదే, అందుకే verb కి s: eats, comes, sits.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "state-ing",
      situation: {
        en: "A neighbour asks if you know about Ramzan. Say yes, you know a little about it from your friend Salma.",
        te: "రంజాన్ గురించి తెలుసా అని పొరుగువారు అడిగారు. మీ స్నేహితురాలు సల్మా గారి ద్వారా కొంచెం తెలుసని చెప్పండి.",
      },
      expected: ["Yes, I know a little about it from my friend Salma.", "Yes, I know a little from Salma.", "Yes, a little. My friend Salma told me about it."],
      options: [
        "Yes, I know a little about it from my friend Salma.",
        "Yes, I am knowing a little about it from my friend Salma.",
        "Yes, I know little bit about it from my friend Salma.",
      ],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      situation: {
        en: "A visitor asks why the shops in the old city stay open so late during Ramzan. Explain.",
        te: "రంజాన్‌లో పాతబస్తీలో షాపులు అంత రాత్రి వరకు ఎందుకు తెరిచి ఉంటాయని ఒక అతిథి అడిగారు. వివరించండి.",
      },
      expected: [
        "They stay open late so that people can shop after iftar.",
        "So that people can shop after iftar.",
        "They're open late so people can shop after iftar.",
      ],
      options: [
        "They stay open late so that people can shop after iftar.",
        "They stay open late so that people can to shop after iftar.",
        "They stay open late for people can shop after iftar.",
      ],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Ramzan next door", te: "పక్కింట్లో రంజాన్" },
    scene: {
      en: "It is the evening before Ramzan begins. Your neighbour Ayesha is coming back from the market with a big bag of dates.",
      te: "రంజాన్ మొదలయ్యే ముందు రోజు సాయంత్రం. మీ పొరుగావిడ ఆయేషా గారు పెద్ద సంచి నిండా ఖర్జూరంతో మార్కెట్ నుంచి వస్తున్నారు.",
    },
    partner: { en: "Ayesha (your neighbour)", te: "ఆయేషా (మీ పొరుగావిడ)" },
    skills: [
      { id: "why", label: { en: "Asking and saying why", te: "ఎందుకో అడగడం, చెప్పడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Good evening! Ramzan starts tomorrow, so I'll get up at four every day.",
        te: "గుడ్ ఈవెనింగ్! రేపటి నుంచి రంజాన్, అందుకే రోజూ నాలుగింటికే లేస్తాను.",
        hint: { en: "Greet her, and ask politely why she gets up so early.", te: "నమస్కారం చెప్పి, అంత పొద్దున్నే ఎందుకు లేస్తారో మర్యాదగా అడగండి." },
        replies: [
          { say: "Good evening! May I ask why you get up so early?", good: true, skill: "why" },
          { say: "Good evening! Why you get up so early?", good: false, skill: "why", fixIt: "question" },
        ],
      },
      {
        partner: "I eat sehri before dawn so that I can fast all day.",
        te: "రోజంతా ఉపవాసం ఉండటానికి తెల్లవారకముందే సెహ్రీ తింటాను.",
        hint: { en: "Ask kindly if she can drink water during the day.", te: "పగలు నీళ్ళు తాగొచ్చా అని ఆప్యాయంగా అడగండి." },
        replies: [
          { say: "I see. Can you drink water during the day?", good: true, skill: "why" },
          {
            say: "No food all day? That sounds silly to me.",
            good: false,
            skill: "polite",
            react: { en: "It's not silly for us. It teaches patience.", te: "మాకు అది వింత కాదండీ. అది ఓపిక నేర్పిస్తుంది." },
          },
        ],
      },
      {
        partner: "No, not even water, till sunset. Then we break the fast with dates.",
        te: "లేదు, పొద్దుగూకే వరకు నీళ్ళు కూడా తాగం. తర్వాత ఖర్జూరంతో ఉపవాసం విరమిస్తాం.",
        hint: { en: "Say you know a little about iftar, and check that it is the evening meal.", te: "ఇఫ్తార్ గురించి కొంచెం తెలుసని చెప్పి, అది సాయంత్రపు భోజనమే కదా అని నిర్ధారించుకోండి." },
        replies: [
          { say: "I know a little about iftar. It's the evening meal, isn't it?", good: true, skill: "why" },
          { say: "I am knowing a little about iftar. It's the evening meal, isn't it?", good: false, skill: "why", fixIt: "state-ing" },
        ],
      },
      {
        partner: "Yes! Please come for iftar on Friday, just before sunset.",
        te: "అవును! శుక్రవారం పొద్దుగూకే ముందు ఇఫ్తార్‌కి రండి.",
        hint: { en: "Accept happily, and thank her for inviting you.", te: "సంతోషంగా ఒప్పుకుని, పిలిచినందుకు థాంక్స్ చెప్పండి." },
        replies: [
          { say: "Thank you so much! I'd love to come on Friday.", good: true, skill: "polite" },
          { say: "Thank you so much! I'd love to coming on Friday.", good: false, skill: "polite" },
        ],
      },
    ],
  },
};
