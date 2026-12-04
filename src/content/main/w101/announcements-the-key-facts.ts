import type { Lesson } from "../../types";

/** Week 101, Day 4 (CURRICULUM §6): key facts or extra details, and checking what you missed — The key facts are the time, the place and what to bring. */
export const day: Lesson = {
  id: "announcements-the-key-facts",
  kind: "lesson",
  title: { en: "What Were the Key Facts?", te: "ముఖ్యమైన విషయాలేంటి?" },
  subtitle: "key facts or extra details?",
  summary: {
    en: "Learn to pick the key facts from an announcement, the time, the place and what to bring, and to check what you missed.",
    te: "అనౌన్స్‌మెంట్‌ నుంచి ముఖ్యమైన విషయాలు (టైమ్, చోటు, ఏం తేవాలి) పట్టుకోవడం, వినపడనిది అడిగి తెలుసుకోవడం నేర్చుకుందాం.",
  },
  seo: {
    title: "Picking Out Key Facts in English for Telugu Speakers",
    description:
      "The key facts are the time, the place and what to bring. Check what you missed: Did they say gate twelve or twenty? Lessons for Telugu speakers.",
  },
  pattern: [
    { text: "The key facts", role: "who" },
    { text: "are", role: "action" },
    { text: "the time, the place and what to bring", role: "what" },
  ],
  core: [
    { en: "What were the key facts?", te: "ముఖ్యమైన విషయాలేంటి?", extra: ["was"] },
    {
      en: "The key facts are the time, the place and what to bring.",
      te: "ముఖ్యమైన విషయాలు మూడు: టైమ్, చోటు, ఏం తీసుకురావాలో.",
      extra: ["is"],
    },
    { en: "Sorry, did they say gate twelve or gate twenty?", te: "సారీ, పన్నెండో గేట్ అన్నారా, ఇరవయ్యో గేట్ అన్నారా?", extra: ["said"] },
    { en: "The eye camp will be held on Sunday at the school.", te: "ఆదివారం స్కూల్‌లో eye camp పెడతారు.", extra: ["is"] },
    { en: "Please bring your Aadhaar card and your old glasses.", te: "దయచేసి మీ ఆధార్ కార్డ్, పాత కళ్ళద్దాలు తీసుకురండి.", extra: ["brings"] },
    { en: "The rest is extra detail, so you don't need to remember it.", te: "మిగతాది అదనపు వివరం, అది గుర్తుపెట్టుకోనక్కర్లేదు.", extra: ["remembering"] },
    { en: "Could you tell me the time again? I didn't catch it.", te: "టైమ్ ఇంకోసారి చెప్తారా? నాకు సరిగ్గా వినపడలేదు.", extra: ["say"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Read one notice today, on a wall, a gate or a WhatsApp group. Say its key facts aloud: the time, the place and what to bring.",
    te: "ఈ రోజు ఒక నోటీసు చదవండి: గోడ మీద, గేట్ దగ్గర లేదా WhatsApp గ్రూప్‌లో. దాని ముఖ్యమైన విషయాలు గట్టిగా చెప్పండి: టైమ్, చోటు, ఏం తేవాలి.",
  },
  words: [
    { en: "key facts", te: "ముఖ్యమైన విషయాలు" },
    { en: "detail", te: "చిన్న వివరం" },
    { en: "cataract", te: "కంటిలో శుక్లం, cataract" },
    { en: "jot down", te: "త్వరగా రాసుకోవడం" },
    { en: "clarify", te: "స్పష్టంగా చెప్పడం, సందేహం తీర్చడం" },
  ],
  grammar: ["passive-voice", "will", "past-simple", "question-words"],
  topics: ["health", "neighbours", "people"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Key facts or extra details?", te: "ముఖ్యమైనవా, అదనపు వివరాలా?" },
      body: {
        en: "An announcement has key facts and extra details. The key facts tell you what to do: when, where and what to bring. Jot those down, and let the rest go.",
        te: "అనౌన్స్‌మెంట్‌లో ముఖ్యమైన విషయాలు, అదనపు వివరాలు ఉంటాయి. ఏం చేయాలో చెప్పేవే ముఖ్యం: ఎప్పుడు, ఎక్కడ, ఏం తేవాలి. అవి రాసుకోండి, మిగతావి వదిలేయండి.",
      },
      bridge: {
        te: ["ముఖ్యమైన విషయాలు", "టైమ్, చోటు, ఏం తేవాలో"],
        en: [
          { text: "The key facts", role: "who" },
          { text: "are", role: "action" },
          { text: "the time, the place and what to bring", role: "what" },
        ],
      },
      examples: [
        { en: "The key facts are the time, the place and what to bring.", te: "ముఖ్యమైన విషయాలు మూడు: టైమ్, చోటు, ఏం తీసుకురావాలో." },
        { en: "The eye camp will be held on Sunday at the school.", te: "ఆదివారం స్కూల్‌లో eye camp పెడతారు." },
        { en: "The rest is extra detail, so you don't need to remember it.", te: "మిగతాది అదనపు వివరం, అది గుర్తుపెట్టుకోనక్కర్లేదు." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Checking what you missed", te: "వినపడనిది అడిగి తెలుసుకోవడం" },
      items: [
        {
          form: "Did they say … or …?",
          useFor: { en: "You heard two numbers and can't tell which.", te: "రెండు నంబర్లలో ఏదో అర్థం కాలేదు." },
          example: { en: "Sorry, did they say gate twelve or gate twenty?", te: "సారీ, పన్నెండో గేట్ అన్నారా, ఇరవయ్యో గేట్ అన్నారా?" },
        },
        {
          form: "I didn't catch the …",
          useFor: { en: "You missed one fact completely.", te: "ఒక విషయం అసలు వినపడలేదు." },
          example: { en: "Sorry, I didn't catch the place.", te: "సారీ, చోటు ఏదో నాకు వినపడలేదు." },
        },
        {
          form: "Could you clarify …?",
          useFor: { en: "A polite way to ask someone to make a point clear.", te: "ఏదైనా స్పష్టంగా చెప్పమని మర్యాదగా అడగడానికి." },
          example: { en: "Could you clarify what we need to bring?", te: "ఏం తేవాలో కొంచెం స్పష్టంగా చెప్తారా?" },
        },
        {
          form: "So, it's …, right?",
          useFor: { en: "Say the key facts back to be sure.", te: "సరిగ్గా అర్థమైందో లేదో, ముఖ్యమైనవి మళ్ళీ చెప్పి చూడండి." },
          example: { en: "So, it's on Sunday at nine, right?", te: "అంటే, ఆదివారం తొమ్మిదింటికి, అంతేనా?" },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "article",
      wrong: "The eye camp will be held at school near the temple.",
      right: "The eye camp will be held at the school near the temple.",
      why: {
        en: "We point to one school, the one near the temple, so it needs the in front.",
        te: "గుడి దగ్గర ఉన్న ఆ ఒక్క స్కూల్ అని చూపిస్తున్నాం, అందుకే ముందు the కావాలి.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "be",
      wrong: "The camp free for senior citizens.",
      right: "The camp is free for senior citizens.",
      why: {
        en: "English needs is before free; Telugu ఉచితం needs no verb.",
        te: "ఇంగ్లీష్‌లో free ముందు is కావాలి; తెలుగులో 'ఉచితం' కి verb అక్కర్లేదు.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "listenChoose",
      say: "Good morning, residents. A free eye camp will be held this Sunday at the government school. It starts at 9 am and ends at 1 pm. Doctors from Vijayawada will check your eyes for cataract. Please bring your Aadhaar card and your old glasses. Tea and biscuits will be served.",
      prompt: { en: "Listen to the announcement from the colony office. What is it about?", te: "కాలనీ ఆఫీస్ అనౌన్స్‌మెంట్ వినండి. ఇది దేని గురించి?" },
      options: ["A free eye camp", "A new school building", "A meeting about water"],
      answer: 0,
    },
    {
      id: "p2",
      type: "choose",
      say: "Good morning, residents. A free eye camp will be held this Sunday at the government school. It starts at 9 am and ends at 1 pm. Doctors from Vijayawada will check your eyes for cataract. Please bring your Aadhaar card and your old glasses. Tea and biscuits will be served.",
      prompt: {
        en: "Listen again. Which of these is an extra detail, not a key fact?",
        te: "మళ్ళీ వినండి. వీటిలో ఏది ముఖ్యమైన విషయం కాదు, అదనపు వివరం?",
      },
      options: ["Tea and biscuits will be served.", "It starts at 9 am.", "Bring your Aadhaar card."],
      answer: 0,
      why: {
        en: "The tea tells you nothing you must do, but you need the time and the card.",
        te: "టీ గురించి తెలియకపోయినా నష్టం లేదు; టైమ్, కార్డ్ మాత్రం తప్పకుండా తెలియాలి.",
      },
    },
    {
      id: "p3",
      type: "passage",
      kind: "notice",
      heading: "Sri Sai Nagar Residents' Welfare Association",
      lines: [
        "Free Eye Camp for Senior Citizens",
        "This Sunday, from 9 am to 1 pm, at the Government High School.",
        "Doctors from the district hospital will check your eyes for cataract.",
        "Those who need an operation will be told the next steps.",
        "Please bring your Aadhaar card, your old glasses and any eye reports.",
        "Registration starts at 8:30 am. Tokens will be given at the gate.",
        "Volunteers will help those who cannot walk far.",
        "Secretary, Residents' Welfare Association",
      ],
      questions: [
        {
          prompt: { en: "When does registration start?", te: "registration ఎన్నింటికి మొదలవుతుంది?" },
          options: ["At 8:30 am", "At 9 am", "At 1 pm"],
          answer: 0,
          why: {
            en: "The sixth line gives the time, half an hour before the doctors begin.",
            te: "ఆరో లైన్‌లో ఆ టైమ్ ఉంది, డాక్టర్లు మొదలుపెట్టడానికి అరగంట ముందు.",
          },
        },
        {
          prompt: { en: "What should you take with you?", te: "మీతో ఏం తీసుకెళ్ళాలి?" },
          options: ["Aadhaar card, old glasses and eye reports", "Two photos and a ration card", "Money for the operation"],
          answer: 0,
          why: {
            en: "The fifth line lists three things to carry, and money is not one of them.",
            te: "ఐదో లైన్‌లో తీసుకెళ్ళాల్సిన మూడు వస్తువులు ఉన్నాయి; డబ్బు గురించి లేదు.",
          },
        },
        {
          prompt: { en: "Who will help people who cannot walk far?", te: "ఎక్కువ దూరం నడవలేనివాళ్ళకి ఎవరు సాయం చేస్తారు?" },
          options: ["Volunteers", "The doctors", "The secretary"],
          answer: 0,
          why: {
            en: "The seventh line says helpers will be there for them at the camp.",
            te: "ఏడో లైన్ ప్రకారం క్యాంప్‌లో వాళ్ళకి సాయం చేసేవాళ్ళు ఉంటారు.",
          },
        },
      ],
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "preposition",
      sentence: "The camp will be held in Sunday at the school.",
      wrongIndex: 5,
      fix: "The camp will be held on Sunday at the school.",
      why: {
        en: "Days of the week take on in English; in is for months and years.",
        te: "వారంలో రోజులకి ఇంగ్లీష్‌లో on వాడాలి; in నెలలకి, సంవత్సరాలకి.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "question",
      situation: {
        en: "At the camp, the volunteer said room two or room ten. You're not sure which. Check with her.",
        te: "క్యాంప్‌లో volunteer రెండో రూమ్ అన్నారో, పదో రూమ్ అన్నారో మీకు సరిగ్గా తెలీదు. ఆవిడని అడిగి నిర్ధారించుకోండి.",
      },
      expected: ["Sorry, did you say room two or room ten?", "Excuse me, was it room two or room ten?", "Sorry, is it room two or room ten?"],
      options: ["Sorry, did you say room two or room ten?", "Sorry, did you said room two or room ten?", "Room two or ten? Speak clearly."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "article",
      situation: {
        en: "Your friend Kumar asks what the announcement was about. Give him the key facts in one sentence.",
        te: "అనౌన్స్‌మెంట్ దేని గురించని మీ స్నేహితుడు కుమార్ గారు అడిగారు. ముఖ్యమైన విషయాలు ఒక్క వాక్యంలో చెప్పండి.",
      },
      expected: [
        "It's a free eye camp on Sunday at the government school.",
        "There's a free eye camp on Sunday, from nine to one, at the school.",
        "A free eye camp will be held on Sunday at the school.",
      ],
      options: [
        "It's a free eye camp on Sunday at the government school.",
        "It's free eye camp on Sunday at the government school.",
        "It's a free eye camp in Sunday at the government school.",
      ],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Telling Jyothi about the eye camp", te: "eye camp గురించి జ్యోతి గారికి చెప్పడం" },
    scene: {
      en: "You heard the eye camp announcement at the colony gate. Your neighbour Jyothi missed it.",
      te: "కాలనీ గేట్ దగ్గర eye camp అనౌన్స్‌మెంట్ విన్నారు. పక్కింటి జ్యోతి గారు అది వినలేదు.",
    },
    partner: { en: "Jyothi (a neighbour)", te: "జ్యోతి (పక్కింటివారు)" },
    skills: [
      { id: "pass", label: { en: "Passing on the key facts", te: "ముఖ్యమైన విషయాలు చెప్పడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Hello! People were talking at the gate. What was the announcement about?",
        te: "హలో! గేట్ దగ్గర అందరూ మాట్లాడుకుంటున్నారు. అనౌన్స్‌మెంట్ దేని గురించి?",
        hint: { en: "Greet her, and say what the announcement was about.", te: "పలకరించి, అనౌన్స్‌మెంట్ దేని గురించో చెప్పండి." },
        replies: [
          { say: "Hello, Jyothi. There's a free eye camp this Sunday.", good: true, skill: "pass" },
          { say: "Hello, Jyothi. There's free eye camp this Sunday.", good: false, skill: "pass", fixIt: "article" },
        ],
      },
      {
        partner: "Oh, good! My mother needs her eyes checked. Where is it?",
        te: "ఓ, మంచిది! మా అమ్మగారికి కళ్ళు చెక్ చేయించాలి. ఎక్కడ పెడుతున్నారు?",
        hint: { en: "Tell her the place and the time.", te: "చోటు, టైమ్ చెప్పండి." },
        replies: [
          { say: "At the government school, from nine to one.", good: true, skill: "pass" },
          {
            say: "Why ask me? Go and read the notice yourself.",
            good: false,
            skill: "polite",
            react: { en: "Sorry, I just thought you might know.", te: "సారీ అండీ, మీకు తెలుసేమో అనుకున్నాను." },
          },
        ],
      },
      {
        partner: "Do we need to take anything with us?",
        te: "మనతో ఏమైనా తీసుకెళ్ళాలా?",
        hint: { en: "Tell her the two things her mother should bring.", te: "వాళ్ళ అమ్మగారు తేవాల్సిన రెండు వస్తువులు చెప్పండి." },
        replies: [
          { say: "Yes. Please bring her Aadhaar card and her old glasses.", good: true, skill: "pass" },
          { say: "Yes. Please bring her Aadhaar card and her old glass.", good: false, skill: "pass", fixIt: "plural" },
        ],
      },
      {
        partner: "Thank you! Let me jot it down, so I don't forget.",
        te: "థాంక్స్! మర్చిపోకుండా రాసుకుంటాను.",
        hint: { en: "Say you are glad to help, and offer to go together.", te: "సాయం చేయడం సంతోషమని చెప్పి, కలిసి వెళ్దామని అనండి." },
        replies: [
          { say: "You're welcome. Shall we go together on Sunday?", good: true, skill: "polite" },
          { say: "You're welcome. Shall we go together in Sunday?", good: false, skill: "polite", fixIt: "preposition" },
        ],
      },
    ],
  },
};
