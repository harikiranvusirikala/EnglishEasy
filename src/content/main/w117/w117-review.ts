import type { Activity, Bi, FixIt, ReviewDay } from "../../types";

/** Week 117, Day 7 (CURRICULUM §6): the automatic review (with a role play from the Conversation Day), a quick round of tale and proverb English, and a story: Tenali and the thieves. */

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
  id: "w117-review",
  kind: "review",
  title: { en: "Tales and Sayings", te: "కథలు, సామెతలు" },
  extras: [
    pick("q1", "The king asked Tenali ___ a story.", "ఒక కథ చెప్పమని రాజు గారు తెనాలిని అడిగారు.", ["to tell", "tell", "telling"], 0, {
      en: "After asked and a person, the next verb takes to, as in asked her to wait.",
      te: "asked, మనిషి తర్వాత వచ్చే verb కి ముందు to రావాలి, asked her to wait లాగా.",
    }),
    pick(
      "q2",
      "I ___ this proverb since I was a child.",
      "చిన్నప్పటి నుంచి ఈ సామెత నాకు తెలుసు.",
      ["have known", "am knowing", "know"],
      0,
      {
        en: "From a start in the past up to now, English uses have with the past form; Telugu uses the present.",
        te: "గతంలో మొదలై ఇప్పటిదాకా ఉన్నదానికి ఇంగ్లీష్‌లో have + past form; తెలుగులో present వాడతాం.",
      },
      "duration",
    ),
    pick(
      "q3",
      "This tale ___ us to think before we trust.",
      "నమ్మే ముందు ఆలోచించాలని ఈ కథ నేర్పిస్తుంది.",
      ["teaches", "teach", "is teaching"],
      0,
      {
        en: "One tale is like it, so the verb takes s; a lesson that is always true takes no -ing.",
        te: "ఒక్క కథ (it లాగా), అందుకే verb కి s; ఎప్పుడూ నిజమైన పాఠానికి -ing రాదు.",
      },
      "he-she-s",
    ),
    pick(
      "q4",
      "Once upon a time, there was ___ old crow near a village.",
      "అనగనగా ఒక ఊరి దగ్గర ఒక ముసలి కాకి ఉండేది.",
      ["an", "a", "the"],
      0,
      {
        en: "Old starts with a vowel sound, so it takes an; a tale's first mention never takes the.",
        te: "old అచ్చు శబ్దంతో మొదలవుతుంది, అందుకే an; కథలో మొదటిసారి వచ్చేదానికి the రాదు.",
      },
      "article",
    ),
    pick(
      "q5",
      "The lion asked the rabbit where ___.",
      "ఇంకో సింహం ఎక్కడ ఉందని సింహం కుందేలుని అడిగింది.",
      ["the other lion was", "was the other lion", "is the other lion"],
      0,
      {
        en: "A reported question keeps the order of a plain sentence, with was after the lion, and moves to the past.",
        te: "చెప్పిన ప్రశ్నలో మామూలు వాక్యం క్రమమే: సింహం తర్వాత was; కాలం కూడా past లోకి వెళ్తుంది.",
      },
      "question",
    ),
    pick(
      "q6",
      "Our saying, distant hills look smooth, ___ that far things look better.",
      "దూరపు కొండలు నునుపు అనే మన సామెతకి, దూరంగా ఉన్నవి బాగా కనిపిస్తాయని అర్థం.",
      ["means", "is meaning", "mean"],
      0,
      {
        en: "Mean is a state, so it takes no -ing, and one saying takes s.",
        te: "mean ఒక స్థితి, అందుకే -ing రాదు; ఒక్క సామెత కాబట్టి s వస్తుంది.",
      },
      "state-ing",
    ),
    {
      id: "story",
      type: "story",
      title: { en: "Tenali and the Thieves", te: "తెనాలి, దొంగలు" },
      teller: { en: "Gopal", te: "గోపాల్" },
      voice: "b",
      parts: [
        {
          en: "Let me tell you a story that my grandfather told me long ago. It is about Tenali Ramakrishna, the clever poet in King Krishnadevaraya's court.",
          te: "చాలా ఏళ్ళ క్రితం మా తాతయ్య నాకు చెప్పిన ఒక కథ చెప్తాను. ఇది కృష్ణదేవరాయల ఆస్థానంలోని తెలివైన కవి తెనాలి రామకృష్ణ గారి గురించి.",
        },
        {
          en: "One summer, there was very little rain in Vijayanagara. Tenali's garden was dry, and his plants were dying. There was a deep well in the garden, but pulling up water was hard work.",
          te: "ఒక వేసవిలో విజయనగరంలో వానలు చాలా తక్కువగా పడ్డాయి. తెనాలి గారి తోట ఎండిపోయింది, మొక్కలు వాడిపోతున్నాయి. తోటలో లోతైన బావి ఉంది, కానీ నీళ్ళు తోడటం చాలా కష్టమైన పని.",
        },
        {
          en: "One night, while Tenali was walking in his garden, he heard a sound. Three thieves were hiding behind the bushes. Tenali smiled, because he had an idea.",
          te: "ఒక రాత్రి తెనాలి గారు తోటలో నడుస్తుండగా, ఆయనకి ఏదో చప్పుడు వినిపించింది. ముగ్గురు దొంగలు పొదల వెనక దాక్కుని ఉన్నారు. తెనాలి గారు నవ్వుకున్నారు, ఎందుకంటే ఆయనకి ఒక ఆలోచన వచ్చింది.",
        },
        {
          en: "He went inside and stood near the window. Then he said loudly, There are many thieves in the city these days. I will put all my gold in a box and drop it into the well. After that, he filled a box with stones and dropped it into the well.",
          te: "ఆయన లోపలికి వెళ్ళి కిటికీ దగ్గర నిలబడ్డారు. తర్వాత గట్టిగా అన్నారు: ఈ మధ్య ఊళ్ళో దొంగలు ఎక్కువయ్యారు. నా బంగారమంతా ఒక పెట్టెలో పెట్టి బావిలో వేస్తాను. ఆ తర్వాత ఒక పెట్టె నిండా రాళ్ళు నింపి, దాన్ని బావిలో వేశారు.",
        },
        {
          en: "When the house was dark, the thieves came out. They began to pull water out of the well to reach the box. They worked all night and poured the water on the ground. It ran straight into the dry garden.",
          te: "ఇల్లంతా చీకటి పడ్డాక దొంగలు బయటికి వచ్చారు. పెట్టె అందుకోవడానికి బావిలోంచి నీళ్ళు తోడటం మొదలుపెట్టారు. రాత్రంతా తోడి నీళ్ళని నేల మీద పోశారు. ఆ నీళ్ళన్నీ నేరుగా ఎండిన తోటలోకి పారాయి.",
        },
        {
          en: "Near morning, the well was almost empty, but the thieves found only a box of stones. Then Tenali came out and thanked them. He told them that his plants had never had so much water! The thieves dropped their buckets and ran away.",
          te: "తెల్లవారుతుండగా బావి దాదాపు ఖాళీ అయింది, కానీ దొంగలకి రాళ్ళ పెట్టె ఒక్కటే దొరికింది. అప్పుడు తెనాలి గారు బయటికి వచ్చి వాళ్ళకి థాంక్స్ చెప్పారు. తన మొక్కలకి ఇంతకుముందెప్పుడూ ఇన్ని నీళ్ళు అందలేదని చెప్పారు! దొంగలు బకెట్లు అక్కడే పడేసి పారిపోయారు.",
        },
        {
          en: "From that day on, no thief came near Tenali's house. My grandfather always said that a clever mind is better than a strong arm. I think he was right, don't you?",
          te: "ఆ రోజు నుండి ఏ దొంగా తెనాలి గారి ఇంటి దగ్గరికి రాలేదు. బలమైన చేతుల కంటే తెలివైన బుర్ర మేలని మా తాతయ్య ఎప్పుడూ అనేవారు. ఆయన మాట నిజమే అనిపిస్తుంది, మీరేమంటారు?",
        },
      ],
      questions: [
        {
          prompt: { en: "What is the story about?", te: "ఈ కథ దేని గురించి?" },
          options: ["How Tenali tricked some thieves", "How Tenali found gold in a well", "How the king lost his gold"],
          answer: 0,
        },
        {
          prompt: { en: "Why was Tenali's garden dry?", te: "తెనాలి గారి తోట ఎందుకు ఎండిపోయింది?" },
          options: ["There was very little rain.", "The thieves took the water.", "The well had no water."],
          answer: 0,
        },
        {
          prompt: { en: "What did Tenali really drop into the well?", te: "తెనాలి గారు నిజానికి బావిలో ఏం వేశారు?" },
          options: ["A box of stones", "A box of gold", "A bucket of water"],
          answer: 0,
        },
        {
          prompt: { en: "What did Tenali tell the thieves in the morning?", te: "పొద్దున తెనాలి గారు దొంగలకి ఏం చెప్పారు?" },
          options: ["His plants had never had so much water.", "The gold was inside the house.", "The king's soldiers were coming."],
          answer: 0,
        },
      ],
    },
  ],
};
