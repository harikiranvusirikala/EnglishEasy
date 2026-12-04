import type { Lesson } from "../../types";

/**
 * Week 107, Day 2 (CURRICULUM §6): Checkpoint 8 — listen and pass it on: key facts from long announcements and talks
 * (Week 101) and reported speech (Weeks 57, 86), around a hospital health talk.
 */
export const day: Lesson = {
  id: "speaking-up-listen-and-pass-on",
  kind: "lesson",
  title: { en: "Listen and Pass It On", te: "విని, ఇంకొకరికి చెప్పడం" },
  subtitle: "key facts and what they said",
  summary: {
    en: "Catch the key facts of an announcement or a talk, and pass them on: They said the train would leave, the doctor told us to come back.",
    te: "అనౌన్స్‌మెంట్ లేదా ప్రసంగంలో ముఖ్యమైన విషయాలు పట్టుకుని, ఇంకొకరికి చెప్పండి: They said the train would leave, the doctor told us to come back.",
  },
  seo: {
    title: "Passing On an Announcement or a Talk in English for Telugu Speakers",
    description:
      "Say The doctor said we should bring our old reports. A checkpoint lesson for Telugu speakers on passing on announcements and talks.",
  },
  pattern: [
    { text: "They", role: "who" },
    { text: "announced", role: "action" },
    { text: "that the train would leave", role: "what" },
    { text: "from platform six", role: "what" },
  ],
  core: [
    { en: "The doctor said we should bring our old reports.", te: "పాత రిపోర్టులు తెచ్చుకోమని డాక్టర్ గారు చెప్పారు.", extra: ["told"] },
    { en: "They announced that the train would leave from platform six.", te: "రైలు ఆరో ప్లాట్‌ఫాం నుంచి బయల్దేరుతుందని అనౌన్స్ చేశారు.", extra: ["will"] },
    { en: "In a nutshell, the doctor wants us to eat less salt.", te: "క్లుప్తంగా చెప్పాలంటే, మనం ఉప్పు తక్కువ తినాలని డాక్టర్ గారు అంటున్నారు.", extra: ["salts"] },
    { en: "The nurse asked if we had eaten breakfast.", te: "మేము టిఫిన్ చేశామా అని నర్సు గారు అడిగారు.", extra: ["did"] },
    { en: "He told us to come back after two weeks.", te: "రెండు వారాల తర్వాత మళ్ళీ రమ్మని ఆయన చెప్పారు.", extra: ["said"] },
    { en: "Let me give you the main points of the talk.", te: "ప్రసంగంలోని ముఖ్యమైన విషయాలు మీకు చెప్తాను.", extra: ["point"] },
    { en: "They gave out a handout, so I didn't need to take notes.", te: "ఒక కాగితం ఇచ్చారు, అందుకే నేను నోట్స్ రాసుకోవాల్సిన అవసరం రాలేదు.", extra: ["needed"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Listen to one announcement or news item today. Tell someone the key facts in two sentences, starting with They said …",
    te: "ఈ రోజు ఒక అనౌన్స్‌మెంట్ లేదా వార్త వినండి. ముఖ్యమైన విషయాలు రెండు వాక్యాల్లో ఎవరికైనా చెప్పండి; They said … తో మొదలుపెట్టండి.",
  },
  words: [
    { en: "gist", te: "సారాంశం, మొత్తం విషయం" },
    { en: "main points", te: "ముఖ్యమైన విషయాలు" },
    { en: "handout", te: "చదువుకోవడానికి ఇచ్చే కాగితం" },
    { en: "take notes", te: "నోట్స్ రాసుకోవడం" },
    { en: "in a nutshell", te: "క్లుప్తంగా చెప్పాలంటే" },
  ],
  grammar: ["reported-speech", "question-words", "prepositions"],
  topics: ["health", "transport", "people"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Hear it, pick the facts, pass it on", te: "విని, ముఖ్యమైనవి పట్టుకుని, చెప్పడం" },
      body: {
        en: "When you pass on a talk, give the main points, not every word. Move the verb one step back: will becomes would, is becomes was.",
        te: "ప్రసంగం ఇంకొకరికి చెప్పేటప్పుడు ప్రతి మాట కాదు, ముఖ్యమైనవే చెప్పండి. verb ఒక అడుగు వెనక్కి: will → would, is → was.",
      },
      bridge: {
        te: ["డాక్టర్ గారు", "పాత రిపోర్టులు", "తెచ్చుకోమని", "చెప్పారు"],
        en: [
          { text: "The doctor", role: "who" },
          { text: "said", role: "action" },
          { text: "we should bring", role: "what" },
          { text: "our old reports", role: "what" },
        ],
      },
      examples: [
        { en: "The doctor said we should bring our old reports.", te: "పాత రిపోర్టులు తెచ్చుకోమని డాక్టర్ గారు చెప్పారు." },
        { en: "They announced that the train would leave from platform six.", te: "రైలు ఆరో ప్లాట్‌ఫాం నుంచి బయల్దేరుతుందని అనౌన్స్ చేశారు." },
        { en: "The nurse asked if we had eaten breakfast.", te: "మేము టిఫిన్ చేశామా అని నర్సు గారు అడిగారు." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Passing on what was said", te: "చెప్పింది ఇంకొకరికి చెప్పడం" },
      items: [
        {
          form: "said (that) …",
          useFor: { en: "A statement: will becomes would, is becomes was.", te: "మామూలు మాట: will → would, is → was." },
          example: { en: "The speaker said the camp would be free.", te: "క్యాంప్ ఉచితం అని మాట్లాడినావిడ చెప్పారు." },
        },
        {
          form: "asked if …",
          useFor: { en: "A yes or no question: if, then the normal order.", te: "అవును / కాదు ప్రశ్న: if, తర్వాత మామూలు వరుస." },
          example: { en: "The doctor asked if anyone had diabetes.", te: "ఎవరికైనా షుగర్ ఉందా అని డాక్టర్ గారు అడిగారు." },
        },
        {
          form: "asked when / what …",
          useFor: { en: "A question word: normal order, and no did.", te: "ప్రశ్న పదం ఉంటే: మామూలు వరుస, did రాదు." },
          example: { en: "She asked when the next camp was.", te: "తర్వాతి క్యాంప్ ఎప్పుడని ఆవిడ అడిగారు." },
        },
        {
          form: "told us to …",
          useFor: { en: "An instruction: told, the person, then to.", te: "సూచన: told, మనిషి, తర్వాత to." },
          example: { en: "He told us to drink more water.", te: "నీళ్ళు ఎక్కువ తాగమని ఆయన చెప్పారు." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "question",
      wrong: "The nurse asked did we have breakfast.",
      right: "The nurse asked if we had breakfast.",
      why: {
        en: "A passed-on yes or no question uses if and the normal order, with no did.",
        te: "ఇంకొకరి అవును / కాదు ప్రశ్న చెప్పేటప్పుడు if, మామూలు వరుస వాడాలి; did రాదు.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      wrong: "He said me to bring the reports.",
      right: "He told me to bring the reports.",
      why: {
        en: "Said takes no person after it; with a person, use told: told me, told us.",
        te: "said తర్వాత మనిషి రాదు; మనిషి ఉంటే told వాడాలి: told me, told us.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "The announcement said: The train will leave from platform six. Tell your friend.",
        te: "అనౌన్స్‌మెంట్‌లో 'The train will leave from platform six' అన్నారు. మీ స్నేహితులకి చెప్పండి.",
      },
      options: [
        "They said the train would leave from platform six.",
        "They said the train would leaves from platform six.",
        "They said would the train leave from platform six.",
      ],
      answer: 0,
      why: {
        en: "When you pass it on, will moves back to would, and the verb after would stays plain.",
        te: "ఇంకొకరికి చెప్పేటప్పుడు will, would అవుతుంది; would తర్వాత verb మామూలుగానే ఉంటుంది.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      fixIt: "preposition",
      sentence: "The doctor explained ___ how to check our sugar at home.",
      te: "ఇంట్లోనే షుగర్ ఎలా చెక్ చేసుకోవాలో డాక్టర్ గారు మాకు వివరించారు.",
      options: ["to us", "us", "about us"],
      answer: 0,
      why: {
        en: "Explain needs to before the person; Telugu మాకు has no extra word, so we drop to.",
        te: "explain తర్వాత మనిషి ముందు to కావాలి; తెలుగు 'మాకు' లో వేరే పదం ఉండదు, అందుకే to వదిలేస్తాం.",
      },
    },
    {
      id: "p3",
      type: "choose",
      prompt: {
        en: "You heard: The sugar camp is on Sunday at nine in the community hall. Please come without breakfast. Many doctors have given their time. Pass on the key facts.",
        te: "మీరు విన్నది: షుగర్ క్యాంప్ ఆదివారం తొమ్మిదింటికి కమ్యూనిటీ హాల్‌లో. టిఫిన్ చేయకుండా రండి. చాలా మంది డాక్టర్లు టైమ్ ఇచ్చారు. ముఖ్యమైన విషయాలు చెప్పండి.",
      },
      options: [
        "It's on Sunday at nine in the community hall. Come without breakfast.",
        "It's on Sunday at nine in the community hall. Have breakfast first.",
        "Many doctors have given their time for the camp.",
      ],
      answer: 0,
      why: {
        en: "Key facts are the day, the time, the place and what to do; thanks to the doctors is extra detail.",
        te: "ముఖ్యమైనవి రోజు, టైమ్, చోటు, ఏం చేయాలో; డాక్టర్లకి థాంక్స్ అనేది అదనపు విషయం.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "plural",
      sentence: "The doctor said we should walk for thirty minute every day.",
      wrongIndex: 8,
      fix: "The doctor said we should walk for thirty minutes every day.",
      why: {
        en: "After a number above one, the word takes s, even a time word like minute.",
        te: "ఒకటి కంటే ఎక్కువ సంఖ్య తర్వాత పదానికి s కావాలి; minute లాంటి టైమ్ పదాలకి కూడా.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "question",
      situation: {
        en: "Your friend Rani asks what the doctor asked you. He asked how often you walk.",
        te: "డాక్టర్ గారు మిమ్మల్ని ఏం అడిగారని మీ స్నేహితురాలు రాణి గారు అడుగుతున్నారు. మీరు ఎంత తరచుగా నడుస్తారని ఆయన అడిగారు.",
      },
      expected: ["He asked how often I walked.", "He asked me how often I walk.", "He wanted to know how often I walked."],
      options: ["He asked how often I walked.", "He asked how often did I walk.", "He asked how often do I walk."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "article",
      situation: {
        en: "A neighbour missed the health talk and asks what it was about. Give the gist in one line: less salt and more walking.",
        te: "ఆరోగ్య ప్రసంగానికి రాలేకపోయిన పక్కింటివాళ్ళు అది దేని గురించని అడుగుతున్నారు. ఒక్క లైన్‌లో సారాంశం చెప్పండి: ఉప్పు తక్కువ, నడక ఎక్కువ.",
      },
      expected: [
        "In a nutshell, eat less salt and walk more.",
        "The doctor said we should eat less salt and walk more.",
        "The gist was less salt and more walking.",
      ],
      options: ["In a nutshell, eat less salt and walk more.", "In nutshell, eat less salt and walk more.", "In a nutshell, eat less salts and walk more."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Passing on the health talk", te: "ఆరోగ్య ప్రసంగం విషయాలు చెప్పడం" },
    scene: {
      en: "Your friend Rani missed the doctor's talk on knee pain at the hospital. She calls you to ask about it.",
      te: "హాస్పిటల్‌లో మోకాళ్ళ నొప్పి మీద జరిగిన డాక్టర్ గారి ప్రసంగానికి మీ స్నేహితురాలు రాణి గారు రాలేకపోయారు. దాని గురించి అడగడానికి మీకు ఫోన్ చేశారు.",
    },
    partner: { en: "Rani (a friend)", te: "రాణి (స్నేహితురాలు)" },
    skills: [
      { id: "pass", label: { en: "Passing it on", te: "ఇంకొకరికి చెప్పడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Hello! I'm sorry I missed the health talk. Was it useful?",
        te: "హలో! ఆరోగ్య ప్రసంగానికి రాలేకపోయాను, సారీ. ఉపయోగపడిందా?",
        hint: { en: "Say it was very useful, and offer to give her the main points.", te: "చాలా ఉపయోగపడిందని చెప్పి, ముఖ్యమైన విషయాలు చెప్తానని అనండి." },
        replies: [
          { say: "Yes, very useful! Let me give you the main points.", good: true, skill: "pass" },
          { say: "Yes, very useful! Let me give you main points of talk.", good: false, skill: "pass", fixIt: "article" },
        ],
      },
      {
        partner: "Thank you. What did the doctor say about exercise?",
        te: "థాంక్స్. వ్యాయామం గురించి డాక్టర్ గారు ఏం చెప్పారు?",
        hint: { en: "Pass on her advice: walk slowly for twenty minutes every morning.", te: "ఆవిడ సలహా చెప్పండి: రోజూ పొద్దున ఇరవై నిమిషాలు మెల్లగా నడవాలి." },
        replies: [
          { say: "She said we should walk slowly for twenty minutes every morning.", good: true, skill: "pass" },
          { say: "She said we should walks slowly for twenty minutes every morning.", good: false, skill: "pass" },
        ],
      },
      {
        partner: "And did anyone ask about painkillers?",
        te: "మరి నొప్పి మాత్రల గురించి ఎవరైనా అడిగారా?",
        hint: { en: "Say a man asked if they were safe, and pass on the doctor's answer: only with a doctor's advice.", te: "అవి సురక్షితమేనా అని ఒకాయన అడిగారని, డాక్టర్ గారి జవాబు చెప్పండి: డాక్టర్ సలహాతోనే." },
        replies: [
          { say: "A man asked if they were safe. She said only with a doctor's advice.", good: true, skill: "pass" },
          { say: "A man asked were they safe. She said only with a doctor's advice.", good: false, skill: "pass", fixIt: "question" },
          {
            say: "Why didn't you just come? I'm not your secretary.",
            good: false,
            skill: "polite",
            react: { en: "Sorry, you're right. I'll try to come next time.", te: "సారీ అండీ, నిజమే. ఈసారి తప్పకుండా రావడానికి ప్రయత్నిస్తాను." },
          },
        ],
      },
      {
        partner: "That's so helpful. Did they give anything to take home?",
        te: "చాలా ఉపయోగపడింది. ఇంటికి తీసుకెళ్ళడానికి ఏమైనా ఇచ్చారా?",
        hint: { en: "Say yes, a handout, and offer to send her a photo of it.", te: "అవును, ఒక కాగితం ఇచ్చారని చెప్పి, దాని ఫోటో పంపిస్తానని అనండి." },
        replies: [
          { say: "Yes, they gave out a handout. I'll send you a photo of it.", good: true, skill: "pass" },
          { say: "Yes, they gave out a handout. I'll sending you a photo of it.", good: false, skill: "pass" },
        ],
      },
      {
        partner: "Thank you so much. You're a good friend!",
        te: "చాలా థాంక్స్. మీరు నిజంగా మంచి స్నేహితులు!",
        hint: { en: "Reply warmly, and say goodbye.", te: "ఆప్యాయంగా జవాబిచ్చి, బై చెప్పండి." },
        replies: [
          { say: "Happy to help! Take care of your knees. Bye!", good: true, skill: "polite" },
          {
            say: "Okay. Next time, don't miss it. Bye.",
            good: false,
            skill: "polite",
            react: { en: "Oh! All right, I won't. Bye, then.", te: "ఓ! సరేనండీ, మిస్ అవ్వను. ఉంటాను మరి." },
          },
        ],
      },
    ],
  },
};
