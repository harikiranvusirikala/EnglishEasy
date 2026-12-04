import type { ConversationDay } from "../../types";

/** Week 111, Day 6 (CURRICULUM §6): Conversation Day — choosing a retirement gift for a former colleague, and picking a bus or a train for a group trip. */
export const day: ConversationDay = {
  id: "w111-conversation",
  kind: "conversation",
  title: { en: "Choosing a Gift", te: "బహుమతి ఎంచుకోవడం" },
  summary: {
    en: "Use the whole week: choose a retirement gift for an old colleague with a friend, and help pick a bus or a train for a group trip.",
    te: "ఈ వారం నేర్చుకున్నదంతా వాడండి: స్నేహితులతో కలిసి పాత సహోద్యోగికి retirement బహుమతి ఎంచుకోండి, group trip కి బస్సా, రైలా తేల్చడంలో సాయం చేయండి.",
  },
  topics: ["shopping", "people", "travel"],
  dialogue: {
    id: "d1",
    type: "dialogue",
    title: { en: "A gift for Narayana", te: "నారాయణ గారికి బహుమతి" },
    lines: [
      { speaker: { en: "Fatima", te: "ఫాతిమా" }, voice: "a", en: "Gopal, our old colleague Narayana retires on Friday. What shall we give him?", te: "గోపాల్ గారూ, మన పాత సహోద్యోగి నారాయణ గారు శుక్రవారం రిటైర్ అవుతున్నారు. ఆయనకి ఏం ఇద్దాం?" },
      { speaker: { en: "Gopal", te: "గోపాల్" }, voice: "b", en: "Let's give him something useful. A watch or a good bag?", te: "ఏదైనా పనికొచ్చేది ఇద్దాం. ఒక watch ఆ, మంచి bag ఆ?" },
      { speaker: { en: "Fatima", te: "ఫాతిమా" }, voice: "a", en: "He has both already. He showed me his new watch last month.", te: "ఆ రెండూ ఆయన దగ్గర ఇప్పటికే ఉన్నాయి. పోయిన నెల తన కొత్త watch నాకు చూపించారు." },
      { speaker: { en: "Gopal", te: "గోపాల్" }, voice: "b", en: "Then neither of those. What about books? He reads every evening.", te: "అయితే ఆ రెండూ వద్దు. పుస్తకాలు ఎలా ఉంటాయి? ఆయన రోజూ సాయంత్రం చదువుతారు." },
      { speaker: { en: "Fatima", te: "ఫాతిమా" }, voice: "a", en: "Good idea. He has very few Telugu novels. Let's get him a few.", te: "మంచి ఆలోచన. ఆయన దగ్గర తెలుగు నవలలు చాలా తక్కువ. కొన్ని కొనిద్దాం." },
      { speaker: { en: "Gopal", te: "గోపాల్" }, voice: "b", en: "There's a bookshop near the bus stand, and one in the mall.", te: "బస్ స్టాండ్ దగ్గర ఒక bookshop ఉంది, mall లో ఇంకొకటి ఉంది." },
      { speaker: { en: "Fatima", te: "ఫాతిమా" }, voice: "a", en: "Either shop is fine for me. Which one is closer for you?", te: "నాకు ఏ షాప్ అయినా పర్వాలేదు. మీకు ఏది దగ్గర?" },
      { speaker: { en: "Gopal", te: "గోపాల్" }, voice: "b", en: "Both are close, but the one near the bus stand has more Telugu books.", te: "రెండూ దగ్గరే, కానీ బస్ స్టాండ్ దగ్గరి దాంట్లో తెలుగు పుస్తకాలు ఎక్కువ." },
      { speaker: { en: "Fatima", te: "ఫాతిమా" }, voice: "a", en: "Then let's go there on Wednesday. We have very little time.", te: "అయితే బుధవారం అక్కడికి వెళ్దాం. మనకి టైమ్ చాలా తక్కువ ఉంది." },
      { speaker: { en: "Gopal", te: "గోపాల్" }, voice: "b", en: "Okay. Let's also buy a card and ask a few old friends to sign it.", te: "సరే. ఒక card కూడా కొని, కొంతమంది పాత స్నేహితులతో దాని మీద సంతకాలు పెట్టిద్దాం." },
    ],
    questions: [
      {
        prompt: { en: "What are they talking about?", te: "వీళ్ళు దేని గురించి మాట్లాడుకుంటున్నారు?" },
        options: ["A retirement gift for a colleague", "A birthday party for a friend", "Buying a new watch"],
        answer: 0,
      },
      {
        prompt: { en: "Why don't they buy a watch?", te: "వీళ్ళు watch ఎందుకు కొనట్లేదు?" },
        options: ["He already has one.", "Watches are too costly.", "The shop is closed."],
        answer: 0,
      },
      {
        prompt: { en: "Why do they choose the shop near the bus stand?", te: "బస్ స్టాండ్ దగ్గరి షాప్‌నే ఎందుకు ఎంచుకున్నారు?" },
        options: ["It has more Telugu books.", "It is cheaper.", "It is open on Sunday."],
        answer: 0,
      },
      {
        prompt: { en: "What will a few old friends do?", te: "కొంతమంది పాత స్నేహితులు ఏం చేస్తారు?" },
        options: ["Sign a card", "Pay for the books", "Come to the bookshop"],
        answer: 0,
      },
    ],
  },
  situations: [
    {
      id: "s1",
      type: "situation",
      fixIt: "he-she-s",
      situation: {
        en: "A friend asks what Narayana likes. He reads Telugu novels every evening. Tell her.",
        te: "నారాయణ గారికి ఏం ఇష్టమని స్నేహితులు అడిగారు. ఆయన రోజూ సాయంత్రం తెలుగు నవలలు చదువుతారు. ఆవిడకి చెప్పండి.",
      },
      expected: ["He reads Telugu novels every evening.", "He likes Telugu novels.", "He reads every evening."],
      options: ["He reads Telugu novels every evening.", "He read Telugu novels every evening.", "He is reading Telugu novels every evening."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "negative-answer",
      situation: {
        en: "Your friend asks: You haven't bought the gift yet, have you? You haven't.",
        te: "స్నేహితులు You haven't bought the gift yet, have you? అని అడిగారు. మీరు ఇంకా కొనలేదు.",
      },
      expected: ["No, I haven't. Let's go today.", "No, I haven't.", "No, not yet."],
      options: ["No, I haven't. Let's go today.", "Yes, I haven't. Let's go today.", "No, I didn't buy yet. Let's go today."],
      answer: 0,
    },
    {
      id: "s3",
      type: "situation",
      fixIt: "be",
      situation: {
        en: "The shopkeeper shows you two bags. Neither is the right size. Tell him.",
        te: "షాప్ ఓనర్ గారు రెండు bags చూపించారు. రెండిట్లో ఏదీ సరైన size కాదు. ఆయనకి చెప్పండి.",
      },
      expected: ["Neither bag is the right size.", "Neither of them is the right size.", "Sorry, neither is the right size."],
      options: ["Neither bag is the right size.", "Neither bag the right size.", "Neither bag isn't the right size."],
      answer: 0,
    },
  ],
  roleplays: [
    {
      id: "r1",
      type: "roleplay",
      title: { en: "A gift for Joseph", te: "జోసెఫ్ గారికి బహుమతి" },
      scene: {
        en: "Joseph, your old colleague, retires next week. You and your friend Ayesha are at a gift shop.",
        te: "మీ పాత సహోద్యోగి జోసెఫ్ గారు వచ్చే వారం రిటైర్ అవుతున్నారు. మీరు, మీ స్నేహితురాలు ఆయేషా గారు ఒక gift షాప్‌లో ఉన్నారు.",
      },
      partner: { en: "Ayesha (a friend)", te: "ఆయేషా (స్నేహితురాలు)" },
      skills: [
        { id: "choose", label: { en: "Both, either, neither", te: "రెండూ, ఏదో ఒకటి, ఏదీ కాదు" } },
        { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
      ],
      turns: [
        {
          partner: "So many gifts here! What shall we get Joseph?",
          te: "ఇక్కడ ఎన్ని gifts ఉన్నాయో! జోసెఫ్ గారికి ఏం తీసుకుందాం?",
          hint: { en: "Suggest two things he might like.", te: "ఆయనకి నచ్చే రెండు వస్తువులు సూచించండి." },
          replies: [
            { say: "How about a nice shawl or a wall clock?", good: true, skill: "choose" },
            { say: "How about nice shawl or wall clock?", good: false, skill: "choose", fixIt: "article" },
          ],
        },
        {
          partner: "He has a wall clock. And it's summer, so a shawl isn't useful now.",
          te: "ఆయన దగ్గర wall clock ఉంది. ఇది ఎండాకాలం, అందుకే ఇప్పుడు shawl పనికిరాదు.",
          hint: { en: "Agree that the two won't work, and suggest something else.", te: "ఆ రెండూ పనికిరావని ఒప్పుకుని, ఇంకేదైనా సూచించండి." },
          replies: [
            { say: "True, neither of them works. What about a good pen set?", good: true, skill: "choose" },
            { say: "True, neither of them doesn't work. What about a good pen set?", good: false, skill: "choose" },
          ],
        },
        {
          partner: "A pen set is nice! This one is 900 rupees, and that one is 1,200.",
          te: "pen set బాగుంటుంది! ఇది 900 రూపాయలు, అది 1,200.",
          hint: { en: "Say the two look nice, and ask how they are different.", te: "రెండూ బాగున్నాయని చెప్పి, వాటి మధ్య తేడా ఏంటని అడగండి." },
          replies: [
            { say: "Both look nice. What's the difference between them?", good: true, skill: "choose" },
            { say: "Both looks nice. What's the difference between them?", good: false, skill: "choose" },
          ],
        },
        {
          partner: "The costly one has his name printed on it.",
          te: "ఖరీదైనదాని మీద ఆయన పేరు ప్రింట్ చేసి ఉంటుంది.",
          hint: { en: "Say you can spend some more money, so choose that one.", te: "ఇంకొంచెం ఖర్చు పెట్టొచ్చని చెప్పి, అదే ఎంచుకోండి." },
          replies: [
            { say: "We can spend a little more. Let's go for the one with his name.", good: true, skill: "choose" },
            {
              say: "That's too costly. He never gave us anything!",
              good: false,
              skill: "polite",
              react: { en: "Oh, don't say that. He helped us so much at work.", te: "అయ్యో, అలా అనకండి. ఆఫీస్‌లో ఆయన మనకి ఎంతో సాయం చేశారు." },
            },
          ],
        },
        {
          partner: "Lovely. I'll ask them to pack it nicely.",
          te: "బాగుంది. చక్కగా pack చేయమని చెప్తాను.",
          hint: { en: "Agree, and offer to share the cost with her.", te: "ఒప్పుకుని, ఖర్చు ఇద్దరం పంచుకుందామని చెప్పండి." },
          replies: [
            { say: "Thank you. Let's split the cost between the two of us.", good: true, skill: "polite" },
            { say: "Thank you. Both of us will paying half.", good: false, skill: "polite" },
          ],
        },
      ],
    },
    {
      id: "r2",
      type: "roleplay",
      title: { en: "Bus or train for the club trip?", te: "club trip కి బస్సా, రైలా?" },
      scene: {
        en: "Your walking group is going to Tirupati. Krishna, who plans the trips, calls to ask your opinion.",
        te: "మీ walking group తిరుపతి వెళ్తోంది. trips ప్లాన్ చేసే కృష్ణ గారు మీ అభిప్రాయం అడగడానికి phone చేశారు.",
      },
      partner: { en: "Krishna (the trip organiser)", te: "కృష్ణ (trip organiser)" },
      voice: "b",
      skills: [
        { id: "choose", label: { en: "Weighing two choices", te: "రెండు ఎంపికలు పోల్చడం" } },
        { id: "polite", label: { en: "Giving your opinion kindly", te: "మర్యాదగా అభిప్రాయం చెప్పడం" } },
      ],
      turns: [
        {
          partner: "Hello! Twenty of us are going to Tirupati. Should we go by bus or by train?",
          te: "హలో! మనం ఇరవై మంది తిరుపతి వెళ్తున్నాం. బస్సులో వెళ్దామా, రైల్లోనా?",
          hint: { en: "Greet him, and say the two are fine, but comfort matters.", te: "నమస్కారం చెప్పి, రెండూ పర్వాలేదని, కానీ సౌకర్యం ముఖ్యమని చెప్పండి." },
          replies: [
            { say: "Hello! Both are fine, but let's think about comfort.", good: true, skill: "choose" },
            { say: "Hello! Both is fine, but let's think about comfort.", good: false, skill: "choose" },
          ],
        },
        {
          partner: "The train is cheaper, but there are only a few seats left. Maybe eight.",
          te: "రైలు చవక, కానీ కొన్ని సీట్లే మిగిలాయి. ఎనిమిది ఉండొచ్చు.",
          hint: { en: "Say that isn't enough for the group, and ask about the bus.", te: "group మొత్తానికి అవి సరిపోవని చెప్పి, బస్సు సంగతి అడగండి." },
          replies: [
            { say: "That's not enough for all of us. What about the bus?", good: true, skill: "choose" },
            { say: "That's not enough for all of us. What about bus?", good: false, skill: "choose", fixIt: "article" },
          ],
        },
        {
          partner: "We can book a private bus. It can pick us up from the colony.",
          te: "ఒక private బస్సు బుక్ చేయొచ్చు. కాలనీ దగ్గరే ఎక్కించుకుంటుంది.",
          hint: { en: "Say the bus is better, because not many of you can carry heavy bags far.", te: "బస్సే మేలని చెప్పండి; మీలో ఎక్కువమంది బరువు సంచులు దూరం మోయలేరు." },
          replies: [
            { say: "Then the bus is better. Few of us can carry heavy bags far.", good: true, skill: "choose" },
            {
              say: "Fine. You decide. I don't care.",
              good: false,
              skill: "polite",
              react: { en: "Come on, it's your trip too! Please tell me what you think.", te: "అదేంటండీ, ఇది మీ trip కూడా! మీ అభిప్రాయం చెప్పండి." },
            },
          ],
        },
        {
          partner: "True. I can book the bus for Friday night or Saturday morning.",
          te: "నిజమే. శుక్రవారం రాత్రికి గానీ శనివారం పొద్దుటికి గానీ బస్సు బుక్ చేయొచ్చు.",
          hint: { en: "Say either is okay for you, but many in the group like to travel by day.", te: "మీకు ఏదైనా సరే అని, కానీ group లో చాలామంది పగలు ప్రయాణం ఇష్టపడతారని చెప్పండి." },
          replies: [
            { say: "Either is fine for me, but many of us prefer to travel by day.", good: true, skill: "choose" },
            { say: "Either is fine for me, but many of us are preferring to travel by day.", good: false, skill: "choose", fixIt: "state-ing" },
          ],
        },
        {
          partner: "Saturday morning, then. I'll send the details in the group.",
          te: "అయితే శనివారం పొద్దున. వివరాలు group లో పంపిస్తాను.",
          hint: { en: "Thank him for planning the trip so well.", te: "trip ఇంత బాగా ప్లాన్ చేసినందుకు ఆయనకి థాంక్స్ చెప్పండి." },
          replies: [
            { say: "Thank you, Krishna. You always plan our trips so well.", good: true, skill: "polite" },
            { say: "Thank you, Krishna. You always plans our trips so well.", good: false, skill: "polite" },
          ],
        },
      ],
    },
  ],
};
