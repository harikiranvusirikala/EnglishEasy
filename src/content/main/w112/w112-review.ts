import type { Activity, Bi, FixIt, ReviewDay } from "../../types";

/** Week 112, Day 7 (CURRICULUM §6): the automatic review (with a role play from the Conversation Day), a quick photo-describing round, and a story. */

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
  id: "w112-review",
  kind: "review",
  title: { en: "What's in the Photo?", te: "ఫోటోలో ఏముంది?" },
  extras: [
    pick("q1", "In this photo, there ___ about twenty people.", "ఈ ఫోటోలో దాదాపు ఇరవై మంది ఉన్నారు.", ["are", "is", "have"], 0, {
      en: "Twenty people are more than one, so use there are; Telugu ఉన్నారు has no word like is or are.",
      te: "ఇరవై మంది అంటే ఎక్కువ, అందుకే there are; తెలుగు 'ఉన్నారు' లో is, are లాంటి మాట విడిగా ఉండదు.",
    }),
    pick(
      "q2",
      "The old water tank is ___ the left of the photo.",
      "పాత వాటర్ ట్యాంక్ ఫోటోలో ఎడమ వైపు ఉంది.",
      ["on", "in", "at"],
      0,
      {
        en: "The sides of a photo always take on: on the left, on the right.",
        te: "ఫోటో పక్కలకి ఎప్పుడూ on: on the left, on the right.",
      },
      "preposition",
    ),
    pick(
      "q3",
      "Everyone ___ very happy in this photo.",
      "ఈ ఫోటోలో అందరూ చాలా సంతోషంగా కనిపిస్తున్నారు.",
      ["looks", "look", "looking"],
      0,
      {
        en: "Everyone works like one person, so the verb takes s, even though it means all the people.",
        te: "everyone అంటే అందరూ అయినా, ఒక్కరి లాగే పనిచేస్తుంది; అందుకే verb కి s.",
      },
      "he-she-s",
    ),
    pick("q4", "It must ___ early morning, because the light is soft.", "వెలుతురు మెత్తగా ఉంది, అందుకే పొద్దున్నే అయ్యుంటుంది.", ["be", "is", "being"], 0, {
      en: "After must or might, the verb stays plain, so use be and never is.",
      te: "must, might తర్వాత verb మారదు; అందుకే be, is రాదు.",
    }),
    pick(
      "q5",
      "It reminds me of my first trip to ___ sea.",
      "ఇది చూస్తే మొదటిసారి సముద్రం చూడటానికి వెళ్ళిన ట్రిప్ గుర్తొస్తుంది.",
      ["the", "a", "one"],
      0,
      {
        en: "There is one sea everyone knows, so English says the sea; Telugu has no word like the.",
        te: "అందరికీ తెలిసిన సముద్రం ఒక్కటే, అందుకే the sea; తెలుగులో the లాంటి మాట లేదు.",
      },
      "article",
    ),
    pick(
      "q6",
      "This isn't your village, is it? ___, it isn't. It's my cousin's village.",
      "ఇది మీ ఊరు కాదు కదా? కాదు, ఇది మా కజిన్ వాళ్ళ ఊరు.",
      ["No", "Yes", "Not"],
      0,
      {
        en: "It is not your village, so start with No; Telugu అవును makes people say Yes.",
        te: "అది మీ ఊరు కాదు, అందుకే No తో మొదలుపెట్టాలి; తెలుగు 'అవును' వల్ల Yes అనేస్తాం.",
      },
      "negative-answer",
    ),
    {
      id: "story",
      type: "story",
      title: { en: "The Stranger in the Photo", te: "ఫోటోలో తెలియని మనిషి" },
      teller: { en: "Gopal", te: "గోపాల్" },
      voice: "b",
      parts: [
        {
          en: "Last month, I was cleaning my old cupboard. At the bottom, I found a tin box. Inside, there was a photo album from my first job.",
          te: "పోయిన నెల నా పాత బీరువా సర్దుతున్నాను. అడుగున ఒక రేకు డబ్బా దొరికింది. దాంట్లో నా మొదటి ఉద్యోగం నాటి ఫోటో ఆల్బమ్ ఉంది.",
        },
        {
          en: "One photo was always my favourite. It was taken outside the sugar factory in nineteen seventy-nine. In the photo, there are about thirty workers. We are standing in three rows, and everyone is smiling.",
          te: "ఒక ఫోటో నాకు ఎప్పుడూ బాగా ఇష్టం. దాన్ని 1979 లో షుగర్ ఫ్యాక్టరీ బయట తీశారు. ఆ ఫోటోలో దాదాపు ముప్పై మంది కార్మికులు ఉన్నారు. మేము మూడు వరుసల్లో నిలబడి ఉన్నాం, అందరూ నవ్వుతున్నారు.",
        },
        {
          en: "I'm in the back row, on the left. My friend Ramesh is next to me, with his big moustache. In the front row, the manager is holding a cup. That year, our factory won a prize for safety.",
          te: "నేను వెనక వరుసలో ఎడమ వైపు ఉన్నాను. నా పక్కనే పెద్ద మీసాలతో నా స్నేహితుడు రమేష్ ఉన్నారు. ముందు వరుసలో మేనేజర్ గారు ఒక కప్పు పట్టుకుని ఉన్నారు. ఆ ఏడాది మా ఫ్యాక్టరీకి భద్రతలో బహుమతి వచ్చింది.",
        },
        {
          en: "But one face was a mystery. In the background, a young man is standing near the gate. He isn't looking at the camera. I thought, he might be a visitor, or he might be a new worker.",
          te: "కానీ ఒక ముఖం మాత్రం అంతుపట్టలేదు. వెనకాల గేట్ దగ్గర ఒక యువకుడు నిలబడి ఉన్నారు. ఆయన కెమెరా వైపు చూడట్లేదు. ఆయన ఎవరైనా అతిథి అయ్యుండొచ్చు, లేదా కొత్తగా చేరిన కార్మికుడు అయ్యుండొచ్చు అనుకున్నాను.",
        },
        {
          en: "So I took the photo to Ramesh's house. He looked at it for a long time. Then he burst out laughing. That's not a stranger, he said. That's Raju, the photographer's helper!",
          te: "అందుకే ఆ ఫోటో రమేష్ వాళ్ళింటికి తీసుకెళ్ళాను. ఆయన చాలాసేపు దాన్ని చూశారు. తర్వాత పగలబడి నవ్వారు. 'ఆయన తెలియని మనిషి కాదు. ఫోటోగ్రాఫర్ దగ్గర పనిచేసే రాజు!' అన్నారు.",
        },
        {
          en: "Ramesh still remembers him. Raju was always in a hurry, and he loved to be in every photo. At the last second, he ran into the picture.",
          te: "రమేష్‌కి ఆయన ఇంకా గుర్తున్నారు. రాజు ఎప్పుడూ హడావిడిగా ఉండేవారు, ప్రతి ఫోటోలో ఉండటం ఆయనకి చాలా ఇష్టం. చివరి క్షణంలో పరిగెత్తుకుంటూ వచ్చి ఫోటోలో నిలబడ్డారు.",
        },
        {
          en: "Now the photo hangs in a frame in my hall. Every time I see Raju at the gate, I smile. Old photos are full of little stories, aren't they?",
          te: "ఇప్పుడు ఆ ఫోటో మా హాల్‌లో ఫ్రేమ్‌లో వేలాడుతోంది. గేట్ దగ్గర రాజుని చూసిన ప్రతిసారీ నవ్వొస్తుంది. పాత ఫోటోల నిండా చిన్న చిన్న కథలు ఉంటాయి కదా?",
        },
      ],
      questions: [
        {
          prompt: { en: "What is the story about?", te: "ఈ కథ దేని గురించి?" },
          options: ["A face nobody knew in an old photo", "A fire at a sugar factory", "Buying a new photo album"],
          answer: 0,
        },
        {
          prompt: { en: "Where was the photo taken?", te: "ఆ ఫోటో ఎక్కడ తీశారు?" },
          options: ["Outside the sugar factory", "At Ramesh's house", "At a photo studio"],
          answer: 0,
        },
        {
          prompt: { en: "Who was the young man near the gate?", te: "గేట్ దగ్గర ఉన్న యువకుడు ఎవరు?" },
          options: ["The photographer's helper", "A new worker", "The factory manager"],
          answer: 0,
        },
        {
          prompt: { en: "Where is the photo now?", te: "ఆ ఫోటో ఇప్పుడు ఎక్కడ ఉంది?" },
          options: ["In a frame in Gopal's hall", "In Ramesh's cupboard", "In the factory office"],
          answer: 0,
        },
      ],
    },
  ],
};
