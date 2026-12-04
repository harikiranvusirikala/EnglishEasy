import type { Lesson } from "../../types";

/** Week 107, Day 4 (CURRICULUM §6): Fix-It Clinic — all ten Fix-it errors (§2), checked in the sentences of Weeks 95–106. */
export const day: Lesson = {
  id: "fix-it-clinic-7",
  kind: "lesson",
  title: { en: "Fix-It Clinic", te: "తప్పులు సరిచేసుకుందాం" },
  subtitle: "the ten mistakes, before you speak at a meeting",
  summary: {
    en: "Fix the ten mistakes Telugu speakers make most, in the sentences of Weeks 95 to 106: although without but, asked what time, discussed with no about, and more.",
    te: "తెలుగువాళ్ళు ఎక్కువగా చేసే పది తప్పులు, 95 నుంచి 106 వారాల వాక్యాల్లో సరిచేసుకుందాం: although తో but వద్దు, asked what time, discuss తో about వద్దు, ఇంకా మరికొన్ని.",
  },
  seo: {
    title: "Fixing Common English Mistakes Before a Talk for Telugu Speakers",
    description:
      "Say Although it rained, we went to the meeting and She asked what time it started. A lesson for Telugu speakers on the ten most common mistakes.",
  },
  pattern: [
    { text: "Although it rained,", role: "when" },
    { text: "we", role: "who" },
    { text: "went", role: "action" },
    { text: "to the meeting", role: "what" },
  ],
  core: [
    { en: "Although it rained, we went to the meeting.", te: "వర్షం పడినా, మేము మీటింగ్‌కి వెళ్ళాం.", extra: ["but"] },
    { en: "She asked what time it started.", te: "ఎన్నింటికి మొదలైందని ఆవిడ అడిగారు.", extra: ["did"] },
    { en: "We discussed the parking problem last night.", te: "నిన్న రాత్రి పార్కింగ్ సమస్య గురించి మాట్లాడుకున్నాం.", extra: ["about"] },
    { en: "Our president speaks to the ward office every week.", te: "మా ప్రెసిడెంట్ గారు ప్రతి వారం వార్డ్ ఆఫీసుతో మాట్లాడతారు.", extra: ["speak"] },
    { en: "I have been a member of this club since two thousand fifteen.", te: "2015 నుంచి నేను ఈ క్లబ్‌లో మెంబర్‌గా ఉన్నాను.", extra: ["am"] },
    { en: "You didn't hear the announcement? No, I didn't.", te: "మీకు అనౌన్స్‌మెంట్ వినిపించలేదా? లేదు, వినిపించలేదు.", extra: ["Yes,"] },
    { en: "We need some furniture for the stage and two more fans.", te: "స్టేజ్ కోసం కొంచెం ఫర్నిచర్, ఇంకో రెండు ఫ్యాన్లు కావాలి.", extra: ["furnitures"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Before you speak at any meeting, say your first two lines aloud once. Check: no but after although, no about after discuss, an s, a or the.",
    te: "ఏ మీటింగ్‌లోనైనా మాట్లాడే ముందు మీ మొదటి రెండు లైన్లు ఒకసారి గట్టిగా చెప్పి చూసుకోండి. చూడండి: although తర్వాత but వద్దు, discuss తర్వాత about వద్దు, s, a / the.",
  },
  words: [
    { en: "feedback", te: "ఎలా ఉందో చెప్పే అభిప్రాయం, సూచనలు" },
    { en: "fine-tune", te: "చిన్న చిన్న మార్పులతో ఇంకా బాగు చేయడం" },
    { en: "brush up", te: "మర్చిపోకుండా మళ్ళీ ఒకసారి నేర్చుకోవడం" },
    { en: "cue card", te: "ముఖ్యమైన పాయింట్లు రాసుకున్న చిన్న కార్డు" },
    { en: "stage fright", te: "నలుగురి ముందు మాట్లాడాలంటే భయం" },
  ],
  grammar: ["connectors", "reported-speech", "prepositions", "present-simple", "present-perfect", "articles"],
  topics: ["neighbours", "people", "offices"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Ten mistakes, one last check before you speak", te: "పది తప్పులు, మాట్లాడే ముందు ఒక చెకప్" },
      body: {
        en: "Before a talk, brush up the small parts: no but after although, the normal order after asked, no about after discuss, an s for one person, a or the.",
        te: "ప్రసంగానికి ముందు చిన్న భాగాలు సరిచూసుకోండి: although తర్వాత but వద్దు, asked తర్వాత మామూలు వరుస, discuss తర్వాత about వద్దు, ఒక్కరికి s, a / the.",
      },
      bridge: {
        te: ["వర్షం పడినా", "మేము", "మీటింగ్‌కి", "వెళ్ళాం"],
        en: [
          { text: "Although it rained,", role: "when" },
          { text: "we", role: "who" },
          { text: "went", role: "action" },
          { text: "to the meeting", role: "what" },
        ],
      },
      examples: [
        { en: "Although it rained, we went to the meeting.", te: "వర్షం పడినా, మేము మీటింగ్‌కి వెళ్ళాం." },
        { en: "She asked what time it started.", te: "ఎన్నింటికి మొదలైందని ఆవిడ అడిగారు." },
        { en: "We discussed the parking problem last night.", te: "నిన్న రాత్రి పార్కింగ్ సమస్య గురించి మాట్లాడుకున్నాం." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Four quick checks", te: "నాలుగు చిన్న చెకప్‌లు" },
      items: [
        {
          form: "although …, with no but",
          useFor: { en: "Two ideas that pull apart: one joining word only.", te: "వ్యతిరేకంగా ఉన్న రెండు ఆలోచనలు: కలిపే పదం ఒక్కటే." },
          example: { en: "Although the hall was small, everyone found a seat.", te: "హాల్ చిన్నదైనా, అందరికీ కుర్చీ దొరికింది." },
        },
        {
          form: "asked what / if …",
          useFor: { en: "Passing on a question: normal order, no did.", te: "అడిగిన ప్రశ్న చెప్పేటప్పుడు: మామూలు వరుస, did రాదు." },
          example: { en: "He asked if the meeting was on Sunday.", te: "మీటింగ్ ఆదివారమా అని ఆయన అడిగారు." },
        },
        {
          form: "have been + since / for",
          useFor: { en: "From a past time until now.", te: "గతంలో ఒక సమయం నుంచి ఇప్పటి వరకు." },
          example: { en: "She has been our secretary for six years.", te: "ఆరేళ్ళుగా ఆవిడ మా సెక్రటరీగా ఉన్నారు." },
        },
        {
          form: "No, I didn't.",
          useFor: { en: "Answer a not question with the fact.", te: "not ఉన్న ప్రశ్నకి, జరిగిందే చెప్పండి." },
          example: { en: "You didn't sign the register? No, I didn't.", te: "మీరు రిజిస్టర్‌లో సంతకం పెట్టలేదా? లేదు, పెట్టలేదు." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "question",
      wrong: "Why the meeting is late today?",
      right: "Why is the meeting late today?",
      why: {
        en: "In a question, is comes before the meeting; Telugu puts the verb at the end, so we keep that order.",
        te: "ప్రశ్నలో is, the meeting కంటే ముందు రావాలి; తెలుగులో verb చివర ఉంటుంది కాబట్టి అదే వరుస వాడేస్తాం.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "indian-english",
      wrong: "Respected sir and madam, myself Kiran.",
      right: "Good evening, everyone. I'm Kiran.",
      why: {
        en: "Myself Kiran copies Telugu నేను కిరణ్; English says I'm Kiran, and greets everyone simply.",
        te: "'Myself Kiran' అనేది 'నేను కిరణ్' కి మాటకు మాట; ఇంగ్లీష్‌లో I'm Kiran అని, అందరినీ సింపుల్‌గా పలకరిస్తారు.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "be",
      prompt: {
        en: "Tell the members why the secretary is not at the meeting: she is unwell today.",
        te: "సెక్రటరీ గారు మీటింగ్‌కి ఎందుకు రాలేదో సభ్యులకి చెప్పండి: ఈ రోజు ఆవిడకి ఒంట్లో బాలేదు.",
      },
      options: ["She is unwell today, so she couldn't come.", "She unwell today, so she couldn't come.", "She is being unwell today, so she couldn't come."],
      answer: 0,
      why: {
        en: "Unwell describes her, so it needs is before it; Telugu ఒంట్లో బాలేదు has no word for is.",
        te: "unwell ఆవిడ గురించి చెప్తుంది, అందుకే ముందు is కావాలి; 'ఒంట్లో బాలేదు' లో is లాంటి పదం ఉండదు.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      fixIt: "plural",
      sentence: "The speaker gave us some useful ___ on saving water.",
      te: "నీళ్ళు ఆదా చేయడం గురించి మాట్లాడినాయన మంచి సలహాలు ఇచ్చారు.",
      options: ["advice", "advices", "an advice"],
      answer: 0,
      why: {
        en: "Advice cannot be counted in English, so it takes no s and no an, even when Telugu says సలహాలు.",
        te: "ఇంగ్లీష్‌లో advice ని లెక్కపెట్టరు, అందుకే s గానీ an గానీ రావు; తెలుగులో 'సలహాలు' అన్నా సరే.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "he-she-s",
      prompt: {
        en: "Tell a new member about Ayesha: after every meeting, she writes the minutes.",
        te: "కొత్త మెంబర్‌కి ఆయేషా గారి గురించి చెప్పండి: ప్రతి మీటింగ్ తర్వాత ఆవిడే మినిట్స్ రాస్తారు.",
      },
      options: [
        "Ayesha writes the minutes after every meeting.",
        "Ayesha write the minutes after every meeting.",
        "Ayesha is writing the minutes after every meeting.",
      ],
      answer: 0,
      why: {
        en: "A habit of one person takes the simple form with s; -ing is only for right now.",
        te: "ఒక్క మనిషి అలవాటుకి మామూలు form తో పాటు s; -ing ఇప్పుడు జరుగుతున్న పనికి మాత్రమే.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "article",
      sentence: "Kiran gave a excellent talk at the meeting.",
      wrongIndex: 2,
      fix: "Kiran gave an excellent talk at the meeting.",
      why: {
        en: "Excellent starts with a vowel sound, so it takes an, not a.",
        te: "excellent అచ్చు శబ్దంతో మొదలవుతుంది, అందుకే a కాదు, an వస్తుంది.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "negative-answer",
      situation: {
        en: "Your friend asks: You haven't finished your talk yet? You haven't finished it.",
        te: "'You haven't finished your talk yet?' అని మీ స్నేహితులు అడుగుతున్నారు. మీరు ఇంకా పూర్తి చేయలేదు.",
      },
      expected: ["No, I haven't. I'll finish it tonight.", "No, not yet.", "No, I haven't finished it."],
      options: ["No, I haven't. I'll finish it tonight.", "Yes, I haven't. I'll finish it tonight.", "No, I didn't. I'll finish it tonight."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "duration",
      situation: {
        en: "The club president asks how long you have been a member. You joined in two thousand fifteen.",
        te: "ఎప్పటి నుంచి మెంబర్‌గా ఉన్నారని క్లబ్ ప్రెసిడెంట్ గారు అడుగుతున్నారు. మీరు 2015 లో చేరారు.",
      },
      expected: ["I've been a member since two thousand fifteen.", "I have been a member since two thousand fifteen.", "Since two thousand fifteen."],
      options: [
        "I've been a member since two thousand fifteen.",
        "I am a member since two thousand fifteen.",
        "I am being a member since two thousand fifteen.",
      ],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Checking a friend's talk", te: "స్నేహితుడి ప్రసంగం సరిచూడటం" },
    scene: {
      en: "Your friend Satish will speak at the club meeting tonight. He tries out his talk on you and asks for feedback.",
      te: "మీ స్నేహితుడు సతీష్ గారు ఈ రాత్రి క్లబ్ మీటింగ్‌లో మాట్లాడబోతున్నారు. ముందుగా మీకు వినిపించి, ఎలా ఉందో చెప్పమంటున్నారు.",
    },
    partner: { en: "Satish (a friend)", te: "సతీష్ (స్నేహితుడు)" },
    voice: "b",
    skills: [
      { id: "fix", label: { en: "Correcting kindly", te: "మర్యాదగా సరిచేయడం" } },
      { id: "kind", label: { en: "Encouraging", te: "ధైర్యం చెప్పడం" } },
    ],
    turns: [
      {
        partner: "Thanks for listening. First line: I am knowing all of you for many years.",
        te: "విన్నందుకు థాంక్స్. మొదటి లైన్: 'I am knowing all of you for many years.'",
        hint: { en: "Correct him gently: know needs another form with for many years.", te: "మెల్లగా సరిచేయండి: for many years తో know కి వేరే form కావాలి." },
        replies: [
          { say: "Small change: I have known all of you for many years.", good: true, skill: "fix" },
          { say: "That's fine. I am knowing sounds correct.", good: false, skill: "fix", fixIt: "state-ing" },
        ],
      },
      {
        partner: "Next: Although the rain was heavy, but everyone came to the last meeting.",
        te: "తర్వాత: 'Although the rain was heavy, but everyone came to the last meeting.'",
        hint: { en: "Tell him one joining word is extra.", te: "కలిపే పదం ఒకటి ఎక్కువైందని చెప్పండి." },
        replies: [
          { say: "Drop but: Although the rain was heavy, everyone came.", good: true, skill: "fix" },
          { say: "Or say: The rain was heavy, but everyone came.", good: true, skill: "fix" },
          { say: "Very good. Although and but go well together.", good: false, skill: "fix" },
        ],
      },
      {
        partner: "Then: Tonight we will discuss about the parking.",
        te: "తర్వాత: 'Tonight we will discuss about the parking.'",
        hint: { en: "Show him which word to drop after discuss.", te: "discuss తర్వాత ఏ పదం తీసేయాలో చూపించండి." },
        replies: [
          { say: "Drop about: Tonight we will discuss the parking.", good: true, skill: "fix" },
          { say: "Correct. Discuss about is perfect English.", good: false, skill: "fix", fixIt: "preposition" },
          {
            say: "Satish, this talk is boring. Nobody will listen.",
            good: false,
            skill: "kind",
            react: { en: "Oh. I was hoping for some useful feedback.", te: "అయ్యో. ఉపయోగపడే సలహా ఇస్తారనుకున్నాను." },
          },
        ],
      },
      {
        partner: "Thanks! But I get stage fright. Any tips?",
        te: "థాంక్స్! కానీ నలుగురి ముందు మాట్లాడాలంటే నాకు భయం. ఏమైనా చిట్కాలు?",
        hint: { en: "Encourage him, and give one tip for the evening.", te: "ధైర్యం చెప్పి, సాయంత్రానికి ఒక చిట్కా ఇవ్వండి." },
        replies: [
          { say: "Breathe and speak slowly. Your talk sounds clear now.", good: true, skill: "kind" },
          { say: "Keep a cue card, and look at the people. You'll do well.", good: true, skill: "kind" },
          { say: "Breathe and speak slowly. Your talk sound clear now.", good: false, skill: "kind", fixIt: "he-she-s" },
        ],
      },
    ],
  },
};
