import type { Lesson } from "../../types";

/** Week 115, Day 3 (CURRICULUM §6): didn't use to and Did you use to …? — We didn't use to lock our doors in the village. */
export const day: Lesson = {
  id: "tech-change-didnt-use-to",
  kind: "lesson",
  title: { en: "We Didn't Use to Lock Our Doors", te: "తాళాలు వేసేవాళ్ళం కాదు" },
  subtitle: "didn't use to, Did you use to …?",
  summary: {
    en: "Say what people didn't do in the past, and ask about it: We didn't use to lock our doors. Did you use to listen to the radio every night?",
    te: "ఒకప్పుడు చేయని పనులు చెప్పడం, వాటి గురించి అడగడం నేర్చుకుందాం: We didn't use to lock our doors. Did you use to listen to the radio every night?",
  },
  seo: {
    title: "Didn't Use To and Did You Use To in English for Telugu Speakers",
    description:
      "Say We didn't use to lock our doors and ask Did you use to listen to the radio? Simple lessons for Telugu speakers on life in the past.",
  },
  pattern: [
    { text: "We", role: "who" },
    { text: "didn't use to lock", role: "action" },
    { text: "our doors", role: "what" },
    { text: "in the village.", role: "what" },
  ],
  core: [
    { en: "We didn't use to lock our doors in the village.", te: "మా ఊర్లో తలుపులకి తాళాలు వేసేవాళ్ళం కాదు.", extra: ["used"] },
    { en: "Did you use to listen to the radio every night?", te: "మీరు రోజూ రాత్రి radio వినేవారా?", extra: ["Do"] },
    { en: "We didn't use to need a padlock on the door.", te: "అప్పట్లో తలుపుకి తాళం కప్ప అవసరం ఉండేది కాదు.", extra: ["needed"] },
    { en: "Did your village use to have a post office?", te: "మీ ఊర్లో post office ఉండేదా?", extra: ["had"] },
    { en: "Everyone used to listen to the news bulletin on the transistor.", te: "అందరూ transistor లో వార్తలు వినేవారు.", extra: ["listening"] },
    { en: "We never used to lock the door, even at night.", te: "రాత్రిపూట కూడా తలుపుకి ఎప్పుడూ తాళం వేసేవాళ్ళం కాదు.", extra: ["didn't"] },
    { en: "Our neighbours used to keep an eye on every house.", te: "మా ఇరుగుపొరుగువాళ్ళు ప్రతి ఇంటినీ ఓ కంట కనిపెట్టేవారు.", extra: ["keeps"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Ask an older person one question with Did you use to …? Listen to the answer.",
    te: "మీకంటే పెద్దవాళ్ళని Did you use to …? తో ఒక ప్రశ్న అడిగి, వాళ్ళ జవాబు వినండి.",
  },
  words: [
    { en: "padlock", te: "తాళం కప్ప" },
    { en: "unlocked", te: "తాళం వేయకుండా" },
    { en: "transistor", te: "ట్రాన్సిస్టర్ (చిన్న radio)" },
    { en: "news bulletin", te: "వార్తలు (radio, TV లో నిర్ణీత టైమ్‌కి వచ్చేవి)" },
    { en: "in the past", te: "గతంలో, ఒకప్పుడు" },
  ],
  grammar: ["used-to-would", "yes-no-questions"],
  topics: ["technology", "home", "neighbours"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Didn't use to and Did you use to …?", te: "didn't use to, Did you use to …? వాడకం" },
      body: {
        en: "For a no about the past, say didn't use to + verb. To ask, say Did you use to + verb? After did, write use, not used.",
        te: "ఒకప్పుడు చేయని పనికి didn't use to + verb. అడగాలంటే Did you use to + verb? did తర్వాత used కాదు, use.",
      },
      bridge: {
        te: ["మేము", "తలుపులకి తాళాలు", "వేసేవాళ్ళం కాదు", "మా ఊర్లో"],
        en: [
          { text: "We", role: "who" },
          { text: "didn't use to lock", role: "action" },
          { text: "our doors", role: "what" },
          { text: "in the village.", role: "what" },
        ],
      },
      examples: [
        { en: "We didn't use to lock our doors in the village.", te: "మా ఊర్లో తలుపులకి తాళాలు వేసేవాళ్ళం కాదు." },
        { en: "Did you use to listen to the radio every night?", te: "మీరు రోజూ రాత్రి radio వినేవారా?" },
        { en: "We never used to lock the door, even at night.", te: "రాత్రిపూట కూడా తలుపుకి ఎప్పుడూ తాళం వేసేవాళ్ళం కాదు." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Three ways to talk about then", te: "అప్పటి గురించి మూడు రకాలు" },
      items: [
        {
          form: "used to + verb",
          useFor: { en: "Yes: it was a habit then.", te: "అవును: అప్పుడు అది అలవాటు." },
          example: { en: "Everyone used to listen to the news bulletin on the transistor.", te: "అందరూ transistor లో వార్తలు వినేవారు." },
        },
        {
          form: "didn't use to, never used to",
          useFor: { en: "No: it was not a habit then.", te: "లేదు: అప్పుడు అది అలవాటు కాదు." },
          example: { en: "We didn't use to need a padlock on the door.", te: "అప్పట్లో తలుపుకి తాళం కప్ప అవసరం ఉండేది కాదు." },
        },
        {
          form: "Did you use to …?",
          useFor: { en: "Ask about someone's habit in the past.", te: "ఒకప్పటి అలవాటు గురించి అడగడానికి." },
          example: { en: "Did your village use to have a post office?", te: "మీ ఊర్లో post office ఉండేదా?" },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      wrong: "We didn't used to lock our doors.",
      right: "We didn't use to lock our doors.",
      why: {
        en: "Didn't already shows the past, so use loses its d; used to is only for yes sentences.",
        te: "didn't లోనే గతం ఉంది, అందుకే use కి d రాదు; used to అవును వాక్యాలకి మాత్రమే.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "question",
      wrong: "Where you used to buy stamps?",
      right: "Where did you use to buy stamps?",
      why: {
        en: "A question with where needs did before you, and then use to; Telugu questions keep the normal order.",
        te: "where ప్రశ్నలో you కంటే ముందు did రావాలి, తర్వాత use to; తెలుగు ప్రశ్నల్లో వాక్య క్రమం మారదు.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "be",
      prompt: {
        en: "A student asks if your village was safe in the old days. Say yes.",
        te: "పాత రోజుల్లో మీ ఊరు సురక్షితంగా ఉండేదా అని ఒక విద్యార్థి అడిగారు. అవును అని చెప్పండి.",
      },
      options: ["Yes, our village was very safe.", "Yes, our village very safe.", "Yes, our village is very safe in those days."],
      answer: 0,
      why: {
        en: "A description of the past needs was; Telugu ఉండేది hides it, and is is only for today.",
        te: "గతాన్ని వర్ణించాలంటే was కావాలి; తెలుగు 'ఉండేది' లో అది కనిపించదు, is ఈ రోజుకి మాత్రమే.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "___ you use to listen to the news bulletin?",
      te: "మీరు radio లో వార్తలు వినేవారా?",
      options: ["Did", "Do", "Were"],
      answer: 0,
      why: {
        en: "A question about a habit in the past starts with Did, and then use to.",
        te: "ఒకప్పటి అలవాటు గురించి ప్రశ్న Did తో మొదలవుతుంది, తర్వాత use to.",
      },
    },
    {
      id: "p3",
      type: "choose",
      prompt: {
        en: "A student asks: Did you use to have a TV at home? You didn't; you had a transistor.",
        te: "Did you use to have a TV at home? అని ఒక విద్యార్థి అడిగారు. మీకు TV లేదు; transistor ఉండేది.",
      },
      options: ["No, we didn't. We had a transistor.", "No, we don't. We had a transistor.", "Yes, we didn't. We had a transistor."],
      answer: 0,
      why: {
        en: "A Did question gets a short answer with did, and No for a no; don't is only for today.",
        te: "Did ప్రశ్నకి did తోనే చిన్న జవాబు, లేదు అంటే No; don't ఈ రోజుకి మాత్రమే.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      sentence: "Did your village used to have a post office?",
      wrongIndex: 3,
      fix: "Did your village use to have a post office?",
      why: {
        en: "After did, the past is already shown, so used loses its d and becomes use.",
        te: "did తర్వాత గతం అప్పటికే తెలుస్తుంది, అందుకే used కి d పోయి use అవుతుంది.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "duration",
      situation: {
        en: "A student asks how long you have lived in this town. You came here in nineteen eighty-five.",
        te: "ఈ ఊర్లో ఎంత కాలంగా ఉంటున్నారని ఒక విద్యార్థి అడిగారు. మీరు 1985 లో ఇక్కడికి వచ్చారు.",
      },
      expected: ["I've lived here since nineteen eighty-five.", "I have lived here since nineteen eighty-five.", "Since nineteen eighty-five."],
      options: ["I've lived here since nineteen eighty-five.", "I am living here since nineteen eighty-five.", "I lived here since nineteen eighty-five."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "article",
      situation: {
        en: "A student asks: Did you use to send telegrams? Say yes, but only for urgent news.",
        te: "Did you use to send telegrams? అని ఒక విద్యార్థి అడిగారు. అవును, కానీ అర్జెంట్ వార్తకి మాత్రమే అని చెప్పండి.",
      },
      expected: ["Yes, but only for urgent news.", "Yes, we did, but only for urgent news.", "Only for urgent news."],
      options: ["Yes, but only for urgent news.", "Yes, but only for a urgent news.", "Yes, but we are sending only for urgent news."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "A college project", te: "కాలేజీ ప్రాజెక్ట్" },
    scene: {
      en: "You are sitting outside your house in the evening. Satish, a college student from your street, comes with a notebook.",
      te: "సాయంత్రం మీరు ఇంటి బయట కూర్చున్నారు. మీ వీధిలో ఉండే కాలేజీ విద్యార్థి సతీష్ ఒక notebook తో వచ్చారు.",
    },
    partner: { en: "Satish (a college student)", te: "సతీష్ (కాలేజీ విద్యార్థి)" },
    voice: "b",
    skills: [
      { id: "past", label: { en: "Didn't use to", te: "didn't use to వాడటం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Good evening! I'm doing a college project on life in the past. Can you help me?",
        te: "గుడ్ ఈవెనింగ్! గతంలో జీవితం ఎలా ఉండేదో కాలేజీ ప్రాజెక్ట్ చేస్తున్నాను. మీరు సహాయం చేస్తారా?",
        hint: { en: "Say yes happily, and ask him to sit down.", te: "సంతోషంగా సరే అని చెప్పి, కూర్చోమని చెప్పండి." },
        replies: [
          { say: "Of course! Please sit down and ask me anything.", good: true, skill: "polite" },
          { say: "Of course! Please sit. First, what is your good name?", good: false, skill: "polite", fixIt: "indian-english" },
        ],
      },
      {
        partner: "Thank you. Did people use to lock their doors in your village?",
        te: "థాంక్యూ. మీ ఊర్లో అందరూ తలుపులకి తాళాలు వేసేవారా?",
        hint: { en: "Say no, and say how your doors were all day and night.", te: "లేదు అని చెప్పి, పగలూ రాత్రీ మీ తలుపులు ఎలా ఉండేవో చెప్పండి." },
        replies: [
          { say: "No, we didn't. Our doors stayed unlocked all day and night.", good: true, skill: "past" },
          { say: "No, we didn't used to. Our doors stayed unlocked all day and night.", good: false, skill: "past" },
        ],
      },
      {
        partner: "Interesting! Did you use to have a radio at home?",
        te: "ఆసక్తికరంగా ఉంది! మీ ఇంట్లో radio ఉండేదా?",
        hint: { en: "Say no, and say who had one in your street.", te: "లేదు అని చెప్పి, మీ వీధిలో ఎవరి దగ్గర ఉండేదో చెప్పండి." },
        replies: [
          { say: "No, we didn't. Only the schoolteacher had a transistor in our street.", good: true, skill: "past" },
          {
            say: "A radio? Don't they teach you history in college?",
            good: false,
            skill: "polite",
            react: { en: "Ha ha, they do! But I want to hear it from you.", te: "హహ, చెప్తారండీ! కానీ మీ నోటి నుంచి వినాలని ఉంది." },
          },
        ],
      },
      {
        partner: "Thank you so much. This has really helped my project!",
        te: "చాలా థాంక్స్ అండీ. ఇది నా ప్రాజెక్ట్‌కి నిజంగా ఉపయోగపడింది!",
        hint: { en: "Say you are glad, and wish him luck with the project.", te: "మీకు సంతోషంగా ఉందని చెప్పి, ప్రాజెక్ట్ బాగా రావాలని కోరుకోండి." },
        replies: [
          { say: "I'm glad I could help. All the best with your project!", good: true, skill: "polite" },
          { say: "I glad I could help. All the best with your project!", good: false, skill: "polite", fixIt: "be" },
        ],
      },
    ],
  },
};
