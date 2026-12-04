import type { Lesson } from "../../types";

/** Week 106, Day 3 (CURRICULUM §6): weighing ideas politely — That might not work because … The good thing about … is that … */
export const day: Lesson = {
  id: "solve-together-might-not-work",
  kind: "lesson",
  title: { en: "That Might Not Work", te: "అది పని చేయకపోవచ్చు" },
  subtitle: "That might not work because … The good thing about … is …",
  summary: {
    en: "Learn to weigh ideas politely: That might not work because not everyone uses WhatsApp. The good thing about a notice board is that everyone can see it.",
    te: "ఆలోచనల్లో మంచీ చెడూ మర్యాదగా చెప్పడం నేర్చుకుందాం: That might not work because not everyone uses WhatsApp. The good thing about a notice board is that everyone can see it.",
  },
  seo: {
    title: "Weighing Ideas Politely in English for Telugu Speakers",
    description:
      "Say That might not work because … and The good thing about … is … to weigh ideas kindly. Simple lessons for Telugu speakers.",
  },
  pattern: [
    { text: "That", role: "who" },
    { text: "might not work", role: "action" },
    { text: "because not everyone uses WhatsApp.", role: "what" },
  ],
  core: [
    { en: "That might not work because not everyone uses WhatsApp.", te: "అది పని చేయకపోవచ్చు, ఎందుకంటే అందరూ WhatsApp వాడరు.", extra: ["use"] },
    { en: "The good thing about a notice board is that everyone can see it.", te: "notice board లో మంచి విషయం ఏంటంటే, అది అందరికీ కనిపిస్తుంది.", extra: ["sees"] },
    { en: "I see your point, but it may cost too much.", te: "మీరు చెప్పేది అర్థమైంది, కానీ దానికి ఖర్చు ఎక్కువ అవ్వొచ్చు.", extra: ["costs"] },
    { en: "The downside is that it will take a long time.", te: "ఇందులో ఇబ్బంది ఏంటంటే, దీనికి చాలా టైమ్ పడుతుంది.", extra: ["downsides"] },
    { en: "Let's try it on a trial basis for one month.", te: "ఒక నెల పాటు ప్రయోగంగా చేసి చూద్దాం.", extra: ["in"] },
    { en: "A feeding spot away from the school road is more practical.", te: "school దారికి దూరంగా ఒకే చోట తిండి పెట్టడం ఎక్కువ వీలుగా ఉంటుంది.", extra: ["of"] },
    { en: "Chasing the dogs away is not a permanent solution.", te: "కుక్కల్ని తరిమేయడం శాశ్వత పరిష్కారం కాదు.", extra: ["permanently"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Think of an idea you heard this week. Say one good thing and one downside: The good thing about it is … The downside is …",
    te: "ఈ వారం విన్న ఒక ఆలోచన గుర్తు చేసుకోండి. ఒక మంచి విషయం, ఒక ఇబ్బంది చెప్పండి: The good thing about it is … The downside is …",
  },
  words: [
    { en: "downside", te: "ఇబ్బంది, లోపం" },
    { en: "the good thing about", te: "… లో మంచి విషయం" },
    { en: "practical", te: "ఆచరణకి వీలైన, పనికొచ్చే" },
    { en: "on a trial basis", te: "ప్రయోగంగా, ముందు కొన్నాళ్ళు చేసి చూడటం" },
    { en: "permanent", te: "శాశ్వతమైన" },
  ],
  grammar: ["might-may", "connectors", "politeness-softening"],
  topics: ["neighbours", "people", "offices"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Weigh an idea kindly", te: "ఆలోచనని మర్యాదగా తూచండి" },
      body: {
        en: "Say the weak point softly with might not, and give the reason with because. Then say what is good about the other idea.",
        te: "బలహీనతని might not తో మెత్తగా చెప్పి, because తో కారణం చెప్పండి. తర్వాత ఇంకో ఆలోచనలో మంచి విషయం చెప్పండి.",
      },
      bridge: {
        te: ["అది", "పని చేయకపోవచ్చు,", "ఎందుకంటే అందరూ WhatsApp వాడరు"],
        en: [
          { text: "That", role: "who" },
          { text: "might not work", role: "action" },
          { text: "because not everyone uses WhatsApp.", role: "what" },
        ],
      },
      examples: [
        { en: "That might not work because not everyone uses WhatsApp.", te: "అది పని చేయకపోవచ్చు, ఎందుకంటే అందరూ WhatsApp వాడరు." },
        { en: "The good thing about a notice board is that everyone can see it.", te: "notice board లో మంచి విషయం ఏంటంటే, అది అందరికీ కనిపిస్తుంది." },
        { en: "I see your point, but it may cost too much.", te: "మీరు చెప్పేది అర్థమైంది, కానీ దానికి ఖర్చు ఎక్కువ అవ్వొచ్చు." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Soft words for good and weak points", te: "మంచీ, బలహీనతా చెప్పే మెత్తని మాటలు" },
      items: [
        {
          form: "That might not work because …",
          useFor: { en: "Say gently that an idea has a problem.", te: "ఆలోచనలో సమస్య ఉందని మెత్తగా చెప్పడానికి." },
          example: { en: "That might not work because not everyone uses WhatsApp.", te: "అది పని చేయకపోవచ్చు, ఎందుకంటే అందరూ WhatsApp వాడరు." },
        },
        {
          form: "The good thing about … is that …",
          useFor: { en: "Praise one part of an idea.", te: "ఆలోచనలో ఒక భాగాన్ని మెచ్చుకోవడానికి." },
          example: { en: "The good thing about a notice board is that everyone can see it.", te: "notice board లో మంచి విషయం ఏంటంటే, అది అందరికీ కనిపిస్తుంది." },
        },
        {
          form: "I see your point, but …",
          useFor: { en: "Show you listened before you disagree.", te: "ఒప్పుకోకముందు, విన్నారని చూపించడానికి." },
          example: { en: "I see your point, but it may cost too much.", te: "మీరు చెప్పేది అర్థమైంది, కానీ దానికి ఖర్చు ఎక్కువ అవ్వొచ్చు." },
        },
        {
          form: "The downside is that …",
          useFor: { en: "Name the weak side of an idea.", te: "ఆలోచనలో బలహీనమైన వైపు చెప్పడానికి." },
          example: { en: "The downside is that it will take a long time.", te: "ఇందులో ఇబ్బంది ఏంటంటే, దీనికి చాలా టైమ్ పడుతుంది." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "he-she-s",
      wrong: "Not everyone use WhatsApp.",
      right: "Not everyone uses WhatsApp.",
      why: {
        en: "Everyone and not everyone take a verb with s, just like he or she.",
        te: "everyone, not everyone తో verb కి s వస్తుంది, he, she లాగానే.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      wrong: "Your idea is useless. It won't work.",
      right: "I see your point, but that might not work.",
      why: {
        en: "Calling an idea useless hurts people; might not and a reason keep the talk friendly.",
        te: "ఆలోచన పనికిరాదు అంటే మనసు నొచ్చుకుంటుంది; might not, ఒక కారణం చెప్తే మాట స్నేహంగా ఉంటుంది.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "Ayesha suggests a WhatsApp group. Many elders in the colony don't use WhatsApp. Reply politely.",
        te: "ఆయేషా గారు WhatsApp గ్రూప్ పెడదామన్నారు. కాలనీలో చాలామంది పెద్దవాళ్ళు WhatsApp వాడరు. మర్యాదగా జవాబు చెప్పండి.",
      },
      options: [
        "That might not work, because many elders don't use WhatsApp.",
        "That will not work. Elders are useless with phones.",
        "That might not working, because many elders don't use WhatsApp.",
      ],
      answer: 0,
      why: {
        en: "Might not with a reason sounds polite, and might takes the plain verb, never -ing.",
        te: "might not తో పాటు కారణం చెప్తే మర్యాదగా ఉంటుంది; might తర్వాత verb మామూలుగానే, -ing రాదు.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      fixIt: "preposition",
      sentence: "The good thing ___ a notice board is that everyone can see it.",
      te: "notice board లో మంచి విషయం ఏంటంటే, అది అందరికీ కనిపిస్తుంది.",
      options: ["about", "of", "for"],
      answer: 0,
      why: {
        en: "English says the good thing about something; Telugu దాంట్లో మంచి makes people pick of.",
        te: "ఇంగ్లీష్‌లో the good thing about అంటారు; తెలుగు 'దాంట్లో మంచి' వల్ల of అనేస్తాం.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "negative-answer",
      prompt: {
        en: "The ward volunteer asks: You don't feed the dogs near the school, do you? You don't.",
        te: "వార్డ్ volunteer గారు You don't feed the dogs near the school, do you? అని అడిగారు. మీరు అక్కడ తిండి పెట్టరు.",
      },
      options: [
        "No, I don't. I feed them near the temple.",
        "Yes, I don't. I feed them near the temple.",
        "No, I do. I feed them near the temple.",
      ],
      answer: 0,
      why: {
        en: "You don't feed them there, so start with No; Telugu అవును agrees with the question instead.",
        te: "మీరు అక్కడ పెట్టరు, అందుకే No తో మొదలుపెట్టాలి; తెలుగు 'అవును' ప్రశ్నతో ఒప్పుకుంటుంది.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "article",
      sentence: "Let's try it on trial basis for one month.",
      wrongIndex: 4,
      fix: "Let's try it on a trial basis for one month.",
      why: {
        en: "The phrase always has a: on a trial basis; Telugu has no small word like a.",
        te: "ఈ మాటలో ఎప్పుడూ a ఉంటుంది: on a trial basis; తెలుగులో a లాంటి పదం లేదు.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "plural",
      situation: {
        en: "Someone suggests new lights in the lane. They may cost 20,000 rupees. Say this politely.",
        te: "సందులో కొత్త లైట్లు పెడదామని ఒకరు అన్నారు. వాటికి 20,000 రూపాయలు అవ్వొచ్చు. మర్యాదగా చెప్పండి.",
      },
      expected: [
        "I see your point, but it may cost 20,000 rupees.",
        "I see your point, but it may cost too much.",
        "That might not work, because it may cost 20,000 rupees.",
      ],
      options: [
        "I see your point, but it may cost 20,000 rupees.",
        "I see your point, but it may cost 20,000 rupee.",
        "I see your point, but it may costs 20,000 rupees.",
      ],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      situation: {
        en: "A neighbour likes the idea of a feeding spot away from the school road. Suggest trying it for one month first.",
        te: "school దారికి దూరంగా తిండి పెట్టే చోటు ఆలోచన పక్కింటివారికి నచ్చింది. ముందు ఒక నెల చేసి చూద్దామని సూచించండి.",
      },
      expected: ["Let's try it on a trial basis for one month.", "Let's try it for one month first.", "Why don't we try it for a month first?"],
      options: [
        "Let's try it on a trial basis for one month.",
        "Let's try it in a trial basis for one month.",
        "Let's trying it on a trial basis for one month.",
      ],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "The dogs near the school", te: "school దగ్గర కుక్కలు" },
    scene: {
      en: "Swapna, the ward volunteer, visits your street. People are worried about the street dogs near the school.",
      te: "వార్డ్ volunteer స్వప్న గారు మీ వీధికి వచ్చారు. school దగ్గర వీధి కుక్కల గురించి అందరూ భయపడుతున్నారు.",
    },
    partner: { en: "Swapna (the ward volunteer)", te: "స్వప్న (వార్డ్ volunteer)" },
    skills: [
      { id: "weigh", label: { en: "Weighing ideas", te: "ఆలోచనల్లో మంచీ చెడూ చెప్పడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Good evening. People are worried about the dogs near the school. Any ideas?",
        te: "గుడ్ ఈవెనింగ్. school దగ్గర కుక్కల గురించి జనం భయపడుతున్నారు. ఏమైనా ఆలోచనలు ఉన్నాయా?",
        hint: { en: "Suggest one feeding spot away from the school road.", te: "school దారికి దూరంగా ఒకే చోట తిండి పెట్టమని సూచించండి." },
        replies: [
          { say: "What if we have one feeding spot away from the school road?", good: true, skill: "weigh" },
          { say: "What if we will have one feeding spot away from the school road?", good: false, skill: "weigh" },
        ],
      },
      {
        partner: "Some people want the dogs taken away to another place.",
        te: "కొంతమంది కుక్కల్ని వేరే చోటికి తీసుకెళ్ళిపోవాలంటున్నారు.",
        hint: { en: "Say gently why that might not work: other dogs will come.", te: "అది ఎందుకు పని చేయకపోవచ్చో మెత్తగా చెప్పండి: వేరే కుక్కలు వస్తాయి." },
        replies: [
          { say: "That might not work, because other dogs will soon take their place.", good: true, skill: "weigh" },
          {
            say: "Those people are cruel. They don't care about animals.",
            good: false,
            skill: "polite",
            react: { en: "Please don't say that. They are only worried about the school.", te: "అలా అనకండి. వాళ్ళు school గురించి భయపడుతున్నారు అంతే." },
          },
        ],
      },
      {
        partner: "True. The municipality also has a vaccination drive for street dogs.",
        te: "నిజమే. municipality వాళ్ళు వీధి కుక్కలకి టీకాలు వేసే కార్యక్రమం కూడా చేస్తారు.",
        hint: { en: "Say what is good about vaccination.", te: "టీకాలు వేయడంలో మంచి విషయం చెప్పండి." },
        replies: [
          { say: "The good thing about vaccination is that it keeps everyone safe.", good: true, skill: "weigh" },
          { say: "The good thing of vaccination is that it keeps everyone safe.", good: false, skill: "weigh", fixIt: "preposition" },
        ],
      },
      {
        partner: "So shall we ask for the drive and try the feeding spot too?",
        te: "అయితే, టీకాల కార్యక్రమం అడిగి, తిండి పెట్టే చోటు కూడా ప్రయత్నిద్దామా?",
        hint: { en: "Agree, and suggest trying the feeding spot for one month.", te: "ఒప్పుకుని, తిండి పెట్టే చోటు ఒక నెల చేసి చూద్దామని చెప్పండి." },
        replies: [
          { say: "Yes. Let's try the feeding spot on a trial basis for one month.", good: true, skill: "weigh" },
          { say: "Yes. Let's try the feeding spot on a trial basis for one months.", good: false, skill: "weigh", fixIt: "plural" },
        ],
      },
    ],
  },
};
