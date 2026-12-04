import type { Lesson } from "../../types";

/** Week 117, Day 3 (CURRICULUM §6): ending a tale — In the end, From that day on, The moral of the story is — with the monkey and the crocodile (Panchatantra). */
export const day: Lesson = {
  id: "folk-tales-from-that-day-on",
  kind: "lesson",
  title: { en: "From That Day On", te: "ఆ రోజు నుండి" },
  subtitle: "In the end, the moral of the story",
  summary: {
    en: "Learn to end a tale and give its moral: From that day on, the monkey never trusted the crocodile again. The moral of the story is: think before you trust.",
    te: "కథని ముగించి, దాని నీతి చెప్పడం నేర్చుకుందాం: From that day on, the monkey never trusted the crocodile again. The moral of the story is: think before you trust.",
  },
  seo: {
    title: "Ending a Story and Its Moral in English for Telugu Speakers",
    description:
      "End a tale with In the end and From that day on, and give the moral. Simple lessons for Telugu speakers, with the monkey and the crocodile.",
  },
  pattern: [
    { text: "From that day on,", role: "when" },
    { text: "the monkey", role: "who" },
    { text: "never trusted", role: "action" },
    { text: "the crocodile again.", role: "what" },
  ],
  core: [
    { en: "In the end, the monkey was safe.", te: "చివరికి కోతి క్షేమంగా బయటపడింది.", extra: ["is"] },
    {
      en: "From that day on, the monkey never trusted the crocodile again.",
      te: "ఆ రోజు నుండి కోతి మళ్ళీ ఎప్పుడూ మొసలిని నమ్మలేదు.",
      extra: ["trust"],
    },
    { en: "The moral of the story is: think before you trust.", te: "ఈ కథలోని నీతి: నమ్మే ముందు ఆలోచించాలి.", extra: ["was"] },
    {
      en: "The monkey told the crocodile that his heart was on the tree.",
      te: "తన గుండె చెట్టు మీదే ఉందని కోతి మొసలితో చెప్పింది.",
      extra: ["is"],
    },
    { en: "They lived happily ever after.", te: "ఆ తర్వాత వాళ్ళు ఎప్పటికీ సంతోషంగా ఉన్నారు.", extra: ["live"] },
    { en: "The crocodile asked the monkey to sit on his back.", te: "తన వీపు మీద కూర్చోమని మొసలి కోతిని అడిగింది.", extra: ["sitting"] },
    { en: "The monkey climbed back up the tree on the riverbank.", te: "కోతి నది ఒడ్డున ఉన్న చెట్టు మీదికి మళ్ళీ ఎక్కేసింది.", extra: ["in"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Remember a tale you know well. Say its last line aloud, starting with From that day on, and then its moral.",
    te: "మీకు బాగా తెలిసిన ఒక కథని గుర్తుచేసుకోండి. From that day on తో దాని చివరి లైన్, తర్వాత దాని నీతి పైకి చెప్పండి.",
  },
  words: [
    { en: "moral", te: "నీతి" },
    { en: "from that day on", te: "ఆ రోజు నుండి" },
    { en: "crocodile", te: "మొసలి" },
    { en: "happily ever after", te: "ఆ తర్వాత ఎప్పటికీ సంతోషంగా" },
    { en: "riverbank", te: "నది ఒడ్డు" },
  ],
  grammar: ["past-simple", "reported-speech", "plurals-countable"],
  topics: ["people", "feelings"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Close the tale, then give the lesson", te: "కథ ముగించి, నీతి చెప్పండి" },
      body: {
        en: "End a tale with In the end or From that day on, still in the past. Then give the moral, the lesson for life, in the present.",
        te: "కథని In the end లేదా From that day on తో, past లోనే ముగించండి. తర్వాత జీవితానికి పనికొచ్చే నీతిని present లో చెప్పండి.",
      },
      bridge: {
        te: ["ఆ రోజు నుండి", "కోతి", "మొసలిని", "ఎప్పుడూ నమ్మలేదు"],
        en: [
          { text: "From that day on,", role: "when" },
          { text: "the monkey", role: "who" },
          { text: "never trusted", role: "action" },
          { text: "the crocodile again.", role: "what" },
        ],
      },
      examples: [
        { en: "In the end, the monkey was safe.", te: "చివరికి కోతి క్షేమంగా బయటపడింది." },
        { en: "From that day on, the monkey never trusted the crocodile again.", te: "ఆ రోజు నుండి కోతి మళ్ళీ ఎప్పుడూ మొసలిని నమ్మలేదు." },
        { en: "The moral of the story is: think before you trust.", te: "ఈ కథలోని నీతి: నమ్మే ముందు ఆలోచించాలి." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Four ways to end a tale", te: "కథ ముగించే నాలుగు పద్ధతులు" },
      items: [
        {
          form: "In the end,",
          useFor: { en: "What finally happened after all the trouble.", te: "కష్టాలన్నీ అయ్యాక చివరికి ఏం జరిగిందో." },
          example: { en: "In the end, the monkey was safe.", te: "చివరికి కోతి క్షేమంగా బయటపడింది." },
        },
        {
          form: "From that day on,",
          useFor: { en: "A change that lasted after the story.", te: "కథ తర్వాత కూడా అలాగే ఉండిపోయిన మార్పు." },
          example: { en: "From that day on, the monkey never trusted the crocodile again.", te: "ఆ రోజు నుండి కోతి మళ్ళీ ఎప్పుడూ మొసలిని నమ్మలేదు." },
        },
        {
          form: "The moral of the story is",
          useFor: { en: "The lesson for life, said in the present.", te: "జీవితానికి పాఠం; present లో చెప్తాం." },
          example: { en: "The moral of the story is: stay calm in danger.", te: "ఈ కథలోని నీతి: ఆపదలో కంగారు పడకూడదు." },
        },
        {
          form: "They lived happily ever after.",
          useFor: { en: "A happy ending, mostly in tales of kings and princes.", te: "సంతోషకరమైన ముగింపు, ఎక్కువగా రాజులు, రాకుమారుల కథల్లో." },
          example: { en: "They lived happily ever after.", te: "ఆ తర్వాత వాళ్ళు ఎప్పటికీ సంతోషంగా ఉన్నారు." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "plural",
      wrong: "The crocodile came back after two day.",
      right: "The crocodile came back after two days.",
      why: {
        en: "After two or more, the word takes s, even though the number already shows many.",
        te: "రెండు, అంతకంటే ఎక్కువ అయితే పదానికి s రావాలి; సంఖ్య చెప్పినా సరే.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "duration",
      wrong: "People are telling this story for hundreds of years.",
      right: "People have told this story for hundreds of years.",
      why: {
        en: "With for and a time that runs up to now, use have with the past form, not are with -ing.",
        te: "for తో ఇప్పటిదాకా సాగే కాలం చెప్తే have + past form వాడాలి, are + -ing కాదు.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      fixIt: "article",
      prompt: { en: "You are finishing the monkey and the crocodile. Which line gives the moral?", te: "కోతి, మొసలి కథ ముగిస్తున్నారు. ఏ లైన్ నీతి చెప్తుంది?" },
      options: [
        "The moral of the story is: stay calm in danger.",
        "The moral of the story is: the crocodile swam home.",
        "The moral of story is: stay calm in danger.",
      ],
      answer: 0,
      why: {
        en: "A moral is a lesson for life, not an event, and the story here needs the in front.",
        te: "నీతి అంటే జీవితానికి పాఠం, జరిగిన సంఘటన కాదు; story కి ముందు the కూడా కావాలి.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "The monkey said that his heart ___ on the tree.",
      te: "తన గుండె చెట్టు మీద ఉందని కోతి చెప్పింది.",
      options: ["was", "were", "is being"],
      answer: 0,
      why: {
        en: "In a past tale, said that moves the verb back to was, and one heart takes was, not were.",
        te: "past లో చెప్పే కథలో said that తర్వాత verb was అవుతుంది; ఒక్క గుండె కాబట్టి was, were కాదు.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "question",
      prompt: {
        en: "The monkey asked: Why are you stopping here? Which is the right way to tell it?",
        te: "కోతి Why are you stopping here? అని అడిగింది. కథలో దీన్ని సరిగ్గా ఎలా చెప్తారు?",
      },
      options: [
        "The monkey asked why he was stopping there.",
        "The monkey asked why was he stopping there.",
        "The monkey asked that why he was stopping there.",
      ],
      answer: 0,
      why: {
        en: "A reported question keeps the order of a plain sentence, he before was, and needs no that.",
        te: "చెప్పిన ప్రశ్నలో మామూలు వాక్యం క్రమమే: was కి ముందు he; that అక్కర్లేదు.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "he-she-s",
      sentence: "This story teach us to stay calm in danger.",
      wrongIndex: 2,
      fix: "This story teaches us to stay calm in danger.",
      why: {
        en: "One story is like it, so the verb takes s, even when we talk about a lesson.",
        te: "ఒక్క కథ (it లాగా), అందుకే verb కి s వస్తుంది; పాఠం గురించి మాట్లాడినా సరే.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "state-ing",
      situation: {
        en: "Your tale is almost over. The monkey never trusted the crocodile after that. Say it like a storyteller.",
        te: "మీ కథ దాదాపు అయిపోయింది. ఆ తర్వాత కోతి మొసలిని ఎప్పుడూ నమ్మలేదు. కథ చెప్పేవాళ్ళలా చెప్పండి.",
      },
      expected: [
        "From that day on, the monkey never trusted the crocodile again.",
        "From that day on, the monkey never trusted him again.",
        "After that, the monkey never trusted the crocodile again.",
      ],
      options: [
        "From that day on, the monkey never trusted the crocodile again.",
        "From that day on, the monkey never trust the crocodile again.",
        "From that day on, the monkey was never trusting the crocodile again.",
      ],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "article",
      situation: {
        en: "A listener asks: What does this story teach us? Give the moral.",
        te: "వినేవాళ్ళలో ఒకరు What does this story teach us? అని అడిగారు. నీతి చెప్పండి.",
      },
      expected: [
        "The moral of the story is: think before you trust.",
        "The moral is: think before you trust.",
        "The moral of the story is: stay calm in danger.",
      ],
      options: [
        "The moral of the story is: think before you trust.",
        "Moral of the story is: think before you trust.",
        "The moral of the story is: the monkey was hungry.",
      ],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "The monkey and the crocodile", te: "కోతి, మొసలి" },
    scene: {
      en: "You are telling the monkey and the crocodile at the community library. Ruth, a volunteer, helps with the questions.",
      te: "కమ్యూనిటీ లైబ్రరీలో మీరు కోతి, మొసలి కథ చెప్తున్నారు. వాలంటీర్ రూత్ గారు ప్రశ్నలు అందిస్తున్నారు.",
    },
    partner: { en: "Ruth (a library volunteer)", te: "రూత్ (లైబ్రరీ వాలంటీర్)" },
    skills: [
      { id: "ending", label: { en: "Ending a tale", te: "కథ ముగించడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Good morning! Everyone is ready. Will you tell us the monkey and the crocodile?",
        te: "గుడ్ మార్నింగ్! అందరూ రెడీగా ఉన్నారు. మాకు కోతి, మొసలి కథ చెప్తారా?",
        hint: { en: "Say yes happily, and ask if they have heard it before.", te: "సంతోషంగా సరే అని, ఈ కథ ఇంతకుముందు విన్నారా అని అడగండి." },
        replies: [
          { say: "Of course! Have you all heard this story before?", good: true, skill: "polite" },
          { say: "Of course! You all heard this story before?", good: false, skill: "polite", fixIt: "question" },
        ],
      },
      {
        partner: "Some of them haven't. One child is asking: the crocodile didn't eat the monkey, did he?",
        te: "కొంతమంది వినలేదు. ఒక పిల్లవాడు అడుగుతున్నాడు: మొసలి కోతిని తినలేదు కదా?",
        hint: { en: "Answer the English way, and say how the monkey got away.", te: "ఇంగ్లీష్ పద్ధతిలో జవాబు చెప్పి, కోతి ఎలా తప్పించుకుందో చెప్పండి." },
        replies: [
          { say: "No, he didn't! The monkey said that his heart was on the tree.", good: true, skill: "ending" },
          { say: "Yes, he didn't! The monkey said that his heart was on the tree.", good: false, skill: "ending", fixIt: "negative-answer" },
        ],
      },
      {
        partner: "What a clever monkey! And what happened after that?",
        te: "ఎంత తెలివైన కోతి! తర్వాత ఏం జరిగింది?",
        hint: { en: "End the tale like a storyteller, with the change that lasted.", te: "ఎప్పటికీ ఉండిపోయిన మార్పుతో, కథ చెప్పేవాళ్ళలా కథ ముగించండి." },
        replies: [
          { say: "From that day on, the monkey never trusted the crocodile again.", good: true, skill: "ending" },
          { say: "From that day on, the monkey is never trusting the crocodile again.", good: false, skill: "ending", fixIt: "state-ing" },
          {
            say: "Wait for the end, please. Stop asking so many questions.",
            good: false,
            skill: "polite",
            react: { en: "Oh, sorry! We'll just listen, then.", te: "అయ్యో, సారీ అండీ! అయితే మేము వింటాం, అంతే." },
          },
        ],
      },
      {
        partner: "Lovely! Before they go, what is the moral of the story?",
        te: "చాలా బాగుంది! వాళ్ళు వెళ్ళే ముందు, ఈ కథలోని నీతి ఏంటి?",
        hint: { en: "Give the lesson of the tale, and thank everyone for listening.", te: "కథలోని నీతి చెప్పి, విన్నందుకు అందరికీ థాంక్స్ చెప్పండి." },
        replies: [
          { say: "The moral is: stay calm in danger. Thank you all for listening!", good: true, skill: "ending" },
          { say: "Moral is: stay calm in danger. Thank you all for listening!", good: false, skill: "ending", fixIt: "article" },
        ],
      },
    ],
  },
};
