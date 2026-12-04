import type { Lesson } from "../../types";

/** Week 92, Day 2 (CURRICULUM §6): if, only if, as long as for scheme conditions — You can claim only if you are admitted for at least a day. */
export const day: Lesson = {
  id: "insurance-only-if-admitted",
  kind: "lesson",
  title: { en: "Only If You Are Admitted", te: "అడ్మిట్ అయితేనే" },
  subtitle: "only if, as long as, unless",
  summary: {
    en: "Learn to talk about a scheme's rules: You can claim only if you are admitted for at least a day. The card works as long as the hospital is on the list.",
    te: "పథకం షరతుల గురించి అడగడం, చెప్పడం నేర్చుకుందాం: You can claim only if you are admitted for at least a day. The card works as long as the hospital is on the list.",
  },
  seo: {
    title: "Only If and As Long As for Scheme Rules in English for Telugu Speakers",
    description:
      "Say You can claim only if you are admitted, and The card works as long as the hospital is on the list. Simple lessons for Telugu speakers.",
  },
  pattern: [
    { text: "You", role: "who" },
    { text: "can claim", role: "action" },
    { text: "only if", role: "when" },
    { text: "you are admitted.", role: "what" },
  ],
  core: [
    { en: "You can claim only if you are admitted for at least a day.", te: "కనీసం ఒక రోజు అడ్మిట్ అయితేనే claim చేయొచ్చు.", extra: ["admit"] },
    { en: "The card works as long as the hospital is on the list.", te: "ఆసుపత్రి list లో ఉంటే చాలు, card పనిచేస్తుంది.", extra: ["work"] },
    { en: "Do I have to stay in the hospital to claim?", te: "claim చేయాలంటే ఆసుపత్రిలో ఉండాలా?", extra: ["Am"] },
    { en: "If you are not admitted, you have to pay for the tests.", te: "అడ్మిట్ అవ్వకపోతే, tests కి మీరే డబ్బు కట్టాలి.", extra: ["will"] },
    { en: "The scheme covers only the treatments on its list.", te: "పథకం తన list లో ఉన్న treatments కి మాత్రమే వర్తిస్తుంది.", extra: ["cover"] },
    { en: "Who is eligible for the Aarogyasri scheme?", te: "ఆరోగ్యశ్రీ పథకానికి ఎవరు అర్హులు?", extra: ["does"] },
    { en: "You can't get free treatment unless you show the card.", te: "card చూపించకపోతే free treatment రాదు.", extra: ["don't"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Ask someone one question about a health scheme. Use only if: Is it free only if …?",
    te: "ఆరోగ్య పథకం గురించి ఎవరినైనా ఒక ప్రశ్న అడగండి. only if వాడండి: Is it free only if …?",
  },
  words: [
    { en: "only if", te: "… అయితేనే" },
    { en: "eligible", te: "అర్హులు, అర్హత ఉన్న" },
    { en: "Aarogyamitra", te: "ఆరోగ్యమిత్ర, ఆసుపత్రిలో పథకం పనులు చూసేవారు" },
    { en: "free treatment", te: "ఉచిత వైద్యం" },
    { en: "Aarogyasri card", te: "ఆరోగ్యశ్రీ కార్డు" },
  ],
  grammar: ["conditionals", "should-must-have-to", "passive-voice"],
  topics: ["health", "offices", "doctor"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Only if: this, and no other way", te: "Only if: ఇది అయితేనే" },
      body: {
        en: "Telugu adds -తేనే: అడ్మిట్ అయితేనే. English puts only if before the condition. After if, only if and as long as, use the present, not will.",
        te: "తెలుగులో 'అయితేనే' అంటాం; ఇంగ్లీష్‌లో షరతు ముందు only if పెడతారు. if, only if, as long as తర్వాత present వాడాలి, will రాదు.",
      },
      bridge: {
        te: ["అడ్మిట్ అయితేనే", "claim చేయొచ్చు"],
        en: [
          { text: "You", role: "who" },
          { text: "can claim", role: "action" },
          { text: "only if", role: "when" },
          { text: "you are admitted.", role: "what" },
        ],
      },
      examples: [
        { en: "You can claim only if you are admitted for at least a day.", te: "కనీసం ఒక రోజు అడ్మిట్ అయితేనే claim చేయొచ్చు." },
        { en: "The card works as long as the hospital is on the list.", te: "ఆసుపత్రి list లో ఉంటే చాలు, card పనిచేస్తుంది." },
        { en: "If you are not admitted, you have to pay for the tests.", te: "అడ్మిట్ అవ్వకపోతే, tests కి మీరే డబ్బు కట్టాలి." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "if, only if, as long as, unless", te: "if, only if, as long as, unless ఎప్పుడు?" },
      items: [
        {
          form: "if",
          useFor: { en: "A plain condition.", te: "మామూలు షరతు." },
          example: { en: "If you are not admitted, you have to pay for the tests.", te: "అడ్మిట్ అవ్వకపోతే, tests కి మీరే డబ్బు కట్టాలి." },
        },
        {
          form: "only if",
          useFor: { en: "This condition, and no other way.", te: "ఈ షరతు తప్ప వేరే దారి లేదు." },
          example: { en: "You can claim only if you are admitted for at least a day.", te: "కనీసం ఒక రోజు అడ్మిట్ అయితేనే claim చేయొచ్చు." },
        },
        {
          form: "as long as",
          useFor: { en: "Yes, while this stays true.", te: "ఇది నిజంగా ఉన్నంత వరకు, సరే." },
          example: { en: "The card works as long as the hospital is on the list.", te: "ఆసుపత్రి list లో ఉంటే చాలు, card పనిచేస్తుంది." },
        },
        {
          form: "unless",
          useFor: { en: "If not; the not is already inside it.", te: "'… కాకపోతే'; not అర్థం దీనిలోనే ఉంది." },
          example: { en: "You can't get free treatment unless you show the card.", te: "card చూపించకపోతే free treatment రాదు." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "he-she-s",
      wrong: "The card work as long as the hospital is on the list.",
      right: "The card works as long as the hospital is on the list.",
      why: {
        en: "One card is like it, so the verb takes s, even at the start of a long sentence.",
        te: "ఒక్క card (it లాగా), అందుకే verb కి s; పెద్ద వాక్యం మొదట్లో కూడా.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      wrong: "You can't get free treatment unless you don't show the card.",
      right: "You can't get free treatment unless you show the card.",
      why: {
        en: "Unless already means if not, so a second not turns the meaning around.",
        te: "unless అంటేనే 'కాకపోతే'; ఇంకో not చేరిస్తే అర్థం తిరగబడుతుంది.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "question",
      prompt: {
        en: "You want to know who can use the Aarogyasri scheme. Ask the Aarogyamitra.",
        te: "ఆరోగ్యశ్రీ పథకం ఎవరు వాడుకోవచ్చో మీకు తెలుసుకోవాలి. ఆరోగ్యమిత్ర గారిని అడగండి.",
      },
      options: ["Who is eligible for the scheme?", "Who eligible for the scheme?", "Who does eligible for the scheme?"],
      answer: 0,
      why: {
        en: "Eligible is not a verb, so the question needs is, not does; Telugu needs no word for is.",
        te: "eligible verb కాదు, అందుకే does కాదు is కావాలి; తెలుగులో is లాంటి పదం అక్కర్లేదు.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "The scheme pays ___ the hospital is on its list.",
      te: "ఆసుపత్రి పథకం list లో ఉంటేనే పథకం డబ్బు కడుతుంది.",
      options: ["only if", "unless", "in case"],
      answer: 0,
      why: {
        en: "Only if gives the one condition; unless means if not, and in case is for getting ready.",
        te: "only if ఒకే షరతు చెప్తుంది; unless అంటే 'కాకపోతే', in case ముందు జాగ్రత్తకి.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "negative-answer",
      prompt: {
        en: "The Aarogyamitra asks: You don't have your Aarogyasri card with you, do you? You left it at home.",
        te: "ఆరోగ్యమిత్ర గారు You don't have your Aarogyasri card with you, do you? అని అడిగారు. card ఇంట్లో మర్చిపోయారు.",
      },
      options: ["No, I don't. It's at home.", "Yes, I don't. It's at home.", "No, I do. It's at home."],
      answer: 0,
      why: {
        en: "The card is not with you, so start with No; Telugu అవును agrees with the question and leads to Yes.",
        te: "card మీ దగ్గర లేదు, అందుకే No తో మొదలుపెట్టాలి; తెలుగు 'అవును' ప్రశ్నతో ఒప్పుకుంటుంది, అందుకే Yes అనేస్తాం.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "plural",
      sentence: "You have to stay in the hospital for two day.",
      wrongIndex: 9,
      fix: "You have to stay in the hospital for two days.",
      why: {
        en: "After a number above one, the word takes s, just like రోజులు in Telugu.",
        te: "ఒకటి కంటే ఎక్కువ అయితే పదానికి s కావాలి, తెలుగులో 'రోజులు' లాగానే.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "article",
      situation: {
        en: "Your neighbour Sarala asks if her Aarogyasri card works at a private hospital. Tell her yes, if that hospital is on the list.",
        te: "ఆరోగ్యశ్రీ card ప్రైవేట్ ఆసుపత్రిలో పనిచేస్తుందా అని పక్కింటి సరళ గారు అడిగారు. ఆ ఆసుపత్రి list లో ఉంటే పనిచేస్తుందని చెప్పండి.",
      },
      expected: ["Yes, as long as the hospital is on the list.", "Yes, if the hospital is on the list.", "Yes, only if the hospital is on the list."],
      options: ["Yes, as long as the hospital is on the list.", "Yes, as long as the hospital will be on the list.", "Yes, as long as hospital is on the list."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "question",
      situation: {
        en: "You were in the hospital for a few hours only, and went home the same day. Ask the Aarogyamitra if you can still claim.",
        te: "మీరు కొన్ని గంటలే ఆసుపత్రిలో ఉండి, అదే రోజు ఇంటికి వెళ్ళారు. ఇంకా claim చేయొచ్చా అని ఆరోగ్యమిత్ర గారిని అడగండి.",
      },
      expected: ["Can I still claim?", "Can I still claim, please?", "Can I claim if I wasn't admitted?"],
      options: ["Can I still claim?", "Do I can still claim?", "Can I still claiming?"],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Asking the Aarogyamitra", te: "ఆరోగ్యమిత్రని అడగడం" },
    scene: {
      en: "Your doctor says you need a small operation. You go to the Aarogyamitra desk at the hospital with your Aarogyasri card.",
      te: "మీకు ఒక చిన్న operation కావాలని doctor చెప్పారు. ఆరోగ్యశ్రీ card తీసుకుని ఆసుపత్రిలోని ఆరోగ్యమిత్ర desk కి వెళ్ళారు.",
    },
    partner: { en: "Srinivas (the Aarogyamitra)", te: "శ్రీనివాస్ (ఆరోగ్యమిత్ర)" },
    voice: "b",
    skills: [
      { id: "conditions", label: { en: "Asking about conditions", te: "షరతుల గురించి అడగడం" } },
      { id: "polite", label: { en: "Speaking politely", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Good morning. I'm Srinivas, the Aarogyamitra here. How can I help you?",
        te: "నమస్కారం. నేను శ్రీనివాస్, ఇక్కడ ఆరోగ్యమిత్రని. మీకు ఏం కావాలి?",
        hint: { en: "Greet him, and say what the doctor told you.", te: "నమస్కారం చెప్పి, doctor మీకు ఏం చెప్పారో చెప్పండి." },
        replies: [
          { say: "Good morning. The doctor says I need an operation.", good: true, skill: "polite" },
          { say: "Good morning. Doctor says I need operation.", good: false, skill: "polite", fixIt: "article" },
        ],
      },
      {
        partner: "I see. Do you have your Aarogyasri card with you?",
        te: "అలాగా. మీ ఆరోగ్యశ్రీ card మీ దగ్గర ఉందా?",
        hint: { en: "Say yes, give it to him, and ask if the operation will be free.", te: "అవును అని చెప్పి card ఇచ్చి, operation ఉచితంగా అవుతుందా అని అడగండి." },
        replies: [
          { say: "Yes, here it is. Will the operation be free?", good: true, skill: "conditions" },
          { say: "Yes, here it is. Will be the operation free?", good: false, skill: "conditions", fixIt: "question" },
        ],
      },
      {
        partner: "Yes, it's free, as long as you are admitted here. But only listed operations are covered.",
        te: "అవునండి, ఇక్కడ అడ్మిట్ అయితే చాలు, ఉచితమే. కానీ list లో ఉన్న operation లే కవర్ అవుతాయి.",
        hint: { en: "Check that your own operation is one of them.", te: "మీ operation కూడా వాటిలో ఉందో లేదో కనుక్కోండి." },
        replies: [
          { say: "Could you check if my operation is on the list?", good: true, skill: "conditions" },
          { say: "Is my operation on the list?", good: true, skill: "conditions" },
          {
            say: "Just tell me it's free. I don't want all these rules.",
            good: false,
            skill: "polite",
            react: { en: "I understand. But I must check the list first, for your own good.", te: "అర్థమైందండీ. కానీ మీ మంచి కోసమే, ముందు list చూడాలి." },
          },
        ],
      },
      {
        partner: "Yes, it's on the list. Please bring this form back tomorrow with your Aadhaar.",
        te: "అవునండి, list లో ఉంది. రేపు ఈ form ని మీ ఆధార్‌తో పాటు తీసుకురండి.",
        hint: { en: "Say you will, and thank him.", te: "అలాగే అని చెప్పి, ఆయనకి థాంక్స్ చెప్పండి." },
        replies: [
          { say: "Sure, I'll bring it tomorrow. Thank you very much.", good: true, skill: "polite" },
          { say: "Sure, I'll bring it on tomorrow. Thank you very much.", good: false, skill: "polite", fixIt: "preposition" },
        ],
      },
    ],
  },
};
