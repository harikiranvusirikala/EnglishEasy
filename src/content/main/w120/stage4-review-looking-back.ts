import type { Lesson } from "../../types";

/**
 * Week 120, Day 1 (CURRICULUM §6): Checkpoint 9 — looking back on the year, with should have and might have (Week 108),
 * the future continuous (Week 109) and hope and wish (Week 110): I should have started learning English much earlier. I
 * hope I'll still be practicing every day next year.
 */
export const day: Lesson = {
  id: "stage4-review-looking-back",
  kind: "lesson",
  title: { en: "Looking Back", te: "వెనక్కి తిరిగి చూస్తే" },
  subtitle: "I should have started much earlier",
  summary: {
    en: "Look back on your year of English with should have, might have, hope and wish: I should have started learning English much earlier. I hope I'll still be practicing every day next year.",
    te: "should have, might have, hope, wish వాడి మీ ఇంగ్లీష్ సంవత్సరాన్ని వెనక్కి తిరిగి చూసుకోండి: I should have started learning English much earlier. I hope I'll still be practicing every day next year.",
  },
  seo: {
    title: "Looking Back on a Year in English for Telugu Speakers",
    description:
      "Say I should have started much earlier and I hope I'll still be practicing next year. A Stage 4 review lesson for Telugu speakers.",
  },
  pattern: [
    { text: "I", role: "who" },
    { text: "should have started", role: "action" },
    { text: "learning English", role: "what" },
    { text: "much earlier", role: "when" },
  ],
  core: [
    { en: "I should have started learning English much earlier.", te: "ఇంగ్లీష్ నేర్చుకోవడం ఇంకా చాలా ముందే మొదలుపెట్టాల్సింది.", extra: ["start"] },
    {
      en: "I hope I'll still be practicing every day next year.",
      te: "వచ్చే సంవత్సరం కూడా రోజూ ప్రాక్టీస్ చేస్తూనే ఉండాలని ఆశిస్తున్నాను.",
      extra: ["wish"],
    },
    { en: "I wish I could speak without stopping to think.", te: "ఆగి ఆలోచించకుండా మాట్లాడగలిగితే బాగుండు.", extra: ["can"] },
    { en: "Without the club, I might have given up long ago.", te: "క్లబ్ లేకపోయుంటే, నేను ఎప్పుడో మానేసి ఉండొచ్చు.", extra: ["give"] },
    { en: "This time next year, I'll be telling stories in English.", te: "వచ్చే ఏడాది ఈ పాటికి, ఇంగ్లీష్‌లో కథలు చెప్తూ ఉంటాను.", extra: ["tell"] },
    { en: "Looking back, this has been my best year so far.", te: "వెనక్కి తిరిగి చూస్తే, ఇప్పటి వరకు ఇదే నా బెస్ట్ సంవత్సరం.", extra: ["was"] },
    { en: "I shouldn't have worried so much about my mistakes.", te: "నా తప్పుల గురించి అంతగా కంగారు పడకుండా ఉండాల్సింది.", extra: ["mistake"] },
  ],
  key: [0, 1, 4, 6],
  tryToday: {
    en: "Say three sentences about your year of English aloud: one with I should have, one with I hope, and one with I wish I could.",
    te: "మీ ఇంగ్లీష్ సంవత్సరం గురించి మూడు వాక్యాలు పైకి చెప్పండి: ఒకటి I should have తో, ఒకటి I hope తో, ఒకటి I wish I could తో.",
  },
  words: [
    { en: "better late than never", te: "అసలు చేయకపోవడం కంటే ఆలస్యంగానైనా చేయడం మేలు" },
    { en: "make up for lost time", te: "పోయిన కాలాన్ని పూడ్చుకోవడం" },
    { en: "setback", te: "మధ్యలో వచ్చిన అడ్డంకి, ఎదురుదెబ్బ" },
    { en: "on track", te: "అనుకున్నట్టే సరైన దారిలో సాగడం" },
    { en: "set a goal", te: "ఒక లక్ష్యం పెట్టుకోవడం" },
  ],
  grammar: ["modal-perfects", "wish-hope-regret", "future-continuous-perfect", "might-may"],
  topics: ["feelings", "people", "time"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Looking back, looking ahead", te: "వెనక్కి చూస్తూ, ముందుకి చూస్తూ" },
      body: {
        en: "Looking back at a year uses four forms. What you didn't do: I should have. A guess about the past: I might have. A hope: I hope I'll. A wish for now: I wish I could.",
        te: "ఏడాదిని తిరిగి చూసుకుంటే నాలుగు రకాలు: చేయాల్సింది I should have, జరిగుండొచ్చు I might have, ఆశ I hope I'll, ఇప్పటి కోరిక I wish I could.",
      },
      bridge: {
        te: ["ఇంగ్లీష్ నేర్చుకోవడం", "ఇంకా ముందే", "మొదలుపెట్టాల్సింది"],
        en: [
          { text: "I", role: "who" },
          { text: "should have started", role: "action" },
          { text: "learning English", role: "what" },
          { text: "much earlier", role: "when" },
        ],
      },
      examples: [
        { en: "I should have started learning English much earlier.", te: "ఇంగ్లీష్ నేర్చుకోవడం ఇంకా చాలా ముందే మొదలుపెట్టాల్సింది." },
        { en: "I shouldn't have worried so much about my mistakes.", te: "నా తప్పుల గురించి అంతగా కంగారు పడకుండా ఉండాల్సింది." },
        { en: "I hope I'll still be practicing every day next year.", te: "వచ్చే సంవత్సరం కూడా రోజూ ప్రాక్టీస్ చేస్తూనే ఉండాలని ఆశిస్తున్నాను." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Regret, guess, hope or wish?", te: "బాధా, ఊహా, ఆశా, కోరికా?" },
      items: [
        {
          form: "should have + started",
          useFor: { en: "Something you didn't do, and now feel sorry about.", te: "చేయలేదని ఇప్పుడు బాధపడేది." },
          example: { en: "I should have started learning English much earlier.", te: "ఇంగ్లీష్ నేర్చుకోవడం ఇంకా చాలా ముందే మొదలుపెట్టాల్సింది." },
        },
        {
          form: "might have + given up",
          useFor: { en: "A guess about the past; you are not sure.", te: "గతం గురించి ఊహ; ఖచ్చితంగా తెలీదు." },
          example: { en: "Without the club, I might have given up long ago.", te: "క్లబ్ లేకపోయుంటే, నేను ఎప్పుడో మానేసి ఉండొచ్చు." },
        },
        {
          form: "hope + I'll be",
          useFor: { en: "Something good that can really happen.", te: "నిజంగా జరగగలిగే మంచి విషయం." },
          example: { en: "I hope I'll still be practicing every day next year.", te: "వచ్చే సంవత్సరం కూడా రోజూ ప్రాక్టీస్ చేస్తూనే ఉండాలని ఆశిస్తున్నాను." },
        },
        {
          form: "wish + could",
          useFor: { en: "Something you want now, but can't do yet.", te: "ఇప్పుడు కావాలనిపించేది, కానీ ఇంకా చేయలేనిది." },
          example: { en: "I wish I could speak without stopping to think.", te: "ఆగి ఆలోచించకుండా మాట్లాడగలిగితే బాగుండు." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "indian-english",
      wrong: "I joined the English club before two years.",
      right: "I joined the English club two years ago.",
      why: {
        en: "Counting back from today, English puts ago after the time; before two years copies Telugu రెండేళ్ళ ముందు.",
        te: "ఈ రోజు నుంచి వెనక్కి లెక్కపెడితే ఇంగ్లీష్‌లో టైమ్ తర్వాత ago; before two years అనేది 'రెండేళ్ళ ముందు' కి మాటకు మాట.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      wrong: "I wish I will speak better next year.",
      right: "I hope I'll speak better next year.",
      why: {
        en: "A good thing that can really happen takes hope; wish is only for things that are not true now.",
        te: "నిజంగా జరగగలిగే మంచి విషయానికి hope; wish ఇప్పుడు నిజం కానివాటికి మాత్రమే.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "You left your notebook at home, and now you need it at the club. What do you say?",
        te: "మీ నోట్‌బుక్ ఇంట్లో మర్చిపోయారు, ఇప్పుడు క్లబ్‌లో అవసరం వచ్చింది. ఏమంటారు?",
      },
      options: ["I should have brought my notebook.", "I should bring my notebook yesterday.", "I should have bring my notebook."],
      answer: 0,
      why: {
        en: "A regret about the past takes should have with the past form brought; should bring is only for now or later.",
        te: "గతం గురించి బాధకి should have తో పాటు past form brought; should bring ఇప్పటికీ, తర్వాతకీ మాత్రమే.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "Please don't call at seven tomorrow; I will ___ my English class then.",
      te: "రేపు ఏడింటికి ఫోన్ చేయకండి; అప్పుడు నేను ఇంగ్లీష్ క్లాస్‌లో ఉంటాను.",
      options: ["be attending", "attending", "be attend"],
      answer: 0,
      why: {
        en: "Something going on at a future time takes will be with the -ing form of the verb.",
        te: "భవిష్యత్తులో ఒక టైమ్‌కి జరుగుతూ ఉండేదానికి will be తో పాటు verb -ing form.",
      },
    },
    {
      id: "p3",
      type: "choose",
      prompt: {
        en: "Swapna says: After my knee operation, I had a setback, but now I'm back on track. What does she mean?",
        te: "స్వప్న గారు After my knee operation, I had a setback, but now I'm back on track అన్నారు. ఆవిడ ఉద్దేశం ఏంటి?",
      },
      options: [
        "She had a problem for a while, but now things are going well again.",
        "She has stopped coming to the club for good.",
        "She has to go back to the hospital next week.",
      ],
      answer: 0,
      why: {
        en: "A setback is a problem that stops you for a time, and back on track means things are going well again.",
        te: "setback అంటే కొంత కాలం ఆపేసే ఇబ్బంది; back on track అంటే మళ్ళీ అంతా బాగా సాగుతోందని.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "he-she-s",
      sentence: "Swapna never miss a club meeting, even in the rain.",
      wrongIndex: 2,
      fix: "Swapna never misses a club meeting, even in the rain.",
      why: {
        en: "Swapna is one person, like she, so the verb takes s, even after never.",
        te: "స్వప్న గారు ఒక్కరే (she లాగా), అందుకే ముందు never ఉన్నా verb కి s కావాలి.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      situation: {
        en: "A new member asks if you have any regrets about English. You started learning only at sixty.",
        te: "ఇంగ్లీష్ విషయంలో ఏమైనా బాధ ఉందా అని ఒక కొత్త మెంబర్ అడుగుతున్నారు. మీరు అరవై ఏళ్ళప్పుడే నేర్చుకోవడం మొదలుపెట్టారు.",
      },
      expected: ["I should have started earlier, but better late than never.", "I should have started much earlier.", "Better late than never!"],
      options: [
        "I should have started earlier, but better late than never.",
        "I should start earlier, but better late than never.",
        "I should have start earlier, but better late than never.",
      ],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "negative-answer",
      situation: {
        en: "Swapna asks: You didn't miss a single class this year? You didn't miss any.",
        te: "'You didn't miss a single class this year?' అని స్వప్న గారు అడుగుతున్నారు. మీరు ఒక్క క్లాస్ కూడా మిస్ అవ్వలేదు.",
      },
      expected: ["No, I didn't miss a single one.", "No, I didn't.", "No, not even one."],
      options: ["No, I didn't miss a single one.", "Yes, I didn't miss a single one.", "No, I don't miss a single one."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Looking back on the year", te: "ఈ ఏడాదిని తిరిగి చూసుకుంటూ" },
    scene: {
      en: "It's the last English club meeting of the year. Over tea, your friend Swapna asks how your year of English went.",
      te: "ఈ ఏడాది ఆఖరి English club మీటింగ్. టీ తాగుతూ, మీ ఇంగ్లీష్ సంవత్సరం ఎలా గడిచిందని మీ స్నేహితురాలు స్వప్న గారు అడుగుతున్నారు.",
    },
    partner: { en: "Swapna (a friend from the English club)", te: "స్వప్న (English club స్నేహితురాలు)" },
    skills: [
      { id: "look", label: { en: "Looking back", te: "వెనక్కి చూసుకోవడం" } },
      { id: "plan", label: { en: "Hopes and plans", te: "ఆశలు, ప్లాన్లు" } },
      { id: "kind", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Another year at the club is over! Is there anything you'd do differently?",
        te: "క్లబ్‌లో ఇంకో సంవత్సరం అయిపోయింది! ఏదైనా వేరేగా చేసి ఉండాల్సిందని అనిపిస్తోందా?",
        hint: {
          en: "Say one thing you should have done, like speaking more at the meetings.",
          te: "మీరు చేయాల్సిన ఒక పని చెప్పండి, మీటింగ్‌లలో ఇంకా ఎక్కువ మాట్లాడటం లాంటిది.",
        },
        replies: [
          { say: "I should have spoken more at the meetings. I was too quiet.", good: true, skill: "look" },
          { say: "I should have started years ago. Now I'm making up for lost time.", good: true, skill: "look" },
          { say: "I should have speak more at the meetings. I was too quiet.", good: false, skill: "look" },
        ],
      },
      {
        partner: "Don't be so hard on yourself. You had that knee problem in March, remember?",
        te: "మిమ్మల్ని మీరు అంతగా తప్పు పట్టుకోకండి. మార్చిలో మోకాలి సమస్య వచ్చింది కదా, గుర్తుందా?",
        hint: { en: "Agree it was a setback, and say you are back on track now.", te: "అది ఒక అడ్డంకేనని ఒప్పుకుని, ఇప్పుడు మళ్ళీ సరైన దారిలో ఉన్నారని చెప్పండి." },
        replies: [
          { say: "Yes, that was a setback, but I'm back on track now.", good: true, skill: "look" },
          { say: "Yes, that was a setback, but I back on track now.", good: false, skill: "look", fixIt: "be" },
          {
            say: "Why do you keep talking about my knee?",
            good: false,
            skill: "kind",
            react: { en: "Oh, sorry! I only meant you did well, even with the pain.", te: "అయ్యో, సారీ అండీ! నొప్పి ఉన్నా బాగా చేశారని చెప్పాలనుకున్నాను, అంతే." },
          },
        ],
      },
      {
        partner: "So, have you set a goal for next year?",
        te: "అయితే, వచ్చే ఏడాదికి ఏదైనా లక్ష్యం పెట్టుకున్నారా?",
        hint: {
          en: "Say what you hope you'll be doing at the library this time next year.",
          te: "వచ్చే ఏడాది ఈ పాటికి లైబ్రరీలో ఏం చేస్తూ ఉండాలని ఆశిస్తున్నారో చెప్పండి.",
        },
        replies: [
          { say: "Yes. I hope I'll be telling stories at the library by then.", good: true, skill: "plan" },
          { say: "Yes. I wish I'll be telling stories at the library by then.", good: false, skill: "plan" },
        ],
      },
      {
        partner: "What a lovely goal! I'll be there to listen.",
        te: "ఎంత మంచి లక్ష్యం! నేను వినడానికి వస్తాను.",
        hint: { en: "Thank her warmly, and say goodbye until the next meeting.", te: "ఆప్యాయంగా థాంక్స్ చెప్పి, వచ్చే మీటింగ్ దాకా బై చెప్పండి." },
        replies: [
          { say: "Thank you, Swapna! See you at the next meeting.", good: true, skill: "kind" },
          { say: "Thanks you, Swapna! See you at the next meeting.", good: false, skill: "kind" },
        ],
      },
    ],
  },
};
