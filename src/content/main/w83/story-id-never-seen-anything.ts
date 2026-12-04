import type { Lesson } from "../../types";

/** Week 83, Day 3 (CURRICULUM §6): the past perfect for the back story inside a story — I had never seen so much water on our street. Nobody had warned us about the flood. */
export const day: Lesson = {
  id: "story-id-never-seen-anything",
  kind: "lesson",
  title: { en: "I'd Never Seen Anything Like It", te: "అలాంటిది ఎప్పుడూ చూడలేదు" },
  subtitle: "I had never … Nobody had …",
  summary: {
    en: "Use had + seen, warned or rained for the back story inside a story: I had never seen so much water on our street. Nobody had warned us.",
    te: "కథ లోపల అంతకుముందే జరిగినదానికి had + seen, warned, rained వాడదాం: I had never seen so much water on our street. Nobody had warned us.",
  },
  seo: {
    title: "Telling the Back Story in English for Telugu Speakers",
    description:
      "Say I had never seen so much water on our street. Nobody had warned us about the flood. Simple lessons for Telugu speakers on the past perfect.",
  },
  pattern: [
    { text: "I", role: "who" },
    { text: "had never seen", role: "action" },
    { text: "so much water", role: "what" },
    { text: "before", role: "when" },
  ],
  core: [
    { en: "I had never seen so much water on our street.", te: "మా వీధిలో అంత నీళ్ళు నేను ఎప్పుడూ చూడలేదు.", extra: ["have"] },
    { en: "Nobody had warned us about the flood.", te: "వరద గురించి మమ్మల్ని ఎవరూ ముందే హెచ్చరించలేదు.", extra: ["didn't"] },
    { en: "The water was knee-deep by the time we woke up.", te: "మేము లేచేసరికి నీళ్ళు మోకాళ్ళ లోతు ఉన్నాయి.", extra: ["were"] },
    { en: "The lake had overflowed during the night.", te: "రాత్రి చెరువు పొంగిపొర్లింది.", extra: ["has"] },
    { en: "The drains were blocked, so the water had nowhere to go.", te: "డ్రైనేజీలు మూసుకుపోయాయి, అందుకే నీళ్ళు ఎటూ పోలేదు.", extra: ["drain"] },
    { en: "It had rained all day and all night.", te: "రోజంతా, రాత్రంతా వర్షం కురిసింది.", extra: ["was"] },
    { en: "A rescue team came in a boat and took us to a relief camp.", te: "ఒక రెస్క్యూ టీమ్ పడవలో వచ్చి మమ్మల్ని relief camp కి తీసుకెళ్ళారు.", extra: ["the"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Think of a day when you saw something for the first time. Say it aloud: I had never seen anything like it.",
    te: "ఏదైనా మొదటిసారి చూసిన రోజుని గుర్తు చేసుకోండి. గట్టిగా చెప్పండి: I had never seen anything like it.",
  },
  words: [
    { en: "knee-deep", te: "మోకాళ్ళ లోతు" },
    { en: "overflow", te: "పొంగిపొర్లడం" },
    { en: "rescue", te: "కాపాడటం, రక్షించడం" },
    { en: "under water", te: "నీళ్ళలో మునిగి ఉండటం" },
    { en: "drain", te: "మురుగు కాలువ, డ్రైనేజీ" },
  ],
  grammar: ["past-perfect", "past-simple", "past-continuous"],
  topics: ["weather", "neighbours", "feelings"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "The back story: had + seen, warned", te: "అంతకుముందు జరిగింది: had + seen, warned" },
      body: {
        en: "In a story, use had + seen, warned or rained for something even earlier: Nobody had warned us. The flood came after that.",
        te: "కథలో అంతకుముందే జరిగినదానికి had + seen, warned, rained వాడండి: Nobody had warned us. వరద ఆ తర్వాత వచ్చింది.",
      },
      bridge: {
        te: ["నేను", "అంత నీళ్ళు", "అంతకుముందు", "ఎప్పుడూ చూడలేదు"],
        en: [
          { text: "I", role: "who" },
          { text: "had never seen", role: "action" },
          { text: "so much water", role: "what" },
          { text: "before", role: "when" },
        ],
      },
      examples: [
        { en: "I had never seen so much water on our street.", te: "మా వీధిలో అంత నీళ్ళు నేను ఎప్పుడూ చూడలేదు." },
        { en: "Nobody had warned us about the flood.", te: "వరద గురించి మమ్మల్ని ఎవరూ ముందే హెచ్చరించలేదు." },
        { en: "The lake had overflowed during the night.", te: "రాత్రి చెరువు పొంగిపొర్లింది." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "had seen or saw?", te: "had seen ఆ, saw ఆ?" },
      items: [
        {
          form: "the past: woke, saw",
          useFor: { en: "The main events, in the order they happened.", te: "కథలోని ముఖ్య సంఘటనలు, జరిగిన వరుసలో." },
          example: { en: "We woke up and saw the water.", te: "మేము లేచి నీళ్ళు చూశాం." },
        },
        {
          form: "had + warned, overflowed",
          useFor: { en: "Something earlier, before those events.", te: "ఆ సంఘటనల కంటే ముందే జరిగింది." },
          example: { en: "Nobody had warned us about the flood.", te: "వరద గురించి మమ్మల్ని ఎవరూ ముందే హెచ్చరించలేదు." },
        },
        {
          form: "had never + seen",
          useFor: { en: "A first time: it never happened before that day.", te: "మొదటిసారి: ఆ రోజుకి ముందు ఎప్పుడూ జరగలేదు." },
          example: { en: "I had never seen so much water on our street.", te: "మా వీధిలో అంత నీళ్ళు నేను ఎప్పుడూ చూడలేదు." },
        },
        {
          form: "was / were + -ing",
          useFor: { en: "The background at that time.", te: "ఆ టైమ్‌లో జరుగుతూ ఉన్న నేపథ్యం." },
          example: { en: "Water was coming into the houses.", te: "ఇళ్ళలోకి నీళ్ళు వస్తున్నాయి." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "negative-answer",
      wrong: "You didn't get any warning? Yes. (meaning no warning came)",
      right: "You didn't get any warning? No, we didn't.",
      why: {
        en: "Telugu అవును agrees with the question, but English No tells the fact: no warning came.",
        te: "తెలుగులో 'అవును' ప్రశ్నతో ఒప్పుకుంటుంది; ఇంగ్లీష్‌లో జరిగింది చెప్పాలి: హెచ్చరిక రాకపోతే No.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "duration",
      wrong: "We are living on that street since two thousand ten.",
      right: "We have lived on that street since two thousand ten.",
      why: {
        en: "For a time that is still going on, English uses have lived with since. Telugu uses the present here.",
        te: "ఇంకా కొనసాగుతున్న కాలానికి since తో have lived వాడాలి. తెలుగులో 'ఉంటున్నాం' అని present లో అంటాం కాబట్టి ఈ పొరపాటు.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "The flood came at night. Before that, nobody told you about it. Say it.",
        te: "వరద రాత్రి వచ్చింది. అంతకుముందు దాని గురించి మీకు ఎవరూ చెప్పలేదు. ఇది చెప్పండి.",
      },
      options: ["Nobody had warned us about the flood.", "Nobody has warned us about the flood.", "Nobody had warn us about the flood."],
      answer: 0,
      why: {
        en: "The warning was missing before the flood, an earlier past, so use had with warned.",
        te: "వరద రాక ముందు సంగతి, అంటే ఇంకా ముందటి గతం; అందుకే had తో warned.",
      },
    },
    {
      id: "p2",
      type: "passage",
      kind: "news",
      heading: "Rescue Teams Save Forty Families in Khammam",
      lines: [
        "Khammam, Tuesday.",
        "Heavy rain fell all through Monday night in Khammam.",
        "By morning, the water in Lake View Colony was knee-deep.",
        "The lake near the colony had overflowed, and the drains were blocked.",
        "Rescue teams reached the colony in boats at six in the morning.",
        "They moved forty families to a relief camp at the government school.",
        "Many of them were senior citizens. Nobody was hurt.",
        "Officials have asked people not to go near the lake until the water goes down.",
        "For help, call one zero eight or one one two.",
      ],
      questions: [
        {
          prompt: { en: "Where did the families go?", te: "కుటుంబాలు ఎక్కడికి వెళ్ళారు?" },
          options: ["To a relief camp at a school", "To a hospital in the town", "To a relative's house"],
          answer: 0,
          why: {
            en: "The sixth line says the teams moved them to the government school.",
            te: "ఆరో లైన్ ప్రకారం వాళ్ళని గవర్నమెంట్ స్కూల్‌కి తీసుకెళ్ళారు.",
          },
        },
        {
          prompt: { en: "Why was the colony flooded?", te: "కాలనీలోకి నీళ్ళు ఎందుకు వచ్చాయి?" },
          options: ["The lake overflowed and the drains were blocked", "A big water pipe had burst", "The river bridge had fallen"],
          answer: 0,
          why: {
            en: "The fourth line gives two reasons, one about the lake and one about the drains.",
            te: "నాలుగో లైన్‌లో రెండు కారణాలు ఉన్నాయి: ఒకటి చెరువు, ఇంకొకటి డ్రైనేజీలు.",
          },
        },
        {
          prompt: { en: "What should people not do now?", te: "ఇప్పుడు జనం ఏం చేయకూడదు?" },
          options: ["Go near the lake", "Call one zero eight", "Stay at the camp"],
          answer: 0,
          why: {
            en: "The eighth line asks everyone to stay away until the water goes down.",
            te: "ఎనిమిదో లైన్ ప్రకారం నీళ్ళు తగ్గే వరకు అందరూ దూరంగా ఉండాలి.",
          },
        },
      ],
    },
    {
      id: "p3",
      type: "fillBlank",
      sentence: "By the time we woke up, the water ___ into the house.",
      te: "మేము లేచేసరికి ఇంట్లోకి నీళ్ళు వచ్చేశాయి.",
      options: ["had come", "has come", "had came"],
      answer: 0,
      why: {
        en: "By the time points to something earlier, so use had, and after had comes come, never came.",
        te: "by the time అంటే అంతకుముందే జరిగింది; అందుకే had, దాని తర్వాత come, came కాదు.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      sentence: "It had rain all day and all night.",
      wrongIndex: 2,
      fix: "It had rained all day and all night.",
      why: {
        en: "After had, the verb takes its done form, so rain becomes rained.",
        te: "had తర్వాత verb done form లో ఉండాలి; rain కి rained.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "negative-answer",
      situation: {
        en: "A friend asks: You didn't lose anything in the flood, did you? You lost nothing.",
        te: "ఒక స్నేహితులు You didn't lose anything in the flood, did you? అని అడిగారు. మీరు ఏమీ పోగొట్టుకోలేదు.",
      },
      expected: ["No, I didn't.", "No, I didn't lose anything.", "No, luckily nothing was lost."],
      options: ["No, I didn't.", "Yes, I didn't.", "No, I did."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "article",
      situation: {
        en: "Tell a visitor that it was your first time to see such a flood.",
        te: "అలాంటి వరద చూడటం అదే మొదటిసారని ఒక అతిథికి చెప్పండి.",
      },
      expected: ["I had never seen such a flood before.", "I had never seen anything like it.", "I'd never seen such a big flood before."],
      options: ["I had never seen such a flood before.", "I had never saw such a flood before.", "I had never seen such flood before."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "The Hyderabad floods", te: "హైదరాబాద్ వరదలు" },
    scene: {
      en: "Your friend Imran is reading about floods in the newspaper. He asks about the Hyderabad floods of October two thousand twenty.",
      te: "మీ స్నేహితుడు ఇమ్రాన్ గారు పేపర్‌లో వరదల గురించి చదువుతున్నారు. 2020 అక్టోబర్‌లో వచ్చిన హైదరాబాద్ వరదల గురించి మిమ్మల్ని అడుగుతున్నారు.",
    },
    partner: { en: "Imran (your friend)", te: "ఇమ్రాన్ (మీ స్నేహితులు)" },
    voice: "b",
    skills: [
      { id: "back", label: { en: "Telling the back story", te: "అంతకుముందు జరిగింది చెప్పడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "You were living in Hyderabad in two thousand twenty, weren't you?",
        te: "2020 లో మీరు హైదరాబాద్‌లో ఉండేవారు కదా?",
        hint: { en: "Say yes, and say where in the city you were living.", te: "అవును అని చెప్పి, సిటీలో ఎక్కడ ఉండేవారో చెప్పండి." },
        replies: [
          { say: "Yes, I was. I was living in a colony near a lake.", good: true, skill: "back" },
          { say: "Yes, I was. I was living in colony near a lake.", good: false, skill: "back", fixIt: "article" },
        ],
      },
      {
        partner: "I read that many colonies were under water. What happened in yours?",
        te: "చాలా కాలనీలు నీళ్ళలో మునిగిపోయాయని చదివాను. మీ కాలనీలో ఏమైంది?",
        hint: { en: "Say what the lake had done in the night, and how deep the water was.", te: "రాత్రి చెరువుకి ఏమైందో, నీళ్ళు ఎంత లోతు ఉన్నాయో చెప్పండి." },
        replies: [
          { say: "The lake had overflowed in the night. The water was knee-deep.", good: true, skill: "back" },
          { say: "The lake had overflowed in the night. The water knee-deep.", good: false, skill: "back", fixIt: "be" },
        ],
      },
      {
        partner: "Didn't anyone warn you?",
        te: "మీకు ఎవరూ ముందే చెప్పలేదా?",
        hint: { en: "Answer that no warning came, and say it was a first for you.", te: "ఏ హెచ్చరికా రాలేదని జవాబు ఇచ్చి, అలాంటిది మొదటిసారి చూశారని చెప్పండి." },
        replies: [
          { say: "No, nobody had warned us. I had never seen anything like it.", good: true, skill: "back" },
          { say: "Yes, nobody had warned us. I had never seen anything like it.", good: false, skill: "back", fixIt: "negative-answer" },
          {
            say: "Why do you want to know? Just read your newspaper.",
            good: false,
            skill: "polite",
            react: { en: "Sorry, I only wanted to hear it from you.", te: "సారీ అండీ, మీ నోటి నుంచే వినాలనిపించింది, అంతే." },
          },
        ],
      },
      {
        partner: "That sounds terrible. I'm glad you are safe now.",
        te: "చాలా భయంకరంగా ఉంది. మీరు ఇప్పుడు క్షేమంగా ఉన్నారు, సంతోషం.",
        hint: { en: "Thank him, and say how you got out in the end.", te: "థాంక్స్ చెప్పి, చివరికి ఎలా బయటపడ్డారో చెప్పండి." },
        replies: [
          { say: "Thank you. In the end, a rescue team came for us in a boat.", good: true, skill: "back" },
          { say: "Thank you. In the end, a rescue team come for us in a boat.", good: false, skill: "back" },
        ],
      },
    ],
  },
};
