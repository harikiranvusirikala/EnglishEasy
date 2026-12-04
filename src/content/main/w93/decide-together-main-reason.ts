import type { Lesson } from "../../types";

/** Week 93, Day 2 (CURRICULUM §6): giving reasons in a group with The main reason is, For one thing and Besides — The main reason is safety, especially at night. Besides, it will save money in the long run. */
export const day: Lesson = {
  id: "decide-together-main-reason",
  kind: "lesson",
  title: { en: "The Main Reason Is …", te: "ముఖ్య కారణం ఏంటంటే" },
  subtitle: "The main reason is, For one thing, Besides",
  summary: {
    en: "Learn to give reasons in a group: The main reason is safety, especially at night. Besides, it will save money in the long run.",
    te: "గ్రూప్‌లో కారణాలు చెప్పడం నేర్చుకుందాం: The main reason is safety, especially at night. Besides, it will save money in the long run.",
  },
  seo: {
    title: "Giving Reasons in a Meeting in English for Telugu Speakers",
    description:
      "Say The main reason is safety and Besides, it will save money in the long run. Simple lessons for Telugu speakers on giving reasons.",
  },
  pattern: [
    { text: "The main reason", role: "who" },
    { text: "is", role: "action" },
    { text: "safety,", role: "what" },
    { text: "especially at night.", role: "when" },
  ],
  core: [
    { en: "The main reason is safety, especially at night.", te: "ముఖ్య కారణం భద్రత, ముఖ్యంగా రాత్రిపూట.", extra: ["because"] },
    { en: "Besides, it will save money in the long run.", te: "పైగా, ముందు ముందు డబ్బు కూడా ఆదా అవుతుంది.", extra: ["saving"] },
    { en: "For one thing, the street lights near the gate don't work.", te: "ఒక కారణం ఏంటంటే, గేట్ దగ్గర వీధి దీపాలు పనిచేయట్లేదు.", extra: ["doesn't"] },
    { en: "Cameras will give everyone peace of mind.", te: "కెమెరాలు ఉంటే అందరికీ నిశ్చింతగా ఉంటుంది.", extra: ["a"] },
    { en: "Two houses were robbed last month, so we need cameras.", te: "పోయిన నెల రెండు ఇళ్ళలో దొంగతనం జరిగింది, అందుకే కెమెరాలు కావాలి.", extra: ["robbing"] },
    { en: "That's why I think cameras at both gates are a good idea.", te: "అందుకే రెండు గేట్ల దగ్గరా కెమెరాలు పెట్టడం మంచిదని నా ఉద్దేశం.", extra: ["is"] },
    { en: "We have had three thefts since January, and nobody was caught.", te: "జనవరి నుంచి మూడు దొంగతనాలు జరిగాయి, ఒక్కరూ దొరకలేదు.", extra: ["from"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Pick one thing you would like in your street. Say aloud the main reason for it, and one more reason with Besides.",
    te: "మీ వీధిలో ఉండాలనుకునే ఒక విషయం ఎంచుకోండి. దానికి ముఖ్య కారణం, Besides తో ఇంకో కారణం గట్టిగా చెప్పండి.",
  },
  words: [
    { en: "besides", te: "పైగా, అదీ కాకుండా" },
    { en: "for one thing", te: "ఒక కారణం ఏంటంటే" },
    { en: "in the long run", te: "ముందు ముందు, దీర్ఘకాలంలో" },
    { en: "peace of mind", te: "మనశ్శాంతి, నిశ్చింత" },
    { en: "theft", te: "దొంగతనం" },
  ],
  grammar: ["connectors", "present-perfect", "will"],
  topics: ["neighbours", "people", "money"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Main reason first, then one more", te: "ముందు ముఖ్య కారణం, తర్వాత ఇంకొకటి" },
      body: {
        en: "Telugu often gives the reason first and the idea last. In English, say the idea, then The main reason is … Add one more with Besides.",
        te: "తెలుగులో మామూలుగా కారణం ముందు, విషయం చివర చెప్తాం. ఇంగ్లీష్‌లో ముందు విషయం, తర్వాత The main reason is …; ఇంకో కారణానికి Besides.",
      },
      bridge: {
        te: ["ముఖ్య కారణం", "భద్రత,", "ముఖ్యంగా రాత్రిపూట."],
        en: [
          { text: "The main reason", role: "who" },
          { text: "is", role: "action" },
          { text: "safety,", role: "what" },
          { text: "especially at night.", role: "when" },
        ],
      },
      examples: [
        { en: "The main reason is safety, especially at night.", te: "ముఖ్య కారణం భద్రత, ముఖ్యంగా రాత్రిపూట." },
        { en: "Besides, it will save money in the long run.", te: "పైగా, ముందు ముందు డబ్బు కూడా ఆదా అవుతుంది." },
        { en: "For one thing, the street lights near the gate don't work.", te: "ఒక కారణం ఏంటంటే, గేట్ దగ్గర వీధి దీపాలు పనిచేయట్లేదు." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Which reason word?", te: "ఏ కారణ పదం?" },
      items: [
        {
          form: "The main reason is …",
          useFor: { en: "Your most important reason.", te: "మీ అన్నిటికంటే ముఖ్యమైన కారణం." },
          example: { en: "The main reason is safety, especially at night.", te: "ముఖ్య కారణం భద్రత, ముఖ్యంగా రాత్రిపూట." },
        },
        {
          form: "For one thing, …",
          useFor: { en: "Your first reason, when you have more to say.", te: "ఇంకా కారణాలు ఉన్నప్పుడు, మొదటిది." },
          example: { en: "For one thing, the street lights near the gate don't work.", te: "ఒక కారణం ఏంటంటే, గేట్ దగ్గర వీధి దీపాలు పనిచేయట్లేదు." },
        },
        {
          form: "Besides, …",
          useFor: { en: "One more reason, added at the end.", te: "చివర్లో చేర్చే ఇంకో కారణం." },
          example: { en: "Besides, it will save money in the long run.", te: "పైగా, ముందు ముందు డబ్బు కూడా ఆదా అవుతుంది." },
        },
        {
          form: "That's why …",
          useFor: { en: "What we should do because of the reasons.", te: "ఆ కారణాల వల్ల ఏం చేయాలో చెప్పడానికి." },
          example: { en: "The lights don't work. That's why we need cameras.", te: "లైట్లు పనిచేయట్లేదు. అందుకే కెమెరాలు కావాలి." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "duration",
      wrong: "We are facing this problem since January.",
      right: "We have been facing this problem since January.",
      why: {
        en: "With since, English uses have been, not are; Telugu uses the present for something still going on.",
        te: "since ఉంటే are కాదు, have been వాడాలి; ఇంకా జరుగుతున్నదానికి తెలుగులో వర్తమానమే వాడతాం, అందుకే ఈ తప్పు.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      wrong: "The main reason is because the lights don't work.",
      right: "The main reason is that the lights don't work.",
      why: {
        en: "Reason already means why, so after The main reason is, use that, not because.",
        te: "reason అంటేనే 'కారణం', అందుకే The main reason is తర్వాత because కాదు, that వాడండి.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "he-she-s",
      prompt: {
        en: "Give one reason for the cameras. The watchman leaves at ten every night.",
        te: "కెమెరాలకి ఒక కారణం చెప్పండి. వాచ్‌మన్ రోజూ రాత్రి పదింటికి వెళ్ళిపోతారు.",
      },
      options: [
        "For one thing, the watchman goes home at ten.",
        "For one thing, the watchman go home at ten.",
        "For one thing, the watchman is go home at ten.",
      ],
      answer: 0,
      why: {
        en: "One person, like he or she, takes s on the verb, so go becomes goes.",
        te: "ఒక్కరైతే (he, she లాగా) verb కి s వస్తుంది: go కాదు, goes.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "We need brighter lights. ___, the old ones use too much power.",
      te: "మనకి ఇంకా వెలుతురు ఇచ్చే లైట్లు కావాలి. పైగా, పాతవి కరెంట్ ఎక్కువ తీసుకుంటాయి.",
      options: ["Besides", "Because", "But"],
      answer: 0,
      why: {
        en: "Besides adds one more reason; because joins two parts inside one sentence, and but shows a contrast.",
        te: "Besides ఇంకో కారణం చేరుస్తుంది; because ఒకే వాక్యంలో రెండు భాగాల్ని కలుపుతుంది, but తేడా చూపిస్తుంది.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "be",
      prompt: {
        en: "A neighbour asks why you want a guard at night. Give your main reason: the gate stays open all night.",
        te: "రాత్రిపూట guard ఎందుకు అని పక్కింటివారు అడిగారు. మీ ముఖ్య కారణం చెప్పండి: గేట్ రాత్రంతా తెరిచే ఉంటుంది.",
      },
      options: [
        "The main reason is that the gate is open all night.",
        "The main reason is that the gate open all night.",
        "The main reason that the gate is open all night.",
      ],
      answer: 0,
      why: {
        en: "Both parts need their own is: the reason is, and the gate is; Telugu needs neither.",
        te: "రెండు భాగాలకీ is కావాలి: the reason is, the gate is; తెలుగులో ఆ పదాలు ఉండవు.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "article",
      sentence: "We should put a camera at main gate.",
      wrongIndex: 6,
      fix: "We should put a camera at the main gate.",
      why: {
        en: "There is one main gate that everyone knows, so it needs the; Telugu has no such word.",
        te: "అందరికీ తెలిసిన ఒకే ఒక main gate కాబట్టి the కావాలి; తెలుగులో the ఉండదు.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      situation: {
        en: "At the meeting, someone asks why you want CCTV cameras. Your main reason is safety at night.",
        te: "మీటింగ్‌లో ఒకరు CCTV కెమెరాలు ఎందుకు అని అడిగారు. మీ ముఖ్య కారణం రాత్రిపూట భద్రత.",
      },
      expected: ["The main reason is safety at night.", "The main reason is safety, especially at night.", "Mainly for safety at night."],
      options: ["The main reason is safety at night.", "The main reason is because safety at night.", "Main reason safety at night."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "duration",
      situation: {
        en: "Add one more reason with Besides: the gate light broke in March and is still broken.",
        te: "Besides తో ఇంకో కారణం చేర్చండి: గేట్ లైట్ మార్చిలో పాడైంది, ఇంకా అలాగే ఉంది.",
      },
      expected: [
        "Besides, the gate light has been broken since March.",
        "Besides, the light at the gate has been broken since March.",
        "Besides, the gate light hasn't worked since March.",
      ],
      options: [
        "Besides, the gate light has been broken since March.",
        "Besides, the gate light is broken since March.",
        "Because, the gate light has been broken since March.",
      ],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Cameras for the colony", te: "కాలనీకి కెమెరాలు" },
    scene: {
      en: "At the colony meeting, you have asked for CCTV cameras. Krishna, the association president, wants to hear your reasons.",
      te: "కాలనీ మీటింగ్‌లో మీరు CCTV కెమెరాలు అడిగారు. అసోసియేషన్ ప్రెసిడెంట్ కృష్ణ గారు మీ కారణాలు వినాలనుకుంటున్నారు.",
    },
    partner: { en: "Krishna (the association president)", te: "కృష్ణ (అసోసియేషన్ ప్రెసిడెంట్)" },
    voice: "b",
    skills: [
      { id: "reasons", label: { en: "Giving reasons", te: "కారణాలు చెప్పడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Next on the agenda is CCTV cameras. You raised this, didn't you? Please go ahead.",
        te: "agenda లో తర్వాతి విషయం CCTV కెమెరాలు. ఇది మీరే లేవనెత్తారు కదా? చెప్పండి.",
        hint: { en: "Say yes, and give your main reason: safety at night.", te: "అవును అని చెప్పి, మీ ముఖ్య కారణం చెప్పండి: రాత్రిపూట భద్రత." },
        replies: [
          { say: "Yes, I did. The main reason is safety, especially at night.", good: true, skill: "reasons" },
          { say: "Yes, I did. The main reason is because of safety at night.", good: false, skill: "reasons" },
        ],
      },
      {
        partner: "But we already have a watchman. Isn't that enough?",
        te: "కానీ మనకి ఇప్పటికే వాచ్‌మన్ ఉన్నారు. అది చాలదా?",
        hint: { en: "Say it is not enough, and give a reason: he leaves at ten.", te: "చాలదని చెప్పి, ఒక కారణం చెప్పండి: ఆయన పదింటికి వెళ్ళిపోతారు." },
        replies: [
          { say: "No, it isn't. For one thing, he goes home at ten.", good: true, skill: "reasons" },
          { say: "Yes, it isn't. For one thing, he goes home at ten.", good: false, skill: "reasons", fixIt: "negative-answer" },
          { say: "No, it isn't. For one thing, he go home at ten.", good: false, skill: "reasons", fixIt: "he-she-s" },
        ],
      },
      {
        partner: "Hmm. But cameras are expensive, you know.",
        te: "హ్మ్. కానీ కెమెరాలు ఖరీదు కదా.",
        hint: { en: "Agree, then add one more reason: cameras save money later.", te: "ఒప్పుకుని, ఇంకో కారణం చేర్చండి: ముందు ముందు కెమెరాలు డబ్బు ఆదా చేస్తాయి." },
        replies: [
          { say: "That's true. Besides, they will save us money in the long run.", good: true, skill: "reasons" },
          {
            say: "If some people can't pay, that's their problem.",
            good: false,
            skill: "polite",
            react: { en: "That's not fair. We must think of everyone in the colony.", te: "అది న్యాయం కాదండీ. కాలనీలో అందరి గురించీ ఆలోచించాలి." },
          },
        ],
      },
      {
        partner: "All right. You've given good reasons. Let's put it to a vote next week.",
        te: "సరే. మంచి కారణాలు చెప్పారు. వచ్చే వారం దీని మీద ఓటింగ్ పెడదాం.",
        hint: { en: "Thank him for listening, and agree to the vote.", te: "విన్నందుకు ఆయనకి థాంక్స్ చెప్పి, ఓటింగ్‌కి ఒప్పుకోండి." },
        replies: [
          { say: "Thank you for listening. Next week is fine with me.", good: true, skill: "polite" },
          { say: "Thank you. Kindly do the needful for the vote.", good: false, skill: "polite", fixIt: "indian-english" },
        ],
      },
    ],
  },
};
