import type { Activity, Bi, FixIt, ReviewDay } from "../../types";

/**
 * Week 107, Day 7 (CURRICULUM §6): Checkpoint 8 (§2b) — the automatic review, with the Conversation Day's budget
 * question at the AGM as the check's role play, a mixed round across Weeks 95–106, the listening task (a story of
 * about two and a half minutes, heard first) and the 2-minute speaking mission (speaking at a meeting).
 */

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
  id: "w107-review",
  kind: "review",
  title: { en: "Checkpoint", te: "చెక్‌పాయింట్" },
  extras: [
    pick("q1", "___ the bus was crowded, we reached the function on time.", "బస్సు కిక్కిరిసి ఉన్నా, మేము టైమ్‌కి function కి చేరాం.", ["Although", "Despite", "However"], 0, {
      en: "A full sentence follows, so although fits; despite needs a noun, and however starts a new sentence.",
      te: "తర్వాత పూర్తి వాక్యం ఉంది, అందుకే although; despite కి noun కావాలి, however కొత్త వాక్యం మొదలుపెడుతుంది.",
    }),
    pick("q2", "Ugadi pachadi ___ with six tastes, from sweet to bitter.", "ఉగాది పచ్చడి తీపి నుంచి చేదు వరకు ఆరు రుచులతో చేస్తారు.", ["is made", "makes", "is make"], 0, {
      en: "The pachadi doesn't make anything itself, so English uses is with the -ed form, made.",
      te: "పచ్చడి తనంతట తాను ఏమీ చేయదు, అందుకే is తో పాటు -ed form, made వాడాలి.",
    }),
    pick(
      "q3",
      "The clerk asked when ___ the form.",
      "ఫారం ఎప్పుడు పంపించానని క్లర్క్ గారు అడిగారు.",
      ["I had sent", "had I sent", "did I send"],
      0,
      {
        en: "A passed-on question keeps the normal order, so I comes first, and there is no did.",
        te: "ఇంకొకరి ప్రశ్న చెప్పేటప్పుడు మామూలు వరుస: I ముందు వస్తుంది, did రాదు.",
      },
      "question",
    ),
    pick("q4", "Thanks for asking, but I'm afraid I ___ lend my car this week.", "అడిగినందుకు థాంక్స్, కానీ సారీ, ఈ వారం నా కారు ఇవ్వలేను.", ["can't", "not", "don't can"], 0, {
      en: "A polite refusal uses I'm afraid I can't; English never puts not or don't before can like that.",
      te: "మర్యాదగా వద్దనడానికి I'm afraid I can't; can ముందు not గానీ don't గానీ అలా రావు.",
    }),
    pick("q5", "What ___ we start a cleaning drive on Sunday?", "ఆదివారం ఒక క్లీనింగ్ డ్రైవ్ మొదలుపెడితే ఎలా ఉంటుంది?", ["if", "about", "for"], 0, {
      en: "What if we is a soft suggestion; What about needs an -ing word after it, like starting.",
      te: "What if we అనేది మెత్తని సూచన; What about తర్వాత -ing పదం కావాలి, starting లాగా.",
    }),
    pick("q6", "If you deliver it free, I ___ take it today.", "మీరు ఫ్రీగా డెలివరీ చేస్తే, ఈ రోజే తీసుకుంటాను.", ["will", "would have", "had"], 0, {
      en: "An offer about a real future, with if and the present, takes will in the other half.",
      te: "నిజంగా జరగగలిగే భవిష్యత్తు ఆఫర్‌లో, if + present ఉంటే రెండో భాగంలో will వస్తుంది.",
    }),
    pick(
      "q7",
      "The announcement asked passengers to keep their ___ with them.",
      "ప్రయాణికులు తమ లగేజీ తమ దగ్గరే ఉంచుకోవాలని అనౌన్స్‌మెంట్‌లో చెప్పారు.",
      ["luggage", "luggages", "a luggage"],
      0,
      {
        en: "Luggage cannot be counted in English, so it never takes s or a, even for many bags.",
        te: "ఇంగ్లీష్‌లో luggage ని లెక్కపెట్టరు, అందుకే ఎన్ని సంచులున్నా s గానీ a గానీ రావు.",
      },
      "plural",
    ),
    pick(
      "q8",
      "The secretary ___ the minutes after every meeting.",
      "ప్రతి మీటింగ్ తర్వాత సెక్రటరీ గారు మినిట్స్ పంపిస్తారు.",
      ["sends", "send", "is sending"],
      0,
      {
        en: "After every meeting means a habit, and the secretary is one person, so the verb takes s.",
        te: "ప్రతి మీటింగ్ తర్వాత అంటే అలవాటు; సెక్రటరీ ఒక్కరే, అందుకే verb కి s.",
      },
      "he-she-s",
    ),
    pick(
      "q9",
      "You didn't read the notice? ___, I missed it.",
      "మీరు నోటీస్ చదవలేదా? లేదు, చూడలేదు.",
      ["No", "Yes", "Not"],
      0,
      {
        en: "You did not read it, so English starts with No, even though Telugu may say అవును.",
        te: "మీరు చదవలేదు, అందుకే ఇంగ్లీష్‌లో No తో మొదలవుతుంది; తెలుగులో 'అవును' అన్నా సరే.",
      },
      "negative-answer",
    ),
    pick(
      "q10",
      "Our colony ___ without a park since two thousand ten.",
      "2010 నుంచి మా కాలనీకి పార్క్ లేదు.",
      ["has been", "is", "was being"],
      0,
      {
        en: "From a past year until now takes has been with since; is only tells about today.",
        te: "గతంలో ఒక ఏడాది నుంచి ఇప్పటి వరకు అంటే since తో has been; is ఈ రోజు గురించి మాత్రమే చెప్తుంది.",
      },
      "duration",
    ),
    {
      id: "story",
      type: "story",
      title: { en: "A Shelter at the Bus Stop", te: "బస్ స్టాప్‌లో షెల్టర్" },
      teller: { en: "Rahim", te: "రహీమ్" },
      voice: "b",
      parts: [
        {
          en: "I'm Rahim, and I have lived in Khammam for almost forty years. There's a bus stop on the main road near our colony. For years, it had no shelter, so people waited in the hot sun. Last May, my neighbour Sarala fainted there in the heat.",
          te: "నా పేరు రహీమ్, దాదాపు నలభై ఏళ్ళుగా ఖమ్మంలో ఉంటున్నాను. మా కాలనీ దగ్గర మెయిన్ రోడ్డు మీద ఒక బస్ స్టాప్ ఉంది. ఏళ్ళ తరబడి దానికి షెల్టర్ లేదు, అందుకే జనం మండే ఎండలో నిలబడి ఎదురుచూసేవారు. పోయిన మే నెలలో, పక్కింటి సరళ గారు అక్కడ ఎండకి కళ్ళు తిరిగి పడిపోయారు.",
        },
        {
          en: "A week later, I read in the paper that the municipality would help colonies build shelters. But the residents had to pay a part of the cost. Although I had never spoken at a meeting, I decided to raise the issue.",
          te: "ఒక వారం తర్వాత, కాలనీలు షెల్టర్లు కట్టుకోవడానికి మున్సిపాలిటీ సాయం చేస్తుందని పేపర్‌లో చదివాను. కానీ ఖర్చులో కొంత భాగం కాలనీ వాళ్ళే భరించాలి. ఇంతకు ముందు ఎప్పుడూ మీటింగ్‌లో మాట్లాడకపోయినా, ఈ విషయం లేవనెత్తాలని నిర్ణయించుకున్నాను.",
        },
        {
          en: "At the residents' meeting, my hands were shaking. But I said Good evening, everyone, and gave three points: the sun, the rain and the dark at night. For example, I told them about Sarala. The whole hall went quiet.",
          te: "కాలనీ మీటింగ్‌లో నా చేతులు వణుకుతున్నాయి. కానీ 'Good evening, everyone' అని మొదలుపెట్టి, మూడు విషయాలు చెప్పాను: ఎండ, వాన, రాత్రి చీకటి. ఉదాహరణకి, సరళ గారి సంగతి చెప్పాను. హాల్ అంతా నిశ్శబ్దం అయిపోయింది.",
        },
        {
          en: "Some people said the cost was too high. Others felt it was the municipality's job, not ours. But most people agreed that something had to be done. In the end, the committee voted to go ahead.",
          te: "ఖర్చు మరీ ఎక్కువని కొందరు అన్నారు. అది మున్సిపాలిటీ పని, మనది కాదని మరికొందరు అనుకున్నారు. కానీ ఏదో ఒకటి చేయాల్సిందేనని చాలా మంది ఒప్పుకున్నారు. చివరికి, ముందుకు వెళ్దామని కమిటీ ఓటు వేసింది.",
        },
        {
          en: "A contractor quoted eighty thousand rupees. I told him that was more than we had expected. After some polite bargaining, we agreed on sixty-five thousand, with a bench included.",
          te: "ఒక కాంట్రాక్టర్ ఎనభై వేల రూపాయలు అవుతుందన్నారు. మేము అనుకున్నదానికంటే అది ఎక్కువని ఆయనకి చెప్పాను. కాసేపు మర్యాదగా బేరం ఆడాక, ఒక బెంచీతో సహా అరవై ఐదు వేలకి ఒప్పుకున్నాం.",
        },
        {
          en: "Then a company called with an offer. They would pay for everything if they could put big adverts on the shelter. I thanked them, but I said no. The adverts would block the drivers' view of the bus stop.",
          te: "అప్పుడు ఒక కంపెనీ ఫోన్ చేసి ఒక ఆఫర్ ఇచ్చింది. షెల్టర్ మీద పెద్ద పెద్ద యాడ్స్ పెట్టనిస్తే, ఖర్చంతా వాళ్ళే పెడతామన్నారు. థాంక్స్ చెప్పాను, కానీ వద్దన్నాను. ఆ యాడ్స్ వల్ల డ్రైవర్లకి బస్ స్టాప్ సరిగ్గా కనిపించదు.",
        },
        {
          en: "The shelter was built within a month. Now students, workers and elders wait there in the shade. Sarala sits on the new bench every morning. Looking back, I'm glad I spoke up instead of waiting for someone else.",
          te: "నెల లోపే షెల్టర్ కట్టేశారు. ఇప్పుడు విద్యార్థులు, పనికి వెళ్ళేవాళ్ళు, పెద్దవాళ్ళు అందరూ అక్కడ నీడలో ఎదురుచూస్తారు. సరళ గారు రోజూ పొద్దున కొత్త బెంచీ మీద కూర్చుంటారు. ఇప్పుడు వెనక్కి తిరిగి చూస్తే, ఇంకెవరో చేస్తారని ఎదురుచూడకుండా నేను మాట్లాడినందుకు సంతోషంగా ఉంది.",
        },
      ],
      questions: [
        {
          prompt: { en: "What is the story about?", te: "ఈ కథ దేని గురించి?" },
          options: ["How a colony got a bus shelter", "A bus accident on the main road", "A new bus route to Khammam"],
          answer: 0,
        },
        {
          prompt: { en: "What happened to Sarala last May?", te: "పోయిన మే నెలలో సరళ గారికి ఏమైంది?" },
          options: ["She fainted in the heat at the bus stop.", "She missed her bus to the hospital.", "She slipped on the wet road."],
          answer: 0,
        },
        {
          prompt: { en: "What price did they agree with the contractor?", te: "కాంట్రాక్టర్‌తో ఏ ధరకి ఒప్పుకున్నారు?" },
          options: ["Sixty-five thousand, with a bench", "Eighty thousand, with a bench", "Fifty thousand, without a bench"],
          answer: 0,
        },
        {
          prompt: { en: "Why did Rahim say no to the company?", te: "రహీమ్ గారు ఆ కంపెనీకి ఎందుకు వద్దన్నారు?" },
          options: ["The adverts would block the view of the bus stop.", "The company wanted too much money.", "The committee didn't like the company."],
          answer: 0,
        },
      ],
    },
    {
      id: "m1",
      type: "mission",
      title: { en: "Speaking at a meeting", te: "మీటింగ్‌లో మాట్లాడటం" },
      prompts: [
        "Good evening, everyone. My name is … I'd like to talk about …",
        "First, …",
        "Second, …",
        "For example, last month …",
        "Finally, …",
        "To sum up, if we …, we can … Thank you for listening.",
      ],
      seconds: 120,
    },
  ],
};
