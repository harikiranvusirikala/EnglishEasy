import type { ConversationDay } from "../../types";

/** Week 115, Day 6 (CURRICULUM §6): Conversation Day — then and now at the bank: a retired bank clerk, Ramana, tells how banking has changed; helping a friend switch to e-tickets. */
export const day: ConversationDay = {
  id: "w115-conversation",
  kind: "conversation",
  title: { en: "Then and Now at the Bank", te: "అప్పటి బ్యాంక్, ఇప్పటి బ్యాంక్" },
  summary: {
    en: "Use the whole week: hear a retired bank clerk tell how banking has changed, and help a friend book a train ticket on the phone.",
    te: "ఈ వారం నేర్చుకున్నదంతా వాడండి: బ్యాంకింగ్ ఎలా మారిందో రిటైర్డ్ బ్యాంక్ క్లర్క్ చెప్పేది వినండి, స్నేహితులకి ఫోన్‌లో train టికెట్ బుక్ చేయడంలో సహాయం చేయండి.",
  },
  topics: ["bank", "technology", "people"],
  dialogue: {
    id: "d1",
    type: "dialogue",
    title: { en: "Waiting at the bank", te: "బ్యాంక్‌లో ఎదురుచూస్తూ" },
    lines: [
      { speaker: { en: "Geetha", te: "గీత" }, voice: "a", en: "Good morning, Ramana! You worked in this bank for years, didn't you?", te: "గుడ్ మార్నింగ్, రమణ గారూ! మీరు ఈ బ్యాంక్‌లో చాలా ఏళ్ళు పనిచేశారు కదా?" },
      { speaker: { en: "Ramana", te: "రమణ" }, voice: "b", en: "Yes, for thirty-five years. Everything has changed since then.", te: "అవును, ముప్పై ఐదు ఏళ్ళు. అప్పటి నుంచి అంతా మారిపోయింది." },
      { speaker: { en: "Geetha", te: "గీత" }, voice: "a", en: "Really? What was it like in those days?", te: "అవునా? ఆ రోజుల్లో ఎలా ఉండేది?" },
      { speaker: { en: "Ramana", te: "రమణ" }, voice: "b", en: "We didn't use to have computers. We wrote every entry by hand.", te: "అప్పుడు కంప్యూటర్లు ఉండేవి కావు. ప్రతి లెక్కా చేత్తోనే రాసేవాళ్ళం." },
      { speaker: { en: "Geetha", te: "గీత" }, voice: "a", en: "By hand? That sounds very slow!", te: "చేత్తోనా? చాలా నెమ్మదిగా అయ్యేదేమో!" },
      { speaker: { en: "Ramana", te: "రమణ" }, voice: "b", en: "Very slow. Customers used to wait in long queues for hours.", te: "చాలా నెమ్మది. ఖాతాదారులు గంటల తరబడి పెద్ద క్యూలలో ఎదురుచూసేవారు." },
      { speaker: { en: "Geetha", te: "గీత" }, voice: "a", en: "Now I check my balance on the phone in one minute.", te: "ఇప్పుడు నేను ఒక్క నిమిషంలో ఫోన్‌లో balance చూసుకుంటాను." },
      { speaker: { en: "Ramana", te: "రమణ" }, voice: "b", en: "Yes, net banking has made life much easier.", te: "అవును, net banking వల్ల జీవితం చాలా సులువైంది." },
      { speaker: { en: "Geetha", te: "గీత" }, voice: "a", en: "Although it's easy, I'm always scared of fraud calls.", te: "సులువే అయినా, మోసం కాల్స్ అంటే నాకు ఎప్పుడూ భయమే." },
      { speaker: { en: "Ramana", te: "రమణ" }, voice: "b", en: "Be careful. The bank never asks for your OTP or PIN.", te: "జాగ్రత్తగా ఉండండి. బ్యాంక్ మీ OTP గానీ, PIN గానీ ఎప్పుడూ అడగదు." },
    ],
    questions: [
      {
        prompt: { en: "What are they talking about?", te: "వీళ్ళు దేని గురించి మాట్లాడుకుంటున్నారు?" },
        options: ["How banking has changed", "How to open a new account", "A new bank branch"],
        answer: 0,
      },
      {
        prompt: { en: "How long did Ramana work in the bank?", te: "రమణ గారు బ్యాంక్‌లో ఎన్నేళ్ళు పనిచేశారు?" },
        options: ["Thirty-five years", "Twenty-five years", "Fifteen years"],
        answer: 0,
      },
      {
        prompt: { en: "How did the clerks write entries in the old days?", te: "పాత రోజుల్లో క్లర్కులు లెక్కలు ఎలా రాసేవారు?" },
        options: ["By hand", "On a computer", "On a typewriter"],
        answer: 0,
      },
      {
        prompt: { en: "What does the bank never ask for?", te: "బ్యాంక్ ఎప్పుడూ ఏం అడగదు?" },
        options: ["Your OTP or PIN", "Your passbook", "Your signature"],
        answer: 0,
      },
    ],
  },
  situations: [
    {
      id: "s1",
      type: "situation",
      fixIt: "duration",
      situation: {
        en: "A new clerk asks how long you have had an account at this bank. You opened it in nineteen ninety.",
        te: "ఈ బ్యాంక్‌లో ఎంత కాలంగా account ఉందని కొత్త క్లర్క్ అడిగారు. మీరు 1990 లో తెరిచారు.",
      },
      expected: ["I've had an account here since nineteen ninety.", "Since nineteen ninety.", "I have had this account since nineteen ninety."],
      options: [
        "I've had an account here since nineteen ninety.",
        "I am having an account here since nineteen ninety.",
        "I have an account here since nineteen ninety.",
      ],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "be",
      situation: {
        en: "A friend asks if the bank queue was long today. Say no, and say why.",
        te: "ఈ రోజు బ్యాంక్‌లో క్యూ పెద్దగా ఉందా అని స్నేహితులు అడిగారు. లేదు అని చెప్పి, ఎందుకో చెప్పండి.",
      },
      expected: ["No, it was short. Many people use the app now.", "No, it was short today.", "No, the queue was short."],
      options: [
        "No, it was short. Many people use the app now.",
        "No, it short. Many people use the app now.",
        "No, it was short. Many people are using the app always.",
      ],
      answer: 0,
    },
    {
      id: "s3",
      type: "situation",
      fixIt: "indian-english",
      situation: {
        en: "The bank clerk asks you to bring a form next week. Say you will be away then.",
        te: "వచ్చే వారం ఒక form తీసుకురమ్మని బ్యాంక్ క్లర్క్ అడిగారు. అప్పుడు మీరు ఊర్లో ఉండరని చెప్పండి.",
      },
      expected: ["I'll be out of town next week.", "I'm going out of town next week.", "I'll be away next week."],
      options: ["I'll be out of town next week.", "I'll be out of station next week.", "I'll be out of the town next week."],
      answer: 0,
    },
  ],
  roleplays: [
    {
      id: "r1",
      type: "roleplay",
      title: { en: "Banking, then and now", te: "బ్యాంకింగ్: అప్పుడు, ఇప్పుడు" },
      scene: {
        en: "You are waiting for your turn at the bank. Ramana, a retired bank clerk, sits next to you and starts a chat.",
        te: "బ్యాంక్‌లో మీ వంతు కోసం ఎదురుచూస్తున్నారు. రిటైర్డ్ బ్యాంక్ క్లర్క్ రమణ గారు మీ పక్కన కూర్చుని మాట కలిపారు.",
      },
      partner: { en: "Ramana (a retired bank clerk)", te: "రమణ (రిటైర్డ్ బ్యాంక్ క్లర్క్)" },
      voice: "b",
      skills: [
        { id: "change", label: { en: "Then and now", te: "అప్పుడు, ఇప్పుడు" } },
        { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
      ],
      turns: [
        {
          partner: "Hello! Did you know I worked in this bank for thirty-five years?",
          te: "హలో! నేను ఈ బ్యాంక్‌లో ముప్పై ఐదు ఏళ్ళు పనిచేశానని మీకు తెలుసా?",
          hint: { en: "Say you didn't know, and ask what banking was like back then.", te: "మీకు తెలియదని చెప్పి, అప్పట్లో బ్యాంకింగ్ ఎలా ఉండేదో అడగండి." },
          replies: [
            { say: "No, I didn't! What was banking like back then?", good: true, skill: "change" },
            { say: "No, I didn't! How banking was back then?", good: false, skill: "change", fixIt: "question" },
          ],
        },
        {
          partner: "Very different. We didn't use to have computers. Everything was on paper.",
          te: "చాలా వేరు. మాకు కంప్యూటర్లు ఉండేవి కావు. అంతా కాగితాల మీదే.",
          hint: { en: "Ask him how long customers had to wait at the counter.", te: "counter దగ్గర ఖాతాదారులు ఎంతసేపు ఎదురుచూడాల్సి వచ్చేదో అడగండి." },
          replies: [
            { say: "How long did people use to wait at the counter?", good: true, skill: "change" },
            { say: "How long did people used to wait at the counter?", good: false, skill: "change" },
          ],
        },
        {
          partner: "Sometimes two hours! Now people do everything on the phone.",
          te: "ఒక్కోసారి రెండు గంటలు! ఇప్పుడు అందరూ అన్నీ ఫోన్‌లోనే చేస్తున్నారు.",
          hint: { en: "Say what you have learned to do on your phone.", te: "మీ ఫోన్‌లో ఏం చేయడం నేర్చుకున్నారో చెప్పండి." },
          replies: [
            { say: "I've learned to check my balance on the phone.", good: true, skill: "change" },
            { say: "I've learned to check my balance on phone.", good: false, skill: "change", fixIt: "article" },
          ],
        },
        {
          partner: "Good! But do you miss the old days at all?",
          te: "బాగుంది! కానీ పాత రోజులు మీకు అసలు గుర్తొస్తాయా?",
          hint: { en: "Give one good side of the old days and one bad side, using although.", te: "although వాడి పాత రోజుల్లో ఒక మంచి, ఒక చెడు చెప్పండి." },
          replies: [
            { say: "Although it was slow, people used to chat at the bank.", good: true, skill: "change" },
            {
              say: "No. The old days were useless. Why would anyone miss them?",
              good: false,
              skill: "polite",
              react: { en: "Useless? Those were my working years, you know!", te: "పనికిరానివా? అవి నేను ఉద్యోగం చేసిన రోజులండీ!" },
            },
          ],
        },
        {
          partner: "Ha! True. Oh, that's my token number. It was nice talking to you.",
          te: "హహ! నిజమే. ఓ, అది నా token నంబర్. మీతో మాట్లాడటం బాగుంది.",
          hint: { en: "Say you enjoyed it too, thank him for the stories, and say goodbye.", te: "మీకూ నచ్చిందని చెప్పి, కబుర్లకి థాంక్స్ చెప్పి, బై చెప్పండి." },
          replies: [
            { say: "Me too. Thank you for the stories. Take care!", good: true, skill: "polite" },
            { say: "Me too. Thank you for the stories. Take rest!", good: false, skill: "polite", fixIt: "indian-english" },
          ],
        },
      ],
    },
    {
      id: "r2",
      type: "roleplay",
      title: { en: "Helping a friend with e-tickets", te: "స్నేహితులకి e-ticket లో సహాయం" },
      scene: {
        en: "Your friend Jyothi is leaving for the railway station to buy a ticket at the counter. You meet her at the gate.",
        te: "మీ స్నేహితురాలు జ్యోతి గారు counter లో టికెట్ కొనడానికి railway station కి బయలుదేరుతున్నారు. గేట్ దగ్గర మీరు ఆవిడని కలిశారు.",
      },
      partner: { en: "Jyothi (a friend)", te: "జ్యోతి (స్నేహితురాలు)" },
      skills: [
        { id: "help", label: { en: "Helping with the phone", te: "ఫోన్‌లో సహాయం చేయడం" } },
        { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
      ],
      turns: [
        {
          partner: "Hello! I'm going to the station to book my ticket to Tirupati.",
          te: "హలో! తిరుపతికి టికెట్ బుక్ చేయడానికి station కి వెళ్తున్నాను.",
          hint: { en: "Say she doesn't need to go, and offer to help her on the phone.", te: "వెళ్ళాల్సిన అవసరం లేదని చెప్పి, ఫోన్‌లో సహాయం చేస్తానని చెప్పండి." },
          replies: [
            { say: "You don't need to go. I can help you book it on the phone.", good: true, skill: "help" },
            { say: "Why you are going? I can help you book it on the phone.", good: false, skill: "help", fixIt: "question" },
          ],
        },
        {
          partner: "On the phone? But I've always booked at the counter.",
          te: "ఫోన్‌లోనా? కానీ నేను ఎప్పుడూ counter లోనే బుక్ చేశాను.",
          hint: { en: "Say you used to do the same, and say what you have learned now.", te: "మీరూ అలాగే చేసేవారని చెప్పి, ఇప్పుడు ఏం నేర్చుకున్నారో చెప్పండి." },
          replies: [
            { say: "I used to do the same. Now I've learned to book online.", good: true, skill: "help" },
            {
              say: "The counter? Nobody goes to the counter these days!",
              good: false,
              skill: "polite",
              react: { en: "Well, I do! I'm not good with phones.", te: "నేను వెళ్తానండీ! నాకు ఫోన్లు అంతగా రావు." },
            },
          ],
        },
        {
          partner: "Is it safe? I'm scared of putting my bank details in an app.",
          te: "అది సురక్షితమేనా? app లో బ్యాంక్ వివరాలు పెట్టాలంటే నాకు భయం.",
          hint: { en: "Say it is safe on the official app, and give one safety rule.", te: "అధికారిక app లో సురక్షితమేనని చెప్పి, ఒక జాగ్రత్త చెప్పండి." },
          replies: [
            { say: "It's safe on the official app. Just never share your OTP.", good: true, skill: "help" },
            { say: "It safe on the official app. Just never share your OTP.", good: false, skill: "help", fixIt: "be" },
          ],
        },
        {
          partner: "Okay. Oh, it says Booked! But where is my ticket?",
          te: "సరే. ఓ, Booked అని వచ్చింది! కానీ నా టికెట్ ఎక్కడ?",
          hint: { en: "Say it has been sent to her phone, and tell her to show it on the train.", te: "టికెట్ ఆవిడ ఫోన్‌కి వచ్చిందని చెప్పి, train లో దాన్ని చూపించమని చెప్పండి." },
          replies: [
            { say: "It has been sent to your phone. Show it to the TTE on the train.", good: true, skill: "help" },
            { say: "It have been sent to your phone. Show it to the TTE on the train.", good: false, skill: "help", fixIt: "he-she-s" },
          ],
        },
        {
          partner: "Wonderful! Thank you so much. You've saved me a trip to the station.",
          te: "అద్భుతం! చాలా థాంక్స్. station కి వెళ్ళే పని తప్పించారు.",
          hint: { en: "Say you were happy to help, and wish her a good journey.", te: "సహాయం చేయడం సంతోషంగా ఉందని చెప్పి, ప్రయాణం బాగా జరగాలని కోరుకోండి." },
          replies: [
            { say: "Happy to help. Have a safe journey to Tirupati!", good: true, skill: "polite" },
            { say: "No mention. Have a safe journey to Tirupati!", good: false, skill: "polite", fixIt: "indian-english" },
          ],
        },
      ],
    },
  ],
};
