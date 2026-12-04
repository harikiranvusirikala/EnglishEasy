import type { ConversationDay } from "../../types";

/** Week 81, Day 6 (CURRICULUM §6): Conversation Day — the school reunion: old classmates at the school's golden jubilee, and a call to a friend you lost touch with. */
export const day: ConversationDay = {
  id: "w81-conversation",
  kind: "conversation",
  title: { en: "The School Reunion", te: "స్కూల్ రీయూనియన్" },
  summary: {
    en: "Use the whole week: meet old classmates at your school's golden jubilee, share your news, and call a friend you lost touch with.",
    te: "ఈ వారం నేర్చుకున్నదంతా వాడండి: మీ స్కూల్ గోల్డెన్ జూబ్లీలో పాత క్లాస్‌మేట్స్‌ని కలిసి విశేషాలు చెప్పుకోండి, కాంటాక్ట్ పోయిన స్నేహితులకి ఫోన్ చేయండి.",
  },
  topics: ["people", "festivals", "phone"],
  dialogue: {
    id: "d1",
    type: "dialogue",
    title: { en: "Two old classmates meet again", te: "మళ్ళీ కలిసిన ఇద్దరు పాత క్లాస్‌మేట్స్" },
    lines: [
      { speaker: { en: "Jyothi", te: "జ్యోతి" }, voice: "a", en: "Narayana? Is that really you? It's Jyothi, from Prasad sir's class!", te: "నారాయణ గారూ? నిజంగా మీరేనా? నేను జ్యోతిని, ప్రసాద్ సార్ క్లాస్!" },
      { speaker: { en: "Narayana", te: "నారాయణ" }, voice: "b", en: "Jyothi! I can't believe it! We haven't met for forty years!", te: "జ్యోతి గారూ! నమ్మలేకపోతున్నాను! మనం కలిసి నలభై ఏళ్ళు అయింది!" },
      { speaker: { en: "Jyothi", te: "జ్యోతి" }, voice: "a", en: "Forty-two, actually! So, where are you living these days?", te: "నిజానికి నలభై రెండు! ఇంతకీ ఈ మధ్య ఎక్కడ ఉంటున్నారు?" },
      { speaker: { en: "Narayana", te: "నారాయణ" }, voice: "b", en: "I've been living in Warangal since I retired. What about you?", te: "రిటైర్ అయినప్పటి నుంచి వరంగల్‌లో ఉంటున్నాను. మరి మీరు?" },
      { speaker: { en: "Jyothi", te: "జ్యోతి" }, voice: "a", en: "I'm still in Tenali. I've started a small music class at home.", te: "నేను ఇంకా తెనాలిలోనే ఉన్నాను. ఇంట్లో ఒక చిన్న మ్యూజిక్ క్లాస్ మొదలుపెట్టాను." },
      { speaker: { en: "Narayana", te: "నారాయణ" }, voice: "b", en: "Really? You sang at every school function!", te: "అవునా? స్కూల్‌లో ప్రతి ఫంక్షన్‌లో మీరే పాడేవారు!" },
      { speaker: { en: "Jyothi", te: "జ్యోతి" }, voice: "a", en: "You remember that! Do you still play cricket?", te: "అది మీకు గుర్తుందా! మీరు ఇంకా క్రికెట్ ఆడుతున్నారా?" },
      { speaker: { en: "Narayana", te: "నారాయణ" }, voice: "b", en: "Not anymore. My knees don't agree! But I walk every evening.", te: "ఇప్పుడు లేదు. నా మోకాళ్ళు ఒప్పుకోవు! కానీ రోజూ సాయంత్రం నడుస్తాను." },
      { speaker: { en: "Jyothi", te: "జ్యోతి" }, voice: "a", en: "Look, Prasad sir is here today. He's ninety now!", te: "చూడండి, ఈ రోజు ప్రసాద్ సార్ కూడా వచ్చారు. ఇప్పుడు ఆయనకి తొంభై ఏళ్ళు!" },
      { speaker: { en: "Narayana", te: "నారాయణ" }, voice: "b", en: "Ninety! Let's go and say hello. He still knows every student by name!", te: "తొంభై! వెళ్ళి పలకరిద్దాం. ఆయనకి ఇప్పటికీ ప్రతి స్టూడెంట్ పేరు తెలుసు!" },
    ],
    questions: [
      {
        prompt: { en: "Where are they?", te: "వీళ్ళు ఎక్కడ ఉన్నారు?" },
        options: ["At their old school's jubilee", "At a wedding reception", "At a music class"],
        answer: 0,
      },
      {
        prompt: { en: "How long has Narayana lived in Warangal?", te: "నారాయణ గారు వరంగల్‌లో ఎన్నాళ్ళుగా ఉంటున్నారు?" },
        options: ["Since he retired", "For forty-two years", "Since last year"],
        answer: 0,
      },
      {
        prompt: { en: "What has Jyothi started?", te: "జ్యోతి గారు ఏం మొదలుపెట్టారు?" },
        options: ["A small music class", "A tiffin centre", "A walking group"],
        answer: 0,
      },
      {
        prompt: { en: "How old is Prasad sir now?", te: "ప్రసాద్ సార్ వయసు ఇప్పుడు ఎంత?" },
        options: ["Ninety", "Seventy", "Forty-two"],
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
        en: "Tell an old classmate about your friend Venkat: he lives in Khammam now.",
        te: "మీ స్నేహితుడు వెంకట్ గారు ఇప్పుడు ఖమ్మంలో ఉంటారని పాత క్లాస్‌మేట్‌కి చెప్పండి.",
      },
      expected: ["Venkat lives in Khammam now.", "He lives in Khammam now.", "Venkat has moved to Khammam."],
      options: ["Venkat lives in Khammam now.", "Venkat live in Khammam now.", "Venkat is live in Khammam now."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "duration",
      situation: {
        en: "A classmate asks how long you have known Prasad sir. Say since nineteen seventy-eight.",
        te: "ప్రసాద్ సార్ మీకు ఎన్నాళ్ళుగా తెలుసని ఒక క్లాస్‌మేట్ అడిగారు. 1978 నుంచి అని చెప్పండి.",
      },
      expected: ["I've known him since nineteen seventy-eight.", "I have known him since nineteen seventy-eight.", "Since nineteen seventy-eight."],
      options: ["I've known him since nineteen seventy-eight.", "I know him since nineteen seventy-eight.", "I've known him for nineteen seventy-eight."],
      answer: 0,
    },
    {
      id: "s3",
      type: "situation",
      fixIt: "indian-english",
      situation: {
        en: "You reach the reunion late because you were away in Chennai. Say sorry and explain.",
        te: "మీరు చెన్నై వెళ్ళి ఉన్నారు, అందుకే రీయూనియన్‌కి ఆలస్యంగా వచ్చారు. సారీ చెప్పి కారణం చెప్పండి.",
      },
      expected: ["Sorry I'm late. I was out of town, in Chennai.", "Sorry I'm late. I was away in Chennai.", "Sorry, I was in Chennai."],
      options: ["Sorry I'm late. I was out of town, in Chennai.", "Sorry I'm late. I was out of station, in Chennai.", "Sorry I late. I was out of town, in Chennai."],
      answer: 0,
    },
  ],
  roleplays: [
    {
      id: "r1",
      type: "roleplay",
      title: { en: "At the golden jubilee", te: "గోల్డెన్ జూబ్లీలో" },
      scene: {
        en: "Your old school is fifty years old today. At the gate, a woman with a list of names smiles at you.",
        te: "ఈ రోజు మీ పాత స్కూల్‌కి యాభై ఏళ్ళు. గేట్ దగ్గర పేర్ల లిస్ట్ పట్టుకున్న ఒకావిడ మిమ్మల్ని చూసి నవ్వారు.",
      },
      partner: { en: "Fatima (an old classmate)", te: "ఫాతిమా (పాత క్లాస్‌మేట్)" },
      skills: [
        { id: "news", label: { en: "Sharing news", te: "విశేషాలు చెప్పడం" } },
        { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
      ],
      turns: [
        {
          partner: "Welcome! You're from the nineteen seventy-five batch, aren't you? I'm Fatima!",
          te: "స్వాగతం! మీరు 1975 బ్యాచ్ వారు కదా? నేను ఫాతిమాని!",
          hint: { en: "Say yes, and say how happy you are to see her after so long.", te: "అవును అని చెప్పి, ఇన్నేళ్ళ తర్వాత ఆవిడని చూసి సంతోషంగా ఉందని చెప్పండి." },
          replies: [
            { say: "Yes! Fatima, it's so good to see you after all these years!", good: true, skill: "polite" },
            { say: "Yes! Fatima, it's so good to see you after all this years!", good: false, skill: "polite" },
          ],
        },
        {
          partner: "You too! So, what are you doing these days?",
          te: "మిమ్మల్ని చూసి నాకూ సంతోషం! ఇంతకీ ఈ మధ్య ఏం చేస్తున్నారు?",
          hint: { en: "Give your news: say you have retired, and one thing you do every week.", te: "మీ విశేషం చెప్పండి: రిటైర్ అయ్యారని, ప్రతి వారం చేసే ఒక పని కూడా చెప్పండి." },
          replies: [
            { say: "I've retired, and I go to a laughter club every Sunday.", good: true, skill: "news" },
            { say: "I've retired, and I am going to a laughter club every Sunday.", good: false, skill: "news", fixIt: "state-ing" },
          ],
        },
        {
          partner: "A laughter club! Do you remember Jyothi? She sang at every function.",
          te: "laughter club ఆ! జ్యోతి గుర్తున్నారా? ప్రతి ఫంక్షన్‌లో ఆవిడే పాడేవారు.",
          hint: { en: "Say you remember her, and say she teaches music now.", te: "ఆవిడ గుర్తున్నారని చెప్పి, ఇప్పుడు ఆవిడ సంగీతం నేర్పిస్తున్నారని చెప్పండి." },
          replies: [
            { say: "Of course I remember her! She runs a music class now.", good: true, skill: "news" },
            { say: "Of course I remember her! She run a music class now.", good: false, skill: "news", fixIt: "he-she-s" },
            {
              say: "Jyothi? She always sang too loudly!",
              good: false,
              skill: "polite",
              react: { en: "Oh, don't say that! She had a lovely voice.", te: "అయ్యో, అలా అనకండి! ఆవిడ గొంతు చాలా బాగుండేది." },
            },
          ],
        },
        {
          partner: "The group photo is starting near the stage. Shall we go?",
          te: "స్టేజ్ దగ్గర గ్రూప్ ఫోటో మొదలవుతోంది. వెళ్దామా?",
          hint: { en: "Agree, and suggest standing together.", te: "ఒప్పుకుని, కలిసి నిలబడదామని చెప్పండి." },
          replies: [
            { say: "Yes, let's go! Let's stand together in the photo.", good: true, skill: "polite" },
            { say: "Yes, let's go! Let's stand together in photo.", good: false, skill: "polite", fixIt: "article" },
          ],
        },
      ],
    },
    {
      id: "r2",
      type: "roleplay",
      title: { en: "Calling a lost friend", te: "దూరమైన స్నేహితుడికి ఫోన్" },
      scene: {
        en: "At the reunion, Fatima gave you the number of Rahim, a school friend you lost touch with. You call him.",
        te: "రీయూనియన్‌లో ఫాతిమా గారు మీకు రహీమ్ గారి నంబర్ ఇచ్చారు. ఆయనతో మీకు కాంటాక్ట్ పోయింది. ఆయనకి ఫోన్ చేశారు.",
      },
      partner: { en: "Rahim (a school friend)", te: "రహీమ్ (స్కూల్ స్నేహితుడు)" },
      voice: "b",
      skills: [
        { id: "news", label: { en: "since, for, these days", te: "ఎన్నాళ్ళుగా, ఈ మధ్య" } },
        { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
      ],
      turns: [
        {
          partner: "Hello? Who is this, please?",
          te: "హలో? ఎవరండీ?",
          hint: { en: "Give your name, and say you were in the same class at school.", te: "మీ పేరు చెప్పి, స్కూల్‌లో ఒకే క్లాస్ అని చెప్పండి." },
          replies: [
            { say: "Hello, this is Sai. We were in the same class at school.", good: true, skill: "polite" },
            { say: "Hello, myself Sai. We were in the same class at school.", good: false, skill: "polite", fixIt: "indian-english" },
          ],
        },
        {
          partner: "What a surprise! It's been ages! How did you get my number?",
          te: "ఎంత సర్‌ప్రైజ్! చాలా కాలం అయింది! నా నంబర్ ఎలా దొరికింది?",
          hint: { en: "Say who gave it to you, and where.", te: "ఎవరు ఇచ్చారో, ఎక్కడ ఇచ్చారో చెప్పండి." },
          replies: [
            { say: "Fatima gave it to me at the school reunion.", good: true, skill: "news" },
            { say: "Fatima give it to me at the school reunion.", good: false, skill: "news" },
          ],
        },
        {
          partner: "Fatima! How is she? Is she still in Tenali?",
          te: "ఫాతిమా! ఆవిడ ఎలా ఉన్నారు? ఇంకా తెనాలిలోనే ఉంటున్నారా?",
          hint: { en: "Say she is fine, and that she has never lived anywhere else.", te: "ఆవిడ బాగున్నారని, జీవితమంతా అక్కడే ఉంటున్నారని చెప్పండి." },
          replies: [
            { say: "She's fine. She has lived in Tenali all her life.", good: true, skill: "news" },
            { say: "She's fine. She is living in Tenali since her birth.", good: false, skill: "news", fixIt: "duration" },
          ],
        },
        {
          partner: "And you? Where are you living these days?",
          te: "మరి మీరు? ఈ మధ్య ఎక్కడ ఉంటున్నారు?",
          hint: { en: "Say your town, and for how many years you have been there.", te: "మీ ఊరి పేరు, ఎన్నేళ్ళుగా అక్కడ ఉంటున్నారో చెప్పండి." },
          replies: [
            { say: "I've been living in Nellore for eight years.", good: true, skill: "news" },
            { say: "I am living in Nellore since eight years.", good: false, skill: "news" },
            {
              say: "Why do you want to know my address?",
              good: false,
              skill: "polite",
              react: { en: "Sorry! I only wanted to visit you one day.", te: "సారీ అండీ! ఎప్పుడైనా మిమ్మల్ని కలవడానికి రావాలనుకున్నానంతే." },
            },
          ],
        },
        {
          partner: "Nellore! My sister lives there. I'll visit you next month!",
          te: "నెల్లూరా! మా చెల్లెలు అక్కడే ఉంటారు. వచ్చే నెల మిమ్మల్ని కలవడానికి వస్తాను!",
          hint: { en: "Say you would love that, and say goodbye warmly.", te: "మీకు చాలా సంతోషమని చెప్పి, ఆప్యాయంగా బై చెప్పండి." },
          replies: [
            { say: "I'd love that! Let's keep in touch. Bye for now!", good: true, skill: "polite" },
            { say: "I'd love that! Let's keep touch. Bye for now!", good: false, skill: "polite" },
          ],
        },
      ],
    },
  ],
};
