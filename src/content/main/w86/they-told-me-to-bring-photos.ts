import type { Lesson } from "../../types";

/** Week 86, Day 3 (CURRICULUM §6): reported requests and orders — The clerk told me to bring two photos. The doctor asked me not to eat after ten. */
export const day: Lesson = {
  id: "they-told-me-to-bring-photos",
  kind: "lesson",
  title: { en: "They Told Me to Bring Photos", te: "ఫోటోలు తీసుకురమ్మన్నారు" },
  subtitle: "told me to, asked me not to",
  summary: {
    en: "Learn to pass on instructions and requests: The clerk told me to bring two photos. The doctor asked me not to eat after ten at night.",
    te: "ఆఫీసులో, హాస్పిటల్‌లో చెప్పిన పనులు ఇంకొకరికి చెప్పడం నేర్చుకుందాం: The clerk told me to bring two photos. The doctor asked me not to eat after ten at night.",
  },
  seo: {
    title: "Passing On Instructions in English for Telugu Speakers",
    description:
      "Say The clerk told me to bring two photos and The doctor asked me not to eat after ten. Simple lessons for Telugu speakers on passing on requests.",
  },
  pattern: [
    { text: "The clerk", role: "who" },
    { text: "told me", role: "action" },
    { text: "to bring", role: "action" },
    { text: "two photos.", role: "what" },
  ],
  core: [
    { en: "The clerk told me to bring two photos.", te: "రెండు ఫోటోలు తీసుకురమ్మని క్లర్క్ చెప్పారు.", extra: ["photo"] },
    { en: "The doctor asked me not to eat after ten at night.", te: "రాత్రి పది తర్వాత ఏమీ తినొద్దని డాక్టర్ గారు చెప్పారు.", extra: ["don't"] },
    { en: "She asked me to sign on every page.", te: "ప్రతి పేజీ మీద సంతకం పెట్టమని ఆవిడ అడిగారు.", extra: ["in"] },
    { en: "They told us not to staple the photos.", te: "ఫోటోలకి staple వేయొద్దని వాళ్ళు చెప్పారు.", extra: ["don't"] },
    { en: "He asked me to bring self-attested copies.", te: "self-attested copies తీసుకురమ్మని ఆయన అడిగారు.", extra: ["copy"] },
    { en: "The officer told me to come back after two weeks.", te: "రెండు వారాల తర్వాత మళ్ళీ రమ్మని ఆఫీసర్ చెప్పారు.", extra: ["week"] },
    { en: "Radha asked me to collect her form too.", te: "తన form కూడా తీసుకురమ్మని రాధ గారు నన్ను అడిగారు.", extra: ["she"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Tell someone one instruction a doctor, pharmacist or clerk gave you: The pharmacist told me to take it after food.",
    te: "డాక్టర్ గారో, pharmacist గారో, క్లర్క్ గారో మీకు చెప్పిన ఒక పని ఎవరికైనా చెప్పండి: The pharmacist told me to take it after food.",
  },
  words: [
    { en: "asked me not to", te: "… చేయొద్దని అడిగారు" },
    { en: "instructions", te: "ఎలా చేయాలో చెప్పే సూచనలు" },
    { en: "self-attested", te: "మీరే సంతకం పెట్టిన (copy)" },
    { en: "staple", te: "staple వేయడం, పిన్ కొట్టడం" },
    { en: "attach", te: "జత చేయడం, కలిపి పెట్టడం" },
  ],
  grammar: ["reported-speech", "imperatives", "plurals-countable"],
  topics: ["offices", "neighbours", "doctor"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Passing on a request or an order", te: "చెప్పిన పని అందించడం" },
      body: {
        en: "For a request or an order, say told me to or asked me to, then the plain action: told me to bring. For don't, put not before to: asked me not to eat.",
        te: "ఎవరైనా ఏదైనా చేయమంటే told me to లేదా asked me to, తర్వాత మామూలు verb: told me to bring. చేయొద్దంటే to ముందు not: asked me not to eat.",
      },
      bridge: {
        te: ["రెండు ఫోటోలు", "తీసుకురమ్మని", "క్లర్క్", "చెప్పారు"],
        en: [
          { text: "The clerk", role: "who" },
          { text: "told me", role: "action" },
          { text: "to bring", role: "action" },
          { text: "two photos.", role: "what" },
        ],
      },
      examples: [
        { en: "The clerk told me to bring two photos.", te: "రెండు ఫోటోలు తీసుకురమ్మని క్లర్క్ చెప్పారు." },
        { en: "The doctor asked me not to eat after ten at night.", te: "రాత్రి పది తర్వాత ఏమీ తినొద్దని డాక్టర్ గారు చెప్పారు." },
        { en: "She asked me to sign on every page.", te: "ప్రతి పేజీ మీద సంతకం పెట్టమని ఆవిడ అడిగారు." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "told me to or asked me to?", te: "told me to ఆ, asked me to ఆ?" },
      items: [
        {
          form: "told me to …",
          useFor: { en: "An order or a clear instruction, from a clerk, doctor or officer.", te: "క్లర్క్, డాక్టర్, ఆఫీసర్ ఇచ్చే గట్టి సూచన." },
          example: { en: "The clerk told me to bring two photos.", te: "రెండు ఫోటోలు తీసుకురమ్మని క్లర్క్ చెప్పారు." },
        },
        {
          form: "asked me to …",
          useFor: { en: "A polite request, with please.", te: "please తో అడిగిన మర్యాద విన్నపం." },
          example: { en: "She asked me to sign on every page.", te: "ప్రతి పేజీ మీద సంతకం పెట్టమని ఆవిడ అడిగారు." },
        },
        {
          form: "told us not to … / asked me not to …",
          useFor: { en: "For don't: not comes before to.", te: "don't కి: to కంటే ముందు not." },
          example: { en: "They told us not to staple the photos.", te: "ఫోటోలకి staple వేయొద్దని వాళ్ళు చెప్పారు." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      wrong: "The doctor told me don't eat after ten.",
      right: "The doctor told me not to eat after ten.",
      why: {
        en: "When you pass on an order, don't becomes not to; Telugu తినొద్దని is one word for both.",
        te: "చెప్పిన పని అందించేటప్పుడు don't అనేది not to అవుతుంది; తెలుగులో 'తినొద్దని' ఒకే మాట.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "plural",
      wrong: "The clerk told me to bring two passport-size photo.",
      right: "The clerk told me to bring two passport-size photos.",
      why: {
        en: "After two, the word takes s; Telugu ఫోటోలు shows more than one in the same way.",
        te: "two తర్వాత పదానికి s కావాలి; తెలుగులో 'ఫోటోలు' లో 'లు' లాగే.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "The nurse said to you: Please don't drink tea before the test. Tell your friend.",
        te: "నర్స్ మీతో Please don't drink tea before the test అన్నారు. స్నేహితులకి చెప్పండి.",
      },
      options: ["She asked me not to drink tea before the test.", "She asked me don't drink tea before the test.", "She asked me to drink tea before the test."],
      answer: 0,
      why: {
        en: "For please don't, say asked me not to, with not before to; without not the meaning flips.",
        te: "please don't కి asked me not to అనాలి, to ముందు not; not లేకపోతే అర్థమే మారిపోతుంది.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "The officer told me ___ back after two weeks.",
      te: "రెండు వారాల తర్వాత మళ్ళీ రమ్మని ఆఫీసర్ చెప్పారు.",
      options: ["to come", "come", "coming"],
      answer: 0,
      why: {
        en: "After told me, the action needs to before it; Telugu రమ్మని hides that small word.",
        te: "told me తర్వాత పని ముందు to కావాలి; తెలుగు 'రమ్మని' లో అది కనిపించదు.",
      },
    },
    {
      id: "p3",
      type: "passage",
      kind: "notice",
      heading: "Ward Secretariat, Gandhi Nagar",
      lines: [
        "New ration card: what to bring.",
        "Please bring the filled form and two passport-size photos.",
        "Do not staple the photos. Paste them in the boxes on the form.",
        "Attach self-attested copies of your Aadhaar card and address proof.",
        "Bring the original documents too. We will check them and give them back.",
        "The head of the household must sign on every page.",
        "Office hours: 10 am to 5 pm, Monday to Saturday.",
        "Ward Secretary",
      ],
      questions: [
        {
          prompt: { en: "What does the notice ask people not to do?", te: "ఏం చేయొద్దని ఈ notice చెప్తోంది?" },
          options: ["Staple the photos", "Bring the original documents", "Sign on every page"],
          answer: 0,
          why: {
            en: "The third line says no pins through the pictures; they go in the boxes.",
            te: "మూడో లైన్ ప్రకారం ఫోటోలకి పిన్ కొట్టకూడదు; వాటిని boxes లో అంటించాలి.",
          },
        },
        {
          prompt: { en: "Who must sign on every page?", te: "ప్రతి పేజీ మీద ఎవరు సంతకం పెట్టాలి?" },
          options: ["The head of the household", "The ward secretary", "The person who brings the form"],
          answer: 0,
          why: {
            en: "The sixth line names the person in charge of the home.",
            te: "ఆరో లైన్ ఇంటి పెద్ద పేరే చెప్తోంది.",
          },
        },
        {
          prompt: { en: "What happens to the original documents?", te: "original documents ఏమవుతాయి?" },
          options: ["They are checked and given back", "They are kept in the office", "They are sent by post"],
          answer: 0,
          why: {
            en: "The fifth line says the office looks at them and then returns them to you.",
            te: "ఐదో లైన్ ప్రకారం ఆఫీసులో వాటిని చూసి మీకు తిరిగి ఇచ్చేస్తారు.",
          },
        },
      ],
    },
    {
      id: "p4",
      type: "findMistake",
      sentence: "The doctor asked me not eat after ten at night.",
      wrongIndex: 5,
      fix: "The doctor asked me not to eat after ten at night.",
      why: {
        en: "After not, the action still needs to: not to eat, not to drink.",
        te: "not తర్వాత కూడా పని ముందు to కావాలి: not to eat, not to drink.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "plural",
      situation: {
        en: "The clerk asked you to bring three photos. Tell your neighbour Radha.",
        te: "మూడు ఫోటోలు తీసుకురమ్మని క్లర్క్ మిమ్మల్ని అడిగారు. పక్కింటి రాధ గారికి చెప్పండి.",
      },
      expected: ["The clerk asked me to bring three photos.", "The clerk told me to bring three photos.", "They asked me to bring three photos."],
      options: ["The clerk asked me to bring three photos.", "The clerk asked me to bring three photo.", "The clerk asked me bring three photos."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "he-she-s",
      situation: {
        en: "Radha asks what Geetha, the clerk, usually wants. Say she always asks for self-attested copies.",
        te: "క్లర్క్ గీత గారు మామూలుగా ఏం అడుగుతారని రాధ గారు అడుగుతున్నారు. ఆవిడ ఎప్పుడూ self-attested copies అడుగుతారని చెప్పండి.",
      },
      expected: ["She always asks for self-attested copies.", "Geetha always asks for self-attested copies.", "She always wants self-attested copies."],
      options: ["She always asks for self-attested copies.", "She always ask for self-attested copies.", "She is always asking self-attested copies."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "The secretariat's instructions", te: "సెక్రటేరియట్‌లో చెప్పిన సూచనలు" },
    scene: {
      en: "You went to the ward secretariat about the new ration cards. Your neighbour Radha couldn't go, so she comes to ask you.",
      te: "కొత్త ration cards గురించి మీరు వార్డ్ సెక్రటేరియట్‌కి వెళ్ళారు. పక్కింటి రాధ గారు వెళ్ళలేకపోయారు, అందుకే మిమ్మల్ని అడగడానికి వచ్చారు.",
    },
    partner: { en: "Radha (your neighbour)", te: "రాధ (పక్కింటివారు)" },
    skills: [
      { id: "report", label: { en: "Passing on instructions", te: "సూచనలు అందించడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Hello! You went to the secretariat today, didn't you? What did they say?",
        te: "హలో! ఈ రోజు మీరు సెక్రటేరియట్‌కి వెళ్ళారు కదా? ఏం చెప్పారు?",
        hint: { en: "Say yes, and pass on the first instruction, about photos.", te: "అవును అని చెప్పి, ఫోటోల గురించి చెప్పిన మొదటి సూచన అందించండి." },
        replies: [
          { say: "Yes, I did. They told me to bring two photos.", good: true, skill: "report" },
          { say: "Yes, I did. They told to me to bring two photos.", good: false, skill: "report", fixIt: "preposition" },
        ],
      },
      {
        partner: "Only photos? What about the Aadhaar card?",
        te: "ఫోటోలేనా? మరి ఆధార్ కార్డ్ సంగతి?",
        hint: { en: "Pass on the clerk's request: signed copies of Aadhaar and address proof.", te: "క్లర్క్ అడిగింది చెప్పండి: ఆధార్, address proof లకి సంతకం పెట్టిన copies." },
        replies: [
          { say: "She asked us to attach self-attested copies of both.", good: true, skill: "report" },
          { say: "She asked us to bring self-attested copies of Aadhaar and address proof.", good: true, skill: "report" },
          { say: "She asked us attach self-attested copies of both.", good: false, skill: "report" },
        ],
      },
      {
        partner: "Okay. Should I staple the photos to the form?",
        te: "సరే. ఫోటోలని form కి staple చేయాలా?",
        hint: { en: "Say no, and pass on what the clerk asked everyone not to do.", te: "లేదు అని చెప్పి, క్లర్క్ అందరినీ ఏం చేయొద్దని అడిగారో చెప్పండి." },
        replies: [
          { say: "No. They asked us not to staple them. Paste them in the boxes.", good: true, skill: "report" },
          {
            say: "Read the notice yourself. I'm busy.",
            good: false,
            skill: "polite",
            react: { en: "Oh, sorry. I thought you could help me.", te: "అయ్యో, సారీ అండీ. మీరు సహాయం చేస్తారనుకున్నాను." },
          },
        ],
      },
      {
        partner: "Thank you so much! Can you collect my form too when you go back?",
        te: "చాలా థాంక్స్ అండీ! మీరు మళ్ళీ వెళ్ళినప్పుడు నా form కూడా తీసుకొస్తారా?",
        hint: { en: "Say yes, and say which day you are going back.", te: "సరే అని చెప్పి, మళ్ళీ ఏ రోజు వెళ్తున్నారో చెప్పండి." },
        replies: [
          { say: "Of course. I'm going back on Monday. See you then!", good: true, skill: "polite" },
          { say: "Of course. I'm going back in Monday. See you then!", good: false, skill: "polite", fixIt: "preposition" },
        ],
      },
    ],
  },
};
