import type { Lesson } from "../../types";

/** Week 87, Day 3 (CURRICULUM §6): the present continuous passive — Your phone is being repaired right now. The road outside is being dug up for new pipes. */
export const day: Lesson = {
  id: "has-been-sent-being-repaired",
  kind: "lesson",
  title: { en: "It's Being Repaired", te: "రిపేర్ జరుగుతోంది" },
  subtitle: "is being repaired, is being checked",
  summary: {
    en: "Say what work is going on now: Your phone is being repaired right now. The road outside is being dug up for new pipes.",
    te: "ఇప్పుడు జరుగుతున్న పని గురించి చెప్పడం నేర్చుకుందాం: Your phone is being repaired right now. The road outside is being dug up for new pipes.",
  },
  seo: {
    title: "Is Being Repaired in English for Telugu Speakers",
    description:
      "Say Your phone is being repaired and The road is being dug up. Simple lessons for Telugu speakers on work that is going on now.",
  },
  pattern: [
    { text: "Your phone", role: "who" },
    { text: "is being repaired", role: "action" },
    { text: "right now", role: "when" },
  ],
  core: [
    { en: "Your phone is being repaired.", te: "మీ ఫోన్ రిపేర్ జరుగుతోంది.", extra: ["been"] },
    { en: "The screen is being replaced, and the battery is being checked.", te: "స్క్రీన్ మారుస్తున్నారు, బ్యాటరీ చెక్ చేస్తున్నారు.", extra: ["been"] },
    { en: "The road outside is being dug up for new pipes.", te: "కొత్త పైపుల కోసం బయట రోడ్డు తవ్వుతున్నారు.", extra: ["digging"] },
    { en: "Is my phone still being repaired?", te: "నా ఫోన్ రిపేర్ ఇంకా జరుగుతోందా?", extra: ["repairing"] },
    { en: "Your charging port is being changed right now.", te: "ఇప్పుడే మీ charging port మారుస్తున్నారు.", extra: ["been"] },
    { en: "My phone has been under repair for a week.", te: "వారం రోజులుగా నా ఫోన్ రిపేర్‌లోనే ఉంది.", extra: ["since"] },
    { en: "The estimate is being prepared, so please wait ten minutes.", te: "estimate తయారు చేస్తున్నారు, కాబట్టి పది నిమిషాలు ఆగండి.", extra: ["preparing"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Look out of your window or walk down your street. Say one thing that is being done: built, cleaned, repaired or painted.",
    te: "కిటికీలోంచి చూడండి, లేదా మీ వీధిలో నడవండి. ఇప్పుడు జరుగుతున్న ఒక పనిని is being తో చెప్పండి: built, cleaned, repaired, painted.",
  },
  words: [
    { en: "job card", te: "రిపేర్‌కి ఇచ్చినప్పుడు ఇచ్చే చీటీ" },
    { en: "under repair", te: "రిపేర్‌లో ఉంది" },
    { en: "dug up", te: "తవ్వేశారు" },
    { en: "estimate", te: "ఎంత ఖర్చవుతుందో ముందుగా చెప్పే లెక్క" },
    { en: "charging port", te: "ఛార్జర్ పెట్టే చోటు" },
  ],
  grammar: ["passive-voice", "present-continuous", "present-perfect"],
  topics: ["technology", "phone", "neighbours"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "is being + a done word", te: "is being + done word: ఇప్పుడు జరుగుతున్న పని" },
      body: {
        en: "For work going on now, say is being or are being and a done word: Your phone is being repaired. You don't need to say who is doing it.",
        te: "ఇప్పుడు జరుగుతున్న పనికి is being లేదా are being తో పాటు done word: Your phone is being repaired. ఎవరు చేస్తున్నారో చెప్పక్కర్లేదు.",
      },
      bridge: {
        te: ["మీ ఫోన్", "ఇప్పుడు", "రిపేర్ జరుగుతోంది"],
        en: [
          { text: "Your phone", role: "who" },
          { text: "is being repaired", role: "action" },
          { text: "right now", role: "when" },
        ],
      },
      examples: [
        { en: "The screen is being replaced, and the battery is being checked.", te: "స్క్రీన్ మారుస్తున్నారు, బ్యాటరీ చెక్ చేస్తున్నారు." },
        { en: "The road outside is being dug up for new pipes.", te: "కొత్త పైపుల కోసం బయట రోడ్డు తవ్వుతున్నారు." },
        { en: "Your phone is being repaired.", te: "మీ ఫోన్ రిపేర్ జరుగుతోంది." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "is being or has been?", te: "is being ఆ, has been ఆ?" },
      items: [
        {
          form: "It is being repaired.",
          useFor: { en: "One thing: the work is going on now.", te: "ఒక వస్తువు: పని ఇప్పుడు జరుగుతోంది." },
          example: { en: "Your charging port is being changed right now.", te: "ఇప్పుడే మీ charging port మారుస్తున్నారు." },
        },
        {
          form: "They are being checked.",
          useFor: { en: "More than one thing, now.", te: "ఒకటి కంటే ఎక్కువ వస్తువులు, ఇప్పుడు." },
          example: { en: "The water meters are being checked today.", te: "ఈ రోజు నీటి మీటర్లు చెక్ చేస్తున్నారు." },
        },
        {
          form: "It has been repaired.",
          useFor: { en: "The work is finished.", te: "పని అయిపోయింది." },
          example: { en: "Your phone has been repaired. You can take it.", te: "మీ ఫోన్ రిపేర్ అయిపోయింది. తీసుకెళ్ళొచ్చు." },
        },
        {
          form: "Is it being …?",
          useFor: { en: "To ask about work now.", te: "ఇప్పుడు పని జరుగుతోందా అని అడగడానికి." },
          example: { en: "Is my phone still being repaired?", te: "నా ఫోన్ రిపేర్ ఇంకా జరుగుతోందా?" },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      wrong: "Your phone is repairing now.",
      right: "Your phone is being repaired now.",
      why: {
        en: "A phone can't repair anything; someone is repairing it. So add being. Telugu రిపేర్ అవుతోంది hides that.",
        te: "ఫోన్ ఏదీ రిపేర్ చేయదు; దాన్ని ఎవరో చేస్తున్నారు. అందుకే being చేర్చాలి. తెలుగులో 'రిపేర్ అవుతోంది' అంటే ఈ తేడా కనిపించదు.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "state-ing",
      wrong: "This phone is belonging to my brother.",
      right: "This phone belongs to my brother.",
      why: {
        en: "Belong is a state, not an action, so it takes no -ing. For one thing, add s.",
        te: "belong ఒక స్థితి, పని కాదు; అందుకే -ing రాదు. ఒక వస్తువుకి s చేర్చాలి.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "You gave your phone for repair an hour ago. Ask the counter if they are still working on it.",
        te: "గంట క్రితం ఫోన్ రిపేర్‌కి ఇచ్చారు. ఇంకా దాని మీద పని జరుగుతోందా అని కౌంటర్‌లో అడగండి.",
      },
      options: ["Is my phone still being repaired?", "Is my phone still repairing?", "My phone is still been repaired?"],
      answer: 0,
      why: {
        en: "Work going on now needs is being and the done word; a phone does not repair itself.",
        te: "ఇప్పుడు జరుగుతున్న పనికి is being, done word కావాలి; ఫోన్ తనని తానే రిపేర్ చేసుకోదు.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "The streetlights on our road ___ being changed this week.",
      te: "ఈ వారం మా రోడ్డు మీద వీధిలైట్లు మారుస్తున్నారు.",
      options: ["are", "is", "have"],
      answer: 0,
      why: {
        en: "Streetlights are more than one, so use are being; have never goes with being here.",
        te: "వీధిలైట్లు ఒకటి కంటే ఎక్కువ, అందుకే are being; ఇక్కడ have, being కలిసి రావు.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "article",
      prompt: {
        en: "The technician asks what is wrong with your phone. Tell her the place where the charger goes is loose.",
        te: "ఫోన్‌కి ఏమైందని టెక్నీషియన్ గారు అడిగారు. ఛార్జర్ పెట్టే చోటు వదులుగా ఉందని చెప్పండి.",
      },
      options: ["The charging port is loose.", "Charging port is loose.", "The charging port is being loose."],
      answer: 0,
      why: {
        en: "A known part needs the; loose is how it is, so it takes no being.",
        te: "తెలిసిన భాగం ముందు the కావాలి; loose అది ఎలా ఉందో చెప్తుంది, అందుకే being రాదు.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "duration",
      sentence: "My phone is under repair since last Monday.",
      wrongIndex: 2,
      fix: "My phone has been under repair since last Monday.",
      why: {
        en: "With since, English needs has been, not is; Telugu ఉంది works for both.",
        te: "since ఉంటే is కాదు, has been కావాలి; తెలుగులో 'ఉంది' రెండింటికీ సరిపోతుంది.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      situation: {
        en: "Your neighbour Mary asks why there is so much noise. Workers are digging the road for new pipes.",
        te: "ఇంత శబ్దం ఎందుకని పక్కింటి మేరీ గారు అడిగారు. కొత్త పైపుల కోసం పనివాళ్ళు రోడ్డు తవ్వుతున్నారు.",
      },
      expected: ["The road is being dug up for new pipes.", "They are digging the road for new pipes.", "The road is being dug up."],
      options: ["The road is being dug up for new pipes.", "The road is digging up for new pipes.", "The road is being dig up for new pipes."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "he-she-s",
      situation: {
        en: "A friend asks about the technician at the service centre. Say she explains everything clearly.",
        te: "సర్వీస్ సెంటర్ టెక్నీషియన్ గురించి మీ స్నేహితులు ఒకరు అడిగారు. ఆవిడ అన్నీ స్పష్టంగా చెప్తారని చెప్పండి.",
      },
      expected: ["She explains everything clearly.", "She explains things very clearly.", "She is very clear."],
      options: ["She explains everything clearly.", "She explain everything clearly.", "She is explaining everything clearly always."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "At the service centre", te: "సర్వీస్ సెంటర్‌లో" },
    scene: {
      en: "You gave your phone to a mobile service centre yesterday. You come back with your job card.",
      te: "నిన్న మీ ఫోన్‌ని మొబైల్ సర్వీస్ సెంటర్‌లో ఇచ్చారు. job card తీసుకుని మళ్ళీ వచ్చారు.",
    },
    partner: { en: "Salma (a technician)", te: "సల్మా (టెక్నీషియన్)" },
    skills: [
      { id: "passive", label: { en: "is being repaired", te: "is being తో జరుగుతున్న పని" } },
      { id: "polite", label: { en: "Staying calm", te: "ప్రశాంతంగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Good afternoon. Do you have your job card?",
        te: "గుడ్ ఆఫ్టర్‌నూన్. మీ job card ఉందా?",
        hint: { en: "Say yes, give it to her, and ask if the work on your phone is done.", te: "ఉంది అని ఇచ్చి, మీ ఫోన్ పని అయిపోయిందా అని అడగండి." },
        replies: [
          { say: "Yes, here it is. Has my phone been repaired?", good: true, skill: "passive" },
          { say: "Yes, here it is. My phone repaired?", good: false, skill: "passive" },
        ],
      },
      {
        partner: "Not yet, sorry. It's being repaired right now. The charging port is being changed.",
        te: "ఇంకా లేదండీ, సారీ. ఇప్పుడే రిపేర్ జరుగుతోంది. charging port మారుస్తున్నారు.",
        hint: { en: "Ask calmly how long it will still take.", te: "ఇంకా ఎంతసేపు పడుతుందో ప్రశాంతంగా అడగండి." },
        replies: [
          { say: "I see. How much longer will it take?", good: true, skill: "polite" },
          {
            say: "What? I gave it to you yesterday!",
            good: false,
            skill: "polite",
            react: { en: "I understand. The part came only this morning.", te: "అర్థమైంది అండీ. ఆ part ఈ రోజు పొద్దునే వచ్చింది." },
          },
        ],
      },
      {
        partner: "About an hour. The screen is being checked too.",
        te: "ఒక గంట పడుతుంది. స్క్రీన్ కూడా చెక్ చేస్తున్నారు.",
        hint: { en: "Ask if you have to pay more for the screen check.", te: "స్క్రీన్ చెక్ చేసినందుకు ఎక్కువ కట్టాలా అని అడగండి." },
        replies: [
          { say: "Will I be charged extra for the screen check?", good: true, skill: "passive" },
          { say: "Is there an extra charge for that?", good: true, skill: "polite" },
          { say: "Will I charge extra for the screen check?", good: false, skill: "passive" },
        ],
      },
      {
        partner: "No, the check is free. Please come back in an hour.",
        te: "లేదండీ, చెక్ చేయడం ఫ్రీ. ఒక గంట తర్వాత రండి.",
        hint: { en: "Thank her, and say you will wait at the tea shop nearby.", te: "థాంక్స్ చెప్పి, దగ్గర్లో టీ షాప్‌లో ఎదురుచూస్తానని చెప్పండి." },
        replies: [
          { say: "Thank you. I'll wait at the tea shop nearby.", good: true, skill: "polite" },
          { say: "Thank you. I'll wait at tea shop nearby.", good: false, skill: "polite", fixIt: "article" },
        ],
      },
    ],
  },
};
