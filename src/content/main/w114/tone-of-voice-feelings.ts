import type { Lesson } from "../../types";

/** Week 114, Day 5 (CURRICULUM §6): feelings in the voice — congratulations, sympathy and surprise: Oh, that's wonderful news! Oh no, I'm so sorry to hear that. */
export const day: Lesson = {
  id: "tone-of-voice-feelings",
  kind: "lesson",
  title: { en: "Happy, Sorry, Surprised", te: "గొంతులో భావం" },
  subtitle: "Oh, that's wonderful news!",
  summary: {
    en: "Learn to let your voice show joy, sympathy and surprise: Oh, that's wonderful news! Congratulations! Oh no, I'm so sorry to hear that.",
    te: "మీ గొంతులో సంతోషం, బాధ, ఆశ్చర్యం కనిపించేలా మాట్లాడటం నేర్చుకుందాం: Oh, that's wonderful news! Congratulations! Oh no, I'm so sorry to hear that.",
  },
  seo: {
    title: "Showing Feelings in Your Voice in English for Telugu Speakers",
    description:
      "Say Oh, that's wonderful news! and Oh no, I'm so sorry to hear that with the right feeling. Simple lessons for Telugu speakers.",
  },
  pattern: [
    { text: "Oh,", role: "what" },
    { text: "that's", role: "action" },
    { text: "wonderful news!", role: "what" },
  ],
  core: [
    { en: "Oh, that's wonderful news! Congratulations!", te: "ఓ, ఎంత మంచి వార్త! congratulations!", extra: ["a"] },
    { en: "Oh no, I'm so sorry to hear that.", te: "అయ్యో, ఆ మాట విని చాలా బాధగా ఉంది.", extra: ["hearing"] },
    { en: "Really? I can't believe it!", te: "నిజమా? నమ్మలేకపోతున్నాను!", extra: ["don't"] },
    { en: "Well done! You must be very proud.", te: "శభాష్! మీకు చాలా గర్వంగా ఉండి ఉంటుంది.", extra: ["being"] },
    { en: "Please take care. Let me know if you need anything.", te: "జాగ్రత్తగా ఉండండి. ఏదైనా అవసరమైతే నాకు చెప్పండి.", extra: ["needs"] },
    { en: "What a lovely surprise! When did this happen?", te: "ఎంత మంచి surprise! ఇది ఎప్పుడు జరిగింది?", extra: ["happened?"] },
    { en: "I hope she gets well soon.", te: "ఆవిడ త్వరగా కోలుకోవాలని కోరుకుంటున్నాను.", extra: ["get"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "When someone shares news today, good or bad, answer with feeling in your voice: Oh, that's wonderful news! or Oh no, I'm so sorry.",
    te: "ఈ రోజు ఎవరైనా ఏదైనా వార్త చెప్తే, మంచిదైనా చెడ్డదైనా, గొంతులో భావంతో జవాబు చెప్పండి: Oh, that's wonderful news! లేదా Oh no, I'm so sorry.",
  },
  words: [
    { en: "sorry to hear that", te: "విని బాధగా ఉంది" },
    { en: "thrilled", te: "ఎంతో సంతోషంగా, పొంగిపోవడం" },
    { en: "delighted", te: "చాలా సంతోషంగా" },
    { en: "shocked", te: "షాక్ అవ్వడం, నివ్వెరపోవడం" },
    { en: "get well soon", te: "త్వరగా కోలుకోండి" },
  ],
  grammar: ["pronunciation", "present-perfect", "past-simple"],
  topics: ["feelings", "people", "phone"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Let your voice show the feeling", te: "మీ గొంతులో భావం కనిపించాలి" },
      body: {
        en: "Good news: a bright voice that goes up. Bad news: a soft, slow, low voice. Surprise: start high on Oh or Really.",
        te: "మంచి వార్తకి: హుషారుగా, పైకి లేచే గొంతు. చెడ్డ వార్తకి: మెల్లగా, నెమ్మదిగా, తగ్గించిన గొంతు. ఆశ్చర్యానికి: Oh, Really దగ్గర పైనుంచి మొదలుపెట్టండి.",
      },
      bridge: {
        te: ["ఓ,", "ఎంత మంచి", "వార్త!"],
        en: [
          { text: "Oh,", role: "what" },
          { text: "that's", role: "action" },
          { text: "wonderful news!", role: "what" },
        ],
      },
      examples: [
        { en: "Oh, that's wonderful news! Congratulations!", te: "ఓ, ఎంత మంచి వార్త! congratulations!" },
        { en: "Oh no, I'm so sorry to hear that.", te: "అయ్యో, ఆ మాట విని చాలా బాధగా ఉంది." },
        { en: "Really? I can't believe it!", te: "నిజమా? నమ్మలేకపోతున్నాను!" },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "What to say", te: "ఏమనాలి?" },
      items: [
        {
          form: "Congratulations! Well done!",
          useFor: { en: "Good news: a result, a new job, a new house.", te: "మంచి వార్త: రిజల్ట్, కొత్త ఉద్యోగం, కొత్త ఇల్లు." },
          example: { en: "Well done! You must be very proud.", te: "శభాష్! మీకు చాలా గర్వంగా ఉండి ఉంటుంది." },
        },
        {
          form: "I'm so sorry to hear that.",
          useFor: { en: "Bad news: an illness, an accident, a loss.", te: "చెడ్డ వార్త: జబ్బు, ప్రమాదం, నష్టం." },
          example: { en: "Oh no, I'm so sorry to hear that.", te: "అయ్యో, ఆ మాట విని చాలా బాధగా ఉంది." },
        },
        {
          form: "Really? I can't believe it!",
          useFor: { en: "News you did not expect: you are surprised or shocked.", te: "మీరు ఊహించని వార్త: ఆశ్చర్యం, లేదా షాక్." },
          example: { en: "What a lovely surprise! When did this happen?", te: "ఎంత మంచి surprise! ఇది ఎప్పుడు జరిగింది?" },
        },
        {
          form: "Let me know if you need anything.",
          useFor: { en: "Offer help after bad news.", te: "చెడ్డ వార్త విన్నాక సాయం చేస్తామని చెప్పడానికి." },
          example: { en: "Please take care. Let me know if you need anything.", te: "జాగ్రత్తగా ఉండండి. ఏదైనా అవసరమైతే నాకు చెప్పండి." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "article",
      wrong: "Oh, that's a wonderful news!",
      right: "Oh, that's wonderful news!",
      why: {
        en: "News cannot be counted, so it takes no a; say a piece of news, or just news.",
        te: "news ని లెక్కపెట్టలేం, అందుకే ముందు a రాదు; a piece of news అనండి, లేదా news అనండి చాలు.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "preposition",
      wrong: "Congratulations for your new job!",
      right: "Congratulations on your new job!",
      why: {
        en: "Congratulations always takes on before the reason; Telugu కి makes people say for.",
        te: "congratulations తర్వాత కారణానికి ముందు on వస్తుంది; తెలుగులో 'ఉద్యోగానికి' అనడం వల్ల for అనేస్తాం.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "Your neighbour says: My brother is in hospital. Which reply is kind?",
        te: "మీ పక్కింటివాళ్ళు My brother is in hospital అన్నారు. ఏ జవాబు మంచిగా ఉంటుంది?",
      },
      options: ["Oh no, I'm so sorry to hear that.", "Oh, that's nice.", "Oh no, I'm so sorry to hearing that."],
      answer: 0,
      why: {
        en: "Sad news needs a soft sorry, and after to the verb stays plain, so hear, not hearing.",
        te: "బాధ కలిగించే వార్తకి మెల్లగా sorry చెప్పాలి; to తర్వాత verb మామూలుగానే ఉంటుంది, hearing కాదు hear.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      fixIt: "negative-answer",
      sentence: "You haven't heard about Padma's new job? ___, I haven't! Tell me.",
      te: "పద్మ గారి కొత్త ఉద్యోగం గురించి మీరు వినలేదా? లేదు, వినలేదు! చెప్పండి.",
      options: ["No", "Yes", "Not"],
      answer: 0,
      why: {
        en: "No goes with haven't when it is true that you did not hear; Yes would mean you did.",
        te: "మీరు నిజంగా వినకపోతే haven't తో పాటు No వస్తుంది; Yes అంటే విన్నారని అర్థం.",
      },
    },
    {
      id: "p3",
      type: "choose",
      prompt: {
        en: "Your friend Rahim calls: My poem is in today's newspaper! Which reply sounds happy?",
        te: "మీ స్నేహితుడు రహీమ్ గారు ఫోన్ చేసి My poem is in today's newspaper! అన్నారు. ఏ జవాబు సంతోషంగా వినిపిస్తుంది?",
      },
      options: ["Oh, that's wonderful news! Congratulations!", "Oh. Okay. Congratulations.", "Oh, that's wonderful news! Congratulation!"],
      answer: 0,
      why: {
        en: "A bright reply shows joy; a flat okay sounds bored, and congratulations always ends in s.",
        te: "హుషారైన జవాబు సంతోషాన్ని చూపిస్తుంది; ఒకే స్వరంలో okay అంటే విసుగ్గా ఉంటుంది, congratulations చివర ఎప్పుడూ s ఉంటుంది.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "he-she-s",
      sentence: "I hope your uncle get well soon.",
      wrongIndex: 4,
      fix: "I hope your uncle gets well soon.",
      why: {
        en: "Your uncle is one person, like he, so the verb takes s.",
        te: "మీ బాబాయ్ ఒక్కరే (he లాగా), అందుకే verb కి s వస్తుంది.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      fixIt: "article",
      situation: {
        en: "Your friend Geetha says she passed her driving test at sixty. React happily.",
        te: "మీ స్నేహితురాలు గీత గారు అరవై ఏళ్ళ వయసులో డ్రైవింగ్ టెస్ట్ పాస్ అయ్యానని చెప్పారు. సంతోషంగా స్పందించండి.",
      },
      expected: ["Well done! That's wonderful news!", "Congratulations! I'm thrilled for you!", "Really? Well done, Geetha!"],
      options: ["Well done! That's wonderful news!", "Well done! That's a wonderful news!", "Oh. At sixty? But why?"],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      situation: {
        en: "Your neighbour Imran says his mother is not well. Say you are sorry, and offer help.",
        te: "మీ పక్కింటి ఇమ్రాన్ గారు వాళ్ళ అమ్మగారికి ఒంట్లో బాలేదని చెప్పారు. బాధగా ఉందని చెప్పి, సాయం చేస్తానని చెప్పండి.",
      },
      expected: [
        "I'm so sorry to hear that. Let me know if you need anything.",
        "Oh no, I'm so sorry. Let me know if you need anything.",
        "I'm sorry to hear that. Please take care.",
      ],
      options: [
        "I'm so sorry to hear that. Let me know if you need anything.",
        "I'm so sorry to hear that. Let me know if you needs anything.",
        "Oh. Well, everyone gets old.",
      ],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "Good news and bad news", te: "మంచి వార్త, చెడ్డ వార్త" },
    scene: {
      en: "Your friend Kamala calls you from Kurnool. She has some news to share.",
      te: "మీ స్నేహితురాలు కమల గారు కర్నూలు నుంచి ఫోన్ చేశారు. ఆవిడ కొన్ని విషయాలు చెప్పాలనుకుంటున్నారు.",
    },
    partner: { en: "Kamala (a friend)", te: "కమల (స్నేహితురాలు)" },
    skills: [
      { id: "feel", label: { en: "Showing feelings", te: "భావం చూపించడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Hello! I have some news. My nephew got a seat in a medical college!",
        te: "హలో! ఒక వార్త. మా మేనల్లుడికి మెడికల్ కాలేజీలో సీటు వచ్చింది!",
        hint: { en: "Show you are happy, and congratulate her.", te: "సంతోషం చూపించి, ఆవిడకి congratulations చెప్పండి." },
        replies: [
          { say: "Oh, that's wonderful news! Congratulations!", good: true, skill: "feel" },
          { say: "Congratulations! I'm delighted for him.", good: true, skill: "feel" },
          { say: "Oh, that's a wonderful news! Congratulations!", good: false, skill: "feel", fixIt: "article" },
        ],
      },
      {
        partner: "Thank you! But there's sad news too. My mother fell and broke her arm.",
        te: "థాంక్స్! కానీ ఒక బాధ కలిగించే విషయం కూడా ఉంది. మా అమ్మగారు కింద పడ్డారు, చెయ్యి విరిగింది.",
        hint: { en: "Say softly that you are sorry, and ask how her mother is now.", te: "మెల్లగా sorry చెప్పి, వాళ్ళ అమ్మగారు ఇప్పుడు ఎలా ఉన్నారో అడగండి." },
        replies: [
          { say: "Oh no, I'm so sorry to hear that. How is she now?", good: true, skill: "feel" },
          {
            say: "Oh. Well, old people fall all the time.",
            good: false,
            skill: "polite",
            react: { en: "That's not a very kind thing to say.", te: "అలా అనడం అంత మంచిగా లేదండీ." },
          },
        ],
      },
      {
        partner: "She's better now. The doctor says she'll be fine in a month.",
        te: "ఇప్పుడు బాగానే ఉన్నారు. ఒక నెలలో పూర్తిగా బాగవుతారని డాక్టర్ చెప్పారు.",
        hint: { en: "Say you are glad, and offer help if she needs anything.", te: "సంతోషంగా ఉందని చెప్పి, ఏదైనా అవసరమైతే సాయం చేస్తానని చెప్పండి." },
        replies: [
          { say: "I'm glad to hear that. Let me know if you need anything.", good: true, skill: "polite" },
          { say: "I'm glad to hear that. Let me know if you needs anything.", good: false, skill: "polite" },
        ],
      },
      {
        partner: "Thank you, that means a lot. I'll call you next week.",
        te: "థాంక్స్, మీ మాట చాలా ధైర్యం ఇచ్చింది. వచ్చే వారం ఫోన్ చేస్తాను.",
        hint: { en: "Wish her mother a quick recovery, and say goodbye.", te: "వాళ్ళ అమ్మగారు త్వరగా కోలుకోవాలని కోరుకుని, బై చెప్పండి." },
        replies: [
          { say: "I hope she gets well soon. Take care. Bye!", good: true, skill: "feel" },
          { say: "I hope she get well soon. Take care. Bye!", good: false, skill: "feel", fixIt: "he-she-s" },
        ],
      },
    ],
  },
};
