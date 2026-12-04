import type { Activity, Bi, FixIt, ReviewDay } from "../../types";

/** Week 111, Day 7 (CURRICULUM §6): the automatic review (with a role play from the Conversation Day), a quick both, either, neither and a few round, and a story. */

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
  id: "w111-review",
  kind: "review",
  title: { en: "Which One Will It Be?", te: "ఏది తీసుకుందాం?" },
  extras: [
    pick("q1", "Both hospitals ___ an emergency ward.", "రెండు హాస్పిటల్స్‌లోనూ emergency ward ఉంది.", ["have", "has", "having"], 0, {
      en: "Both means two, so the verb is have, with no s; has is only for one.",
      te: "Both అంటే రెండు, అందుకే verb have, s లేకుండా; has ఒక్కదానికే.",
    }),
    pick(
      "q2",
      "Either day ___ fine for the eye camp.",
      "eye camp కి ఏ రోజైనా పర్వాలేదు.",
      ["is", "are", "be"],
      0,
      {
        en: "Either picks one day of the two, so the verb is is; are is for two or more.",
        te: "Either రెండిట్లో ఒక్క రోజునే ఎంచుకుంటుంది, అందుకే is; are రెండు అంతకంటే ఎక్కువకి.",
      },
      "be",
    ),
    pick("q3", "Neither of the flats ___ a lift.", "ఆ ఫ్లాట్లలో దేనికీ lift లేదు.", ["has", "doesn't have", "not has"], 0, {
      en: "Neither already means no, so a second not is wrong; the verb stays has.",
      te: "Neither లోనే 'లేదు' ఉంది, ఇంకో not తప్పు; verb has గానే ఉంటుంది.",
    }),
    pick(
      "q4",
      "There's ___ milk left, so we can make two cups of tea.",
      "కొంచెం పాలు మిగిలాయి, రెండు కప్పుల టీ చేసుకోవచ్చు.",
      ["a little", "a few", "few"],
      0,
      {
        en: "Milk can't be counted, so it takes a little; the word so shows there is still enough.",
        te: "పాలని లెక్కపెట్టలేం, అందుకే a little; so అన్న మాట ఇంకా సరిపడా ఉందని చూపిస్తుంది.",
      },
      "plural",
    ),
    pick("q5", "You can pay either by UPI ___ in cash.", "UPI తో గానీ, cash తో గానీ కట్టొచ్చు.", ["or", "nor", "and"], 0, {
      en: "Either always pairs with or; nor is the partner of neither.",
      te: "Either కి జోడీ ఎప్పుడూ or; nor అనేది neither కి జోడీ.",
    }),
    pick(
      "q6",
      "I ___ a member of this club for ten years.",
      "పదేళ్ళుగా ఈ club లో member గా ఉన్నాను.",
      ["have been", "am", "am being"],
      0,
      {
        en: "For a time that started long ago and goes on, English uses have been; the Telugu present makes people say am.",
        te: "చాలా కాలం క్రితం మొదలై ఇప్పటికీ సాగుతుంటే have been; తెలుగులో ఇప్పటి కాలం వల్ల am అనేస్తాం.",
      },
      "duration",
    ),
    {
      id: "story",
      type: "story",
      title: { en: "Two Invitations", te: "రెండు ఆహ్వానాలు" },
      teller: { en: "Sarala", te: "సరళ" },
      voice: "a",
      parts: [
        {
          en: "Last Ugadi, I had a happy problem. My old friend Padma invited me for lunch in Guntur. On the same day, my cousin Mohan invited me to Tenali.",
          te: "పోయిన ఉగాదికి నాకు ఒక తియ్యని సమస్య వచ్చింది. నా పాత స్నేహితురాలు పద్మ గారు గుంటూరులో భోజనానికి పిలిచారు. అదే రోజు మా కజిన్ మోహన్ గారు తెనాలికి పిలిచారు.",
        },
        {
          en: "I wanted to go to both places, but that was impossible. Either trip takes two hours by bus. And neither of them wanted to change the day.",
          te: "రెండు చోట్లకీ వెళ్ళాలని ఉంది, కానీ అది కుదరని పని. ఏ ఊరికి వెళ్ళినా బస్సులో రెండు గంటలు పడుతుంది. ఇద్దరిలో ఎవరూ రోజు మార్చడానికి ఒప్పుకోలేదు.",
        },
        {
          en: "I thought about it for a few days. I had little money left that month. Very few buses run on festival days, too. I was quite worried.",
          te: "కొన్ని రోజులు దాని గురించే ఆలోచించాను. ఆ నెల నా దగ్గర డబ్బులు చాలా తక్కువ మిగిలాయి. పండగ రోజుల్లో బస్సులు కూడా చాలా తక్కువ తిరుగుతాయి. నాకు బాగా కంగారుగా ఉంది.",
        },
        {
          en: "Then my neighbour Salma gave me an idea. She said, Why don't you invite both of them to your house? I liked the idea at once.",
          te: "అప్పుడు మా పక్కింటి సల్మా గారు ఒక ఉపాయం చెప్పారు. 'ఇద్దరినీ మీ ఇంటికే ఎందుకు పిలవకూడదు?' అన్నారు. ఆ ఆలోచన నాకు వెంటనే నచ్చింది.",
        },
        {
          en: "So I called them both. Padma said yes, and Mohan said yes too! I made pulihora, Ugadi pachadi and a few sweets. A few neighbours joined us as well.",
          te: "అందుకే ఇద్దరికీ phone చేశాను. పద్మ గారు సరే అన్నారు, మోహన్ గారు కూడా సరే అన్నారు! పులిహోర, ఉగాది పచ్చడి, కొన్ని స్వీట్లు చేశాను. కొంతమంది పక్కింటివాళ్ళు కూడా వచ్చారు.",
        },
        {
          en: "By evening, there was very little food left, but everyone was happy. Padma and Mohan met for the first time that day.",
          te: "సాయంత్రానికి తిండి దాదాపు అయిపోయింది, కానీ అందరూ సంతోషంగా ఉన్నారు. పద్మ గారు, మోహన్ గారు ఆ రోజే మొదటిసారి కలిశారు.",
        },
        {
          en: "Now both of them are good friends. Every Ugadi, neither of them invites me anywhere. They both come to my house instead!",
          te: "ఇప్పుడు ఇద్దరూ మంచి స్నేహితులయ్యారు. ప్రతి ఉగాదికి ఇద్దరిలో ఎవరూ నన్ను ఎక్కడికీ పిలవరు. బదులుగా ఇద్దరూ మా ఇంటికే వస్తారు!",
        },
      ],
      questions: [
        {
          prompt: { en: "What is the story about?", te: "ఈ కథ దేని గురించి?" },
          options: ["Two invitations on the same day", "A bus trip to Tenali", "Cooking for a wedding"],
          answer: 0,
        },
        {
          prompt: { en: "Where did Mohan invite Sarala?", te: "మోహన్ గారు సరళ గారిని ఎక్కడికి పిలిచారు?" },
          options: ["Tenali", "Guntur", "Nellore"],
          answer: 0,
        },
        {
          prompt: { en: "Who gave Sarala the idea?", te: "సరళ గారికి ఆ ఉపాయం ఎవరు చెప్పారు?" },
          options: ["Her neighbour Salma", "Her friend Padma", "Her cousin Mohan"],
          answer: 0,
        },
        {
          prompt: { en: "What happens every Ugadi now?", te: "ఇప్పుడు ప్రతి ఉగాదికి ఏం జరుగుతుంది?" },
          options: ["Padma and Mohan both come to Sarala's house.", "Sarala goes to Guntur and then to Tenali.", "Sarala stays at home alone."],
          answer: 0,
        },
      ],
    },
  ],
};
