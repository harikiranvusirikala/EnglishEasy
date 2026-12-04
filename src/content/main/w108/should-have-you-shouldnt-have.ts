import type { Lesson } from "../../types";

/** Week 108, Day 2 (CURRICULUM §6): shouldn't have for regrets, and the polite "You shouldn't have!" for a gift. */
export const day: Lesson = {
  id: "should-have-you-shouldnt-have",
  kind: "lesson",
  title: { en: "You Shouldn't Have!", te: "ఇంత అవసరం లేదు కదా!" },
  subtitle: "I shouldn't have eaten so many sweets.",
  summary: {
    en: "Learn shouldn't have for things you regret, and a warm thank you for a gift: I shouldn't have eaten so many sweets. Oh, you shouldn't have!",
    te: "చేసి బాధపడే పనులకి shouldn't have, బహుమతికి ఆప్యాయంగా థాంక్స్ చెప్పడం నేర్చుకుందాం: I shouldn't have eaten so many sweets. Oh, you shouldn't have!",
  },
  seo: {
    title: "You Shouldn't Have in English for Telugu Speakers",
    description:
      "Say I shouldn't have eaten so many sweets, and thank someone for a gift with Oh, you shouldn't have! Simple lessons for Telugu speakers.",
  },
  pattern: [
    { text: "I", role: "who" },
    { text: "shouldn't have eaten", role: "action" },
    { text: "so many sweets", role: "what" },
    { text: "at the wedding.", role: "when" },
  ],
  core: [
    { en: "I shouldn't have eaten so many sweets at the wedding.", te: "పెళ్ళిలో అన్ని స్వీట్లు తినకుండా ఉండాల్సింది.", extra: ["eat"] },
    { en: "Flowers for me? Oh, you shouldn't have!", te: "నాకు పూలా? అయ్యో, ఇంత అవసరం లేదు కదా!", extra: ["should"] },
    { en: "I shouldn't have stayed up so late.", te: "అంత రాత్రి దాకా మేలుకోకుండా ఉండాల్సింది.", extra: ["stay"] },
    { en: "You shouldn't have gone out in the rain.", te: "మీరు వర్షంలో బయటికి వెళ్ళకుండా ఉండాల్సింది.", extra: ["went"] },
    { en: "I shouldn't have skipped my morning walk.", te: "పొద్దున walk మానకుండా ఉండాల్సింది.", extra: ["skip"] },
    { en: "This is so thoughtful of you. Thank you.", te: "ఎంత ఆలోచించి తెచ్చారు! థాంక్యూ.", extra: ["for"] },
    { en: "You shouldn't have gone to so much trouble.", te: "నా కోసం ఇంత శ్రమ పడాల్సిన అవసరం లేదు.", extra: ["many"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "If someone does something kind for you today, thank them warmly: You shouldn't have! Thank you so much.",
    te: "ఈ రోజు ఎవరైనా మీ కోసం మంచి పని చేస్తే, ఆప్యాయంగా థాంక్స్ చెప్పండి: You shouldn't have! Thank you so much.",
  },
  words: [
    { en: "you shouldn't have", te: "ఇంత అవసరం లేదు కదా (బహుమతికి థాంక్స్)" },
    { en: "thoughtful", te: "ఆలోచించి చేసే, శ్రద్ధ గల" },
    { en: "overeat", te: "మితిమీరి తినడం" },
    { en: "too kind", te: "మరీ మంచితనం, చాలా మంచివారు" },
    { en: "second helping", te: "రెండోసారి వడ్డించుకోవడం" },
  ],
  grammar: ["modal-perfects", "should-must-have-to", "politeness-softening"],
  topics: ["health", "neighbours", "feelings"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "shouldn't have: you did it, and now you are sorry", te: "shouldn't have: చేశాం, ఇప్పుడు బాధ" },
      body: {
        en: "For something you did and now regret, say shouldn't have and the third form: eaten, stayed, gone. Telugu says తినకుండా ఉండాల్సింది.",
        te: "చేసిన పనికి ఇప్పుడు బాధగా ఉంటే shouldn't have, తర్వాత verb మూడో రూపం: eaten, stayed, gone. తెలుగులో 'తినకుండా ఉండాల్సింది' లాగా.",
      },
      bridge: {
        te: ["పెళ్ళిలో", "అన్ని స్వీట్లు", "తినకుండా ఉండాల్సింది"],
        en: [
          { text: "I", role: "who" },
          { text: "shouldn't have eaten", role: "action" },
          { text: "so many sweets", role: "what" },
          { text: "at the wedding.", role: "when" },
        ],
      },
      examples: [
        { en: "I shouldn't have eaten so many sweets at the wedding.", te: "పెళ్ళిలో అన్ని స్వీట్లు తినకుండా ఉండాల్సింది." },
        { en: "I shouldn't have stayed up so late.", te: "అంత రాత్రి దాకా మేలుకోకుండా ఉండాల్సింది." },
        { en: "I overate at the function. I shouldn't have had a second helping.", te: "ఫంక్షన్‌లో మితిమీరి తిన్నాను. రెండోసారి వడ్డించుకోకుండా ఉండాల్సింది." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Two kinds of shouldn't have", te: "shouldn't have: రెండు అర్థాలు" },
      items: [
        {
          form: "I shouldn't have …",
          useFor: { en: "Your own small regret.", te: "మీ సొంత చిన్న బాధ." },
          example: { en: "I shouldn't have stayed up so late.", te: "అంత రాత్రి దాకా మేలుకోకుండా ఉండాల్సింది." },
        },
        {
          form: "You shouldn't have gone …",
          useFor: { en: "Kind worry about something risky a friend did.", te: "స్నేహితులు చేసిన రిస్క్ పని మీద ఆప్యాయంగా కంగారు." },
          example: { en: "You shouldn't have gone out in the rain.", te: "మీరు వర్షంలో బయటికి వెళ్ళకుండా ఉండాల్సింది." },
        },
        {
          form: "Oh, you shouldn't have!",
          useFor: { en: "A happy thank you for a gift. It is not a complaint.", te: "బహుమతికి సంతోషంగా థాంక్స్. ఇది ఫిర్యాదు కాదు." },
          example: { en: "Flowers for me? Oh, you shouldn't have!", te: "నాకు పూలా? అయ్యో, ఇంత అవసరం లేదు కదా!" },
        },
        {
          form: "You shouldn't have gone to so much trouble.",
          useFor: { en: "Thanks for a big effort, like cooking a meal for you.", te: "మీ కోసం వంట చేయడం లాంటి పెద్ద శ్రమకి థాంక్స్." },
          example: { en: "You shouldn't have gone to so much trouble.", te: "నా కోసం ఇంత శ్రమ పడాల్సిన అవసరం లేదు." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      wrong: "I shouldn't have ate so many sweets.",
      right: "I shouldn't have eaten so many sweets.",
      why: {
        en: "After have, use the third form eaten; ate is only for the simple past.",
        te: "have తర్వాత మూడో రూపం eaten వస్తుంది; ate సాధారణ గతానికి మాత్రమే.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "he-she-s",
      wrong: "Rani always bring fruit when someone is unwell.",
      right: "Rani always brings fruit when someone is unwell.",
      why: {
        en: "For a habit of one person, like she, the verb takes s; Telugu has no such ending.",
        te: "ఒక్కరి అలవాటు అయితే (she లాగా) verb కి s వస్తుంది; తెలుగులో ఇలాంటి మార్పు ఉండదు.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "Your neighbour gives you a box of sweets for no special reason. You are happy. What do you say?",
        te: "పక్కింటివారు ఏ ప్రత్యేక కారణం లేకుండా మీకు స్వీట్ బాక్స్ ఇచ్చారు. మీకు సంతోషంగా ఉంది. ఏమంటారు?",
      },
      options: ["Oh, you shouldn't have! Thank you so much.", "Why did you bring this? I don't need it.", "You should have brought a bigger box."],
      answer: 0,
      why: {
        en: "This phrase is a warm thank you; it shows the gift was more than you expected. The others sound rude.",
        te: "ఇది ఆప్యాయంగా చెప్పే థాంక్స్; మీరు ఊహించిన దానికంటే ఎక్కువ అని చూపిస్తుంది. మిగతావి మర్యాదగా లేవు.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "I ___ eaten so much biryani last night.",
      te: "నిన్న రాత్రి అంత బిర్యానీ తినకుండా ఉండాల్సింది.",
      options: ["shouldn't have", "didn't have", "shouldn't"],
      answer: 0,
      why: {
        en: "A regret about the past needs shouldn't have before eaten; shouldn't alone is for now or later.",
        te: "అయిపోయిన దాని మీద బాధకి eaten ముందు shouldn't have కావాలి; shouldn't ఒక్కటే అయితే ఇప్పటికి, తర్వాతకి.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "question",
      prompt: {
        en: "Your neighbour Rani has come to see you. Ask her how she knew you were unwell.",
        te: "పక్కింటి రాణి గారు మిమ్మల్ని చూడటానికి వచ్చారు. మీకు ఒంట్లో బాగాలేదని ఆవిడకి ఎలా తెలిసిందో అడగండి.",
      },
      options: ["How did you know I was unwell?", "How you knew I was unwell?", "How did you knew I was unwell?"],
      answer: 0,
      why: {
        en: "A past question needs did before you, and then the plain verb know, not knew.",
        te: "గతం గురించి ప్రశ్నకి you ముందు did కావాలి, తర్వాత knew కాదు, know.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "plural",
      sentence: "I ate four laddu at the wedding, and now I feel heavy.",
      wrongIndex: 3,
      fix: "I ate four laddus at the wedding, and now I feel heavy.",
      why: {
        en: "After four, the word takes s; in Telugu నాలుగు లడ్డూ stays the same, so people forget it.",
        te: "four తర్వాత పదానికి s వస్తుంది; తెలుగులో 'నాలుగు లడ్డూ' మారదు, అందుకే మర్చిపోతాం.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "negative-answer",
      situation: {
        en: "Rani asks: You didn't take your tablets this morning, did you? You did take them.",
        te: "రాణి గారు You didn't take your tablets this morning, did you? అని అడిగారు. మీరు వేసుకున్నారు.",
      },
      expected: ["Yes, I did. I took them after breakfast.", "Yes, I did.", "Yes, I took them."],
      options: ["Yes, I did. I took them after breakfast.", "No, I did. I took them after breakfast.", "Yes, I didn't. I took them after breakfast."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "plural",
      situation: {
        en: "A friend cooked a big lunch just for you. Thank her warmly.",
        te: "ఒక స్నేహితురాలు మీ కోసమే పెద్ద భోజనం వండారు. ఆవిడకి ఆప్యాయంగా థాంక్స్ చెప్పండి.",
      },
      expected: ["You shouldn't have gone to so much trouble. Thank you!", "Oh, you shouldn't have! Thank you.", "This is so thoughtful of you. Thank you."],
      options: [
        "You shouldn't have gone to so much trouble. Thank you!",
        "You shouldn't have gone to so much troubles. Thank you!",
        "Why did you cook so much? It's a waste.",
      ],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Fruit from a neighbour", te: "పక్కింటివారి పండ్లు" },
    scene: {
      en: "You have had a fever for two days. Your neighbour Rani comes to your door with a bag of fruit.",
      te: "రెండు రోజులుగా మీకు జ్వరం. పక్కింటి రాణి గారు పండ్ల సంచితో మీ ఇంటికి వచ్చారు.",
    },
    partner: { en: "Rani (a neighbour)", te: "రాణి (పక్కింటివారు)" },
    skills: [
      { id: "thanks", label: { en: "Thanking warmly", te: "ఆప్యాయంగా థాంక్స్ చెప్పడం" } },
      { id: "regret", label: { en: "Saying shouldn't have", te: "shouldn't have తో చెప్పడం" } },
    ],
    turns: [
      {
        partner: "Hello! I heard you had a fever, so I brought some fruit.",
        te: "హలో! మీకు జ్వరం అని విన్నాను, అందుకే కొన్ని పండ్లు తెచ్చాను.",
        hint: { en: "Thank her warmly for the gift, the polite English way.", te: "బహుమతికి ఇంగ్లీష్ పద్ధతిలో ఆప్యాయంగా థాంక్స్ చెప్పండి." },
        replies: [
          { say: "Oh, you shouldn't have! Thank you so much.", good: true, skill: "thanks" },
          { say: "That's so thoughtful of you. Thank you.", good: true, skill: "thanks" },
          {
            say: "Fruit? I don't eat fruit these days.",
            good: false,
            skill: "thanks",
            react: { en: "Oh! Then I'll bring something else next time.", te: "అయ్యో! అయితే వచ్చేసారి ఇంకేదైనా తెస్తాను." },
          },
        ],
      },
      {
        partner: "It's nothing. How are you feeling now?",
        te: "అదేం లేదండీ. ఇప్పుడు ఎలా ఉంది?",
        hint: { en: "Say you are much better, and say you regret going out in the rain.", te: "చాలా నయంగా ఉందని చెప్పి, వర్షంలో బయటికి వెళ్ళినందుకు బాధపడుతున్నారని చెప్పండి." },
        replies: [
          { say: "Much better. I shouldn't have gone out in the rain.", good: true, skill: "regret" },
          { say: "Much better. I shouldn't have go out in the rain.", good: false, skill: "regret" },
        ],
      },
      {
        partner: "Yes, it was very cold that day. Is the doctor coming again?",
        te: "అవును, ఆ రోజు చాలా చల్లగా ఉంది. డాక్టర్ గారు మళ్ళీ వస్తారా?",
        hint: { en: "Say yes, the doctor comes again on Friday.", te: "అవును, డాక్టర్ గారు శుక్రవారం మళ్ళీ వస్తారని చెప్పండి." },
        replies: [
          { say: "Yes, she comes again on Friday.", good: true, skill: "regret" },
          { say: "Yes, she come again on Friday.", good: false, skill: "regret", fixIt: "he-she-s" },
        ],
      },
      {
        partner: "Good. Get well soon, and call me if you need anything.",
        te: "మంచిది. త్వరగా కోలుకోండి, ఏమైనా కావాలంటే నాకు ఫోన్ చేయండి.",
        hint: { en: "Thank her for her kindness, and say goodbye.", te: "ఆవిడ మంచితనానికి థాంక్స్ చెప్పి, బై చెప్పండి." },
        replies: [
          { say: "Thank you, Rani. You're too kind. Bye!", good: true, skill: "thanks" },
          {
            say: "Okay. You can go now.",
            good: false,
            skill: "thanks",
            react: { en: "Oh! All right, I'm going.", te: "అయ్యో! సరే, వెళ్తున్నాను." },
          },
        ],
      },
    ],
  },
};
