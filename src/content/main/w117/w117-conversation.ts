import type { ConversationDay } from "../../types";

/** Week 117, Day 6 (CURRICULUM §6): Conversation Day — a storytelling evening at the library: friends take turns telling folk tales, and a proverb from a film. */
export const day: ConversationDay = {
  id: "w117-conversation",
  kind: "conversation",
  title: { en: "A Storytelling Evening", te: "కథల సాయంత్రం" },
  summary: {
    en: "Use the whole week: take turns telling folk tales at a library evening. Then explain a proverb from a film.",
    te: "ఈ వారం నేర్చుకున్నదంతా వాడండి: లైబ్రరీలో కథల సాయంత్రంలో వంతులవారీగా జానపద కథలు చెప్పండి. తర్వాత సినిమాలో వచ్చిన ఒక సామెతని వివరించండి.",
  },
  topics: ["people", "feelings"],
  dialogue: {
    id: "d1",
    type: "dialogue",
    title: { en: "Two friends at the library's story evening", te: "లైబ్రరీ కథల సాయంత్రంలో ఇద్దరు స్నేహితులు" },
    lines: [
      { speaker: { en: "Salma", te: "సల్మా" }, voice: "a", en: "That was a lovely Tenali story, Venkat. Who told it to you?", te: "తెనాలి కథ చాలా బాగుంది, వెంకట్ గారూ. మీకు ఎవరు చెప్పారు?" },
      { speaker: { en: "Venkat", te: "వెంకట్" }, voice: "b", en: "My grandmother told it to me when I was small.", te: "నేను చిన్నప్పుడు మా నానమ్మ చెప్పారు." },
      { speaker: { en: "Salma", te: "సల్మా" }, voice: "a", en: "Now it's my turn. Have you heard the lion and the rabbit?", te: "ఇప్పుడు నా వంతు. సింహం, కుందేలు కథ విన్నారా?" },
      { speaker: { en: "Venkat", te: "వెంకట్" }, voice: "b", en: "Long ago, maybe. But I don't remember the end. Please tell it.", te: "ఎప్పుడో విన్నానేమో. కానీ ముగింపు గుర్తులేదు. చెప్పండి." },
      { speaker: { en: "Salma", te: "సల్మా" }, voice: "a", en: "Once upon a time, a cruel lion lived in a forest. Every day, he ate an animal.", te: "అనగనగా ఒక అడవిలో ఒక క్రూరమైన సింహం ఉండేది. రోజూ ఒక జంతువుని తినేది." },
      { speaker: { en: "Venkat", te: "వెంకట్" }, voice: "b", en: "Poor animals! What did they do?", te: "పాపం జంతువులు! అవి ఏం చేశాయి?" },
      { speaker: { en: "Salma", te: "సల్మా" }, voice: "a", en: "One day, a clever rabbit came late. He told the lion that another lion was in the forest.", te: "ఒక రోజు ఒక తెలివైన కుందేలు ఆలస్యంగా వచ్చింది. అడవిలో ఇంకో సింహం ఉందని సింహానికి చెప్పింది." },
      { speaker: { en: "Venkat", te: "వెంకట్" }, voice: "b", en: "Another lion? And the lion believed him?", te: "ఇంకో సింహమా? సింహం దాన్ని నమ్మేసిందా?" },
      { speaker: { en: "Salma", te: "సల్మా" }, voice: "a", en: "Yes! The rabbit took him to a deep well. The lion saw his own face in the water and jumped in.", te: "అవును! కుందేలు దాన్ని ఒక లోతైన బావి దగ్గరికి తీసుకెళ్ళింది. సింహం నీళ్ళలో తన ముఖమే చూసి, లోపలికి దూకేసింది." },
      { speaker: { en: "Venkat", te: "వెంకట్" }, voice: "b", en: "Ha! So the moral is: a clever mind is stronger than strong teeth!", te: "హహ! అంటే నీతి ఏంటంటే: బలమైన పళ్ళ కంటే తెలివైన బుర్రే బలమైనది!" },
    ],
    questions: [
      {
        prompt: { en: "What are Salma and Venkat doing?", te: "సల్మా, వెంకట్ గారు ఏం చేస్తున్నారు?" },
        options: ["Telling folk tales", "Reading the news", "Planning a trip"],
        answer: 0,
      },
      {
        prompt: { en: "Who told Venkat the Tenali story?", te: "వెంకట్ గారికి తెనాలి కథ ఎవరు చెప్పారు?" },
        options: ["His grandmother", "His teacher", "Salma"],
        answer: 0,
      },
      {
        prompt: { en: "What did the rabbit tell the lion?", te: "కుందేలు సింహానికి ఏం చెప్పింది?" },
        options: ["Another lion was in the forest.", "The other animals were coming late.", "The well had no water."],
        answer: 0,
      },
      {
        prompt: { en: "What did the lion do at the well?", te: "బావి దగ్గర సింహం ఏం చేసింది?" },
        options: ["He jumped in.", "He drank some water.", "He ran away."],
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
        en: "A friend asks how long you have known the Tenali stories. You first heard them as a child.",
        te: "తెనాలి కథలు మీకు ఎప్పటినుంచి తెలుసని ఒక స్నేహితులు అడిగారు. మీరు చిన్నప్పుడు మొదటిసారి విన్నారు.",
      },
      expected: ["I have known them since I was a child.", "I've known them since my childhood.", "Since I was a child."],
      options: ["I have known them since I was a child.", "I am knowing them since I was a child.", "I know them since I was a child."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "negative-answer",
      situation: {
        en: "Someone asks: You haven't heard of Paramanandayya's disciples, have you? You have heard of them.",
        te: "ఒకరు You haven't heard of Paramanandayya's disciples, have you? అని అడిగారు. మీరు వాళ్ళ గురించి విన్నారు.",
      },
      expected: ["Yes, I have. It's a funny story.", "Yes, I have.", "Yes, I've heard of them."],
      options: ["Yes, I have.", "No, I have.", "Yes, I haven't."],
      answer: 0,
    },
    {
      id: "s3",
      type: "situation",
      fixIt: "question",
      situation: {
        en: "In a film, a man said: The grass is always greener. Ask your friend what that means.",
        te: "ఒక సినిమాలో ఒకాయన The grass is always greener అన్నారు. దాని అర్థం ఏంటని మీ స్నేహితులని అడగండి.",
      },
      expected: ["What does that mean?", "What does that saying mean?", "What does it mean?"],
      options: ["What does that mean?", "What that means?", "What is that mean?"],
      answer: 0,
    },
  ],
  roleplays: [
    {
      id: "r1",
      type: "roleplay",
      title: { en: "Your turn to tell a tale", te: "కథ చెప్పే మీ వంతు" },
      scene: {
        en: "At the library's story evening, your friend Prasad has just finished his tale. Now it is your turn.",
        te: "లైబ్రరీ కథల సాయంత్రంలో మీ స్నేహితుడు ప్రసాద్ గారు ఇప్పుడే తన కథ ముగించారు. ఇప్పుడు మీ వంతు.",
      },
      partner: { en: "Prasad (a friend from the reading club)", te: "ప్రసాద్ (రీడింగ్ క్లబ్ స్నేహితుడు)" },
      voice: "b",
      skills: [
        { id: "tale", label: { en: "Telling a tale", te: "కథ చెప్పడం" } },
        { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
      ],
      turns: [
        {
          partner: "And that's the end of my story. Now it's your turn!",
          te: "అంతటితో నా కథ అయిపోయింది. ఇప్పుడు మీ వంతు!",
          hint: { en: "Praise his story, and say which tale you will tell.", te: "ఆయన కథని మెచ్చుకుని, మీరు ఏ కథ చెప్తారో చెప్పండి." },
          replies: [
            { say: "That was lovely. I'll tell you the story of the thirsty crow.", good: true, skill: "tale" },
            { say: "That was lovely. I'll tell you story of the thirsty crow.", good: false, skill: "tale", fixIt: "article" },
          ],
        },
        {
          partner: "Oh, I loved that one as a child. How does it start?",
          te: "ఓ, చిన్నప్పుడు ఆ కథ నాకు చాలా ఇష్టం. ఎలా మొదలవుతుంది?",
          hint: { en: "Open the tale the way storytellers do.", te: "కథ చెప్పేవాళ్ళ పద్ధతిలో కథ మొదలుపెట్టండి." },
          replies: [
            { say: "Once upon a time, on a very hot day, a crow was very thirsty.", good: true, skill: "tale" },
            { say: "Once upon a time, on a very hot day, a crow very thirsty.", good: false, skill: "tale", fixIt: "be" },
          ],
        },
        {
          partner: "And did he find any water?",
          te: "మరి దానికి నీళ్ళు దొరికాయా?",
          hint: { en: "Say he found a pot, but the water was very low.", te: "ఒక కుండ దొరికిందని, కానీ నీళ్ళు బాగా అడుగున ఉన్నాయని చెప్పండి." },
          replies: [
            { say: "He found a pot, but the water was right at the bottom.", good: true, skill: "tale" },
            { say: "He found a pot, but the waters were right at the bottom.", good: false, skill: "tale", fixIt: "plural" },
          ],
        },
        {
          partner: "So what did the clever crow do?",
          te: "మరి ఆ తెలివైన కాకి ఏం చేసింది?",
          hint: { en: "Say what he dropped into the pot, and what happened to the water.", te: "కుండలో ఏం వేసిందో, నీళ్ళకి ఏమైందో చెప్పండి." },
          replies: [
            { say: "He dropped small stones into the pot, and the water came up.", good: true, skill: "tale" },
            { say: "He dropped small stones into the pot, and the water come up.", good: false, skill: "tale" },
          ],
        },
        {
          partner: "Wonderful! And what's the moral?",
          te: "అద్భుతం! మరి నీతి ఏంటి?",
          hint: { en: "Give the lesson, then pass the turn to the next person.", te: "నీతి చెప్పి, తర్వాతి వాళ్ళకి వంతు ఇవ్వండి." },
          replies: [
            { say: "The moral is: where there's a will, there's a way. Who's next?", good: true, skill: "tale" },
            {
              say: "You know the moral already. Why are you asking me?",
              good: false,
              skill: "polite",
              react: { en: "I know, but the others want to hear it from you!", te: "నాకు తెలుసండీ, కానీ మిగతావాళ్ళు మీ నోటి నుంచి వినాలనుకుంటున్నారు!" },
            },
          ],
        },
      ],
    },
    {
      id: "r2",
      type: "roleplay",
      title: { en: "A proverb in a film", te: "సినిమాలో ఒక సామెత" },
      scene: {
        en: "You watched a Telugu film with English subtitles with your friend John, who grew up in Delhi. A proverb in it puzzled him.",
        te: "ఢిల్లీలో పెరిగిన మీ స్నేహితుడు జాన్ గారితో కలిసి ఇంగ్లీష్ subtitles ఉన్న తెలుగు సినిమా చూశారు. అందులో ఒక సామెత ఆయనకి అర్థం కాలేదు.",
      },
      partner: { en: "John (a friend from Delhi)", te: "జాన్ (ఢిల్లీ నుంచి వచ్చిన స్నేహితుడు)" },
      voice: "b",
      skills: [
        { id: "proverb", label: { en: "Explaining a proverb", te: "సామెతని వివరించడం" } },
        { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
      ],
      turns: [
        {
          partner: "That old man in the film said something about grapes. What was that?",
          te: "సినిమాలో ఆ పెద్దాయన ద్రాక్ష గురించి ఏదో అన్నారు. అదేంటి?",
          hint: { en: "Say it was a proverb, and give it in English words.", te: "అది ఒక సామెత అని చెప్పి, దాన్ని ఇంగ్లీష్ మాటల్లో చెప్పండి." },
          replies: [
            { say: "It was a proverb. We have a saying that grapes out of reach are sour.", good: true, skill: "proverb" },
            { say: "It was proverb. We have a saying that grapes out of reach are sour.", good: false, skill: "proverb", fixIt: "article" },
          ],
        },
        {
          partner: "Sour grapes? But why did he say that?",
          te: "పుల్లని ద్రాక్షా? కానీ ఆయన అలా ఎందుకు అన్నారు?",
          hint: { en: "Explain the meaning: what people do when they can't get something.", te: "అర్థం వివరించండి: ఏదైనా దొరకనప్పుడు మనుషులు ఏం చేస్తారో." },
          replies: [
            { say: "When people can't get something, they pretend they didn't want it.", good: true, skill: "proverb" },
            { say: "When people can't get something, they are pretending they didn't want it.", good: false, skill: "proverb", fixIt: "state-ing" },
          ],
        },
        {
          partner: "Oh! We say sour grapes in English too. It comes from an old fable about a fox.",
          te: "ఓ! ఇంగ్లీష్‌లో కూడా sour grapes అంటాం. అది నక్క గురించిన ఒక పాత కథ నుంచి వచ్చింది.",
          hint: { en: "Show surprise, and say the idea is the same in both.", te: "ఆశ్చర్యం చూపించి, రెండింట్లో భావం ఒకటే అని చెప్పండి." },
          replies: [
            { say: "Really? I didn't know that. So the idea is the same!", good: true, skill: "polite" },
            {
              say: "Really? But I'm sure our Telugu one is much older.",
              good: false,
              skill: "polite",
              react: { en: "Ha, maybe! Who knows? It's a good saying in both languages.", te: "హహ, అయ్యుండొచ్చు! ఎవరికి తెలుసు? రెండు భాషల్లోనూ మంచి సామెతే." },
            },
          ],
        },
        {
          partner: "Thanks! Now I understand that scene. Shall we watch the rest?",
          te: "థాంక్స్! ఇప్పుడు ఆ సీన్ అర్థమైంది. మిగతాది చూద్దామా?",
          hint: { en: "Agree, and offer to explain any other proverb in the film.", te: "సరే అని, సినిమాలో ఇంకేదైనా సామెత వస్తే వివరిస్తానని చెప్పండి." },
          replies: [
            { say: "Sure. Please ask me if you hear any other proverb.", good: true, skill: "polite" },
            { say: "Sure. Please ask me if you hear any other proverbs.", good: true, skill: "polite" },
            { say: "Sure. Please ask me if you will hear any other proverb.", good: false, skill: "polite" },
          ],
        },
      ],
    },
  ],
};
