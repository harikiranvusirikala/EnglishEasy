import type { Lesson } from "../../types";

/** Week 92, Day 5 (CURRICULUM §6): following up a claim with the passive and reported speech — My claim was rejected because one bill was missing. */
export const day: Lesson = {
  id: "insurance-claim-was-rejected",
  kind: "lesson",
  title: { en: "My Claim Was Rejected", te: "క్లెయిమ్ రిజెక్ట్ అయింది" },
  subtitle: "was rejected, the letter said …",
  summary: {
    en: "Learn to follow up a claim on the phone: My claim was rejected because one bill was missing. Could you tell me exactly what I need to send again?",
    te: "claim గురించి ఫోన్‌లో కనుక్కోవడం నేర్చుకుందాం: My claim was rejected because one bill was missing. Could you tell me exactly what I need to send again?",
  },
  seo: {
    title: "Following Up a Rejected Insurance Claim in English for Telugu Speakers",
    description:
      "Say My claim was rejected because one bill was missing, and ask politely what to send again. Simple lessons for Telugu speakers.",
  },
  pattern: [
    { text: "My claim", role: "who" },
    { text: "was rejected", role: "action" },
    { text: "because one bill was missing.", role: "what" },
  ],
  core: [
    { en: "My claim was rejected because one bill was missing.", te: "ఒక bill లేకపోవడం వల్ల నా claim రిజెక్ట్ అయింది.", extra: ["reject"] },
    { en: "Could you tell me exactly what I need to send again?", te: "మళ్ళీ ఏం పంపాలో సరిగ్గా చెప్తారా?", extra: ["do"] },
    { en: "Why was my claim rejected?", te: "నా claim ఎందుకు రిజెక్ట్ అయింది?", extra: ["did"] },
    { en: "The letter said the discharge summary wasn't signed.", te: "discharge summary మీద సంతకం లేదని letter లో ఉంది.", extra: ["isn't"] },
    { en: "I'll send the missing bill by Friday.", te: "లేని bill ని శుక్రవారం లోపు పంపిస్తాను.", extra: ["until"] },
    { en: "The agent told me the claim would be checked again.", te: "claim ని మళ్ళీ చూస్తారని agent నాకు చెప్పారు.", extra: ["will"] },
    { en: "What's the deadline to resubmit the papers?", te: "పేపర్లు మళ్ళీ పంపడానికి చివరి తేదీ ఏంటి?", extra: ["resubmitting"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Find one official letter or bill at home and say in English what it said: The letter said …",
    te: "ఇంట్లో ఉన్న ఏదైనా official letter గానీ bill గానీ తీసి, దాంట్లో ఏం ఉందో ఇంగ్లీష్‌లో చెప్పండి: The letter said …",
  },
  words: [
    { en: "claim number", te: "క్లెయిమ్ నంబర్" },
    { en: "rejection letter", te: "claim రిజెక్ట్ చేశామని పంపే లెటర్" },
    { en: "resubmit", te: "మళ్ళీ పంపడం, మళ్ళీ ఇవ్వడం" },
    { en: "claims desk", te: "claims చూసే విభాగం, claims desk" },
    { en: "follow up", te: "ఏమైందో మళ్ళీ కనుక్కోవడం" },
  ],
  grammar: ["passive-voice", "reported-speech", "indirect-tag-questions"],
  topics: ["health", "phone", "offices"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Was rejected, and what the letter said", te: "రిజెక్ట్ అయింది, letter లో ఏముంది" },
      body: {
        en: "When what happened matters more than who did it, use was and the done form: My claim was rejected. To pass on what a letter said, move is back to was.",
        te: "ఎవరు చేశారో కంటే ఏం జరిగిందో ముఖ్యమైతే was + rejected లాంటి form. letter లో ఉన్నది చెప్పేటప్పుడు is ని was చేయండి.",
      },
      bridge: {
        te: ["ఒక bill లేకపోవడం వల్ల", "నా claim", "రిజెక్ట్ అయింది"],
        en: [
          { text: "My claim", role: "who" },
          { text: "was rejected", role: "action" },
          { text: "because one bill was missing.", role: "what" },
        ],
      },
      examples: [
        { en: "My claim was rejected because one bill was missing.", te: "ఒక bill లేకపోవడం వల్ల నా claim రిజెక్ట్ అయింది." },
        { en: "The letter said the discharge summary wasn't signed.", te: "discharge summary మీద సంతకం లేదని letter లో ఉంది." },
        { en: "The agent told me the claim would be checked again.", te: "claim ని మళ్ళీ చూస్తారని agent నాకు చెప్పారు." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "On the phone about a claim", te: "claim గురించి ఫోన్‌లో" },
      items: [
        {
          form: "Why was my claim rejected?",
          useFor: { en: "To ask the reason.", te: "కారణం అడగడానికి." },
          example: { en: "Why was my claim rejected?", te: "నా claim ఎందుకు రిజెక్ట్ అయింది?" },
        },
        {
          form: "The letter said …",
          useFor: { en: "To pass on what the letter says.", te: "letter లో ఉన్నది చెప్పడానికి." },
          example: { en: "The letter said the discharge summary wasn't signed.", te: "discharge summary మీద సంతకం లేదని letter లో ఉంది." },
        },
        {
          form: "Could you tell me what …?",
          useFor: { en: "To ask politely; no do after what.", te: "మర్యాదగా అడగడానికి; what తర్వాత do రాదు." },
          example: { en: "Could you tell me exactly what I need to send again?", te: "మళ్ళీ ఏం పంపాలో సరిగ్గా చెప్తారా?" },
        },
        {
          form: "I'll send … by …",
          useFor: { en: "To promise a last day.", te: "ఏ రోజు లోపు పంపుతారో మాటివ్వడానికి." },
          example: { en: "I'll send the missing bill by Friday.", te: "లేని bill ని శుక్రవారం లోపు పంపిస్తాను." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "question",
      wrong: "Could you tell me what do I need to send again?",
      right: "Could you tell me what I need to send again?",
      why: {
        en: "After Could you tell me, the question part keeps the plain order: what I need, with no do.",
        te: "Could you tell me తర్వాత ప్రశ్న భాగం మామూలు క్రమంలో ఉంటుంది: what I need, do రాదు.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "preposition",
      wrong: "I'll send the missing bill until Friday.",
      right: "I'll send the missing bill by Friday.",
      why: {
        en: "For a last day, use by; until is for something that goes on, like waiting.",
        te: "చివరి రోజుకి by వాడాలి; until ఆగకుండా జరిగేదానికి, ఎదురుచూడటం లాంటిదానికి.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "question",
      prompt: {
        en: "You are on the phone with the insurance company. Ask the reason for the rejection.",
        te: "మీరు insurance company తో ఫోన్‌లో మాట్లాడుతున్నారు. ఎందుకు రిజెక్ట్ చేశారో కారణం అడగండి.",
      },
      options: ["Why was my claim rejected?", "Why my claim was rejected?", "Why did my claim rejected?"],
      answer: 0,
      why: {
        en: "In a why question, was comes before my claim; Telugu keeps the plain order.",
        te: "why ప్రశ్నలో my claim ముందు was రావాలి; తెలుగులో మామూలు క్రమమే ఉంటుంది.",
      },
    },
    {
      id: "p2",
      type: "passage",
      kind: "letter",
      heading: "Suraksha Health Insurance, Claims Department",
      lines: [
        "Dear Policyholder,",
        "Your claim for treatment at Lotus Hospital, Guntur, has been rejected.",
        "The pharmacy bill dated 14 March was not sent with your claim.",
        "The discharge summary was also not signed by the doctor.",
        "You may resubmit these two documents by 30 April.",
        "Please write your claim number on every page.",
        "Your claim will be checked again when we receive them.",
        "For any questions, please call our helpline.",
        "Claims Department, Suraksha Health Insurance",
      ],
      questions: [
        {
          prompt: { en: "Why was the claim rejected?", te: "claim ఎందుకు రిజెక్ట్ అయింది?" },
          options: ["A bill and a signature were missing", "Lotus Hospital is not a network hospital", "The policy had ended"],
          answer: 0,
          why: {
            en: "The third and fourth lines name one bill that was not sent and a summary with no signature.",
            te: "మూడో, నాలుగో లైన్లలో పంపని ఒక bill, సంతకం లేని summary గురించి ఉంది.",
          },
        },
        {
          prompt: { en: "By when should the papers be sent again?", te: "పేపర్లు మళ్ళీ ఎప్పటి లోపు పంపాలి?" },
          options: ["By 30 April", "By 14 March", "Within a week"],
          answer: 0,
          why: {
            en: "The fifth line gives the deadline for the two documents.",
            te: "ఐదో లైన్‌లో ఆ రెండు పేపర్లకి చివరి తేదీ ఉంది.",
          },
        },
        {
          prompt: { en: "What must you write on every page?", te: "ప్రతి పేజీ మీద ఏం రాయాలి?" },
          options: ["The claim number", "The hospital's name", "The doctor's phone number"],
          answer: 0,
          why: {
            en: "The sixth line asks for this number so the papers reach the right file.",
            te: "పేపర్లు సరైన file కి చేరాలని ఆరో లైన్ ఈ number అడుగుతోంది.",
          },
        },
      ],
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "article",
      prompt: {
        en: "The agent asks what is wrong. Tell him the doctor did not sign the discharge summary.",
        te: "ఏం తప్పు జరిగిందని agent గారు అడిగారు. doctor discharge summary మీద సంతకం చేయలేదని చెప్పండి.",
      },
      options: ["The doctor didn't sign the discharge summary.", "Doctor didn't sign discharge summary.", "The doctor didn't signed the discharge summary."],
      answer: 0,
      why: {
        en: "A doctor and a summary both of you know take the, and after didn't the verb stays plain.",
        te: "ఇద్దరికీ తెలిసిన doctor, summary కాబట్టి the కావాలి; didn't తర్వాత verb మామూలు form లోనే ఉంటుంది.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "he-she-s",
      sentence: "The agent say the claim will be checked again.",
      wrongIndex: 2,
      fix: "The agent says the claim will be checked again.",
      why: {
        en: "One agent is like he or she, so say takes s.",
        te: "ఒక్క agent (ఆయన లేదా ఆవిడ), అందుకే say కి s.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "negative-answer",
      situation: {
        en: "The agent asks: You didn't get our letter, did you? You did get it last week.",
        te: "agent గారు You didn't get our letter, did you? అని అడిగారు. మీకు పోయిన వారమే వచ్చింది.",
      },
      expected: ["Yes, I did. It came last week.", "Yes, I did.", "Yes, I got it last week."],
      options: ["Yes, I did. It came last week.", "No, I did. It came last week.", "Yes, I didn't. It came last week."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "plural",
      situation: {
        en: "The agent asks how many bills you sent with your claim. You sent eight.",
        te: "claim తో ఎన్ని bills పంపారని agent గారు అడిగారు. మీరు ఎనిమిది పంపారు.",
      },
      expected: ["I sent eight bills.", "Eight bills.", "I sent eight bills with the claim."],
      options: ["I sent eight bills.", "I sent eight bill.", "I sended eight bills."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Following up a rejected claim", te: "రిజెక్ట్ అయిన claim గురించి కనుక్కోవడం" },
    scene: {
      en: "A rejection letter came for your claim. You call the claims desk with the letter in your hand.",
      te: "మీ claim రిజెక్ట్ అయిందని letter వచ్చింది. ఆ letter చేతిలో పట్టుకుని claims desk కి ఫోన్ చేశారు.",
    },
    partner: { en: "Mohan (claims desk)", te: "మోహన్ (claims desk)" },
    voice: "b",
    skills: [
      { id: "claim", label: { en: "Following up a claim", te: "claim గురించి కనుక్కోవడం" } },
      { id: "polite", label: { en: "Staying polite", te: "మర్యాదగా ఉండటం" } },
    ],
    turns: [
      {
        partner: "Good afternoon, claims desk. Mohan speaking. How can I help you?",
        te: "గుడ్ ఆఫ్టర్‌నూన్, claims desk. నేను మోహన్. మీకు ఏం సహాయం కావాలి?",
        hint: { en: "Greet him, and say why you are calling.", te: "నమస్కారం చెప్పి, ఎందుకు ఫోన్ చేశారో చెప్పండి." },
        replies: [
          { say: "Good afternoon. I'm calling to follow up on my claim. It was rejected.", good: true, skill: "claim" },
          { say: "Good afternoon. I'm calling to follow up on my claim. It rejected.", good: false, skill: "claim" },
        ],
      },
      {
        partner: "I'm sorry to hear that. May I have your claim number, please?",
        te: "అయ్యో, sorry అండీ. మీ claim number చెప్తారా?",
        hint: { en: "Read him the number from the top of your letter.", te: "letter పైన ఉన్న number ఆయనకి చదివి చెప్పండి." },
        replies: [
          { say: "Yes. It's C L five eight two four.", good: true, skill: "claim" },
          {
            say: "Why do you need it? Just check my name.",
            good: false,
            skill: "polite",
            react: { en: "Many people have the same name. The number helps me find yours quickly.", te: "చాలా మందికి ఒకే పేరు ఉంటుందండీ. number ఉంటే మీది త్వరగా దొరుకుతుంది." },
          },
        ],
      },
      {
        partner: "Thank you. One pharmacy bill was missing, and the summary wasn't signed.",
        te: "థాంక్యూ. ఒక pharmacy bill లేదు, summary మీద సంతకం లేదు.",
        hint: { en: "Ask him politely for the full list of what to send.", te: "ఏం పంపాలో పూర్తిగా చెప్పమని మర్యాదగా అడగండి." },
        replies: [
          { say: "Could you tell me exactly what I need to send again?", good: true, skill: "claim" },
          { say: "Could you tell me exactly what do I need to send again?", good: false, skill: "claim", fixIt: "question" },
        ],
      },
      {
        partner: "The pharmacy bill and a signed discharge summary. The deadline is the thirtieth.",
        te: "pharmacy bill, సంతకం ఉన్న discharge summary. చివరి తేదీ ముప్పయ్యో తారీఖు.",
        hint: { en: "Say when you will resubmit them, and thank him.", te: "వాటిని ఎప్పటి లోపు మళ్ళీ పంపుతారో చెప్పి, థాంక్స్ చెప్పండి." },
        replies: [
          { say: "I'll resubmit them by Monday. Thank you for your help.", good: true, skill: "polite" },
          { say: "I'll resubmit them until Monday. Thank you for your help.", good: false, skill: "polite", fixIt: "preposition" },
        ],
      },
    ],
  },
};
