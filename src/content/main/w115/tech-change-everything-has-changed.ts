import type { Lesson } from "../../types";

/** Week 115, Day 2 (CURRICULUM §6): the present perfect for change — UPI has made small payments very easy. Video calls have replaced the old STD booths. */
export const day: Lesson = {
  id: "tech-change-everything-has-changed",
  kind: "lesson",
  title: { en: "Everything Has Changed", te: "అంతా మారిపోయింది" },
  subtitle: "has made, has become, have replaced",
  summary: {
    en: "Talk about changes you can see today: UPI has made small payments very easy. Video calls have replaced the old STD booths.",
    te: "ఈ రోజు కనిపిస్తున్న మార్పుల గురించి మాట్లాడదాం: UPI has made small payments very easy. Video calls have replaced the old STD booths.",
  },
  seo: {
    title: "Talking About Change in English for Telugu Speakers",
    description:
      "Say UPI has made payments easy and Video calls have replaced STD booths. Simple lessons for Telugu speakers on how life has changed.",
  },
  pattern: [
    { text: "UPI", role: "who" },
    { text: "has made", role: "action" },
    { text: "small payments", role: "what" },
    { text: "very easy.", role: "what" },
  ],
  core: [
    { en: "UPI has made small payments very easy.", te: "UPI వల్ల చిన్న చిన్న చెల్లింపులు చాలా సులువైపోయాయి.", extra: ["make"] },
    { en: "Video calls have replaced the old STD booths.", te: "పాత STD booths స్థానంలో ఇప్పుడు video calls వచ్చేశాయి.", extra: ["has"] },
    { en: "Online shopping has become very popular.", te: "online shopping బాగా ఎక్కువైపోయింది.", extra: ["became"] },
    { en: "Everything has changed so fast.", te: "అంతా చాలా వేగంగా మారిపోయింది.", extra: ["is"] },
    { en: "Net banking has saved me many trips to the bank.", te: "net banking వల్ల నాకు బ్యాంక్‌కి చాలా సార్లు వెళ్ళే పని తప్పింది.", extra: ["saving"] },
    { en: "The old STD booth near our bus stand has closed.", te: "మా bus stand దగ్గర ఉన్న పాత STD booth మూతపడింది.", extra: ["is"] },
    { en: "Digital payments have made life easier for small shops.", te: "digital payments వల్ల చిన్న షాపులకి పని సులువైంది.", extra: ["has"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Think of one shop or service near you. Tell someone one way it has changed, with has or have.",
    te: "మీ దగ్గర్లో ఉన్న ఒక షాప్ గురించో, సేవ గురించో ఆలోచించండి. అది ఎలా మారిందో has లేదా have తో ఎవరికైనా చెప్పండి.",
  },
  words: [
    { en: "STD booth", te: "STD బూత్ (దూర ఊళ్ళకి డబ్బులిచ్చి ఫోన్ చేసే చోటు)" },
    { en: "net banking", te: "నెట్ బ్యాంకింగ్ (ఫోన్, కంప్యూటర్‌లో బ్యాంక్ పనులు)" },
    { en: "digital payment", te: "ఫోన్ ద్వారా, కార్డు ద్వారా చేసే చెల్లింపు" },
    { en: "online shopping", te: "ఆన్‌లైన్‌లో వస్తువులు కొనడం" },
    { en: "mobile recharge", te: "మొబైల్ రీచార్జ్" },
  ],
  grammar: ["present-perfect", "used-to-would"],
  topics: ["technology", "money", "shopping"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Has made, has become: a change you see now", te: "has made, has become: ఇప్పుడు కనిపించే మార్పు" },
      body: {
        en: "For a change whose result you can see today, say has or have with made, become or replaced. One thing takes has; many things take have.",
        te: "ఫలితం ఈ రోజు కనిపిస్తున్న మార్పుకి has లేదా have తో made, become, replaced అనండి. ఒక్కటైతే has, చాలా అయితే have.",
      },
      bridge: {
        te: ["UPI", "చిన్న చెల్లింపుల్ని", "చాలా సులువు", "చేసింది"],
        en: [
          { text: "UPI", role: "who" },
          { text: "has made", role: "action" },
          { text: "small payments", role: "what" },
          { text: "very easy.", role: "what" },
        ],
      },
      examples: [
        { en: "UPI has made small payments very easy.", te: "UPI వల్ల చిన్న చిన్న చెల్లింపులు చాలా సులువైపోయాయి." },
        { en: "Video calls have replaced the old STD booths.", te: "పాత STD booths స్థానంలో ఇప్పుడు video calls వచ్చేశాయి." },
        { en: "Digital payments have made life easier for small shops.", te: "digital payments వల్ల చిన్న షాపులకి పని సులువైంది." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Has made, made or used to?", te: "has made ఆ, made ఆ, used to ఆ?" },
      items: [
        {
          form: "has made, have replaced",
          useFor: { en: "A change, and you see its result today. No past time word.", te: "మార్పు ఫలితం ఈ రోజు కనిపిస్తుంది. గతం టైమ్ చెప్పే పదం ఉండదు." },
          example: { en: "Online shopping has become very popular.", te: "online shopping బాగా ఎక్కువైపోయింది." },
        },
        {
          form: "came, made (past)",
          useFor: { en: "With a past time, like last year or a year.", te: "పోయిన సంవత్సరం, ఒక సంవత్సరం లాంటి గతం టైమ్‌తో." },
          example: { en: "UPI came to India in two thousand sixteen.", te: "UPI 2016 లో మన దేశానికి వచ్చింది." },
        },
        {
          form: "used to + verb",
          useFor: { en: "The old way, which has stopped.", te: "ఇప్పుడు ఆగిపోయిన పాత పద్ధతి." },
          example: { en: "We used to stand in long queues at the bank.", te: "బ్యాంక్‌లో పెద్ద పెద్ద క్యూలలో నిలబడేవాళ్ళం." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "duration",
      wrong: "I am using UPI since two thousand nineteen.",
      right: "I've been using UPI since two thousand nineteen.",
      why: {
        en: "With since or for, English needs have been + -ing; Telugu వాడుతున్నాను makes people say am using.",
        te: "since, for ఉంటే have been + -ing కావాలి; తెలుగు 'వాడుతున్నాను' వల్ల am using అనేస్తాం.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      wrong: "My phone number is changed.",
      right: "My phone number has changed.",
      why: {
        en: "For a change, English uses has + changed; is changed copies Telugu మారింది and sounds like someone changed it.",
        te: "మార్పు చెప్పడానికి has + changed; is changed అనేది 'మారింది' నుంచి వచ్చిన అలవాటు, ఎవరో మార్చినట్టు వినిపిస్తుంది.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "A friend asks why there are no STD booths now. Explain.",
        te: "ఇప్పుడు STD booths ఎందుకు కనిపించడం లేదని స్నేహితులు అడిగారు. వివరించండి.",
      },
      options: ["Mobile phones have replaced them.", "Mobile phones replaced them since many years.", "Mobile phones are replaced them."],
      answer: 0,
      why: {
        en: "A change you see today takes have + replaced; since never goes with a plain past verb, and are replaced means they were changed by someone.",
        te: "ఈ రోజు కనిపించే మార్పుకి have + replaced; since తో మామూలు past verb రాదు, are replaced అంటే వాటిని ఎవరో మార్చారని అర్థం.",
      },
    },
    {
      id: "p2",
      type: "passage",
      kind: "notice",
      heading: "Town Cooperative Bank, Guntur",
      lines: [
        "Dear customers,",
        "Banking has changed a lot in the last few years.",
        "Many of you have started using net banking and UPI.",
        "To help senior citizens, we have opened a Digital Help Desk.",
        "It is open from 10 am to 1 pm, Monday to Friday.",
        "Our staff will show you how to check your balance on the phone.",
        "Remember: the bank never asks for your OTP, PIN or password.",
        "Never share them on a call, even if the caller says they are from the bank.",
        "If you lose money to fraud, call one nine three zero at once.",
        "Branch Manager",
      ],
      questions: [
        {
          prompt: { en: "Who is the new help desk for?", te: "కొత్త help desk ఎవరి కోసం?" },
          options: ["Senior citizens", "New staff", "Shop owners"],
          answer: 0,
          why: {
            en: "The fourth line says the bank opened it to help older customers.",
            te: "నాలుగో లైన్ ప్రకారం పెద్దవయసు ఖాతాదారులకి సహాయం కోసం దాన్ని తెరిచారు.",
          },
        },
        {
          prompt: { en: "When can you go to the help desk?", te: "help desk కి ఎప్పుడు వెళ్ళొచ్చు?" },
          options: ["Monday to Friday, 10 am to 1 pm", "Every day, 10 am to 1 pm", "Monday to Friday, 1 pm to 4 pm"],
          answer: 0,
          why: {
            en: "The fifth line gives the weekdays and the morning hours.",
            te: "ఐదో లైన్‌లో వారం రోజులు, పొద్దుటి టైమ్ ఉన్నాయి.",
          },
        },
        {
          prompt: { en: "What should you do if you lose money to fraud?", te: "మోసంలో డబ్బులు పోతే ఏం చేయాలి?" },
          options: ["Call one nine three zero at once", "Share your OTP with the caller", "Wait for the help desk to open"],
          answer: 0,
          why: {
            en: "The ninth line gives the cyber fraud helpline number to call quickly.",
            te: "తొమ్మిదో లైన్‌లో వెంటనే ఫోన్ చేయాల్సిన cyber fraud helpline నంబర్ ఉంది.",
          },
        },
      ],
    },
    {
      id: "p3",
      type: "fillBlank",
      sentence: "Online shopping ___ very popular in small towns too.",
      te: "చిన్న ఊళ్ళలో కూడా online shopping బాగా ఎక్కువైపోయింది.",
      options: ["has become", "is become", "have become"],
      answer: 0,
      why: {
        en: "One thing takes has + become for a change; Telugu అయింది tempts people to say is.",
        te: "ఒక్కటే కాబట్టి మార్పుకి has + become; తెలుగు 'అయింది' వల్ల is అనేస్తాం.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "he-she-s",
      sentence: "My neighbour have started net banking this year.",
      wrongIndex: 2,
      fix: "My neighbour has started net banking this year.",
      why: {
        en: "One person, like he or she, takes has, not have; have is for I, you, we and they.",
        te: "ఒక్కరైతే (he, she లాగా) has, have కాదు; have అనేది I, you, we, they కి.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      situation: {
        en: "A friend asks how you pay at the vegetable shop now. Say UPI has made it easy.",
        te: "కూరగాయల షాప్‌లో ఇప్పుడు ఎలా pay చేస్తున్నారని స్నేహితులు అడిగారు. UPI వల్ల సులువైందని చెప్పండి.",
      },
      expected: ["UPI has made it very easy.", "I pay by UPI. It has made things easy.", "UPI has made small payments easy."],
      options: ["UPI has made it very easy.", "UPI has make it very easy.", "UPI made it very easy since last year."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "article",
      situation: {
        en: "A visitor asks where the STD booth near the bus stand is. Say it has closed, and give the reason.",
        te: "bus stand దగ్గర STD booth ఎక్కడని ఒకాయన అడిగారు. అది మూతపడిందని చెప్పి, కారణం చెప్పండి.",
      },
      expected: ["It has closed. Everyone has a mobile now.", "It has closed.", "The STD booth has closed. Everyone has a mobile phone."],
      options: ["It has closed. Everyone has a mobile now.", "It has closed. Everyone has mobile now.", "It is closed since many years."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "How shopping has changed", te: "షాపింగ్ ఎలా మారింది" },
    scene: {
      en: "You are walking home with a shopping bag. Your friend Narayana stops you near the kirana shop.",
      te: "మీరు సంచీతో ఇంటికి నడుస్తున్నారు. కిరాణా షాప్ దగ్గర మీ స్నేహితుడు నారాయణ గారు మిమ్మల్ని ఆపారు.",
    },
    partner: { en: "Narayana (a friend)", te: "నారాయణ (స్నేహితుడు)" },
    voice: "b",
    skills: [
      { id: "change", label: { en: "Talking about change", te: "మార్పుల గురించి మాట్లాడటం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Hello! Where are you coming from with that bag?",
        te: "హలో! ఆ సంచీతో ఎక్కడి నుంచి వస్తున్నారు?",
        hint: { en: "Say you were at the kirana shop, and say how you paid.", te: "కిరాణా షాప్‌కి వెళ్ళారని చెప్పి, ఎలా pay చేశారో చెప్పండి." },
        replies: [
          { say: "From the kirana shop. I've just paid by UPI.", good: true, skill: "change" },
          { say: "From kirana shop. I've just paid by UPI.", good: false, skill: "change", fixIt: "article" },
        ],
      },
      {
        partner: "Even the small kirana shops take UPI now!",
        te: "చిన్న కిరాణా షాపుల్లో కూడా ఇప్పుడు UPI తీసుకుంటున్నారు!",
        hint: { en: "Agree, and say what digital payments have done for shopping.", te: "ఒప్పుకుని, digital payments వల్ల షాపింగ్ ఎలా మారిందో చెప్పండి." },
        replies: [
          { say: "Yes, digital payments have made shopping much easier.", good: true, skill: "change" },
          { say: "Yes, digital payments has made shopping much easier.", good: false, skill: "change" },
        ],
      },
      {
        partner: "But I miss the old days. We used to chat with the shopkeeper for hours.",
        te: "కానీ నాకు ఆ పాత రోజులు గుర్తొస్తాయి. షాపు ఆయనతో గంటల తరబడి కబుర్లు చెప్పేవాళ్ళం.",
        hint: { en: "Say kindly that you miss it too, and say what online shopping has done.", te: "మీకూ గుర్తొస్తుందని మర్యాదగా చెప్పి, online shopping ఏం చేసిందో చెప్పండి." },
        replies: [
          { say: "So do I. Online shopping has made those chats rare.", good: true, skill: "change" },
          {
            say: "Old days, old days! You are always complaining.",
            good: false,
            skill: "polite",
            react: { en: "Ha! Maybe I am. But I really miss those chats.", te: "హహ! అవునేమో. కానీ ఆ కబుర్లు నిజంగా గుర్తొస్తాయండీ." },
          },
        ],
      },
      {
        partner: "True. Well, I must go. My mobile recharge is over, and the shop is far.",
        te: "నిజమే. సరే, నేను వెళ్ళాలి. నా mobile recharge అయిపోయింది, షాపేమో దూరం.",
        hint: { en: "Say how long you have recharged on your own phone, and offer to show him.", te: "ఎంత కాలంగా మీ ఫోన్‌లోనే recharge చేస్తున్నారో చెప్పి, ఆయనకి చూపిస్తానని చెప్పండి." },
        replies: [
          { say: "I've been recharging on my phone for a year. Let me show you!", good: true, skill: "change" },
          { say: "I am recharging on my phone since last year. Let me show you!", good: false, skill: "change", fixIt: "duration" },
        ],
      },
    ],
  },
};
