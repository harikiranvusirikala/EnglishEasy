import type { Lesson } from "../../types";

/** Week 91, Day 3 (CURRICULUM §6): put off, call off, carry on, go ahead with — Let's not put off the meeting again. The match was called off because of the rain. */
export const day: Lesson = {
  id: "phrasal-people-put-it-off",
  kind: "lesson",
  title: { en: "Let's Not Put It Off", te: "వాయిదా వేయొద్దు" },
  subtitle: "put off, call off, carry on, go ahead with",
  summary: {
    en: "Talk about plans that move, stop or go on: Let's not put off the meeting again. The match was called off because of the rain.",
    te: "వాయిదా పడే, రద్దయ్యే, కొనసాగే పనుల గురించి మాట్లాడదాం: Let's not put off the meeting again. The match was called off because of the rain.",
  },
  seo: {
    title: "Put Off, Call Off and Carry On in English for Telugu Speakers",
    description:
      "Say Let's not put off the meeting again and The match was called off. Simple lessons for Telugu speakers on plans that change.",
  },
  pattern: [
    { text: "Let's not", role: "who" },
    { text: "put off", role: "action" },
    { text: "the meeting", role: "what" },
    { text: "again", role: "when" },
  ],
  core: [
    { en: "Let's not put off the meeting again.", te: "మీటింగ్‌ని మళ్ళీ వాయిదా వేయొద్దు.", extra: ["of"] },
    { en: "The match was called off because of the rain.", te: "వర్షం వల్ల మ్యాచ్‌ని రద్దు చేశారు.", extra: ["is"] },
    { en: "The meeting has been put off to Sunday.", te: "మీటింగ్‌ని ఆదివారానికి వాయిదా వేశారు.", extra: ["on"] },
    { en: "Please carry on. I'm listening.", te: "చెప్పండి, ఆపకండి. నేను వింటున్నాను.", extra: ["to"] },
    { en: "We'll go ahead with the picnic if it doesn't rain.", te: "వర్షం పడకపోతే picnic అనుకున్నట్టే చేద్దాం.", extra: ["won't"] },
    { en: "The secretary put off the meeting because many members were out of town.", te: "చాలా మంది సభ్యులు ఊళ్ళో లేకపోవడంతో సెక్రటరీ గారు మీటింగ్‌ని వాయిదా వేశారు.", extra: ["station"] },
    { en: "The match was washed out, so we'll play next Sunday.", te: "వర్షంతో మ్యాచ్ జరగలేదు, అందుకే వచ్చే ఆదివారం ఆడతాం.", extra: ["in"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Is there a small job you keep putting off? Say it aloud, then do it today: I've put off this call for a week. Let's not put it off again.",
    te: "మీరు వాయిదా వేస్తున్న చిన్న పని ఏదైనా ఉందా? గట్టిగా చెప్పి, ఈ రోజే చేసేయండి: I've put off this call for a week. Let's not put it off again.",
  },
  words: [
    { en: "put off", te: "వాయిదా వేయడం" },
    { en: "carry on", te: "కొనసాగించడం, ఆపకుండా చేయడం" },
    { en: "go ahead with", te: "అనుకున్నట్టే చేయడం" },
    { en: "washed out", te: "వర్షంతో ఆగిపోవడం" },
    { en: "new date", te: "కొత్త తేదీ" },
  ],
  grammar: ["phrasal-verbs", "passive-voice", "conditionals"],
  topics: ["people", "time", "weather"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Put off, call off, carry on", te: "వాయిదా, రద్దు, కొనసాగింపు" },
      body: {
        en: "Put off means move a plan to a later day. Call off means cancel it, so it will not happen. Carry on means continue, and go ahead with means do it as planned.",
        te: "put off అంటే తర్వాతి రోజుకి వాయిదా; call off అంటే పూర్తిగా రద్దు. carry on అంటే కొనసాగించడం, go ahead with అంటే అనుకున్నట్టే చేయడం.",
      },
      bridge: {
        te: ["మీటింగ్‌ని", "మళ్ళీ", "వాయిదా వేయొద్దు"],
        en: [
          { text: "Let's not", role: "who" },
          { text: "put off", role: "action" },
          { text: "the meeting", role: "what" },
          { text: "again", role: "when" },
        ],
      },
      examples: [
        { en: "Let's not put off the meeting again.", te: "మీటింగ్‌ని మళ్ళీ వాయిదా వేయొద్దు." },
        { en: "The match was called off because of the rain.", te: "వర్షం వల్ల మ్యాచ్‌ని రద్దు చేశారు." },
        { en: "We'll go ahead with the picnic if it doesn't rain.", te: "వర్షం పడకపోతే picnic అనుకున్నట్టే చేద్దాం." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Later, never, still or as planned?", te: "తర్వాత, అసలు లేదు, కొనసాగుతుంది, అనుకున్నట్టే?" },
      items: [
        {
          form: "put off",
          useFor: { en: "It will happen, but later.", te: "జరుగుతుంది, కానీ తర్వాత." },
          example: { en: "The meeting has been put off to Sunday.", te: "మీటింగ్‌ని ఆదివారానికి వాయిదా వేశారు." },
        },
        {
          form: "call off",
          useFor: { en: "It will not happen at all.", te: "అసలు జరగదు." },
          example: { en: "The match was called off because of the rain.", te: "వర్షం వల్ల మ్యాచ్‌ని రద్దు చేశారు." },
        },
        {
          form: "carry on",
          useFor: { en: "Don't stop; continue what you are doing.", te: "ఆపకుండా, చేస్తున్నది కొనసాగించడం." },
          example: { en: "Please carry on. I'm listening.", te: "చెప్పండి, ఆపకండి. నేను వింటున్నాను." },
        },
        {
          form: "go ahead with",
          useFor: { en: "Do the plan on the day you fixed.", te: "అనుకున్న రోజునే ఆ పని చేయడం." },
          example: { en: "We'll go ahead with the picnic if it doesn't rain.", te: "వర్షం పడకపోతే picnic అనుకున్నట్టే చేద్దాం." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "indian-english",
      wrong: "Can we prepone the meeting to Friday?",
      right: "Can we bring the meeting forward to Friday?",
      why: {
        en: "Prepone is understood only in India. Others say bring forward, the opposite of put off.",
        te: "prepone మన దగ్గర మాత్రమే అర్థమవుతుంది. బయట bring forward అంటారు; ఇది put off కి వ్యతిరేకం.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      wrong: "The meeting? Let's not put off it.",
      right: "The meeting? Let's not put it off.",
      why: {
        en: "With it or them, the small word goes in the middle of the verb, between put and off.",
        te: "it, them వస్తే అవి verb మధ్యలో, put కి off కి మధ్య వస్తాయి.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "readIt",
      kind: "sign",
      heading: "Sunrise Senior Citizens Club",
      lines: ["NOTICE", "The meeting has been put off to Sunday.", "New date: Sunday, 14 July, 5 pm", "Place: Club hall, as usual", "Ruth, Secretary"],
      prompt: {
        en: "You see this on the club notice board. What has happened to the meeting?",
        te: "క్లబ్ notice board మీద ఇది చూశారు. మీటింగ్‌కి ఏమైంది?",
      },
      options: ["It will happen later, on Sunday.", "It has been cancelled.", "It will happen in a new place."],
      answer: 0,
      why: {
        en: "Put off means moved to a later day, and the hall stays the same as before.",
        te: "put off అంటే తర్వాతి రోజుకి వాయిదా; హాల్ మాత్రం ఎప్పటిదే.",
      },
      say: "The meeting has been put off to Sunday.",
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "We'll go ahead ___ the picnic if it doesn't rain.",
      te: "వర్షం పడకపోతే picnic అనుకున్నట్టే చేద్దాం.",
      options: ["with", "for", "on"],
      answer: 0,
      why: {
        en: "Go ahead with means do the plan as fixed, and the plan always comes after with.",
        te: "go ahead with అంటే అనుకున్న పని చేయడం; ఆ పని ఎప్పుడూ with తర్వాతే వస్తుంది.",
      },
    },
    {
      id: "p3",
      type: "choose",
      prompt: {
        en: "It is raining hard, and the cricket match will not happen at all. Tell your friend.",
        te: "బాగా వర్షం పడుతోంది, క్రికెట్ మ్యాచ్ అసలు జరగదు. మీ స్నేహితులకి చెప్పండి.",
      },
      options: ["The match has been called off.", "The match has been carried on.", "The match has called off."],
      answer: 0,
      why: {
        en: "Called off means it won't happen. Someone else stopped it, so English uses has been.",
        te: "called off అంటే జరగదు. వేరే వాళ్ళు ఆపారు కాబట్టి has been వాడాలి.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "be",
      sentence: "The members very happy with the new date.",
      wrongIndex: 2,
      fix: "The members are very happy with the new date.",
      why: {
        en: "English needs are before a describing word like happy. Telugu can drop this link word, but English can't.",
        te: "happy లాంటి మాట ముందు are కావాలి. తెలుగులో ఆ మాట లేకుండా చెప్పొచ్చు, ఇంగ్లీష్‌లో కుదరదు.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "indian-english",
      situation: {
        en: "The club meeting is next Monday, but members want it earlier, on Friday. Suggest this to the secretary.",
        te: "క్లబ్ మీటింగ్ వచ్చే సోమవారం ఉంది, కానీ సభ్యులు ముందే, శుక్రవారం పెట్టమంటున్నారు. సెక్రటరీ గారికి ఇది సూచించండి.",
      },
      expected: ["Can we bring the meeting forward to Friday?", "Can we have the meeting on Friday instead?", "Shall we bring it forward to Friday?"],
      options: ["Can we bring the meeting forward to Friday?", "Can we prepone the meeting to Friday?", "Can we put off the meeting to Friday?"],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      situation: {
        en: "A club member stopped talking because your phone rang. Ask him politely to continue.",
        te: "మీ ఫోన్ మోగడంతో ఒక క్లబ్ సభ్యులు మాట్లాడటం ఆపేశారు. కొనసాగించమని ఆయన్ని మర్యాదగా అడగండి.",
      },
      expected: ["Sorry. Please carry on. I'm listening.", "Please carry on.", "Sorry about that. Please go on."],
      options: ["Sorry. Please carry on. I'm listening.", "Sorry. Please carry. I'm listening.", "Carry on fast. I have to go."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "A new date for the meeting", te: "మీటింగ్‌కి కొత్త తేదీ" },
    scene: {
      en: "Ruth, the club secretary, calls you about Saturday's meeting.",
      te: "క్లబ్ సెక్రటరీ రూత్ గారు శనివారం మీటింగ్ గురించి మీకు ఫోన్ చేశారు.",
    },
    partner: { en: "Ruth (the club secretary)", te: "రూత్ (క్లబ్ సెక్రటరీ)" },
    skills: [
      { id: "plans", label: { en: "Changing plans", te: "ప్లాన్లు మార్చడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Hello! This is Ruth from the club. Do you have a minute?",
        te: "హలో! నేను క్లబ్ నుంచి రూత్‌ని. ఒక్క నిమిషం మాట్లాడొచ్చా?",
        hint: { en: "Say yes, and greet her.", te: "అవును అని చెప్పి, ఆవిడని పలకరించండి." },
        replies: [
          { say: "Yes, of course, Ruth. Good evening.", good: true, skill: "polite" },
          {
            say: "Yes. What is it now?",
            good: false,
            skill: "polite",
            react: { en: "Oh, sorry! I'll be quick.", te: "అయ్యో, సారీ అండీ! త్వరగా చెప్తాను." },
          },
        ],
      },
      {
        partner: "Many members are out of town on Saturday. Should we call off the meeting?",
        te: "శనివారం చాలా మంది సభ్యులు ఊళ్ళో ఉండట్లేదు. మీటింగ్ రద్దు చేద్దామా?",
        hint: { en: "Say don't cancel it, and suggest moving it to Sunday.", te: "రద్దు చేయొద్దని చెప్పి, ఆదివారానికి మార్చమని సూచించండి." },
        replies: [
          { say: "Let's not call it off. Can we put it off to Sunday?", good: true, skill: "plans" },
          { say: "Let's not call off it. Can we put off it to Sunday?", good: false, skill: "plans" },
        ],
      },
      {
        partner: "Sunday works. But the hall is free only at five.",
        te: "ఆదివారం కుదురుతుంది. కానీ హాల్ ఐదింటికి మాత్రమే ఖాళీగా ఉంటుంది.",
        hint: { en: "Say five is fine, and offer to tell the other members.", te: "ఐదు పర్వాలేదని చెప్పి, మిగతా సభ్యులకి మీరే చెప్తానని అనండి." },
        replies: [
          { say: "Five is fine. I'll tell the other members.", good: true, skill: "plans" },
          { say: "Five is fine. I'll tell all the member.", good: false, skill: "plans", fixIt: "plural" },
        ],
      },
      {
        partner: "Thank you! Then we'll go ahead with the meeting on Sunday.",
        te: "థాంక్స్! అయితే ఆదివారం మీటింగ్ పెట్టేద్దాం.",
        hint: { en: "Agree, and say goodbye politely.", te: "ఒప్పుకుని, మర్యాదగా బై చెప్పండి." },
        replies: [
          { say: "Great. See you on Sunday, Ruth.", good: true, skill: "polite" },
          { say: "Great. See you in Sunday, Ruth.", good: false, skill: "polite", fixIt: "preposition" },
        ],
      },
    ],
  },
};
