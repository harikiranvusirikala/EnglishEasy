import type { Activity, Bi, FixIt, ReviewDay } from "../../types";

/** Week 93, Day 7 (CURRICULUM §6): the automatic review (with a role play from the Conversation Day), a quick round on suggesting, giving reasons and agreeing, and a story. */

const pick = (id: string, sentence: string, te: string, options: string[], answer: number, why: Bi, fixIt?: FixIt): Activity => ({
  id,
  type: "fillBlank",
  sentence,
  te,
  options,
  answer,
  why,
  ...(fixIt ? { fixIt } : {}),
});

export const day: ReviewDay = {
  id: "w93-review",
  kind: "review",
  title: { en: "Let's Decide Together", te: "కలిసి నిర్ణయిద్దాం" },
  extras: [
    pick(
      "q1",
      "When ___ we hold the next meeting?",
      "తర్వాతి మీటింగ్ ఎప్పుడు పెట్టాలి?",
      ["should", "are", "is"],
      0,
      {
        en: "In a question, should comes before we and takes the plain verb; are and is cannot do that.",
        te: "ప్రశ్నలో should, we కంటే ముందు వస్తుంది, తర్వాత verb నేరుగా; are, is ఇక్కడ పనికిరావు.",
      },
      "question",
    ),
    pick("q2", "The main reason is ___ the gate light doesn't work.", "ముఖ్య కారణం ఏంటంటే గేట్ లైట్ పనిచేయట్లేదు.", ["that", "because", "why"], 0, {
      en: "After The main reason is, use that; the word reason already means why.",
      te: "The main reason is తర్వాత that వాడండి; reason అంటేనే 'కారణం', మళ్ళీ because అక్కర్లేదు.",
    }),
    pick(
      "q3",
      "We ___ a night guard since the thefts in May.",
      "మేలో దొంగతనాలు జరిగినప్పటి నుంచి మనకి రాత్రి guard అవసరం ఉంది.",
      ["have needed", "are needing", "need"],
      0,
      {
        en: "With since, use have and the past form for something still true; Telugu uses the present here.",
        te: "since ఉంటే, ఇంకా నిజమైనదానికి have తో past form; తెలుగులో ఇక్కడ వర్తమానం వాడతాం, అందుకే ఈ తప్పు.",
      },
      "duration",
    ),
    pick(
      "q4",
      "I ___ your point, but the hall is too costly.",
      "మీ మాట అర్థమైంది, కానీ హాల్ మరీ ఖరీదు.",
      ["understand", "am understanding", "understanding"],
      0,
      {
        en: "Thinking words like understand and know stay in the simple form, with no -ing.",
        te: "understand, know లాంటి మనసులో జరిగే పనులకి -ing రాదు; simple form లోనే ఉంటాయి.",
      },
      "state-ing",
    ),
    {
      id: "q5",
      type: "choose",
      fixIt: "be",
      prompt: {
        en: "Tell the group why Imran should look after the money.",
        te: "డబ్బుల బాధ్యత ఇమ్రాన్ గారికే ఎందుకు ఇవ్వాలో గ్రూప్‌కి చెప్పండి.",
      },
      options: ["Imran is very careful with money.", "Imran very careful with money.", "Imran are very careful with money."],
      answer: 0,
      why: {
        en: "One person needs is before a describing word; Telugu needs no such word.",
        te: "ఒక్కరి గురించి చెప్తే describing పదం ముందు is కావాలి; తెలుగులో అలాంటి పదం అక్కర్లేదు.",
      },
    },
    pick(
      "q6",
      "Let's discuss ___ budget first.",
      "ముందు బడ్జెట్ గురించి మాట్లాడుకుందాం.",
      ["the", "about the", "about"],
      0,
      {
        en: "Discuss takes no about, and the budget everyone knows takes the.",
        te: "discuss తర్వాత about రాదు; అందరికీ తెలిసిన బడ్జెట్ కాబట్టి the కావాలి.",
      },
      "preposition",
    ),
    pick(
      "q7",
      "Sita ___ the notes after every meeting.",
      "ప్రతి మీటింగ్ తర్వాత సీత గారు నోట్స్ రాస్తారు.",
      ["writes", "write", "writing"],
      0,
      {
        en: "One person doing something every time takes s on the verb, so write becomes writes.",
        te: "ఒక్కరు ప్రతిసారీ చేసే పనికి verb కి s వస్తుంది: write కాదు, writes.",
      },
      "he-she-s",
    ),
    {
      id: "story",
      type: "story",
      title: { en: "The New Water Filter", te: "కొత్త water filter" },
      teller: { en: "Rahim", te: "రహీమ్" },
      voice: "b",
      parts: [
        {
          en: "Our colony has one water filter near the park. Last summer, it broke down three times in one month. People were tired of carrying water from the main road.",
          te: "మా కాలనీలో పార్క్ దగ్గర ఒకే water filter ఉంది. పోయిన ఎండాకాలం ఒకే నెలలో మూడుసార్లు పాడైపోయింది. మెయిన్ రోడ్ నుంచి నీళ్ళు మోసుకురావడంతో అందరూ విసిగిపోయారు.",
        },
        {
          en: "So I put up a poll in our WhatsApp group. Should we buy a new filter, or repair the old one? By the next morning, thirty houses had voted.",
          te: "అందుకే మా WhatsApp గ్రూప్‌లో ఒక poll పెట్టాను. కొత్త filter కొనాలా, పాతదే రిపేర్ చేయించాలా? మర్నాడు పొద్దుటికల్లా ముప్పై ఇళ్ళవాళ్ళు ఓటు వేశారు.",
        },
        {
          en: "Most people wanted a new one. Usha said, The main reason is our health. The old filter is ten years old. Besides, the repairs cost us money every month.",
          te: "ఎక్కువమంది కొత్తది కావాలన్నారు. ఉష గారు, 'ముఖ్య కారణం మన ఆరోగ్యం. పాత filter కి పదేళ్ళు. పైగా, ప్రతి నెలా రిపేర్లకి డబ్బులు పోతున్నాయి' అన్నారు.",
        },
        {
          en: "But at the meeting, Narayana did not agree. He said, That's a fair point, but a new filter costs sixty thousand rupees. Many of us live on a pension.",
          te: "కానీ మీటింగ్‌లో నారాయణ గారు ఒప్పుకోలేదు. 'నిజమే, కానీ కొత్త filter కి అరవై వేల రూపాయలు అవుతుంది. మనలో చాలామంది పెన్షన్ మీదే బతుకుతున్నారు' అన్నారు.",
        },
        {
          en: "Nobody spoke for a minute. Then I asked, Does anyone have a better idea? Swapna, our youngest member, raised her hand.",
          te: "ఒక నిమిషం ఎవరూ మాట్లాడలేదు. అప్పుడు నేను, 'ఎవరి దగ్గరైనా ఇంకా మంచి ఆలోచన ఉందా?' అని అడిగాను. మాలో అందరికంటే చిన్నవారైన స్వప్న గారు చెయ్యి ఎత్తారు.",
        },
        {
          en: "She said, Why don't we ask the shops on the main road to share the cost? Their customers drink this water too. Everyone liked the idea.",
          te: "'మెయిన్ రోడ్ మీది షాపులవాళ్ళని కూడా ఖర్చు పంచుకోమని అడుగుదామా? వాళ్ళ కస్టమర్లు కూడా ఈ నీళ్ళే తాగుతారు' అన్నారు. ఆ ఆలోచన అందరికీ నచ్చింది.",
        },
        {
          en: "So we agreed. Each house gave one thousand rupees, and the shops gave the rest. Two weeks later, the new filter was working.",
          te: "అలా అందరం ఒప్పుకున్నాం. ఒక్కో ఇల్లు వెయ్యి రూపాయలు ఇచ్చింది, మిగతాది షాపులవాళ్ళు ఇచ్చారు. రెండు వారాల తర్వాత కొత్త filter పనిచేయడం మొదలైంది.",
        },
        {
          en: "Now, when people meet Narayana at the filter, he laughs. He says, I was against it, but now I drink the most water!",
          te: "ఇప్పుడు filter దగ్గర ఎవరైనా నారాయణ గారిని కలిస్తే, ఆయన నవ్వుతారు. 'నేను వద్దన్నాను, కానీ ఇప్పుడు అందరికంటే ఎక్కువ నీళ్ళు తాగేది నేనే!' అంటారు.",
        },
      ],
      questions: [
        {
          prompt: { en: "What is the story about?", te: "ఈ కథ దేని గురించి?" },
          options: ["How the colony decided on a new water filter", "How Narayana repaired the old filter", "A fight between the shops and the colony"],
          answer: 0,
        },
        {
          prompt: { en: "Why did Narayana not agree at first?", te: "మొదట్లో నారాయణ గారు ఎందుకు ఒప్పుకోలేదు?" },
          options: ["A new filter cost too much for many people.", "He liked the old filter.", "He wanted a bigger filter."],
          answer: 0,
        },
        {
          prompt: { en: "Whose idea was it to ask the shops?", te: "షాపులవాళ్ళని అడగాలన్నది ఎవరి ఆలోచన?" },
          options: ["Swapna's", "Usha's", "Narayana's"],
          answer: 0,
        },
        {
          prompt: { en: "How much did each house give?", te: "ఒక్కో ఇల్లు ఎంత ఇచ్చింది?" },
          options: ["One thousand rupees", "Sixty thousand rupees", "Five hundred rupees"],
          answer: 0,
        },
      ],
    },
  ],
};
