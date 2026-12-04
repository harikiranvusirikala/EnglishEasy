import type { Activity, Bi, FixIt, ReviewDay } from "../../types";

/** Week 106, Day 7 (CURRICULUM §6): the automatic review (with a role play from the Conversation Day), a quick round on suggestions, since, jobs and results, and a story. */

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
  id: "w106-review",
  kind: "review",
  title: { en: "Let's Solve It Together", te: "కలిసి పరిష్కరిద్దాం" },
  extras: [
    pick("q1", "What if we ___ a notice on the gate?", "గేట్ మీద ఒక notice పెడితే ఎలా ఉంటుంది?", ["put up", "will put up", "putting up"], 0, {
      en: "After What if, the verb stays plain, with no will and no -ing.",
      te: "What if తర్వాత verb మామూలుగానే; will గానీ -ing గానీ రావు.",
    }),
    pick(
      "q2",
      "Why ___ we ask the water board for a fixed time?",
      "water board వాళ్ళని ఒక fixed టైమ్ ఎందుకు అడగకూడదు?",
      ["don't", "doesn't", "aren't"],
      0,
      {
        en: "With we, the helper is don't; doesn't is only for he, she or it.",
        te: "we తో don't వస్తుంది; doesn't అనేది he, she, it కి మాత్రమే.",
      },
      "question",
    ),
    pick(
      "q3",
      "It's been happening ___ the pipeline work started.",
      "pipeline పని మొదలైనప్పటి నుంచి ఇలా జరుగుతోంది.",
      ["since", "from", "for"],
      0,
      {
        en: "After It's been, a starting point takes since; Telugu నుంచి makes people say from.",
        te: "It's been తర్వాత మొదలైన సమయానికి since; తెలుగు 'నుంచి' వల్ల from అనేస్తాం.",
      },
      "preposition",
    ),
    pick("q4", "Could you handle ___ the money, Jyothi?", "జ్యోతి గారూ, డబ్బులు వసూలు చేసే పని మీరు చూసుకుంటారా?", ["collecting", "collect", "to collecting"], 0, {
      en: "Handle is followed by an -ing word, the same as take care of.",
      te: "handle తర్వాత -ing మాట వస్తుంది, take care of లాగానే.",
    }),
    pick("q5", "The streetlights have ___ fixed, but the drain is still blocked.", "వీధి దీపాలు బాగు చేశారు, కానీ డ్రెయిన్ ఇంకా మూసుకుపోయే ఉంది.", ["been", "be", "being"], 0, {
      en: "Someone else fixed them, so have takes been before the done word.",
      te: "వేరేవాళ్ళు బాగు చేశారు, అందుకే have తర్వాత, fixed ముందు been.",
    }),
    pick(
      "q6",
      "Not everyone ___ WhatsApp, so let's put up a notice too.",
      "అందరూ WhatsApp వాడరు, అందుకే notice కూడా పెడదాం.",
      ["uses", "use", "using"],
      0,
      {
        en: "Not everyone counts as one person, so the verb takes s, as with he.",
        te: "not everyone ని ఒక్కరిలాగా చూడాలి, అందుకే he లాగా verb కి s.",
      },
      "he-she-s",
    ),
    {
      id: "story",
      type: "story",
      title: { en: "The Dark Park", te: "చీకటి పార్క్" },
      teller: { en: "Venkat", te: "వెంకట్" },
      voice: "b",
      parts: [
        {
          en: "Behind our colony in Karimnagar, there is a small park. For years, many of us walked there every evening. But last winter, the lights stopped working. Soon the park was dark and empty.",
          te: "కరీంనగర్‌లో మా కాలనీ వెనకాల ఒక చిన్న పార్క్ ఉంది. చాలా ఏళ్ళుగా మాలో చాలామంది రోజూ సాయంత్రం అక్కడ నడిచేవాళ్ళం. కానీ పోయిన చలికాలం లైట్లు పనిచేయడం మానేశాయి. కొన్నాళ్ళకే పార్క్ చీకటిగా, ఖాళీగా అయిపోయింది.",
        },
        {
          en: "Everyone complained, but nobody did anything. One evening, my friend Usha said, The problem is not only the lights. The problem is that we only complain. Her words made all of us think.",
          te: "అందరూ ఫిర్యాదు చేశారు, కానీ ఎవరూ ఏమీ చేయలేదు. ఒక సాయంత్రం మా స్నేహితురాలు ఉష గారు, 'సమస్య లైట్లు ఒక్కటే కాదు. సమస్య ఏంటంటే, మనం ఫిర్యాదు మాత్రమే చేస్తున్నాం' అన్నారు. ఆవిడ మాటలు మా అందరినీ ఆలోచింపజేశాయి.",
        },
        {
          en: "So we met at my house on Sunday. Usha said, What if we write to the municipal office together? Ramana said, Why don't we clean the park ourselves too? We could always ask the college students to help.",
          te: "అందుకే ఆదివారం మా ఇంట్లో కలిశాం. 'మనందరం కలిసి municipal office కి రాస్తే ఎలా ఉంటుంది?' అని ఉష గారు అన్నారు. 'పార్క్ మనమే శుభ్రం చేయొచ్చు కదా? అవసరమైతే college పిల్లల సాయం అడగొచ్చు' అని రమణ గారు అన్నారు.",
        },
        {
          en: "Not every idea was good. Narayana wanted to collect money for new lights. I said, That might not work, because new lights cost a lot. The good thing about a letter is that it costs nothing.",
          te: "అన్ని ఆలోచనలూ మంచివి కావు. కొత్త లైట్ల కోసం డబ్బులు వసూలు చేద్దామని నారాయణ గారు అన్నారు. 'అది పని చేయకపోవచ్చు, కొత్త లైట్లకి చాలా ఖర్చవుతుంది. ఉత్తరంలో మంచి విషయం ఏంటంటే, దానికి ఖర్చే లేదు' అన్నాను.",
        },
        {
          en: "Then we divided the jobs. I said, Leave the letter to me. Usha collected signatures from forty houses. Ramana and the students cleaned the park on two Sundays.",
          te: "తర్వాత పనులు పంచుకున్నాం. 'ఉత్తరం నాకు వదిలేయండి' అన్నాను. ఉష గారు నలభై ఇళ్ళ నుంచి సంతకాలు తీసుకున్నారు. రమణ గారు, college పిల్లలు రెండు ఆదివారాలు పార్క్ శుభ్రం చేశారు.",
        },
        {
          en: "Three weeks later, the lights were fixed. Two new benches were put in too. Since then, the park has been full again every evening.",
          te: "మూడు వారాల తర్వాత లైట్లు బాగు చేశారు. రెండు కొత్త బెంచీలు కూడా వేశారు. అప్పటి నుంచి రోజూ సాయంత్రం పార్క్ మళ్ళీ నిండుగా ఉంటోంది.",
        },
        {
          en: "Now, when something goes wrong in our colony, we don't just complain. We sit down together and ask, What if we try this? It works almost every time.",
          te: "ఇప్పుడు మా కాలనీలో ఏదైనా సమస్య వస్తే, ఫిర్యాదు చేసి ఊరుకోం. అందరం కలిసి కూర్చుని, 'ఇలా చేస్తే ఎలా ఉంటుంది?' అని అడుగుతాం. దాదాపు ప్రతిసారీ పని చేస్తుంది.",
        },
      ],
      questions: [
        {
          prompt: { en: "What is the story about?", te: "ఈ కథ దేని గురించి?" },
          options: ["Neighbours fixing a problem in their park together", "A new college in Karimnagar", "A walk on a hot summer morning"],
          answer: 0,
        },
        {
          prompt: { en: "Why did people stop going to the park?", te: "జనం పార్క్‌కి వెళ్ళడం ఎందుకు మానేశారు?" },
          options: ["The lights stopped working.", "The benches were broken.", "Dogs came into the park."],
          answer: 0,
        },
        {
          prompt: { en: "Why didn't Venkat like the idea of collecting money?", te: "డబ్బులు వసూలు చేసే ఆలోచన వెంకట్ గారికి ఎందుకు నచ్చలేదు?" },
          options: ["New lights cost a lot.", "Nobody had time.", "The students said no."],
          answer: 0,
        },
        {
          prompt: { en: "Who helped Ramana clean the park?", te: "పార్క్ శుభ్రం చేయడానికి రమణ గారికి ఎవరు సాయం చేశారు?" },
          options: ["College students", "The municipal staff", "Usha and Narayana"],
          answer: 0,
        },
      ],
    },
  ],
};
