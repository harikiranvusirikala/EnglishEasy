import type { Lesson } from "../../types";

/** Week 104, Day 5 (CURRICULUM §6): refusing but offering something else — I can't come on Saturday, but I can help on Sunday. I can't be treasurer, but I can help with the accounts. */
export const day: Lesson = {
  id: "saying-no-but-i-can",
  kind: "lesson",
  title: { en: "Not That, But This", te: "అది కుదరదు, ఇది చేస్తాను" },
  subtitle: "I can't …, but I can …",
  summary: {
    en: "Learn to say no to one thing and offer another: I can't come on Saturday, but I can help on Sunday. I can't be treasurer, but I can help with the accounts.",
    te: "ఒకటి కుదరదని చెప్పి, ఇంకోటి చేస్తానని చెప్పడం నేర్చుకుందాం: I can't come on Saturday, but I can help on Sunday. I can't be treasurer, but I can help with the accounts.",
  },
  seo: {
    title: "Saying No and Offering Help in English for Telugu Speakers",
    description:
      "Say I can't come on Saturday, but I can help on Sunday. Simple lessons for Telugu speakers on refusing one job and offering a smaller one.",
  },
  pattern: [
    { text: "I", role: "who" },
    { text: "can't come on Saturday,", role: "action" },
    { text: "but I can help", role: "what" },
    { text: "on Sunday.", role: "when" },
  ],
  core: [
    { en: "I can't come on Saturday, but I can help on Sunday.", te: "శనివారం రాలేను, కానీ ఆదివారం సాయం చేయగలను.", extra: ["in"] },
    { en: "I can't be treasurer, but I can help with the accounts.", te: "ట్రెజరర్‌గా ఉండలేను, కానీ లెక్కల్లో సాయం చేయగలను.", extra: ["for"] },
    { en: "I'm not free in the mornings, but evenings are fine.", te: "పొద్దున్నలు నాకు ఖాళీ ఉండదు, కానీ సాయంత్రాలు పర్వాలేదు.", extra: ["is"] },
    { en: "I can't take on such a big responsibility right now.", te: "ఇప్పుడు ఇంత పెద్ద బాధ్యత తీసుకోలేను.", extra: ["so"] },
    { en: "I could check the bills once a month instead.", te: "దానికి బదులు నెలకి ఒకసారి బిల్లులు చెక్ చేయగలను." },
    { en: "I'm afraid I can't lead the team, but I'd be happy to help out.", te: "సారీ అండీ, టీమ్‌ని నడిపించలేను, కానీ సంతోషంగా చేయూతనిస్తాను." },
    { en: "I can't do it every week, but once a month suits me.", te: "ప్రతి వారం చేయలేను, కానీ నెలకి ఒకసారి నాకు కుదురుతుంది." },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Think of one job someone may ask you to do. Practice aloud what you can't do, and what you can: I can't …, but I can …",
    te: "ఎవరైనా మిమ్మల్ని అడిగే ఒక పనిని ఊహించుకోండి. ఏం చేయలేరో, ఏం చేయగలరో గట్టిగా ప్రాక్టీస్ చేయండి: I can't …, but I can …",
  },
  words: [
    { en: "happy to help", te: "సంతోషంగా సాయం చేస్తాను" },
    { en: "responsibility", te: "బాధ్యత" },
    { en: "help out", te: "చేయూతనివ్వడం, కొంత సాయం చేయడం" },
    { en: "accounts", te: "లెక్కలు, జమా ఖర్చులు" },
    { en: "take on", te: "(ఒక పని, బాధ్యత) తీసుకోవడం" },
  ],
  grammar: ["can-could", "connectors", "politeness-softening", "prepositions"],
  topics: ["people", "neighbours", "time"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "No to that, yes to this", te: "అది కాదు, ఇది సరే" },
      body: {
        en: "When you can't do the whole job, say what you can do. It shows you care: I can't come on Saturday, but I can help on Sunday.",
        te: "మొత్తం పని చేయలేనప్పుడు, ఏం చేయగలరో చెప్పండి. మీకు శ్రద్ధ ఉందని తెలుస్తుంది.",
      },
      bridge: {
        te: ["శనివారం", "రాలేను,", "కానీ", "ఆదివారం సాయం చేయగలను"],
        en: [
          { text: "I", role: "who" },
          { text: "can't come on Saturday,", role: "action" },
          { text: "but I can help", role: "what" },
          { text: "on Sunday.", role: "when" },
        ],
      },
      examples: [
        { en: "I can't come on Saturday, but I can help on Sunday.", te: "శనివారం రాలేను, కానీ ఆదివారం సాయం చేయగలను." },
        { en: "I can't be treasurer, but I can help with the accounts.", te: "ట్రెజరర్‌గా ఉండలేను, కానీ లెక్కల్లో సాయం చేయగలను." },
        { en: "I'm not free in the mornings, but evenings are fine.", te: "పొద్దున్నలు నాకు ఖాళీ ఉండదు, కానీ సాయంత్రాలు పర్వాలేదు." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Ways to offer something else", te: "ఇంకోటి చేస్తానని చెప్పే మార్గాలు" },
      items: [
        {
          form: "I can't …, but I can …",
          useFor: { en: "Offer a different day or a smaller job.", te: "వేరే రోజు గానీ, చిన్న పని గానీ చేస్తానని చెప్పడానికి." },
          example: { en: "I can't come on Saturday, but I can help on Sunday.", te: "శనివారం రాలేను, కానీ ఆదివారం సాయం చేయగలను." },
        },
        {
          form: "I could … instead.",
          useFor: { en: "Suggest your own idea, gently.", te: "మీ సొంత ఆలోచనని మెల్లగా చెప్పడానికి." },
          example: { en: "I could check the bills once a month instead.", te: "దానికి బదులు నెలకి ఒకసారి బిల్లులు చెక్ చేయగలను." },
        },
        {
          form: "I'd be happy to help out.",
          useFor: { en: "Say yes warmly to a small part.", te: "చిన్న భాగానికి సంతోషంగా ఒప్పుకోవడానికి." },
          example: { en: "I'm afraid I can't lead the team, but I'd be happy to help out.", te: "సారీ అండీ, టీమ్‌ని నడిపించలేను, కానీ సంతోషంగా చేయూతనిస్తాను." },
        },
        {
          form: "… suits me.",
          useFor: { en: "Say which day or how often is good for you.", te: "ఏ రోజు, ఎన్ని రోజులకి ఒకసారి మీకు కుదురుతుందో చెప్పడానికి." },
          example: { en: "I can't do it every week, but once a month suits me.", te: "ప్రతి వారం చేయలేను, కానీ నెలకి ఒకసారి నాకు కుదురుతుంది." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "preposition",
      wrong: "I can help in Sunday morning.",
      right: "I can help on Sunday morning.",
      why: {
        en: "Days take on in English, even with morning after them; Telugu ఆదివారం పొద్దున needs no extra word.",
        te: "ఇంగ్లీష్‌లో రోజుల ముందు on వస్తుంది, తర్వాత morning ఉన్నా సరే; తెలుగు 'ఆదివారం పొద్దున' కి వేరే పదం అక్కర్లేదు.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "plural",
      wrong: "I can give two hour every Sunday.",
      right: "I can give two hours every Sunday.",
      why: {
        en: "After two, hour takes s; Telugu గంటలు also shows more than one.",
        te: "రెండు తర్వాత hour కి s వస్తుంది; తెలుగు 'గంటలు' కూడా ఒకటి కంటే ఎక్కువని చూపిస్తుంది.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "he-she-s",
      prompt: {
        en: "You can't be treasurer, but your friend Kumar is good with numbers. Suggest him to Salma.",
        te: "మీరు ట్రెజరర్‌గా ఉండలేరు, కానీ మీ స్నేహితుడు కుమార్ గారు లెక్కల్లో మంచివారు. సల్మా గారికి ఆయన పేరు చెప్పండి.",
      },
      options: [
        "Kumar keeps the accounts for his own shop. You could ask him.",
        "Kumar keep the accounts for his own shop. You could ask him.",
        "Kumar is keeping the accounts for his own shop daily. You could ask him.",
      ],
      answer: 0,
      why: {
        en: "One person, like he, takes s on the verb; it is a habit, so no -ing.",
        te: "ఒక్కరైతే (he లాగా) verb కి s; ఇది రోజూ చేసే పని, అందుకే -ing రాదు.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "I'm not free in the mornings, but evenings ___ fine.",
      te: "పొద్దున్నలు నాకు ఖాళీ ఉండదు, కానీ సాయంత్రాలు పర్వాలేదు.",
      options: ["are", "is", "be"],
      answer: 0,
      why: {
        en: "Evenings means more than one, so it takes are; is goes with only one thing.",
        te: "evenings అంటే ఒకటి కంటే ఎక్కువ, అందుకే are; is ఒక్క దానికి మాత్రమే.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "preposition",
      prompt: {
        en: "The colony asks you to organise the whole Sankranti event. Say no, but offer one part.",
        te: "సంక్రాంతి కార్యక్రమం మొత్తం మీరే చూసుకోమని కాలనీవాళ్ళు అడిగారు. కుదరదని చెప్పి, ఒక భాగం చేస్తానని చెప్పండి.",
      },
      options: [
        "I can't organise the whole event, but I can help with the rangoli contest.",
        "I can't organise the whole event, but I can help for the rangoli contest.",
        "I can't organise the whole event. Please ask somebody else.",
      ],
      answer: 0,
      why: {
        en: "Offering one part keeps you useful to everyone; help takes with before the job, not for.",
        te: "ఒక భాగం చేస్తానంటే అందరికీ ఉపయోగపడతారు; help తర్వాత పని ముందు for కాదు, with వస్తుంది.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "article",
      sentence: "I can't lead the trip, but I can make list of members.",
      wrongIndex: 9,
      fix: "I can't lead the trip, but I can make a list of members.",
      why: {
        en: "One list needs a before it; Telugu has no word like a, so we drop it.",
        te: "ఒక లిస్ట్ కాబట్టి ముందు a కావాలి; తెలుగులో a లాంటి పదం లేదు, అందుకే వదిలేస్తాం.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "preposition",
      situation: {
        en: "Your neighbour asks you to drive her to the station at 4 am. You don't drive at night, but you can book a cab for her.",
        te: "తెల్లవారుజామున 4 గంటలకి స్టేషన్‌కి కార్లో దింపమని పక్కింటావిడ అడిగారు. మీరు రాత్రిపూట డ్రైవ్ చేయరు, కానీ ఆవిడకి క్యాబ్ బుక్ చేయగలరు.",
      },
      expected: [
        "I can't drive at night, but I can book a cab for you.",
        "I'm afraid I can't drive at night, but I can book a cab for you.",
        "Sorry, I don't drive at night. Shall I book a cab for you?",
      ],
      options: [
        "I can't drive at night, but I can book a cab for you.",
        "I can't drive in night, but I can book a cab for you.",
        "I can't drive at night. Please find someone else.",
      ],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "question",
      situation: {
        en: "Salma asks you to collect the club fees from all forty houses. Offer to do twenty, and ask if that is OK.",
        te: "నలభై ఇళ్ళ నుంచీ క్లబ్ ఫీజు వసూలు చేయమని సల్మా గారు అడిగారు. ఇరవై ఇళ్ళు చేస్తానని చెప్పి, అది సరేనా అని అడగండి.",
      },
      expected: [
        "I can't do all forty houses, but I can do twenty. Is that OK?",
        "I can do twenty houses. Is that OK?",
        "Can I do just twenty houses instead?",
      ],
      options: [
        "I can't do all forty houses, but I can do twenty. Is that OK?",
        "I can't do all forty houses, but I can do twenty. That is OK?",
        "I can't do all forty house, but I can do twenty. Is that OK?",
      ],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Will you be treasurer?", te: "ట్రెజరర్‌గా ఉంటారా?" },
    scene: {
      en: "After the morning yoga at the senior citizens' club, the secretary, Salma, comes to talk to you.",
      te: "సీనియర్ సిటిజన్స్ క్లబ్‌లో పొద్దుటి యోగా అయిపోయాక, సెక్రటరీ సల్మా గారు మీతో మాట్లాడటానికి వచ్చారు.",
    },
    partner: { en: "Salma (the club secretary)", te: "సల్మా (క్లబ్ సెక్రటరీ)" },
    skills: [
      { id: "offer", label: { en: "Saying no, offering help", te: "కుదరదని చెప్పి, సాయం చేస్తాననడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Good morning! Do you have a minute? It's about the club.",
        te: "గుడ్ మార్నింగ్! ఒక్క నిమిషం ఉందా? క్లబ్ గురించి.",
        hint: { en: "Say yes, of course, and ask what she needs.", te: "తప్పకుండా అని చెప్పి, ఆవిడకి ఏం కావాలో అడగండి." },
        replies: [
          { say: "Of course, Salma. What do you need?", good: true, skill: "polite" },
          { say: "Of course, Salma. What you need?", good: false, skill: "polite", fixIt: "question" },
        ],
      },
      {
        partner: "Our treasurer is moving to Hyderabad. Will you be our new treasurer?",
        te: "మన ట్రెజరర్ గారు హైదరాబాద్ వెళ్ళిపోతున్నారు. మీరు కొత్త ట్రెజరర్‌గా ఉంటారా?",
        hint: { en: "Thank her for asking. Say no to the big job, but offer help with one part of it.", te: "అడిగినందుకు థ్యాంక్స్ చెప్పండి. పెద్ద బాధ్యత కుదరదని చెప్పి, అందులో ఒక భాగానికి సాయం చేస్తానని చెప్పండి." },
        replies: [
          { say: "Thanks for asking, but I can't be treasurer. I can help with the accounts, though.", good: true, skill: "offer" },
          {
            say: "Treasurer? No way. Too much headache for nothing.",
            good: false,
            skill: "polite",
            react: { en: "Oh! I only asked because you're so careful with money.", te: "అయ్యో! మీరు డబ్బు విషయంలో జాగ్రత్తగా ఉంటారని అడిగాను, అంతే." },
          },
        ],
      },
      {
        partner: "That would help a lot. How often can you do it?",
        te: "అది చాలా ఉపయోగం. ఎన్ని రోజులకి ఒకసారి చేయగలరు?",
        hint: { en: "Tell her you are free only once a month.", te: "మీకు నెలకి ఒకసారి మాత్రమే కుదురుతుందని చెప్పండి." },
        replies: [
          { say: "I can't do it every week, but once a month suits me.", good: true, skill: "offer" },
          { say: "I can't do it every weeks, but once a month suits me.", good: false, skill: "offer", fixIt: "plural" },
        ],
      },
      {
        partner: "Perfect. Thank you so much! I'll tell the committee.",
        te: "చాలా బాగుంది. చాలా థ్యాంక్స్! కమిటీకి చెప్తాను.",
        hint: { en: "Say you are happy to help, and say you will see her at the next meeting.", te: "సాయం చేయడం సంతోషం అని చెప్పి, తర్వాతి మీటింగ్‌లో కలుద్దామని చెప్పండి." },
        replies: [
          { say: "Happy to help, Salma. See you at the next meeting.", good: true, skill: "polite" },
          { say: "Happy to help, Salma. See you at next meeting.", good: false, skill: "polite", fixIt: "article" },
        ],
      },
    ],
  },
};
