import type { Lesson } from "../../types";

/** Week 98, Day 1 (CURRICULUM §6): describing taste and texture — Gongura pachadi is sour and spicy. Pootharekulu are thin, sweet and melt in your mouth. */
export const day: Lesson = {
  id: "food-culture-sour-and-spicy",
  kind: "lesson",
  title: { en: "It's Sour and Spicy", te: "పుల్లగా, కారంగా" },
  subtitle: "tangy, spicy, crisp, mild, rich",
  summary: {
    en: "Describe how food tastes and feels: Gongura pachadi is sour and spicy. Pootharekulu are thin, sweet and melt in your mouth.",
    te: "ఆహారం రుచి, నోట్లో అది ఎలా అనిపిస్తుందో చెప్పడం నేర్చుకుందాం: Gongura pachadi is sour and spicy. Pootharekulu are thin, sweet and melt in your mouth.",
  },
  seo: {
    title: "Describing the Taste of Food in English for Telugu Speakers",
    description:
      "Say Gongura pachadi is sour and spicy and The dosa is thin and crisp. Simple lessons for Telugu speakers on describing taste and texture.",
  },
  pattern: [
    { text: "Gongura pachadi", role: "who" },
    { text: "is", role: "action" },
    { text: "sour and spicy.", role: "what" },
  ],
  core: [
    { en: "Gongura pachadi is sour and spicy.", te: "గోంగూర పచ్చడి పుల్లగా, కారంగా ఉంటుంది.", extra: ["are"] },
    { en: "It goes well with hot rice and ghee.", te: "వేడి అన్నంలో నెయ్యితో కలిపి తింటే చాలా బాగుంటుంది.", extra: ["rices"] },
    { en: "Pootharekulu are thin, sweet and melt in your mouth.", te: "పూతరేకులు పల్చగా, తియ్యగా ఉండి నోట్లో వేయగానే కరిగిపోతాయి.", extra: ["is"] },
    { en: "The dosa here is thin and crisp.", te: "ఇక్కడ దోసె పల్చగా, కరకరలాడుతూ ఉంటుంది.", extra: ["are"] },
    { en: "Curd rice is cool and mild after a spicy meal.", te: "కారంగా తిన్న తర్వాత పెరుగన్నం చల్లగా, హాయిగా ఉంటుంది.", extra: ["curds"] },
    { en: "This pulihora is tangy, with a lovely smell of curry leaves.", te: "ఈ పులిహోర పుల్లపుల్లగా ఉంది, కరివేపాకు వాసన భలేగా వస్తోంది.", extra: ["tasting"] },
    { en: "Bobbatlu are soft and rich, with plenty of ghee.", te: "బొబ్బట్లు మెత్తగా ఉండి, నెయ్యి బాగా వేయడంతో కమ్మగా ఉంటాయి.", extra: ["lot"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "At your next meal, describe one dish in two words, one for taste and one for feel: The upma is soft and mild.",
    te: "ఈ రోజు భోజనం చేసేటప్పుడు ఒక వంటకాన్ని రెండు మాటల్లో చెప్పండి, ఒకటి రుచికి, ఒకటి నోట్లో అనిపించేదానికి: The upma is soft and mild.",
  },
  words: [
    { en: "tangy", te: "పుల్లపుల్లగా (చింతపండు, నిమ్మ లాగా)" },
    { en: "crisp", te: "కరకరలాడే" },
    { en: "rich", te: "నెయ్యి, మసాలా ఎక్కువై కమ్మగా, బరువుగా ఉండే" },
    { en: "texture", te: "నోట్లో ఎలా అనిపిస్తుందో (మెత్తగా, కరకరగా)" },
    { en: "melt in your mouth", te: "నోట్లో వేయగానే కరిగిపోవడం" },
  ],
  grammar: ["present-simple", "am-is-are", "connectors"],
  topics: ["food", "people", "travel"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Taste and feel", te: "రుచి, నోట్లో అనిపించేది" },
      body: {
        en: "To describe a dish, say how it tastes (sour, spicy, sweet) and its texture, how it feels (crisp, soft, thin). Join two words with and.",
        te: "ఒక వంటకం గురించి చెప్పేటప్పుడు రుచి (sour, spicy, sweet), texture అంటే నోట్లో ఎలా ఉంటుందో (crisp, soft, thin) చెప్పండి. రెండు మాటల్ని and తో కలపండి.",
      },
      bridge: {
        te: ["గోంగూర పచ్చడి", "పుల్లగా, కారంగా", "ఉంటుంది"],
        en: [
          { text: "Gongura pachadi", role: "who" },
          { text: "is", role: "action" },
          { text: "sour and spicy.", role: "what" },
        ],
      },
      examples: [
        { en: "Gongura pachadi is sour and spicy.", te: "గోంగూర పచ్చడి పుల్లగా, కారంగా ఉంటుంది." },
        { en: "This pulihora is tangy, with a lovely smell of curry leaves.", te: "ఈ పులిహోర పుల్లపుల్లగా ఉంది, కరివేపాకు వాసన భలేగా వస్తోంది." },
        { en: "Bobbatlu are soft and rich, with plenty of ghee.", te: "బొబ్బట్లు మెత్తగా ఉండి, నెయ్యి బాగా వేయడంతో కమ్మగా ఉంటాయి." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Which word?", te: "ఏ మాట వాడాలి?" },
      items: [
        {
          form: "tangy",
          useFor: { en: "A nice sour taste, like tamarind or lemon.", te: "చింతపండు, నిమ్మ లాంటి కమ్మని పులుపు." },
          example: { en: "This pulihora is tangy, with a lovely smell of curry leaves.", te: "ఈ పులిహోర పుల్లపుల్లగా ఉంది, కరివేపాకు వాసన భలేగా వస్తోంది." },
        },
        {
          form: "spicy or mild",
          useFor: { en: "Spicy has a lot of chilli; mild has very little.", te: "spicy అంటే కారం ఎక్కువ; mild అంటే కారం చాలా తక్కువ." },
          example: { en: "Curd rice is cool and mild after a spicy meal.", te: "కారంగా తిన్న తర్వాత పెరుగన్నం చల్లగా, హాయిగా ఉంటుంది." },
        },
        {
          form: "crisp or soft",
          useFor: { en: "Crisp breaks with a sound when you bite; soft does not.", te: "crisp కొరికితే కరకరమంటుంది; soft అలా అనదు." },
          example: { en: "The dosa here is thin and crisp.", te: "ఇక్కడ దోసె పల్చగా, కరకరలాడుతూ ఉంటుంది." },
        },
        {
          form: "rich",
          useFor: { en: "Full of ghee, nuts or cream, so a little fills you.", te: "నెయ్యి, జీడిపప్పు, మీగడ ఎక్కువ; కొంచెం తిన్నా కడుపు నిండుతుంది." },
          example: { en: "Bobbatlu are soft and rich, with plenty of ghee.", te: "బొబ్బట్లు మెత్తగా ఉండి, నెయ్యి బాగా వేయడంతో కమ్మగా ఉంటాయి." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "state-ing",
      wrong: "This pachadi is tasting very sour.",
      right: "This pachadi tastes very sour.",
      why: {
        en: "When you say how food is, taste, smell and look never take -ing.",
        te: "ఆహారం ఎలా ఉందో చెప్పేటప్పుడు taste, smell, look కి -ing రాదు.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "plural",
      wrong: "It goes well with hot rices.",
      right: "It goes well with hot rice.",
      why: {
        en: "We can't count rice or curd one by one, so they never take s.",
        te: "rice, curd ని ఒక్కొక్కటిగా లెక్కపెట్టలేం, అందుకే వాటికి s రాదు.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "article",
      prompt: {
        en: "A tourist points at the gongura pachadi and asks what it is. Tell her.",
        te: "ఒక టూరిస్ట్ గోంగూర పచ్చడిని చూపించి అది ఏంటని అడుగుతున్నారు. ఆవిడకి చెప్పండి.",
      },
      options: ["It's a sour and spicy chutney.", "It's sour and spicy chutney.", "It is tasting sour and spicy."],
      answer: 0,
      why: {
        en: "One chutney needs a before it, and Telugu has no word like a, so people drop it.",
        te: "ఒక chutney కాబట్టి ముందు a కావాలి; తెలుగులో a లాంటి పదం లేదు, అందుకే వదిలేస్తాం.",
      },
    },
    {
      id: "p2",
      type: "readIt",
      kind: "sign",
      heading: "Sri Krishna Andhra Meals",
      lines: [
        "Andhra Meals: 180 rupees",
        "Gongura Chicken, very spicy: 260 rupees",
        "Ulavacharu, thick and tangy: 90 rupees",
        "Mirchi Bajji, hot and crisp: 60 rupees",
        "Curd Rice, cool and mild: 80 rupees",
        "Pootharekulu, 2 pieces: 70 rupees",
      ],
      prompt: {
        en: "This is the menu board. Your friend can't eat much chilli. Which dish is mild?",
        te: "ఇది హోటల్ మెనూ బోర్డ్. మీ స్నేహితులు కారం ఎక్కువ తినలేరు. ఏ వంటకం mild?",
      },
      options: ["Curd Rice", "Gongura Chicken", "Mirchi Bajji"],
      answer: 0,
      why: {
        en: "The board calls the curd rice cool and mild, which means very little chilli.",
        te: "బోర్డ్ మీద పెరుగన్నం cool and mild అని ఉంది, అంటే కారం చాలా తక్కువ.",
      },
      say: "Curd Rice, cool and mild: 80 rupees",
    },
    {
      id: "p3",
      type: "fillBlank",
      sentence: "Pootharekulu are thin, sweet and ___ in your mouth.",
      te: "పూతరేకులు పల్చగా, తియ్యగా ఉండి నోట్లో వేయగానే కరిగిపోతాయి.",
      options: ["melt", "melts", "melting"],
      answer: 0,
      why: {
        en: "Pootharekulu are many sheets, so melt has no s, just as the sentence uses are.",
        te: "పూతరేకులు ఒకటి కంటే ఎక్కువ, అందుకే are లాగే melt కి కూడా s రాదు.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "he-she-s",
      sentence: "My friend Venkat love spicy food, so he always orders gongura chicken.",
      wrongIndex: 3,
      fix: "My friend Venkat loves spicy food, so he always orders gongura chicken.",
      why: {
        en: "Venkat is one person, like he, so the verb needs s, as orders has.",
        te: "వెంకట్ గారు ఒక్కరే (he లాగా), అందుకే orders లాగే love కి కూడా s కావాలి.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "state-ing",
      situation: {
        en: "A tourist asks what ulavacharu is like. Tell her it is thick and a little sour.",
        te: "ఉలవచారు ఎలా ఉంటుందని ఒక టూరిస్ట్ అడుగుతున్నారు. చిక్కగా, కొంచెం పుల్లగా ఉంటుందని చెప్పండి.",
      },
      expected: ["It's thick and a little tangy.", "It is thick and slightly tangy.", "It's thick and a little sour."],
      options: ["It's thick and a little tangy.", "It's tasting thick and a little tangy.", "It thick and a little tangy."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "plural",
      situation: {
        en: "Your guest at a restaurant finds the curry too spicy. Suggest curd rice, and say why.",
        te: "హోటల్‌లో మీతో ఉన్న అతిథికి కూర చాలా కారంగా అనిపించింది. పెరుగన్నం తినమని చెప్పి, ఎందుకో చెప్పండి.",
      },
      expected: ["Try some curd rice. It's cool and mild.", "Have some curd rice. It's mild.", "Please try the curd rice. It's cool and mild."],
      options: ["Try some curd rice. It's cool and mild.", "Try some curds rice. It's cool and mild.", "Try some curd rice. It's hot and spicy."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "A tourist at the next table", te: "పక్క టేబుల్ దగ్గర టూరిస్ట్" },
    scene: {
      en: "You are having lunch at an Andhra meals restaurant in Vijayawada. Ruth, a tourist from Australia, is at the next table.",
      te: "విజయవాడలో ఒక ఆంధ్రా మీల్స్ హోటల్‌లో మీరు భోజనం చేస్తున్నారు. ఆస్ట్రేలియా నుంచి వచ్చిన టూరిస్ట్ రూత్ గారు పక్క టేబుల్ దగ్గర ఉన్నారు.",
    },
    partner: { en: "Ruth (a tourist from Australia)", te: "రూత్ (ఆస్ట్రేలియా నుంచి వచ్చిన టూరిస్ట్)" },
    skills: [
      { id: "describe", label: { en: "Describing food", te: "ఆహారం గురించి చెప్పడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Excuse me, can you help me? What is this green chutney?",
        te: "ఎక్స్‌క్యూజ్ మీ, కొంచెం సాయం చేస్తారా? ఈ పచ్చని చట్నీ ఏంటి?",
        hint: { en: "Tell her its name, and say how it tastes.", te: "దాని పేరు చెప్పి, రుచి ఎలా ఉంటుందో చెప్పండి." },
        replies: [
          { say: "It's gongura pachadi. It's sour and spicy.", good: true, skill: "describe" },
          { say: "It's gongura pachadi. It's tasting sour and spicy.", good: false, skill: "describe", fixIt: "state-ing" },
        ],
      },
      {
        partner: "Sour and spicy! What do you eat it with?",
        te: "పుల్లగా, కారంగానా! దాన్ని దేనితో తింటారు?",
        hint: { en: "Say what it goes well with.", te: "దేనితో బాగుంటుందో చెప్పండి." },
        replies: [
          { say: "It goes well with hot rice and a little ghee.", good: true, skill: "describe" },
          { say: "It goes well with hot rices and a little ghee.", good: false, skill: "describe", fixIt: "plural" },
        ],
      },
      {
        partner: "To be honest, I'm not very good with chilli.",
        te: "నిజం చెప్పాలంటే, నేను కారం అంతగా తినలేను.",
        hint: { en: "Suggest something mild, and say how it tastes.", te: "కారం తక్కువగా ఉండేది ఏదైనా చెప్పి, దాని రుచి ఎలా ఉంటుందో చెప్పండి." },
        replies: [
          { say: "Then try the curd rice. It's cool and mild.", good: true, skill: "describe" },
          {
            say: "Then why did you come to an Andhra restaurant?",
            good: false,
            skill: "polite",
            react: { en: "Well, I wanted to try something new!", te: "అదేంటండీ, కొత్తది ఏదైనా రుచి చూద్దామని వచ్చాను!" },
          },
        ],
      },
      {
        partner: "Curd rice it is. Thank you so much for your help!",
        te: "సరే, పెరుగన్నమే తీసుకుంటాను. సాయం చేసినందుకు చాలా థాంక్స్!",
        hint: { en: "Reply to her thanks, and wish her a good meal.", te: "ఆవిడ థాంక్స్‌కి జవాబు చెప్పి, బాగా భోజనం చేయమని చెప్పండి." },
        replies: [
          { say: "You're welcome. Enjoy your meal!", good: true, skill: "polite" },
          { say: "Welcome. Enjoy your meal!", good: false, skill: "polite", fixIt: "indian-english" },
        ],
      },
    ],
  },
};
