import type { ConversationDay } from "../../types";

/** Week 106, Day 6 (CURRICULUM §6): Conversation Day — the flooded lane: neighbours plan what to do, then meet the ward corporator, Ms Sarala, with a joint request. */
export const day: ConversationDay = {
  id: "w106-conversation",
  kind: "conversation",
  title: { en: "The Flooded Lane", te: "నీళ్ళు నిలిచిన సందు" },
  summary: {
    en: "Use the whole week: say what the problem is with a lane that floods after rain, weigh ideas with neighbours, share the jobs and make a joint request to the corporator.",
    te: "ఈ వారం నేర్చుకున్నదంతా వాడండి: వర్షం వస్తే నీళ్ళు నిలిచే సందు సమస్య చెప్పండి, పక్కింటివాళ్ళతో ఆలోచనలు తూచండి, పనులు పంచుకుని, అందరి తరఫున corporator గారిని అడగండి.",
  },
  topics: ["neighbours", "weather", "offices"],
  dialogue: {
    id: "d1",
    type: "dialogue",
    title: { en: "Two neighbours after the rain", te: "వర్షం తర్వాత ఇద్దరు పక్కింటివాళ్ళు" },
    lines: [
      { speaker: { en: "Kamala", te: "కమల" }, voice: "a", en: "Good morning, Ramesh! Did you see our lane after last night's rain?", te: "గుడ్ మార్నింగ్, రమేష్ గారూ! నిన్న రాత్రి వర్షం తర్వాత మన సందు చూశారా?" },
      { speaker: { en: "Ramesh", te: "రమేష్" }, voice: "b", en: "Yes, it's full of water again. The problem is that the drain is blocked.", te: "చూశాను, మళ్ళీ నీళ్ళతో నిండిపోయింది. సమస్య ఏంటంటే, డ్రెయిన్ మూసుకుపోయింది." },
      { speaker: { en: "Kamala", te: "కమల" }, voice: "a", en: "It's been happening every monsoon since the new road was built.", te: "కొత్త రోడ్డు వేసినప్పటి నుంచి ప్రతి వర్షాకాలం ఇలాగే జరుగుతోంది." },
      { speaker: { en: "Ramesh", te: "రమేష్" }, voice: "b", en: "The road is higher now, so the water stays in our lane.", te: "ఇప్పుడు రోడ్డు ఎత్తుగా ఉంది, అందుకే నీళ్ళు మన సందులోనే నిలుస్తున్నాయి." },
      { speaker: { en: "Kamala", te: "కమల" }, voice: "a", en: "What if we clean the drain ourselves this Sunday?", te: "ఈ ఆదివారం మనమే డ్రెయిన్ శుభ్రం చేస్తే ఎలా ఉంటుంది?" },
      { speaker: { en: "Ramesh", te: "రమేష్" }, voice: "b", en: "That might not work. The drain is deep, and it isn't safe.", te: "అది కుదరకపోవచ్చు. డ్రెయిన్ లోతుగా ఉంది, మనకి సురక్షితం కాదు." },
      { speaker: { en: "Kamala", te: "కమల" }, voice: "a", en: "True. Why don't we meet the corporator, Ms Sarala, together?", te: "నిజమే. మనందరం కలిసి corporator సరళ గారిని ఎందుకు కలవకూడదు?" },
      { speaker: { en: "Ramesh", te: "రమేష్" }, voice: "b", en: "Good idea. I'll take care of writing the letter.", te: "మంచి ఆలోచన. ఉత్తరం రాసే పని నేను చూసుకుంటాను." },
      { speaker: { en: "Kamala", te: "కమల" }, voice: "a", en: "And I'll collect signatures from every house in the lane.", te: "నేను సందులో ప్రతి ఇంటి నుంచి సంతకాలు తీసుకుంటాను." },
      { speaker: { en: "Ramesh", te: "రమేష్" }, voice: "b", en: "Perfect. Let's meet her on Monday morning, then.", te: "బాగుంది. అయితే సోమవారం పొద్దున ఆవిడని కలుద్దాం." },
    ],
    questions: [
      {
        prompt: { en: "What are they talking about?", te: "వీళ్ళు దేని గురించి మాట్లాడుకుంటున్నారు?" },
        options: ["Water standing in their lane", "A new road to the temple", "A picnic on Sunday"],
        answer: 0,
      },
      {
        prompt: { en: "Why won't they clean the drain themselves?", te: "డ్రెయిన్ వాళ్ళే ఎందుకు శుభ్రం చేయరు?" },
        options: ["It is deep and not safe.", "They are busy on Sunday.", "The corporator said no."],
        answer: 0,
      },
      {
        prompt: { en: "What will Ramesh do?", te: "రమేష్ గారు ఏం చేస్తారు?" },
        options: ["Write the letter", "Collect the signatures", "Clean the drain"],
        answer: 0,
      },
      {
        prompt: { en: "When will they meet the corporator?", te: "corporator గారిని ఎప్పుడు కలుస్తారు?" },
        options: ["On Monday morning", "On Sunday evening", "Tonight"],
        answer: 0,
      },
    ],
  },
  situations: [
    {
      id: "s1",
      type: "situation",
      fixIt: "preposition",
      situation: {
        en: "The corporator asks how long the lane has flooded. It started in June.",
        te: "సందులో నీళ్ళు ఎప్పటి నుంచి నిలుస్తున్నాయని corporator గారు అడుగుతున్నారు. జూన్‌లో మొదలైంది.",
      },
      expected: ["It's been happening since June.", "This has been happening since June.", "Since June, madam."],
      options: ["It's been happening since June.", "It's been happening from June.", "It's happening since June."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "question",
      situation: {
        en: "Suggest to your neighbours that you all meet the corporator together.",
        te: "అందరం కలిసి corporator గారిని కలుద్దామని పక్కింటివాళ్ళకి సూచించండి.",
      },
      expected: ["Why don't we meet the corporator together?", "What if we meet the corporator together?", "Let's meet the corporator together."],
      options: ["Why don't we meet the corporator together?", "Why we don't meet the corporator together?", "What if we will meet the corporator together?"],
      answer: 0,
    },
    {
      id: "s3",
      type: "situation",
      fixIt: "article",
      situation: {
        en: "Offer to write the letter to the corporator.",
        te: "corporator గారికి ఉత్తరం మీరే రాస్తానని చెప్పండి.",
      },
      expected: ["I'll take care of writing the letter.", "I'll write the letter.", "Leave it to me. I'll write the letter."],
      options: ["I'll take care of writing the letter.", "I'll take care of writing letter.", "I'll take care of write the letter."],
      answer: 0,
    },
  ],
  roleplays: [
    {
      id: "r1",
      type: "roleplay",
      title: { en: "Water in the lane again", te: "మళ్ళీ సందులో నీళ్ళు" },
      scene: {
        en: "It rained all night. Your neighbour Fatima is pushing her scooter out of the water in your lane.",
        te: "రాత్రంతా వర్షం పడింది. పక్కింటి ఫాతిమా గారు సందులో నీళ్ళలోంచి తమ స్కూటర్ తోసుకుంటూ వస్తున్నారు.",
      },
      partner: { en: "Fatima (a neighbour)", te: "ఫాతిమా (పక్కింటావిడ)" },
      skills: [
        { id: "solve", label: { en: "Solving the problem together", te: "కలిసి సమస్య తీర్చడం" } },
        { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
      ],
      turns: [
        {
          partner: "Hello! My scooter got stuck in the water again this morning.",
          te: "హలో! ఈ రోజు పొద్దున మళ్ళీ నా స్కూటర్ నీళ్ళలో ఇరుక్కుపోయింది.",
          hint: { en: "Say you are sorry to hear it, and say what the real problem is.", te: "అయ్యో అని, అసలు సమస్య ఏంటో చెప్పండి." },
          replies: [
            { say: "Oh no! The problem is that the drain near the corner is blocked.", good: true, skill: "solve" },
            { say: "Oh no! Problem is that drain near the corner is blocked.", good: false, skill: "solve", fixIt: "article" },
          ],
        },
        {
          partner: "Since when has it been blocked? It was fine last year.",
          te: "అది ఎప్పటి నుంచి మూసుకుపోయింది? పోయిన సంవత్సరం బాగానే ఉంది.",
          hint: { en: "Say it started when the new road was built.", te: "కొత్త రోడ్డు వేసినప్పటి నుంచి అని చెప్పండి." },
          replies: [
            { say: "It's been blocked since the new road was built.", good: true, skill: "solve" },
            { say: "It's blocked from the new road was built.", good: false, skill: "solve", fixIt: "preposition" },
          ],
        },
        {
          partner: "Should we just pay someone to clean it?",
          te: "ఎవరికైనా డబ్బులిచ్చి శుభ్రం చేయిద్దామా?",
          hint: { en: "Say kindly why that might not last, and suggest meeting the corporator.", te: "అది ఎక్కువ కాలం పనికిరాకపోవచ్చని మర్యాదగా చెప్పి, corporator గారిని కలుద్దామని సూచించండి." },
          replies: [
            { say: "That might not work for long. Why don't we meet the corporator?", good: true, skill: "solve" },
            {
              say: "Pay? I'm not giving a single rupee for this.",
              good: false,
              skill: "polite",
              react: { en: "Okay, okay. I was only asking.", te: "సరే సరే. ఊరికే అడిగానండీ." },
            },
          ],
        },
        {
          partner: "Yes, let's go together. But who will write the request?",
          te: "అవును, కలిసి వెళ్దాం. కానీ వినతి ఉత్తరం ఎవరు రాస్తారు?",
          hint: { en: "Offer to write it yourself tonight.", te: "ఈ రాత్రి మీరే రాస్తానని చెప్పండి." },
          replies: [
            { say: "Leave it to me. I'll write it tonight.", good: true, skill: "solve" },
            { say: "Leave it to me. I'll writing it tonight.", good: false, skill: "solve" },
          ],
        },
        {
          partner: "Thank you! I'll tell the others in the lane.",
          te: "థాంక్స్! సందులో మిగతావాళ్ళకి నేను చెప్తాను.",
          hint: { en: "Thank her too, and say goodbye.", te: "మీరూ థాంక్స్ చెప్పి, బై చెప్పండి." },
          replies: [
            { say: "Thank you too. See you tomorrow!", good: true, skill: "polite" },
            { say: "Thank you too. See you on tomorrow!", good: false, skill: "polite", fixIt: "preposition" },
          ],
        },
      ],
    },
    {
      id: "r2",
      type: "roleplay",
      title: { en: "At the corporator's office", te: "corporator గారి ఆఫీస్‌లో" },
      scene: {
        en: "You and your neighbours go to see Ms Sarala, the ward corporator, with a letter signed by the lane.",
        te: "సందులో అందరూ సంతకం చేసిన ఉత్తరంతో మీరూ పక్కింటివాళ్ళూ వార్డ్ corporator సరళ గారిని కలవడానికి వెళ్ళారు.",
      },
      partner: { en: "Ms Sarala (the ward corporator)", te: "సరళ గారు (వార్డ్ corporator)" },
      skills: [
        { id: "request", label: { en: "Making a joint request", te: "అందరి తరఫున అడగడం" } },
        { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
      ],
      turns: [
        {
          partner: "Good morning. Please sit down. What brings you here?",
          te: "నమస్కారం. కూర్చోండి. ఏ పని మీద వచ్చారు?",
          hint: { en: "Greet her, and say you have come about the lane that floods after rain.", te: "నమస్కారం చెప్పి, వర్షం వస్తే నీళ్ళు నిలిచే సందు గురించి వచ్చామని చెప్పండి." },
          replies: [
            { say: "Good morning, madam. We've come about our lane. It floods after every rain.", good: true, skill: "request" },
            { say: "Good morning, madam. We've come about our lane. It flood after every rain.", good: false, skill: "request", fixIt: "he-she-s" },
          ],
        },
        {
          partner: "I see. How long has this been going on?",
          te: "అలాగా. ఇది ఎన్నాళ్ళుగా జరుగుతోంది?",
          hint: { en: "Say it has gone on for two years, since the new road was built.", te: "రెండేళ్ళుగా, కొత్త రోడ్డు వేసినప్పటి నుంచి అని చెప్పండి." },
          replies: [
            { say: "It's been happening for two years, since the new road was built.", good: true, skill: "request" },
            { say: "It's happening since two years, madam.", good: false, skill: "request", fixIt: "duration" },
          ],
        },
        {
          partner: "Hmm. There are no funds for a new drain this year, you know.",
          te: "అయ్యో. ఈ సంవత్సరం కొత్త డ్రెయిన్‌కి నిధులు లేవండీ.",
          hint: { en: "Suggest something smaller: the staff cleaning the old drain before the monsoon.", te: "చిన్న పని సూచించండి: వర్షాకాలం ముందు సిబ్బంది పాత డ్రెయిన్ శుభ్రం చేయడం." },
          replies: [
            { say: "What if the staff clean the old drain before the monsoon?", good: true, skill: "request" },
            { say: "Could the old drain be cleaned before the monsoon, madam?", good: true, skill: "request" },
            {
              say: "No funds? Then why did we vote for you?",
              good: false,
              skill: "polite",
              react: { en: "Please, I'm doing my best. Let's talk calmly.", te: "దయచేసి అలా అనకండి, నా వంతు ప్రయత్నం చేస్తున్నాను. ప్రశాంతంగా మాట్లాడుకుందాం." },
            },
          ],
        },
        {
          partner: "That we can do. Did you bring a written request?",
          te: "అది చేయొచ్చు. రాతపూర్వకంగా వినతి తెచ్చారా?",
          hint: { en: "Say yes, and say all twenty houses have signed it.", te: "అవును అని చెప్పి, ఇరవై ఇళ్ళ వాళ్ళూ సంతకం చేశారని చెప్పండి." },
          replies: [
            { say: "Yes, madam. All twenty houses have signed it.", good: true, skill: "request" },
            { say: "Yes, madam. All twenty house have signed it.", good: false, skill: "request", fixIt: "plural" },
          ],
        },
        {
          partner: "Good. The staff will come on Thursday. I'll check it myself.",
          te: "సరే. గురువారం సిబ్బంది వస్తారు. నేనే స్వయంగా చూస్తాను.",
          hint: { en: "Thank her warmly, and say goodbye.", te: "ఆవిడకి మనస్ఫూర్తిగా థాంక్స్ చెప్పి, వెళ్ళొస్తామని చెప్పండి." },
          replies: [
            { say: "Thank you very much, madam. We're very grateful.", good: true, skill: "polite" },
            { say: "Thank you, madam. Please do the needful.", good: false, skill: "polite", fixIt: "indian-english" },
          ],
        },
      ],
    },
  ],
};
