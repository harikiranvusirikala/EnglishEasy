import type { Lesson } from "../../types";

/**
 * Week 120, Day 2 (CURRICULUM §6): Checkpoint 9 — a photo described clearly on the phone, with describing photos (Week
 * 112), clear speech (Week 113) and a polite tone (Week 114): In this photo, we're all standing outside the new library.
 * It must be evening, because the lights are on.
 */
export const day: Lesson = {
  id: "stage4-review-photo-clearly-told",
  kind: "lesson",
  title: { en: "A Photo, Clearly Told", te: "ఫోటో, స్పష్టంగా" },
  subtitle: "In this photo, we're all standing …",
  summary: {
    en: "Describe a photo to someone who can't see it, clearly and politely, even on a bad line: In this photo, we're all standing outside the new library. It must be evening, because the lights are on.",
    te: "ఫోటో చూడలేని వాళ్ళకి, లైన్ బాగాలేకపోయినా, స్పష్టంగా, మర్యాదగా వివరించండి: In this photo, we're all standing outside the new library. It must be evening, because the lights are on.",
  },
  seo: {
    title: "Describing a Photo Clearly on the Phone in English for Telugu Speakers",
    description:
      "Say In this photo, we're all standing outside the library and Sorry, the line is breaking up. A lesson for Telugu speakers.",
  },
  pattern: [
    { text: "we", role: "who" },
    { text: "are all standing", role: "action" },
    { text: "outside the new library", role: "what" },
  ],
  core: [
    { en: "In this photo, we're all standing outside the new library.", te: "ఈ ఫోటోలో, మేమంతా కొత్త లైబ్రరీ బయట నిల్చున్నాం.", extra: ["stand"] },
    { en: "It must be evening, because the lights are on.", te: "లైట్లు వెలుగుతున్నాయి కాబట్టి, సాయంత్రం అయ్యుంటుంది.", extra: ["so"] },
    { en: "Sorry, the line is breaking up. Can you hear me now?", te: "సారీ, లైన్ కట్ అవుతోంది. ఇప్పుడు వినిపిస్తోందా?", extra: ["listen"] },
    { en: "The lady cutting the ribbon is our oldest member.", te: "రిబ్బన్ కట్ చేస్తున్నావిడ మా క్లబ్‌లో అందరికంటే పెద్ద మెంబర్.", extra: ["she"] },
    { en: "Let me say that again, a little more slowly.", te: "అది మళ్ళీ చెప్తాను, ఇంకొంచెం మెల్లగా.", extra: ["slow"] },
    { en: "Behind them, you can see the big reading hall.", te: "వాళ్ళ వెనకాల పెద్ద రీడింగ్ హాల్ కనిపిస్తోంది.", extra: ["back"] },
    { en: "I'll send you the photo, so you can see it yourself.", te: "ఫోటో మీకు పంపిస్తాను, మీరే చూడొచ్చు.", extra: ["sending"] },
  ],
  key: [0, 1, 2, 4],
  tryToday: {
    en: "Pick a photo on your phone. Describe it aloud in four sentences: where it was, who is in it, what they're doing, and one guess with must be.",
    te: "మీ ఫోన్‌లో ఒక ఫోటో తీసుకోండి. నాలుగు వాక్యాల్లో పైకి వివరించండి: ఎక్కడ, ఎవరున్నారు, ఏం చేస్తున్నారు, must be తో ఒక ఊహ.",
  },
  words: [
    { en: "breaking up", te: "(ఫోన్ లైన్) మధ్య మధ్యలో కట్ అవ్వడం" },
    { en: "loud and clear", te: "బాగా, స్పష్టంగా వినిపిస్తోంది" },
    { en: "ribbon", te: "రిబ్బన్" },
    { en: "inauguration", te: "ప్రారంభోత్సవం" },
    { en: "plaque", te: "పేరు చెక్కిన ఫలకం, శిలాఫలకం" },
  ],
  grammar: ["present-continuous", "there-is-are", "might-may", "pronunciation", "politeness-softening"],
  topics: ["phone", "people", "technology"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Describe it clearly", te: "స్పష్టంగా వివరించండి" },
      body: {
        en: "On the phone, the other person can't see the photo. Say where people are and what they're doing, guess with must be, and speak slowly when the line is bad.",
        te: "ఫోన్‌లో అవతలివాళ్ళకి ఫోటో కనిపించదు. ఎవరు ఎక్కడున్నారో, ఏం చేస్తున్నారో చెప్పండి; ఊహకి must be; లైన్ బాగాలేకపోతే మెల్లగా మాట్లాడండి.",
      },
      bridge: {
        te: ["ఈ ఫోటోలో", "మేమంతా", "లైబ్రరీ బయట", "నిల్చున్నాం"],
        en: [
          { text: "we", role: "who" },
          { text: "are all standing", role: "action" },
          { text: "outside the new library", role: "what" },
        ],
      },
      examples: [
        { en: "In this photo, we're all standing outside the new library.", te: "ఈ ఫోటోలో, మేమంతా కొత్త లైబ్రరీ బయట నిల్చున్నాం." },
        { en: "Behind them, you can see the big reading hall.", te: "వాళ్ళ వెనకాల పెద్ద రీడింగ్ హాల్ కనిపిస్తోంది." },
        { en: "It must be evening, because the lights are on.", te: "లైట్లు వెలుగుతున్నాయి కాబట్టి, సాయంత్రం అయ్యుంటుంది." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Four tools for a photo", te: "ఫోటో చెప్పడానికి నాలుగు దారులు" },
      items: [
        {
          form: "there is, there are",
          useFor: { en: "Say what is in the photo.", te: "ఫోటోలో ఏమేం ఉన్నాయో చెప్పడానికి." },
          example: { en: "There's a big plaque near the door.", te: "తలుపు దగ్గర ఒక పెద్ద శిలాఫలకం ఉంది." },
        },
        {
          form: "is, are + -ing",
          useFor: { en: "Say what people are doing.", te: "ఎవరు ఏం చేస్తున్నారో చెప్పడానికి." },
          example: { en: "The children are clapping in the front row.", te: "ముందు వరుసలో పిల్లలు చప్పట్లు కొడుతున్నారు." },
        },
        {
          form: "must be",
          useFor: { en: "A sure guess from what you see.", te: "కనిపించేదాన్ని బట్టి గట్టి ఊహ." },
          example: { en: "It must be evening, because the lights are on.", te: "లైట్లు వెలుగుతున్నాయి కాబట్టి, సాయంత్రం అయ్యుంటుంది." },
        },
        {
          form: "Let me say that again",
          useFor: { en: "When the line is bad, repeat slowly.", te: "లైన్ బాగాలేనప్పుడు, మెల్లగా మళ్ళీ చెప్పడానికి." },
          example: { en: "Let me say that again, a little more slowly.", te: "అది మళ్ళీ చెప్తాను, ఇంకొంచెం మెల్లగా." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "article",
      wrong: "In this photo, we're standing outside new library.",
      right: "In this photo, we're standing outside the new library.",
      why: {
        en: "One library that both of you know needs the; Telugu has no word for the, so it gets dropped.",
        te: "మీ ఇద్దరికీ తెలిసిన ఒక్క లైబ్రరీకి the కావాలి; తెలుగులో the లాంటి పదం లేదు కాబట్టి వదిలేస్తాం.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "state-ing",
      wrong: "Hello? Hello? Are you hearing me?",
      right: "Hello? Can you hear me?",
      why: {
        en: "Hear just happens to you, it is not an action, so on the phone English asks Can you hear me.",
        te: "hear మనకి తెలీకుండానే జరిగేది, చేసే పని కాదు; అందుకే ఫోన్‌లో ఇంగ్లీష్‌లో Can you hear me అని అడుగుతారు.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "Imran asks where you are in the photo. You are standing between Rahim and Sita.",
        te: "ఫోటోలో మీరు ఎక్కడున్నారని ఇమ్రాన్ గారు అడుగుతున్నారు. మీరు రహీమ్ గారికి, సీత గారికి మధ్యలో నిల్చున్నారు.",
      },
      options: [
        "I'm the one standing between Rahim and Sita.",
        "I'm the one standing in between of Rahim and Sita.",
        "I'm the one who standing between Rahim and Sita.",
      ],
      answer: 0,
      why: {
        en: "Between takes two names joined by and, with no of; who would also need is before standing.",
        te: "between తర్వాత and తో రెండు పేర్లు, of రాదు; who వాడితే standing ముందు is కూడా కావాలి.",
      },
    },
    {
      id: "p2",
      type: "readIt",
      kind: "message",
      heading: "English Club group",
      lines: [
        "Photos from Sunday's inauguration are here!",
        "Photo 1: Kamala cutting the ribbon.",
        "Photo 2: All the members outside the main door.",
        "Photo 3: The new plaque with our club's name.",
        "The full album will be on our page by Friday.",
        "Please don't forward these photos outside the group.",
      ],
      prompt: { en: "What can you see in the third photo?", te: "మూడో ఫోటోలో ఏం కనిపిస్తుంది?" },
      options: ["The new plaque with the club's name", "Kamala cutting the ribbon", "All the members at the main door"],
      answer: 0,
      why: {
        en: "The line for photo three is about the new plaque; the ribbon and the door are in photos one and two.",
        te: "మూడో ఫోటో లైన్ కొత్త ఫలకం గురించి; రిబ్బన్, తలుపు ఒకటి, రెండు ఫోటోల్లో ఉన్నాయి.",
      },
    },
    {
      id: "p3",
      type: "choose",
      prompt: {
        en: "On the phone, you ask Imran: Can you hear me now? He says: Yes, loud and clear! What does he mean?",
        te: "ఫోన్‌లో 'Can you hear me now?' అని ఇమ్రాన్ గారిని అడిగారు. ఆయన 'Yes, loud and clear!' అన్నారు. ఆయన ఉద్దేశం ఏంటి?",
      },
      options: ["He can hear you very well.", "You are speaking too loudly.", "He wants you to speak more clearly."],
      answer: 0,
      why: {
        en: "Loud and clear is a happy phone reply; it means every word is reaching him well.",
        te: "loud and clear అనేది ఫోన్‌లో సంతోషంగా ఇచ్చే జవాబు; ప్రతి మాటా బాగా వినిపిస్తోందని అర్థం.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "plural",
      sentence: "There are two plaque near the main door.",
      wrongIndex: 3,
      fix: "There are two plaques near the main door.",
      why: {
        en: "After a number above one, a thing you can count takes s: two photos, three chairs.",
        te: "ఒకటి కంటే ఎక్కువ సంఖ్య తర్వాత, లెక్కపెట్టే వస్తువుకి s కావాలి: two photos, three chairs.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "question",
      situation: {
        en: "Imran is telling you something about the photo, but the line is bad and you miss the end. Ask him to repeat it politely.",
        te: "ఇమ్రాన్ గారు ఫోటో గురించి ఏదో చెప్తున్నారు, కానీ లైన్ బాగాలేక చివరి మాటలు వినిపించలేదు. మర్యాదగా మళ్ళీ చెప్పమని అడగండి.",
      },
      expected: ["Sorry, the line is bad. Could you say that again?", "Sorry, could you repeat that, please?", "Sorry, I didn't catch that."],
      options: ["Sorry, the line is bad. Could you say that again?", "What? Say again.", "Sorry, the line is bad. What you said?"],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      situation: {
        en: "Imran asks why everyone in the photo is holding an umbrella. You think it was raining that day.",
        te: "ఫోటోలో అందరూ గొడుగులు ఎందుకు పట్టుకున్నారని ఇమ్రాన్ గారు అడుగుతున్నారు. ఆ రోజు వర్షం పడుతూ ఉండి ఉంటుందని మీ ఊహ.",
      },
      expected: ["It must have been raining.", "It must have been raining that day.", "I think it was raining."],
      options: ["It must have been raining that day.", "It must be raining that day.", "It must have rain that day."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "A photo on a bad line", te: "బాగాలేని లైన్‌లో ఫోటో కబుర్లు" },
    scene: {
      en: "Your friend Imran couldn't come to the new library's inauguration. He calls you, and you describe a photo on your phone. The line is not good.",
      te: "కొత్త లైబ్రరీ ప్రారంభోత్సవానికి మీ స్నేహితుడు ఇమ్రాన్ గారు రాలేకపోయారు. ఆయన ఫోన్ చేశారు; మీ ఫోన్‌లో ఉన్న ఒక ఫోటోని వివరిస్తున్నారు. లైన్ బాగాలేదు.",
    },
    partner: { en: "Imran (a friend)", te: "ఇమ్రాన్ (స్నేహితుడు)" },
    voice: "b",
    skills: [
      { id: "clear", label: { en: "Speaking clearly", te: "స్పష్టంగా మాట్లాడటం" } },
      { id: "describe", label: { en: "Describing a photo", te: "ఫోటో వివరించడం" } },
      { id: "polite", label: { en: "Polite tone", te: "మర్యాదైన మాట తీరు" } },
    ],
    turns: [
      {
        partner: "Hello? Sorry I missed the inauguration! Can you tell me about the photos?",
        te: "హలో? ప్రారంభోత్సవానికి రాలేకపోయాను, సారీ! ఫోటోల గురించి చెప్తారా?",
        hint: { en: "Say the line is breaking up, and check that he can hear you.", te: "లైన్ కట్ అవుతోందని చెప్పి, మీ మాట వినిపిస్తోందో లేదో అడగండి." },
        replies: [
          { say: "Sorry, the line is breaking up. Can you hear me now?", good: true, skill: "clear" },
          { say: "Hello? Hello? Are you hearing me now?", good: false, skill: "clear", fixIt: "state-ing" },
        ],
      },
      {
        partner: "Yes, loud and clear now. So, what's in the photo?",
        te: "ఆ, ఇప్పుడు బాగా వినిపిస్తోంది. అయితే, ఫోటోలో ఏముంది?",
        hint: { en: "Say where everyone is standing in the photo.", te: "ఫోటోలో అందరూ ఎక్కడ నిల్చున్నారో చెప్పండి." },
        replies: [
          { say: "In this photo, we're all standing outside the new library.", good: true, skill: "describe" },
          { say: "In this photo, we all standing outside the new library.", good: false, skill: "describe", fixIt: "be" },
        ],
      },
      {
        partner: "Sorry, it cut out again. Who's cutting the ribbon?",
        te: "సారీ, మళ్ళీ కట్ అయింది. రిబ్బన్ ఎవరు కట్ చేస్తున్నారు?",
        hint: {
          en: "Repeat it slowly and tell him who it is, without sounding annoyed.",
          te: "విసుగు కనిపించకుండా, మెల్లగా మళ్ళీ చెప్పి, ఎవరో చెప్పండి.",
        },
        replies: [
          { say: "Let me say that again, slowly. It's Kamala, our oldest member.", good: true, skill: "clear" },
          {
            say: "I just told you! Can't you listen properly?",
            good: false,
            skill: "polite",
            react: { en: "Sorry, sorry! The line is really bad on my side.", te: "సారీ, సారీ! నా వైపు లైన్ నిజంగా బాగాలేదు." },
          },
          { say: "Let me say that again, slowly. It's Kamala, she is our oldest member.", good: false, skill: "clear" },
        ],
      },
      {
        partner: "Oh, Kamala! Wonderful. Can you send me the photo?",
        te: "ఓ, కమల గారా! చాలా బాగుంది. ఆ ఫోటో నాకు పంపిస్తారా?",
        hint: { en: "Say yes, you'll send it now, and say goodbye.", te: "అలాగే, ఇప్పుడే పంపిస్తానని చెప్పి, బై చెప్పండి." },
        replies: [
          { say: "Of course. I'll send it right now, so you can see it yourself. Bye!", good: true, skill: "polite" },
          { say: "Of course. I'll sending it right now. Bye!", good: false, skill: "polite" },
        ],
      },
    ],
  },
};
