import type { Lesson } from "../../types";

/** Week 118, Day 5 (CURRICULUM §6): explaining a ceremony in order, with the passive and so that — First, the house is cleaned and a lamp is lit. */
export const day: Lesson = {
  id: "teaching-others-a-ritual",
  kind: "lesson",
  title: { en: "Explaining a Ritual Step by Step", te: "పూజ ఎలా చేస్తారో చెప్పడం" },
  subtitle: "is cleaned, is lit, so that",
  summary: {
    en: "Explain a ceremony to a visitor, step by step: First, the house is cleaned and a lamp is lit. Milk is boiled over so that there is always plenty.",
    te: "ఒక వేడుకని అతిథికి వరుసగా వివరించడం నేర్చుకుందాం: First, the house is cleaned and a lamp is lit. Milk is boiled over so that there is always plenty.",
  },
  seo: {
    title: "Explaining a Housewarming Ceremony in English for Telugu Speakers",
    description:
      "Say First, the house is cleaned and a lamp is lit. Explain a ceremony step by step with is done and so that. Simple lessons for Telugu speakers.",
  },
  pattern: [
    { text: "First,", role: "when" },
    { text: "the house", role: "who" },
    { text: "is cleaned", role: "action" },
  ],
  core: [
    { en: "First, the house is cleaned and a lamp is lit.", te: "ముందు ఇల్లు శుభ్రం చేసి, దీపం వెలిగిస్తారు.", extra: ["clean"] },
    { en: "The time for the ceremony is fixed by the priest.", te: "వేడుకకి ముహూర్తం పూజారి గారు పెడతారు.", extra: ["from"] },
    { en: "A small Ganesha puja is done before anything else.", te: "అన్నిటికంటే ముందు చిన్న వినాయక పూజ చేస్తారు.", extra: ["did"] },
    { en: "Milk is boiled over so that there is always plenty in the home.", te: "ఇంట్లో ఎప్పుడూ సమృద్ధిగా ఉండాలని పాలు పొంగిస్తారు.", extra: ["are"] },
    { en: "Guests are given a meal before they leave.", te: "అతిథులు వెళ్ళే ముందు వాళ్ళకి భోజనం పెడతారు.", extra: ["gave"] },
    { en: "Do you have a similar custom in your country?", te: "మీ దేశంలో కూడా ఇలాంటి ఆచారం ఉందా?", extra: ["Are"] },
    { en: "The new stove is lit at the auspicious time.", te: "మంచి ముహూర్తానికి కొత్త పొయ్యి వెలిగిస్తారు.", extra: ["in"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Think of one custom from your town. Explain it to someone in three steps, with is or are and a done word.",
    te: "మీ ఊరి ఒక ఆచారం గుర్తు చేసుకోండి. దాన్ని is లేదా are, done word తో మూడు steps లో ఎవరికైనా చెప్పండి.",
  },
  words: [
    { en: "ceremony", te: "వేడుక, కార్యక్రమం" },
    { en: "boil over", te: "పొంగడం (పాలు)" },
    { en: "plenty", te: "సమృద్ధి, కావలసినంత" },
    { en: "threshold", te: "గడప" },
    { en: "auspicious", te: "శుభప్రదమైన, మంచి (ముహూర్తం)" },
  ],
  grammar: ["passive-voice", "connectors", "present-simple"],
  topics: ["festivals", "home", "people"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Explaining a ceremony in order", te: "ఒక వేడుకని వరుసగా చెప్పడం" },
      body: {
        en: "When it doesn't matter who does a step, use is or are with a done word: the house is cleaned. Add so that to give the reason.",
        te: "ఎవరు చేస్తారో ముఖ్యం కాకపోతే is, are + done word వాడండి: the house is cleaned. కారణం చెప్పడానికి so that చేర్చండి.",
      },
      bridge: {
        te: ["ముందు", "ఇల్లు", "శుభ్రం చేస్తారు"],
        en: [
          { text: "First,", role: "when" },
          { text: "the house", role: "who" },
          { text: "is cleaned", role: "action" },
        ],
      },
      examples: [
        { en: "First, the house is cleaned and a lamp is lit.", te: "ముందు ఇల్లు శుభ్రం చేసి, దీపం వెలిగిస్తారు." },
        { en: "The time for the ceremony is fixed by the priest.", te: "వేడుకకి ముహూర్తం పూజారి గారు పెడతారు." },
        { en: "Milk is boiled over so that there is always plenty in the home.", te: "ఇంట్లో ఎప్పుడూ సమృద్ధిగా ఉండాలని పాలు పొంగిస్తారు." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "is done, are done, by or so that?", te: "is done, are done, by, so that: ఏది?" },
      items: [
        {
          form: "is + done word",
          useFor: { en: "One thing: the house, the lamp, the milk.", te: "ఒక్కటి: ఇల్లు, దీపం, పాలు." },
          example: { en: "First, the house is cleaned and a lamp is lit.", te: "ముందు ఇల్లు శుభ్రం చేసి, దీపం వెలిగిస్తారు." },
        },
        {
          form: "are + done word",
          useFor: { en: "More than one thing: flowers, guests.", te: "ఒకటి కంటే ఎక్కువ: పూలు, అతిథులు." },
          example: { en: "Turmeric and kumkum are put on the threshold.", te: "గడపకి పసుపు, కుంకుమ పెడతారు." },
        },
        {
          form: "… by the priest",
          useFor: { en: "Say who does it, when it matters.", te: "ఎవరు చేస్తారో ముఖ్యమైతే, by తో చెప్పండి." },
          example: { en: "The time for the ceremony is fixed by the priest.", te: "వేడుకకి ముహూర్తం పూజారి గారు పెడతారు." },
        },
        {
          form: "so that …",
          useFor: { en: "The reason for the step.", te: "ఆ step ఎందుకో చెప్పడానికి." },
          example: { en: "Milk is boiled over so that there is always plenty in the home.", te: "ఇంట్లో ఎప్పుడూ సమృద్ధిగా ఉండాలని పాలు పొంగిస్తారు." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "be",
      wrong: "First, the house cleaned and a lamp lit.",
      right: "First, the house is cleaned and a lamp is lit.",
      why: {
        en: "Without is, it sounds as if the house did the cleaning. A done word needs is or are before it.",
        te: "is లేకపోతే ఇల్లే శుభ్రం చేసినట్టు వినిపిస్తుంది. done word ముందు is గానీ are గానీ కావాలి.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "question",
      wrong: "In your country, you have this custom?",
      right: "Do you have this custom in your country?",
      why: {
        en: "Have is an action word here, so the question starts with Do. Telugu only raises the voice at the end.",
        te: "ఇక్కడ have ఒక verb, అందుకే ప్రశ్న Do తో మొదలవుతుంది. తెలుగులో చివర్లో స్వరం పెంచితే చాలు.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "article",
      prompt: {
        en: "Your friend Ruth asks what happens first at a housewarming. Tell her.",
        te: "గృహప్రవేశంలో ముందు ఏం జరుగుతుందని మీ స్నేహితురాలు రూత్ గారు అడుగుతున్నారు. చెప్పండి.",
      },
      options: [
        "First, the house is cleaned and a lamp is lit.",
        "First, the house is cleaned and lamp is lit.",
        "First, the house is cleaning and a lamp is lighting.",
      ],
      answer: 0,
      why: {
        en: "One lamp needs a before it. The house does not clean itself, so use is cleaned, not is cleaning.",
        te: "ఒక దీపం కాబట్టి ముందు a కావాలి. ఇల్లు తనంతట తానే శుభ్రం చేసుకోదు, అందుకే is cleaning కాదు, is cleaned.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      fixIt: "plural",
      sentence: "Milk is boiled over so that there ___ always plenty in the home.",
      te: "ఇంట్లో ఎప్పుడూ సమృద్ధిగా ఉండాలని పాలు పొంగిస్తారు.",
      options: ["is", "are", "be"],
      answer: 0,
      why: {
        en: "Plenty here is one amount, like milk or rice, so it takes is, not are.",
        te: "ఇక్కడ plenty ఒక మొత్తం (పాలు, బియ్యం లాగా), అందుకే are కాదు, is.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "preposition",
      prompt: {
        en: "Ruth asks who chooses the time for the ceremony. Tell her the priest does.",
        te: "వేడుక టైమ్ ఎవరు నిర్ణయిస్తారని రూత్ గారు అడుగుతున్నారు. పూజారి గారు అని చెప్పండి.",
      },
      options: ["The time is fixed by the priest.", "The time is fixed from the priest.", "The time fixed by the priest."],
      answer: 0,
      why: {
        en: "With is and a done word, the person who does it comes after by. Telugu నుంచి makes people say from.",
        te: "is + done word తో, చేసే మనిషి by తర్వాత వస్తారు. తెలుగు 'నుంచి' వల్ల from అనేస్తాం.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      sentence: "Guests are give a meal before they leave.",
      wrongIndex: 2,
      fix: "Guests are given a meal before they leave.",
      why: {
        en: "After are, use the done form given; are give mixes up two forms of the verb.",
        te: "are తర్వాత done form given రావాలి; are give అంటే రెండు రూపాలు కలిసిపోతాయి.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "he-she-s",
      situation: {
        en: "Ruth asks why the house is cleaned before the ceremony. Say it is cleaned so that the new home starts fresh.",
        te: "వేడుకకి ముందు ఇల్లు ఎందుకు శుభ్రం చేస్తారని రూత్ గారు అడుగుతున్నారు. కొత్త ఇల్లు శుభ్రంగా మొదలవ్వాలని అని చెప్పండి.",
      },
      expected: ["It's cleaned so that the new home starts fresh.", "It is cleaned so that the home starts fresh.", "So that the new home starts fresh."],
      options: ["It's cleaned so that the new home starts fresh.", "It's cleaning so that the new home starts fresh.", "It's cleaned so that the new home start fresh."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "question",
      situation: {
        en: "You want to know if Ruth's country has a similar custom. Ask her.",
        te: "రూత్ గారి దేశంలో కూడా ఇలాంటి ఆచారం ఉందో తెలుసుకోవాలనుకుంటున్నారు. ఆవిడని అడగండి.",
      },
      expected: ["Do you have a similar custom in your country?", "Is there a similar custom in your country?", "Do you have anything like this in your country?"],
      options: [
        "Do you have a similar custom in your country?",
        "Are you having a similar custom in your country?",
        "Do you have a similar custom at your country?",
      ],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Explaining a housewarming", te: "గృహప్రవేశం గురించి వివరించడం" },
    scene: {
      en: "Your friend Ruth, from Canada, is visiting Vijayawada. Your neighbour Satish has invited you both to his housewarming on Sunday.",
      te: "కెనడా నుంచి మీ స్నేహితురాలు రూత్ గారు విజయవాడ వచ్చారు. పక్కింటి సతీష్ గారు ఆదివారం తమ గృహప్రవేశానికి మీ ఇద్దరినీ పిలిచారు.",
    },
    partner: { en: "Ruth (a friend from Canada)", te: "రూత్ (కెనడా నుంచి వచ్చిన స్నేహితురాలు)" },
    skills: [
      { id: "explain", label: { en: "Explaining in order", te: "వరుసగా వివరించడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "I've never been to a housewarming in India. What happens first?",
        te: "భారతదేశంలో ఎప్పుడూ గృహప్రవేశానికి వెళ్ళలేదు. ముందు ఏం జరుగుతుంది?",
        hint: { en: "Tell her the first two things that are done, with is and a done word.", te: "ముందు చేసే రెండు పనులు is, done word తో చెప్పండి." },
        replies: [
          { say: "First, the house is cleaned and a lamp is lit.", good: true, skill: "explain" },
          { say: "First, the house cleaned and a lamp lit.", good: false, skill: "explain", fixIt: "be" },
        ],
      },
      {
        partner: "Satish said something about boiling milk. What's that about?",
        te: "సతీష్ గారు పాలు పొంగించడం గురించి ఏదో అన్నారు. అదేంటి?",
        hint: { en: "Explain what is done with the milk, and give the reason with so that.", te: "పాలతో ఏం చేస్తారో చెప్పి, so that తో కారణం చెప్పండి." },
        replies: [
          { say: "Milk is boiled over so that there is always plenty in the home.", good: true, skill: "explain" },
          { say: "Milk is boiled over so that there are always plenty in the home.", good: false, skill: "explain", fixIt: "plural" },
        ],
      },
      {
        partner: "Interesting! And can guests come at any time they like?",
        te: "ఆసక్తిగా ఉంది! అతిథులు వాళ్ళకి నచ్చిన టైమ్‌కి రావచ్చా?",
        hint: { en: "Say no: the priest fixes the time, and guests come after the puja.", te: "లేదు అని చెప్పండి: టైమ్ పూజారి గారు పెడతారు, అతిథులు పూజ తర్వాత వస్తారు." },
        replies: [
          { say: "No, the time is fixed by the priest. Guests come after the puja.", good: true, skill: "explain" },
          {
            say: "No! You foreigners don't understand our customs.",
            good: false,
            skill: "polite",
            react: { en: "Oh. I'm only trying to learn, you know.", te: "అయ్యో. నేను నేర్చుకోవాలనే అడుగుతున్నానండీ." },
          },
        ],
      },
      {
        partner: "Thank you! In Canada, some people bring bread and salt to a new home.",
        te: "థాంక్స్! కెనడాలో కొంతమంది కొత్త ఇంటికి bread, ఉప్పు తీసుకెళ్తారు.",
        hint: { en: "Say that is a nice custom, and tell her you will pick her up on Sunday morning.", te: "అది మంచి ఆచారం అని చెప్పి, ఆదివారం పొద్దున ఆవిడని వచ్చి తీసుకెళ్తానని చెప్పండి." },
        replies: [
          { say: "What a nice custom! I'll pick you up on Sunday morning.", good: true, skill: "polite" },
          { say: "What a nice custom! I'll pick you up in Sunday morning.", good: false, skill: "polite", fixIt: "preposition" },
        ],
      },
    ],
  },
};
