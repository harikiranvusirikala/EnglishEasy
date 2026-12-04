import type { Lesson } from "../../types";

/** Week 81, Day 3 (CURRICULUM §6): present perfect simple and continuous with since and for (Fix-it 8) — How long have you been living in Hyderabad? I've known Mary since our college days. */
export const day: Lesson = {
  id: "old-friend-how-long",
  kind: "lesson",
  title: { en: "How Long Have You Been There?", te: "ఎన్నాళ్ళుగా అక్కడ ఉంటున్నారు?" },
  subtitle: "How long …? since, for",
  summary: {
    en: "Say how long, from then until now: How long have you been living in Hyderabad? I've known Mary since our college days.",
    te: "అప్పటి నుంచి ఇప్పటి వరకు ఎంత కాలమో చెప్పండి: How long have you been living in Hyderabad? I've known Mary since our college days.",
  },
  seo: {
    title: "How Long, Since and For in English for Telugu Speakers",
    description:
      "Ask How long have you been living here? and say I've known her since college. Simple lessons for Telugu speakers on since and for.",
  },
  pattern: [
    { text: "I", role: "who" },
    { text: "have been living", role: "action" },
    { text: "here", role: "what" },
    { text: "for twelve years.", role: "when" },
  ],
  core: [
    { en: "How long have you been living in Hyderabad?", te: "హైదరాబాద్‌లో ఎన్నాళ్ళుగా ఉంటున్నారు?", extra: ["are"] },
    { en: "I've been living here for twelve years.", te: "పన్నెండేళ్ళుగా ఇక్కడ ఉంటున్నాను.", extra: ["since"] },
    { en: "I've known Mary since our college days.", te: "కాలేజీ రోజుల నుంచి మేరీ గారు నాకు తెలుసు.", extra: ["knowing"] },
    { en: "We've been friends for over forty years.", te: "మేము నలభై ఏళ్ళకి పైగా స్నేహితులం.", extra: ["since"] },
    { en: "She has been teaching at the same school since nineteen ninety.", te: "1990 నుంచి ఆవిడ అదే స్కూల్‌లో పాఠాలు చెప్తున్నారు.", extra: ["is"] },
    { en: "How long have you known the bride's family?", te: "పెళ్ళికూతురు వాళ్ళ కుటుంబం మీకు ఎన్నాళ్ళుగా తెలుసు?", extra: ["did"] },
    { en: "We haven't met since you moved to Warangal.", te: "మీరు వరంగల్ వెళ్ళిపోయినప్పటి నుంచి మనం కలవలేదు.", extra: ["for"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Say aloud how long you have lived in your home and known your oldest friend: I've lived here for …, I've known … since ….",
    te: "మీ ఇంట్లో ఎన్నాళ్ళుగా ఉంటున్నారో, మీ పాత స్నేహితులు ఎప్పటి నుంచి తెలుసో గట్టిగా చెప్పండి: I've lived here for …, I've known … since ….",
  },
  words: [
    { en: "former", te: "పాత, ఇంతకుముందటి" },
    { en: "decade", te: "పదేళ్ళు, దశాబ్దం" },
    { en: "ever since", te: "అప్పటి నుంచి ఇప్పటి వరకు" },
    { en: "college days", te: "కాలేజీ రోజులు" },
    { en: "old times", te: "పాత రోజులు" },
  ],
  grammar: ["present-perfect-continuous", "present-perfect", "prepositions"],
  topics: ["people", "time", "festivals"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "From then until now", te: "అప్పటి నుంచి ఇప్పటి వరకు" },
      body: {
        en: "Telugu says ఉంటున్నాను even for many years. English needs have been: I've been living here for twelve years. Since gives the start; for gives how long.",
        te: "తెలుగులో ఎన్నేళ్ళైనా 'ఉంటున్నాను' అంటాం. ఇంగ్లీష్‌లో have been కావాలి. since మొదలైన టైమ్ చెప్తుంది; for ఎంత కాలమో చెప్తుంది.",
      },
      bridge: {
        te: ["పన్నెండేళ్ళుగా", "ఇక్కడ", "ఉంటున్నాను"],
        en: [
          { text: "I", role: "who" },
          { text: "have been living", role: "action" },
          { text: "here", role: "what" },
          { text: "for twelve years.", role: "when" },
        ],
      },
      examples: [
        { en: "How long have you been living in Hyderabad?", te: "హైదరాబాద్‌లో ఎన్నాళ్ళుగా ఉంటున్నారు?" },
        { en: "I've been living here for twelve years.", te: "పన్నెండేళ్ళుగా ఇక్కడ ఉంటున్నాను." },
        { en: "I've known Mary since our college days.", te: "కాలేజీ రోజుల నుంచి మేరీ గారు నాకు తెలుసు." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "since or for? -ing or not?", te: "since ఆ, for ఆ? -ing ఉండాలా?" },
      items: [
        {
          form: "since …",
          useFor: { en: "The starting point: since 1990, since our college days.", te: "మొదలైన టైమ్: since 1990, since our college days." },
          example: { en: "She has been teaching at the same school since nineteen ninety.", te: "1990 నుంచి ఆవిడ అదే స్కూల్‌లో పాఠాలు చెప్తున్నారు." },
        },
        {
          form: "for …",
          useFor: { en: "The length of time: for twelve years, for a decade.", te: "ఎంత కాలం: for twelve years, for a decade." },
          example: { en: "I've been living here for twelve years.", te: "పన్నెండేళ్ళుగా ఇక్కడ ఉంటున్నాను." },
        },
        {
          form: "I've been working …",
          useFor: { en: "An action still going on: living, working, teaching.", te: "ఇంకా జరుగుతున్న పని: living, working, teaching." },
          example: { en: "Grace has been working at the hospital for a decade.", te: "గ్రేస్ గారు పదేళ్ళుగా హాస్పిటల్‌లో పనిచేస్తున్నారు." },
        },
        {
          form: "I've known … / We've been …",
          useFor: { en: "Know, be and have: no -ing, even here.", te: "know, be, have: ఇక్కడ కూడా -ing రాదు." },
          example: { en: "We've been friends for over forty years.", te: "మేము నలభై ఏళ్ళకి పైగా స్నేహితులం." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "duration",
      wrong: "I am living in Hyderabad since two thousand ten.",
      right: "I have been living in Hyderabad since two thousand ten.",
      why: {
        en: "From a past start up to now, English uses have been, not am. Telugu ఉంటున్నాను sounds like the present, so am slips in.",
        te: "గతంలో మొదలై ఇప్పటికీ జరుగుతుంటే have been, am కాదు. తెలుగు 'ఉంటున్నాను' వర్తమానంలా అనిపిస్తుంది, అందుకే am వచ్చేస్తుంది.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "preposition",
      wrong: "I've known her since ten years.",
      right: "I've known her for ten years.",
      why: {
        en: "Ten years is a length of time, so use for; since needs a starting point, like a year or a day.",
        te: "పదేళ్ళు అనేది ఎంత కాలమో చెప్తుంది, అందుకే for; since కి మొదలైన టైమ్ కావాలి, ఒక సంవత్సరం లేదా రోజు లాగా.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "duration",
      prompt: {
        en: "At a wedding reception, ask your former neighbour Sarala how long she has lived in Hyderabad.",
        te: "పెళ్ళి రిసెప్షన్‌లో మీ పాత పక్కింటావిడ సరళ గారిని, హైదరాబాద్‌లో ఎన్నాళ్ళుగా ఉంటున్నారో అడగండి.",
      },
      options: ["How long have you been living in Hyderabad?", "How long you are living in Hyderabad?", "Since how long you are living in Hyderabad?"],
      answer: 0,
      why: {
        en: "Asking about time up to now needs have been, and have comes before you in a question.",
        te: "ఇప్పటి వరకు ఎంత కాలమో అడగాలంటే have been; ప్రశ్నలో have, you కంటే ముందు వస్తుంది.",
      },
    },
    {
      id: "p2",
      type: "passage",
      kind: "notice",
      heading: "ZP High School, Tenali: Golden Jubilee",
      lines: [
        "Dear old students,",
        "Our school has been teaching the children of Tenali for fifty years.",
        "We are celebrating our Golden Jubilee on Sunday, 14 December.",
        "The function starts at 10 am in the school ground.",
        "Mrs Kamala Rao, our headmistress since two thousand twelve, will welcome you.",
        "Many of our teachers have been with us for over a decade.",
        "Lunch will be served at 1 pm.",
        "Please bring an old photo from your school days.",
        "To register, please call the school office before 5 December.",
        "Old Students' Association, ZP High School",
      ],
      questions: [
        {
          prompt: { en: "How long has the school been teaching children?", te: "ఈ స్కూల్ ఎన్నాళ్ళుగా పిల్లలకి చదువు చెప్తోంది?" },
          options: ["For fifty years", "Since two thousand twelve", "For over a decade"],
          answer: 0,
          why: {
            en: "The second line gives the whole length of time with for; a golden jubilee means half a century.",
            te: "రెండో లైన్‌లో for తో మొత్తం కాలం ఉంది; golden jubilee అంటే యాభై ఏళ్ళు.",
          },
        },
        {
          prompt: { en: "What should old students bring?", te: "పాత విద్యార్థులు ఏం తీసుకురావాలి?" },
          options: ["An old photo", "Their lunch", "A gift for the teachers"],
          answer: 0,
          why: {
            en: "The eighth line asks for a picture from their time at the school.",
            te: "ఎనిమిదో లైన్ స్కూల్ రోజుల నాటి ఒక ఫోటో తెమ్మంటోంది.",
          },
        },
        {
          prompt: { en: "Since when has Mrs Kamala Rao been the headmistress?", te: "కమలా రావు గారు ఎప్పటి నుంచి హెడ్‌మిస్ట్రెస్‌గా ఉన్నారు?" },
          options: ["Since two thousand twelve", "Since the school opened", "Since last December"],
          answer: 0,
          why: {
            en: "The fifth line gives the year she started as head, with since.",
            te: "ఐదో లైన్‌లో since తో ఆవిడ హెడ్ అయిన సంవత్సరం ఉంది.",
          },
        },
      ],
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "state-ing",
      prompt: {
        en: "A friend asks how long you have known Mary. You met her in college.",
        te: "మేరీ గారు మీకు ఎన్నాళ్ళుగా తెలుసని స్నేహితులు అడిగారు. ఆవిడని కాలేజీలో కలిశారు.",
      },
      options: ["I've known her since our college days.", "I've been knowing her since our college days.", "I know her since our college days."],
      answer: 0,
      why: {
        en: "Know is a state, so it takes have known with no -ing, however many years it is.",
        te: "know ఒక స్థితి; ఎన్నేళ్ళైనా have known, -ing రాదు.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "duration",
      sentence: "She is teaching at that school since nineteen ninety.",
      wrongIndex: 1,
      fix: "She has been teaching at that school since nineteen ninety.",
      why: {
        en: "With since, the action runs from the past up to now, so use has been, not is.",
        te: "since ఉంటే పని గతం నుంచి ఇప్పటి వరకు జరుగుతోంది; అందుకే is కాదు, has been.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "duration",
      situation: {
        en: "Someone at the reception asks how long you have lived in your town. Say twenty years.",
        te: "రిసెప్షన్‌లో ఒకరు మీ ఊర్లో ఎన్నాళ్ళుగా ఉంటున్నారని అడిగారు. ఇరవై ఏళ్ళు అని చెప్పండి.",
      },
      expected: ["I've been living here for twenty years.", "I've lived here for twenty years.", "For twenty years."],
      options: ["I've been living here for twenty years.", "I am living here for twenty years.", "I've been living here since twenty years."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      situation: {
        en: "You meet a former neighbour after many years. Say you have not seen her for a decade.",
        te: "చాలా ఏళ్ళ తర్వాత పాత పక్కింటావిడ కనిపించారు. పదేళ్ళుగా ఆవిడని చూడలేదని చెప్పండి.",
      },
      expected: ["I haven't seen you for ten years!", "I haven't seen you for a decade!", "It's been ten years!"],
      options: ["I haven't seen you for ten years!", "I didn't see you since ten years!", "I am not seeing you for ten years!"],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "A former neighbour at a wedding", te: "పెళ్ళిలో పాత పక్కింటావిడ" },
    scene: {
      en: "You are at a wedding reception in Hyderabad. A woman smiles and walks over to you. It is Kavitha, your former neighbour.",
      te: "హైదరాబాద్‌లో ఒక పెళ్ళి రిసెప్షన్‌లో ఉన్నారు. ఒకావిడ నవ్వుతూ మీ దగ్గరికి వచ్చారు. ఆవిడ మీ పాత పక్కింటావిడ కవిత గారు.",
    },
    partner: { en: "Kavitha (a former neighbour)", te: "కవిత (పాత పక్కింటావిడ)" },
    skills: [
      { id: "since", label: { en: "How long, since, for", te: "ఎన్నాళ్ళుగా, since, for" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Hello! Don't you remember me? We were neighbours in Warangal!",
        te: "హలో! నేను గుర్తు లేనా? మనం వరంగల్‌లో పక్కపక్క ఇళ్ళలో ఉండేవాళ్ళం!",
        hint: { en: "Say you remember her now, and say you haven't met for many years.", te: "ఇప్పుడు గుర్తొచ్చారని చెప్పి, చాలా ఏళ్ళుగా కలవలేదని చెప్పండి." },
        replies: [
          { say: "Kavitha! Of course! We haven't met for fifteen years!", good: true, skill: "since" },
          { say: "Kavitha! Of course! We are not meeting since fifteen years!", good: false, skill: "since", fixIt: "duration" },
        ],
      },
      {
        partner: "Fifteen years! How long have you been living in Hyderabad?",
        te: "పదిహేనేళ్ళు! హైదరాబాద్‌లో ఎన్నాళ్ళుగా ఉంటున్నారు?",
        hint: { en: "Say how many years, using for.", te: "for వాడి, ఎన్నేళ్ళుగానో చెప్పండి." },
        replies: [
          { say: "I've been living here for twelve years.", good: true, skill: "since" },
          { say: "I am living here for twelve years.", good: false, skill: "since" },
        ],
      },
      {
        partner: "And how do you know the bride's family?",
        te: "పెళ్ళికూతురు వాళ్ళు మీకు ఎలా తెలుసు?",
        hint: { en: "Say the bride's mother is an old college friend, and that you are still friends.", te: "పెళ్ళికూతురు వాళ్ళ అమ్మగారు కాలేజీ స్నేహితులని, ఇప్పటికీ స్నేహితులేనని చెప్పండి." },
        replies: [
          { say: "Her mother, Mary, and I met in college. We've been friends ever since.", good: true, skill: "since" },
          { say: "Her mother, Mary, is my friend. I am knowing her since college.", good: false, skill: "since", fixIt: "state-ing" },
          {
            say: "Why? Do I need a reason to come to a wedding?",
            good: false,
            skill: "polite",
            react: { en: "No, no! I was only curious.", te: "అయ్యో, లేదండీ! ఊరికే తెలుసుకుందామని అడిగాను." },
          },
        ],
      },
      {
        partner: "How lovely! Let's sit together for dinner and talk about old times.",
        te: "ఎంత బాగుంది! భోజనానికి కలిసి కూర్చుని పాత రోజుల గురించి మాట్లాడుకుందాం.",
        hint: { en: "Agree happily.", te: "సంతోషంగా ఒప్పుకోండి." },
        replies: [
          { say: "Yes, let's! I'd love that.", good: true, skill: "polite" },
          { say: "Yes, let's! I am loving that.", good: false, skill: "polite" },
        ],
      },
    ],
  },
};
