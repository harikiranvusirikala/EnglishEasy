import type { ConversationDay } from "../../types";

/** Week 82, Day 6 (CURRICULUM §6): Conversation Day — stuck at the station: asking for a refund after missing a train, and calling the friend who is waiting. */
export const day: ConversationDay = {
  id: "w82-conversation",
  kind: "conversation",
  title: { en: "Stuck at the Station", te: "స్టేషన్‌లో ఇరుక్కుపోయాం" },
  summary: {
    en: "Use the whole week: tell what had happened, ask about a refund at the reservation counter, and call a waiting friend to say you'll be late.",
    te: "ఈ వారం నేర్చుకున్నదంతా వాడండి: అప్పటికే ఏం జరిగిందో చెప్పండి, రిజర్వేషన్ కౌంటర్‌లో refund గురించి అడగండి, ఎదురుచూస్తున్న స్నేహితులకి ఫోన్ చేసి ఆలస్యమవుతుందని చెప్పండి.",
  },
  topics: ["travel", "transport", "phone"],
  dialogue: {
    id: "d1",
    type: "dialogue",
    title: { en: "Two friends meet at the station", te: "స్టేషన్‌లో కలిసిన ఇద్దరు స్నేహితులు" },
    lines: [
      { speaker: { en: "Imran", te: "ఇమ్రాన్" }, voice: "b", en: "Sita! What are you doing at the station so late?", te: "సీత గారూ! ఇంత రాత్రి స్టేషన్‌లో ఏం చేస్తున్నారు?" },
      { speaker: { en: "Sita", te: "సీత" }, voice: "a", en: "I missed my train to Tirupati. By the time I reached, it had left.", te: "నా తిరుపతి రైలు మిస్ అయింది. నేను చేరేసరికి అది వెళ్లిపోయింది." },
      { speaker: { en: "Imran", te: "ఇమ్రాన్" }, voice: "b", en: "Oh no! What happened?", te: "అయ్యో! ఏమైంది?" },
      { speaker: { en: "Sita", te: "సీత" }, voice: "a", en: "I was coming by auto when it got a puncture.", te: "ఆటోలో వస్తుంటే, దాని టైర్ పంక్చర్ అయింది." },
      { speaker: { en: "Imran", te: "ఇమ్రాన్" }, voice: "b", en: "That's bad luck. Had you booked a reserved ticket?", te: "ఎంత దురదృష్టం. రిజర్వ్ టికెట్ బుక్ చేశారా?" },
      { speaker: { en: "Sita", te: "సీత" }, voice: "a", en: "Yes, I had. I'm going to ask about a refund at the counter.", te: "అవును, చేశాను. కౌంటర్‌లో refund గురించి అడగబోతున్నాను." },
      { speaker: { en: "Imran", te: "ఇమ్రాన్" }, voice: "b", en: "Good idea. My train is also running an hour late.", te: "మంచి ఆలోచన. నా రైలు కూడా గంట ఆలస్యంగా నడుస్తోంది." },
      { speaker: { en: "Sita", te: "సీత" }, voice: "a", en: "Really? Where are you going?", te: "అవునా? మీరు ఎక్కడికి వెళ్తున్నారు?" },
      { speaker: { en: "Imran", te: "ఇమ్రాన్" }, voice: "b", en: "To Hyderabad. I hadn't checked the train's status before I left home.", te: "హైదరాబాద్‌కి. ఇంట్లో నుంచి బయలుదేరే ముందు రైలు స్టేటస్ చూసుకోలేదు." },
      { speaker: { en: "Sita", te: "సీత" }, voice: "a", en: "Well, at least we can have tea together while we wait!", te: "సరే, కనీసం ఎదురుచూస్తూ ఇద్దరం కలిసి టీ తాగొచ్చు!" },
    ],
    questions: [
      {
        prompt: { en: "Where are they?", te: "వీళ్ళు ఎక్కడ ఉన్నారు?" },
        options: ["At a railway station", "At a bus stand", "At a hotel in Tirupati"],
        answer: 0,
      },
      {
        prompt: { en: "Why did Sita miss her train?", te: "సీత గారి రైలు ఎందుకు మిస్ అయింది?" },
        options: ["Her auto got a puncture.", "She forgot her ticket.", "She went to the wrong platform."],
        answer: 0,
      },
      {
        prompt: { en: "What is Sita going to do now?", te: "సీత గారు ఇప్పుడు ఏం చేయబోతున్నారు?" },
        options: ["Ask about a refund at the counter", "Take a bus to Tirupati", "Go back home and sleep"],
        answer: 0,
      },
      {
        prompt: { en: "How late is Imran's train?", te: "ఇమ్రాన్ గారి రైలు ఎంత ఆలస్యం?" },
        options: ["One hour", "Two hours", "Half an hour"],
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
        en: "You got to the station a minute ago. Your friend calls and asks where you are.",
        te: "ఒక నిమిషం క్రితమే స్టేషన్‌కి చేరారు. స్నేహితులు ఫోన్ చేసి ఎక్కడున్నారని అడిగారు.",
      },
      expected: ["I've just reached the station.", "I just reached the station.", "I'm at the station now."],
      options: ["I've just reached the station.", "I've just reached to the station.", "I just reaching the station."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "question",
      situation: {
        en: "You missed your train. At the reservation counter, ask politely how you can get your money back.",
        te: "మీ రైలు మిస్ అయింది. రిజర్వేషన్ కౌంటర్‌లో మీ డబ్బులు ఎలా తిరిగి వస్తాయో మర్యాదగా అడగండి.",
      },
      expected: ["How can I get a refund for this ticket?", "Can I get a refund for this ticket, please?", "How do I get a refund, please?"],
      options: ["How can I get a refund for this ticket?", "How I can get a refund for this ticket?", "How can I get refund for this ticket?"],
      answer: 0,
    },
    {
      id: "s3",
      type: "situation",
      fixIt: "negative-answer",
      situation: {
        en: "Your friend asks: You hadn't eaten anything before the journey, had you? You had not.",
        te: "స్నేహితులు You hadn't eaten anything before the journey, had you? అని అడిగారు. మీరు ఏమీ తినలేదు.",
      },
      expected: ["No, I hadn't. I'm very hungry.", "No, I hadn't.", "No, nothing at all."],
      options: ["No, I hadn't. I'm very hungry.", "Yes, I hadn't. I'm very hungry.", "No, I hadn't eat. I'm very hungry."],
      answer: 0,
    },
  ],
  roleplays: [
    {
      id: "r1",
      type: "roleplay",
      title: { en: "At the reservation counter", te: "రిజర్వేషన్ కౌంటర్ దగ్గర" },
      scene: {
        en: "You missed your train this morning. You go to the reservation counter at Guntur station to ask about your money.",
        te: "ఈ రోజు పొద్దున మీ రైలు మిస్ అయింది. మీ డబ్బుల గురించి అడగడానికి గుంటూరు స్టేషన్ రిజర్వేషన్ కౌంటర్‌కి వెళ్ళారు.",
      },
      partner: { en: "Salma (the counter clerk)", te: "సల్మా (కౌంటర్ క్లర్క్)" },
      skills: [
        { id: "had", label: { en: "Explaining what had happened", te: "అప్పటికే జరిగింది వివరించడం" } },
        { id: "polite", label: { en: "Asking politely", te: "మర్యాదగా అడగడం" } },
      ],
      turns: [
        {
          partner: "Next, please. Yes, how can I help you?",
          te: "తర్వాతి వాళ్ళు రండి. చెప్పండి, ఏం కావాలి?",
          hint: { en: "Say you missed your train earlier today, and ask about getting your money back.", te: "ఈ రోజు పొద్దున రైలు మిస్ అయిందని చెప్పి, డబ్బులు తిరిగి వస్తాయా అని అడగండి." },
          replies: [
            { say: "Good morning. I missed my train this morning. Can I get a refund?", good: true, skill: "polite" },
            { say: "Good morning. I missed my train in this morning. Can I get a refund?", good: false, skill: "polite", fixIt: "preposition" },
          ],
        },
        {
          partner: "Which train was it? Had you booked at this counter or online?",
          te: "ఏ రైలు? ఈ కౌంటర్‌లో బుక్ చేశారా, online లోనా?",
          hint: { en: "Say you booked it here, and hand over the ticket.", te: "ఇక్కడే బుక్ చేశారని చెప్పి, టికెట్ ఇవ్వండి." },
          replies: [
            { say: "I had booked it here, at this counter. Here is the ticket.", good: true, skill: "had" },
            {
              say: "Just give me my money back. Why so many questions?",
              good: false,
              skill: "polite",
              react: { en: "I have to check the ticket first. Please be patient.", te: "ముందు టికెట్ చెక్ చేయాలి కదండీ. కొంచెం ఓపిక పట్టండి." },
            },
          ],
        },
        {
          partner: "Thank you. And why did you miss the train?",
          te: "థ్యాంక్యూ. రైలు ఎందుకు మిస్ అయింది?",
          hint: { en: "Say your bus was stuck in traffic, and the train was gone when you got there.", te: "మీ బస్సు ట్రాఫిక్‌లో ఇరుక్కుపోయిందని, మీరు చేరేసరికి రైలు వెళ్లిపోయిందని చెప్పండి." },
          replies: [
            { say: "My bus got stuck in traffic. By the time I reached, the train had left.", good: true, skill: "had" },
            { say: "My bus got stuck in traffic. By the time I reached, the train has left.", good: false, skill: "had" },
          ],
        },
        {
          partner: "I see. You can apply for a refund. Please fill in this form and sign here.",
          te: "అలాగా. refund కోసం అప్లై చేయొచ్చు. ఈ ఫారం నింపి, ఇక్కడ సంతకం పెట్టండి.",
          hint: { en: "Ask whether you need to give a copy of your ID too.", te: "మీ ID కాపీ కూడా ఇవ్వాలా అని అడగండి." },
          replies: [
            { say: "Okay. Do I need to give a copy of my ID too?", good: true, skill: "polite" },
            { say: "Okay. I need to give a copy of my ID also?", good: false, skill: "polite", fixIt: "question" },
          ],
        },
        {
          partner: "No, the ticket and the form are enough. You will get a message about it.",
          te: "అక్కర్లేదు, టికెట్, ఫారం చాలు. దాని గురించి మీకు మెసేజ్ వస్తుంది.",
          hint: { en: "Thank her for her help, and say goodbye politely.", te: "సహాయం చేసినందుకు ఆవిడకి థ్యాంక్స్ చెప్పి, మర్యాదగా వెళ్ళొస్తానని చెప్పండి." },
          replies: [
            { say: "Thank you for your help. Have a good day.", good: true, skill: "polite" },
            { say: "Thanks you for your help. Have a good day.", good: false, skill: "polite" },
          ],
        },
      ],
    },
    {
      id: "r2",
      type: "roleplay",
      title: { en: "Calling the friend who is waiting", te: "ఎదురుచూస్తున్న స్నేహితుడికి ఫోన్" },
      scene: {
        en: "You missed the morning train to Hyderabad. Your friend Venkat is waiting at Secunderabad station to pick you up. You call him.",
        te: "హైదరాబాద్ వెళ్ళే పొద్దుటి రైలు మిస్ అయ్యారు. మిమ్మల్ని తీసుకెళ్ళడానికి మీ స్నేహితుడు వెంకట్ గారు సికింద్రాబాద్ స్టేషన్‌లో ఎదురుచూస్తున్నారు. ఆయనకి ఫోన్ చేశారు.",
      },
      partner: { en: "Venkat (a friend in Hyderabad)", te: "వెంకట్ (హైదరాబాద్‌లో స్నేహితుడు)" },
      voice: "b",
      skills: [
        { id: "had", label: { en: "Explaining what had happened", te: "అప్పటికే జరిగింది వివరించడం" } },
        { id: "polite", label: { en: "Saying sorry kindly", te: "మర్యాదగా సారీ చెప్పడం" } },
      ],
      turns: [
        {
          partner: "Hello? Where are you? I'm at the station to pick you up.",
          te: "హలో? ఎక్కడున్నారు? మిమ్మల్ని తీసుకెళ్ళడానికి స్టేషన్‌లో ఉన్నాను.",
          hint: { en: "Say sorry, and say you missed the morning train.", te: "సారీ చెప్పి, పొద్దుటి రైలు మిస్ అయ్యారని చెప్పండి." },
          replies: [
            { say: "Sorry, Venkat. I missed the morning train.", good: true, skill: "had" },
            { say: "Sorry, Venkat. I miss the morning train.", good: false, skill: "had" },
          ],
        },
        {
          partner: "Oh no! What happened?",
          te: "అయ్యో! ఏమైంది?",
          hint: { en: "Say your auto was stuck in traffic, and the train was gone when you got there.", te: "మీ ఆటో ట్రాఫిక్‌లో ఇరుక్కుపోయిందని, మీరు చేరేసరికి రైలు వెళ్లిపోయిందని చెప్పండి." },
          replies: [
            { say: "My auto got stuck in traffic. When I reached, the train had already left.", good: true, skill: "had" },
            { say: "My auto got stuck in traffic. When I reached to the station, the train had left.", good: false, skill: "had", fixIt: "preposition" },
          ],
        },
        {
          partner: "Don't worry. Are you taking the next train?",
          te: "కంగారు పడకండి. తర్వాతి రైలులో వస్తున్నారా?",
          hint: { en: "Say yes: it leaves at 2:30, and you will reach by eight.", te: "అవును అని చెప్పండి: అది 2:30 కి బయలుదేరుతుంది, మీరు ఎనిమిదింటికల్లా చేరతారు." },
          replies: [
            { say: "Yes. It leaves at 2:30, so I'll reach by eight.", good: true, skill: "had" },
            { say: "Yes. It leave at 2:30, so I'll reach by eight.", good: false, skill: "had", fixIt: "he-she-s" },
            {
              say: "Why are you asking? I'll come when I come.",
              good: false,
              skill: "polite",
              react: { en: "Okay, okay! I only wanted to plan the evening.", te: "సరే, సరే! సాయంత్రం ప్లాన్ చేద్దామని అడిగాను, అంతే." },
            },
          ],
        },
        {
          partner: "That's fine. I'll come back to the station at eight, then.",
          te: "సరే. అయితే ఎనిమిదింటికి మళ్ళీ స్టేషన్‌కి వస్తాను.",
          hint: { en: "Thank him, and say sorry again for the trouble.", te: "ఆయనకి థ్యాంక్స్ చెప్పి, ఇబ్బంది పెట్టినందుకు మళ్ళీ సారీ చెప్పండి." },
          replies: [
            { say: "Thank you so much, and sorry for the trouble.", good: true, skill: "polite" },
            { say: "Thank you so much, and sorry for trouble.", good: false, skill: "polite", fixIt: "article" },
          ],
        },
        {
          partner: "No problem at all. See you in the evening!",
          te: "అస్సలు పర్లేదు. సాయంత్రం కలుద్దాం!",
          hint: { en: "Say goodbye, and say you will see him then.", te: "బై చెప్పి, అప్పుడు కలుద్దామని చెప్పండి." },
          replies: [
            { say: "See you in the evening. Bye!", good: true, skill: "polite" },
            { say: "See you at the evening. Bye!", good: false, skill: "polite", fixIt: "preposition" },
          ],
        },
      ],
    },
  ],
};
