import type { Activity, Bi, FixIt, ReviewDay } from "../../types";

/** Week 116, Day 7 (CURRICULUM §6): the automatic review (with a role play from the Conversation Day), a quick advice round, and a story. */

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
  id: "w116-review",
  kind: "review",
  title: { en: "Advice from the Heart", te: "మనసులోంచి సలహా" },
  extras: [
    pick("q1", "If I were you, I ___ buy it on EMI.", "నేనైతే, దాన్ని EMI మీద కొనను.", ["wouldn't", "won't", "didn't"], 0, {
      en: "Advice with If I were you takes wouldn't for no, because the case is only imagined.",
      te: "If I were you తో వద్దని చెప్పాలంటే wouldn't; ఇది ఊహ మాత్రమే కాబట్టి.",
    }),
    pick("q2", "What worked for me was ___ less rice at night.", "నాకు పనికొచ్చింది రాత్రి అన్నం తక్కువ తినడం.", ["eating", "eat", "ate"], 0, {
      en: "After What worked for me was, the action takes -ing, like Telugu తినడం.",
      te: "What worked for me was తర్వాత verb కి -ing, తెలుగులో 'తినడం' లాగా.",
    }),
    pick(
      "q3",
      "When I was your age, I spent too much ___ clothes.",
      "మీ వయసులో ఉన్నప్పుడు, బట్టల మీద చాలా ఎక్కువ ఖర్చు పెట్టాను.",
      ["on", "for", "in"],
      0,
      {
        en: "Spend money takes on; Telugu కోసం makes us reach for for.",
        te: "spend money తర్వాత on వస్తుంది; తెలుగు 'కోసం' వల్ల for అనేస్తాం.",
      },
      "preposition",
    ),
    pick(
      "q4",
      "You don't smoke, do you? ___, I don't. I never have.",
      "మీరు సిగరెట్ తాగరు కదా? లేదు, తాగను. ఎప్పుడూ తాగలేదు.",
      ["No", "Yes", "Not"],
      0,
      {
        en: "You do not smoke, so start with No; Telugu అవును makes people say Yes.",
        te: "మీరు తాగరు, అందుకే No తో మొదలుపెట్టాలి; తెలుగు 'అవును' వల్ల Yes అనేస్తాం.",
      },
      "negative-answer",
    ),
    pick(
      "q5",
      "My friend Rahim ___ every morning, rain or shine.",
      "నా స్నేహితుడు రహీమ్ గారు వాన పడినా, ఎండ కాసినా రోజూ పొద్దున నడుస్తారు.",
      ["walks", "walk", "walking"],
      0,
      {
        en: "One person, like he, takes s on the verb in the present.",
        te: "ఒక్కరి గురించి (he లాగా) present లో verb కి s చేర్చాలి.",
      },
      "he-she-s",
    ),
    pick(
      "q6",
      "Just ___ word of advice, if you don't mind.",
      "మీకు అభ్యంతరం లేకపోతే, ఒక చిన్న సలహా.",
      ["a", "an", "the"],
      0,
      {
        en: "One piece of advice takes a; an is only for words that start with sounds like a, e, i, o, u.",
        te: "ఒక సలహా కాబట్టి a; an అనేది a, e, i, o, u శబ్దాలతో మొదలయ్యే పదాలకి మాత్రమే.",
      },
      "article",
    ),
    pick(
      "q7",
      "What ___ you do in my place?",
      "నా స్థానంలో మీరుంటే ఏం చేస్తారు?",
      ["would", "are", "were"],
      0,
      {
        en: "An imagined question puts would before you; are and were can't go with do here.",
        te: "ఊహించి అడిగే ప్రశ్నలో you కంటే ముందు would; ఇక్కడ do తో are, were రావు.",
      },
      "question",
    ),
    pick(
      "q8",
      "It took me three ___ to feel better.",
      "నాకు నయం అనిపించడానికి మూడు నెలలు పట్టింది.",
      ["months", "month", "monthly"],
      0,
      {
        en: "After three, the word takes s, just as Telugu says నెలలు, not నెల.",
        te: "three తర్వాత s కావాలి; తెలుగులో కూడా 'నెల' కాదు, 'నెలలు' అంటాం.",
      },
      "plural",
    ),
    {
      id: "story",
      type: "story",
      title: { en: "The Bike Raju Didn't Buy", te: "రాజు కొనని bike" },
      teller: { en: "Narayana", te: "నారాయణ" },
      voice: "b",
      parts: [
        {
          en: "I am a retired school clerk, and I live in a small colony in Warangal. Every evening, I sit outside my house with a cup of tea. Young people from the colony often stop to chat with me.",
          te: "నేను రిటైర్డ్ స్కూల్ క్లర్క్‌ని, వరంగల్‌లో ఒక చిన్న కాలనీలో ఉంటాను. రోజూ సాయంత్రం ఒక కప్పు టీ తో ఇంటి బయట కూర్చుంటాను. కాలనీలోని యువకులు చాలాసార్లు ఆగి నాతో కబుర్లు చెప్తారు.",
        },
        {
          en: "Last year, my neighbour's son Raju came to see me. He had just started his first job at a bank. He was very excited. He said, Uncle, I'm going to buy an expensive bike on EMI next week.",
          te: "పోయిన సంవత్సరం పక్కింటి అబ్బాయి రాజు నన్ను చూడటానికి వచ్చారు. అప్పుడే ఒక bank లో మొదటి ఉద్యోగంలో చేరారు. చాలా ఉత్సాహంగా ఉన్నారు. 'అంకుల్, వచ్చే వారం EMI మీద ఖరీదైన bike కొనబోతున్నాను' అన్నారు.",
        },
        {
          en: "I wanted to say, Don't do it. It's a waste of money. But then I remembered my own father's orders. They never worked on me! So I only asked, Have you thought about the monthly payment?",
          te: "'వద్దు, అది డబ్బు దండగ' అనాలనిపించింది. కానీ అప్పుడు మా నాన్నగారి ఆజ్ఞలు గుర్తొచ్చాయి. అవి నా మీద ఎప్పుడూ పనిచేయలేదు! అందుకే, 'నెల నెలా కట్టాల్సిన డబ్బు గురించి ఆలోచించారా?' అని మాత్రమే అడిగాను.",
        },
        {
          en: "Raju said his salary was enough. So I told him a short story. When I was his age, I bought a costly radio on loan. I only wanted to show off to my friends.",
          te: "తన జీతం సరిపోతుందని రాజు అన్నారు. అప్పుడు నేను ఒక చిన్న కథ చెప్పాను. ఆయన వయసులో ఉన్నప్పుడు, నేను loan మీద ఒక ఖరీదైన radio కొన్నాను. స్నేహితుల ముందు గొప్పగా కనిపించాలని మాత్రమే.",
        },
        {
          en: "Then I fell ill for two months, and I couldn't pay. I learned the hard way that an emergency fund comes first. Raju was quiet for a minute. Then he asked, What would you do in my place?",
          te: "తర్వాత రెండు నెలలు నాకు ఒంట్లో బాగాలేదు, డబ్బు కట్టలేకపోయాను. emergency fund ముందు అని దెబ్బ తిన్నాకే నేర్చుకున్నాను. రాజు ఒక నిమిషం మౌనంగా ఉన్నారు. తర్వాత, 'నా స్థానంలో మీరుంటే ఏం చేస్తారు?' అని అడిగారు.",
        },
        {
          en: "I said, If I were you, I'd save for six months first. But it's your decision, of course. A week later, there was no new bike outside his house. Instead, Raju showed me a new savings passbook.",
          te: "'నేనైతే, ముందు ఆరు నెలలు దాచుకుంటాను. కానీ నిర్ణయం మీదే' అన్నాను. ఒక వారం తర్వాత ఆయన ఇంటి బయట కొత్త bike లేదు. బదులుగా, రాజు నాకు కొత్త savings passbook చూపించారు.",
        },
        {
          en: "Six months later, Raju's mother fell ill. Raju paid the hospital bill from his savings, without any loan. That evening, he brought me sweets. I learned something too: gentle advice works better than orders.",
          te: "ఆరు నెలల తర్వాత రాజు వాళ్ళ అమ్మగారికి ఒంట్లో బాగాలేదు. రాజు ఏ loan లేకుండా తన savings తోనే హాస్పిటల్ బిల్ కట్టారు. ఆ సాయంత్రం నాకు స్వీట్లు తెచ్చిచ్చారు. నేనూ ఒకటి నేర్చుకున్నాను: ఆజ్ఞల కంటే మెత్తని సలహానే బాగా పనిచేస్తుంది.",
        },
      ],
      questions: [
        {
          prompt: { en: "What is the story about?", te: "ఈ కథ దేని గురించి?" },
          options: ["Gentle advice that helped a young man", "A new bike for the bank", "A radio that stopped working"],
          answer: 0,
        },
        {
          prompt: { en: "What did Raju want to buy on EMI?", te: "రాజు EMI మీద ఏం కొనాలనుకున్నారు?" },
          options: ["An expensive bike", "A radio", "A new phone"],
          answer: 0,
        },
        {
          prompt: { en: "What did Narayana buy on loan when he was young?", te: "నారాయణ గారు చిన్నప్పుడు loan మీద ఏం కొన్నారు?" },
          options: ["A costly radio", "A scooter", "A bike"],
          answer: 0,
        },
        {
          prompt: { en: "How did Raju pay the hospital bill?", te: "రాజు హాస్పిటల్ బిల్ ఎలా కట్టారు?" },
          options: ["From his savings", "With a bank loan", "His friends paid it"],
          answer: 0,
        },
      ],
    },
  ],
};
