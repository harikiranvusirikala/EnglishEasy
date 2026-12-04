import type { Lesson } from "../../types";

/** Week 116, Day 5 (CURRICULUM §6): a one-minute talk of life lessons with reasons and examples — speaking at a school career day. */
export const day: Lesson = {
  id: "sharing-experience-three-things",
  kind: "lesson",
  title: { en: "Three Things I've Learned", te: "నేను నేర్చుకున్న మూడు విషయాలు" },
  subtitle: "The first thing I've learned is … Another lesson is …",
  summary: {
    en: "Give a one-minute talk about your life lessons: The first thing I've learned is to keep my promises. Another lesson is that friends matter more than money.",
    te: "మీ జీవిత పాఠాల గురించి ఒక నిమిషం మాట్లాడటం నేర్చుకుందాం: The first thing I've learned is to keep my promises. Another lesson is that friends matter more than money.",
  },
  seo: {
    title: "A One-Minute Talk on Life Lessons in English for Telugu Speakers",
    description:
      "Say The first thing I've learned is to keep my promises. Simple lessons for Telugu speakers on a short talk with reasons and examples.",
  },
  pattern: [
    { text: "The first thing", role: "what" },
    { text: "I've", role: "who" },
    { text: "learned", role: "action" },
    { text: "is to keep my promises", role: "what" },
  ],
  core: [
    { en: "The first thing I've learned is to keep my promises.", te: "నేను నేర్చుకున్న మొదటి విషయం, ఇచ్చిన మాట నిలబెట్టుకోవడం.", extra: ["learn"] },
    { en: "Another lesson is that friends matter more than money.", te: "ఇంకో పాఠం ఏంటంటే, డబ్బు కంటే స్నేహితులే ముఖ్యం.", extra: ["matters"] },
    { en: "Above all, be honest, even when it's hard.", te: "అన్నిటికంటే ముఖ్యంగా, కష్టమైనా నిజాయితీగా ఉండండి.", extra: ["honesty"] },
    { en: "Finally, never stop learning new things.", te: "చివరగా, కొత్త విషయాలు నేర్చుకోవడం ఎప్పుడూ ఆపకండి.", extra: ["to"] },
    { en: "I keep my word, even in small things.", te: "చిన్న విషయాల్లో కూడా ఇచ్చిన మాట నిలబెట్టుకుంటాను.", extra: ["words"] },
    { en: "For example, I once lost a good friend over money.", te: "ఉదాహరణకి, ఒకసారి డబ్బు విషయంలో ఒక మంచి స్నేహాన్ని పోగొట్టుకున్నాను.", extra: ["for"] },
    { en: "That's the life lesson I want to share today.", te: "ఈ రోజు నేను మీతో పంచుకోవాలనుకున్న జీవిత పాఠం అదే.", extra: ["sharing"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Think of three things you've learned in life. Say them aloud in one minute, with First, Another and Finally.",
    te: "జీవితంలో మీరు నేర్చుకున్న మూడు విషయాలు ఆలోచించండి. First, Another, Finally వాడుతూ ఒక నిమిషంలో బయటికి చెప్పండి.",
  },
  words: [
    { en: "life lesson", te: "జీవిత పాఠం" },
    { en: "career day", te: "స్కూల్‌లో ఉద్యోగాల గురించి చెప్పే రోజు" },
    { en: "keep your word", te: "ఇచ్చిన మాట నిలబెట్టుకోవడం" },
    { en: "honesty", te: "నిజాయితీ" },
    { en: "above all", te: "అన్నిటికంటే ముఖ్యంగా" },
  ],
  grammar: ["present-perfect", "connectors", "gerunds-infinitives"],
  topics: ["people", "feelings", "neighbours"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "A one-minute talk", te: "ఒక నిమిషం ప్రసంగం" },
      body: {
        en: "Give three lessons in order: The first thing I've learned is …, Another lesson is …, Finally, … After each one, add a reason or a short example.",
        te: "మూడు పాఠాలు వరుసగా చెప్పండి: The first thing I've learned is …, Another lesson is …, Finally, … ప్రతిదాని తర్వాత ఒక కారణం గానీ చిన్న ఉదాహరణ గానీ చెప్పండి.",
      },
      bridge: {
        te: ["నేను నేర్చుకున్న", "మొదటి విషయం,", "ఇచ్చిన మాట నిలబెట్టుకోవడం"],
        en: [
          { text: "The first thing", role: "what" },
          { text: "I've", role: "who" },
          { text: "learned", role: "action" },
          { text: "is to keep my promises", role: "what" },
        ],
      },
      examples: [
        { en: "The first thing I've learned is to keep my promises.", te: "నేను నేర్చుకున్న మొదటి విషయం, ఇచ్చిన మాట నిలబెట్టుకోవడం." },
        { en: "Another lesson is that friends matter more than money.", te: "ఇంకో పాఠం ఏంటంటే, డబ్బు కంటే స్నేహితులే ముఖ్యం." },
        { en: "Finally, never stop learning new things.", te: "చివరగా, కొత్త విషయాలు నేర్చుకోవడం ఎప్పుడూ ఆపకండి." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Words that guide the listener", te: "వినేవాళ్ళకి దారి చూపే మాటలు" },
      items: [
        {
          form: "The first thing I've learned is …",
          useFor: { en: "To start your list.", te: "లిస్ట్ మొదలుపెట్టడానికి." },
          example: { en: "The first thing I've learned is to keep my promises.", te: "నేను నేర్చుకున్న మొదటి విషయం, ఇచ్చిన మాట నిలబెట్టుకోవడం." },
        },
        {
          form: "Another lesson is that …",
          useFor: { en: "To add the next lesson.", te: "తర్వాతి పాఠం చేర్చడానికి." },
          example: { en: "Another lesson is that friends matter more than money.", te: "ఇంకో పాఠం ఏంటంటే, డబ్బు కంటే స్నేహితులే ముఖ్యం." },
        },
        {
          form: "For example, …",
          useFor: { en: "To give a short story as proof.", te: "రుజువుగా ఒక చిన్న సంఘటన చెప్పడానికి." },
          example: { en: "For example, I once lost a good friend over money.", te: "ఉదాహరణకి, ఒకసారి డబ్బు విషయంలో ఒక మంచి స్నేహాన్ని పోగొట్టుకున్నాను." },
        },
        {
          form: "Finally, … / Above all, …",
          useFor: { en: "For the last lesson, or the most important one.", te: "చివరి పాఠానికి, లేదా అన్నిటికంటే ముఖ్యమైనదానికి." },
          example: { en: "Above all, be honest, even when it's hard.", te: "అన్నిటికంటే ముఖ్యంగా, కష్టమైనా నిజాయితీగా ఉండండి." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "article",
      wrong: "The money is not everything in the life.",
      right: "Money is not everything in life.",
      why: {
        en: "For money and life in general, English uses no the; Telugu speakers often add it.",
        te: "మామూలుగా డబ్బు, జీవితం గురించి మాట్లాడేటప్పుడు the రాదు; మనం అనవసరంగా చేర్చేస్తాం.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "state-ing",
      wrong: "I am believing that honesty always pays.",
      right: "I believe that honesty always pays.",
      why: {
        en: "Believe is a thought, not an action, so it does not take -ing.",
        te: "believe ఒక నమ్మకం, చేసే పని కాదు; అందుకే -ing రాదు.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "he-she-s",
      prompt: {
        en: "Give an example to the students: your old teacher, Gopal, always does what he promises.",
        te: "విద్యార్థులకి ఒక ఉదాహరణ చెప్పండి: మీ పాత టీచర్ గోపాల్ గారు మాట ఇస్తే ఎప్పుడూ నిలబెట్టుకుంటారు.",
      },
      options: [
        "My old teacher, Gopal, always keeps his word.",
        "My old teacher, Gopal, always keep his word.",
        "My old teacher, Gopal, always keeps his words.",
      ],
      answer: 0,
      why: {
        en: "One person takes s on the verb, and the fixed phrase is keep your word, never words.",
        te: "ఒక్కరి గురించి verb కి s; ఈ మాట ఎప్పుడూ keep your word, words కాదు.",
      },
    },
    {
      id: "p2",
      type: "passage",
      kind: "notice",
      heading: "Zilla Parishad High School, Khammam",
      lines: [
        "Career Day for Class 9 and Class 10",
        "Saturday, 14 December, from 10 am to 1 pm",
        "Five guests from our town will talk to the students.",
        "Each guest will speak for about five minutes.",
        "They will share three things they have learned in life.",
        "After each talk, students may ask two or three questions.",
        "Parents and neighbours are welcome to attend.",
        "Lunch will be served in the school hall at 1 pm.",
        "Headmistress, ZP High School",
      ],
      questions: [
        {
          prompt: { en: "How long will each guest speak?", te: "ఒక్కో అతిథి ఎంతసేపు మాట్లాడతారు?" },
          options: ["About five minutes", "About one hour", "From 10 to 1"],
          answer: 0,
          why: {
            en: "The fourth line gives the length of every guest's talk.",
            te: "నాలుగో లైన్‌లో ఒక్కో అతిథి మాట్లాడే సమయం ఉంది.",
          },
        },
        {
          prompt: { en: "What will the guests talk about?", te: "అతిథులు దేని గురించి మాట్లాడతారు?" },
          options: ["Three things they have learned in life", "Their marks in school", "Jobs in other countries"],
          answer: 0,
          why: {
            en: "The fifth line says the guests will share lessons from their own lives.",
            te: "అతిథులు తమ జీవితంలోని పాఠాలు పంచుకుంటారని ఐదో లైన్ చెప్తోంది.",
          },
        },
        {
          prompt: { en: "What can students do after each talk?", te: "ప్రతి ప్రసంగం తర్వాత విద్యార్థులు ఏం చేయొచ్చు?" },
          options: ["Ask a few questions", "Eat lunch in the hall", "Give a talk of their own"],
          answer: 0,
          why: {
            en: "The sixth line lets students ask the guest something after every talk.",
            te: "ప్రతి ప్రసంగం తర్వాత అతిథిని అడగొచ్చని ఆరో లైన్ చెప్తోంది.",
          },
        },
      ],
    },
    {
      id: "p3",
      type: "fillBlank",
      fixIt: "preposition",
      sentence: "I started my first job ___ nineteen seventy-eight.",
      te: "1978 లో నా మొదటి ఉద్యోగం మొదలుపెట్టాను.",
      options: ["in", "on", "at"],
      answer: 0,
      why: {
        en: "Years take in; on is for dates and days, and at is for clock times.",
        te: "సంవత్సరానికి in; తేదీలు, రోజులకి on; గడియారం టైమ్‌కి at.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      sentence: "Another lesson is that friends matters more than money.",
      wrongIndex: 5,
      fix: "Another lesson is that friends matter more than money.",
      why: {
        en: "Friends are more than one person, so the verb takes no s.",
        te: "friends అంటే ఒకరి కంటే ఎక్కువ; అందుకే verb కి s రాదు.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      situation: {
        en: "At the career day, begin your talk. Say the first thing you've learned is to save before you spend.",
        te: "career day లో మీ ప్రసంగం మొదలుపెట్టండి. మీరు నేర్చుకున్న మొదటి విషయం, ఖర్చు పెట్టే ముందు దాచుకోవడం అని చెప్పండి.",
      },
      expected: [
        "The first thing I've learned is to save before I spend.",
        "The first thing I've learned is to save first.",
        "First, I've learned to save before I spend.",
      ],
      options: [
        "The first thing I've learned is to save before I spend.",
        "The first thing I've learn is to save before I spend.",
        "First thing, you must all save. Understand?",
      ],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "plural",
      situation: {
        en: "End your talk. Say these are the three lessons you've learned, and thank the students for listening.",
        te: "మీ ప్రసంగం ముగించండి. మీరు నేర్చుకున్న మూడు పాఠాలు ఇవే అని చెప్పి, విన్నందుకు విద్యార్థులకి థాంక్స్ చెప్పండి.",
      },
      expected: [
        "Those are the three lessons I've learned. Thank you for listening.",
        "Those are my three life lessons. Thank you.",
        "Thank you for listening to my three lessons.",
      ],
      options: [
        "Those are the three lessons I've learned. Thank you for listening.",
        "Those are the three lesson I've learned. Thank you for listening.",
        "That's all. You may go now.",
      ],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Career day at the school", te: "స్కూల్‌లో career day" },
    scene: {
      en: "You are a guest at the career day of a high school in your town. Ruth, a teacher, welcomes you and asks questions for the students.",
      te: "మీ ఊరి హైస్కూల్ career day కి మీరు అతిథిగా వెళ్ళారు. టీచర్ రూత్ గారు మీకు స్వాగతం చెప్పి, విద్యార్థుల తరఫున ప్రశ్నలు అడుగుతున్నారు.",
    },
    partner: { en: "Ruth (a teacher)", te: "రూత్ (టీచర్)" },
    skills: [
      { id: "talk", label: { en: "Life lessons in order", te: "జీవిత పాఠాలు వరుసగా" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Good morning, and welcome! Thank you for coming to our career day.",
        te: "గుడ్ మార్నింగ్, స్వాగతం! మా career day కి వచ్చినందుకు థాంక్స్.",
        hint: { en: "Thank her for inviting you, and say you are happy to be there.", te: "పిలిచినందుకు థాంక్స్ చెప్పి, రావడం సంతోషంగా ఉందని చెప్పండి." },
        replies: [
          { say: "Thank you for inviting me. I'm happy to be here.", good: true, skill: "polite" },
          { say: "Thank you for inviting me. I'm very much happy to be here.", good: false, skill: "polite", fixIt: "indian-english" },
        ],
      },
      {
        partner: "The students want to know: what's the first thing you've learned in life?",
        te: "విద్యార్థులు తెలుసుకోవాలనుకుంటున్నారు: జీవితంలో మీరు నేర్చుకున్న మొదటి విషయం ఏంటి?",
        hint: { en: "Give your first lesson, about promises.", te: "మీ మొదటి పాఠం చెప్పండి, ఇచ్చిన మాట గురించి." },
        replies: [
          { say: "The first thing I've learned is to keep my promises.", good: true, skill: "talk" },
          {
            say: "First thing, all of you must obey your elders. Understand?",
            good: false,
            skill: "polite",
            react: { en: "Oh! Perhaps something from your own life?", te: "ఓ! మీ సొంత జీవితం నుంచి ఏదైనా చెప్తారా?" },
          },
        ],
      },
      {
        partner: "Can you give them an example?",
        te: "వాళ్ళకి ఒక ఉదాహరణ చెప్తారా?",
        hint: { en: "Tell a short story about a time you kept your word.", te: "మీరు ఇచ్చిన మాట నిలబెట్టుకున్న ఒక సంఘటన చిన్నగా చెప్పండి." },
        replies: [
          { say: "Yes. I once promised to help a friend move. It rained, but I still went.", good: true, skill: "talk" },
          { say: "Yes. I once promised to help a friend move. It rained, but I still went to there.", good: false, skill: "talk", fixIt: "preposition" },
        ],
      },
      {
        partner: "Lovely. Is there another lesson?",
        te: "చాలా బాగుంది. ఇంకో పాఠం ఉందా?",
        hint: { en: "Give a second lesson, about friends and money.", te: "రెండో పాఠం చెప్పండి, స్నేహితులు, డబ్బు గురించి." },
        replies: [
          { say: "Another lesson is that friends matter more than money.", good: true, skill: "talk" },
          { say: "Another lesson is that friends matters more than money.", good: false, skill: "talk" },
        ],
      },
      {
        partner: "Thank you so much. The students really enjoyed your talk.",
        te: "చాలా థాంక్స్. విద్యార్థులకి మీ మాటలు చాలా నచ్చాయి.",
        hint: { en: "Thank her, and wish all the students well.", te: "ఆవిడకి థాంక్స్ చెప్పి, విద్యార్థులందరికీ all the best చెప్పండి." },
        replies: [
          { say: "Thank you for having me. All the best to the students!", good: true, skill: "polite" },
          { say: "Thank you for having me. All the best to all the student!", good: false, skill: "polite", fixIt: "plural" },
        ],
      },
    ],
  },
};
