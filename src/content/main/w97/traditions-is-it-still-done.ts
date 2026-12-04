import type { Lesson } from "../../types";

/** Week 97, Day 4 (CURRICULUM §6): the present passive against the past (is still done; used to be, was) — Bommala Koluvu is still kept in many homes for Dasara. Weddings used to last five days, but now they're over in one. */
export const day: Lesson = {
  id: "traditions-is-it-still-done",
  kind: "lesson",
  title: { en: "Is It Still Done?", te: "ఇప్పుడు కూడా చేస్తున్నారా?" },
  subtitle: "is still done, used to be, was",
  summary: {
    en: "Talk about customs then and now: Bommala Koluvu is still kept in many homes for Dasara. Weddings used to last five days, but now they're over in one.",
    te: "ఆచారాలు అప్పుడు, ఇప్పుడు ఎలా ఉన్నాయో చెప్పడం నేర్చుకుందాం: Bommala Koluvu is still kept in many homes for Dasara. Weddings used to last five days, but now they're over in one.",
  },
  seo: {
    title: "Customs Then and Now in English for Telugu Speakers",
    description:
      "Say Bommala Koluvu is still kept in many homes and Weddings used to last five days. Simple lessons for Telugu speakers.",
  },
  pattern: [
    { text: "Bommala Koluvu", role: "who" },
    { text: "is still kept", role: "action" },
    { text: "in many homes", role: "what" },
    { text: "for Dasara", role: "when" },
  ],
  core: [
    { en: "Is this custom still followed in your village?", te: "ఈ ఆచారం మీ ఊళ్ళో ఇప్పటికీ పాటిస్తున్నారా?", extra: ["follow"] },
    { en: "Bommala Koluvu is still kept in many homes for Dasara.", te: "దసరాకి ఇప్పటికీ చాలా ఇళ్ళలో బొమ్మల కొలువు పెడతారు.", extra: ["keeping"] },
    {
      en: "Weddings used to last five days, but now they're over in one.",
      te: "ఒకప్పుడు పెళ్ళిళ్ళు ఐదు రోజులు జరిగేవి, ఇప్పుడు ఒక్క రోజులో అయిపోతున్నాయి.",
      extra: ["use"],
    },
    { en: "Muggulu used to be drawn with rice flour.", te: "ఒకప్పుడు ముగ్గులు బియ్యప్పిండితో వేసేవారు.", extra: ["draw"] },
    { en: "Weddings were held at home in those days.", te: "ఆ రోజుల్లో పెళ్ళిళ్ళు ఇంట్లోనే చేసేవారు.", extra: ["was"] },
    { en: "Now most weddings are held in a function hall.", te: "ఇప్పుడు చాలా పెళ్ళిళ్ళు ఫంక్షన్ హాల్‌లో చేస్తున్నారు.", extra: ["the"] },
    { en: "This custom has been followed in our village for a hundred years.", te: "మా ఊళ్ళో ఈ ఆచారాన్ని వంద ఏళ్ళుగా పాటిస్తున్నారు.", extra: ["since"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Ask an older neighbour about one custom from their young days: Is it still done?",
    te: "పెద్దవారైన ఒక పొరుగువారిని వాళ్ళ చిన్నప్పటి ఒక ఆచారం గురించి అడగండి: Is it still done?",
  },
  words: [
    { en: "Bommala Koluvu", te: "బొమ్మల కొలువు" },
    { en: "dolls", te: "బొమ్మలు" },
    { en: "ritual", te: "ఆచారంగా చేసే కార్యక్రమం, పూజా విధి" },
    { en: "function hall", te: "ఫంక్షన్ హాల్, కళ్యాణ మండపం" },
    { en: "a thing of the past", te: "పాత రోజుల సంగతి, ఇప్పుడు లేనిది" },
  ],
  grammar: ["passive-voice", "used-to-would", "present-perfect"],
  topics: ["festivals", "neighbours", "people"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Then and now", te: "అప్పుడు, ఇప్పుడు" },
      body: {
        en: "For now, say is or are still and the done form: It's still kept. For the old days, say was, were or used to be and the done form: Weddings were held at home.",
        te: "ఇప్పటి సంగతికి is, are still + done form. పాత రోజులకి was, were లేదా used to be + done form: Weddings were held at home.",
      },
      bridge: {
        te: ["దసరాకి", "ఇప్పటికీ పెడతారు", "చాలా ఇళ్ళలో", "బొమ్మల కొలువు"],
        en: [
          { text: "Bommala Koluvu", role: "who" },
          { text: "is still kept", role: "action" },
          { text: "in many homes", role: "what" },
          { text: "for Dasara", role: "when" },
        ],
      },
      examples: [
        { en: "Bommala Koluvu is still kept in many homes for Dasara.", te: "దసరాకి ఇప్పటికీ చాలా ఇళ్ళలో బొమ్మల కొలువు పెడతారు." },
        { en: "Muggulu used to be drawn with rice flour.", te: "ఒకప్పుడు ముగ్గులు బియ్యప్పిండితో వేసేవారు." },
        { en: "Weddings were held at home in those days.", te: "ఆ రోజుల్లో పెళ్ళిళ్ళు ఇంట్లోనే చేసేవారు." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Now or then?", te: "ఇప్పుడా, అప్పుడా?" },
      items: [
        {
          form: "is still done",
          useFor: { en: "It happens now, as it did before.", te: "ముందులాగే ఇప్పుడు కూడా జరుగుతోంది." },
          example: { en: "Bommala Koluvu is still kept in many homes for Dasara.", te: "దసరాకి ఇప్పటికీ చాలా ఇళ్ళలో బొమ్మల కొలువు పెడతారు." },
        },
        {
          form: "used to be done",
          useFor: { en: "It was done often in the past, but not now.", te: "ఒకప్పుడు మామూలుగా జరిగేది, ఇప్పుడు లేదు." },
          example: { en: "Muggulu used to be drawn with rice flour.", te: "ఒకప్పుడు ముగ్గులు బియ్యప్పిండితో వేసేవారు." },
        },
        {
          form: "was done, were done",
          useFor: { en: "One time in the past, or the old days as a whole.", te: "గతంలో ఒకసారి, లేదా పాత రోజుల గురించి మొత్తంగా." },
          example: { en: "Weddings were held at home in those days.", te: "ఆ రోజుల్లో పెళ్ళిళ్ళు ఇంట్లోనే చేసేవారు." },
        },
        {
          form: "has been done for",
          useFor: { en: "From the past until now, with for or since.", te: "అప్పటి నుంచి ఇప్పటి వరకు, for లేదా since తో." },
          example: { en: "This custom has been followed in our village for a hundred years.", te: "మా ఊళ్ళో ఈ ఆచారాన్ని వంద ఏళ్ళుగా పాటిస్తున్నారు." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "duration",
      wrong: "This custom is followed in our village for a hundred years.",
      right: "This custom has been followed in our village for a hundred years.",
      why: {
        en: "From the past until now, with for, English needs has been; Telugu uses the present here.",
        te: "for తో గతం నుంచి ఇప్పటి వరకు చెప్తే has been కావాలి; తెలుగులో ఇక్కడ వర్తమానమే వాడతాం.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "be",
      wrong: "Weddings used to held at home.",
      right: "Weddings used to be held at home.",
      why: {
        en: "When people did the thing, put be after used to, and then the done form.",
        te: "ఎవరో చేసేవారు అనే అర్థంలో used to తర్వాత be, ఆ తర్వాత done form రావాలి.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "be",
      prompt: {
        en: "A young neighbour asks if Bommala Koluvu is still kept these days. Say yes, in many homes.",
        te: "బొమ్మల కొలువు ఇప్పటికీ పెడుతున్నారా అని ఒక యువ పొరుగువారు అడిగారు. అవును, చాలా ఇళ్ళలో అని చెప్పండి.",
      },
      options: ["Yes, it's still kept in many homes.", "Yes, it's still keeping in many homes.", "Yes, it still kept in many homes."],
      answer: 0,
      why: {
        en: "People keep the dolls, so use is, shortened to it's, and the done form kept.",
        te: "బొమ్మల కొలువు మనుషులు పెడతారు, అందుకే is ('s), తర్వాత done form kept.",
      },
    },
    {
      id: "p2",
      type: "passage",
      kind: "news",
      heading: "Bommala Koluvu draws crowds in Rajahmundry",
      lines: [
        "A Bommala Koluvu of two thousand dolls is on show at the town library this Dasara.",
        "The dolls are arranged on nine steps, just like a koluvu at home.",
        "Many of them were made in Kondapalli and Etikoppaka.",
        "Some of the dolls are more than sixty years old.",
        "They were given to the library by families from the town.",
        "In the past, a koluvu was kept only in homes, and neighbours were invited to see it.",
        "Librarian Padma said, Many young people don't keep a koluvu at home now.",
        "She said, We want them to see this tradition.",
        "The display is open from 10 am to 8 pm until Vijayadashami.",
        "Entry is free.",
      ],
      questions: [
        {
          prompt: { en: "Where can people see the dolls this year?", te: "ఈ ఏడాది బొమ్మలు ఎక్కడ చూడొచ్చు?" },
          options: ["At the town library", "At a temple", "In Padma's home"],
          answer: 0,
          why: {
            en: "The first line names the place where the dolls are on show.",
            te: "బొమ్మలు ఎక్కడ పెట్టారో మొదటి లైన్‌లోనే ఉంది.",
          },
        },
        {
          prompt: { en: "Why did the library keep the koluvu?", te: "లైబ్రరీ వాళ్ళు కొలువు ఎందుకు పెట్టారు?" },
          options: ["So that young people can see the tradition", "So that the dolls can be sold", "Because the temple was closed"],
          answer: 0,
          why: {
            en: "Padma says many young people no longer keep one at home, and she wants them to see it.",
            te: "చాలామంది యువత ఇప్పుడు ఇంట్లో కొలువు పెట్టట్లేదని, వాళ్ళు ఇది చూడాలని పద్మ గారు అన్నారు.",
          },
        },
        {
          prompt: { en: "How much does it cost to see the display?", te: "ప్రదర్శన చూడటానికి ఎంత ఖర్చవుతుంది?" },
          options: ["Nothing", "Ten rupees", "Fifty rupees"],
          answer: 0,
          why: {
            en: "The last line tells you that nobody pays to go in.",
            te: "లోపలికి వెళ్ళడానికి ఎవరూ డబ్బు కట్టక్కర్లేదని చివరి లైన్ చెప్తోంది.",
          },
        },
      ],
    },
    {
      id: "p3",
      type: "fillBlank",
      sentence: "Weddings ___ held at home in those days.",
      te: "ఆ రోజుల్లో పెళ్ళిళ్ళు ఇంట్లోనే చేసేవారు.",
      options: ["were", "are", "used to"],
      answer: 0,
      why: {
        en: "In those days means the past, so put were before the done form held.",
        te: "in those days అంటే గతం, అందుకే held ముందు were.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "he-she-s",
      sentence: "My grandmother still keep a Bommala Koluvu every year.",
      wrongIndex: 3,
      fix: "My grandmother still keeps a Bommala Koluvu every year.",
      why: {
        en: "A grandmother is one person, so keep takes s, even after still.",
        te: "అమ్మమ్మ ఒక్కరే, అందుకే still ఉన్నా keep కి s చేర్చాలి.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "indian-english",
      situation: {
        en: "A friend asks if you went to your cousin's wedding in Nellore last week. Say yes, you were away for three days.",
        te: "పోయిన వారం నెల్లూరులో మీ కజిన్ పెళ్ళికి వెళ్ళారా అని స్నేహితులు అడిగారు. అవును, మూడు రోజులు ఊళ్ళో లేనని చెప్పండి.",
      },
      expected: ["Yes, I was out of town for three days.", "Yes, I went. I was away for three days.", "Yes, I was in Nellore for three days."],
      options: ["Yes, I was out of town for three days.", "Yes, I was out of station for three days.", "Yes, I am out of town since three days."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "state-ing",
      situation: {
        en: "A young neighbour asks how long weddings used to last. Tell her five days, but now only one.",
        te: "ఒకప్పుడు పెళ్ళిళ్ళు ఎన్ని రోజులు జరిగేవని ఒక యువ పొరుగావిడ అడిగారు. ఐదు రోజులు, ఇప్పుడు ఒక్క రోజే అని చెప్పండి.",
      },
      expected: [
        "They used to last five days, but now they're over in one.",
        "Five days! Now it's just one day.",
        "They used to last five days.",
      ],
      options: [
        "They used to last five days, but now they're over in one.",
        "They use to last five days, but now they're over in one.",
        "They were lasting five days, but now they're over in one.",
      ],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Weddings then and now", te: "అప్పటి పెళ్ళిళ్ళు, ఇప్పటి పెళ్ళిళ్ళు" },
    scene: {
      en: "Your young neighbour Satish is getting married in May. He stops to chat with you at the gate.",
      te: "మీ పొరుగున ఉండే సతీష్ గారికి మే లో పెళ్ళి. ఆయన గేట్ దగ్గర మీతో మాట్లాడటానికి ఆగారు.",
    },
    partner: { en: "Satish (a young neighbour)", te: "సతీష్ (యువ పొరుగువారు)" },
    voice: "b",
    skills: [
      { id: "then-now", label: { en: "Then and now", te: "అప్పుడు, ఇప్పుడు" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Good evening! I've booked a function hall for my wedding in May.",
        te: "గుడ్ ఈవెనింగ్! మే లో నా పెళ్ళికి ఫంక్షన్ హాల్ బుక్ చేశాను.",
        hint: { en: "Congratulate him, and ask how many days the wedding will be.", te: "అభినందించి, పెళ్ళి ఎన్ని రోజులు ఉంటుందో అడగండి." },
        replies: [
          { say: "Congratulations! How many days will the wedding be?", good: true, skill: "polite" },
          { say: "Congratulations! How many days the wedding will be?", good: false, skill: "polite", fixIt: "question" },
        ],
      },
      {
        partner: "Just one day. How long did weddings last in your time?",
        te: "ఒక్క రోజే. మీ రోజుల్లో పెళ్ళిళ్ళు ఎన్ని రోజులు జరిగేవి?",
        hint: { en: "Say how many days they used to last, and where they were held.", te: "ఒకప్పుడు ఎన్ని రోజులు జరిగేవో, ఎక్కడ చేసేవారో చెప్పండి." },
        replies: [
          { say: "They used to last five days, and they were held at home.", good: true, skill: "then-now" },
          { say: "They used to last five days, and they held at home.", good: false, skill: "then-now", fixIt: "be" },
        ],
      },
      {
        partner: "Five days! That sounds tiring. Is the pasupu ceremony still done?",
        te: "ఐదు రోజులా! చాలా అలసటగా ఉండేదేమో. పసుపు కార్యక్రమం ఇప్పటికీ చేస్తారా?",
        hint: { en: "Say yes, most families still do it, and say something nice about it.", te: "అవును, చాలా కుటుంబాలు ఇప్పటికీ చేస్తారని చెప్పి, దాని గురించి ఒక మంచి మాట చెప్పండి." },
        replies: [
          { say: "Yes, it's still done in most families. It's a happy ritual.", good: true, skill: "then-now" },
          {
            say: "Why do you ask? You young people don't care about rituals.",
            good: false,
            skill: "polite",
            react: { en: "That's not true! I want every ritual at my wedding.", te: "అలా కాదండీ! నా పెళ్ళిలో ప్రతి ఆచారం జరగాలని నా కోరిక." },
          },
        ],
      },
      {
        partner: "I'm glad. You will come to my wedding, won't you?",
        te: "సంతోషం. నా పెళ్ళికి మీరు తప్పకుండా వస్తారు కదా?",
        hint: { en: "Say you would love to come, and wish him well.", te: "తప్పకుండా వస్తానని చెప్పి, ఆయనకి శుభాకాంక్షలు చెప్పండి." },
        replies: [
          { say: "Of course! I'd love to come. All the best, Satish.", good: true, skill: "polite" },
          { say: "Of course! I'd love to coming. All the best, Satish.", good: false, skill: "polite" },
        ],
      },
    ],
  },
};
