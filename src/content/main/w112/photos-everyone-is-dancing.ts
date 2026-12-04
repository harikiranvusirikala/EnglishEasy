import type { Lesson } from "../../types";

/** Week 112, Day 2 (CURRICULUM §6): the present continuous for what is happening in a photo — Here, everyone is dancing around the Bathukamma. That man is lighting the lamp. */
export const day: Lesson = {
  id: "photos-everyone-is-dancing",
  kind: "lesson",
  title: { en: "Everyone Is Dancing", te: "అందరూ ఆడుతున్నారు" },
  subtitle: "is dancing, are watching",
  summary: {
    en: "Learn to say what is happening in a photo: Here, everyone is dancing around the Bathukamma. That man is lighting the lamp, and the others are watching.",
    te: "ఫోటోలో ఏం జరుగుతోందో చెప్పడం నేర్చుకుందాం: Here, everyone is dancing around the Bathukamma. That man is lighting the lamp, and the others are watching.",
  },
  seo: {
    title: "What Is Happening in a Photo in English for Telugu Speakers",
    description:
      "Say Everyone is dancing around the Bathukamma and That man is lighting the lamp. Simple lessons for Telugu speakers on describing photos.",
  },
  pattern: [
    { text: "Everyone", role: "who" },
    { text: "is dancing", role: "action" },
    { text: "around the Bathukamma.", role: "what" },
  ],
  core: [
    { en: "Here, everyone is dancing around the Bathukamma.", te: "ఇక్కడ అందరూ బతుకమ్మ చుట్టూ ఆడుతున్నారు.", extra: ["are"] },
    { en: "That man is lighting the lamp.", te: "ఆయన దీపం వెలిగిస్తున్నారు.", extra: ["lights"] },
    { en: "The others are watching and clapping.", te: "మిగతావాళ్ళు చూస్తూ చప్పట్లు కొడుతున్నారు.", extra: ["is"] },
    { en: "Everyone looks very happy in this photo.", te: "ఈ ఫోటోలో అందరూ చాలా సంతోషంగా కనిపిస్తున్నారు.", extra: ["look"] },
    { en: "The women are dancing in a circle.", te: "ఆడవాళ్ళంతా గుండ్రంగా తిరుగుతూ ఆడుతున్నారు.", extra: ["is"] },
    { en: "Two girls are posing for the camera.", te: "ఇద్దరు అమ్మాయిలు కెమెరాకి pose ఇస్తున్నారు.", extra: ["poses"] },
    { en: "In this one, Venkat is carrying the Bathukamma to the lake.", te: "ఈ ఫోటోలో వెంకట్ గారు బతుకమ్మని చెరువు దగ్గరికి తీసుకెళ్తున్నారు.", extra: ["carries"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Look out of your window or door for one minute. Say aloud what three people are doing: A man is …, Two boys are ….",
    te: "ఒక నిమిషం మీ కిటికీ నుంచి గానీ గుమ్మం నుంచి గానీ బయటకి చూడండి. ముగ్గురు ఏం చేస్తున్నారో గట్టిగా చెప్పండి: A man is …, Two boys are ….",
  },
  words: [
    { en: "pose", te: "ఫోటో కోసం నిలబడటం, pose ఇవ్వడం" },
    { en: "clap", te: "చప్పట్లు కొట్టడం" },
    { en: "in a circle", te: "గుండ్రంగా, వలయంగా" },
    { en: "candid photo", te: "తెలీకుండా సహజంగా తీసిన ఫోటో" },
    { en: "caption", te: "ఫోటో కింద రాసే మాట" },
  ],
  grammar: ["present-continuous", "present-simple"],
  topics: ["festivals", "people", "feelings"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "What is happening in the photo?", te: "ఫోటోలో ఏం జరుగుతోంది?" },
      body: {
        en: "A photo shows one moment, so English uses is or are with -ing: everyone is dancing, the others are watching.",
        te: "ఫోటో ఒక్క క్షణాన్ని చూపిస్తుంది, అందుకే is, are తో -ing వాడతారు: everyone is dancing, the others are watching.",
      },
      bridge: {
        te: ["అందరూ", "బతుకమ్మ చుట్టూ", "ఆడుతున్నారు"],
        en: [
          { text: "Everyone", role: "who" },
          { text: "is dancing", role: "action" },
          { text: "around the Bathukamma.", role: "what" },
        ],
      },
      examples: [
        { en: "Here, everyone is dancing around the Bathukamma.", te: "ఇక్కడ అందరూ బతుకమ్మ చుట్టూ ఆడుతున్నారు." },
        { en: "That man is lighting the lamp.", te: "ఆయన దీపం వెలిగిస్తున్నారు." },
        { en: "The others are watching and clapping.", te: "మిగతావాళ్ళు చూస్తూ చప్పట్లు కొడుతున్నారు." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "is dancing, or looks?", te: "is dancing ఆ, looks ఆ?" },
      items: [
        {
          form: "is or are + -ing",
          useFor: { en: "For an action in the photo: dancing, clapping, lighting.", te: "ఫోటోలో జరుగుతున్న పని: dancing, clapping, lighting." },
          example: { en: "That man is lighting the lamp.", te: "ఆయన దీపం వెలిగిస్తున్నారు." },
        },
        {
          form: "everyone is",
          useFor: { en: "Everyone means all the people, but it takes is, like one person.", te: "everyone అంటే అందరూ, కానీ ఒక్కరి లాగే is తీసుకుంటుంది." },
          example: { en: "Here, everyone is dancing around the Bathukamma.", te: "ఇక్కడ అందరూ బతుకమ్మ చుట్టూ ఆడుతున్నారు." },
        },
        {
          form: "looks, has, knows",
          useFor: { en: "No -ing for how people look or what they have.", te: "ఎలా కనిపిస్తున్నారో, ఏం ఉందో చెప్పడానికి -ing రాదు." },
          example: { en: "Everyone looks very happy in this photo.", te: "ఈ ఫోటోలో అందరూ చాలా సంతోషంగా కనిపిస్తున్నారు." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "be",
      wrong: "Look, everyone dancing!",
      right: "Look, everyone is dancing!",
      why: {
        en: "An action in the photo needs is before the -ing verb; Telugu ఆడుతున్నారు has no separate word for is.",
        te: "ఫోటోలో జరుగుతున్న పనికి -ing verb ముందు is తప్పనిసరి; 'ఆడుతున్నారు' లో is కి వేరే మాట ఉండదు.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "he-she-s",
      wrong: "Everyone look very happy in this photo.",
      right: "Everyone looks very happy in this photo.",
      why: {
        en: "Everyone works like one person, so the verb takes s, even though Telugu అందరూ sounds like many.",
        te: "everyone ఒక్కరి లాగే పనిచేస్తుంది, అందుకే verb కి s; తెలుగులో 'అందరూ' చాలామంది లాగా వినిపించినా.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "readIt",
      kind: "label",
      heading: "City News, page 3",
      lines: [
        "PHOTO OF THE DAY",
        "Women dance around a giant Bathukamma at the tank bund in Warangal on Saturday evening.",
        "Hundreds of people are watching from the steps.",
        "Photo by Kavitha Rao",
      ],
      prompt: {
        en: "This caption is under a photo in the local newspaper. What is happening in the photo?",
        te: "ఊరి పేపర్‌లో ఒక ఫోటో కింద ఈ caption ఉంది. ఆ ఫోటోలో ఏం జరుగుతోంది?",
      },
      options: ["Women are dancing around a Bathukamma.", "Women are making a Bathukamma at home.", "People are swimming in the lake."],
      answer: 0,
      why: {
        en: "The second line says where the women dance and what they dance around.",
        te: "రెండో లైన్‌లో ఆడవాళ్ళు ఎక్కడ, దేని చుట్టూ ఆడుతున్నారో ఉంది.",
      },
      say: "Women dance around a giant Bathukamma at the tank bund in Warangal on Saturday evening.",
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "Everyone ___ dancing around the Bathukamma.",
      te: "అందరూ బతుకమ్మ చుట్టూ ఆడుతున్నారు.",
      options: ["is", "are", "were"],
      answer: 0,
      why: {
        en: "Everyone takes is, like one person, even though it means all the people.",
        te: "everyone అంటే అందరూ అయినా, ఒక్కరి లాగే is తీసుకుంటుంది.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "preposition",
      prompt: {
        en: "Tell the visitor that the two girls on the right side of the photo are posing for the camera.",
        te: "ఫోటోలో కుడి వైపు ఉన్న ఇద్దరు అమ్మాయిలు కెమెరాకి pose ఇస్తున్నారని అతిథికి చెప్పండి.",
      },
      options: [
        "The two girls on the right are posing for the camera.",
        "The two girls on the right is posing for the camera.",
        "The two girls in the right are posing for the camera.",
      ],
      answer: 0,
      why: {
        en: "Two girls take are, and the sides of a photo take on, never in.",
        te: "ఇద్దరు అమ్మాయిలు కాబట్టి are; ఫోటో పక్కలకి on వస్తుంది, in రాదు.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "state-ing",
      sentence: "In this photo, Rani is having a red silk saree.",
      wrongIndex: 5,
      fix: "In this photo, Rani is wearing a red silk saree.",
      why: {
        en: "For clothes in a photo, say is wearing; have is a state and takes no -ing.",
        te: "ఫోటోలో బట్టల గురించి is wearing అనాలి; have ఒక స్థితి, దానికి -ing రాదు.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "he-she-s",
      situation: {
        en: "The visitor asks how the people in this photo look. They all look happy.",
        te: "ఈ ఫోటోలో మనుషులు ఎలా కనిపిస్తున్నారని అతిథి అడిగారు. అందరూ సంతోషంగా కనిపిస్తున్నారు.",
      },
      expected: ["Everyone looks very happy.", "Everyone looks happy.", "They all look very happy."],
      options: ["Everyone looks very happy.", "Everyone look very happy.", "Everyone very happy."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      situation: {
        en: "In another photo, some men are playing drums near the lake. Tell the visitor.",
        te: "ఇంకో ఫోటోలో కొంతమంది మగవాళ్ళు చెరువు దగ్గర డప్పులు వాయిస్తున్నారు. అతిథికి చెప్పండి.",
      },
      expected: ["Some men are playing drums near the lake.", "The men are playing drums near the lake.", "They're playing drums near the lake."],
      options: [
        "Some men are playing drums near the lake.",
        "Some men is playing drums near the lake.",
        "Some men are play drums near the lake.",
      ],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Bathukamma photos for a visitor", te: "అతిథికి బతుకమ్మ ఫోటోలు" },
    scene: {
      en: "Ruth, a visitor from Shillong, is staying in your colony. You are showing her your Bathukamma photos on your phone.",
      te: "షిల్లాంగ్ నుంచి వచ్చిన రూత్ గారు మీ కాలనీలో ఉంటున్నారు. మీ ఫోన్‌లో బతుకమ్మ ఫోటోలు ఆవిడకి చూపిస్తున్నారు.",
    },
    partner: { en: "Ruth (a visitor from Shillong)", te: "రూత్ (షిల్లాంగ్ నుంచి వచ్చిన అతిథి)" },
    skills: [
      { id: "now", label: { en: "Saying what is happening", te: "ఏం జరుగుతోందో చెప్పడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Good evening! Your neighbour said you have photos of a flower festival.",
        te: "గుడ్ ఈవెనింగ్! మీ దగ్గర పూల పండగ ఫోటోలు ఉన్నాయని మీ పక్కింటివాళ్ళు చెప్పారు.",
        hint: { en: "Say yes, name the festival, and say what everyone is doing in the first photo.", te: "అవును అని, పండగ పేరు చెప్పి, మొదటి ఫోటోలో అందరూ ఏం చేస్తున్నారో చెప్పండి." },
        replies: [
          { say: "Yes, it's Bathukamma. Here, everyone is dancing around the flowers.", good: true, skill: "now" },
          { say: "Yes, it's Bathukamma. Here, everyone dancing around the flowers.", good: false, skill: "now", fixIt: "be" },
        ],
      },
      {
        partner: "How beautiful! Why are they all clapping?",
        te: "ఎంత అందంగా ఉంది! వాళ్ళంతా చప్పట్లు ఎందుకు కొడుతున్నారు?",
        hint: { en: "Explain that they are singing folk songs and clapping with the song.", te: "వాళ్ళు జానపద పాటలు పాడుతూ, పాటకి తగ్గట్టు చప్పట్లు కొడుతున్నారని చెప్పండి." },
        replies: [
          { say: "They're singing old folk songs and clapping along.", good: true, skill: "now" },
          {
            say: "You don't know Bathukamma? Everybody knows it!",
            good: false,
            skill: "polite",
            react: { en: "Sorry, it's my first time in Telangana.", te: "సారీ అండీ, తెలంగాణకి రావడం నాకు ఇదే మొదటిసారి." },
          },
        ],
      },
      {
        partner: "I see. And what is that man doing in this photo?",
        te: "అలాగా. ఈ ఫోటోలో ఆయన ఏం చేస్తున్నారు?",
        hint: { en: "Say what he is doing with the lamp, and what the others are doing.", te: "ఆయన దీపంతో ఏం చేస్తున్నారో, మిగతావాళ్ళు ఏం చేస్తున్నారో చెప్పండి." },
        replies: [
          { say: "He's lighting the lamp, and the others are watching.", good: true, skill: "now" },
          { say: "He lights the lamp, and the others watching.", good: false, skill: "now" },
        ],
      },
      {
        partner: "Thank you so much for showing me. I'd love to see it for real next year.",
        te: "చూపించినందుకు చాలా థాంక్స్. వచ్చే ఏడాది నేరుగా చూడాలని ఉంది.",
        hint: { en: "Invite her to come and dance with you all next year, and say goodbye kindly.", te: "వచ్చే ఏడాది వచ్చి మీతో కలిసి ఆడమని ఆవిడని పిలిచి, మర్యాదగా బై చెప్పండి." },
        replies: [
          { say: "You're welcome. Please come and join us next year!", good: true, skill: "polite" },
          { say: "You're welcome. Please come and join with us next year!", good: false, skill: "polite", fixIt: "preposition" },
        ],
      },
    ],
  },
};
