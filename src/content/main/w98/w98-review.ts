import type { Activity, Bi, FixIt, ReviewDay } from "../../types";

/** Week 98, Day 7 (CURRICULUM §6): the automatic review (with a role play from the Conversation Day), a quick round on describing dishes and arts, and a story. */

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
  id: "w98-review",
  kind: "review",
  title: { en: "From the Kitchen to the Stage", te: "వంటింటి నుంచి వేదిక దాకా" },
  extras: [
    pick(
      "q1",
      "This gongura pachadi ___ really sour.",
      "ఈ గోంగూర పచ్చడి నిజంగా పుల్లగా ఉంది.",
      ["tastes", "is tasting", "taste"],
      0,
      {
        en: "Taste here says how the food is, so no -ing; one pachadi takes s.",
        te: "ఇక్కడ taste ఆహారం ఎలా ఉందో చెప్తుంది, అందుకే -ing రాదు; ఒక్క పచ్చడి కాబట్టి s.",
      },
      "state-ing",
    ),
    pick("q2", "Pesarattu is ___ with ginger chutney.", "పెసరట్టుకి అల్లం పచ్చడి పెట్టి వడ్డిస్తారు.", ["served", "serving", "serve"], 0, {
      en: "After is, use the done form, because someone serves the pesarattu.",
      te: "is తర్వాత done form వాడాలి, ఎందుకంటే పెసరట్టుని ఎవరో వడ్డిస్తారు.",
    }),
    pick(
      "q3",
      "First, the dough is rolled out. ___, it is cut and fried. Finally, it is dipped in syrup.",
      "ముందు పిండిని వత్తుతారు. తర్వాత కోసి వేయిస్తారు. చివరగా పాకంలో ముంచుతారు.",
      ["Then", "Finally", "Before"],
      0,
      {
        en: "A middle step starts with Then; Finally is kept for the last step.",
        te: "మధ్యలో వచ్చే స్టెప్ Then తో మొదలవుతుంది; Finally చివరి స్టెప్‌కే.",
      },
    ),
    pick(
      "q4",
      "Kuchipudi is named ___ a village in Krishna district.",
      "కృష్ణా జిల్లాలోని ఒక ఊరి పేరు మీద కూచిపూడికి ఆ పేరు వచ్చింది.",
      ["after", "on", "by"],
      0,
      {
        en: "English always says named after; Telugu పేరు మీద makes people say on.",
        te: "ఇంగ్లీష్‌లో ఎప్పుడూ named after; తెలుగు 'పేరు మీద' వల్ల on అనేస్తాం.",
      },
      "preposition",
    ),
    pick(
      "q5",
      "Andhra food is very spicy, ___ Hyderabadi food is richer.",
      "ఆంధ్రా భోజనం బాగా కారంగా ఉంటుంది, హైదరాబాదీ వంటలు మాత్రం ఇంకా కమ్మగా ఉంటాయి.",
      ["whereas", "because", "so"],
      0,
      {
        en: "Whereas joins two different facts; because and so give a reason or a result.",
        te: "రెండు వేర్వేరు విషయాల్ని whereas కలుపుతుంది; because, so కారణం లేదా ఫలితం చెప్తాయి.",
      },
    ),
    pick(
      "q6",
      "Compared to the north, we eat ___ rice.",
      "ఉత్తరాదితో పోలిస్తే మనం అన్నం చాలా ఎక్కువ తింటాం.",
      ["much more", "many more", "more many"],
      0,
      {
        en: "Rice can't be counted, so it takes much more, never many more.",
        te: "అన్నం లెక్కపెట్టలేం, అందుకే much more; many more కాదు.",
      },
      "plural",
    ),
    pick(
      "q7",
      "Kalamkari is ___ old art form from Andhra Pradesh.",
      "కలంకారి ఆంధ్రప్రదేశ్‌కి చెందిన ఒక పాత కళ.",
      ["an", "a", "the"],
      0,
      {
        en: "Old starts with a vowel sound, so use an; it is one art form among many.",
        te: "old అచ్చు శబ్దంతో మొదలవుతుంది, అందుకే an; చాలా కళల్లో ఇది ఒకటి.",
      },
      "article",
    ),
    {
      id: "story",
      type: "story",
      title: { en: "A Day of Dance, Colour and Taste", te: "నాట్యం, రంగులు, రుచుల రోజు" },
      teller: { en: "Narayana", te: "నారాయణ" },
      voice: "b",
      parts: [
        {
          en: "Last month, my friend Ramesh and I went on a day trip from Vijayawada. We wanted to see the village that gave Kuchipudi its name. It's in Krishna district, not far from Machilipatnam.",
          te: "పోయిన నెల నేను, నా స్నేహితుడు రమేష్ విజయవాడ నుంచి ఒక రోజు ట్రిప్‌కి వెళ్ళాం. కూచిపూడి నృత్యానికి పేరు ఇచ్చిన ఊరిని చూడాలనుకున్నాం. అది కృష్ణా జిల్లాలో, మచిలీపట్నానికి దగ్గర్లోనే ఉంది.",
        },
        {
          en: "First, we visited a small dance school there. Young girls and boys were practicing with their teacher. They told a whole story with their hands, their eyes and their faces. The teacher said the dance is hundreds of years old.",
          te: "ముందు అక్కడ ఒక చిన్న నాట్య పాఠశాలకి వెళ్ళాం. చిన్న అమ్మాయిలు, అబ్బాయిలు వాళ్ళ గురువు గారితో సాధన చేస్తున్నారు. చేతులు, కళ్ళు, ముఖ కవళికలతోనే ఒక కథంతా చెప్పారు. ఈ నృత్యం కొన్ని వందల ఏళ్ళ నాటిదని గురువు గారు చెప్పారు.",
        },
        {
          en: "Then one dancer showed us something special. She danced on the edge of a brass plate, with a pot of water on her head. Not a single drop fell! We clapped for a long time.",
          te: "తర్వాత ఒక నర్తకి మాకు ఒక ప్రత్యేకమైనది చూపించారు. తల మీద నీళ్ళ కుండ పెట్టుకుని, ఇత్తడి పళ్ళెం అంచు మీద నాట్యం చేశారు. ఒక్క చుక్క కూడా కింద పడలేదు! మేము చాలాసేపు చప్పట్లు కొట్టాం.",
        },
        {
          en: "For lunch, we stopped at a small hotel. The meals were served on a banana leaf. The gongura pachadi was sour and spicy, whereas the curd rice was cool and mild. Ramesh asked for more rice three times!",
          te: "భోజనానికి ఒక చిన్న హోటల్ దగ్గర ఆగాం. అరిటాకులో భోజనం వడ్డించారు. గోంగూర పచ్చడి పుల్లగా, కారంగా ఉంది; పెరుగన్నం మాత్రం చల్లగా, హాయిగా ఉంది. రమేష్ మూడుసార్లు అన్నం అడిగి మరీ వడ్డించుకున్నారు!",
        },
        {
          en: "In the afternoon, we went to Pedana, near Machilipatnam. Kalamkari cloth is made there. First, the designs are carved on wooden blocks. Then the blocks are dipped in natural colours and pressed on the cloth.",
          te: "మధ్యాహ్నం మచిలీపట్నం దగ్గర ఉన్న పెడనకి వెళ్ళాం. అక్కడ కలంకారి బట్టలు తయారుచేస్తారు. ముందు చెక్క అచ్చుల మీద డిజైన్లు చెక్కుతారు. తర్వాత ఆ అచ్చుల్ని సహజమైన రంగుల్లో ముంచి బట్ట మీద అద్దుతారు.",
        },
        {
          en: "I bought a Kalamkari bedsheet for my sister. Compared to the shops in the city, it was much cheaper. And it was handmade, so no two pieces are exactly the same.",
          te: "మా అక్కయ్య కోసం ఒక కలంకారి బెడ్‌షీట్ కొన్నాను. సిటీ షాపులతో పోలిస్తే చాలా తక్కువ ధరకే దొరికింది. పైగా చేత్తో చేసింది, అందుకే ఏ రెండూ ఒకేలా ఉండవు.",
        },
        {
          en: "On the bus back, Ramesh opened a box of Kakinada kaja. They were crisp outside and juicy inside. We finished the whole box before we reached Vijayawada! It was a day full of dance, colour and taste.",
          te: "తిరిగి వచ్చేటప్పుడు బస్సులో రమేష్ కాకినాడ కాజా బాక్స్ తెరిచారు. అవి పైన కరకరలాడుతూ, లోపల జ్యూసీగా ఉన్నాయి. విజయవాడ చేరేలోపే బాక్స్ మొత్తం ఖాళీ చేసేశాం! నాట్యం, రంగులు, రుచులతో నిండిన రోజు అది.",
        },
      ],
      questions: [
        {
          prompt: { en: "What is the story about?", te: "ఈ కథ దేని గురించి?" },
          options: ["A day trip to see dance, crafts and food", "A wedding in Kuchipudi village", "Learning to cook Andhra food"],
          answer: 0,
        },
        {
          prompt: { en: "What did the dancer have on her head?", te: "ఆ నర్తకి తల మీద ఏం ఉంది?" },
          options: ["A pot of water", "A basket of flowers", "A brass plate"],
          answer: 0,
        },
        {
          prompt: { en: "How is Kalamkari printed in Pedana?", te: "పెడనలో కలంకారిని ఎలా అద్దుతారు?" },
          options: ["With wooden blocks", "By machine", "With paper stencils"],
          answer: 0,
        },
        {
          prompt: { en: "Who did Narayana buy the bedsheet for?", te: "నారాయణ గారు బెడ్‌షీట్ ఎవరి కోసం కొన్నారు?" },
          options: ["His sister", "His friend Ramesh", "His neighbour"],
          answer: 0,
        },
      ],
    },
  ],
};
