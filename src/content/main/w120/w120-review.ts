import type { Activity, Bi, FixIt, ReviewDay } from "../../types";

/**
 * Week 120, Day 7 (CURRICULUM §6): Checkpoint 9 (§2b), the end of Stage 4 — the automatic review, with the Conversation
 * Day's welcome for the chief guest as the check's role play, a mixed round across Weeks 108–119 and the stage, the
 * listening task (a folk tale of about two and a half minutes, heard first), the 2-minute speaking mission (a folk tale or
 * my own story), and a celebration call for finishing Stage 4.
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
  id: "w120-review",
  kind: "review",
  title: { en: "Stage 4 Review", te: "సులభంగా ఇంగ్లీష్ పునశ్చరణ" },
  extras: [
    pick("q1", "I ___ have left home so late. I missed the bus.", "ఇంటి నుంచి అంత ఆలస్యంగా బయల్దేరకూడదు. బస్సు మిస్ అయ్యాను.", ["shouldn't", "didn't", "don't"], 0, {
      en: "Feeling sorry about something you did takes shouldn't have; did and do never come before have like this.",
      te: "చేసిన పని గురించి బాధకి shouldn't have; ఇలా have ముందు did, do రావు.",
    }),
    pick("q2", "Please don't call at eight; I will ___ on the train then.", "ఎనిమిదింటికి ఫోన్ చేయకండి; అప్పుడు నేను రైల్లో ప్రయాణిస్తూ ఉంటాను.", ["be travelling", "travelling", "be travel"], 0, {
      en: "Something going on at a future time takes will be with the -ing form of the verb.",
      te: "భవిష్యత్తులో ఒక టైమ్‌కి జరుగుతూ ఉండేదానికి will be తో పాటు verb -ing form.",
    }),
    pick("q3", "I ___ you get well soon.", "మీరు త్వరగా కోలుకోవాలని కోరుకుంటున్నాను.", ["hope", "wish", "am wishing"], 0, {
      en: "A good thing that can really happen takes hope; wish is for things that are not true now.",
      te: "నిజంగా జరగగలిగే మంచి విషయానికి hope; wish ఇప్పుడు నిజం కానివాటికి.",
    }),
    pick("q4", "___ of the two buses goes to Tenali, so let's take the train.", "ఆ రెండు బస్సుల్లో ఏదీ తెనాలి వెళ్ళదు, అందుకే రైల్లో వెళ్దాం.", ["Neither", "Both", "None"], 0, {
      en: "Neither means not this one and not that one, and it is used for a choice of two.",
      te: "neither అంటే ఇదీ కాదు, అదీ కాదు; రెండింటిలో ఎంచుకునేటప్పుడు వాడతారు.",
    }),
    pick("q5", "In this photo, there ___ about thirty people outside the hall.", "ఈ ఫోటోలో హాల్ బయట దాదాపు ముప్పై మంది ఉన్నారు.", ["are", "is", "have"], 0, {
      en: "Thirty people is more than one, so there takes are; have is never used for there in this way.",
      te: "ముప్పై మంది అంటే ఒకరి కంటే ఎక్కువ, అందుకే there are; ఇక్కడ have రాదు.",
    }),
    pick(
      "q6",
      "Every evening, my neighbour Satish ___ English with me on the phone.",
      "ప్రతి సాయంత్రం పక్కింటి సతీష్ గారు ఫోన్‌లో నాతో ఇంగ్లీష్ ప్రాక్టీస్ చేస్తారు.",
      ["practices", "practice", "practicing"],
      0,
      {
        en: "One person and an everyday habit: the verb takes s, and it never takes -ing alone.",
        te: "ఒక్కరు, రోజువారీ అలవాటు: verb కి s వస్తుంది; ఒట్టి -ing రాదు.",
      },
      "he-she-s",
    ),
    pick(
      "q7",
      "The librarian asked me what time the programme ___.",
      "కార్యక్రమం ఎన్నింటికి మొదలైందని లైబ్రేరియన్ గారు అడిగారు.",
      ["started", "did it start", "does start"],
      0,
      {
        en: "A passed-on question keeps the order of a normal sentence, so did drops out and the verb moves to the past.",
        te: "ఇంకొకరి ప్రశ్న చెప్పేటప్పుడు మామూలు వాక్యం వరుసే; did రాదు, verb past లోకి వెళ్తుంది.",
      },
      "question",
    ),
    pick(
      "q8",
      "You haven't told your story yet? ___, I'm next.",
      "మీరు ఇంకా మీ కథ చెప్పలేదా? లేదు, తర్వాత నేనే.",
      ["No", "Yes", "Not"],
      0,
      {
        en: "You have not told it, so English starts with No, even when Telugu says అవును.",
        te: "మీరు ఇంకా చెప్పలేదు, అందుకే ఇంగ్లీష్‌లో No తో మొదలు; తెలుగులో 'అవును' అన్నా సరే.",
      },
      "negative-answer",
    ),
    pick(
      "q9",
      "We waited for ___ hour at the station before the train came.",
      "రైలు వచ్చే ముందు స్టేషన్‌లో ఒక గంట ఎదురుచూశాం.",
      ["an", "a", "some"],
      0,
      {
        en: "The h in hour is silent, so the word starts with a vowel sound and takes an.",
        te: "hour లో h పలకరు, అందుకే అచ్చు శబ్దంతో మొదలవుతుంది; కాబట్టి an.",
      },
      "article",
    ),
    pick(
      "q10",
      "I ___ this folk tale since I was a child.",
      "చిన్నప్పటి నుంచి ఈ జానపద కథ నాకు తెలుసు.",
      ["have known", "know", "am knowing"],
      0,
      {
        en: "From childhood until now takes have known with since; know alone is only for now, never with since.",
        te: "చిన్నప్పటి నుంచి ఇప్పటి వరకు అంటే since తో have known; ఒట్టి know ఇప్పటికే, since తో రాదు.",
      },
      "duration",
    ),
    {
      id: "story",
      type: "story",
      title: { en: "The Farmer Who Laughed at the River", te: "నదిని చూసి నవ్విన రైతు" },
      teller: { en: "Sarala", te: "సరళ" },
      voice: "a",
      parts: [
        {
          en: "This is a story my grandmother used to tell us on summer nights. Long ago, in a village near the Krishna river, there lived a clever farmer called Ramayya. His fields were the greenest in the village, and his mangoes were the sweetest. Slowly, he became a little boastful.",
          te: "ఇది మా అమ్మమ్మ వేసవి రాత్రుళ్ళు మాకు చెప్పే కథ. చాలా కాలం క్రితం, కృష్ణా నది దగ్గర ఒక ఊర్లో రామయ్య అనే తెలివైన రైతు ఉండేవారు. ఊరంతటిలో ఆయన పొలాలే పచ్చగా ఉండేవి, ఆయన మామిడి పండ్లే తియ్యగా ఉండేవి. మెల్లగా ఆయనకి కొంచెం గర్వం పెరిగింది.",
        },
        {
          en: "One July, an old woman who sold buttermilk stopped at his field. She warned him that the river would rise that year. She said she had seen the ants carrying their eggs to higher ground. She told him to build a mud wall around his fields.",
          te: "ఒక జూలై నెలలో, మజ్జిగ అమ్మే ఒక ముసలావిడ ఆయన పొలం దగ్గర ఆగారు. ఈ ఏడాది నది పొంగుతుందని ఆయన్ని హెచ్చరించారు. చీమలు గుడ్లు మోసుకుంటూ ఎత్తైన చోటుకి వెళ్ళడం చూశానని చెప్పారు. పొలాల చుట్టూ మట్టి గోడ కట్టుకోమని చెప్పారు.",
        },
        {
          en: "Ramayya laughed. He said he didn't need any advice, because he knew the river better than anyone. But the other farmers listened to her. For a whole week, they worked together and built a strong wall of mud and stones. Ramayya didn't help. He said they were wasting their time.",
          te: "రామయ్య గారు నవ్వారు. నది గురించి అందరికంటే తనకే బాగా తెలుసు కాబట్టి, తనకి ఎవరి సలహా అక్కర్లేదని అన్నారు. కానీ మిగతా రైతులు ఆవిడ మాట విన్నారు. వారం రోజులు అందరూ కలిసి పనిచేసి, మట్టి, రాళ్ళతో గట్టి గోడ కట్టారు. రామయ్య గారు సాయం చేయలేదు. వాళ్ళు టైమ్ వృథా చేస్తున్నారని అన్నారు.",
        },
        {
          en: "Then the rains came. It rained for three days and three nights without stopping. On the third night, the river rose higher than anyone had ever seen. By morning, the water had covered all of Ramayya's fields, and his crop was washed away. Behind the wall, the other fields were safe.",
          te: "తర్వాత వర్షాలు మొదలయ్యాయి. మూడు రోజులు, మూడు రాత్రులు ఆగకుండా వర్షం కురిసింది. మూడో రాత్రి, ఎవరూ ఎప్పుడూ చూడనంత ఎత్తుకి నది పొంగింది. తెల్లారేసరికి రామయ్య గారి పొలాలన్నీ మునిగిపోయాయి, పంట కొట్టుకుపోయింది. గోడ వెనకాల ఉన్న మిగతా పొలాలు మాత్రం భద్రంగా ఉన్నాయి.",
        },
        {
          en: "Ramayya sat by the river, sad and ashamed. The old woman came and sat next to him. She didn't laugh at him. She gave him a glass of buttermilk and said that the river had taught him something no book could teach.",
          te: "రామయ్య గారు బాధగా, సిగ్గుగా నది ఒడ్డున కూర్చున్నారు. ఆ ముసలావిడ వచ్చి ఆయన పక్కన కూర్చున్నారు. ఆయన్ని చూసి నవ్వలేదు. ఒక గ్లాసు మజ్జిగ ఇచ్చి, ఏ పుస్తకమూ నేర్పలేనిది నది ఆయనకి నేర్పిందని అన్నారు.",
        },
        {
          en: "The next year, Ramayya was the first to help with the wall. He made it higher and stronger, and this time he listened to everyone. When the river rose again, it didn't reach a single field. The whole village was saved.",
          te: "మరుసటి సంవత్సరం, గోడ పనికి అందరికంటే ముందు రామయ్య గారే వచ్చారు. దాన్ని ఇంకా ఎత్తుగా, గట్టిగా కట్టారు; ఈసారి అందరి మాటా విన్నారు. నది మళ్ళీ పొంగినప్పుడు, ఒక్క పొలాన్ని కూడా తాకలేదు. ఊరంతా సురక్షితంగా బయటపడింది.",
        },
        {
          en: "Many years later, the young farmers asked him the secret of his success. Ramayya smiled and said he had learned more from his mistake than from his success. My grandmother always ended the story the same way: even clever people must listen.",
          te: "చాలా ఏళ్ళ తర్వాత, యువ రైతులు ఆయన విజయ రహస్యం ఏంటని అడిగారు. రామయ్య గారు నవ్వి, తన విజయం కంటే తన పొరపాటు నుంచే ఎక్కువ నేర్చుకున్నానని చెప్పారు. మా అమ్మమ్మ ఎప్పుడూ కథని ఇలాగే ముగించేవారు: తెలివైనవాళ్ళు కూడా ఇతరుల మాట వినాలి.",
        },
      ],
      questions: [
        {
          prompt: { en: "What is the story about?", te: "ఈ కథ దేని గురించి?" },
          options: ["A boastful farmer who learned from his mistake", "A farmer who found gold near the river", "A village that moved to the city"],
          answer: 0,
        },
        {
          prompt: { en: "Why did the old woman think the river would rise?", te: "నది పొంగుతుందని ముసలావిడ ఎందుకు అనుకున్నారు?" },
          options: ["She had seen ants carrying their eggs to higher ground.", "She had heard it on the radio.", "The other farmers had told her."],
          answer: 0,
        },
        {
          prompt: { en: "What did the other farmers build?", te: "మిగతా రైతులు ఏం కట్టారు?" },
          options: ["A strong wall of mud and stones", "A new bridge over the river", "A big house on a hill"],
          answer: 0,
        },
        {
          prompt: { en: "What did Ramayya do the next year?", te: "మరుసటి సంవత్సరం రామయ్య గారు ఏం చేశారు?" },
          options: ["He was the first to help with the wall.", "He moved to another village.", "He stopped growing mangoes."],
          answer: 0,
        },
      ],
    },
    {
      id: "m1",
      type: "mission",
      title: { en: "A folk tale or my own story", te: "ఒక జానపద కథ గానీ, నా సొంత కథ గానీ" },
      prompts: [
        "Long ago, there lived …",
        "It was back in …, when I was …",
        "One day, … The problem was that …",
        "By the time …, … had already …",
        "He said that … She asked me if …",
        "In the end, … Looking back, I learned that …",
      ],
      seconds: 120,
    },
    {
      id: "r1",
      type: "roleplay",
      title: { en: "Celebrating Stage 4", te: "స్టేజ్ 4 పండుగ" },
      scene: {
        en: "You finished Stage 4! Your friend Srinivas calls to celebrate. Talk about your English now.",
        te: "మీరు స్టేజ్ 4 పూర్తి చేశారు! మీ స్నేహితుడు శ్రీనివాస్ గారు అభినందించడానికి ఫోన్ చేశారు. ఇప్పటి మీ ఇంగ్లీష్ గురించి మాట్లాడండి.",
      },
      partner: { en: "Srinivas (a friend)", te: "శ్రీనివాస్ (స్నేహితుడు)" },
      voice: "b",
      skills: [
        { id: "feel", label: { en: "Saying how you feel", te: "మీ మనసులో మాట" } },
        { id: "time", label: { en: "How long", te: "ఎంత కాలంగా" } },
        { id: "can", label: { en: "What you can do", te: "మీరు ఏం చేయగలరో" } },
        { id: "plan", label: { en: "Hopes and plans", te: "ఆశలు, ప్లాన్లు" } },
      ],
      turns: [
        {
          partner: "Congratulations! You've finished Stage 4!",
          te: "అభినందనలు! మీరు స్టేజ్ 4 పూర్తి చేశారు!",
          hint: { en: "Thank him, and say how you feel.", te: "థాంక్స్ చెప్పి, మీకు ఎలా ఉందో చెప్పండి." },
          replies: [
            { say: "Thank you! I can hardly believe it. I'm so happy.", good: true, skill: "feel" },
            { say: "Thank you! I can hardly believe it. I so happy.", good: false, skill: "feel", fixIt: "be" },
          ],
        },
        {
          partner: "A hundred and twenty weeks! How long have you been learning now?",
          te: "నూట ఇరవై వారాలు! ఇప్పటికి ఎంత కాలంగా నేర్చుకుంటున్నారు?",
          hint: { en: "Say how long, using for.", te: "for వాడి, ఎంత కాలంగానో చెప్పండి." },
          replies: [
            { say: "I've been learning for well over two years now.", good: true, skill: "time" },
            { say: "I am learning since more than two years.", good: false, skill: "time", fixIt: "duration" },
          ],
        },
        {
          partner: "What can you do now that you couldn't do in Stage 3?",
          te: "స్టేజ్ 3 లో చేయలేనివి, ఇప్పుడు ఏమేం చేయగలరు?",
          hint: { en: "Name two things from Stage 4 you can do now.", te: "స్టేజ్ 4 లో నేర్చుకుని ఇప్పుడు చేయగలిగే రెండు పనులు చెప్పండి." },
          replies: [
            { say: "I can describe a photo clearly and tell a story for two minutes.", good: true, skill: "can" },
            { say: "I can give advice from my life and speak with a polite tone.", good: true, skill: "can" },
            { say: "I can describing a photo clearly and telling a story for two minutes.", good: false, skill: "can" },
          ],
        },
        {
          partner: "Is there anything you should have done differently?",
          te: "ఏదైనా వేరేగా చేసి ఉండాల్సిందని అనిపిస్తోందా?",
          hint: { en: "Say one thing you should have done, and laugh about it.", te: "మీరు చేసి ఉండాల్సిన ఒక పని చెప్పి, నవ్వేయండి." },
          replies: [
            { say: "I should have spoken more at the club. I was far too shy!", good: true, skill: "feel" },
            { say: "I should have speak more at the club. I was far too shy!", good: false, skill: "feel" },
          ],
        },
        {
          partner: "Stage 5 is next! What do you hope you'll be doing a year from now?",
          te: "తర్వాత స్టేజ్ 5! ఏడాది తర్వాత ఏం చేస్తూ ఉండాలని ఆశిస్తున్నారు?",
          hint: { en: "Say what you hope you'll be doing in a year.", te: "ఏడాది తర్వాత ఏం చేస్తూ ఉండాలని ఆశిస్తున్నారో చెప్పండి." },
          replies: [
            { say: "I hope I'll be chatting in English without stopping to think.", good: true, skill: "plan" },
            { say: "I wish I'll be chatting in English without stopping to think.", good: false, skill: "plan" },
          ],
        },
        {
          partner: "Wonderful. Let's celebrate with hot mirchi bajji this evening!",
          te: "అద్భుతం. ఈ సాయంత్రం వేడి వేడి మిర్చి బజ్జీలతో సెలబ్రేట్ చేసుకుందాం!",
          hint: { en: "Agree happily, suggest a time, and say goodbye.", te: "సంతోషంగా ఒప్పుకుని, ఒక టైమ్ చెప్పి, బై చెప్పండి." },
          replies: [
            { say: "Yes, let's! How about six o'clock at the corner stall? See you then!", good: true, skill: "plan" },
            { say: "Yes, let's! How about on six o'clock at the corner stall? See you then!", good: false, skill: "plan", fixIt: "preposition" },
            {
              say: "Bajji? No, I'm too busy to celebrate.",
              good: false,
              skill: "plan",
              react: { en: "Oh, all right. Let me know when you're free.", te: "ఓ, సరే. మీకు ఎప్పుడు వీలైతే అప్పుడు చెప్పండి." },
            },
          ],
        },
      ],
    },
  ],
};
