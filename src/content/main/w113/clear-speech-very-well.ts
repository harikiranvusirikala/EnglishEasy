import type { Lesson } from "../../types";

/** Week 113, Day 1 (CURRICULUM §6): v and w in phrases — We visit the village every winter. I live very near the west gate of the park. */
export const day: Lesson = {
  id: "clear-speech-very-well",
  kind: "lesson",
  title: { en: "Very Well, Not Wery Vell", te: "v, w తేడా" },
  subtitle: "v and w in phrases",
  summary: {
    en: "Say v and w clearly in everyday phrases: We visit the village every winter. I live very near the west gate of the park.",
    te: "రోజూ వాడే మాటల్లో v, w స్పష్టంగా పలకడం నేర్చుకుందాం: We visit the village every winter. I live very near the west gate of the park.",
  },
  seo: {
    title: "V and W Sounds in English for Telugu Speakers",
    description:
      "Say very, village, west and Wednesday clearly, so people from other states understand you. Simple lessons for Telugu speakers.",
  },
  pattern: [
    { text: "We", role: "who" },
    { text: "visit", role: "action" },
    { text: "the village", role: "what" },
    { text: "every winter", role: "when" },
  ],
  core: [
    { en: "We visit the village every winter.", te: "ప్రతి చలికాలం మేము ఊరికి వెళ్తాం.", extra: ["visits"] },
    { en: "I live very near the west gate of the park.", te: "నేను పార్క్ పడమటి గేట్‌కి చాలా దగ్గర్లో ఉంటాను.", extra: ["am"] },
    { en: "The vegetable van comes every Wednesday.", te: "కూరగాయల వ్యాన్ ప్రతి బుధవారం వస్తుంది.", extra: ["come"] },
    { en: "Will you wait at the west gate?", te: "మీరు పడమటి గేట్ దగ్గర వెయిట్ చేస్తారా?", extra: ["in"] },
    { en: "It is near the water tank on Vivekananda Road.", te: "వివేకానంద రోడ్‌లో వాటర్ ట్యాంక్ దగ్గర ఉంది.", extra: ["in"] },
    { en: "It's W for water, not V for van.", te: "అది water లో W, van లో V కాదు.", extra: ["no"] },
    { en: "My friend Venkat works in Warangal.", te: "నా స్నేహితుడు వెంకట్ వరంగల్‌లో పనిచేస్తారు.", extra: ["work"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "In front of a mirror, say very well, village and Wednesday slowly: teeth on the lip for v, round lips for w.",
    te: "అద్దం ముందు very well, village, Wednesday మెల్లగా అనండి: v కి పళ్ళు పెదవి మీద, w కి పెదవులు గుండ్రంగా.",
  },
  words: [
    { en: "lower lip", te: "కింది పెదవి" },
    { en: "upper teeth", te: "పై పళ్ళు" },
    { en: "round lips", te: "గుండ్రంగా చేసిన పెదవులు" },
    { en: "west gate", te: "పడమటి గేట్" },
    { en: "another state", te: "వేరే రాష్ట్రం" },
  ],
  grammar: ["pronunciation", "present-simple", "prepositions"],
  topics: ["directions", "home", "phone"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "v: teeth on the lip. w: round lips.", te: "v కి పళ్ళు పెదవి మీద, w కి పెదవులు గుండ్రంగా" },
      body: {
        en: "Telugu వ sits between v and w, so very can sound like wery. For v, put your upper teeth on your lower lip. For w, make round lips, as for ఊ, then open them.",
        te: "తెలుగు 'వ' v కీ w కీ మధ్యలో ఉంటుంది, అందుకే very 'wery' లా వినిపిస్తుంది. v కి పై పళ్ళు కింది పెదవి మీద పెట్టండి; w కి 'ఊ' అన్నట్టు పెదవులు గుండ్రంగా చేసి తెరవండి.",
      },
      bridge: {
        te: ["మేము", "ప్రతి చలికాలం", "ఊరికి", "వెళ్తాం"],
        en: [
          { text: "We", role: "who" },
          { text: "visit", role: "action" },
          { text: "the village", role: "what" },
          { text: "every winter", role: "when" },
        ],
      },
      examples: [
        { en: "We visit the village every winter.", te: "ప్రతి చలికాలం మేము ఊరికి వెళ్తాం." },
        { en: "I live very near the west gate of the park.", te: "నేను పార్క్ పడమటి గేట్‌కి చాలా దగ్గర్లో ఉంటాను." },
        { en: "The vegetable van comes every Wednesday.", te: "కూరగాయల వ్యాన్ ప్రతి బుధవారం వస్తుంది." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Which sound?", te: "ఏ sound?" },
      items: [
        {
          form: "v: very, village, visit, seven",
          useFor: { en: "Upper teeth touch the lower lip. You feel a small buzz.", te: "పై పళ్ళు కింది పెదవిని తాకుతాయి. పెదవి మీద చిన్న కంపనం తెలుస్తుంది." },
          example: { en: "We visit the village every winter.", te: "ప్రతి చలికాలం మేము ఊరికి వెళ్తాం." },
        },
        {
          form: "w: west, wait, Wednesday, water",
          useFor: { en: "Round lips, no teeth. Then open into the next sound.", te: "పెదవులు గుండ్రంగా, పళ్ళు తగలవు. తర్వాత పెదవులు తెరిచి తర్వాతి sound కి వెళ్ళండి." },
          example: { en: "Will you wait at the west gate?", te: "మీరు పడమటి గేట్ దగ్గర వెయిట్ చేస్తారా?" },
        },
        {
          form: "both: Venkat, Warangal",
          useFor: { en: "Say the phrase slowly first, then at normal speed.", te: "ముందు మెల్లగా అనండి, తర్వాత మామూలు వేగంతో." },
          example: { en: "My friend Venkat works in Warangal.", te: "నా స్నేహితుడు వెంకట్ వరంగల్‌లో పనిచేస్తారు." },
        },
        {
          form: "still not clear? spell it",
          useFor: { en: "Give the letter with a word everyone knows.", te: "అందరికీ తెలిసిన పదంతో అక్షరం చెప్పండి." },
          example: { en: "It's W for water, not V for van.", te: "అది water లో W, van లో V కాదు." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      wrong: "I live wery near the vest gate.",
      right: "I live very near the west gate.",
      why: {
        en: "Wery is not a word, and a vest is clothing. Put teeth on the lip for very, and round your lips for west.",
        te: "wery అనే పదం లేదు, vest అంటే బనియన్. very కి పళ్ళు పెదవి మీద; west కి పెదవులు గుండ్రంగా.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "duration",
      wrong: "I am living near the west gate since two thousand fifteen.",
      right: "I have lived near the west gate since two thousand fifteen.",
      why: {
        en: "Since joins a past time to now, so English uses have lived. Telugu ఉంటున్నాను makes people say am living.",
        te: "since గతాన్ని ఇప్పటితో కలుపుతుంది, అందుకే have lived. తెలుగు 'ఉంటున్నాను' వల్ల am living అనేస్తాం.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: { en: "Which word starts with your upper teeth on your lower lip?", te: "ఏ పదం పై పళ్ళు కింది పెదవి మీద పెట్టి మొదలవుతుంది?" },
      options: ["village", "window", "water"],
      answer: 0,
      why: {
        en: "Village starts with v, so the teeth touch the lip. Window and water start with round lips.",
        te: "village v తో మొదలవుతుంది, అందుకే పళ్ళు పెదవిని తాకుతాయి. window, water గుండ్రటి పెదవులతో మొదలవుతాయి.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      fixIt: "state-ing",
      sentence: "We ___ our village every winter.",
      te: "ప్రతి చలికాలం మేము మా ఊరికి వెళ్తాం.",
      options: ["visit", "are visiting", "visiting"],
      answer: 0,
      why: {
        en: "Every winter is a habit, so English uses the simple verb. Telugu వెళ్తుంటాం makes people add -ing.",
        te: "every winter అంటే అలవాటు, అందుకే మామూలు verb. తెలుగు 'వెళ్తుంటాం' వల్ల -ing చేర్చేస్తాం.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "article",
      prompt: {
        en: "The delivery agent asks for a landmark. Tell him your house is near a big water tank.",
        te: "డెలివరీ ఏజెంట్ గుర్తు అడుగుతున్నారు. మీ ఇల్లు ఒక పెద్ద వాటర్ ట్యాంక్ దగ్గర ఉందని చెప్పండి.",
      },
      options: ["It's near a big water tank.", "It's near big water tank.", "It's near to big water tank."],
      answer: 0,
      why: {
        en: "One tank needs a before it. Telugu has no word like a, so it often goes missing.",
        te: "ఒక ట్యాంక్ కాబట్టి ముందు a కావాలి. తెలుగులో a లాంటి పదం లేదు, అందుకే వదిలేస్తాం.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "question",
      sentence: "When the vegetable van will come on Wednesday?",
      wrongIndex: 4,
      fix: "When will the vegetable van come on Wednesday?",
      why: {
        en: "In a question, will comes before the van. Telugu keeps the order of a plain sentence, so will slips to the end.",
        te: "ప్రశ్నలో will, van కంటే ముందు వస్తుంది. తెలుగులో వాక్యం వరుస మారదు, అందుకే will వెనక్కి వెళ్ళిపోతుంది.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      situation: {
        en: "The delivery agent says: Vest gate? Correct him: it is the west gate.",
        te: "డెలివరీ ఏజెంట్ 'Vest gate?' అన్నారు. అది west gate అని సరిచేయండి.",
      },
      expected: ["No, the west gate. W for water.", "West gate, W for water.", "It's the west gate, with a W."],
      options: ["No, the west gate. W for water.", "Yes, the vest gate. V for van.", "No, west gate is. W for water."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "indian-english",
      situation: {
        en: "A caller from another state asks: May I know your name, please?",
        te: "వేరే రాష్ట్రం నుంచి ఒకరు ఫోన్ చేసి May I know your name, please? అని అడిగారు.",
      },
      expected: ["My name is Kiran.", "I'm Kiran.", "This is Kiran speaking."],
      options: ["My name is Kiran.", "Myself Kiran.", "Kiran is my good name."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "An address on the phone", te: "ఫోన్‌లో అడ్రస్ చెప్పడం" },
    scene: {
      en: "A delivery agent from another state calls you. He can't find your house in Vijayawada.",
      te: "వేరే రాష్ట్రం నుంచి వచ్చిన ఒక డెలివరీ ఏజెంట్ మీకు ఫోన్ చేశారు. విజయవాడలో మీ ఇల్లు ఆయనకి దొరకట్లేదు.",
    },
    partner: { en: "Imran (a delivery agent)", te: "ఇమ్రాన్ (డెలివరీ ఏజెంట్)" },
    voice: "b",
    skills: [
      { id: "clear", label: { en: "Clear v and w", te: "స్పష్టమైన v, w" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Hello, I have a parcel for Kiran. I'm on Vivekananda Road.",
        te: "హలో, కిరణ్ గారికి ఒక parcel ఉంది. నేను వివేకానంద రోడ్‌లో ఉన్నాను.",
        hint: { en: "Say it's you, and say your house is close to the park's west gate.", te: "మీరే అని చెప్పి, మీ ఇల్లు పార్క్ పడమటి గేట్‌కి దగ్గర అని చెప్పండి." },
        replies: [
          { say: "Yes, this is Kiran. I live very near the west gate of the park.", good: true, skill: "clear" },
          { say: "Yes, this is Kiran. My house very near the west gate of the park.", good: false, skill: "clear", fixIt: "be" },
        ],
      },
      {
        partner: "Sorry, vest gate? I'm new here. I'm from Bihar.",
        te: "సారీ, vest gate ఆ? నేను ఇక్కడికి కొత్త. బీహార్ నుంచి వచ్చాను.",
        hint: { en: "Correct him slowly, and give the first letter with a word.", te: "మెల్లగా సరిచేసి, మొదటి అక్షరాన్ని ఒక పదంతో చెప్పండి." },
        replies: [
          { say: "No, the west gate. W for water.", good: true, skill: "clear" },
          {
            say: "West! Don't you understand simple English?",
            good: false,
            skill: "polite",
            react: { en: "Sorry, I'm trying. Please say it slowly.", te: "సారీ అండీ, ప్రయత్నిస్తున్నాను. కొంచెం మెల్లగా చెప్పండి." },
          },
        ],
      },
      {
        partner: "Okay, the west gate. Then where do I go?",
        te: "సరే, west gate. తర్వాత ఎటు వెళ్ళాలి?",
        hint: { en: "Say your house is near the water tank, and say what it looks like.", te: "మీ ఇల్లు వాటర్ ట్యాంక్ దగ్గర అని చెప్పి, అది ఎలా ఉంటుందో చెప్పండి." },
        replies: [
          { say: "It's near the water tank. It's a white house with a green gate.", good: true, skill: "clear" },
          { say: "It's near water tank. It's white house with green gate.", good: false, skill: "clear", fixIt: "article" },
        ],
      },
      {
        partner: "I can see the water tank. I'll be there in five minutes.",
        te: "వాటర్ ట్యాంక్ కనిపిస్తోంది. ఐదు నిమిషాల్లో వస్తాను.",
        hint: { en: "Thank him, and say you will wait for him at your gate.", te: "థాంక్స్ చెప్పి, మీ గేట్ దగ్గర ఆయన కోసం వెయిట్ చేస్తానని చెప్పండి." },
        replies: [
          { say: "Thank you very much. I'll wait at the gate.", good: true, skill: "polite" },
          { say: "Thank you very much. I'll wait in the gate.", good: false, skill: "polite", fixIt: "preposition" },
        ],
      },
    ],
  },
};
