import type { Activity, Bi, FixIt, ReviewDay } from "../../types";

/** Week 102, Day 7 (CURRICULUM §6): the automatic review (with a role play from the Conversation Day), a quick round on the talk's words and Fix-it slips, and a story. */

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
  id: "w102-review",
  kind: "review",
  title: { en: "One Minute, Three Points", te: "ఒక నిమిషం, మూడు పాయింట్లు" },
  extras: [
    pick(
      "q1",
      "Good evening, everyone. I have three ___ to make.",
      "అందరికీ నమస్కారం. నేను మూడు విషయాలు చెప్పాలనుకుంటున్నాను.",
      ["points", "point", "pointing"],
      0,
      {
        en: "After three, the word takes s; Telugu మూడు పాయింట్ makes people drop it.",
        te: "మూడు తర్వాత పదానికి s రావాలి; తెలుగు 'మూడు పాయింట్' వల్ల s వదిలేస్తాం.",
      },
      "plural",
    ),
    pick(
      "q2",
      "Secondly, the walking track is full ___ stones.",
      "రెండోది, walking track నిండా రాళ్ళు ఉన్నాయి.",
      ["of", "with", "from"],
      0,
      {
        en: "English always says full of; Telugu రాళ్ళతో makes people say with.",
        te: "ఇంగ్లీష్‌లో ఎప్పుడూ full of; తెలుగు 'రాళ్ళతో' లోని 'తో' వల్ల with అనేస్తాం.",
      },
      "preposition",
    ),
    pick(
      "q3",
      "For example, last week ___ elderly man fell near the gate.",
      "ఉదాహరణకి, పోయిన వారం ఒక పెద్దాయన గేట్ దగ్గర పడిపోయారు.",
      ["an", "a", "any"],
      0,
      {
        en: "Elderly starts with a vowel sound, so one man is an, not a.",
        te: "elderly అచ్చు శబ్దంతో మొదలవుతుంది, అందుకే ఒక మనిషికి a కాదు, an.",
      },
      "article",
    ),
    pick(
      "q4",
      "This ___ we need lights before the rainy season.",
      "అంటే, వర్షాకాలం లోపు మనకి లైట్లు కావాలి.",
      ["means", "mean", "meaning"],
      0,
      {
        en: "This is one thing, like he or she, so the verb takes s.",
        te: "This ఒక్కటే (he, she లాగా), అందుకే verb కి s వస్తుంది.",
      },
      "he-she-s",
    ),
    pick(
      "q5",
      "Why ___ the lights in the park still not working?",
      "పార్క్‌లో లైట్లు ఇంకా ఎందుకు పనిచేయట్లేదు?",
      ["are", "is", "do"],
      0,
      {
        en: "In a question, are comes before the lights; many lights take are, not is.",
        te: "ప్రశ్నలో are, the lights కంటే ముందు వస్తుంది; చాలా లైట్లు కాబట్టి is కాదు, are.",
      },
      "question",
    ),
    pick(
      "q6",
      "You didn't bring your notes, did you? ___, I didn't. I know my points by heart.",
      "మీరు నోట్స్ తేలేదు కదా? లేదు, తేలేదు. నా పాయింట్లు నాకు నోటికి వచ్చు.",
      ["No", "Yes", "Not"],
      0,
      {
        en: "You did not bring them, so start with No; Telugu అవును makes people say Yes.",
        te: "మీరు తేలేదు, అందుకే No తో మొదలుపెట్టాలి; తెలుగు 'అవును' వల్ల Yes అనేస్తాం.",
      },
      "negative-answer",
    ),
    {
      id: "story",
      type: "story",
      title: { en: "My First One-Minute Talk", te: "నా మొదటి ఒక నిమిషం ప్రసంగం" },
      teller: { en: "Imran", te: "ఇమ్రాన్" },
      voice: "b",
      parts: [
        {
          en: "Last year, our colony had a big problem. The streetlights near the bus stop did not work for two months. Every evening, the road was completely dark. I wanted to say something at the residents' meeting, but I was very nervous.",
          te: "పోయిన సంవత్సరం మా కాలనీలో ఒక పెద్ద సమస్య వచ్చింది. బస్ స్టాప్ దగ్గర వీధి లైట్లు రెండు నెలలు పనిచేయలేదు. రోజూ సాయంత్రం రోడ్డు పూర్తిగా చీకటిగా ఉండేది. రెసిడెంట్స్ మీటింగ్‌లో ఏదైనా చెప్పాలనుకున్నాను, కానీ నాకు చాలా కంగారుగా ఉంది.",
        },
        {
          en: "I had never spoken in front of so many people. So I asked my friend Sita for help. She is a retired teacher, and she speaks very well. She said, Just make three points, and give one real example.",
          te: "అంతమంది ముందు నేను ఎప్పుడూ మాట్లాడలేదు. అందుకే మా స్నేహితురాలు సీత గారిని సహాయం అడిగాను. ఆవిడ రిటైర్ అయిన టీచర్, చాలా బాగా మాట్లాడతారు. 'మూడు పాయింట్లు చెప్పండి, ఒక నిజమైన ఉదాహరణ ఇవ్వండి, చాలు' అన్నారు.",
        },
        {
          en: "That night, I wrote three short notes on a small card. First, the lights don't work. Also, the buses stop in the dark. Finally, we need the lights fixed before the rainy season. Then I practiced in front of the mirror three times.",
          te: "ఆ రాత్రి ఒక చిన్న కార్డు మీద మూడు చిన్న నోట్స్ రాసుకున్నాను. మొదట, లైట్లు పనిచేయట్లేదు. అలాగే, బస్సులు చీకట్లో ఆగుతున్నాయి. చివరగా, వర్షాకాలం లోపు లైట్లు బాగు చేయించాలి. తర్వాత అద్దం ముందు మూడుసార్లు ప్రాక్టీస్ చేశాను.",
        },
        {
          en: "On Sunday evening, the hall was full. When the president called my name, my hands were shaking. I stood up and said, Good evening, everyone. My name is Imran, and I've lived here for twelve years.",
          te: "ఆదివారం సాయంత్రం హాల్ నిండిపోయింది. ప్రెసిడెంట్ గారు నా పేరు పిలిచినప్పుడు నా చేతులు వణుకుతున్నాయి. లేచి నిలబడి, 'అందరికీ నమస్కారం. నా పేరు ఇమ్రాన్, నేను ఇక్కడ పన్నెండేళ్ళుగా ఉంటున్నాను' అన్నాను.",
        },
        {
          en: "Then I gave my three points, one by one. I didn't read from the card; I looked at it only once. For example, I said, last week Mrs Rani fell near the bus stop in the dark. This means someone could get badly hurt.",
          te: "తర్వాత నా మూడు పాయింట్లు ఒక్కొక్కటిగా చెప్పాను. కార్డు మీద నుంచి చదవలేదు; ఒక్కసారి మాత్రమే దాని వైపు చూశాను. 'ఉదాహరణకి, పోయిన వారం రాణి గారు చీకట్లో బస్ స్టాప్ దగ్గర పడిపోయారు. అంటే ఎవరికైనా పెద్ద దెబ్బ తగలొచ్చు' అన్నాను.",
        },
        {
          en: "At the end, I said, To sum up, new lights will make our road safe again. Thank you for listening. Are there any questions? The secretary asked when we wanted the work done. I said, Before the rains, please.",
          te: "చివర్లో, 'మొత్తం మీద, కొత్త లైట్లతో మన రోడ్డు మళ్ళీ సురక్షితంగా అవుతుంది. విన్నందుకు థాంక్స్. ఏమైనా ప్రశ్నలు ఉన్నాయా?' అన్నాను. పని ఎప్పటిలోగా కావాలని సెక్రటరీ గారు అడిగారు. 'వర్షాల ముందే, ప్లీజ్' అన్నాను.",
        },
        {
          en: "Everyone clapped, and my fear was gone. Two weeks later, new lights were put up near the bus stop. Now, when I walk past it at night, I smile. One minute of courage can change a lot.",
          te: "అందరూ చప్పట్లు కొట్టారు, నా భయం పోయింది. రెండు వారాల తర్వాత బస్ స్టాప్ దగ్గర కొత్త లైట్లు పెట్టారు. ఇప్పుడు రాత్రి అటు నడిచి వెళ్ళినప్పుడల్లా నాకు నవ్వొస్తుంది. ఒక్క నిమిషం ధైర్యం చాలా మార్చగలదు.",
        },
      ],
      questions: [
        {
          prompt: { en: "What is the story about?", te: "ఈ కథ దేని గురించి?" },
          options: ["Imran's first talk at a colony meeting", "A bus accident in the colony", "Imran's work as a teacher"],
          answer: 0,
        },
        {
          prompt: { en: "Who helped Imran get ready?", te: "ఇమ్రాన్ గారు సిద్ధం అవ్వడానికి ఎవరు సహాయం చేశారు?" },
          options: ["His friend Sita", "The president", "Mrs Rani"],
          answer: 0,
        },
        {
          prompt: { en: "What did Imran write his notes on?", te: "ఇమ్రాన్ గారు నోట్స్ దేని మీద రాసుకున్నారు?" },
          options: ["A small card", "A big sheet of paper", "His phone"],
          answer: 0,
        },
        {
          prompt: { en: "When were the new lights put up?", te: "కొత్త లైట్లు ఎప్పుడు పెట్టారు?" },
          options: ["Two weeks later", "The next morning", "After the rainy season"],
          answer: 0,
        },
      ],
    },
  ],
};
