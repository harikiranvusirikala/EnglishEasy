import type { ConversationDay } from "../../types";

/** Week 112, Day 6 (CURRICULUM §6): Conversation Day — photos from a housewarming: choosing prints with the photographer, and showing trip photos on a video call. */
export const day: ConversationDay = {
  id: "w112-conversation",
  kind: "conversation",
  title: { en: "Photos from the Function", te: "ఫంక్షన్ ఫోటోలు" },
  summary: {
    en: "Use the whole week: talk about photos from a housewarming, choose prints with the photographer, and describe your trip photos on a video call.",
    te: "ఈ వారం నేర్చుకున్నదంతా వాడండి: గృహప్రవేశం ఫోటోల గురించి మాట్లాడండి, ఫోటోగ్రాఫర్‌తో ప్రింట్లు ఎంచుకోండి, వీడియో కాల్‌లో మీ ట్రిప్ ఫోటోల గురించి చెప్పండి.",
  },
  topics: ["people", "festivals", "technology"],
  dialogue: {
    id: "d1",
    type: "dialogue",
    title: { en: "Looking at the function photos", te: "ఫంక్షన్ ఫోటోలు చూస్తూ" },
    lines: [
      { speaker: { en: "Swapna", te: "స్వప్న" }, voice: "a", en: "Krishna, look! The photographer has sent the photos from Rani's housewarming.", te: "కృష్ణ గారూ, చూడండి! రాణి గారి గృహప్రవేశం ఫోటోలు ఫోటోగ్రాఫర్ పంపించారు." },
      { speaker: { en: "Krishna", te: "కృష్ణ" }, voice: "b", en: "Let me see. There are so many people in this one!", te: "చూడనివ్వండి. దీంట్లో ఎంత మంది ఉన్నారో!" },
      { speaker: { en: "Swapna", te: "స్వప్న" }, voice: "a", en: "Yes, everyone is standing in front of the new house.", te: "అవును, అందరూ కొత్త ఇంటి ముందు నిలబడి ఉన్నారు." },
      { speaker: { en: "Krishna", te: "కృష్ణ" }, voice: "b", en: "Who's the man on the left? He's holding a coconut.", te: "ఎడమ వైపు ఉన్నాయన ఎవరు? కొబ్బరికాయ పట్టుకుని ఉన్నారు." },
      { speaker: { en: "Swapna", te: "స్వప్న" }, voice: "a", en: "That must be the priest. He's wearing a white dhoti.", te: "ఆయన పూజారి గారు అయ్యుంటారు. తెల్ల పంచె కట్టుకున్నారు." },
      { speaker: { en: "Krishna", te: "కృష్ణ" }, voice: "b", en: "And in this one, it's still dark. It must be very early morning.", te: "ఇందులో ఇంకా చీకటిగానే ఉంది. బాగా పొద్దున్నే అయ్యుంటుంది." },
      { speaker: { en: "Swapna", te: "స్వప్న" }, voice: "a", en: "Yes, the pooja started at five. I was half asleep!", te: "అవును, పూజ ఐదింటికే మొదలైంది. నాకు సగం నిద్రే!" },
      { speaker: { en: "Krishna", te: "కృష్ణ" }, voice: "b", en: "Ha! Here, you're laughing with Rani in the kitchen.", te: "హహ! ఇక్కడ మీరు వంటింట్లో రాణి గారితో కలిసి నవ్వుతున్నారు." },
      { speaker: { en: "Swapna", te: "స్వప్న" }, voice: "a", en: "That's my favourite. It was taken when the milk boiled over.", te: "అదే నాకు బాగా నచ్చింది. పాలు పొంగినప్పుడు తీశారు." },
      { speaker: { en: "Krishna", te: "కృష్ణ" }, voice: "b", en: "Lovely! Let's ask the photographer for prints of these two.", te: "బాగుంది! ఈ రెండిటి ప్రింట్లు ఇవ్వమని ఫోటోగ్రాఫర్‌ని అడుగుదాం." },
    ],
    questions: [
      {
        prompt: { en: "What are they talking about?", te: "వీళ్ళు దేని గురించి మాట్లాడుకుంటున్నారు?" },
        options: ["Photos from a housewarming", "Plans for a wedding", "A trip to the beach"],
        answer: 0,
      },
      {
        prompt: { en: "Who do they think the man with the coconut is?", te: "కొబ్బరికాయ పట్టుకున్నాయన ఎవరని వాళ్ళు అనుకుంటున్నారు?" },
        options: ["The priest", "Rani's brother", "The photographer"],
        answer: 0,
      },
      {
        prompt: { en: "What time did the pooja start?", te: "పూజ ఎన్నింటికి మొదలైంది?" },
        options: ["At five", "At seven", "At nine"],
        answer: 0,
      },
      {
        prompt: { en: "When was Swapna's favourite photo taken?", te: "స్వప్న గారికి బాగా నచ్చిన ఫోటో ఎప్పుడు తీశారు?" },
        options: ["When the milk boiled over", "When the pooja started", "When the guests were leaving"],
        answer: 0,
      },
    ],
  },
  situations: [
    {
      id: "s1",
      type: "situation",
      fixIt: "question",
      situation: {
        en: "You want to know when the photographer will send the prints. Ask him.",
        te: "ఫోటోగ్రాఫర్ ప్రింట్లు ఎప్పుడు పంపిస్తారో మీకు తెలియాలి. ఆయన్ని అడగండి.",
      },
      expected: ["When will you send the prints?", "When will the prints be ready?", "When can I get the prints?"],
      options: ["When will you send the prints?", "When you will send the prints?", "When you send the prints?"],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "plural",
      situation: {
        en: "Tell the photographer you want five copies of this group photo.",
        te: "ఈ గ్రూప్ ఫోటో ఐదు కాపీలు కావాలని ఫోటోగ్రాఫర్‌కి చెప్పండి.",
      },
      expected: ["I'd like five copies of this group photo.", "Five copies of this one, please.", "Please give me five copies of this photo."],
      options: ["I'd like five copies of this group photo.", "I'd like five copy of this group photo.", "I'd like five copies of this group photos."],
      answer: 0,
    },
    {
      id: "s3",
      type: "situation",
      fixIt: "negative-answer",
      situation: {
        en: "Your cousin asks on a video call: You didn't go to Araku, did you? You went there last month.",
        te: "వీడియో కాల్‌లో మీ కజిన్ You didn't go to Araku, did you? అని అడిగారు. మీరు పోయిన నెల అక్కడికి వెళ్ళారు.",
      },
      expected: ["Yes, I did. I went last month.", "Yes, I did.", "Yes, I went there last month."],
      options: ["Yes, I did. I went last month.", "No, I did. I went last month.", "Yes, I didn't. I went last month."],
      answer: 0,
    },
  ],
  roleplays: [
    {
      id: "r1",
      type: "roleplay",
      title: { en: "Choosing prints with the photographer", te: "ఫోటోగ్రాఫర్‌తో ప్రింట్లు ఎంచుకోవడం" },
      scene: {
        en: "After your friend's housewarming, you go to Rahim's photo studio to choose some prints.",
        te: "మీ స్నేహితుల గృహప్రవేశం తర్వాత, కొన్ని ప్రింట్లు ఎంచుకోవడానికి రహీమ్ గారి ఫోటో స్టూడియోకి వెళ్ళారు.",
      },
      partner: { en: "Rahim (the photographer)", te: "రహీమ్ (ఫోటోగ్రాఫర్)" },
      voice: "b",
      skills: [
        { id: "photos", label: { en: "Talking about photos", te: "ఫోటోల గురించి మాట్లాడటం" } },
        { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
      ],
      turns: [
        {
          partner: "Good morning! Have you seen the photos I sent on WhatsApp?",
          te: "గుడ్ మార్నింగ్! నేను WhatsApp లో పంపిన ఫోటోలు చూశారా?",
          hint: { en: "Say yes, say something nice about them, and say you want to order prints.", te: "అవును అని, అవి బాగున్నాయని చెప్పి, ప్రింట్లు కావాలని చెప్పండి." },
          replies: [
            { say: "Yes, they're lovely. I'd like to order some prints.", good: true, skill: "photos" },
            { say: "Yes, they're lovely. I want to order some print.", good: false, skill: "photos", fixIt: "plural" },
          ],
        },
        {
          partner: "Sure. Which ones would you like?",
          te: "తప్పకుండా. ఏవి కావాలి?",
          hint: { en: "Choose the photo of everyone outside the new house.", te: "కొత్త ఇంటి బయట అందరూ ఉన్న ఫోటో ఎంచుకోండి." },
          replies: [
            { say: "The group photo in front of the house, please.", good: true, skill: "photos" },
            { say: "The group photo in front of house, please.", good: false, skill: "photos", fixIt: "article" },
          ],
        },
        {
          partner: "Good choice. Everyone is smiling in that one. Any others?",
          te: "మంచి ఎంపిక. అందులో అందరూ నవ్వుతున్నారు. ఇంకేమైనా?",
          hint: { en: "Choose one more photo from the kitchen, and mention a small problem with it politely.", te: "వంటింట్లో తీసిన ఇంకో ఫోటో ఎంచుకుని, దాంట్లో ఉన్న చిన్న లోపాన్ని మర్యాదగా చెప్పండి." },
          replies: [
            { say: "The one in the kitchen too. But it looks a bit blurry.", good: true, skill: "photos" },
            {
              say: "The kitchen one. But your photos are so blurry!",
              good: false,
              skill: "polite",
              react: { en: "Only that one is blurry. I'll fix it as much as I can.", te: "అదొక్కటే మసకగా ఉంది. వీలైనంత సరిచేస్తాను." },
            },
          ],
        },
        {
          partner: "No problem, I can make it sharper. When do you need them?",
          te: "పర్వాలేదు, దాన్ని ఇంకా స్పష్టంగా చేయగలను. మీకు ఎప్పటికి కావాలి?",
          hint: { en: "Ask politely if they can be ready by Saturday.", te: "శనివారానికి రెడీ అవుతాయా అని మర్యాదగా అడగండి." },
          replies: [
            { say: "Could they be ready by Saturday?", good: true, skill: "polite" },
            { say: "They can be ready by Saturday?", good: false, skill: "polite", fixIt: "question" },
          ],
        },
        {
          partner: "Yes, by Saturday evening. That's 400 rupees for both.",
          te: "అవును, శనివారం సాయంత్రానికి. రెండిటికీ 400 రూపాయలు.",
          hint: { en: "Agree, thank him, and say when you will come.", te: "ఒప్పుకుని, థాంక్స్ చెప్పి, ఎప్పుడు వస్తారో చెప్పండి." },
          replies: [
            { say: "That's fine. Thank you, I'll come on Saturday evening.", good: true, skill: "polite" },
            { say: "That's fine. Thank you, I'll come at Saturday evening.", good: false, skill: "polite", fixIt: "preposition" },
          ],
        },
      ],
    },
    {
      id: "r2",
      type: "roleplay",
      title: { en: "Trip photos on a video call", te: "వీడియో కాల్‌లో ట్రిప్ ఫోటోలు" },
      scene: {
        en: "You have just come back from a trip to Araku. On a video call, you are showing your photos to your cousin Radha in Hyderabad.",
        te: "మీరు ఇప్పుడే అరకు ట్రిప్ నుంచి వచ్చారు. హైదరాబాద్‌లో ఉండే మీ కజిన్ రాధ గారికి వీడియో కాల్‌లో మీ ఫోటోలు చూపిస్తున్నారు.",
      },
      partner: { en: "Radha (your cousin)", te: "రాధ (మీ కజిన్)" },
      skills: [
        { id: "photos", label: { en: "Describing photos", te: "ఫోటోల గురించి చెప్పడం" } },
        { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
      ],
      turns: [
        {
          partner: "Hi! So, how was Araku? Show me some photos!",
          te: "హాయ్! అరకు ఎలా ఉంది? కొన్ని ఫోటోలు చూపించండి!",
          hint: { en: "Greet her, and say where the first photo was taken: the coffee gardens.", te: "పలకరించి, మొదటి ఫోటో ఎక్కడ తీశారో చెప్పండి: కాఫీ తోటల్లో." },
          replies: [
            { say: "Hi! This first one was taken in the coffee gardens.", good: true, skill: "photos" },
            { say: "Hi! This first one taken in the coffee gardens.", good: false, skill: "photos", fixIt: "be" },
          ],
        },
        {
          partner: "So green! And who's the lady in the red saree?",
          te: "ఎంత పచ్చగా ఉందో! ఎర్ర చీరలో ఉన్నావిడ ఎవరు?",
          hint: { en: "Make a strong guess about who she is, and give a reason.", te: "ఆవిడ ఎవరో బలంగా ఊహించి, కారణం చెప్పండి." },
          replies: [
            { say: "That must be Usha. She was wearing red that day.", good: true, skill: "photos" },
            { say: "That can be Usha. She was wearing red that day.", good: false, skill: "photos" },
          ],
        },
        {
          partner: "Ah, yes. And in this one, what are all those people doing?",
          te: "ఆ, అవును. ఇందులో వాళ్ళంతా ఏం చేస్తున్నారు?",
          hint: { en: "Say they are doing the Dhimsa dance in a circle, and that you joined in too.", te: "వాళ్ళు గుండ్రంగా ధింసా నృత్యం చేస్తున్నారని, మీరూ కలిసి ఆడారని చెప్పండి." },
          replies: [
            { say: "They're doing the Dhimsa dance in a circle. I joined in too!", good: true, skill: "photos" },
            { say: "They doing the Dhimsa dance in a circle. I joined in too!", good: false, skill: "photos", fixIt: "be" },
          ],
        },
        {
          partner: "That looks like so much fun! I wish I had come with you.",
          te: "చాలా సరదాగా ఉన్నట్టుంది! నేనూ మీతో వచ్చుంటే బాగుండేది.",
          hint: { en: "Say kindly that she should come with you next time.", te: "వచ్చేసారి మీతో రమ్మని ఆవిడకి ప్రేమగా చెప్పండి." },
          replies: [
            { say: "You must come next time. We'll go together!", good: true, skill: "polite" },
            {
              say: "Well, you always say you're too busy.",
              good: false,
              skill: "polite",
              react: { en: "That's true. I'll make time next year, I promise.", te: "నిజమే. వచ్చే ఏడాది టైమ్ చేసుకుంటాను, మాట ఇస్తున్నాను." },
            },
          ],
        },
        {
          partner: "Okay! My tea is getting cold. Send me these photos, will you?",
          te: "సరే! నా టీ చల్లారిపోతోంది. ఈ ఫోటోలు నాకు పంపిస్తారా?",
          hint: { en: "Say yes, say when you will send them, and say goodbye.", te: "అలాగే అని, ఎప్పుడు పంపిస్తారో చెప్పి, బై చెప్పండి." },
          replies: [
            { say: "Sure, I'll send them tonight. Bye, take care!", good: true, skill: "polite" },
            { say: "Sure, I'll sending them tonight. Bye, take care!", good: false, skill: "polite" },
          ],
        },
      ],
    },
  ],
};
