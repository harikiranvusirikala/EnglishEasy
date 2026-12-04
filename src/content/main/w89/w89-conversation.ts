import type { ConversationDay } from "../../types";

/** Week 89, Day 6 (CURRICULUM §6): Conversation Day — friends at the library talk about a tough week with idioms; a neighbour asks what an idiom on the news meant. */
export const day: ConversationDay = {
  id: "w89-conversation",
  kind: "conversation",
  title: { en: "Friends at the Library", te: "లైబ్రరీలో స్నేహితులు" },
  summary: {
    en: "Use the whole week: talk with friends about a tough week using idioms, and explain an idiom from the news to a neighbour.",
    te: "ఈ వారం నేర్చుకున్నదంతా వాడండి: కష్టమైన వారం గురించి idioms తో స్నేహితులతో మాట్లాడండి, వార్తల్లో వచ్చిన idiom ని పక్కింటాయనకి వివరించండి.",
  },
  topics: ["people", "feelings", "health"],
  dialogue: {
    id: "d1",
    type: "dialogue",
    title: { en: "Two friends in the reading room", te: "reading room లో ఇద్దరు స్నేహితులు" },
    lines: [
      { speaker: { en: "Radha", te: "రాధ" }, voice: "a", en: "Hello, Venkat! I haven't seen you here for a while.", te: "హలో, వెంకట్ గారూ! చాలా రోజులుగా మిమ్మల్ని ఇక్కడ చూడలేదు." },
      { speaker: { en: "Venkat", te: "వెంకట్" }, voice: "b", en: "I was under the weather last week. Just a bad cough.", te: "పోయిన వారం ఒంట్లో బాలేదు. గట్టి దగ్గు, అంతే." },
      { speaker: { en: "Radha", te: "రాధ" }, voice: "a", en: "Oh no! Are you back on your feet now?", te: "అయ్యో! ఇప్పుడు కోలుకున్నారా?" },
      { speaker: { en: "Venkat", te: "వెంకట్" }, voice: "b", en: "Yes, much better, thanks. But I'm fed up with the noise from the road work.", te: "అవును, చాలా బాగుంది, థాంక్స్. కానీ రోడ్డు పనుల శబ్దంతో విసిగిపోయాను." },
      { speaker: { en: "Radha", te: "రాధ" }, voice: "a", en: "We're in the same boat! They're digging up my street too.", te: "మనిద్దరిదీ ఒకటే పరిస్థితి! మా వీధి కూడా తవ్వుతున్నారు." },
      { speaker: { en: "Venkat", te: "వెంకట్" }, voice: "b", en: "That's why I come to the library. It's nice and quiet here.", te: "అందుకే లైబ్రరీకి వస్తున్నాను. ఇక్కడ ప్రశాంతంగా ఉంటుంది." },
      { speaker: { en: "Radha", te: "రాధ" }, voice: "a", en: "True. By the way, I finally learned to pay my bills on the phone.", te: "నిజమే. అన్నట్టు, ఎట్టకేలకు phone లో బిల్లులు కట్టడం నేర్చుకున్నాను." },
      { speaker: { en: "Venkat", te: "వెంకట్" }, voice: "b", en: "Well done! Was it hard?", te: "భలే! కష్టంగా ఉందా?" },
      { speaker: { en: "Radha", te: "రాధ" }, voice: "a", en: "At first, yes. But now it's a piece of cake.", te: "మొదట్లో అవును. కానీ ఇప్పుడు చాలా ఈజీ." },
      { speaker: { en: "Venkat", te: "వెంకట్" }, voice: "b", en: "Practice makes perfect! Shall we have a coffee after this?", te: "సాధనమున పనులు సమకూరు! ఇది అయ్యాక కాఫీ తాగుదామా?" },
    ],
    questions: [
      {
        prompt: { en: "Where are they?", te: "వీళ్ళు ఎక్కడ ఉన్నారు?" },
        options: ["At the library", "At the hospital", "At a bank"],
        answer: 0,
      },
      {
        prompt: { en: "Why didn't Venkat come last week?", te: "వెంకట్ గారు పోయిన వారం ఎందుకు రాలేదు?" },
        options: ["He had a bad cough.", "He was on a trip.", "The library was closed."],
        answer: 0,
      },
      {
        prompt: { en: "What is Venkat fed up with?", te: "వెంకట్ గారు దేనితో విసిగిపోయారు?" },
        options: ["The noise from the road work", "His cough medicine", "The quiet library"],
        answer: 0,
      },
      {
        prompt: { en: "What did Radha learn?", te: "రాధ గారు ఏం నేర్చుకున్నారు?" },
        options: ["To pay her bills on the phone", "To make filter coffee", "To use the library computer"],
        answer: 0,
      },
    ],
  },
  situations: [
    {
      id: "s1",
      type: "situation",
      fixIt: "be",
      situation: {
        en: "A friend at the library says she has had a headache all morning. Ask if she is feeling a little ill.",
        te: "లైబ్రరీలో స్నేహితురాలు పొద్దుటి నుంచి తలనొప్పిగా ఉందని అన్నారు. ఒంట్లో కొంచెం బాలేదా అని అడగండి.",
      },
      expected: ["Are you a bit under the weather?", "Are you feeling under the weather?", "Are you not feeling well?"],
      options: ["Are you a bit under the weather?", "You a bit under the weather?", "Are you a bit on cloud nine?"],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "negative-answer",
      situation: {
        en: "The librarian asks: You haven't returned this book yet, have you? You have not.",
        te: "లైబ్రేరియన్ You haven't returned this book yet, have you? అని అడిగారు. మీరు ఇంకా ఇవ్వలేదు.",
      },
      expected: ["No, I haven't. I'll return it tomorrow.", "No, I haven't.", "No, not yet."],
      options: ["No, I haven't. I'll return it tomorrow.", "Yes, I haven't. I'll return it tomorrow.", "No, I haven't. I'll return back it tomorrow."],
      answer: 0,
    },
    {
      id: "s3",
      type: "situation",
      fixIt: "duration",
      situation: {
        en: "A new member asks how long you have been coming to this library. You started three years ago.",
        te: "ఎన్నేళ్ళుగా ఈ లైబ్రరీకి వస్తున్నారని ఒక కొత్త సభ్యులు అడిగారు. మీరు మూడేళ్ళ క్రితం మొదలుపెట్టారు.",
      },
      expected: ["I've been coming here for three years.", "I have been coming here for three years.", "For three years."],
      options: ["I've been coming here for three years.", "I'm coming here for three years.", "I've been coming here since three years."],
      answer: 0,
    },
  ],
  roleplays: [
    {
      id: "r1",
      type: "roleplay",
      title: { en: "A tough week", te: "కష్టమైన వారం" },
      scene: {
        en: "You meet your friend Sarala at the library gate. She looks at you with concern.",
        te: "లైబ్రరీ గేట్ దగ్గర మీ స్నేహితురాలు సరళ గారు కలిశారు. ఆవిడ మిమ్మల్ని ఆందోళనగా చూస్తున్నారు.",
      },
      partner: { en: "Sarala (a friend)", te: "సరళ (స్నేహితురాలు)" },
      skills: [
        { id: "idioms", label: { en: "Everyday idioms", te: "రోజువారీ idioms" } },
        { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
      ],
      turns: [
        {
          partner: "Hi! You look tired. Is everything all right?",
          te: "హాయ్! అలసిపోయినట్టు కనిపిస్తున్నారు. అంతా బాగానే ఉందా?",
          hint: { en: "Say it was a hard week, and that you were a little ill.", te: "ఈ వారం కష్టంగా గడిచిందని, ఒంట్లో కొంచెం బాలేదని చెప్పండి." },
          replies: [
            { say: "It's been a tough week. I was under the weather.", good: true, skill: "idioms" },
            { say: "It's been a tough week. I was having a cold.", good: false, skill: "idioms", fixIt: "state-ing" },
          ],
        },
        {
          partner: "Oh dear! Are you feeling better now?",
          te: "అయ్యో! ఇప్పుడు కొంచెం నయమేనా?",
          hint: { en: "Say yes, you are well again, and thank her.", te: "అవును, మళ్ళీ కోలుకున్నారని చెప్పి, థాంక్స్ చెప్పండి." },
          replies: [
            { say: "Yes, I'm back on my feet, thank you.", good: true, skill: "idioms" },
            { say: "Yes, I back on my feet, thank you.", good: false, skill: "idioms", fixIt: "be" },
          ],
        },
        {
          partner: "Good. My week was bad too. We had no water for two days.",
          te: "మంచిది. నా వారం కూడా బాలేదు. రెండు రోజులు నీళ్ళు రాలేదు.",
          hint: { en: "Say you had the same problem, with an idiom.", te: "మీకూ అదే సమస్య వచ్చిందని ఒక idiom తో చెప్పండి." },
          replies: [
            { say: "We were in the same boat. Our tap was dry too.", good: true, skill: "idioms" },
            {
              say: "That's nothing. My week was much worse.",
              good: false,
              skill: "polite",
              react: { en: "Oh. I was only sharing, you know.", te: "ఓ. ఊరికే చెప్తున్నాను, అంతే." },
            },
          ],
        },
        {
          partner: "Let's forget it. Shall we take a walk around the park?",
          te: "సరే, అదంతా మర్చిపోదాం. పార్క్ చుట్టూ కాసేపు నడుద్దామా?",
          hint: { en: "Agree happily, and say a walk will help you both.", te: "సంతోషంగా ఒప్పుకుని, నడక ఇద్దరికీ మంచిదని చెప్పండి." },
          replies: [
            { say: "Good idea. A walk will help us relax.", good: true, skill: "polite" },
            { say: "Good idea. A walk will helps us relax.", good: false, skill: "polite" },
          ],
        },
        {
          partner: "Lovely. Let's go before it gets dark.",
          te: "బాగుంది. చీకటి పడకముందే వెళ్దాం.",
          hint: { en: "Agree, and say you will get your bag first.", te: "ఒప్పుకుని, ముందు మీ బ్యాగ్ తెచ్చుకుంటానని చెప్పండి." },
          replies: [
            { say: "Sure. Let me get my bag.", good: true, skill: "polite" },
            { say: "Sure. Let me get my cover.", good: false, skill: "polite", fixIt: "indian-english" },
          ],
        },
      ],
    },
    {
      id: "r2",
      type: "roleplay",
      title: { en: "An idiom on the news", te: "వార్తల్లో ఒక idiom" },
      scene: {
        en: "Your neighbour Narayana stops you outside your gate. He has a question about the evening news.",
        te: "పక్కింటి నారాయణ గారు మీ గేట్ బయట మిమ్మల్ని ఆపారు. సాయంత్రం వార్తల గురించి ఆయనకి ఒక సందేహం ఉంది.",
      },
      partner: { en: "Narayana (a neighbour)", te: "నారాయణ (పక్కింటాయన)" },
      voice: "b",
      skills: [
        { id: "idioms", label: { en: "Explaining idioms", te: "idioms వివరించడం" } },
        { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
      ],
      turns: [
        {
          partner: "Good evening! Did you watch the news at nine?",
          te: "గుడ్ ఈవెనింగ్! తొమ్మిది గంటల వార్తలు చూశారా?",
          hint: { en: "Say yes, and ask him why he is asking.", te: "అవును అని చెప్పి, ఎందుకు అడుగుతున్నారో అడగండి." },
          replies: [
            { say: "Good evening! Yes, I did. Why do you ask?", good: true, skill: "polite" },
            { say: "Good evening! Yes, I did. Why you are asking?", good: false, skill: "polite", fixIt: "question" },
          ],
        },
        {
          partner: "The reporter said onion prices went through the roof. What does that mean?",
          te: "ఉల్లి ధరలు went through the roof అని రిపోర్టర్ అన్నారు. దాని అర్థం ఏంటి?",
          hint: { en: "Tell him it is an idiom for prices going up a lot.", te: "ధరలు బాగా పెరిగాయని చెప్పే idiom అని చెప్పండి." },
          replies: [
            { say: "It's an idiom. It means the prices went up a lot.", good: true, skill: "idioms" },
            { say: "It's an idiom. It means the prices went up to the roof.", good: false, skill: "idioms" },
          ],
        },
        {
          partner: "Oh! So onions cost an arm and a leg now. Is that an idiom too?",
          te: "ఓ! అంటే ఇప్పుడు ఉల్లిపాయలు cost an arm and a leg. అది కూడా idiom ఆ?",
          hint: { en: "Say yes, and explain what it means.", te: "అవును అని చెప్పి, దాని అర్థం వివరించండి." },
          replies: [
            { say: "Yes, it is. It means very expensive.", good: true, skill: "idioms" },
            {
              say: "Yes. Everyone knows that one!",
              good: false,
              skill: "polite",
              react: { en: "Not everyone. That's why I'm asking!", te: "అందరికీ తెలీదండీ. అందుకే అడుగుతున్నాను!" },
            },
          ],
        },
        {
          partner: "Thank you. My English is getting better, slowly.",
          te: "థాంక్స్. నా ఇంగ్లీష్ మెల్లగా మెరుగవుతోంది.",
          hint: { en: "Encourage him with an idiom about practice.", te: "సాధన గురించిన idiom తో ఆయన్ని ప్రోత్సహించండి." },
          replies: [
            { say: "Practice makes perfect. You'll get the hang of it.", good: true, skill: "idioms" },
            { say: "Practice make perfect. You'll get the hang of it.", good: false, skill: "idioms", fixIt: "he-she-s" },
          ],
        },
        {
          partner: "That's true! Well, good night.",
          te: "నిజమే! సరే, గుడ్ నైట్.",
          hint: { en: "Say good night kindly, and that you will see him tomorrow.", te: "మర్యాదగా గుడ్ నైట్ చెప్పి, రేపు కలుద్దామని చెప్పండి." },
          replies: [
            { say: "Good night, Narayana. See you tomorrow.", good: true, skill: "polite" },
            { say: "Good night, Narayana. See you on tomorrow.", good: false, skill: "polite", fixIt: "preposition" },
          ],
        },
      ],
    },
  ],
};
