import type { ConversationDay } from "../../types";

/** Week 119, Day 6 (CURRICULUM §6): Conversation Day — old friends, new stories: two old colleagues at a retirement function, and telling a young writer how the town changed. */
export const day: ConversationDay = {
  id: "w119-conversation",
  kind: "conversation",
  title: { en: "Old Friends, New Stories", te: "పాత స్నేహితులు, కొత్త కథలు" },
  summary: {
    en: "Use the whole week: swap stories with an old colleague at a retirement function, and tell a young writer how your town has changed.",
    te: "ఈ వారం నేర్చుకున్నదంతా వాడండి: రిటైర్మెంట్ ఫంక్షన్‌లో పాత సహోద్యోగితో కథలు పంచుకోండి, మీ ఊరు ఎలా మారిందో ఒక యువ రచయిత్రికి చెప్పండి.",
  },
  topics: ["people", "time", "feelings"],
  dialogue: {
    id: "d1",
    type: "dialogue",
    title: { en: "Two old colleagues meet again", te: "మళ్ళీ కలిసిన ఇద్దరు పాత సహోద్యోగులు" },
    lines: [
      { speaker: { en: "Sarala", te: "సరళ" }, voice: "a", en: "Gopal! I haven't seen you in years! You look just the same.", te: "గోపాల్ గారూ! ఎన్నో ఏళ్ళయింది మిమ్మల్ని చూసి! అలాగే ఉన్నారు." },
      { speaker: { en: "Gopal", te: "గోపాల్" }, voice: "b", en: "Sarala! I'll never forget our first day at the bank.", te: "సరళ గారూ! బ్యాంక్‌లో మన మొదటి రోజుని ఎప్పటికీ మర్చిపోలేను." },
      { speaker: { en: "Sarala", te: "సరళ" }, voice: "a", en: "Neither will I! It was back in nineteen eighty-seven, wasn't it?", te: "నేను కూడా మర్చిపోలేను! అది 1987 నాటి మాట కదా?" },
      { speaker: { en: "Gopal", te: "గోపాల్" }, voice: "b", en: "Yes. I was so nervous that I spilled tea on the manager's desk!", te: "అవును. నాకు ఎంత టెన్షన్ అంటే, మేనేజర్ గారి టేబుల్ మీద టీ ఒలకబోశాను!" },
      { speaker: { en: "Sarala", te: "సరళ" }, voice: "a", en: "I remember! As soon as he saw it, he started laughing.", te: "నాకు గుర్తుంది! అది చూడగానే ఆయన నవ్వడం మొదలుపెట్టారు." },
      { speaker: { en: "Gopal", te: "గోపాల్" }, voice: "b", en: "He was such a kind man. By then, I had already decided to resign!", te: "ఆయన ఎంత మంచి మనిషో. అప్పటికే నేను ఉద్యోగం మానేయాలని నిర్ణయించుకున్నాను!" },
      { speaker: { en: "Sarala", te: "సరళ" }, voice: "a", en: "And now Kamala is retiring. She has worked there for thirty-five years.", te: "ఇప్పుడు కమల గారు రిటైర్ అవుతున్నారు. ఆవిడ ముప్పై అయిదేళ్ళుగా అక్కడ పనిచేస్తున్నారు." },
      { speaker: { en: "Gopal", te: "గోపాల్" }, voice: "b", en: "To cut a long story short, we're all getting old!", te: "క్లుప్తంగా చెప్పాలంటే, మనందరికీ వయసు అయిపోతోంది!" },
      { speaker: { en: "Sarala", te: "సరళ" }, voice: "a", en: "True! But looking back, those were happy years.", te: "నిజమే! కానీ వెనక్కి తిరిగి చూస్తే, అవి సంతోషమైన రోజులు." },
      { speaker: { en: "Gopal", te: "గోపాల్" }, voice: "b", en: "They were. Come, let's go and congratulate Kamala.", te: "అవును. రండి, వెళ్ళి కమల గారికి అభినందనలు చెప్దాం." },
    ],
    questions: [
      {
        prompt: { en: "Where are Gopal and Sarala?", te: "గోపాల్, సరళ గార్లు ఎక్కడ ఉన్నారు?" },
        options: ["At a retirement function", "At a wedding", "At a bank interview"],
        answer: 0,
      },
      {
        prompt: { en: "When did they start at the bank?", te: "వాళ్ళు బ్యాంక్‌లో ఎప్పుడు చేరారు?" },
        options: ["In nineteen eighty-seven", "In nineteen seventy-eight", "In nineteen ninety-seven"],
        answer: 0,
      },
      {
        prompt: { en: "What did Gopal do on his first day?", te: "మొదటి రోజు గోపాల్ గారు ఏం చేశారు?" },
        options: ["He spilled tea on the manager's desk.", "He lost the bank keys.", "He came two hours late."],
        answer: 0,
      },
      {
        prompt: { en: "How long has Kamala worked there?", te: "కమల గారు అక్కడ ఎన్నేళ్ళుగా పనిచేస్తున్నారు?" },
        options: ["Thirty-five years", "Twenty-five years", "Fifteen years"],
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
        en: "Your old colleague Kamala works at the same bank even now. Tell a friend at the function.",
        te: "మీ పాత సహోద్యోగి కమల గారు ఇప్పటికీ అదే బ్యాంక్‌లో పనిచేస్తున్నారు. ఫంక్షన్‌లో ఒక స్నేహితులకి చెప్పండి.",
      },
      expected: ["Kamala still works at the bank.", "Kamala is still working at the bank.", "She still works at the same bank."],
      options: ["Kamala still works at the bank.", "Kamala still work at the bank.", "Kamala still working at the bank."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "duration",
      situation: {
        en: "You met Gopal in nineteen eighty-seven, and you are still friends. Tell a young colleague.",
        te: "గోపాల్ గారిని 1987 లో కలిశారు, ఇప్పటికీ స్నేహితులే. ఒక యువ సహోద్యోగికి చెప్పండి.",
      },
      expected: [
        "I've known Gopal since nineteen eighty-seven.",
        "I have known Gopal since nineteen eighty-seven.",
        "Gopal and I have been friends since nineteen eighty-seven.",
      ],
      options: [
        "I've known Gopal since nineteen eighty-seven.",
        "I know Gopal since nineteen eighty-seven.",
        "I am knowing Gopal since nineteen eighty-seven.",
      ],
      answer: 0,
    },
    {
      id: "s3",
      type: "situation",
      fixIt: "indian-english",
      situation: {
        en: "A colleague asks when you arrived for the function. You came last night.",
        te: "ఫంక్షన్‌కి ఎప్పుడు వచ్చారని ఒక సహోద్యోగి అడిగారు. మీరు నిన్న రాత్రి వచ్చారు.",
      },
      expected: ["I came last night.", "I arrived last night.", "I got here last night."],
      options: ["I came last night.", "I came yesterday night.", "I came on last night."],
      answer: 0,
    },
  ],
  roleplays: [
    {
      id: "r1",
      type: "roleplay",
      title: { en: "Stories at the retirement function", te: "రిటైర్మెంట్ ఫంక్షన్‌లో కథలు" },
      scene: {
        en: "You are at Kamala's retirement function. An old colleague sits down next to you.",
        te: "మీరు కమల గారి రిటైర్మెంట్ ఫంక్షన్‌లో ఉన్నారు. ఒక పాత సహోద్యోగి మీ పక్కన వచ్చి కూర్చున్నారు.",
      },
      partner: { en: "Kumar (an old colleague)", te: "కుమార్ (పాత సహోద్యోగి)" },
      voice: "b",
      skills: [
        { id: "story", label: { en: "Telling a story", te: "కథ చెప్పడం" } },
        { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
      ],
      turns: [
        {
          partner: "Hello! Do you remember me? We worked together in the Guntur branch.",
          te: "హలో! నేను గుర్తున్నానా? మనం గుంటూరు బ్రాంచ్‌లో కలిసి పనిచేశాం.",
          hint: { en: "Say of course you remember, and check the year with him.", te: "తప్పకుండా గుర్తున్నారని చెప్పి, ఏ సంవత్సరమో ఆయనతో నిర్ధారించుకోండి." },
          replies: [
            { say: "Of course! It was back in nineteen ninety, wasn't it?", good: true, skill: "story" },
            { say: "Of course! It was back on nineteen ninety, wasn't it?", good: false, skill: "story", fixIt: "preposition" },
          ],
        },
        {
          partner: "Yes! Do you remember the day the power went off during the audit?",
          te: "అవును! ఆడిట్ జరుగుతుండగా కరెంట్ పోయిన రోజు గుర్తుందా?",
          hint: { en: "Say you will never forget it, and say how you felt.", te: "దాన్ని ఎప్పటికీ మర్చిపోలేరని చెప్పి, అప్పుడు మీకు ఎలా అనిపించిందో చెప్పండి." },
          replies: [
            { say: "I'll never forget it! I was so nervous that I couldn't think.", good: true, skill: "story" },
            { say: "I'll never forget it! I so nervous that I couldn't think.", good: false, skill: "story", fixIt: "be" },
          ],
        },
        {
          partner: "Then the manager lit candles, and we finished the work by candlelight!",
          te: "అప్పుడు మేనేజర్ గారు కొవ్వొత్తులు వెలిగించారు, ఆ వెలుగులోనే పని పూర్తి చేశాం!",
          hint: { en: "Say how relieved you felt when the lights came back.", te: "లైట్లు మళ్ళీ వచ్చినప్పుడు ఎంత హమ్మయ్య అనిపించిందో చెప్పండి." },
          replies: [
            { say: "It was such a relief when the lights came back on.", good: true, skill: "story" },
            { say: "It was such relief when the lights came back on.", good: false, skill: "story", fixIt: "article" },
          ],
        },
        {
          partner: "Those were the days! So, what have you been doing since then?",
          te: "అవి ఎంత మంచి రోజులో! మరి అప్పటి నుంచి మీరు ఏం చేస్తున్నారు?",
          hint: { en: "Give him the short version of your life since then.", te: "అప్పటి నుంచి మీ జీవితం గురించి క్లుప్తంగా చెప్పండి." },
          replies: [
            { say: "To cut a long story short, I retired and moved to Nellore.", good: true, skill: "story" },
            {
              say: "Why do you want to know? Tell me about yourself first.",
              good: false,
              skill: "polite",
              react: { en: "Oh, sorry! I didn't mean to be nosy.", te: "అయ్యో, సారీ అండీ! మీ విషయాల్లో తలదూర్చాలని కాదు." },
            },
          ],
        },
        {
          partner: "Let's sit together at lunch, then. I want the whole story!",
          te: "అయితే భోజనం దగ్గర కలిసి కూర్చుందాం. నాకు మొత్తం కథ వినాలని ఉంది!",
          hint: { en: "Agree happily, and say you have a lot to tell.", te: "సంతోషంగా ఒప్పుకుని, చెప్పడానికి చాలా ఉందని అనండి." },
          replies: [
            { say: "Yes, let's! I have a lot to tell you.", good: true, skill: "polite" },
            { say: "Yes, let's! I am having a lot to tell you.", good: false, skill: "polite", fixIt: "state-ing" },
          ],
        },
      ],
    },
    {
      id: "r2",
      type: "roleplay",
      title: { en: "How the town has changed", te: "ఊరు ఎలా మారింది" },
      scene: {
        en: "Geetha, a young writer, is writing about your town for a magazine. She asks you about the old days.",
        te: "యువ రచయిత్రి గీత గారు ఒక పత్రిక కోసం మీ ఊరి గురించి రాస్తున్నారు. పాత రోజుల గురించి మిమ్మల్ని అడుగుతున్నారు.",
      },
      partner: { en: "Geetha (a young writer)", te: "గీత (యువ రచయిత్రి)" },
      skills: [
        { id: "story", label: { en: "Telling a story", te: "కథ చెప్పడం" } },
        { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
      ],
      turns: [
        {
          partner: "Thank you for meeting me. How long have you lived in this town?",
          te: "నన్ను కలిసినందుకు థాంక్స్ అండీ. మీరు ఈ ఊరిలో ఎన్నేళ్ళుగా ఉంటున్నారు?",
          hint: { en: "Say how long you have lived here. Use your own number of years.", te: "ఇక్కడ ఎన్నేళ్ళుగా ఉంటున్నారో చెప్పండి. మీ సొంత లెక్క చెప్పండి." },
          replies: [
            { say: "I've lived here for fifty years.", good: true, skill: "story" },
            { say: "I am living here for fifty years.", good: false, skill: "story", fixIt: "duration" },
          ],
        },
        {
          partner: "Fifty years! What was the town like back then?",
          te: "యాభై ఏళ్ళా! అప్పట్లో ఊరు ఎలా ఉండేది?",
          hint: { en: "Say it was a small place, and say what it didn't have.", te: "చిన్న ఊరు అని చెప్పి, అప్పుడు ఏం లేవో చెప్పండి." },
          replies: [
            { say: "It was a small town. There were no buses, only bullock carts.", good: true, skill: "story" },
            { say: "It was small town. There were no buses, only bullock carts.", good: false, skill: "story", fixIt: "article" },
          ],
        },
        {
          partner: "And when did things start to change?",
          te: "మరి మార్పులు ఎప్పుడు మొదలయ్యాయి?",
          hint: { en: "Say what opened and changed everything, and when.", te: "ఏది మొదలయ్యాక అంతా మారిందో, అది ఎప్పుడో చెప్పండి." },
          replies: [
            { say: "Everything changed when the railway station opened, back in nineteen seventy-five.", good: true, skill: "story" },
            { say: "Everything is changed when the railway station opened, back in nineteen seventy-five.", good: false, skill: "story" },
          ],
        },
        {
          partner: "Do you miss the old days?",
          te: "పాత రోజులు మీకు గుర్తొస్తుంటాయా?",
          hint: { en: "Answer kindly, and say what all the change taught you.", te: "మర్యాదగా జవాబిచ్చి, ఈ మార్పులన్నీ మీకు ఏం నేర్పాయో చెప్పండి." },
          replies: [
            { say: "Sometimes. But looking back, all the change taught me to adjust.", good: true, skill: "story" },
            {
              say: "What a silly question. Everybody misses the old days.",
              good: false,
              skill: "polite",
              react: { en: "Oh, sorry! I only wanted to hear it in your own words.", te: "అయ్యో, సారీ అండీ! మీ మాటల్లో వినాలనుకున్నాను, అంతే." },
            },
          ],
        },
        {
          partner: "Thank you so much. Your story will be in next month's magazine!",
          te: "చాలా థాంక్స్ అండీ. మీ కథ వచ్చే నెల పత్రికలో వస్తుంది!",
          hint: { en: "Thank her, and say you can't wait to read it.", te: "ఆవిడకి థాంక్స్ చెప్పి, చదవడానికి ఎదురుచూస్తున్నానని చెప్పండి." },
          replies: [
            { say: "Thank you! I'll look forward to reading it.", good: true, skill: "polite" },
            { say: "Thank you! I'll look forward to read it.", good: false, skill: "polite" },
          ],
        },
      ],
    },
  ],
};
