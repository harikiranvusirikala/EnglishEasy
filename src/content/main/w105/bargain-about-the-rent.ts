import type { Lesson } from "../../types";

/** Week 105, Day 3 (CURRICULUM §6): negotiating rent — Ten per cent is a big increase. Could we agree on five? I've always paid on time. */
export const day: Lesson = {
  id: "bargain-about-the-rent",
  kind: "lesson",
  title: { en: "About the Rent", te: "అద్దె గురించి" },
  subtitle: "asking for a smaller increase, with a reason",
  summary: {
    en: "Talk to your house owner about the rent: Ten per cent is a big increase. Could we agree on five? I've always paid on time.",
    te: "అద్దె గురించి మీ ఇంటి ఓనర్‌తో మాట్లాడండి: Ten per cent is a big increase. Could we agree on five? I've always paid on time.",
  },
  seo: {
    title: "Talking About a Rent Increase in English for Telugu Speakers",
    description:
      "Ask your house owner for a smaller rent increase: Could we agree on five per cent? I've always paid on time. Simple lessons for Telugu speakers.",
  },
  pattern: [
    { text: "Could we", role: "who" },
    { text: "agree", role: "action" },
    { text: "on five per cent?", role: "what" },
  ],
  core: [
    { en: "Ten per cent is a big increase.", te: "పది శాతం అంటే చాలా ఎక్కువ పెంపు.", extra: ["much"] },
    { en: "Could we agree on five per cent?", te: "ఐదు శాతానికి ఒప్పుకుందామా?", extra: ["for"] },
    { en: "I've always paid the rent on time.", te: "నేను ఎప్పుడూ అద్దె టైమ్‌కే కట్టాను.", extra: ["pay"] },
    { en: "I hope you'll consider it.", te: "మీరు దీని గురించి ఆలోచిస్తారని అనుకుంటున్నాను.", extra: ["considering"] },
    { en: "I've lived here for six years.", te: "నేను ఇక్కడ ఆరేళ్ళుగా ఉంటున్నాను.", extra: ["since"] },
    { en: "Could we keep the advance at three months instead of six?", te: "advance ఆరు నెలలు కాకుండా మూడు నెలలే పెడదామా?", extra: ["month"] },
    { en: "If the maintenance stays the same, I can accept a small increase.", te: "maintenance అంతే ఉంటే, కొంచెం పెంపుకి ఒప్పుకోగలను.", extra: ["stay"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Say aloud how long you have lived in your home: I've lived here for … years. Then say one good reason a house owner would like.",
    te: "మీరు మీ ఇంట్లో ఎన్నేళ్ళుగా ఉంటున్నారో గట్టిగా చెప్పండి: I've lived here for … years. తర్వాత ఇంటి ఓనర్‌కి నచ్చే ఒక మంచి కారణం చెప్పండి.",
  },
  words: [
    { en: "rent increase", te: "అద్దె పెంపు" },
    { en: "good tenant", te: "మంచి అద్దెదారు" },
    { en: "house owner", te: "ఇంటి ఓనర్, ఇంటి యజమాని" },
    { en: "landlord", te: "ఇంటి యజమాని, landlord" },
    { en: "consider", te: "ఆలోచించడం, పరిశీలించడం" },
  ],
  grammar: ["politeness-softening", "present-perfect", "big-numbers"],
  topics: ["home", "money", "neighbours"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Ask for less, and give a reason", te: "తక్కువ అడగండి, కారణం చెప్పండి" },
      body: {
        en: "Say the increase is big, and suggest a smaller number with Could we. Then give a good reason, like paying on time.",
        te: "పెంపు ఎక్కువ అని చెప్పి, Could we తో తక్కువ సంఖ్య సూచించండి; టైమ్‌కి కట్టడం లాంటి మంచి కారణం చెప్పండి.",
      },
      bridge: {
        te: ["ఐదు శాతానికి", "ఒప్పుకుందామా?"],
        en: [
          { text: "Could we", role: "who" },
          { text: "agree", role: "action" },
          { text: "on five per cent?", role: "what" },
        ],
      },
      examples: [
        { en: "Ten per cent is a big increase.", te: "పది శాతం అంటే చాలా ఎక్కువ పెంపు." },
        { en: "Could we agree on five per cent?", te: "ఐదు శాతానికి ఒప్పుకుందామా?" },
        { en: "I've always paid the rent on time.", te: "నేను ఎప్పుడూ అద్దె టైమ్‌కే కట్టాను." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "A rent talk, step by step", te: "అద్దె మాట, మెట్టు మెట్టుగా" },
      items: [
        {
          form: "… is a big increase.",
          useFor: { en: "Say the problem kindly.", te: "సమస్యని మర్యాదగా చెప్పండి." },
          example: { en: "Ten per cent is a big increase.", te: "పది శాతం అంటే చాలా ఎక్కువ పెంపు." },
        },
        {
          form: "Could we agree on …?",
          useFor: { en: "Suggest your own number.", te: "మీ సంఖ్య సూచించండి." },
          example: { en: "Could we agree on five per cent?", te: "ఐదు శాతానికి ఒప్పుకుందామా?" },
        },
        {
          form: "I've lived here … / I've always …",
          useFor: { en: "Give your reason from the past till now.", te: "అప్పటినుంచి ఇప్పటిదాకా ఉన్న మీ కారణం చెప్పండి." },
          example: { en: "I've lived here for six years.", te: "నేను ఇక్కడ ఆరేళ్ళుగా ఉంటున్నాను." },
        },
        {
          form: "I hope you'll consider it.",
          useFor: { en: "End softly; leave the choice to them.", te: "మెత్తగా ముగించండి; నిర్ణయం వాళ్ళకే వదలండి." },
          example: { en: "I hope you'll consider it.", te: "మీరు దీని గురించి ఆలోచిస్తారని అనుకుంటున్నాను." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "duration",
      wrong: "I am living here for six years.",
      right: "I have lived here for six years.",
      why: {
        en: "A time that began in the past and still goes on takes have lived. Telugu ఉంటున్నాను sounds like am living.",
        te: "గతంలో మొదలై ఇంకా జరుగుతున్నదానికి have lived; తెలుగు 'ఉంటున్నాను' వల్ల am living అనేస్తాం.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "he-she-s",
      wrong: "The house owner want ten per cent more.",
      right: "The house owner wants ten per cent more.",
      why: {
        en: "The house owner is one person, like he or she, so the verb needs s at the end.",
        te: "ఇంటి ఓనర్ ఒక్కరే, he లేదా she లాగా, అందుకే verb చివర s కావాలి.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "Your house owner wants a ten per cent increase. Which reply is polite and clear?",
        te: "మీ ఇంటి ఓనర్ పది శాతం పెంచాలనుకుంటున్నారు. ఏ జవాబు మర్యాదగా, స్పష్టంగా ఉంది?",
      },
      options: [
        "Ten per cent is a big increase. Could we agree on five?",
        "Ten per cent? Are you mad? I won't pay that.",
        "Okay, okay. Whatever you say.",
      ],
      answer: 0,
      why: {
        en: "Name the problem, then suggest your own number; that keeps the talk friendly and still open.",
        te: "ముందు సమస్య చెప్పి, తర్వాత మీ సంఖ్య సూచించండి; అలా మాట స్నేహంగా, ఇంకా తెరిచే ఉంటుంది.",
      },
    },
    {
      id: "p2",
      type: "readIt",
      kind: "label",
      heading: "Rental Agreement",
      lines: [
        "Clause 3: Rent and advance",
        "Rent 12,000 per month, advance three months.",
        "Rent is paid by the fifth of every month.",
        "Maintenance 1,000 per month is paid separately.",
      ],
      prompt: { en: "How much advance does the tenant pay?", te: "అద్దెకుండేవాళ్ళు ఎంత advance కట్టాలి?" },
      options: ["36,000 rupees", "12,000 rupees", "3,000 rupees"],
      answer: 0,
      why: {
        en: "Three months of advance at 12,000 a month comes to thirty-six thousand in all.",
        te: "నెలకి 12,000 చొప్పున మూడు నెలల advance అంటే మొత్తం 36,000.",
      },
      say: "Rent 12,000 per month, advance three months.",
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "plural",
      prompt: {
        en: "The owner asks for six months' advance. You want to give three. Which is right?",
        te: "ఓనర్ ఆరు నెలల advance అడుగుతున్నారు. మీరు మూడు నెలలదే ఇవ్వాలనుకుంటున్నారు. ఏది సరైనది?",
      },
      options: [
        "Could we keep the advance at three months?",
        "Could we keep the advance at three month?",
        "We are keeping the advance at three months.",
      ],
      answer: 0,
      why: {
        en: "After a number above one, the noun takes s; asking with Could we keeps it polite, not a decision.",
        te: "ఒకటి కంటే ఎక్కువ సంఖ్య తర్వాత s కావాలి; Could we అని అడిగితే మర్యాదగా ఉంటుంది, మీరే నిర్ణయించినట్టు ఉండదు.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "duration",
      sentence: "I live in this house since two thousand eighteen.",
      wrongIndex: 1,
      fix: "I have lived in this house since two thousand eighteen.",
      why: {
        en: "Since a past year needs have plus the past form, because the living started then and still goes on.",
        te: "since తో గత సంవత్సరం చెప్తే have + past form కావాలి; అప్పుడు మొదలై ఇప్పటికీ ఉంటున్నారు కాబట్టి.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "duration",
      situation: {
        en: "The house owner asks how long you have lived here. It is six years.",
        te: "మీరు ఇక్కడ ఎన్నేళ్ళుగా ఉంటున్నారని ఇంటి ఓనర్ అడిగారు. ఆరేళ్ళు.",
      },
      expected: ["I've lived here for six years.", "I have lived here for six years.", "For six years."],
      options: ["I've lived here for six years.", "I am living here for six years.", "I've lived here since six years."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "plural",
      situation: {
        en: "The owner wants six months' advance. Ask kindly to make it three.",
        te: "ఓనర్ ఆరు నెలల advance అడుగుతున్నారు. మూడు నెలలు చేయమని మర్యాదగా అడగండి.",
      },
      expected: [
        "Could we keep the advance at three months?",
        "Could we make it three months' advance?",
        "Could the advance be three months instead?",
      ],
      options: [
        "Could we keep the advance at three months?",
        "Advance three months only. Take it or leave it.",
        "Could we keep the advance at three month?",
      ],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "A talk about the rent", te: "అద్దె గురించి మాట" },
    scene: {
      en: "Your house owner, Mr Srinivas, comes to your door one evening. He wants to talk about the rent.",
      te: "ఒక సాయంత్రం మీ ఇంటి ఓనర్ శ్రీనివాస్ గారు మీ దగ్గరికి వచ్చారు. అద్దె గురించి మాట్లాడాలనుకుంటున్నారు.",
    },
    partner: { en: "Mr Srinivas (the house owner)", te: "శ్రీనివాస్ గారు (ఇంటి ఓనర్)" },
    voice: "b",
    skills: [
      { id: "rent", label: { en: "Asking for a smaller increase", te: "తక్కువ పెంపు అడగడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Good evening. From next month, the rent will be ten per cent more.",
        te: "గుడ్ ఈవెనింగ్. వచ్చే నెల నుంచి అద్దె పది శాతం పెరుగుతుంది.",
        hint: { en: "Greet him, and say kindly that ten per cent is a lot.", te: "నమస్కారం చెప్పి, పది శాతం చాలా ఎక్కువ అని మర్యాదగా చెప్పండి." },
        replies: [
          { say: "Good evening, sir. Ten per cent is a big increase.", good: true, skill: "rent" },
          { say: "Good evening, sir. Ten per cent is very big increase.", good: false, skill: "rent", fixIt: "article" },
        ],
      },
      {
        partner: "I know, but everything costs more now: water, repairs, taxes.",
        te: "తెలుసు, కానీ ఇప్పుడు అన్నీ ఖరీదయ్యాయి: నీళ్ళు, రిపేర్లు, పన్నులు.",
        hint: { en: "Say you understand, then say how long you have lived here and that you always pay on time.", te: "అర్థమైందని చెప్పి, ఇక్కడ ఎన్నేళ్ళుగా ఉంటున్నారో, ఎప్పుడూ టైమ్‌కి కడతారని చెప్పండి." },
        replies: [
          { say: "I understand. But I've lived here for six years and always paid on time.", good: true, skill: "rent" },
          { say: "I understand. But I am living here for six years and always paying on time.", good: false, skill: "rent", fixIt: "duration" },
        ],
      },
      {
        partner: "That's true. You are a very good tenant. What do you suggest?",
        te: "నిజమే. మీరు చాలా మంచి అద్దెదారు. మీరేమంటారు?",
        hint: { en: "Suggest a smaller increase, politely.", te: "తక్కువ పెంపు మర్యాదగా సూచించండి." },
        replies: [
          { say: "Could we agree on five per cent?", good: true, skill: "rent" },
          { say: "Would five per cent be okay with you?", good: true, skill: "rent" },
          {
            say: "Nothing. Good owners don't increase the rent every year.",
            good: false,
            skill: "polite",
            react: { en: "That's not fair. Every owner in this street has raised the rent.", te: "అది న్యాయం కాదండీ. ఈ వీధిలో అందరు ఓనర్లూ అద్దె పెంచారు." },
          },
        ],
      },
      {
        partner: "Let's make it seven per cent, and the advance stays the same.",
        te: "ఏడు శాతం చేద్దాం, advance మాత్రం అంతే ఉంటుంది.",
        hint: { en: "Accept, and thank him for thinking about it.", te: "ఒప్పుకుని, ఆలోచించినందుకు ఆయనకి థాంక్స్ చెప్పండి." },
        replies: [
          { say: "That's fair. Thank you for considering it, sir.", good: true, skill: "polite" },
          { say: "Okay, fine. Please do the needful in the agreement.", good: false, skill: "polite", fixIt: "indian-english" },
        ],
      },
    ],
  },
};
