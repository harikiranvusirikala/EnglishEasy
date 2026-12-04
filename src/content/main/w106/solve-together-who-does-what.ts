import type { Lesson } from "../../types";

/** Week 106, Day 4 (CURRICULUM §6): offering, asking and assigning jobs — I'll take care of calling the municipal office. Could you handle collecting the money? */
export const day: Lesson = {
  id: "solve-together-who-does-what",
  kind: "lesson",
  title: { en: "Who Will Do What?", te: "ఎవరు ఏం చేస్తారు?" },
  subtitle: "I'll take care of … Could you handle …?",
  summary: {
    en: "Learn to offer, ask and give out jobs: I'll take care of calling the municipal office. Could you handle collecting the money, Jyothi?",
    te: "పనులకి ముందుకు రావడం, అడగడం, పంచడం నేర్చుకుందాం: I'll take care of calling the municipal office. Could you handle collecting the money, Jyothi?",
  },
  seo: {
    title: "Dividing Jobs in a Group in English for Telugu Speakers",
    description:
      "Say I'll take care of …, Could you handle …? and Leave it to me to share jobs for a health camp. Simple lessons for Telugu speakers.",
  },
  pattern: [
    { text: "I'll", role: "who" },
    { text: "take care of", role: "action" },
    { text: "calling the municipal office.", role: "what" },
  ],
  core: [
    { en: "I'll take care of calling the municipal office.", te: "municipal office కి ఫోన్ చేసే పని నేను చూసుకుంటాను.", extra: ["call"] },
    { en: "Could you handle collecting the money, Jyothi?", te: "జ్యోతి గారూ, డబ్బులు వసూలు చేసే పని మీరు చూసుకుంటారా?", extra: ["collect"] },
    { en: "Who will look after the registration desk?", te: "registration desk దగ్గర ఎవరు చూసుకుంటారు?", extra: ["at"] },
    { en: "Leave it to me. I'll book the community hall.", te: "నాకు వదిలేయండి. community hall నేను బుక్ చేస్తాను.", extra: ["booking"] },
    { en: "Can I count on you for the chairs and the tent?", te: "కుర్చీలు, టెంట్ విషయంలో మీ మీద ఆధారపడొచ్చా?", extra: ["with"] },
    { en: "Mohan will coordinate with the doctors at the hospital.", te: "మోహన్ గారు హాస్పిటల్ డాక్టర్లతో మాట్లాడి అన్నీ ఏర్పాటు చేస్తారు.", extra: ["coordinates"] },
    { en: "Let's divide the tasks so nobody does too much.", te: "ఎవరి మీదా ఎక్కువ భారం పడకుండా పనులు పంచుకుందాం.", extra: ["do"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Offer to do one small job for someone today, in English: Leave it to me. I'll take care of it.",
    te: "ఈ రోజు ఎవరికైనా ఒక చిన్న పని చేసిపెడతానని ఇంగ్లీష్‌లో చెప్పండి: Leave it to me. I'll take care of it.",
  },
  words: [
    { en: "coordinate", te: "అందరితో మాట్లాడి ఏర్పాటు చేయడం" },
    { en: "task", te: "పని, చేయాల్సిన పని" },
    { en: "divide", te: "పంచడం, భాగాలు చేయడం" },
    { en: "leave it to me", te: "నాకు వదిలేయండి, నేను చూసుకుంటాను" },
    { en: "registration desk", te: "పేర్లు నమోదు చేసే టేబుల్" },
  ],
  grammar: ["will", "can-could", "gerunds-infinitives"],
  topics: ["health", "neighbours", "people"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Offer, ask, give out jobs", te: "ముందుకు రావడం, అడగడం, పనులు పంచడం" },
      body: {
        en: "To offer, say I'll take care of or Leave it to me. To ask, say Could you handle, then an -ing word: collecting.",
        te: "ముందుకు రావాలంటే I'll take care of, Leave it to me. అడగాలంటే Could you handle, తర్వాత -ing మాట: collecting.",
      },
      bridge: {
        te: ["municipal office కి ఫోన్ చేసే పని", "నేను", "చూసుకుంటాను"],
        en: [
          { text: "I'll", role: "who" },
          { text: "take care of", role: "action" },
          { text: "calling the municipal office.", role: "what" },
        ],
      },
      examples: [
        { en: "I'll take care of calling the municipal office.", te: "municipal office కి ఫోన్ చేసే పని నేను చూసుకుంటాను." },
        { en: "Could you handle collecting the money, Jyothi?", te: "జ్యోతి గారూ, డబ్బులు వసూలు చేసే పని మీరు చూసుకుంటారా?" },
        { en: "Leave it to me. I'll book the community hall.", te: "నాకు వదిలేయండి. community hall నేను బుక్ చేస్తాను." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Offering, asking or assigning?", te: "ముందుకు రావడమా, అడగడమా, అప్పగించడమా?" },
      items: [
        {
          form: "I'll take care of …",
          useFor: { en: "Offer to do a job yourself.", te: "ఒక పని మీరే చేస్తానని చెప్పడానికి." },
          example: { en: "I'll take care of calling the municipal office.", te: "municipal office కి ఫోన్ చేసే పని నేను చూసుకుంటాను." },
        },
        {
          form: "Could you handle …?",
          useFor: { en: "Ask someone politely to take a job.", te: "ఒక పని చూసుకోమని మర్యాదగా అడగడానికి." },
          example: { en: "Could you handle collecting the money, Jyothi?", te: "జ్యోతి గారూ, డబ్బులు వసూలు చేసే పని మీరు చూసుకుంటారా?" },
        },
        {
          form: "Who will …?",
          useFor: { en: "Ask the group who will do a job.", te: "ఒక పని ఎవరు చేస్తారని అందరినీ అడగడానికి." },
          example: { en: "Who will look after the registration desk?", te: "registration desk దగ్గర ఎవరు చూసుకుంటారు?" },
        },
        {
          form: "Mohan will …",
          useFor: { en: "Say who has which job.", te: "ఏ పని ఎవరిదో చెప్పడానికి." },
          example: { en: "Mohan will coordinate with the doctors at the hospital.", te: "మోహన్ గారు హాస్పిటల్ డాక్టర్లతో మాట్లాడి అన్నీ ఏర్పాటు చేస్తారు." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "preposition",
      wrong: "I'll take care about the chairs.",
      right: "I'll take care of the chairs.",
      why: {
        en: "Take care always takes of; Telugu గురించి makes people say about.",
        te: "take care తర్వాత ఎప్పుడూ of; తెలుగు 'గురించి' వల్ల about అనేస్తాం.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "indian-english",
      wrong: "Please do the needful about the tent.",
      right: "Could you please arrange the tent?",
      why: {
        en: "Do the needful is old office English; say exactly what you want done.",
        te: "do the needful పాత ఆఫీస్ భాష; మీకు ఏ పని కావాలో స్పష్టంగా చెప్పండి.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "At the planning meeting, offer to call the municipal office yourself.",
        te: "ప్లానింగ్ మీటింగ్‌లో municipal office కి మీరే ఫోన్ చేస్తానని చెప్పండి.",
      },
      options: ["I'll take care of calling the municipal office.", "I'll take care of call the municipal office.", "Somebody call the municipal office."],
      answer: 0,
      why: {
        en: "Take care of needs an -ing word after it, and Somebody call gives the job away.",
        te: "take care of తర్వాత -ing మాట కావాలి; Somebody call అంటే పని వేరేవాళ్ళకి వదిలేసినట్టు.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      fixIt: "he-she-s",
      sentence: "Let's divide the tasks so nobody ___ too much.",
      te: "ఎవరి మీదా ఎక్కువ భారం పడకుండా పనులు పంచుకుందాం.",
      options: ["does", "do", "doing"],
      answer: 0,
      why: {
        en: "Nobody works like he or she, so the verb takes s, and do becomes does.",
        te: "nobody ని he, she లాగా చూడాలి; అందుకే verb కి s, do కాదు does.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "plural",
      prompt: {
        en: "Tell the group how many chairs the camp needs: fifty.",
        te: "camp కి ఎన్ని కుర్చీలు కావాలో గ్రూప్‌కి చెప్పండి: యాభై.",
      },
      options: ["We need fifty chairs for the camp.", "We need fifty chair for the camp.", "We need fifty chairs for camp."],
      answer: 0,
      why: {
        en: "After a number above one, add s; the camp everyone knows takes the.",
        te: "ఒకటి కంటే ఎక్కువ సంఖ్య తర్వాత s చేర్చాలి; అందరికీ తెలిసిన camp కాబట్టి ముందు the.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      sentence: "Could you handles collecting the money?",
      wrongIndex: 2,
      fix: "Could you handle collecting the money?",
      why: {
        en: "After could, the verb stays plain, with no s, for every person.",
        te: "could తర్వాత verb మామూలుగానే ఉంటుంది; ఎవరికైనా s రాదు.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "article",
      situation: {
        en: "Offer to book the community hall for the health camp.",
        te: "health camp కోసం community hall మీరే బుక్ చేస్తానని చెప్పండి.",
      },
      expected: ["Leave it to me. I'll book the community hall.", "I'll book the community hall.", "I'll take care of booking the community hall."],
      options: ["Leave it to me. I'll book the community hall.", "Leave it to me. I'll book community hall.", "Leave it to me. I booking the community hall."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      situation: {
        en: "Ask Ruth politely to coordinate with the doctors.",
        te: "డాక్టర్లతో మాట్లాడి ఏర్పాటు చేయమని రూత్ గారిని మర్యాదగా అడగండి.",
      },
      expected: ["Could you coordinate with the doctors, Ruth?", "Could you handle the doctors, Ruth?", "Ruth, could you take care of the doctors?"],
      options: ["Could you coordinate with the doctors, Ruth?", "Ruth, you coordinate with doctors. That's all.", "Could you coordinating with the doctors, Ruth?"],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Jobs for the health camp", te: "health camp పనులు" },
    scene: {
      en: "Your club is holding a free health camp on Sunday. Jyothi, the club secretary, is dividing the jobs.",
      te: "మీ club ఆదివారం ఉచిత health camp పెడుతోంది. club secretary జ్యోతి గారు పనులు పంచుతున్నారు.",
    },
    partner: { en: "Jyothi (the club secretary)", te: "జ్యోతి (club secretary)" },
    skills: [
      { id: "jobs", label: { en: "Offering and asking for jobs", te: "పనులకి ముందుకు రావడం, అడగడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Hello! The free health camp is on Sunday. We need to divide the jobs.",
        te: "హలో! ఉచిత health camp ఆదివారం. పనులు పంచుకోవాలి.",
        hint: { en: "Offer to call the municipal office yourself.", te: "municipal office కి మీరే ఫోన్ చేస్తానని చెప్పండి." },
        replies: [
          { say: "I'll take care of calling the municipal office.", good: true, skill: "jobs" },
          { say: "I'll take care about calling the municipal office.", good: false, skill: "jobs", fixIt: "preposition" },
        ],
      },
      {
        partner: "Thank you. Who will look after the registration desk?",
        te: "థాంక్స్. registration desk దగ్గర ఎవరు చూసుకుంటారు?",
        hint: { en: "Suggest Narayana, and say why: he knows everyone in the colony.", te: "నారాయణ గారి పేరు చెప్పి, కారణం చెప్పండి: కాలనీలో అందరూ ఆయనకి తెలుసు." },
        replies: [
          { say: "Narayana could do it. He knows everyone in the colony.", good: true, skill: "jobs" },
          { say: "Narayana could do it. He know everyone in the colony.", good: false, skill: "jobs", fixIt: "he-she-s" },
        ],
      },
      {
        partner: "Good. And could you handle collecting the money too?",
        te: "సరే. డబ్బులు వసూలు చేసే పని కూడా మీరు చూసుకుంటారా?",
        hint: { en: "Say politely that you can't, give a reason, and offer help on Sunday.", te: "కుదరదని మర్యాదగా చెప్పి, కారణం చెప్పి, ఆదివారం సాయం చేస్తానని చెప్పండి." },
        replies: [
          { say: "Sorry, I can't. I'm away on Saturday, but I can help on Sunday.", good: true, skill: "polite" },
          {
            say: "Why me? I'm already doing too much!",
            good: false,
            skill: "polite",
            react: { en: "Oh, sorry. I was only asking.", te: "అయ్యో, సారీ అండీ. ఊరికే అడిగాను అంతే." },
          },
        ],
      },
      {
        partner: "No problem. I'll ask Gopal. Thank you for your help!",
        te: "పర్లేదు. గోపాల్ గారిని అడుగుతాను. మీ సహాయానికి థాంక్స్!",
        hint: { en: "Say you are happy to help, and say goodbye.", te: "సాయం చేయడం సంతోషమని చెప్పి, బై చెప్పండి." },
        replies: [
          { say: "Happy to help. See you on Sunday!", good: true, skill: "polite" },
          { say: "Happy to help. See you at Sunday!", good: false, skill: "polite", fixIt: "preposition" },
        ],
      },
    ],
  },
};
