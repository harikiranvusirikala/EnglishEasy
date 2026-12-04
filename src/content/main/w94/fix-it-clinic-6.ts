import type { Lesson } from "../../types";

/** Week 94, Day 4 (CURRICULUM §6): Fix-It Clinic — all ten Fix-it errors (§2), checked in the sentences of Weeks 81–93. */
export const day: Lesson = {
  id: "fix-it-clinic-6",
  kind: "lesson",
  title: { en: "Fix-It Clinic", te: "తప్పులు సరిచేసుకుందాం" },
  subtitle: "the ten mistakes in Stage 4 sentences",
  summary: {
    en: "Fix the ten mistakes Telugu speakers make most, in the sentences of Weeks 81 to 93: have known, asked where I lived, discussed the budget and more.",
    te: "తెలుగువాళ్ళు ఎక్కువగా చేసే పది తప్పులు, 81 నుంచి 93 వారాల వాక్యాల్లో సరిచేసుకుందాం: have known, asked where I lived, discussed the budget, ఇంకా మరికొన్ని.",
  },
  seo: {
    title: "Fixing Common Mistakes in Longer English Sentences for Telugu Speakers",
    description:
      "Say I have known him since 1990 and She asked where I lived. A lesson for Telugu speakers on the ten most common mistakes.",
  },
  pattern: [
    { text: "I", role: "who" },
    { text: "have known", role: "action" },
    { text: "him", role: "what" },
    { text: "since 1990", role: "when" },
  ],
  core: [
    { en: "I have known him since nineteen ninety.", te: "1990 నుంచి ఆయన నాకు తెలుసు.", extra: ["am"] },
    { en: "She asked where I lived.", te: "నేను ఎక్కడ ఉంటానని ఆవిడ అడిగారు.", extra: ["did"] },
    { en: "We discussed the budget at the meeting.", te: "మీటింగ్‌లో బడ్జెట్ గురించి మాట్లాడుకున్నాం.", extra: ["about"] },
    { en: "Our secretary checks every message before it goes out.", te: "ప్రతి మెసేజ్ బయటికి వెళ్ళే ముందు మా సెక్రటరీ గారు చెక్ చేస్తారు.", extra: ["check"] },
    { en: "We need three volunteers and some advice on the food.", te: "మాకు ముగ్గురు వాలంటీర్లు కావాలి, భోజనం గురించి కొంచెం సలహా కూడా కావాలి.", extra: ["advices"] },
    { en: "You didn't get my message? No, I didn't.", te: "నా మెసేజ్ మీకు అందలేదా? లేదు, అందలేదు.", extra: ["Yes,"] },
    { en: "The annual meeting is on the fifteenth, at the community hall.", te: "వార్షిక సమావేశం పదిహేనో తారీఖున, కమ్యూనిటీ హాల్‌లో.", extra: ["in"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Before you send a voice message today, say it once to yourself. Check the small parts: has, an s, a or the, and the word order.",
    te: "ఈ రోజు ఏదైనా voice message పంపే ముందు, ఒకసారి మీలో మీరే చెప్పి చూసుకోండి. చిన్న భాగాలు సరిచూసుకోండి: has, s, a / the, పదాల వరుస.",
  },
  words: [
    { en: "voice message", te: "వాయిస్ మెసేజ్" },
    { en: "association", te: "సంఘం, అసోసియేషన్" },
    { en: "draft", te: "ముందుగా రాసుకున్న ప్రతి, draft" },
    { en: "wording", te: "మాటల కూర్పు, ఏ మాటల్లో చెప్పారో" },
    { en: "come across", te: "(మాట) వినేవాళ్ళకి ఎలా అనిపిస్తుందో" },
  ],
  grammar: ["present-perfect", "reported-speech", "prepositions", "present-simple", "plurals-countable", "articles"],
  topics: ["neighbours", "people", "phone"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Ten mistakes, longer sentences", te: "పది తప్పులు, పొడుగు వాక్యాలు" },
      body: {
        en: "Long sentences hide the old mistakes. Before an important message, check the small parts: have known, normal order after asked, no about after discuss, an s, a or the.",
        te: "పొడుగు వాక్యాల్లో పాత తప్పులు దాక్కుంటాయి. ముఖ్యమైన మెసేజ్ ముందు చిన్న భాగాలు చూసుకోండి: have known, asked తర్వాత మామూలు వరుస, discuss తర్వాత about వద్దు, s, a / the.",
      },
      bridge: {
        te: ["1990 నుంచి", "ఆయన", "నాకు తెలుసు"],
        en: [
          { text: "I", role: "who" },
          { text: "have known", role: "action" },
          { text: "him", role: "what" },
          { text: "since 1990", role: "when" },
        ],
      },
      examples: [
        { en: "I have known him since nineteen ninety.", te: "1990 నుంచి ఆయన నాకు తెలుసు." },
        { en: "She asked where I lived.", te: "నేను ఎక్కడ ఉంటానని ఆవిడ అడిగారు." },
        { en: "We discussed the budget at the meeting.", te: "మీటింగ్‌లో బడ్జెట్ గురించి మాట్లాడుకున్నాం." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Four quick checks", te: "నాలుగు చిన్న చెకప్‌లు" },
      items: [
        {
          form: "have known + since / for",
          useFor: { en: "Know, live, be: from then until now.", te: "తెలియడం, ఉండటం: అప్పటి నుంచి ఇప్పటి వరకు." },
          example: { en: "I have been a member for six years.", te: "ఆరేళ్ళుగా నేను మెంబర్‌గా ఉన్నాను." },
        },
        {
          form: "asked where I lived",
          useFor: { en: "Passing on a question: normal order, no did.", te: "అడిగిన ప్రశ్న చెప్పేటప్పుడు: మామూలు వరుస, did రాదు." },
          example: { en: "She asked where I lived.", te: "నేను ఎక్కడ ఉంటానని ఆవిడ అడిగారు." },
        },
        {
          form: "discuss, reach, attend",
          useFor: { en: "These take no about and no to after them.", te: "వీటి తర్వాత about గానీ to గానీ రావు." },
          example: { en: "Did you attend the meeting on Sunday?", te: "ఆదివారం మీటింగ్‌కి వెళ్ళారా?" },
        },
        {
          form: "No, I didn't.",
          useFor: { en: "Answer a not question with the fact.", te: "not ఉన్న ప్రశ్నకి, జరిగిందే చెప్పండి." },
          example: { en: "You didn't get my message? No, I didn't.", te: "నా మెసేజ్ మీకు అందలేదా? లేదు, అందలేదు." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "question",
      wrong: "She asked me where do I live.",
      right: "She asked me where I lived.",
      why: {
        en: "A passed-on question is not a question any more, so drop do and use the order of a normal sentence.",
        te: "ఇంకొకరి ప్రశ్నని చెప్పేటప్పుడు అది ప్రశ్న కాదు; do తీసేసి మామూలు వాక్యం వరుస వాడండి.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "indian-english",
      wrong: "I spoke to the secretary today morning.",
      right: "I spoke to the secretary this morning.",
      why: {
        en: "English says this morning and this evening; today morning copies Telugu ఈ రోజు పొద్దున word for word.",
        te: "ఇంగ్లీష్‌లో this morning, this evening అంటారు; today morning అనేది 'ఈ రోజు పొద్దున' కి మాటకు మాట అనువాదం.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "be",
      prompt: {
        en: "Tell the members why the treasurer isn't at the meeting: she is in Hyderabad this week.",
        te: "కోశాధికారి గారు మీటింగ్‌కి ఎందుకు రాలేదో సభ్యులకి చెప్పండి: ఈ వారం ఆవిడ హైదరాబాద్‌లో ఉన్నారు.",
      },
      options: ["She is in Hyderabad this week.", "She in Hyderabad this week.", "She is being in Hyderabad this week."],
      answer: 0,
      why: {
        en: "A place after she needs is in English; Telugu puts ఉన్నారు at the end, so is gets lost.",
        te: "she తర్వాత ఊరు చెప్తే ముందు is కావాలి; తెలుగులో 'ఉన్నారు' చివర వస్తుంది కాబట్టి is మర్చిపోతాం.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      fixIt: "plural",
      sentence: "We got a lot of useful ___ from the bank manager.",
      te: "బ్యాంక్ మేనేజర్ గారి దగ్గర నుంచి చాలా ఉపయోగపడే సమాచారం దొరికింది.",
      options: ["information", "informations", "an information"],
      answer: 0,
      why: {
        en: "Information cannot be counted in English, so it takes no s and no an.",
        te: "ఇంగ్లీష్‌లో information ని లెక్కపెట్టరు, అందుకే s గానీ an గానీ రావు.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "he-she-s",
      prompt: {
        en: "Tell a new member about Imran: every year, he arranges the colony's sports day.",
        te: "కొత్త మెంబర్‌కి ఇమ్రాన్ గారి గురించి చెప్పండి: ప్రతి సంవత్సరం ఆయనే కాలనీ స్పోర్ట్స్ డే ఏర్పాటు చేస్తారు.",
      },
      options: ["Imran arranges the sports day every year.", "Imran arrange the sports day every year.", "Imran is arranging the sports day every year."],
      answer: 0,
      why: {
        en: "Every year means a habit, and Imran is one person, so the verb takes s and no -ing.",
        te: "ప్రతి సంవత్సరం అంటే అలవాటు; ఇమ్రాన్ ఒక్కరే, అందుకే verb కి s, -ing రాదు.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "article",
      sentence: "The association has opened an new reading room.",
      wrongIndex: 4,
      fix: "The association has opened a new reading room.",
      why: {
        en: "New starts with a consonant sound, so it takes a; an is only for a vowel sound.",
        te: "new హల్లు శబ్దంతో మొదలవుతుంది, అందుకే a; an అచ్చు శబ్దం ముందు మాత్రమే.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "negative-answer",
      situation: {
        en: "The secretary asks: You didn't get the meeting notice? You did not get it.",
        te: "'You didn't get the meeting notice?' అని సెక్రటరీ గారు అడుగుతున్నారు. మీకు అందలేదు.",
      },
      expected: ["No, I didn't. Could you send it again?", "No, I didn't.", "No, I didn't get it."],
      options: ["No, I didn't. Could you send it again?", "Yes, I didn't. Could you send it again?", "No, I don't. Could you send it again?"],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "duration",
      situation: {
        en: "A new member asks how long you have been in the association. You joined six years ago.",
        te: "అసోసియేషన్‌లో ఎన్నాళ్ళుగా ఉన్నారని ఒక కొత్త మెంబర్ అడుగుతున్నారు. మీరు ఆరేళ్ళ క్రితం చేరారు.",
      },
      expected: ["I have been a member for six years.", "I've been in the association for six years.", "For six years."],
      options: ["I have been a member for six years.", "I am a member since six years.", "I am being a member for six years."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Before the message goes out", te: "మెసేజ్ పంపే ముందు" },
    scene: {
      en: "Your friend Krishna is the association's new secretary. He wants to send a voice message to all the members, and he says it to you first.",
      te: "మీ స్నేహితుడు కృష్ణ గారు అసోసియేషన్ కొత్త సెక్రటరీ. సభ్యులందరికీ ఒక voice message పంపాలనుకుంటున్నారు; ముందుగా మీకు వినిపిస్తున్నారు.",
    },
    partner: { en: "Krishna (a friend)", te: "కృష్ణ (స్నేహితుడు)" },
    voice: "b",
    skills: [
      { id: "fix", label: { en: "Correcting kindly", te: "మర్యాదగా సరిచేయడం" } },
      { id: "kind", label: { en: "Encouraging", te: "ధైర్యం చెప్పడం" } },
    ],
    turns: [
      {
        partner: "Here's my draft. Hello, everyone. Myself Krishna, your new secretary.",
        te: "ఇదిగోండి నా draft. 'Hello, everyone. Myself Krishna, your new secretary.'",
        hint: { en: "Correct him kindly: there is a better way to give his name.", te: "మర్యాదగా సరిచేయండి: పేరు చెప్పడానికి ఇంకా మంచి పద్ధతి ఉంది." },
        replies: [
          { say: "Nice start! But drop Myself, and use I am with your name.", good: true, skill: "fix" },
          { say: "Perfect. Myself Krishna sounds very polite.", good: false, skill: "fix", fixIt: "indian-english" },
        ],
      },
      {
        partner: "Next: We will discuss about the water problem on Sunday.",
        te: "తర్వాత: 'We will discuss about the water problem on Sunday.'",
        hint: { en: "Show him which word to drop after discuss.", te: "discuss తర్వాత ఏ పదం తీసేయాలో చూపించండి." },
        replies: [
          { say: "Almost. Drop about: We will discuss the water problem.", good: true, skill: "fix" },
          { say: "Or say: We will talk about the water problem.", good: true, skill: "fix" },
          { say: "Very good. Discuss about is correct.", good: false, skill: "fix", fixIt: "preposition" },
        ],
      },
      {
        partner: "Then: I am knowing many of you are worried about it.",
        te: "తర్వాత: 'I am knowing many of you are worried about it.'",
        hint: { en: "Show him the right form of know, gently.", te: "know కి సరైన form ఏంటో మెల్లగా చూపించండి." },
        replies: [
          { say: "Just one change: I know many of you are worried.", good: true, skill: "fix" },
          { say: "That's fine. I am knowing is correct.", good: false, skill: "fix", fixIt: "state-ing" },
          {
            say: "Krishna, your English is really bad.",
            good: false,
            skill: "kind",
            react: { en: "Oh. I'm only trying my best, you know.", te: "అయ్యో. నేను బాగా చెప్పాలనే ప్రయత్నిస్తున్నాను, అంతే." },
          },
        ],
      },
      {
        partner: "Thanks! So, how does it come across now?",
        te: "థాంక్స్! మరి, ఇప్పుడు వింటే ఎలా అనిపిస్తోంది?",
        hint: { en: "Say it sounds clear and friendly, and tell him to send it.", te: "స్పష్టంగా, స్నేహంగా ఉందని చెప్పి, పంపేయమనండి." },
        replies: [
          { say: "It sounds clear and friendly. Go ahead and send it.", good: true, skill: "kind" },
          { say: "The wording is perfect now. Send it!", good: true, skill: "kind" },
          { say: "It sound clear and friendly. Go ahead and send it.", good: false, skill: "kind", fixIt: "he-she-s" },
        ],
      },
    ],
  },
};
