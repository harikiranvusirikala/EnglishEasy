import type { Activity, Bi, FixIt, ReviewDay } from "../../types";

/** Week 86, Day 7 (CURRICULUM §6): the automatic review (with a role play from the Conversation Day), a quick round on passing on questions and requests, and a story. */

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
  id: "w86-review",
  kind: "review",
  title: { en: "What They Asked", te: "వాళ్ళు ఏం అడిగారంటే" },
  extras: [
    pick(
      "q1",
      "The nurse asked ___ I had eaten anything.",
      "నేను ఏమైనా తిన్నానా అని నర్స్ అడిగారు.",
      ["if", "that", "did"],
      0,
      {
        en: "A yes or no question is passed on with if or whether, never with that or did.",
        te: "అవునా, లేదా ప్రశ్నని if లేదా whether తో చెప్తాం; that, did రావు.",
      },
      "question",
    ),
    pick(
      "q2",
      "The officer asked me where I ___.",
      "నేను ఎక్కడ ఉంటానని ఆఫీసర్ నన్ను అడిగారు.",
      ["lived", "did live", "do live"],
      0,
      {
        en: "A passed-on question keeps normal order, with no do or did, and the action in the past.",
        te: "చెప్పే ప్రశ్నలో మామూలు వరుసే; do, did రావు, పని గతంలో ఉంటుంది.",
      },
      "question",
    ),
    pick(
      "q3",
      "The clerk told ___ to bring two photos.",
      "రెండు ఫోటోలు తీసుకురమ్మని క్లర్క్ నాకు చెప్పారు.",
      ["me", "to me", "for me"],
      0,
      {
        en: "Told takes the person straight after it, with no to or for in between.",
        te: "told తర్వాత నేరుగా మనిషి వస్తారు; మధ్యలో to, for రావు.",
      },
      "preposition",
    ),
    pick("q4", "She asked me ___ to staple the photos.", "ఫోటోలకి staple వేయొద్దని ఆవిడ నన్ను అడిగారు.", ["not", "don't", "no"], 0, {
      en: "In a passed-on request, don't becomes not, and it comes before to.",
      te: "అందించే పనిలో don't అనేది not అవుతుంది, అది to కంటే ముందు వస్తుంది.",
    }),
    pick("q5", "He said he was busy and ___ me to call later.", "తను బిజీ అని, తర్వాత ఫోన్ చేయమని ఆయన చెప్పారు.", ["told", "said", "spoke"], 0, {
      en: "Me comes after it, so use told; said and spoke never take a person straight after them.",
      te: "తర్వాత me ఉంది, అందుకే told; said, spoke తర్వాత నేరుగా మనిషి రారు.",
    }),
    pick(
      "q6",
      "They asked for some ___ about my work.",
      "నా పని గురించి కొన్ని వివరాలు అడిగారు.",
      ["information", "informations", "an information"],
      0,
      {
        en: "Information takes no s and no an in English, even when Telugu says వివరాలు for many.",
        te: "ఇంగ్లీష్‌లో information కి s రాదు, an రాదు; తెలుగులో 'వివరాలు' అని ఎన్ని అన్నా సరే.",
      },
      "plural",
    ),
    {
      id: "story",
      type: "story",
      title: { en: "An Interview at Seventy", te: "డెబ్బై ఏళ్ళకి ఇంటర్వ్యూ" },
      teller: { en: "Narayana", te: "నారాయణ" },
      voice: "b",
      parts: [
        {
          en: "Last month, I saw a notice at our town library. They wanted a part-time helper for the reading room, three mornings a week. I am seventy, and I retired from the post office long ago. But I love books, so I decided to try.",
          te: "పోయిన నెల మా ఊరి లైబ్రరీలో ఒక notice చూశాను. reading room లో వారానికి మూడు రోజులు, పొద్దున పూట part-time సహాయకులు కావాలని ఉంది. నాకు డెబ్బై ఏళ్ళు, ఎప్పుడో పోస్ట్ ఆఫీస్ నుంచి రిటైర్ అయ్యాను. కానీ నాకు పుస్తకాలంటే చాలా ఇష్టం, అందుకే ప్రయత్నిద్దామనుకున్నాను.",
        },
        {
          en: "The librarian, Mrs Kavitha, was very kind. First, she asked why I wanted the job. I said I had free time, and I wanted to be useful. Then she asked if I had any experience with books.",
          te: "లైబ్రేరియన్ కవిత గారు చాలా మంచిగా మాట్లాడారు. ముందు, నాకు ఈ ఉద్యోగం ఎందుకు కావాలని అడిగారు. నాకు ఖాళీ టైమ్ ఉందని, ఎవరికైనా ఉపయోగపడాలనుకుంటున్నానని చెప్పాను. తర్వాత పుస్తకాలతో పని చేసిన అనుభవం ఏమైనా ఉందా అని అడిగారు.",
        },
        {
          en: "I told her that I had worked at the post office for thirty-five years. I said I knew how to keep records and help people. She smiled and wrote something in her notebook.",
          te: "ముప్పై ఐదేళ్ళు పోస్ట్ ఆఫీస్‌లో పని చేశానని ఆవిడకి చెప్పాను. records జాగ్రత్తగా ఉంచడం, జనాలకి సహాయం చేయడం నాకు తెలుసని చెప్పాను. ఆవిడ నవ్వి, తన notebook లో ఏదో రాసుకున్నారు.",
        },
        {
          en: "Then came a hard question. She asked how I would help a child who couldn't find a book. I thought for a moment. I said I would ask the child what they liked, and then show them the right shelf.",
          te: "తర్వాత ఒక కష్టమైన ప్రశ్న వచ్చింది. పుస్తకం దొరకని పిల్లలకి నేను ఎలా సహాయం చేస్తానని అడిగారు. ఒక్క క్షణం ఆలోచించాను. వాళ్ళకి ఏం ఇష్టమో అడిగి, సరైన shelf చూపిస్తానని చెప్పాను.",
        },
        {
          en: "Next, she asked whether I could use a computer. I said honestly that I was still learning. To my surprise, she said that was fine. She told me a young volunteer would teach me.",
          te: "తర్వాత, నేను computer వాడగలనా అని అడిగారు. ఇంకా నేర్చుకుంటున్నానని నిజాయితీగా చెప్పాను. నాకు ఆశ్చర్యం వేసేలా, పర్లేదని ఆవిడ అన్నారు. ఒక యువ volunteer నాకు నేర్పిస్తారని చెప్పారు.",
        },
        {
          en: "At the end, she asked me to bring two photos and a copy of my Aadhaar card. She also asked me not to come before nine, because the library opens at nine.",
          te: "చివర్లో, రెండు ఫోటోలు, నా ఆధార్ కార్డ్ copy తీసుకురమ్మని అడిగారు. లైబ్రరీ తొమ్మిదింటికి తెరుస్తారు కాబట్టి, తొమ్మిది లోపు రావొద్దని కూడా అడిగారు.",
        },
        {
          en: "Two days later, my phone rang. It was Mrs Kavitha. She said I was selected, and she asked when I could start. I said, Tomorrow! Now I go there three mornings a week, and I am happier than ever.",
          te: "రెండు రోజుల తర్వాత నా phone మోగింది. కవిత గారే. నేను ఎంపిక అయ్యానని చెప్పి, ఎప్పటి నుంచి రాగలనని అడిగారు. 'రేపటి నుంచే!' అన్నాను. ఇప్పుడు వారానికి మూడు రోజులు పొద్దున అక్కడికి వెళ్తున్నాను. ఇంతకుముందు ఎప్పుడూ లేనంత సంతోషంగా ఉన్నాను.",
        },
      ],
      questions: [
        {
          prompt: { en: "What is the story about?", te: "ఈ కథ దేని గురించి?" },
          options: ["An interview for a library job", "A trip to the post office", "Learning to use a computer"],
          answer: 0,
        },
        {
          prompt: { en: "Why did Narayana want the job?", te: "నారాయణ గారికి ఆ ఉద్యోగం ఎందుకు కావాలి?" },
          options: ["He had free time and wanted to be useful", "He needed the money", "His friend worked there"],
          answer: 0,
        },
        {
          prompt: { en: "What did the librarian ask him to bring?", te: "లైబ్రేరియన్ గారు ఆయన్ని ఏం తీసుకురమ్మని అడిగారు?" },
          options: ["Two photos and a copy of his Aadhaar card", "His post office certificates", "A letter from the bank"],
          answer: 0,
        },
        {
          prompt: { en: "Who will teach him to use the computer?", te: "ఆయనకి computer ఎవరు నేర్పిస్తారు?" },
          options: ["A young volunteer", "Mrs Kavitha", "His neighbour"],
          answer: 0,
        },
      ],
    },
  ],
};
