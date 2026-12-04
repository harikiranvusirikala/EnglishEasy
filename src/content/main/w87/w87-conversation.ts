import type { ConversationDay } from "../../types";

/** Week 87, Day 6 (CURRICULUM §6): Conversation Day — a name correction at the ward secretariat, and a courier call about a parcel sent to the wrong address. */
export const day: ConversationDay = {
  id: "w87-conversation",
  kind: "conversation",
  title: { en: "Where Is My Certificate?", te: "నా సర్టిఫికెట్ ఎక్కడ?" },
  summary: {
    en: "Use the whole week: follow up a name correction at the ward secretariat, and sort out a parcel that went to the wrong address.",
    te: "ఈ వారం నేర్చుకున్నదంతా వాడండి: వార్డ్ సచివాలయంలో పేరు సవరణ గురించి ఫాలో అప్ చేయండి, తప్పు అడ్రస్‌కి వెళ్ళిన పార్సెల్ సంగతి చూడండి.",
  },
  topics: ["offices", "neighbours", "phone"],
  dialogue: {
    id: "d1",
    type: "dialogue",
    title: { en: "Two neighbours at the secretariat", te: "సచివాలయంలో ఇద్దరు పక్కింటివాళ్ళు" },
    lines: [
      { speaker: { en: "Geetha", te: "గీత" }, voice: "a", en: "Hello, Rahim! What brings you to the secretariat today?", te: "హలో, రహీమ్ గారూ! ఈ రోజు సచివాలయానికి ఏం పని మీద వచ్చారు?" },
      { speaker: { en: "Rahim", te: "రహీమ్" }, voice: "b", en: "I applied for my birth certificate a month ago. It hasn't been issued yet.", te: "నెల క్రితం నా బర్త్ సర్టిఫికెట్‌కి అప్లై చేశాను. ఇంకా ఇవ్వలేదు." },
      { speaker: { en: "Geetha", te: "గీత" }, voice: "a", en: "A month? Was your application accepted?", te: "నెలా? మీ అప్లికేషన్ తీసుకున్నారా?" },
      { speaker: { en: "Rahim", te: "రహీమ్" }, voice: "b", en: "Yes, it was accepted on the third. I was told it would take two weeks.", te: "అవును, మూడో తేదీన తీసుకున్నారు. రెండు వారాలు పడుతుందని చెప్పారు." },
      { speaker: { en: "Geetha", te: "గీత" }, voice: "a", en: "Has it been sent to the officer for signing?", te: "సంతకం కోసం ఆఫీసర్ గారికి పంపించారా?" },
      { speaker: { en: "Rahim", te: "రహీమ్" }, voice: "b", en: "They say it's being checked. My name was spelt wrong in the old records.", te: "ఇంకా చెక్ చేస్తున్నారట. పాత రికార్డుల్లో నా పేరు తప్పుగా రాశారు." },
      { speaker: { en: "Geetha", te: "గీత" }, voice: "a", en: "Oh, that happens. My ration card had the same problem.", te: "అయ్యో, అలా జరుగుతుంటుంది. నా రేషన్ కార్డుకి కూడా ఇదే సమస్య వచ్చింది." },
      { speaker: { en: "Rahim", te: "రహీమ్" }, voice: "b", en: "Really? How long did it take to fix?", te: "అవునా? సరిచేయడానికి ఎంత కాలం పట్టింది?" },
      { speaker: { en: "Geetha", te: "గీత" }, voice: "a", en: "About ten days. The name was corrected, and the new card was sent by post.", te: "పది రోజులు పట్టింది. పేరు సరిచేశారు, కొత్త కార్డు పోస్ట్‌లో పంపించారు." },
      { speaker: { en: "Rahim", te: "రహీమ్" }, voice: "b", en: "That's good news. I'll ask the clerk when mine will be ready.", te: "మంచి వార్త. నాది ఎప్పుడు రెడీ అవుతుందో క్లర్క్ గారిని అడుగుతాను." },
    ],
    questions: [
      {
        prompt: { en: "Where are they?", te: "వీళ్ళు ఎక్కడ ఉన్నారు?" },
        options: ["At the ward secretariat", "At the bank", "At the post office"],
        answer: 0,
      },
      {
        prompt: { en: "What is Rahim waiting for?", te: "రహీమ్ గారు దేని కోసం ఎదురుచూస్తున్నారు?" },
        options: ["His birth certificate", "His ration card", "A parcel from the post office"],
        answer: 0,
      },
      {
        prompt: { en: "Why is it taking so long?", te: "ఇంత ఆలస్యం ఎందుకు అవుతోంది?" },
        options: ["His name was spelt wrong in the old records.", "The officer is on leave.", "His photo was missing."],
        answer: 0,
      },
      {
        prompt: { en: "How was Geetha's new card sent?", te: "గీత గారి కొత్త కార్డు ఎలా పంపించారు?" },
        options: ["By post", "By courier", "By email"],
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
        en: "The clerk at the secretariat asks why you have come. You want to check on your name correction.",
        te: "ఎందుకు వచ్చారని సచివాలయంలో క్లర్క్ గారు అడిగారు. మీ పేరు సవరణ ఎంతవరకు వచ్చిందో తెలుసుకోవాలి.",
      },
      expected: ["I've come about my name correction.", "I'd like to know about my name correction.", "I'm here to check on my name correction."],
      options: ["I've come about my name correction.", "I've come about name correction.", "I've came about my name correction."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "be",
      situation: {
        en: "Your neighbour asks if the new water pipes are finished. Workers are still putting them in.",
        te: "కొత్త నీటి పైపుల పని అయిపోయిందా అని పక్కింటివారు అడిగారు. పనివాళ్ళు ఇంకా వేస్తున్నారు.",
      },
      expected: ["No, they're still being laid.", "Not yet. They're still being laid.", "No, the work is still going on."],
      options: ["No, they're still being laid.", "No, they still being laid.", "No, they're still laying."],
      answer: 0,
    },
    {
      id: "s3",
      type: "situation",
      fixIt: "he-she-s",
      situation: {
        en: "A friend asks when the courier comes to your street. The delivery person, a woman, usually comes after lunch.",
        te: "మీ వీధికి courier ఎప్పుడు వస్తారని మీ స్నేహితులు ఒకరు అడిగారు. డెలివరీ చేసే ఆవిడ మామూలుగా భోజనం తర్వాత వస్తారు.",
      },
      expected: ["She usually comes after lunch.", "The delivery person usually comes after lunch.", "Usually after lunch."],
      options: ["She usually comes after lunch.", "She usually come after lunch.", "She is usually coming after lunch."],
      answer: 0,
    },
  ],
  roleplays: [
    {
      id: "r1",
      type: "roleplay",
      title: { en: "A name correction", te: "పేరు సవరణ" },
      scene: {
        en: "Three weeks ago, you applied to correct the spelling of your name. You go to the ward secretariat to ask about it.",
        te: "మూడు వారాల క్రితం మీ పేరు స్పెల్లింగ్ సరిచేయమని అప్లై చేశారు. దాని గురించి అడగడానికి వార్డ్ సచివాలయానికి వెళ్ళారు.",
      },
      partner: { en: "Raju (secretariat staff)", te: "రాజు (సచివాలయ సిబ్బంది)" },
      voice: "b",
      skills: [
        { id: "passive", label: { en: "Asking what has been done", te: "ఏ పని అయిందో అడగడం" } },
        { id: "polite", label: { en: "Firm but polite", te: "గట్టిగా, మర్యాదగా" } },
      ],
      turns: [
        {
          partner: "Good morning. How can I help you today?",
          te: "గుడ్ మార్నింగ్. చెప్పండి, ఈ రోజు ఏం కావాలి?",
          hint: { en: "Greet him, and say what you applied for and when.", te: "పలకరించి, దేనికి, ఎప్పుడు అప్లై చేశారో చెప్పండి." },
          replies: [
            { say: "Good morning. I applied for a name correction three weeks ago.", good: true, skill: "passive" },
            { say: "Good morning. I applied for name correction three weeks ago.", good: false, skill: "passive", fixIt: "article" },
          ],
        },
        {
          partner: "Let me check. Were you given an acknowledgement slip?",
          te: "చూస్తాను. మీకు acknowledgement slip ఇచ్చారా?",
          hint: { en: "Say yes, hand it over, and say the date it was given.", te: "ఇచ్చారని చెప్పి, అది అందించి, ఏ తేదీన ఇచ్చారో చెప్పండి." },
          replies: [
            { say: "Yes, here it is. It was given on the tenth.", good: true, skill: "passive" },
            { say: "Yes, here it is. It has been given on the tenth.", good: false, skill: "passive" },
          ],
        },
        {
          partner: "Thank you. Your application has been approved, but it hasn't been signed yet.",
          te: "థాంక్యూ. మీ అప్లికేషన్ approve అయింది, కానీ ఇంకా సంతకం కాలేదు.",
          hint: { en: "Ask politely on which day it will be signed.", te: "ఏ రోజు సంతకం చేస్తారో మర్యాదగా అడగండి." },
          replies: [
            { say: "Could you tell me when it will be signed?", good: true, skill: "passive" },
            { say: "When will it be signed, please?", good: true, skill: "passive" },
            { say: "Could you tell me when will it be signed?", good: false, skill: "passive", fixIt: "question" },
          ],
        },
        {
          partner: "The officer is on leave this week. It will be signed next Monday.",
          te: "ఈ వారం ఆఫీసర్ గారు సెలవులో ఉన్నారు. వచ్చే సోమవారం సంతకం చేస్తారు.",
          hint: { en: "Say why you need it soon, and ask if it can be done earlier.", te: "మీకు త్వరగా ఎందుకు కావాలో చెప్పి, ముందే చేయొచ్చా అని అడగండి." },
          replies: [
            { say: "I need it for my pension papers. Could it be signed earlier, please?", good: true, skill: "polite" },
            {
              say: "On leave again? Nobody works in this office!",
              good: false,
              skill: "polite",
              react: { en: "Please don't say that. We're doing our best.", te: "అలా అనకండి అండీ. మా వంతు ప్రయత్నం చేస్తున్నాం." },
            },
          ],
        },
        {
          partner: "I'll ask the deputy officer today. You'll get an SMS when it's signed.",
          te: "ఈ రోజే డిప్యూటీ ఆఫీసర్ గారిని అడుగుతాను. సంతకం అయ్యాక మీకు SMS వస్తుంది.",
          hint: { en: "Thank him warmly, and say goodbye.", te: "మనస్ఫూర్తిగా థాంక్స్ చెప్పి, వెళ్ళొస్తానని చెప్పండి." },
          replies: [
            { say: "Thank you so much. I'll wait for the SMS.", good: true, skill: "polite" },
            { say: "Thank you so much. I'll be waiting the SMS.", good: false, skill: "polite" },
          ],
        },
      ],
    },
    {
      id: "r2",
      type: "roleplay",
      title: { en: "A parcel at the wrong address", te: "తప్పు అడ్రస్‌కి వెళ్ళిన పార్సెల్" },
      scene: {
        en: "You are waiting for a parcel. Your phone rings. It is the courier company.",
        te: "మీరు ఒక పార్సెల్ కోసం ఎదురుచూస్తున్నారు. ఫోన్ మోగింది. courier కంపెనీ నుంచి.",
      },
      partner: { en: "Grace (courier customer care)", te: "గ్రేస్ (courier కస్టమర్ కేర్)" },
      skills: [
        { id: "passive", label: { en: "was sent, will be delivered", te: "పంపారు, ఇస్తారు: was sent, will be delivered" } },
        { id: "polite", label: { en: "Staying calm", te: "ప్రశాంతంగా మాట్లాడటం" } },
      ],
      turns: [
        {
          partner: "Hello, this is Grace from Swift Courier. Am I speaking to Kiran?",
          te: "హలో, నేను Swift Courier నుంచి గ్రేస్. కిరణ్ గారేనా?",
          hint: { en: "Say yes, and ask what the call is about.", te: "అవును అని చెప్పి, ఏ విషయం గురించో అడగండి." },
          replies: [
            { say: "Yes, speaking. What is it about?", good: true, skill: "polite" },
            { say: "Yes, myself Kiran. What is it about?", good: false, skill: "polite", fixIt: "indian-english" },
          ],
        },
        {
          partner: "I'm sorry. Your parcel was sent to the wrong address by mistake.",
          te: "సారీ అండీ. పొరపాటున మీ పార్సెల్ వేరే అడ్రస్‌కి పంపించారు.",
          hint: { en: "Ask where it is now.", te: "అది ఇప్పుడు ఎక్కడుందో అడగండి." },
          replies: [
            { say: "Oh no! Where has it been sent?", good: true, skill: "passive" },
            { say: "Oh no! Where is it now?", good: true, skill: "polite" },
            { say: "Oh no! Where it has been sent?", good: false, skill: "passive" },
          ],
        },
        {
          partner: "It was delivered to the next building. It will be picked up today.",
          te: "పక్క బిల్డింగ్‌లో డెలివరీ చేశారు. ఈ రోజే తిరిగి తీసుకుంటారు.",
          hint: { en: "Ask when it will reach you.", te: "అది మీ దగ్గరికి ఎప్పుడు వస్తుందో అడగండి." },
          replies: [
            { say: "When will it be delivered to me?", good: true, skill: "passive" },
            { say: "Will it be delivered today?", good: true, skill: "passive" },
            {
              say: "Your delivery people are so careless!",
              good: false,
              skill: "polite",
              react: { en: "I'm really sorry. It won't happen again.", te: "నిజంగా సారీ అండీ. మళ్ళీ ఇలా జరగదు." },
            },
          ],
        },
        {
          partner: "It will be delivered to you by six this evening.",
          te: "ఈ రోజు సాయంత్రం ఆరింటిలోపు మీకు డెలివరీ చేస్తారు.",
          hint: { en: "Say you will be at home, and ask for a call before they come.", te: "ఇంట్లోనే ఉంటానని చెప్పి, వచ్చే ముందు ఫోన్ చేయమని అడగండి." },
          replies: [
            { say: "I'll be at home. Please ask them to call before coming.", good: true, skill: "polite" },
            { say: "I'll be in home. Please ask them to call before coming.", good: false, skill: "polite", fixIt: "preposition" },
          ],
        },
        {
          partner: "Of course. Once again, sorry for the trouble.",
          te: "తప్పకుండా. మళ్ళీ ఒకసారి, ఇబ్బందికి సారీ.",
          hint: { en: "Accept her apology kindly, and say goodbye.", te: "ఆవిడ సారీని మర్యాదగా ఒప్పుకుని, బై చెప్పండి." },
          replies: [
            { say: "That's all right. Thank you for letting me know.", good: true, skill: "polite" },
            { say: "That's all right. Thank you for let me know.", good: false, skill: "polite" },
          ],
        },
      ],
    },
  ],
};
