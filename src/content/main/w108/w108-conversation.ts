import type { ConversationDay } from "../../types";

/** Week 108, Day 6 (CURRICULUM §6): Conversation Day — friends look back on a function where the caterer came late, and guessing why a parcel never arrived. */
export const day: ConversationDay = {
  id: "w108-conversation",
  kind: "conversation",
  title: { en: "The Late Caterer", te: "ఆలస్యంగా వచ్చిన క్యాటరర్" },
  summary: {
    en: "Use the whole week: look back on a function where the food came late, say what you should have done, and guess why a parcel never came.",
    te: "ఈ వారం నేర్చుకున్నదంతా వాడండి: భోజనం ఆలస్యంగా వచ్చిన ఫంక్షన్ గురించి మాట్లాడండి, ఏం చేయాల్సిందో చెప్పండి, పార్సెల్ ఎందుకు రాలేదో ఊహించండి.",
  },
  topics: ["food", "people", "neighbours"],
  dialogue: {
    id: "d1",
    type: "dialogue",
    title: { en: "After the housewarming", te: "గృహప్రవేశం తర్వాత" },
    lines: [
      { speaker: { en: "Geetha", te: "గీత" }, voice: "a", en: "Venkat, the housewarming was lovely, but the food came very late.", te: "వెంకట్ గారూ, గృహప్రవేశం చాలా బాగా జరిగింది, కానీ భోజనం బాగా ఆలస్యంగా వచ్చింది." },
      { speaker: { en: "Venkat", te: "వెంకట్" }, voice: "b", en: "Yes, almost two hours late! I should have called the caterer in the morning.", te: "అవును, దాదాపు రెండు గంటలు ఆలస్యం! పొద్దున్నే క్యాటరర్‌కి ఫోన్ చేయాల్సింది." },
      { speaker: { en: "Geetha", te: "గీత" }, voice: "a", en: "Did they give a reason?", te: "వాళ్ళు ఏదైనా కారణం చెప్పారా?" },
      { speaker: { en: "Venkat", te: "వెంకట్" }, voice: "b", en: "They said their van broke down. But they could have called me.", te: "వాళ్ళ వ్యాన్ పాడైపోయిందని చెప్పారు. కానీ నాకు ఫోన్ చేసుండొచ్చు కదా." },
      { speaker: { en: "Geetha", te: "గీత" }, voice: "a", en: "True. The guests must have been very hungry.", te: "నిజమే. అతిథులకి బాగా ఆకలి వేసుంటుంది." },
      { speaker: { en: "Venkat", te: "వెంకట్" }, voice: "b", en: "They were! Some guests left before lunch. I felt so bad.", te: "అవును! కొంతమంది అతిథులు భోజనం చేయకుండానే వెళ్ళిపోయారు. నాకు చాలా బాధగా అనిపించింది." },
      { speaker: { en: "Geetha", te: "గీత" }, voice: "a", en: "Don't be so hard on yourself. It wasn't your fault.", te: "మిమ్మల్ని మీరు అంతగా నిందించుకోకండి. అది మీ తప్పు కాదు." },
      { speaker: { en: "Venkat", te: "వెంకట్" }, voice: "b", en: "Maybe, but I should have kept some snacks ready.", te: "కావచ్చు, కానీ కొన్ని snacks రెడీగా పెట్టాల్సింది." },
      { speaker: { en: "Geetha", te: "గీత" }, voice: "a", en: "Next time, try the caterer in our colony. He's always on time.", te: "వచ్చేసారి మన కాలనీలోని క్యాటరర్‌ని పిలవండి. ఆయన ఎప్పుడూ టైమ్‌కే వస్తారు." },
      { speaker: { en: "Venkat", te: "వెంకట్" }, voice: "b", en: "Good idea. And next time, I'll pay only after the food arrives!", te: "మంచి ఆలోచన. ఇంకా, వచ్చేసారి భోజనం వచ్చాకే డబ్బులు ఇస్తాను!" },
    ],
    questions: [
      {
        prompt: { en: "What are they talking about?", te: "వీళ్ళు దేని గురించి మాట్లాడుతున్నారు?" },
        options: ["A function where the food came late", "A wedding they could not go to", "A new restaurant in town"],
        answer: 0,
      },
      {
        prompt: { en: "How late was the food?", te: "భోజనం ఎంత ఆలస్యంగా వచ్చింది?" },
        options: ["Almost two hours", "Half an hour", "A whole day"],
        answer: 0,
      },
      {
        prompt: { en: "Why was the caterer late?", te: "క్యాటరర్ ఎందుకు ఆలస్యంగా వచ్చారు?" },
        options: ["Their van broke down", "They forgot the date", "It rained heavily"],
        answer: 0,
      },
      {
        prompt: { en: "What will Venkat do next time?", te: "వచ్చేసారి వెంకట్ గారు ఏం చేస్తారు?" },
        options: ["Pay only after the food arrives", "Cook all the food himself", "Invite fewer guests"],
        answer: 0,
      },
    ],
  },
  situations: [
    {
      id: "s1",
      type: "situation",
      fixIt: "negative-answer",
      situation: {
        en: "A friend asks: You didn't eat at the function, did you? You didn't eat there.",
        te: "ఒక స్నేహితులు You didn't eat at the function, did you? అని అడిగారు. మీరు అక్కడ తినలేదు.",
      },
      expected: ["No, I didn't. The food came very late.", "No, I didn't.", "No, I didn't eat there."],
      options: ["No, I didn't. The food came very late.", "Yes, I didn't. The food came very late.", "No, I don't. The food came very late."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "he-she-s",
      situation: {
        en: "Your neighbour asks when the delivery man comes to your street. Say he usually comes before noon.",
        te: "డెలివరీ ఆయన మీ వీధికి ఎప్పుడు వస్తారని పక్కింటివారు అడిగారు. మామూలుగా మధ్యాహ్నానికి ముందే వస్తారని చెప్పండి.",
      },
      expected: ["He usually comes before noon.", "He usually comes in the morning.", "He comes before twelve."],
      options: ["He usually comes before noon.", "He usually come before noon.", "He is usually coming before noon."],
      answer: 0,
    },
    {
      id: "s3",
      type: "situation",
      fixIt: "article",
      situation: {
        en: "You paid online for a parcel that never came. Tell a friend you should have chosen cash on delivery.",
        te: "ఒక పార్సెల్‌కి online లో డబ్బులు కట్టారు, అది రాలేదు. cash on delivery ఎంచుకోవాల్సిందని స్నేహితులకి చెప్పండి.",
      },
      expected: ["I should have chosen cash on delivery.", "I should have paid cash on delivery.", "I shouldn't have paid online."],
      options: ["I should have chosen cash on delivery.", "I should have choose cash on delivery.", "I should have chosen the cash on the delivery."],
      answer: 0,
    },
  ],
  roleplays: [
    {
      id: "r1",
      type: "roleplay",
      title: { en: "The morning after the party", te: "పార్టీ తర్వాతి రోజు" },
      scene: {
        en: "Last night you had a small party for colony friends, and the food came late. Today your friend Geetha calls.",
        te: "నిన్న రాత్రి కాలనీ స్నేహితులకి చిన్న పార్టీ ఇచ్చారు, భోజనం ఆలస్యంగా వచ్చింది. ఈ రోజు మీ స్నేహితురాలు గీత గారు ఫోన్ చేశారు.",
      },
      partner: { en: "Geetha (a friend)", te: "గీత (స్నేహితురాలు)" },
      skills: [
        { id: "regret", label: { en: "Saying should have", te: "should have తో చెప్పడం" } },
        { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
      ],
      turns: [
        {
          partner: "Hello! Thank you for last night's party. Everyone enjoyed it.",
          te: "హలో! నిన్న రాత్రి పార్టీకి థాంక్స్. అందరూ చాలా సంతోషించారు.",
          hint: { en: "Thank her for coming, and say sorry the food was late.", te: "వచ్చినందుకు థాంక్స్ చెప్పి, భోజనం ఆలస్యమైనందుకు సారీ చెప్పండి." },
          replies: [
            { say: "Thank you for coming. I'm sorry the food was so late.", good: true, skill: "polite" },
            { say: "Thanks you for coming. Sorry the food was so late.", good: false, skill: "polite" },
          ],
        },
        {
          partner: "Don't worry. What happened to the caterer?",
          te: "పర్వాలేదండీ. క్యాటరర్‌కి ఏమైంది?",
          hint: { en: "Say their van broke down, and that you should have called them earlier.", te: "వాళ్ళ వ్యాన్ పాడైందని, మీరు ముందే ఫోన్ చేయాల్సిందని చెప్పండి." },
          replies: [
            { say: "Their van broke down. I should have called them in the morning.", good: true, skill: "regret" },
            { say: "Their van broke down. I should have call them in the morning.", good: false, skill: "regret" },
          ],
        },
        {
          partner: "Well, they could have told you too.",
          te: "అయినా, వాళ్ళు కూడా మీకు చెప్పుండొచ్చు కదా.",
          hint: { en: "Agree, and say the guests were very hungry.", te: "ఒప్పుకుని, అతిథులకి బాగా ఆకలి వేసిందని చెప్పండి." },
          replies: [
            { say: "That's true. The guests were very hungry.", good: true, skill: "regret" },
            { say: "That's true. The guests was very hungry.", good: false, skill: "regret", fixIt: "be" },
          ],
        },
        {
          partner: "Only a little! And the biryani was excellent.",
          te: "కొంచెమే! పైగా బిర్యానీ అద్భుతంగా ఉంది.",
          hint: { en: "Agree, and say what you will do next time.", te: "ఒప్పుకుని, వచ్చేసారి ఏం చేస్తారో చెప్పండి." },
          replies: [
            { say: "Yes. Next time, I'll book the caterer from our colony.", good: true, skill: "regret" },
            {
              say: "Yes, but those caterers are useless people.",
              good: false,
              skill: "polite",
              react: { en: "Come on, it was just one bad day for them.", te: "అలా అనకండి, వాళ్ళకి అదొక్క రోజు కలిసి రాలేదంతే." },
            },
          ],
        },
        {
          partner: "Good idea. Get some rest today. Bye!",
          te: "మంచి ఆలోచన. ఈ రోజు కొంచెం విశ్రాంతి తీసుకోండి. బై!",
          hint: { en: "Thank her, and say you will see her on Sunday.", te: "థాంక్స్ చెప్పి, ఆదివారం కలుద్దామని చెప్పండి." },
          replies: [
            { say: "Thank you, Geetha. See you on Sunday. Bye!", good: true, skill: "polite" },
            { say: "Thank you, Geetha. See you in Sunday. Bye!", good: false, skill: "polite", fixIt: "preposition" },
          ],
        },
      ],
    },
    {
      id: "r2",
      type: "roleplay",
      title: { en: "The parcel that never came", te: "రాని పార్సెల్" },
      scene: {
        en: "Your parcel was due yesterday, but it never came. Your neighbour Narayana sees you at the gate.",
        te: "మీ పార్సెల్ నిన్న రావాలి, కానీ రాలేదు. పక్కింటి నారాయణ గారు మిమ్మల్ని గేట్ దగ్గర చూశారు.",
      },
      partner: { en: "Narayana (a neighbour)", te: "నారాయణ (పక్కింటివారు)" },
      voice: "b",
      skills: [
        { id: "guess", label: { en: "Guessing what happened", te: "ఏం జరిగిందో ఊహించడం" } },
        { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
      ],
      turns: [
        {
          partner: "Good morning! You look worried. Is everything okay?",
          te: "గుడ్ మార్నింగ్! కంగారుగా కనిపిస్తున్నారు. అంతా బాగానే ఉందా?",
          hint: { en: "Greet him, and say your parcel didn't come yesterday.", te: "నమస్కారం చెప్పి, మీ పార్సెల్ నిన్న రాలేదని చెప్పండి." },
          replies: [
            { say: "Good morning. My parcel didn't come yesterday.", good: true, skill: "guess" },
            { say: "Good morning. My parcel didn't came yesterday.", good: false, skill: "guess" },
          ],
        },
        {
          partner: "Oh! The delivery man might have come when you were out.",
          te: "ఓ! మీరు బయటికి వెళ్ళినప్పుడు డెలివరీ ఆయన వచ్చుండొచ్చు.",
          hint: { en: "Say no, you were at home all day.", te: "లేదు, మీరు రోజంతా ఇంట్లోనే ఉన్నారని చెప్పండి." },
          replies: [
            { say: "No, I was at home all day.", good: true, skill: "guess" },
            { say: "No, I was at the home all day.", good: false, skill: "guess", fixIt: "article" },
          ],
        },
        {
          partner: "Then he could have gone to the wrong house. The numbers here are confusing.",
          te: "అయితే ఆయన వేరే ఇంటికి వెళ్ళుండొచ్చు. ఇక్కడ ఇంటి నంబర్లు గందరగోళంగా ఉంటాయి.",
          hint: { en: "Agree, and say you should have written a landmark in the address.", te: "ఒప్పుకుని, అడ్రస్‌లో ఒక గుర్తు రాయాల్సిందని చెప్పండి." },
          replies: [
            { say: "That's possible. I should have written a landmark in the address.", good: true, skill: "guess" },
            { say: "That's possible. I should have wrote a landmark in the address.", good: false, skill: "guess" },
          ],
        },
        {
          partner: "Did you check the message on your phone?",
          te: "మీ ఫోన్‌లో మెసేజ్ చూశారా?",
          hint: { en: "Say it says delivered, and ask him what you should do now.", te: "delivered అని ఉందని చెప్పి, ఇప్పుడు ఏం చేయాలో ఆయన్ని అడగండి." },
          replies: [
            { say: "It says delivered. What should I do now?", good: true, skill: "guess" },
            { say: "It says delivered. What I should do now?", good: false, skill: "guess", fixIt: "question" },
          ],
        },
        {
          partner: "Call customer care. They must have a record of it.",
          te: "customer care కి ఫోన్ చేయండి. వాళ్ళ దగ్గర దాని వివరాలు ఉండే ఉంటాయి.",
          hint: { en: "Thank him, and say you will call them now.", te: "ఆయనకి థాంక్స్ చెప్పి, ఇప్పుడే ఫోన్ చేస్తానని చెప్పండి." },
          replies: [
            { say: "Thank you. I'll call them right away.", good: true, skill: "polite" },
            {
              say: "Customer care never helps. It's a waste of time.",
              good: false,
              skill: "polite",
              react: { en: "Try once. They usually help if you are polite.", te: "ఒకసారి ప్రయత్నించండి. మర్యాదగా అడిగితే మామూలుగా సాయం చేస్తారు." },
            },
          ],
        },
      ],
    },
  ],
};
