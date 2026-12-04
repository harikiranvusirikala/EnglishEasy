import type { Lesson } from "../../types";

/**
 * Week 94, Day 1 (CURRICULUM §6): Checkpoint 7 — catching up again, with the present tenses together (Week 81), the past
 * perfect (Week 82) and reported questions (Week 86): I've been meaning to call you. When I called last time, you had just
 * left for Chennai.
 */
export const day: Lesson = {
  id: "longer-talk-catching-up-again",
  kind: "lesson",
  title: { en: "Catching Up Again", te: "మళ్ళీ కలిసినప్పుడు" },
  subtitle: "I've been meaning to call you",
  summary: {
    en: "Catch up with someone you haven't seen for years, using every tense you know: I've been meaning to call you. When I called last time, you had just left for Chennai.",
    te: "ఏళ్ళ తర్వాత కలిసినవాళ్ళతో, మీకు తెలిసిన tenses అన్నీ వాడి కబుర్లు చెప్పండి: I've been meaning to call you. When I called last time, you had just left for Chennai.",
  },
  seo: {
    title: "Catching Up With a Former Colleague in English for Telugu Speakers",
    description:
      "Say I've been meaning to call you and When I called, you had just left. A lesson for Telugu speakers on long catch-up talks.",
  },
  pattern: [
    { text: "I", role: "who" },
    { text: "have been meaning", role: "action" },
    { text: "to call you", role: "what" },
  ],
  core: [
    { en: "I've been meaning to call you.", te: "మీకు ఫోన్ చేయాలని చాలా రోజులుగా అనుకుంటున్నాను.", extra: ["am"] },
    {
      en: "When I called last time, you had just left for Chennai.",
      te: "పోయినసారి నేను ఫోన్ చేసినప్పుడు, మీరు అప్పుడే చెన్నైకి బయల్దేరి వెళ్ళిపోయారు.",
      extra: ["have"],
    },
    { en: "How long have you been coming to this branch?", te: "ఎన్నాళ్ళుగా ఈ బ్రాంచ్‌కి వస్తున్నారు?", extra: ["are"] },
    { en: "Someone told me you had moved to Chennai for good.", te: "మీరు ఇక శాశ్వతంగా చెన్నైకి వెళ్ళిపోయారని ఎవరో చెప్పారు.", extra: ["has"] },
    { en: "No, I moved back to Vijayawada last year.", te: "లేదు, పోయిన సంవత్సరం మళ్ళీ విజయవాడకి వచ్చేశాను.", extra: ["have"] },
    { en: "The clerk asked if I had brought my passbook.", te: "పాస్‌బుక్ తెచ్చారా అని క్లర్క్ గారు అడిగారు.", extra: ["did"] },
    { en: "How time flies! We worked together for twenty years.", te: "కాలం ఎంత త్వరగా గడిచిపోయింది! మనం ఇరవై ఏళ్ళు కలిసి పనిచేశాం.", extra: ["since"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Call or message someone you haven't spoken to for a long time. Start with: I've been meaning to call you.",
    te: "చాలా కాలంగా మాట్లాడని ఎవరికైనా ఫోన్ గానీ మెసేజ్ గానీ చేయండి. I've been meaning to call you తో మొదలుపెట్టండి.",
  },
  words: [
    { en: "been meaning to", te: "(చేయాలని) చాలా రోజులుగా అనుకుంటూ ఉండటం" },
    { en: "for good", te: "శాశ్వతంగా, ఇక అక్కడే" },
    { en: "move back", te: "(పాత ఊరికి) తిరిగి వచ్చేయడం" },
    { en: "long time no see", te: "కలిసి చాలా రోజులైంది!" },
    { en: "how time flies", te: "కాలం ఎంత త్వరగా గడిచిపోతుందో!" },
  ],
  grammar: ["present-perfect-continuous", "past-perfect", "reported-speech", "present-perfect"],
  topics: ["people", "bank", "feelings"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Every tense in one catch-up", te: "ఒకే కబుర్లలో అన్ని tenses" },
      body: {
        en: "A long catch-up mixes tenses. From then until now: I've been meaning to. The earlier past: you had just left. What someone asked: The clerk asked if I had …",
        te: "పెద్ద కబుర్లలో tenses కలిసి వస్తాయి: అప్పటి నుంచి ఇప్పటి దాకా I've been meaning to; అంతకు ముందు జరిగింది you had just left. ఎవరైనా అడిగింది చెప్పాలంటే The clerk asked if I had …",
      },
      bridge: {
        te: ["మీకు", "ఫోన్ చేయాలని", "అనుకుంటున్నాను"],
        en: [
          { text: "I", role: "who" },
          { text: "have been meaning", role: "action" },
          { text: "to call you", role: "what" },
        ],
      },
      examples: [
        { en: "I've been meaning to call you.", te: "మీకు ఫోన్ చేయాలని చాలా రోజులుగా అనుకుంటున్నాను." },
        { en: "When I called last time, you had just left for Chennai.", te: "పోయినసారి నేను ఫోన్ చేసినప్పుడు, మీరు అప్పుడే చెన్నైకి బయల్దేరి వెళ్ళిపోయారు." },
        { en: "The clerk asked if I had brought my passbook.", te: "పాస్‌బుక్ తెచ్చారా అని క్లర్క్ గారు అడిగారు." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Which tense for which news?", te: "ఏ విషయానికి ఏ tense?" },
      items: [
        {
          form: "have been + -ing",
          useFor: { en: "Something from then until now.", te: "అప్పటి నుంచి ఇప్పటి వరకు జరుగుతున్నది." },
          example: { en: "How long have you been coming to this branch?", te: "ఎన్నాళ్ళుగా ఈ బ్రాంచ్‌కి వస్తున్నారు?" },
        },
        {
          form: "had + left",
          useFor: { en: "The earlier of two past things.", te: "గతంలో జరిగిన రెండింటిలో ముందు జరిగింది." },
          example: { en: "When I called last time, you had just left for Chennai.", te: "పోయినసారి నేను ఫోన్ చేసినప్పుడు, మీరు అప్పుడే చెన్నైకి బయల్దేరి వెళ్ళిపోయారు." },
        },
        {
          form: "moved, worked",
          useFor: { en: "A finished time: last year, in those days.", te: "అయిపోయిన టైమ్: last year, ఆ రోజుల్లో." },
          example: { en: "No, I moved back to Vijayawada last year.", te: "లేదు, పోయిన సంవత్సరం మళ్ళీ విజయవాడకి వచ్చేశాను." },
        },
        {
          form: "asked if, told me",
          useFor: { en: "Passing on what someone asked or said.", te: "ఎవరైనా అడిగింది, చెప్పింది ఇంకొకరికి చెప్పడానికి." },
          example: { en: "Someone told me you had moved to Chennai for good.", te: "మీరు ఇక శాశ్వతంగా చెన్నైకి వెళ్ళిపోయారని ఎవరో చెప్పారు." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "state-ing",
      wrong: "Are you remembering our old manager?",
      right: "Do you remember our old manager?",
      why: {
        en: "Remember happens in the mind, it is not an action, so it takes no -ing. Ask with Do you.",
        te: "remember మనసులో జరిగేది, పని కాదు; అందుకే -ing రాదు. Are you కాదు, Do you తో అడగండి.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "duration",
      wrong: "I am coming to this branch since two thousand five.",
      right: "I have been coming to this branch since two thousand five.",
      why: {
        en: "From a past year until now needs have been with -ing; Telugu వస్తున్నాను makes us say I am coming.",
        te: "గతంలో ఒక ఏడాది నుంచి ఇప్పటి వరకు అంటే have been + -ing; తెలుగు 'వస్తున్నాను' వల్ల I am coming అనేస్తాం.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "You phoned Venkat at noon, but he had gone out at eleven. Tell him what happened.",
        te: "మీరు మధ్యాహ్నం వెంకట్ గారికి ఫోన్ చేశారు, కానీ ఆయన పదకొండింటికే బయటికి వెళ్ళిపోయారు. ఏం జరిగిందో ఆయనకి చెప్పండి.",
      },
      options: ["When I called, you had already left.", "When I called, you have already left.", "When I called, you are already gone."],
      answer: 0,
      why: {
        en: "He left before your call, so the earlier of the two past things takes had left.",
        te: "మీ ఫోన్ కంటే ముందే ఆయన వెళ్ళిపోయారు; గతంలో ముందు జరిగిన దానికి had left.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      fixIt: "question",
      sentence: "The manager asked if ___ a new cheque book.",
      te: "కొత్త చెక్ బుక్ కావాలా అని మేనేజర్ గారు అడిగారు.",
      options: ["I needed", "did I need", "do I need"],
      answer: 0,
      why: {
        en: "A passed-on question keeps the order of a normal sentence: I comes before the verb, and did drops out.",
        te: "అడిగింది ఇంకొకరికి చెప్పేటప్పుడు మామూలు వాక్యం వరుసే: I ముందు, verb తర్వాత; did రాదు.",
      },
    },
    {
      id: "p3",
      type: "choose",
      prompt: {
        en: "An old colleague says: My brother has moved to Chennai for good. What does he mean?",
        te: "ఒక పాత సహోద్యోగి My brother has moved to Chennai for good అన్నారు. ఆయన ఉద్దేశం ఏంటి?",
      },
      options: ["His brother will stay in Chennai now.", "His brother went there for a good job.", "His brother is in Chennai for a short visit."],
      answer: 0,
      why: {
        en: "For good means for ever, with no plan to come back; it has nothing to do with good or bad.",
        te: "for good అంటే శాశ్వతంగా, తిరిగి వచ్చే ఆలోచన లేదు; దీనికి మంచి, చెడుతో సంబంధం లేదు.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "he-she-s",
      sentence: "Venkat still live in the same house near the river.",
      wrongIndex: 2,
      fix: "Venkat still lives in the same house near the river.",
      why: {
        en: "Venkat is one person, like he, so the verb takes s even with still before it.",
        te: "వెంకట్ ఒక్కరే (he లాగా), అందుకే ముందు still ఉన్నా verb కి s కావాలి.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "negative-answer",
      situation: {
        en: "Venkat asks: You didn't go to Chennai with your brother? You stayed here.",
        te: "'You didn't go to Chennai with your brother?' అని వెంకట్ గారు అడుగుతున్నారు. మీరు ఇక్కడే ఉండిపోయారు.",
      },
      expected: ["No, I didn't. I stayed here.", "No, I didn't.", "No, I stayed in Vijayawada."],
      options: ["No, I didn't. I stayed here.", "Yes, I didn't. I stayed here.", "No, I haven't. I stayed here."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "duration",
      situation: {
        en: "A clerk asks: How long have you had an account here? You opened it fifteen years ago.",
        te: "'How long have you had an account here?' అని క్లర్క్ గారు అడుగుతున్నారు. మీరు పదిహేనేళ్ళ క్రితం అకౌంట్ తెరిచారు.",
      },
      expected: ["I've had it for fifteen years.", "For fifteen years.", "I have had an account here for fifteen years."],
      options: ["I've had it for fifteen years.", "I am having it for fifteen years.", "I have it since fifteen years."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "An old colleague in the bank queue", te: "బ్యాంక్ క్యూలో పాత సహోద్యోగి" },
    scene: {
      en: "You are standing in the queue at your bank in Vijayawada. The man in front turns round. It's Venkat, who worked with you years ago.",
      te: "విజయవాడలో మీ బ్యాంక్‌లో క్యూలో నిల్చున్నారు. ముందున్నాయన వెనక్కి తిరిగారు. ఏళ్ళ క్రితం మీతో కలిసి పనిచేసిన వెంకట్ గారు!",
    },
    partner: { en: "Venkat (a former colleague)", te: "వెంకట్ (పాత సహోద్యోగి)" },
    voice: "b",
    skills: [
      { id: "news", label: { en: "Sharing news", te: "విశేషాలు చెప్పడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Hello! Didn't we work together at the district office? Long time no see!",
        te: "హలో! మనం డిస్ట్రిక్ట్ ఆఫీసులో కలిసి పనిచేశాం కదా? కలిసి చాలా రోజులైంది!",
        hint: {
          en: "Say you remember him, and that you have wanted to phone him for a long time.",
          te: "ఆయన గుర్తున్నారని, చాలా రోజులుగా ఫోన్ చేయాలనుకుంటున్నారని చెప్పండి.",
        },
        replies: [
          { say: "Venkat! Of course I remember. I've been meaning to call you.", good: true, skill: "news" },
          { say: "Venkat! Of course I am remembering. I've been meaning to call you.", good: false, skill: "news", fixIt: "state-ing" },
        ],
      },
      {
        partner: "Really? I thought you had forgotten me! I was in Chennai for five years.",
        te: "అవునా? నన్ను మర్చిపోయారేమో అనుకున్నాను! ఐదేళ్ళు చెన్నైలో ఉన్నాను.",
        hint: {
          en: "Say that when you phoned his house once, he had just left for Chennai.",
          te: "ఒకసారి ఆయన ఇంటికి ఫోన్ చేసినప్పుడు, ఆయన అప్పుడే చెన్నై వెళ్ళిపోయారని చెప్పండి.",
        },
        replies: [
          { say: "I know! When I called your house once, you had just left.", good: true, skill: "news" },
          { say: "I know! When I called your house once, you have just left.", good: false, skill: "news" },
        ],
      },
      {
        partner: "Yes, but I've moved back now. What about you? Are you still in the same house?",
        te: "అవును, కానీ ఇప్పుడు మళ్ళీ వచ్చేశాను. మరి మీ సంగతి? ఇంకా అదే ఇంట్లో ఉంటున్నారా?",
        hint: { en: "Say yes, and say how long you have lived there.", te: "అవును అని చెప్పి, ఎన్నాళ్ళుగా అక్కడ ఉంటున్నారో చెప్పండి." },
        replies: [
          { say: "Yes, I've been living there for almost thirty years now.", good: true, skill: "news" },
          { say: "Yes, I am living there since thirty years.", good: false, skill: "news", fixIt: "duration" },
          {
            say: "Why do you want to know where I live?",
            good: false,
            skill: "polite",
            react: { en: "Oh, sorry! I only wanted to visit you sometime.", te: "అయ్యో, సారీ అండీ! ఎప్పుడైనా మీ ఇంటికి రావాలని అడిగాను, అంతే." },
          },
        ],
      },
      {
        partner: "Oh, they've called my token number. Let's meet for coffee soon!",
        te: "ఓ, నా టోకెన్ నంబర్ పిలిచారు. త్వరలో కాఫీకి కలుద్దాం!",
        hint: { en: "Agree, give him your number, and say goodbye warmly.", te: "ఒప్పుకుని, మీ నంబర్ ఇచ్చి, ఆప్యాయంగా బై చెప్పండి." },
        replies: [
          { say: "Sure! Here's my number. Let's not lose touch again.", good: true, skill: "polite" },
          { say: "Sure! Here's my number. Call me on evening.", good: false, skill: "polite", fixIt: "preposition" },
        ],
      },
    ],
  },
};
