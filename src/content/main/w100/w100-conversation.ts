import type { ConversationDay } from "../../types";

/** Week 100, Day 6 (CURRICULUM §6): Conversation Day — a small celebration at the library English club, and a call to an old teacher about your progress. */
export const day: ConversationDay = {
  id: "w100-conversation",
  kind: "conversation",
  title: { en: "Celebrating 100 Weeks", te: "100 వారాల వేడుక" },
  summary: {
    en: "Use the whole week: tell your English story at a small celebration, and call an old teacher to share your progress.",
    te: "ఈ వారం నేర్చుకున్నదంతా వాడండి: చిన్న వేడుకలో మీ ఇంగ్లీష్ ప్రయాణం చెప్పండి, పాత టీచర్‌కి ఫోన్ చేసి మీ ప్రగతి గురించి చెప్పండి.",
  },
  topics: ["people", "feelings", "phone"],
  dialogue: {
    id: "d1",
    type: "dialogue",
    title: { en: "A celebration at the English club", te: "ఇంగ్లీష్ క్లబ్‌లో వేడుక" },
    lines: [
      { speaker: { en: "Fatima", te: "ఫాతిమా" }, voice: "a", en: "Everyone, today is a special day. Venkat has finished one hundred weeks of English!", te: "అందరూ వినండి, ఈ రోజు ప్రత్యేకమైన రోజు. వెంకట్ గారు వంద వారాల ఇంగ్లీష్ పూర్తి చేశారు!" },
      { speaker: { en: "Venkat", te: "వెంకట్" }, voice: "b", en: "Thank you, Fatima. I can't believe it's been one hundred weeks.", te: "థాంక్స్, ఫాతిమా గారు. వంద వారాలు అయిపోయాయంటే నమ్మలేకపోతున్నాను." },
      { speaker: { en: "Fatima", te: "ఫాతిమా" }, voice: "a", en: "Tell us, how was your English when you started?", te: "చెప్పండి, మొదలుపెట్టినప్పుడు మీ ఇంగ్లీష్ ఎలా ఉండేది?" },
      { speaker: { en: "Venkat", te: "వెంకట్" }, voice: "b", en: "Very weak. I had never spoken to anyone in English before.", te: "చాలా వీక్‌గా ఉండేది. అంతకుముందు ఎవరితోనూ ఇంగ్లీష్‌లో మాట్లాడలేదు." },
      { speaker: { en: "Fatima", te: "ఫాతిమా" }, voice: "a", en: "And now you lead our Saturday speaking circle!", te: "ఇప్పుడేమో మన శనివారం speaking circle ని మీరే నడిపిస్తున్నారు!" },
      { speaker: { en: "Venkat", te: "వెంకట్" }, voice: "b", en: "Yes, but calls from the bank are still tricky for me.", te: "అవును, కానీ బ్యాంక్ నుంచి వచ్చే ఫోన్లు ఇంకా కష్టంగానే ఉంటాయి." },
      { speaker: { en: "Fatima", te: "ఫాతిమా" }, voice: "a", en: "What helped you the most?", te: "మీకు అన్నిటికంటే ఎక్కువ ఏది ఉపయోగపడింది?" },
      { speaker: { en: "Venkat", te: "వెంకట్" }, voice: "b", en: "Practicing a little every day. I used to watch the English news with subtitles.", te: "రోజూ కొంచెం practice చేయడం. ఇంగ్లీష్ వార్తలు subtitles తో చూసేవాణ్ణి." },
      { speaker: { en: "Fatima", te: "ఫాతిమా" }, voice: "a", en: "Lovely. So, what are you going to do next?", te: "బాగుంది. మరి తర్వాత ఏం చేయబోతున్నారు?" },
      { speaker: { en: "Venkat", te: "వెంకట్" }, voice: "b", en: "I hope to give a short speech at the Ugadi function. Now, let's cut the cake!", te: "ఉగాది function లో చిన్న speech ఇవ్వాలని ఆశిస్తున్నాను. ఇక, కేక్ కట్ చేద్దాం!" },
    ],
    questions: [
      {
        prompt: { en: "What are they celebrating?", te: "వీళ్ళు ఏ వేడుక చేసుకుంటున్నారు?" },
        options: ["Venkat's hundred weeks of English", "Fatima's birthday", "The Ugadi festival"],
        answer: 0,
      },
      {
        prompt: { en: "How was Venkat's English when he started?", te: "మొదలుపెట్టినప్పుడు వెంకట్ గారి ఇంగ్లీష్ ఎలా ఉండేది?" },
        options: ["Very weak", "Quite good", "Good on the phone"],
        answer: 0,
      },
      {
        prompt: { en: "What helped Venkat the most?", te: "వెంకట్ గారికి అన్నిటికంటే ఎక్కువ ఏది ఉపయోగపడింది?" },
        options: ["Practicing a little every day", "Going to evening classes", "Reading English novels"],
        answer: 0,
      },
      {
        prompt: { en: "What does Venkat hope to do?", te: "వెంకట్ గారు ఏం చేయాలని ఆశిస్తున్నారు?" },
        options: ["Give a short speech at the Ugadi function", "Start a new English club", "Work at the bank"],
        answer: 0,
      },
    ],
  },
  situations: [
    {
      id: "s1",
      type: "situation",
      fixIt: "article",
      situation: {
        en: "At the club, someone asks how you feel about your hundred weeks. Say it is a big milestone for you.",
        te: "క్లబ్‌లో ఒకరు మీ వంద వారాల గురించి ఎలా అనిపిస్తోందని అడిగారు. ఇది మీకు పెద్ద milestone అని చెప్పండి.",
      },
      expected: ["It's a big milestone for me.", "It is a big milestone for me.", "It feels like a big milestone."],
      options: ["It's a big milestone for me.", "It's big milestone for me.", "It a big milestone for me."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "he-she-s",
      situation: {
        en: "A new member asks who runs the speaking circle. Tell her Venkat does it every Saturday.",
        te: "speaking circle ఎవరు నడిపిస్తారని కొత్తగా చేరిన ఒకావిడ అడిగారు. ప్రతి శనివారం వెంకట్ గారు నడిపిస్తారని చెప్పండి.",
      },
      expected: ["Venkat leads the speaking circle every Saturday.", "He leads the speaking circle every Saturday.", "Venkat leads it every Saturday."],
      options: [
        "Venkat leads the speaking circle every Saturday.",
        "Venkat lead the speaking circle every Saturday.",
        "Venkat leads the speaking circle on every Saturday.",
      ],
      answer: 0,
    },
    {
      id: "s3",
      type: "situation",
      fixIt: "question",
      situation: {
        en: "You want to know how long your friend Rahim has been a member of the club. Ask him.",
        te: "మీ స్నేహితుడు రహీమ్ గారు ఎంత కాలంగా క్లబ్‌లో సభ్యులుగా ఉన్నారో తెలుసుకోవాలి. ఆయన్ని అడగండి.",
      },
      expected: ["How long have you been in the club?", "How long have you been a member?", "How long have you been coming here?"],
      options: ["How long have you been in the club?", "How long you have been in the club?", "Since when you are in the club?"],
      answer: 0,
    },
  ],
  roleplays: [
    {
      id: "r1",
      type: "roleplay",
      title: { en: "Your hundred weeks", te: "మీ వంద వారాలు" },
      scene: {
        en: "The library English club has a small celebration for your hundred weeks. Geetha, the organiser, asks you to say a few words.",
        te: "మీ వంద వారాల కోసం లైబ్రరీ ఇంగ్లీష్ క్లబ్‌లో చిన్న వేడుక పెట్టారు. నిర్వాహకురాలు గీత గారు మిమ్మల్ని రెండు మాటలు చెప్పమన్నారు.",
      },
      partner: { en: "Geetha (the club organiser)", te: "గీత (క్లబ్ నిర్వాహకురాలు)" },
      skills: [
        { id: "journey", label: { en: "Telling your story", te: "మీ కథ చెప్పడం" } },
        { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
      ],
      turns: [
        {
          partner: "Congratulations! One hundred weeks! How do you feel today?",
          te: "అభినందనలు! వంద వారాలు! ఈ రోజు మీకు ఎలా అనిపిస్తోంది?",
          hint: { en: "Thank her, and say how this milestone makes you feel.", te: "థాంక్స్ చెప్పి, ఈ milestone తో మీకు ఎలా అనిపిస్తోందో చెప్పండి." },
          replies: [
            { say: "Thank you, Geetha. I feel very proud and happy today.", good: true, skill: "journey" },
            { say: "Thank you, Geetha. I very proud and happy today.", good: false, skill: "journey", fixIt: "be" },
          ],
        },
        {
          partner: "Tell everyone how it all began.",
          te: "అదంతా ఎలా మొదలైందో అందరికీ చెప్పండి.",
          hint: { en: "Say what you couldn't do at the start. Use your own story.", te: "మొదట్లో ఏం చేయలేకపోయారో చెప్పండి. మీ సొంత అనుభవం చెప్పండి." },
          replies: [
            { say: "When I started, I couldn't even introduce myself.", good: true, skill: "journey" },
            { say: "Two years ago, I knew only a few English words.", good: true, skill: "journey" },
            { say: "When I started, I can't even introduce myself.", good: false, skill: "journey" },
          ],
        },
        {
          partner: "And what can you do now?",
          te: "మరి ఇప్పుడు ఏమేం చేయగలరు?",
          hint: { en: "Name one or two things you have learned to do.", te: "మీరు చేయగలిగేలా నేర్చుకున్న ఒకటి రెండు పనులు చెప్పండి." },
          replies: [
            { say: "I've learned to talk to the doctor, and I follow the news.", good: true, skill: "journey" },
            { say: "I have learn to talk to the doctor, and I follow the news.", good: false, skill: "journey" },
          ],
        },
        {
          partner: "Wonderful! Is anything still hard for you?",
          te: "అద్భుతం! మీకు ఇంకా ఏదైనా కష్టంగా ఉందా?",
          hint: { en: "Be honest, and name one thing you still find hard.", te: "నిజాయితీగా, మీకు ఇంకా కష్టంగా ఉన్న ఒక విషయం చెప్పండి." },
          replies: [
            { say: "Yes. I still find it hard to follow fast speakers.", good: true, skill: "journey" },
            {
              say: "No, nothing. My English is perfect now.",
              good: false,
              skill: "polite",
              react: { en: "Ha! Even teachers are still learning!", te: "హహ! టీచర్లు కూడా ఇంకా నేర్చుకుంటూనే ఉంటారు!" },
            },
          ],
        },
        {
          partner: "We're all so proud of you. Here's a small gift from the club.",
          te: "మీ గురించి మా అందరికీ చాలా గర్వంగా ఉంది. క్లబ్ తరఫున ఇది చిన్న బహుమతి.",
          hint: { en: "Thank everyone warmly for their help.", te: "అందరి సాయానికి ఆప్యాయంగా థాంక్స్ చెప్పండి." },
          replies: [
            { say: "Thank you all so much. You have helped me a lot.", good: true, skill: "polite" },
            { say: "Thank you all so much. You have helped me a lots.", good: false, skill: "polite", fixIt: "plural" },
          ],
        },
      ],
    },
    {
      id: "r2",
      type: "roleplay",
      title: { en: "A call to an old teacher", te: "పాత టీచర్‌కి ఫోన్" },
      scene: {
        en: "You call Narayana, your old school teacher, to tell him about your hundred weeks of English.",
        te: "మీ పాత స్కూల్ టీచర్ నారాయణ గారికి ఫోన్ చేసి, మీ వంద వారాల ఇంగ్లీష్ గురించి చెప్తున్నారు.",
      },
      partner: { en: "Narayana (an old teacher)", te: "నారాయణ (పాత టీచర్)" },
      voice: "b",
      skills: [
        { id: "journey", label: { en: "Sharing your progress", te: "మీ ప్రగతి చెప్పడం" } },
        { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
      ],
      turns: [
        {
          partner: "Hello? Narayana speaking.",
          te: "హలో? నారాయణ మాట్లాడుతున్నాను.",
          hint: { en: "Greet him, and tell him who you are: one of his old students.", te: "ఆయనకి నమస్కారం చెప్పి, మీరు ఆయన పాత విద్యార్థి అని చెప్పండి." },
          replies: [
            { say: "Good evening, sir. This is Kiran, your old student from Guntur.", good: true, skill: "polite" },
            { say: "Good evening, sir. Myself Kiran, your old student from Guntur.", good: false, skill: "polite", fixIt: "indian-english" },
          ],
        },
        {
          partner: "Kiran! What a surprise! How are you?",
          te: "కిరణ్! ఎంత సర్‌ప్రైజ్! ఎలా ఉన్నారు?",
          hint: { en: "Say you are well, and share your good news.", te: "బాగున్నానని చెప్పి, మీ శుభవార్త చెప్పండి." },
          replies: [
            { say: "I'm very well, sir. I've just finished one hundred weeks of English!", good: true, skill: "journey" },
            { say: "I'm very well, sir. I just finish one hundred weeks of English!", good: false, skill: "journey" },
          ],
        },
        {
          partner: "That's wonderful! But in school, you were afraid of English, weren't you?",
          te: "చాలా సంతోషం! కానీ స్కూల్‌లో మీకు ఇంగ్లీష్ అంటే భయం కదా?",
          hint: { en: "Agree, and say how you feel about speaking now.", te: "ఒప్పుకుని, ఇప్పుడు మాట్లాడటం గురించి మీకు ఎలా అనిపిస్తుందో చెప్పండి." },
          replies: [
            { say: "Yes, I was. But now I feel at ease when I speak.", good: true, skill: "journey" },
            { say: "No, I was. But now I feel at ease when I speak.", good: false, skill: "journey", fixIt: "negative-answer" },
          ],
        },
        {
          partner: "I'm so happy to hear that. Does anyone help you practice?",
          te: "అది విని చాలా సంతోషంగా ఉంది. practice లో మీకు ఎవరైనా సాయం చేస్తారా?",
          hint: { en: "Say yes, and tell him about your study partner.", te: "అవును అని చెప్పి, మీ study partner గురించి చెప్పండి." },
          replies: [
            { say: "Yes, sir. My study partner Swapna practices with me twice a week.", good: true, skill: "journey" },
            { say: "Yes, sir. My study partner Swapna practice with me twice a week.", good: false, skill: "journey", fixIt: "he-she-s" },
          ],
        },
        {
          partner: "You always worked hard. Keep it up, and come and see me sometime.",
          te: "మీరు ఎప్పుడూ కష్టపడేవారు. ఇలాగే కొనసాగించండి, ఎప్పుడైనా ఇంటికి రండి.",
          hint: { en: "Thank him for his teaching, and promise to visit.", te: "చదువు చెప్పినందుకు థాంక్స్ చెప్పి, వస్తానని మాట ఇవ్వండి." },
          replies: [
            { say: "Thank you for everything, sir. I'll visit you soon.", good: true, skill: "polite" },
            {
              say: "Okay, okay. I'm very busy, so maybe later.",
              good: false,
              skill: "polite",
              react: { en: "Oh, of course. Whenever you are free.", te: "ఓ, సరే. మీకు వీలైనప్పుడే రండి." },
            },
          ],
        },
      ],
    },
  ],
};
