import type { Lesson } from "../../types";

/** Week 93, Day 3 (CURRICULUM §6): asking a group for their views — How do you feel about moving the meeting to Sunday? Does anyone have a better idea? */
export const day: Lesson = {
  id: "decide-together-what-do-you-think",
  kind: "lesson",
  title: { en: "What Do You All Think?", te: "మీరందరూ ఏమంటారు?" },
  subtitle: "How do you feel about …? Does anyone have …?",
  summary: {
    en: "Learn to ask a group for their views: How do you feel about moving the meeting to Sunday? Does anyone have a better idea?",
    te: "గ్రూప్ అభిప్రాయం అడగడం నేర్చుకుందాం: How do you feel about moving the meeting to Sunday? Does anyone have a better idea?",
  },
  seo: {
    title: "Asking a Group for Their Views in English for Telugu Speakers",
    description:
      "Ask How do you feel about moving the meeting to Sunday? and Does anyone have a better idea? Simple lessons for Telugu speakers.",
  },
  pattern: [
    { text: "How do", role: "action" },
    { text: "you", role: "who" },
    { text: "feel about", role: "action" },
    { text: "moving the meeting?", role: "what" },
  ],
  core: [
    { en: "Does anyone have a better idea?", te: "ఎవరి దగ్గరైనా ఇంకా మంచి ఆలోచన ఉందా?", extra: ["has"] },
    { en: "How do you feel about moving the meeting to Sunday?", te: "మీటింగ్‌ని ఆదివారానికి మార్చడం గురించి మీకేమనిపిస్తోంది?", extra: ["move"] },
    { en: "What do you all think about the new timings?", te: "కొత్త టైమింగ్స్ గురించి మీరందరూ ఏమంటారు?", extra: ["are"] },
    { en: "Let's hear from everyone first.", te: "ముందు అందరి మాటా విందాం.", extra: ["to"] },
    { en: "Is everyone okay with that?", te: "దానికి అందరికీ ఓకేనా?", extra: ["are"] },
    { en: "Padma, you haven't said anything yet. What do you think?", te: "పద్మ గారూ, మీరు ఇంకా ఏమీ చెప్పలేదు. మీరేమంటారు?", extra: ["didn't"] },
    { en: "Let's take a show of hands. All those in favour?", te: "చేతులెత్తించి చూద్దాం. ఒప్పుకునేవాళ్ళందరూ?", extra: ["hand"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Ask one person today for their view on something small, with How do you feel about …?",
    te: "ఈ రోజు ఎవరినైనా ఒక చిన్న విషయం గురించి How do you feel about …? అని అభిప్రాయం అడగండి.",
  },
  words: [
    { en: "committee", te: "కమిటీ" },
    { en: "suggestion", te: "సూచన" },
    { en: "objection", te: "అభ్యంతరం" },
    { en: "show of hands", te: "చేతులెత్తి చెప్పడం" },
    { en: "in favour", te: "అనుకూలంగా, ఒప్పుకుంటూ" },
  ],
  grammar: ["question-words", "yes-no-questions", "politeness-softening"],
  topics: ["people", "neighbours", "time"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Asking the whole group", te: "అందరినీ అడగడం" },
      body: {
        en: "Telugu asks మీకేమనిపిస్తోంది? at the end. English starts with the question: How do you feel about …? After about, the verb takes -ing.",
        te: "తెలుగులో 'మీకేమనిపిస్తోంది?' చివర్లో వస్తుంది. ఇంగ్లీష్‌లో ప్రశ్న మొదట్లోనే: How do you feel about …? about తర్వాత verb కి -ing.",
      },
      bridge: {
        te: ["మీటింగ్‌ని", "ఆదివారానికి మార్చడం గురించి", "మీకేమనిపిస్తోంది?"],
        en: [
          { text: "How do", role: "action" },
          { text: "you", role: "who" },
          { text: "feel about", role: "action" },
          { text: "moving the meeting to Sunday?", role: "what" },
        ],
      },
      examples: [
        { en: "How do you feel about moving the meeting to Sunday?", te: "మీటింగ్‌ని ఆదివారానికి మార్చడం గురించి మీకేమనిపిస్తోంది?" },
        { en: "What do you all think about the new timings?", te: "కొత్త టైమింగ్స్ గురించి మీరందరూ ఏమంటారు?" },
        { en: "Does anyone have a better idea?", te: "ఎవరి దగ్గరైనా ఇంకా మంచి ఆలోచన ఉందా?" },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Which question?", te: "ఏ ప్రశ్న?" },
      items: [
        {
          form: "What do you all think?",
          useFor: { en: "An open question: anyone can answer.", te: "అందరికీ వేసే ప్రశ్న: ఎవరైనా జవాబు చెప్పొచ్చు." },
          example: { en: "What do you all think about the new timings?", te: "కొత్త టైమింగ్స్ గురించి మీరందరూ ఏమంటారు?" },
        },
        {
          form: "How do you feel about …?",
          useFor: { en: "A gentle question about one plan or change.", te: "ఒక plan, మార్పు గురించి మెల్లగా అడగడానికి." },
          example: { en: "How do you feel about moving the meeting to Sunday?", te: "మీటింగ్‌ని ఆదివారానికి మార్చడం గురించి మీకేమనిపిస్తోంది?" },
        },
        {
          form: "Does anyone have …?",
          useFor: { en: "To get new ideas, or to check for objections.", te: "కొత్త ఆలోచనలు అడగడానికి, అభ్యంతరాలు ఉన్నాయేమో చూడటానికి." },
          example: { en: "Does anyone have an objection?", te: "ఎవరికైనా అభ్యంతరం ఉందా?" },
        },
        {
          form: "Name, what do you think?",
          useFor: { en: "To invite a quiet person to speak.", te: "మాట్లాడనివాళ్ళని మాట్లాడమని పిలవడానికి." },
          example: { en: "Padma, you haven't said anything yet. What do you think?", te: "పద్మ గారూ, మీరు ఇంకా ఏమీ చెప్పలేదు. మీరేమంటారు?" },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "preposition",
      wrong: "Let's discuss about the timings first.",
      right: "Let's discuss the timings first.",
      why: {
        en: "Discuss already means talk about, so it takes no about; Telugu గురించి makes us add it.",
        te: "discuss అంటేనే 'గురించి మాట్లాడటం', అందుకే about రాదు; తెలుగు 'గురించి' వల్ల about చేరుస్తాం.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "question",
      wrong: "How you feel about moving the meeting?",
      right: "How do you feel about moving the meeting?",
      why: {
        en: "A question with how needs do before you; Telugu questions keep the order of a plain sentence.",
        te: "how ప్రశ్నలో you ముందు do కావాలి; తెలుగు ప్రశ్నల్లో వాక్యం వరుస మారదు.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "state-ing",
      prompt: {
        en: "The library committee wants more people to come and read. Ask the group for ideas.",
        te: "ఇంకా ఎక్కువమంది వచ్చి చదవాలని లైబ్రరీ కమిటీ కోరుకుంటోంది. గ్రూప్‌ని ఆలోచనలు అడగండి.",
      },
      options: ["Does anyone have a suggestion?", "Is anyone having a suggestion?", "Does anyone has a suggestion?"],
      answer: 0,
      why: {
        en: "Have meaning own takes no -ing, and after does the verb stays plain, with no s.",
        te: "'దగ్గర ఉండటం' అనే అర్థంలో have కి -ing రాదు; does తర్వాత verb కి s కూడా రాదు.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "How do you feel about ___ the library open on Sundays?",
      te: "ఆదివారాలు కూడా లైబ్రరీ తెరిచి ఉంచడం గురించి మీకేమనిపిస్తోంది?",
      options: ["keeping", "keep", "to keep"],
      answer: 0,
      why: {
        en: "After about, a verb always takes -ing, just like Telugu ఉంచడం.",
        te: "about తర్వాత verb కి ఎప్పుడూ -ing వస్తుంది, తెలుగు 'ఉంచడం' లాగే.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "indian-english",
      prompt: {
        en: "Rani has not spoken all meeting. Invite her kindly to give her view.",
        te: "మీటింగ్ అంతా రాణి గారు మాట్లాడలేదు. ఆవిడ అభిప్రాయం చెప్పమని మర్యాదగా పిలవండి.",
      },
      options: [
        "Rani, we haven't heard from you yet. What do you think?",
        "Rani, why are you keeping quiet? Say something.",
        "Rani, you tell your opinion also.",
      ],
      answer: 0,
      why: {
        en: "Invite a quiet person gently, by name; asking why they are quiet sounds like a complaint.",
        te: "మాట్లాడనివాళ్ళని పేరుతో మెల్లగా పిలవండి; 'ఎందుకు మాట్లాడట్లేదు?' అంటే తప్పుపట్టినట్టు ఉంటుంది.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "state-ing",
      sentence: "I am not agreeing with the new timings.",
      wrongIndex: 3,
      fix: "I don't agree with the new timings.",
      why: {
        en: "Agree is a thinking word, so it takes no -ing; say don't agree, not am not agreeing.",
        te: "agree మనసులో అనుకునే మాట, దానికి -ing రాదు; am not agreeing కాదు, don't agree అనాలి.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "question",
      situation: {
        en: "You are leading the library committee meeting. Ask how everyone feels about opening at eight in the morning.",
        te: "లైబ్రరీ కమిటీ మీటింగ్ మీరు నడిపిస్తున్నారు. పొద్దున ఎనిమిదింటికి తెరవడం గురించి అందరికీ ఎలా అనిపిస్తోందో అడగండి.",
      },
      expected: ["How do you feel about opening at eight?", "How do you all feel about opening at eight?", "What do you think about opening at eight?"],
      options: ["How do you feel about opening at eight?", "How you feel about opening at eight?", "How do you feel about open at eight?"],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      situation: {
        en: "Before the vote, check that nobody is against the plan.",
        te: "ఓటింగ్ ముందు, ఈ plan కి ఎవరూ వ్యతిరేకం లేరని నిర్ధారించుకోండి.",
      },
      expected: ["Does anyone have an objection?", "Does anyone have any objection?", "Is anyone against the plan?"],
      options: ["Does anyone have an objection?", "Anybody is having objection?", "Who is against? Tell now."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Leading the library committee", te: "లైబ్రరీ కమిటీ మీటింగ్ నడపడం" },
    scene: {
      en: "You lead a short meeting of the colony library committee. Geetha, the librarian, sits next to you.",
      te: "కాలనీ లైబ్రరీ కమిటీ చిన్న మీటింగ్ మీరు నడిపిస్తున్నారు. లైబ్రేరియన్ గీత గారు మీ పక్కన కూర్చున్నారు.",
    },
    partner: { en: "Geetha (the librarian)", te: "గీత (లైబ్రేరియన్)" },
    skills: [
      { id: "ask", label: { en: "Asking the group", te: "గ్రూప్‌ని అడగడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Everyone is here now. Shall we start?",
        te: "అందరూ వచ్చారు. మొదలుపెడదామా?",
        hint: { en: "Agree, and say the first thing on the agenda: the library timings.", te: "ఒప్పుకుని, agenda లో మొదటి విషయం చెప్పండి: లైబ్రరీ టైమింగ్స్." },
        replies: [
          { say: "Yes, let's start. The first item is the library timings.", good: true, skill: "ask" },
          { say: "Yes, let's start. First item is library timings.", good: false, skill: "ask", fixIt: "article" },
        ],
      },
      {
        partner: "Many readers say we close too early, at six.",
        te: "మనం ఆరింటికే మూసేస్తున్నామని, అది చాలా తొందర అని చాలామంది పాఠకులు అంటున్నారు.",
        hint: { en: "Ask everyone how they feel about closing at eight instead.", te: "బదులుగా ఎనిమిదింటికి మూయడం గురించి అందరికీ ఎలా అనిపిస్తోందో అడగండి." },
        replies: [
          { say: "How do you all feel about closing at eight instead?", good: true, skill: "ask" },
          { say: "How you all feel about closing at eight instead?", good: false, skill: "ask", fixIt: "question" },
        ],
      },
      {
        partner: "I like the idea, but I can't stay till eight every day.",
        te: "ఆలోచన నచ్చింది, కానీ నేను రోజూ ఎనిమిది దాకా ఉండలేను.",
        hint: { en: "Thank her for being honest, and ask the group for a better idea.", te: "నిజాయితీగా చెప్పినందుకు థాంక్స్ చెప్పి, ఇంకా మంచి ఆలోచన ఉందేమో గ్రూప్‌ని అడగండి." },
        replies: [
          { say: "Thank you for saying so. Does anyone have a better idea?", good: true, skill: "ask" },
          {
            say: "That's your problem. The readers come first.",
            good: false,
            skill: "polite",
            react: { en: "That's not fair. I have to get home too.", te: "అది న్యాయం కాదండీ. నేనూ ఇంటికి వెళ్ళాలి కదా." },
          },
        ],
      },
      {
        partner: "Ramesh says he can stay three days a week. I can do the other days.",
        te: "వారానికి మూడు రోజులు తాను ఉంటానని రమేష్ గారు అంటున్నారు. మిగతా రోజులు నేను ఉంటాను.",
        hint: { en: "Check that the whole group is happy with this, then close the meeting with thanks.", te: "దీనికి గ్రూప్ అంతా ఓకేనా అని అడిగి, థాంక్స్ చెప్పి మీటింగ్ ముగించండి." },
        replies: [
          { say: "Wonderful. Is everyone okay with that? Thank you all for coming.", good: true, skill: "polite" },
          { say: "Wonderful. Are everyone okay with that? Thank you all for coming.", good: false, skill: "polite" },
        ],
      },
    ],
  },
};
