import type { Lesson } from "../../types";

/** Week 88, Day 3 (CURRICULUM §6): I fixed it (myself) vs I got it fixed (by someone) — I repaired the tap myself, but I got the fan fixed by an electrician. */
export const day: Lesson = {
  id: "got-it-done-myself-or-someone",
  kind: "lesson",
  title: { en: "Myself or Someone Else?", te: "నేనే చేశానా, చేయించానా?" },
  subtitle: "I fixed it myself, I got it fixed",
  summary: {
    en: "Learn to say who did the work: I repaired the tap myself, but I got the fan fixed by an electrician.",
    te: "పని ఎవరు చేశారో చెప్పడం నేర్చుకుందాం: I repaired the tap myself, but I got the fan fixed by an electrician.",
  },
  seo: {
    title: "I Fixed It or I Got It Fixed? in English for Telugu Speakers",
    description:
      "Say I repaired the tap myself and I got the fan fixed by an electrician. Simple lessons for Telugu speakers on doing it or getting it done.",
  },
  pattern: [
    { text: "I", role: "who" },
    { text: "got", role: "action" },
    { text: "the fan fixed", role: "what" },
    { text: "yesterday", role: "when" },
  ],
  core: [
    { en: "I repaired the tap myself.", te: "కుళాయి నేనే రిపేర్ చేశాను.", extra: ["repair"] },
    { en: "I got the fan fixed by an electrician.", te: "ఫ్యాన్ ఎలక్ట్రీషియన్‌తో రిపేర్ చేయించాను.", extra: ["with"] },
    { en: "I had my eyes tested yesterday.", te: "నిన్న కళ్ళు టెస్ట్ చేయించుకున్నాను.", extra: ["test"] },
    { en: "Did you fix it yourself, or did you get it done?", te: "మీరే రిపేర్ చేశారా, లేక ఎవరితోనైనా చేయించారా?", extra: ["got"] },
    { en: "I got my hair cut at the barber shop near the bus stand.", te: "బస్ స్టాండ్ దగ్గర బార్బర్ షాప్‌లో కటింగ్ చేయించుకున్నాను.", extra: ["cutting"] },
    { en: "I can change a bulb myself, but I always get the wiring done by an electrician.", te: "బల్బ్ నేనే మార్చగలను, కానీ వైరింగ్ మాత్రం ఎప్పుడూ ఎలక్ట్రీషియన్‌తోనే చేయిస్తాను.", extra: ["gets"] },
    { en: "My friend Ramesh fixes his own scooter, but he gets his fan cleaned.", te: "నా స్నేహితుడు రమేష్ గారు స్కూటర్ ఆయనే రిపేర్ చేసుకుంటారు, కానీ ఫ్యాన్ మాత్రం శుభ్రం చేయిస్తారు.", extra: ["get"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Say one job you do yourself and one you get done: I clean the fan myself, but I get my hair cut at the barber shop.",
    te: "మీరే చేసుకునే ఒక పని, వేరేవాళ్ళతో చేయించే ఒక పని చెప్పండి: I clean the fan myself, but I get my hair cut at the barber shop.",
  },
  words: [
    { en: "eye test", te: "కంటి పరీక్ష, ఐ టెస్ట్" },
    { en: "haircut", te: "కటింగ్, జుట్టు కత్తిరించడం" },
    { en: "barber", te: "బార్బర్, కటింగ్ చేసేవారు" },
    { en: "tighten", te: "బిగించడం" },
    { en: "screwdriver", te: "స్క్రూడ్రైవర్" },
  ],
  grammar: ["causative", "past-simple", "present-simple"],
  topics: ["home", "health", "people"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Did you do it, or did someone else?", te: "మీరే చేశారా, వేరేవాళ్ళా?" },
      body: {
        en: "If you did the work, say I fixed it, or I fixed it myself. If someone did it for you, say I got it fixed or I had it fixed.",
        te: "పని మీరే చేస్తే I fixed it (myself). వేరేవాళ్ళు మీ కోసం చేస్తే I got it fixed, లేదా I had it fixed; చేశాను, చేయించాను తేడా లాగే.",
      },
      bridge: {
        te: ["ఫ్యాన్", "ఎలక్ట్రీషియన్‌తో", "రిపేర్", "చేయించాను"],
        en: [
          { text: "I", role: "who" },
          { text: "got", role: "action" },
          { text: "the fan fixed", role: "what" },
          { text: "by an electrician", role: "what" },
        ],
      },
      examples: [
        { en: "I repaired the tap myself.", te: "కుళాయి నేనే రిపేర్ చేశాను." },
        { en: "I got the fan fixed by an electrician.", te: "ఫ్యాన్ ఎలక్ట్రీషియన్‌తో రిపేర్ చేయించాను." },
        { en: "I had my eyes tested yesterday.", te: "నిన్న కళ్ళు టెస్ట్ చేయించుకున్నాను." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Myself or someone else?", te: "నేనే చేశానా, వేరేవాళ్ళతోనా?" },
      items: [
        {
          form: "I repaired it myself.",
          useFor: { en: "You did the work with your own hands.", te: "పని మీ చేతులతో మీరే చేశారు." },
          example: { en: "I repaired the tap myself.", te: "కుళాయి నేనే రిపేర్ చేశాను." },
        },
        {
          form: "I got it fixed.",
          useFor: { en: "Someone did it for you; everyday talk.", te: "వేరేవాళ్ళు మీ కోసం చేశారు; మామూలు మాటల్లో." },
          example: { en: "I got the fan fixed by an electrician.", te: "ఫ్యాన్ ఎలక్ట్రీషియన్‌తో రిపేర్ చేయించాను." },
        },
        {
          form: "I had it tested.",
          useFor: { en: "The same meaning; common for eyes, tests and health checks.", te: "అదే అర్థం; కళ్ళు, టెస్టులు, హెల్త్ చెకప్‌లకి ఎక్కువగా వాడతారు." },
          example: { en: "I had my eyes tested yesterday.", te: "నిన్న కళ్ళు టెస్ట్ చేయించుకున్నాను." },
        },
        {
          form: "… by an electrician",
          useFor: { en: "Add by to say who did the work.", te: "పని ఎవరు చేశారో చెప్పడానికి by వాడండి." },
          example: {
            en: "I can change a bulb myself, but I always get the wiring done by an electrician.",
            te: "బల్బ్ నేనే మార్చగలను, కానీ వైరింగ్ మాత్రం ఎప్పుడూ ఎలక్ట్రీషియన్‌తోనే చేయిస్తాను.",
          },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      wrong: "I tested my eyes yesterday.",
      right: "I had my eyes tested yesterday.",
      why: {
        en: "The doctor did the test, not you, so say had my eyes tested; Telugu చేయించుకున్నాను shows this in the verb.",
        te: "టెస్ట్ చేసింది డాక్టర్, మీరు కాదు; అందుకే had my eyes tested. తెలుగులో 'చేయించుకున్నాను' లోనే ఆ తేడా ఉంది.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "he-she-s",
      wrong: "Ramesh get his fan cleaned every year.",
      right: "Ramesh gets his fan cleaned every year.",
      why: {
        en: "For one person, get takes s, even in this pattern; cleaned stays the same.",
        te: "ఒక్కరి గురించి అయితే get కి s వస్తుంది, ఈ pattern లో కూడా; cleaned మారదు.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "Your tap was leaking. You fixed it with your own hands. What do you tell a friend?",
        te: "మీ కుళాయి లీక్ అవుతోంది. మీ చేతులతో మీరే రిపేర్ చేశారు. స్నేహితులకి ఏం చెప్తారు?",
      },
      options: ["I repaired the tap myself.", "I got the tap repaired.", "I repaired myself the tap."],
      answer: 0,
      why: {
        en: "You did the work, so use the plain past repaired; got it repaired means someone else did it.",
        te: "పని మీరే చేశారు, అందుకే మామూలు past repaired; got it repaired అంటే వేరేవాళ్ళు చేశారని.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "I had my eyes ___ at the eye camp last week.",
      te: "పోయిన వారం ఐ క్యాంప్‌లో కళ్ళు టెస్ట్ చేయించుకున్నాను.",
      options: ["tested", "test", "testing"],
      answer: 0,
      why: {
        en: "After had and the thing, use the past form, because the doctor did the test.",
        te: "had, వస్తువు తర్వాత past form వాడాలి, ఎందుకంటే టెస్ట్ చేసింది డాక్టర్.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "negative-answer",
      prompt: {
        en: "A friend asks: You didn't fix the fan yourself, did you? An electrician fixed it. What do you say?",
        te: "ఒక స్నేహితుడు You didn't fix the fan yourself, did you? అని అడిగారు. ఎలక్ట్రీషియన్ రిపేర్ చేశారు. ఏం చెప్తారు?",
      },
      options: ["No, I didn't. I got it fixed.", "Yes, I didn't. I got it fixed.", "Yes. I got it fixed."],
      answer: 0,
      why: {
        en: "You did not do it, so start with No. Telugu అవును agrees with the question, so we wrongly say Yes.",
        te: "మీరు చేయలేదు, అందుకే No తో మొదలుపెట్టాలి. తెలుగులో 'అవును' ప్రశ్నతో ఒప్పుకుంటుంది, అందుకే Yes అనేస్తాం.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "preposition",
      sentence: "I got the fan fixed from an electrician.",
      wrongIndex: 5,
      fix: "I got the fan fixed by an electrician.",
      why: {
        en: "To say who did the work, use by. Telugu ఎలక్ట్రీషియన్‌తో makes us say from or with.",
        te: "పని ఎవరు చేశారో చెప్పడానికి by. తెలుగులో 'ఎలక్ట్రీషియన్‌తో' అంటాం కాబట్టి from, with అనేస్తాం.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "he-she-s",
      situation: {
        en: "Tell a friend that your neighbour Gopal gets his car washed every Sunday.",
        te: "పక్కింటి గోపాల్ గారు ప్రతి ఆదివారం కార్ వాష్ చేయిస్తారని స్నేహితులకి చెప్పండి.",
      },
      expected: ["Gopal gets his car washed every Sunday.", "My neighbour Gopal gets his car washed every Sunday.", "Gopal gets his car washed on Sundays."],
      options: ["Gopal gets his car washed every Sunday.", "Gopal get his car washed every Sunday.", "Gopal gets his car wash every Sunday."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      situation: {
        en: "A friend likes your new haircut. Say a barber near the bus stand did it yesterday.",
        te: "మీ కొత్త కటింగ్ బాగుందని స్నేహితులు అన్నారు. నిన్న బస్ స్టాండ్ దగ్గర బార్బర్ దగ్గర చేయించుకున్నారని చెప్పండి.",
      },
      expected: ["I got my hair cut yesterday, near the bus stand.", "I got it cut yesterday, at the barber shop near the bus stand.", "I got my hair cut yesterday."],
      options: ["I got my hair cut yesterday.", "I got cut my hair yesterday.", "I got my hair cutting yesterday."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Jobs around the house", te: "ఇంట్లో చిన్న చిన్న పనులు" },
    scene: {
      en: "Your friend Satish stops at your gate on his evening walk. Your gate has fresh paint.",
      te: "మీ స్నేహితుడు సతీష్ గారు సాయంత్రం నడకలో మీ గేట్ దగ్గర ఆగారు. మీ గేట్‌కి కొత్త రంగు వేసి ఉంది.",
    },
    partner: { en: "Satish (a friend)", te: "సతీష్ (స్నేహితుడు)" },
    voice: "b",
    skills: [
      { id: "who", label: { en: "Myself or someone else", te: "నేనే చేశానా, చేయించానా" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Hello! Your gate looks new. Did you paint it yourself?",
        te: "హలో! మీ గేట్ కొత్తదానిలా ఉంది. మీరే పెయింట్ వేశారా?",
        hint: { en: "Say yes, you painted it yourself last Sunday.", te: "అవును, పోయిన ఆదివారం మీరే వేశారని చెప్పండి." },
        replies: [
          { say: "Yes, I painted it myself last Sunday.", good: true, skill: "who" },
          { say: "Yes, I got painted it myself last Sunday.", good: false, skill: "who" },
        ],
      },
      {
        partner: "Wow! I always get these jobs done by someone. What about your old fan?",
        te: "అబ్బ! నేను ఇలాంటి పనులన్నీ ఎవరితోనైనా చేయిస్తాను. మరి మీ పాత ఫ్యాన్ సంగతేంటి?",
        hint: { en: "Say you didn't fix that yourself; an electrician did.", te: "అది మీరు రిపేర్ చేయలేదని, ఎలక్ట్రీషియన్ చేశారని చెప్పండి." },
        replies: [
          { say: "I didn't fix that myself. I got it fixed by an electrician.", good: true, skill: "who" },
          { say: "I didn't fix that myself. I got it fixed from an electrician.", good: false, skill: "who", fixIt: "preposition" },
        ],
      },
      {
        partner: "Good. You didn't climb a ladder, did you? At our age, it isn't safe.",
        te: "మంచిది. మీరు నిచ్చెన ఎక్కలేదు కదా? మన వయసులో అది సేఫ్ కాదు.",
        hint: { en: "Say you didn't. You only tightened a loose switch with a screwdriver.", te: "ఎక్కలేదని చెప్పండి. స్క్రూడ్రైవర్‌తో లూజ్ స్విచ్ మాత్రమే బిగించారు." },
        replies: [
          { say: "No, I didn't. I only tightened a loose switch with a screwdriver.", good: true, skill: "who" },
          { say: "Yes, I didn't. I only tightened a loose switch with a screwdriver.", good: false, skill: "who", fixIt: "negative-answer" },
          {
            say: "Don't tell me what is safe. I'm not a child.",
            good: false,
            skill: "polite",
            react: { en: "Sorry, I didn't mean it that way. I just worry about you.", te: "సారీ అండీ, ఆ ఉద్దేశంతో అనలేదు. మీ గురించి కంగారు, అంతే." },
          },
        ],
      },
      {
        partner: "Next time, call me. I'll come and hold the ladder for you.",
        te: "ఈసారి నాకు ఫోన్ చేయండి. నేను వచ్చి నిచ్చెన పట్టుకుంటాను.",
        hint: { en: "Thank him warmly, and say goodbye.", te: "ఆప్యాయంగా థాంక్స్ చెప్పి, బై చెప్పండి." },
        replies: [
          { say: "Thank you, Satish. You are very kind. See you tomorrow.", good: true, skill: "polite" },
          { say: "Thank you, Satish. You very kind. See you tomorrow.", good: false, skill: "polite", fixIt: "be" },
        ],
      },
    ],
  },
};
