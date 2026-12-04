import type { Lesson } from "../../types";

/** Week 111, Day 1 (CURRICULUM §6): both, both of, both … and — choosing between two hospitals. */
export const day: Lesson = {
  id: "both-either-both-are-good",
  kind: "lesson",
  title: { en: "Both Are Good", te: "రెండూ బాగున్నాయి" },
  subtitle: "both, both of them, both … and",
  summary: {
    en: "Learn to talk about two things together: Both hospitals are close to my house. The plan includes both calls and data.",
    te: "రెండిటి గురించి కలిపి చెప్పడం నేర్చుకుందాం: Both hospitals are close to my house. The plan includes both calls and data.",
  },
  seo: {
    title: "Using Both in English for Telugu Speakers",
    description:
      "Say Both hospitals are close to my house and Both of them have good doctors. Simple lessons for Telugu speakers on both and both … and.",
  },
  pattern: [
    { text: "Both hospitals", role: "who" },
    { text: "are", role: "action" },
    { text: "close to my house.", role: "what" },
  ],
  core: [
    { en: "Both hospitals are close to my house.", te: "రెండు హాస్పిటల్స్ మా ఇంటికి దగ్గరే.", extra: ["is"] },
    { en: "Both of them have good doctors.", te: "రెండిట్లోనూ మంచి doctors ఉన్నారు.", extra: ["has"] },
    { en: "The plan includes both calls and data.", te: "ఈ plan లో calls, data రెండూ ఉన్నాయి.", extra: ["include"] },
    { en: "Both my cousin and I go to that hospital.", te: "నేను, మా కజిన్ ఇద్దరం ఆ హాస్పిటల్‌కే వెళ్తాం.", extra: ["goes"] },
    { en: "Both hospitals have an emergency ward.", te: "రెండు హాస్పిటల్స్‌లోనూ emergency ward ఉంది.", extra: ["a"] },
    { en: "Both of us prefer the nursing home near the bus stand.", te: "మా ఇద్దరికీ బస్ స్టాండ్ దగ్గరి nursing home అంటేనే ఎక్కువ ఇష్టం.", extra: ["prefers"] },
    { en: "The new hospital has both a lab and a pharmacy.", te: "కొత్త హాస్పిటల్‌లో lab, pharmacy రెండూ ఉన్నాయి.", extra: ["or"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Think of two shops near your house that you like. Say one sentence about both: Both shops are close to my house.",
    te: "మీ ఇంటి దగ్గర మీకు నచ్చిన రెండు షాపుల గురించి ఆలోచించండి. రెండిటి గురించి ఒక వాక్యం చెప్పండి: Both shops are close to my house.",
  },
  words: [
    { en: "both", te: "రెండూ, ఇద్దరూ" },
    { en: "reputation", te: "పేరు, మంచి పేరు" },
    { en: "equally", te: "సమానంగా, ఒకేలా" },
    { en: "nursing home", te: "చిన్న ప్రైవేట్ హాస్పిటల్, nursing home" },
    { en: "advantage", te: "లాభం, ప్లస్ పాయింట్" },
  ],
  grammar: ["plurals-countable", "comparatives-superlatives", "articles"],
  topics: ["health", "doctor", "people"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Both: the two together", te: "Both: రెండూ కలిపి" },
      body: {
        en: "Use both for two things or two people together. Both takes a plural word and are or have. Before them, us or the, say both of.",
        te: "రెండిటి గురించి, ఇద్దరి గురించి కలిపి చెప్పాలంటే both. Both తర్వాత plural, verb are లేదా have. them, us, the ముందు both of అనాలి.",
      },
      bridge: {
        te: ["రెండు హాస్పిటల్స్", "మా ఇంటికి దగ్గరే"],
        en: [
          { text: "Both hospitals", role: "who" },
          { text: "are", role: "action" },
          { text: "close to my house.", role: "what" },
        ],
      },
      examples: [
        { en: "Both hospitals are close to my house.", te: "రెండు హాస్పిటల్స్ మా ఇంటికి దగ్గరే." },
        { en: "Both of us prefer the nursing home near the bus stand.", te: "మా ఇద్దరికీ బస్ స్టాండ్ దగ్గరి nursing home అంటేనే ఎక్కువ ఇష్టం." },
        { en: "The new hospital has both a lab and a pharmacy.", te: "కొత్త హాస్పిటల్‌లో lab, pharmacy రెండూ ఉన్నాయి." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Both, both of, both … and", te: "Both ఎలా వాడాలి?" },
      items: [
        {
          form: "both + plural",
          useFor: { en: "Two things you can see or name.", te: "కళ్ళముందు ఉన్న, పేరు చెప్పగలిగే రెండు." },
          example: { en: "Both hospitals are close to my house.", te: "రెండు హాస్పిటల్స్ మా ఇంటికి దగ్గరే." },
        },
        {
          form: "both of them / both of us",
          useFor: { en: "Before them, us and you, both needs of.", te: "them, us, you ముందు both తో పాటు of కావాలి." },
          example: { en: "Both of them have good doctors.", te: "రెండిట్లోనూ మంచి doctors ఉన్నారు." },
        },
        {
          form: "both … and",
          useFor: { en: "Join two things: it has this, and that too.", te: "రెండిటినీ కలపడానికి: ఇదీ ఉంది, అదీ ఉంది." },
          example: { en: "The plan includes both calls and data.", te: "ఈ plan లో calls, data రెండూ ఉన్నాయి." },
        },
        {
          form: "both … and I",
          useFor: { en: "Someone and you together: put yourself last.", te: "ఇంకొకరూ మీరూ కలిసి: మీ పేరు చివర." },
          example: { en: "Both my cousin and I go to that hospital.", te: "నేను, మా కజిన్ ఇద్దరం ఆ హాస్పిటల్‌కే వెళ్తాం." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "article",
      wrong: "The both hospitals are good.",
      right: "Both hospitals are good.",
      why: {
        en: "Both comes first, with no the in front of it; Telugu ఆ రెండు makes people add the.",
        te: "Both మొదట్లోనే వస్తుంది, దాని ముందు the రాదు; తెలుగు 'ఆ రెండు' వల్ల the పెట్టేస్తాం.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "be",
      wrong: "Both hospitals very clean.",
      right: "Both hospitals are very clean.",
      why: {
        en: "Telugu can drop the verb in రెండూ చాలా శుభ్రం, but English always needs are here.",
        te: "తెలుగులో 'రెండూ చాలా శుభ్రం' అని verb లేకుండా అంటాం, కానీ ఇంగ్లీష్‌లో are తప్పనిసరి.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "Your friend asks about two clinics near the market. The two have good doctors. Which sentence is right?",
        te: "మార్కెట్ దగ్గరి రెండు క్లినిక్‌ల గురించి స్నేహితులు అడిగారు. రెండిట్లోనూ మంచి doctors ఉన్నారు. ఏ వాక్యం సరైనది?",
      },
      options: ["Both of them have good doctors.", "Both of them has good doctors.", "Both of they have good doctors."],
      answer: 0,
      why: {
        en: "Two clinics are more than one, so the verb is have; after of, English says them, not they.",
        te: "రెండు క్లినిక్‌లు ఒకటి కంటే ఎక్కువ, అందుకే verb have; of తర్వాత they కాదు, them.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "___ hospitals are close to the bus stand.",
      te: "రెండు హాస్పిటల్స్ బస్ స్టాండ్‌కి దగ్గరే.",
      options: ["Both", "Either", "The both"],
      answer: 0,
      why: {
        en: "Both goes with a plural word and are; either takes only one thing, and both never has the before it.",
        te: "Both తర్వాత plural, are; either ఒక్కదానికే, both ముందు the రాదు.",
      },
    },
    {
      id: "p3",
      type: "choose",
      prompt: {
        en: "Venkat says: Both hospitals are good, but the nursing home is closer. What does he mean?",
        te: "వెంకట్ గారు Both hospitals are good, but the nursing home is closer అన్నారు. ఆయన ఉద్దేశం ఏంటి?",
      },
      options: ["The two are equally good, and one is nearer.", "Only the nursing home is good.", "Neither of them is good."],
      answer: 0,
      why: {
        en: "Both means the two together, and but adds the one difference, which is the distance.",
        te: "Both అంటే రెండూ కలిపి; but తో ఒకే ఒక తేడా చెప్పారు, అది దూరం.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "he-she-s",
      sentence: "The new plan include both calls and data.",
      wrongIndex: 3,
      fix: "The new plan includes both calls and data.",
      why: {
        en: "One plan is like it, so the verb takes s; both talks about calls and data, not the plan.",
        te: "ఒక్క plan (it లాగా), అందుకే verb కి s; both అనేది calls, data గురించి, plan గురించి కాదు.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "plural",
      situation: {
        en: "Your neighbour asks which vegetable shop is good. The two shops on your street are good. Tell her.",
        te: "ఏ కూరగాయల షాప్ బాగుంటుందని పక్కింటావిడ అడిగారు. మీ వీధిలోని రెండు షాపులూ బాగుంటాయి. ఆవిడకి చెప్పండి.",
      },
      expected: ["Both shops are good.", "Both of them are good.", "Both shops on our street are good."],
      options: ["Both shops are good.", "Both shop are good.", "Both shops is good."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      situation: {
        en: "A friend asks if the new plan has calls or data. It has the two. Tell him.",
        te: "కొత్త plan లో calls ఉన్నాయా, data ఉందా అని స్నేహితులు అడిగారు. రెండూ ఉన్నాయి. ఆయనకి చెప్పండి.",
      },
      expected: ["It includes both calls and data.", "It has both calls and data.", "The plan includes both calls and data."],
      options: ["It includes both calls and data.", "It includes both calls or data.", "It includes both of calls and data."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Which hospital for Venkat?", te: "వెంకట్ గారికి ఏ హాస్పిటల్?" },
    scene: {
      en: "Your friend Venkat needs a knee check-up. He can't decide between Sunrise Hospital and Godavari Nursing Home.",
      te: "మీ స్నేహితుడు వెంకట్ గారికి మోకాలి check-up కావాలి. Sunrise Hospital కా, Godavari Nursing Home కా అని ఆయన తేల్చుకోలేకపోతున్నారు.",
    },
    partner: { en: "Venkat (a friend)", te: "వెంకట్ (స్నేహితులు)" },
    voice: "b",
    skills: [
      { id: "both", label: { en: "Talking about both", te: "రెండిటి గురించి చెప్పడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Hi! I need a knee check-up. Sunrise Hospital or Godavari Nursing Home?",
        te: "హాయ్! నాకు మోకాలి check-up కావాలి. Sunrise Hospital ఆ, Godavari Nursing Home ఆ?",
        hint: { en: "Say the two are good, and the two are near your colony.", te: "రెండూ బాగుంటాయని, రెండూ మీ కాలనీకి దగ్గరే అని చెప్పండి." },
        replies: [
          { say: "Both are good, and both are close to our colony.", good: true, skill: "both" },
          { say: "Both is good, and both is close to our colony.", good: false, skill: "both" },
        ],
      },
      {
        partner: "Okay. But which one has a better reputation?",
        te: "సరే. కానీ దేనికి ఎక్కువ మంచి పేరుంది?",
        hint: { en: "Say the two have good doctors, but Sunrise has a knee specialist.", te: "రెండిట్లోనూ మంచి doctors ఉన్నారని, కానీ Sunrise లో మోకాలి specialist ఉన్నారని చెప్పండి." },
        replies: [
          { say: "Both of them have good doctors, but Sunrise has a knee specialist.", good: true, skill: "both" },
          { say: "Both of them are having good doctors, but Sunrise has a knee specialist.", good: false, skill: "both", fixIt: "state-ing" },
        ],
      },
      {
        partner: "But Sunrise is so expensive. Godavari's big advantage is the low price.",
        te: "కానీ Sunrise చాలా ఖరీదు. Godavari లో పెద్ద ప్లస్ పాయింట్ తక్కువ ఖర్చు.",
        hint: { en: "Agree politely, and say what matters more for a knee.", te: "మర్యాదగా ఒప్పుకుని, మోకాలికి ఏది ముఖ్యమో చెప్పండి." },
        replies: [
          { say: "That's true. But for your knee, a specialist is more important.", good: true, skill: "polite" },
          {
            say: "You always think only about money!",
            good: false,
            skill: "polite",
            react: { en: "That's not fair. I live on a small pension, you know.", te: "అలా అనకండి. నాకు వచ్చేది చిన్న pension అండీ." },
          },
        ],
      },
      {
        partner: "You're right. I'll go to Sunrise on Monday. Will you come with me?",
        te: "మీరు చెప్పింది నిజమే. సోమవారం Sunrise కి వెళ్తాను. మీరు కూడా నాతో వస్తారా?",
        hint: { en: "Say yes happily, and fix a place and time to meet.", te: "సంతోషంగా సరే అని, ఎక్కడ, ఎన్నింటికి కలవాలో చెప్పండి." },
        replies: [
          { say: "Of course. Let's meet at the bus stop at nine.", good: true, skill: "polite" },
          { say: "Of course. Let's meet at bus stop at nine.", good: false, skill: "polite", fixIt: "article" },
        ],
      },
    ],
  },
};
