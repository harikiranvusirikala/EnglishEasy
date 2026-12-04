import type { Lesson } from "../../types";

/** Week 119, Day 2 (CURRICULUM §6): linking a story — As soon as I got the letter, I ran to the post office. By then, the office had closed, so I went back the next morning. */
export const day: Lesson = {
  id: "life-stories-as-soon-as",
  kind: "lesson",
  title: { en: "As Soon As, By Then", te: "వెంటనే, అప్పటికే" },
  subtitle: "as soon as · by then · meanwhile · eventually",
  summary: {
    en: "Link the steps of a story: As soon as I got the letter, I ran to the post office. By then, the office had closed.",
    te: "కథలోని సంఘటనల్ని కలిపి చెప్పండి: As soon as I got the letter, I ran to the post office. By then, the office had closed.",
  },
  seo: {
    title: "As Soon As and By Then in English for Telugu Speakers",
    description:
      "Link a story with as soon as, by then, meanwhile and eventually. Simple lessons for Telugu speakers on telling events in order.",
  },
  pattern: [
    { text: "As soon as I got the letter,", role: "when" },
    { text: "I", role: "who" },
    { text: "ran", role: "action" },
    { text: "to the post office", role: "what" },
  ],
  core: [
    { en: "As soon as I got the letter, I ran to the post office.", te: "ఉత్తరం అందిన వెంటనే పోస్ట్ ఆఫీస్‌కి పరిగెత్తాను.", extra: ["get"] },
    { en: "By then, the office had closed.", te: "అప్పటికే ఆఫీస్ మూసేశారు.", extra: ["has"] },
    { en: "So I went back the next morning.", te: "అందుకే మర్నాడు పొద్దున మళ్ళీ వెళ్ళాను.", extra: ["go"] },
    { en: "Eventually, they called my name.", te: "చాలాసేపటికి నా పేరు పిలిచారు.", extra: ["call"] },
    { en: "Meanwhile, I waited outside with the other candidates.", te: "ఈలోగా ఇంటర్వ్యూకి వచ్చిన మిగతావాళ్ళతో పాటు బయట ఎదురుచూశాను.", extra: ["waiting"] },
    { en: "As soon as the interview was over, I called my brother.", te: "ఇంటర్వ్యూ అయిపోగానే మా అన్నయ్యకి ఫోన్ చేశాను.", extra: ["is"] },
    { en: "I went to the office straight away, but it was too late.", te: "వెంటనే ఆఫీస్‌కి వెళ్ళాను, కానీ అప్పటికే ఆలస్యమైపోయింది.", extra: ["goes"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Remember a day when you waited for news. Say aloud what you did as soon as it came, and what happened eventually.",
    te: "ఏదైనా వార్త కోసం ఎదురుచూసిన ఒక రోజుని గుర్తు చేసుకోండి. అది తెలిసిన వెంటనే ఏం చేశారో, చివరికి ఏమైందో పైకి చెప్పండి.",
  },
  words: [
    { en: "as soon as", te: "… వెంటనే, …గానే" },
    { en: "eventually", te: "చాలాసేపటికి, చివరికి" },
    { en: "straight away", te: "వెంటనే, ఆలస్యం చేయకుండా" },
    { en: "call letter", te: "ఇంటర్వ్యూకి రమ్మని వచ్చే ఉత్తరం, call letter" },
    { en: "candidate", te: "ఇంటర్వ్యూకి, పరీక్షకి వచ్చినవారు, అభ్యర్థి" },
  ],
  grammar: ["connectors", "past-perfect", "past-simple"],
  topics: ["people", "time", "offices"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Linking the steps", te: "సంఘటనల్ని కలపడం" },
      body: {
        en: "As soon as means right after. By then means before that moment, so it often takes had + past. Eventually means in the end, after a long time.",
        te: "As soon as అంటే '…గానే'. By then అంటే 'అప్పటికే', దానితో ఎక్కువగా had + past. Eventually అంటే 'చాలాసేపటికి'.",
      },
      bridge: {
        te: ["ఉత్తరం అందిన", "వెంటనే", "పోస్ట్ ఆఫీస్‌కి", "పరిగెత్తాను"],
        en: [
          { text: "As soon as I got the letter,", role: "when" },
          { text: "I", role: "who" },
          { text: "ran", role: "action" },
          { text: "to the post office.", role: "what" },
        ],
      },
      examples: [
        { en: "As soon as I got the letter, I ran to the post office.", te: "ఉత్తరం అందిన వెంటనే పోస్ట్ ఆఫీస్‌కి పరిగెత్తాను." },
        { en: "By then, the office had closed.", te: "అప్పటికే ఆఫీస్ మూసేశారు." },
        { en: "Eventually, they called my name.", te: "చాలాసేపటికి నా పేరు పిలిచారు." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Which linking word?", te: "ఏ linking word?" },
      items: [
        {
          form: "As soon as …",
          useFor: { en: "Right after something happened.", te: "ఒకటి జరిగిన వెంటనే." },
          example: { en: "As soon as the interview was over, I called my brother.", te: "ఇంటర్వ్యూ అయిపోగానే మా అన్నయ్యకి ఫోన్ చేశాను." },
        },
        {
          form: "By then, … had …",
          useFor: { en: "Something was already over before that moment.", te: "ఆ సమయానికి అప్పటికే ఏదో అయిపోయింది." },
          example: { en: "By then, the office had closed.", te: "అప్పటికే ఆఫీస్ మూసేశారు." },
        },
        {
          form: "Meanwhile, …",
          useFor: { en: "At the same time, something else was going on.", te: "అదే సమయంలో ఇంకోటి జరుగుతోంది." },
          example: { en: "Meanwhile, I waited outside with the other candidates.", te: "ఈలోగా ఇంటర్వ్యూకి వచ్చిన మిగతావాళ్ళతో పాటు బయట ఎదురుచూశాను." },
        },
        {
          form: "Eventually, …",
          useFor: { en: "In the end, after a long wait or many problems.", te: "చాలా ఎదురుచూపు, కష్టాల తర్వాత చివరికి." },
          example: { en: "Eventually, they called my name.", te: "చాలాసేపటికి నా పేరు పిలిచారు." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      wrong: "By then, the office closed.",
      right: "By then, the office had closed.",
      why: {
        en: "By then looks back to something already over, so use had + past; the closing came first.",
        te: "By then అంటే అంతకుముందే అయిపోయింది అని; మూసేయడం ముందు జరిగింది, అందుకే had + past.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "article",
      wrong: "I went to post office the next morning.",
      right: "I went to the post office the next morning.",
      why: {
        en: "A place everyone in town knows, like the post office, needs the; Telugu has no word for the.",
        te: "ఊళ్ళో అందరికీ తెలిసిన post office లాంటి చోటికి the కావాలి; తెలుగులో the లాంటి పదం లేదు.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "The letter came, and you left for the station right after. Say this.",
        te: "ఉత్తరం వచ్చింది, వెంటనే మీరు స్టేషన్‌కి బయలుదేరారు. ఇది చెప్పండి.",
      },
      options: [
        "As soon as the letter came, I left for the station.",
        "As soon as the letter came, I will leave for the station.",
        "As soon as the letter came, I was leaving for the station.",
      ],
      answer: 0,
      why: {
        en: "Both things happened once, one right after the other, so both take the simple past.",
        te: "రెండూ ఒక్కసారే, ఒకదాని వెంటనే ఒకటి జరిగాయి; అందుకే రెండింటికీ మామూలు past.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "I got there at ten, but by then the office ___.",
      te: "నేను పది గంటలకి అక్కడికి చేరాను, కానీ అప్పటికే ఆఫీస్ మూసేశారు.",
      options: ["had closed", "has closed", "is closing"],
      answer: 0,
      why: {
        en: "By then points to an earlier moment in the past, so it needs had, not has.",
        te: "By then గతంలో అంతకుముందు జరిగినదాన్ని చూపిస్తుంది; అందుకే has కాదు, had.",
      },
    },
    {
      id: "p3",
      type: "readIt",
      kind: "message",
      heading: "Golden Years Magazine: Readers' Stories",
      lines: [
        "My First Interview, by Usha from Nellore",
        "As soon as I got the call letter, I packed a small bag.",
        "The interview was in Hyderabad the next morning.",
        "I took the night bus, but it reached two hours late.",
        "By then, the other candidates had already gone in.",
        "I waited and waited. Eventually, they called my name.",
      ],
      prompt: { en: "Usha wrote this for a magazine. Why was she late for the interview?", te: "ఉష గారు ఒక పత్రికకి ఇది రాశారు. ఆవిడ ఇంటర్వ్యూకి ఎందుకు ఆలస్యంగా వెళ్ళారు?" },
      options: ["The night bus was late.", "She lost her call letter.", "She went to the wrong office."],
      answer: 0,
      why: {
        en: "The fourth line says the bus reached Hyderabad two hours behind time.",
        te: "నాలుగో లైన్ ప్రకారం బస్సు హైదరాబాద్‌కి రెండు గంటలు ఆలస్యంగా చేరింది.",
      },
      say: "I took the night bus, but it reached two hours late.",
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "he-she-s",
      sentence: "My friend Satish still work at that bank.",
      wrongIndex: 4,
      fix: "My friend Satish still works at that bank.",
      why: {
        en: "One person in the present takes s on the verb, even after still.",
        te: "ఒక్కరి గురించి present లో చెప్పేటప్పుడు verb కి s వస్తుంది, still తర్వాత కూడా.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "preposition",
      situation: {
        en: "You heard the good news and phoned your friend right away. Say this.",
        te: "మంచి వార్త వినగానే మీ స్నేహితులకి ఫోన్ చేశారు. ఇది చెప్పండి.",
      },
      expected: [
        "As soon as I heard the news, I called my friend.",
        "As soon as I heard the news, I phoned my friend.",
        "I called my friend straight away.",
      ],
      options: [
        "As soon as I heard the news, I called my friend.",
        "As soon as I heard the news, I call my friend.",
        "As soon as I heard the news, I called to my friend.",
      ],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "question",
      situation: {
        en: "A young neighbour waited three hours for an interview. Ask what happened in the end.",
        te: "పక్కింటి అమ్మాయి ఒక ఇంటర్వ్యూ కోసం మూడు గంటలు ఎదురుచూశారు. చివరికి ఏమైందో అడగండి.",
      },
      expected: ["What happened in the end?", "So what happened eventually?", "Did they call you in the end?"],
      options: ["What happened in the end?", "What did happen in the end?", "In the end what is happened?"],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Your first interview", te: "మీ మొదటి ఇంటర్వ్యూ" },
    scene: {
      en: "Anitha, a young neighbour, has her first job interview tomorrow. She is worried and asks about your first one.",
      te: "పక్కింటి అనిత గారికి రేపు మొదటి ఉద్యోగ ఇంటర్వ్యూ ఉంది. ఆవిడ కంగారుపడుతూ మీ మొదటి ఇంటర్వ్యూ గురించి అడుగుతున్నారు.",
    },
    partner: { en: "Anitha (a young neighbour)", te: "అనిత (పక్కింటి అమ్మాయి)" },
    skills: [
      { id: "linking", label: { en: "Linking the steps", te: "సంఘటనల్ని కలపడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "I have my first interview tomorrow. Did you ever face an interview?",
        te: "రేపు నాకు మొదటి ఇంటర్వ్యూ ఉంది. మీరు ఎప్పుడైనా ఇంటర్వ్యూకి వెళ్ళారా?",
        hint: { en: "Say yes, and say when your first one was.", te: "అవును అని చెప్పి, మీ మొదటి ఇంటర్వ్యూ ఎప్పుడో చెప్పండి." },
        replies: [
          { say: "Yes, I did. My first one was back in nineteen eighty-two.", good: true, skill: "linking" },
          { say: "Yes, I did. My first one is back in nineteen eighty-two.", good: false, skill: "linking" },
        ],
      },
      {
        partner: "Were you ready for it?",
        te: "మీరు అప్పటికి సిద్ధంగా ఉన్నారా?",
        hint: { en: "Say not really: you got the call letter late, and left right after.", te: "అంతగా లేదని చెప్పండి: call letter ఆలస్యంగా వచ్చింది, రాగానే బయలుదేరారు." },
        replies: [
          { say: "Not really. As soon as I got the call letter, I took the night bus.", good: true, skill: "linking" },
          { say: "Not really. As soon as I get the call letter, I took the night bus.", good: false, skill: "linking" },
        ],
      },
      {
        partner: "Oh no! Did you reach on time?",
        te: "అయ్యో! టైమ్‌కి చేరుకున్నారా?",
        hint: { en: "Say no: the interviews had started before you arrived.", te: "లేదని చెప్పండి: మీరు వెళ్ళేసరికే ఇంటర్వ్యూలు మొదలైపోయాయి." },
        replies: [
          { say: "No. By then, the interviews had already started.", good: true, skill: "linking" },
          { say: "No. By then, the interviews have already started.", good: false, skill: "linking" },
        ],
      },
      {
        partner: "So what happened?",
        te: "మరి ఏమైంది?",
        hint: { en: "Say you waited for hours, but they called you in the end.", te: "గంటల తరబడి ఎదురుచూశారని, చివరికి మిమ్మల్ని పిలిచారని చెప్పండి." },
        replies: [
          { say: "I waited for three hours. Eventually, they called my name.", good: true, skill: "linking" },
          {
            say: "Why do you ask so much? Just go and face it.",
            good: false,
            skill: "polite",
            react: { en: "Sorry, I'm just very nervous about tomorrow.", te: "సారీ అండీ, రేపటి గురించి చాలా కంగారుగా ఉంది, అంతే." },
          },
        ],
      },
      {
        partner: "And did you get the job?",
        te: "మరి ఉద్యోగం వచ్చిందా?",
        hint: { en: "Say yes, and tell her she will do well tomorrow.", te: "అవును అని చెప్పి, రేపు ఆవిడ బాగా చేస్తారని ధైర్యం చెప్పండి." },
        replies: [
          { say: "Yes, I did! Don't worry, you'll do well tomorrow.", good: true, skill: "polite" },
          { say: "Yes, I did! Don't worry, you'll doing well tomorrow.", good: false, skill: "polite" },
        ],
      },
    ],
  },
};
