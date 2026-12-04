import type { Lesson } from "../../types";

/** Week 113, Day 3 (CURRICULUM §6): consonant clusters with no added vowel — I asked the staff at the station for a sleeper ticket. My street is next to the school. */
export const day: Lesson = {
  id: "clear-speech-no-extra-vowel",
  kind: "lesson",
  title: { en: "School, Not Iskool", te: "ముందు అచ్చు చేర్చకుండా" },
  subtitle: "st, sk, sl with no extra vowel",
  summary: {
    en: "Say st, sk and sl with no extra vowel: I asked the staff at the station for a sleeper ticket. My street is next to the school.",
    te: "st, sk, sl లాంటి జంట హల్లుల ముందు అచ్చు చేర్చకుండా పలకడం నేర్చుకుందాం: I asked the staff at the station for a sleeper ticket. My street is next to the school.",
  },
  seo: {
    title: "Saying School and Station Clearly in English for Telugu Speakers",
    description: "Say school, station and street with no extra vowel, not iskool or istation. Simple lessons for Telugu speakers, at the station counter.",
  },
  pattern: [
    { text: "I", role: "who" },
    { text: "asked", role: "action" },
    { text: "the staff at the station", role: "what" },
    { text: "for a sleeper ticket", role: "what" },
  ],
  core: [
    { en: "My street is next to the school.", te: "మా వీధి స్కూల్ పక్కనే ఉంది.", extra: ["are"] },
    { en: "I asked the staff at the station for a sleeper ticket.", te: "స్టేషన్‌లో సిబ్బందిని sleeper ticket అడిగాను.", extra: ["ask"] },
    { en: "The train stops at this station for two minutes.", te: "ఈ స్టేషన్‌లో రైలు రెండు నిమిషాలు ఆగుతుంది.", extra: ["stop"] },
    { en: "One sleeper ticket to Visakhapatnam, please.", te: "విశాఖపట్నానికి ఒక sleeper ticket ఇవ్వండి.", extra: ["tickets"] },
    { en: "Is there a general store near the bus stop?", te: "బస్ స్టాప్ దగ్గర ఏదైనా జనరల్ స్టోర్ ఉందా?", extra: ["are"] },
    { en: "I'll take the express train at six.", te: "నేను ఆరింటికి express రైలు ఎక్కుతాను.", extra: ["will"] },
    { en: "Swapna sleeps early and starts work at seven.", te: "స్వప్న గారు త్వరగా పడుకుని, ఏడింటికి పని మొదలుపెడతారు.", extra: ["start"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Say this tongue twister slowly, with no sound before any s: Sita's street stall sells sweets at the station.",
    te: "ఈ tongue twister ని మెల్లగా అనండి, ఏ s ముందూ అచ్చు చేర్చకుండా: Sita's street stall sells sweets at the station.",
  },
  words: [
    { en: "vowel", te: "అచ్చు (a, e, i, o, u లాంటి sound)" },
    { en: "sleeper ticket", te: "స్లీపర్ క్లాస్ టికెట్" },
    { en: "booking clerk", te: "టికెట్ ఇచ్చే క్లర్క్" },
    { en: "unreserved", te: "రిజర్వేషన్ లేని, జనరల్" },
    { en: "tongue twister", te: "నాలుక తిరగని మాటల వరుస" },
  ],
  grammar: ["pronunciation", "past-simple", "present-simple"],
  topics: ["transport", "travel"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "No vowel before st, sk, sl", te: "st, sk, sl ముందు అచ్చు వద్దు" },
      body: {
        en: "Many Telugu speakers add a vowel before st, sk or sl, so school becomes iskool or sukool. Start straight on the hiss, sss, then go on: school.",
        te: "చాలామంది st, sk, sl ముందు ఒక అచ్చు చేర్చి school ని 'ఇస్కూల్', 'సుకూల్' అంటారు. నేరుగా స్స్ తో మొదలుపెట్టి ముందుకి వెళ్ళండి: school.",
      },
      bridge: {
        te: ["నేను", "స్టేషన్‌లో సిబ్బందిని", "sleeper ticket", "అడిగాను"],
        en: [
          { text: "I", role: "who" },
          { text: "asked", role: "action" },
          { text: "the staff at the station", role: "what" },
          { text: "for a sleeper ticket", role: "what" },
        ],
      },
      examples: [
        { en: "My street is next to the school.", te: "మా వీధి స్కూల్ పక్కనే ఉంది." },
        { en: "I asked the staff at the station for a sleeper ticket.", te: "స్టేషన్‌లో సిబ్బందిని sleeper ticket అడిగాను." },
        { en: "The train stops at this station for two minutes.", te: "ఈ స్టేషన్‌లో రైలు రెండు నిమిషాలు ఆగుతుంది." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Where the extra vowel creeps in", te: "అదనపు అచ్చు ఎక్కడ దూరుతుంది?" },
      items: [
        {
          form: "at the start: school, station, sleeper",
          useFor: { en: "Start on the s. No i before it.", te: "s తోనే మొదలుపెట్టండి. ముందు 'ఇ' వద్దు." },
          example: { en: "My street is next to the school.", te: "మా వీధి స్కూల్ పక్కనే ఉంది." },
        },
        {
          form: "in the middle: express, general store",
          useFor: { en: "Keep the consonants together, with no u between them.", te: "హల్లులు కలిపే అనండి; మధ్యలో 'ఉ' వద్దు." },
          example: { en: "I'll take the express train at six.", te: "నేను ఆరింటికి express రైలు ఎక్కుతాను." },
        },
        {
          form: "at the end: asked, sleeps, starts",
          useFor: { en: "Finish on the consonants. Don't add u at the end.", te: "హల్లులతోనే ముగించండి. చివర 'ఉ' చేర్చకండి." },
          example: { en: "Swapna sleeps early and starts work at seven.", te: "స్వప్న గారు త్వరగా పడుకుని, ఏడింటికి పని మొదలుపెడతారు." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      wrong: "My istreet is next to the iskool.",
      right: "My street is next to the school.",
      why: {
        en: "Istreet and iskool add a sound that is not there. Start on the s, hold it, and go straight on.",
        te: "istreet, iskool లో లేని sound చేరుతుంది. s తో మొదలుపెట్టి, కొంచెం ఆపి, నేరుగా ముందుకి వెళ్ళండి.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "article",
      wrong: "Is there general store near the bus stop?",
      right: "Is there a general store near the bus stop?",
      why: {
        en: "After is there, one thing needs a. Telugu has no word like a, so it slips out.",
        te: "is there తర్వాత ఒక వస్తువుకి a కావాలి. తెలుగులో a లాంటి పదం లేదు, అందుకే వదిలేస్తాం.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "You said iskool, and a visitor from Delhi looked lost. What went wrong?",
        te: "మీరు 'ఇస్కూల్' అన్నారు, ఢిల్లీ నుంచి వచ్చినవారికి అర్థం కాలేదు. ఏం తప్పు జరిగింది?",
      },
      options: ["An extra vowel came before the s.", "School needs an i before it.", "The word was too short."],
      answer: 0,
      why: {
        en: "School starts on the s. The extra i in front made it sound like a different word.",
        te: "school s తోనే మొదలవుతుంది. ముందు చేరిన 'ఇ' వల్ల వేరే పదంలా వినిపించింది.",
      },
    },
    {
      id: "p2",
      type: "passage",
      kind: "notice",
      heading: "Booking Office, Vijayawada Junction",
      lines: [
        "Dear passengers,",
        "Please fill in the reservation form before you come to the counter.",
        "Write the train number, the date and your station clearly.",
        "Counters 1 to 4 are for sleeper and AC tickets.",
        "Counter 5 is for unreserved tickets only.",
        "Senior citizens may use Counter 6.",
        "Please speak slowly and clearly to the booking clerk.",
        "Keep your ID card ready.",
        "Station Manager",
      ],
      questions: [
        {
          prompt: { en: "Where do you buy a general ticket with no seat number?", te: "సీట్ నంబర్ లేని జనరల్ టికెట్ ఎక్కడ కొనాలి?" },
          options: ["Counter 5", "Counter 6", "Counters 1 to 4"],
          answer: 0,
          why: {
            en: "The fifth line says that counter sells only tickets without a reservation.",
            te: "ఐదో లైన్ ప్రకారం ఆ counter లో రిజర్వేషన్ లేని టికెట్లు మాత్రమే ఇస్తారు.",
          },
        },
        {
          prompt: { en: "What should you do before you reach the counter?", te: "counter దగ్గరికి వెళ్ళే ముందు ఏం చేయాలి?" },
          options: ["Fill in the reservation form", "Show your ticket", "Speak to the station manager"],
          answer: 0,
          why: {
            en: "The second line asks passengers to have the form ready first.",
            te: "రెండో లైన్ ప్రకారం ముందే form నింపి పెట్టుకోవాలి.",
          },
        },
        {
          prompt: { en: "How should you speak to the booking clerk?", te: "booking clerk తో ఎలా మాట్లాడాలి?" },
          options: ["Slowly and clearly", "Loudly and fast", "Only in writing"],
          answer: 0,
          why: {
            en: "The seventh line asks for a calm pace, so the clerk catches every detail.",
            te: "ఏడో లైన్ ప్రకారం నెమ్మదిగా మాట్లాడాలి; అప్పుడే clerk కి అన్ని వివరాలు అర్థమవుతాయి.",
          },
        },
      ],
    },
    {
      id: "p3",
      type: "fillBlank",
      fixIt: "he-she-s",
      sentence: "The express train ___ at Rajahmundry for five minutes.",
      te: "express రైలు రాజమండ్రిలో ఐదు నిమిషాలు ఆగుతుంది.",
      options: ["stops", "stop", "stopping"],
      answer: 0,
      why: {
        en: "One train is like it, so the verb takes s. Stopping alone would need is before it.",
        te: "ఒక్క రైలు (it లాగా), అందుకే verb కి s. stopping ఒక్కటే వాడితే ముందు is కావాలి.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "duration",
      sentence: "I am waiting in this queue since six o'clock.",
      wrongIndex: 1,
      fix: "I have been waiting in this queue since six o'clock.",
      why: {
        en: "Since six joins a past time to now, so English uses have been waiting. Telugu ఎదురుచూస్తున్నాను sounds like am waiting.",
        te: "since six గతాన్ని ఇప్పటితో కలుపుతుంది, అందుకే have been waiting. తెలుగు 'ఎదురుచూస్తున్నాను' వల్ల am waiting అనేస్తాం.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "indian-english",
      situation: {
        en: "Your trip is on Sunday, but you want to travel on Friday instead. Ask the booking clerk.",
        te: "మీ ప్రయాణం ఆదివారం, కానీ శుక్రవారమే వెళ్ళాలనుకుంటున్నారు. booking clerk ని అడగండి.",
      },
      expected: ["Can I change my ticket to Friday?", "Could I change my ticket to Friday, please?", "I'd like to travel on Friday instead."],
      options: ["Can I change my ticket to Friday?", "Can I prepone my ticket to Friday?", "I can change my ticket to Friday?"],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "plural",
      situation: {
        en: "Ask the booking clerk for two sleeper tickets to Tirupati for Friday.",
        te: "శుక్రవారానికి తిరుపతికి రెండు sleeper tickets ఇవ్వమని booking clerk ని అడగండి.",
      },
      expected: ["Two sleeper tickets to Tirupati for Friday, please.", "Two sleeper tickets to Tirupati, please.", "Could I have two sleeper tickets to Tirupati for Friday?"],
      options: [
        "Two sleeper tickets to Tirupati for Friday, please.",
        "Two sleeper ticket to Tirupati for Friday, please.",
        "Give two sleeper tickets to Tirupati. Friday.",
      ],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "At a busy counter", te: "రద్దీగా ఉన్న counter దగ్గర" },
    scene: {
      en: "The station is noisy. You reach the counter after a long queue. Gopal, the booking clerk, is very busy.",
      te: "స్టేషన్ చాలా గోలగా ఉంది. పెద్ద queue తర్వాత counter దగ్గరికి చేరారు. booking clerk గోపాల్ గారు చాలా హడావిడిగా ఉన్నారు.",
    },
    partner: { en: "Gopal (booking clerk)", te: "గోపాల్ (booking clerk)" },
    voice: "b",
    skills: [
      { id: "clear", label: { en: "No extra vowel", te: "అదనపు అచ్చు లేకుండా" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Next, please! Where to?",
        te: "తర్వాతివాళ్ళు రండి! ఎక్కడికి?",
        hint: { en: "Greet him, and ask for one sleeper ticket. You are going to Visakhapatnam.", te: "నమస్కారం చెప్పి, ఒక sleeper ticket అడగండి. మీరు విశాఖపట్నం వెళ్తున్నారు." },
        replies: [
          { say: "Good morning. One sleeper ticket to Visakhapatnam, please.", good: true, skill: "clear" },
          { say: "Good morning. I am wanting one sleeper ticket to Visakhapatnam.", good: false, skill: "clear", fixIt: "state-ing" },
        ],
      },
      {
        partner: "Which train, and which day?",
        te: "ఏ రైలు, ఏ రోజు?",
        hint: { en: "Say the express at six in the morning, this Saturday.", te: "ఈ శనివారం, పొద్దున ఆరింటి express అని చెప్పండి." },
        replies: [
          { say: "The six o'clock express, this Saturday, please.", good: true, skill: "clear" },
          {
            say: "The six o'clock express. Saturday. Hurry up, please.",
            good: false,
            skill: "polite",
            react: { en: "Please wait. Everyone in the queue is in a hurry.", te: "కొంచెం ఆగండి. queue లో అందరూ తొందరలోనే ఉన్నారు." },
          },
        ],
      },
      {
        partner: "Okay. One sleeper, Saturday. That's 450 rupees.",
        te: "సరే. ఒక sleeper, శనివారం. 450 రూపాయలు.",
        hint: { en: "Pay, and ask which platform the train leaves from.", te: "డబ్బులు ఇచ్చి, రైలు ఏ platform నుంచి బయలుదేరుతుందో అడగండి." },
        replies: [
          { say: "Here you are. Which platform does it leave from?", good: true, skill: "clear" },
          { say: "Here you are. Which platform it leaves from?", good: false, skill: "clear", fixIt: "question" },
        ],
      },
      {
        partner: "Platform three. Here's your ticket. Have a safe trip.",
        te: "మూడో platform. ఇదిగోండి మీ టికెట్. జాగ్రత్తగా వెళ్ళిరండి.",
        hint: { en: "Thank him, and wish him a good day.", te: "థాంక్స్ చెప్పి, మంచి రోజు కావాలని చెప్పండి." },
        replies: [
          { say: "Thank you very much. Have a good day.", good: true, skill: "polite" },
          { say: "Thanks you. Have a good day.", good: false, skill: "polite" },
        ],
      },
    ],
  },
};
