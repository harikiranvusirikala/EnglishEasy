import type { ConversationDay } from "../../types";

/** Week 118, Day 6 (CURRICULUM §6): Conversation Day — a cooking class at the club: teaching friends a festival sweet, and helping a neighbour with the phone camera. */
export const day: ConversationDay = {
  id: "w118-conversation",
  kind: "conversation",
  title: { en: "Cooking Class at the Club", te: "క్లబ్‌లో వంట క్లాస్" },
  summary: {
    en: "Use the whole week: teach club friends a festival sweet step by step. Then help a neighbour with the phone camera.",
    te: "ఈ వారం నేర్చుకున్నదంతా వాడండి: క్లబ్ స్నేహితులకి పండుగ స్వీట్ ఒక్కో step గా నేర్పించండి. తర్వాత పక్కింటాయనకి ఫోన్ కెమెరా నేర్పించండి.",
  },
  topics: ["food", "festivals", "technology"],
  dialogue: {
    id: "d1",
    type: "dialogue",
    title: { en: "Rava laddu for Diwali", te: "దీపావళికి రవ్వ లడ్డూ" },
    lines: [
      { speaker: { en: "Mohan", te: "మోహన్" }, voice: "b", en: "Good evening, everyone! Today we're making rava laddu for Diwali.", te: "అందరికీ గుడ్ ఈవెనింగ్! ఈ రోజు దీపావళికి రవ్వ లడ్డూ చేద్దాం." },
      { speaker: { en: "Anitha", te: "అనిత" }, voice: "a", en: "Lovely! I've never made laddus before. Where do we start?", te: "బాగుంది! నేను ఎప్పుడూ లడ్డూలు చేయలేదు. ఎక్కడ మొదలుపెడదాం?" },
      { speaker: { en: "Mohan", te: "మోహన్" }, voice: "b", en: "First, roast the rava in a little ghee on a low flame. Make sure you keep stirring, or it will burn.", te: "ముందు కొంచెం నెయ్యిలో, సన్నని మంట మీద రవ్వ వేయించండి. కలుపుతూనే ఉండండి, లేకపోతే మాడిపోతుంది." },
      { speaker: { en: "Anitha", te: "అనిత" }, voice: "a", en: "It smells good now. Does it look right?", te: "ఇప్పుడు మంచి వాసన వస్తోంది. సరిగ్గా ఉందా?" },
      { speaker: { en: "Mohan", te: "మోహన్" }, voice: "b", en: "Not quite. Roast it a little more, until it turns light brown.", te: "ఇంకొంచెం. లేత ఎరుపు రంగు వచ్చే వరకు ఇంకాసేపు వేయించండి." },
      { speaker: { en: "Anitha", te: "అనిత" }, voice: "a", en: "Like this? Now it's a nice golden colour.", te: "ఇలానా? ఇప్పుడు మంచి బంగారు రంగు వచ్చింది." },
      { speaker: { en: "Mohan", te: "మోహన్" }, voice: "b", en: "That's it! Now add sugar, coconut and cardamom. Any questions so far?", te: "అదీ! ఇప్పుడు చక్కెర, కొబ్బరి, యాలకులు వేయండి. ఇప్పటివరకు ఏమైనా ప్రశ్నలు ఉన్నాయా?" },
      { speaker: { en: "Anitha", te: "అనిత" }, voice: "a", en: "Just one. How do I shape them without burning my hands?", te: "ఒక్కటే. చేతులు కాలకుండా ఉండలు ఎలా చుట్టాలి?" },
      { speaker: { en: "Mohan", te: "మోహన్" }, voice: "b", en: "The trick is to rub a little ghee on your palms first.", te: "ముందు అరచేతులకి కొంచెం నెయ్యి రాసుకోవడమే కిటుకు." },
      { speaker: { en: "Anitha", te: "అనిత" }, voice: "a", en: "That makes sense. Let me try one now!", te: "అర్థమైంది. ఇప్పుడే ఒకటి చుట్టి చూస్తాను!" },
    ],
    questions: [
      {
        prompt: { en: "What are they doing?", te: "వీళ్ళు ఏం చేస్తున్నారు?" },
        options: ["Learning to make a Diwali sweet", "Buying sweets at a shop", "Cleaning the club kitchen"],
        answer: 0,
      },
      {
        prompt: { en: "Why must Anitha keep stirring?", te: "అనిత గారు ఎందుకు కలుపుతూనే ఉండాలి?" },
        options: ["So that the rava doesn't burn", "So that the ghee melts", "So that the sugar turns brown"],
        answer: 0,
      },
      {
        prompt: { en: "What colour should the rava turn?", te: "రవ్వ ఏ రంగుకి మారాలి?" },
        options: ["Light brown", "White", "Dark brown"],
        answer: 0,
      },
      {
        prompt: { en: "What is the trick for shaping the laddus?", te: "లడ్డూలు చుట్టడానికి కిటుకు ఏంటి?" },
        options: ["Rub a little ghee on your palms", "Wait until they are cold", "Shape them with a spoon"],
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
        en: "A club friend asks how to start the laddus. Tell her to roast the rava first.",
        te: "లడ్డూలు ఎలా మొదలుపెట్టాలని క్లబ్ స్నేహితురాలు అడుగుతున్నారు. ముందు రవ్వ వేయించమని చెప్పండి.",
      },
      expected: ["First, roast the rava in a little ghee.", "First, roast the rava.", "Roast the rava first."],
      options: ["First, roast the rava in a little ghee.", "First, roast rava in a little ghee.", "First, roast the rava in a few ghee."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "negative-answer",
      situation: {
        en: "A club friend asks: You didn't bring your apron today, did you? You forgot it.",
        te: "క్లబ్ స్నేహితులు You didn't bring your apron today, did you? అని అడిగారు. మీరు మర్చిపోయారు.",
      },
      expected: ["No, I didn't. I forgot it.", "No, I didn't.", "No, I forgot it at home."],
      options: ["No, I didn't. I forgot it.", "Yes, I didn't. I forgot it.", "No, I did. I forgot it."],
      answer: 0,
    },
    {
      id: "s3",
      type: "situation",
      fixIt: "question",
      situation: {
        en: "You have shown Narayana how to take a photo. Offer to show him once more.",
        te: "నారాయణ గారికి ఫోటో ఎలా తీయాలో చూపించారు. ఇంకోసారి చూపిస్తానని అనండి.",
      },
      expected: ["Shall I show you again?", "Do you want me to show you again?", "Shall I show you once more?"],
      options: ["Shall I show you again?", "I shall show you again?", "Shall I show to you again?"],
      answer: 0,
    },
  ],
  roleplays: [
    {
      id: "r1",
      type: "roleplay",
      title: { en: "Teaching semiya payasam", te: "సేమియా పాయసం నేర్పించడం" },
      scene: {
        en: "It is your turn to teach at the club's cooking class. Your friend Padma is at the stove, ready to learn a festival sweet.",
        te: "క్లబ్ వంట క్లాస్‌లో ఈసారి నేర్పించడం మీ వంతు. మీ స్నేహితురాలు పద్మ గారు పండుగ స్వీట్ నేర్చుకోవడానికి స్టవ్ దగ్గర సిద్ధంగా ఉన్నారు.",
      },
      partner: { en: "Padma (a friend at the club)", te: "పద్మ (క్లబ్‌లో స్నేహితురాలు)" },
      skills: [
        { id: "teach", label: { en: "Steps, tips and checks", te: "steps, చిట్కాలు, అర్థమైందా" } },
        { id: "polite", label: { en: "Teaching kindly", te: "ఓపికగా నేర్పించడం" } },
      ],
      turns: [
        {
          partner: "Thank you for teaching us today. Which sweet are we making?",
          te: "ఈ రోజు మాకు నేర్పిస్తున్నందుకు థాంక్స్. ఏ స్వీట్ చేస్తున్నాం?",
          hint: { en: "Name the sweet, and give the first step: roasting the semiya in ghee.", te: "స్వీట్ పేరు చెప్పి, మొదటి step చెప్పండి: సేమియాని నెయ్యిలో వేయించడం." },
          replies: [
            { say: "Semiya payasam! First, roast the semiya in a little ghee.", good: true, skill: "teach" },
            { say: "Semiya payasam! First, roast the semiya in a little ghees.", good: false, skill: "teach", fixIt: "plural" },
          ],
        },
        {
          partner: "It's turning brown. Shall I add it to the milk now?",
          te: "ఎర్రగా మారుతోంది. ఇప్పుడు పాలలో వేయనా?",
          hint: { en: "Say yes, and warn her about one thing while it cooks.", te: "సరే అని చెప్పి, ఉడుకుతున్నప్పుడు ఒక జాగ్రత్త చెప్పండి." },
          replies: [
            { say: "Yes. Be careful not to let the milk burn. Keep the flame low.", good: true, skill: "teach" },
            { say: "Yes. Be careful don't let the milk burn. Keep the flame low.", good: false, skill: "teach" },
          ],
        },
        {
          partner: "Okay. When do I add the sugar?",
          te: "సరే. చక్కెర ఎప్పుడు వేయాలి?",
          hint: { en: "Tell her to add it when the semiya is soft, then check she has understood.", te: "సేమియా మెత్తబడ్డాక వేయమని చెప్పి, అర్థమైందో అడగండి." },
          replies: [
            { say: "When the semiya is soft. Does that make sense?", good: true, skill: "teach" },
            {
              say: "I told you already! Weren't you listening?",
              good: false,
              skill: "polite",
              react: { en: "Sorry, I missed it. Could you say it once more?", te: "సారీ అండీ, వినలేదు. ఇంకోసారి చెప్తారా?" },
            },
          ],
        },
        {
          partner: "Yes, it does. Mmm, it tastes lovely! Is it ready?",
          te: "అర్థమైంది. అబ్బ, రుచి చాలా బాగుంది! అయిపోయిందా?",
          hint: { en: "Say almost, and give her the trick with the cashews.", te: "దాదాపు అయిపోయిందని చెప్పి, జీడిపప్పుతో కిటుకు చెప్పండి." },
          replies: [
            { say: "Almost. The trick is to fry some cashews in ghee and add them last.", good: true, skill: "teach" },
            { say: "Almost. The trick is fry some cashews in ghee and add them last.", good: false, skill: "teach" },
          ],
        },
        {
          partner: "Perfect! Thank you so much. I'll make it for Ugadi.",
          te: "చాలా బాగుంది! చాలా థాంక్స్. ఉగాదికి ఇది చేస్తాను.",
          hint: { en: "Say you're glad, and wish her a happy Ugadi before the day.", te: "మీకు సంతోషంగా ఉందని చెప్పి, ముందుగానే ఉగాది శుభాకాంక్షలు చెప్పండి." },
          replies: [
            { say: "I'm so glad! Wishing you a happy Ugadi in advance.", good: true, skill: "polite" },
            { say: "I'm so glad! Advance happy Ugadi to you.", good: false, skill: "polite", fixIt: "indian-english" },
          ],
        },
      ],
    },
    {
      id: "r2",
      type: "roleplay",
      title: { en: "The phone camera", te: "ఫోన్ కెమెరా" },
      scene: {
        en: "After the class, your neighbour Narayana stops you. He has a new phone and wants to take photos of his garden.",
        te: "క్లాస్ తర్వాత పక్కింటి నారాయణ గారు మిమ్మల్ని ఆపారు. ఆయనకి కొత్త ఫోన్ వచ్చింది; తన తోట ఫోటోలు తీయాలనుకుంటున్నారు.",
      },
      partner: { en: "Narayana (a neighbour)", te: "నారాయణ (పక్కింటాయన)" },
      voice: "b",
      skills: [
        { id: "guide", label: { en: "Guiding step by step", te: "ఒక్కో step దారి చూపడం" } },
        { id: "polite", label: { en: "Teaching kindly", te: "ఓపికగా నేర్పించడం" } },
      ],
      turns: [
        {
          partner: "My nephew sent me this new phone. How do I take a photo?",
          te: "మా మేనల్లుడు ఈ కొత్త ఫోన్ పంపించారు. ఫోటో ఎలా తీయాలి?",
          hint: { en: "Tell him the first step, and show him where to tap.", te: "మొదటి step చెప్పి, ఎక్కడ నొక్కాలో చూపించండి." },
          replies: [
            { say: "First, tap the camera. It's this one here.", good: true, skill: "guide" },
            { say: "First, tap camera. It's this one here.", good: false, skill: "guide", fixIt: "article" },
          ],
        },
        {
          partner: "Oh! It's showing my face, not the garden.",
          te: "అయ్యో! తోట కాదు, నా ముఖం చూపిస్తోంది.",
          hint: { en: "Tell him to tap the round arrows to turn the camera.", te: "కెమెరా తిప్పడానికి గుండ్రని బాణాలు నొక్కమని చెప్పండి." },
          replies: [
            { say: "Tap the two round arrows. That turns the camera around.", good: true, skill: "guide" },
            { say: "Tap the two round arrow. That turns the camera around.", good: false, skill: "guide", fixIt: "plural" },
          ],
        },
        {
          partner: "Got it. Now I press the white circle, right?",
          te: "అర్థమైంది. ఇప్పుడు తెల్లటి గుండ్రటిది నొక్కాలి, కదా?",
          hint: { en: "Say yes, and give him the trick for a clear photo.", te: "అవును అని చెప్పి, ఫోటో స్పష్టంగా రావడానికి కిటుకు చెప్పండి." },
          replies: [
            { say: "Yes. The trick is to hold the phone steady for a second.", good: true, skill: "guide" },
            {
              say: "Yes, yes. Even small children know this.",
              good: false,
              skill: "polite",
              react: { en: "Well, I'm not a small child. I'm learning slowly.", te: "నేను చిన్నపిల్లాడిని కాదు కదండీ. మెల్లగా నేర్చుకుంటున్నాను." },
            },
          ],
        },
        {
          partner: "There! How does it look? The roses are cut off at the top.",
          te: "అదిగో! ఎలా ఉంది? పైన గులాబీలు సగం కట్ అయిపోయాయి.",
          hint: { en: "Say it is almost right, and tell him to hold the phone a little lower.", te: "దాదాపు సరిగ్గా ఉందని చెప్పి, ఫోన్ కొంచెం కిందికి పట్టుకోమని చెప్పండి." },
          replies: [
            { say: "Not quite. Hold it a little lower and try again.", good: true, skill: "guide" },
            { say: "Not quite. Hold it a little more lower and try again.", good: false, skill: "guide" },
          ],
        },
        {
          partner: "Now I can see all the roses! You're a good teacher. Thank you!",
          te: "ఇప్పుడు గులాబీలన్నీ కనిపిస్తున్నాయి! మీరు బాగా నేర్పిస్తారు. థాంక్స్!",
          hint: { en: "Praise his photo, and tell him he can call you if he needs help.", te: "ఆయన ఫోటోని మెచ్చుకుని, సాయం కావాలంటే ఫోన్ చేయమని చెప్పండి." },
          replies: [
            { say: "Well done! It looks lovely. Call me any time you need help.", good: true, skill: "polite" },
            { say: "Well done! It look lovely. Call me any time you need help.", good: false, skill: "polite", fixIt: "he-she-s" },
          ],
        },
      ],
    },
  ],
};
