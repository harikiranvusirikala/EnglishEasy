import type { ConversationDay } from "../../types";

/** Week 107, Day 6 (CURRICULUM §6): Conversation Day — the annual general meeting: speaking up about the budget at the colony AGM; bargaining with a caterer for the colony's annual day. */
export const day: ConversationDay = {
  id: "w107-conversation",
  kind: "conversation",
  title: { en: "The Annual General Meeting", te: "వార్షిక సమావేశం" },
  summary: {
    en: "Use everything from Weeks 95 to 106: speak up about the budget at the colony's annual meeting, and bargain with a caterer for the annual day.",
    te: "95 నుంచి 106 వారాల్లో నేర్చుకున్నదంతా వాడండి: కాలనీ వార్షిక సమావేశంలో బడ్జెట్ గురించి ధైర్యంగా మాట్లాడండి, వార్షికోత్సవం కోసం క్యాటరర్‌తో బేరం ఆడండి.",
  },
  topics: ["neighbours", "money", "food"],
  dialogue: {
    id: "d1",
    type: "dialogue",
    title: { en: "A question about the budget", te: "బడ్జెట్ గురించి ఒక ప్రశ్న" },
    lines: [
      { speaker: { en: "Anitha", te: "అనిత" }, voice: "a", en: "Good evening, everyone. Welcome to our annual general meeting. Let's start with the budget.", te: "అందరికీ నమస్కారం. మన వార్షిక సమావేశానికి స్వాగతం. బడ్జెట్‌తో మొదలుపెడదాం." },
      { speaker: { en: "Joseph", te: "జోసెఫ్" }, voice: "b", en: "Thank you. May I ask a question about the garden expenses?", te: "థాంక్యూ. గార్డెన్ ఖర్చుల గురించి ఒక ప్రశ్న అడగొచ్చా?" },
      { speaker: { en: "Anitha", te: "అనిత" }, voice: "a", en: "Of course, Joseph. Please go ahead.", te: "తప్పకుండా, జోసెఫ్ గారూ. అడగండి." },
      { speaker: { en: "Joseph", te: "జోసెఫ్" }, voice: "b", en: "Last year we spent fifty thousand on the garden. This year it's ninety thousand. Why?", te: "పోయిన ఏడాది గార్డెన్ మీద యాభై వేలు ఖర్చు పెట్టాం. ఈ ఏడాది తొంభై వేలు. ఎందుకు?" },
      { speaker: { en: "Anitha", te: "అనిత" }, voice: "a", en: "New plants and a water pump were bought, and the fence was repaired.", te: "కొత్త మొక్కలు, ఒక వాటర్ పంప్ కొన్నాం, ఫెన్సింగ్ కూడా రిపేర్ చేయించాం." },
      { speaker: { en: "Joseph", te: "జోసెఫ్" }, voice: "b", en: "I see. However, the street lights on Lane Two have been off since July.", te: "అర్థమైంది. కానీ రెండో లైన్‌లో వీధి దీపాలు జూలై నుంచి వెలగట్లేదు." },
      { speaker: { en: "Anitha", te: "అనిత" }, voice: "a", en: "That's true. What do you suggest?", te: "నిజమే. మీ సూచన ఏంటి?" },
      { speaker: { en: "Joseph", te: "జోసెఫ్" }, voice: "b", en: "In my view, we should cut the garden budget a little and fix the lights first.", te: "నా ఉద్దేశంలో, గార్డెన్ బడ్జెట్ కొంచెం తగ్గించి, ముందు లైట్లు బాగుచేయించాలి." },
      { speaker: { en: "Anitha", te: "అనిత" }, voice: "a", en: "That sounds fair. Let's take a vote. Those who agree, please raise your hands.", te: "న్యాయంగానే ఉంది. ఓటింగ్ పెడదాం. ఒప్పుకునేవాళ్ళు చేతులు ఎత్తండి." },
      { speaker: { en: "Joseph", te: "జోసెఫ్" }, voice: "b", en: "Thank you, everyone. I'm glad the lights will be fixed before Diwali.", te: "అందరికీ థాంక్స్. దీపావళి లోపే లైట్లు బాగవుతాయని సంతోషంగా ఉంది." },
    ],
    questions: [
      {
        prompt: { en: "Where are they?", te: "వీళ్ళు ఎక్కడ ఉన్నారు?" },
        options: ["At the colony's annual meeting", "At a bank", "In a garden shop"],
        answer: 0,
      },
      {
        prompt: { en: "Why did the garden cost more this year?", te: "ఈ ఏడాది గార్డెన్ ఖర్చు ఎందుకు పెరిగింది?" },
        options: ["New plants and a pump were bought.", "The gardener's pay went up.", "The garden was made bigger."],
        answer: 0,
      },
      {
        prompt: { en: "What problem does Joseph raise?", te: "జోసెఫ్ గారు ఏ సమస్య లేవనెత్తారు?" },
        options: ["The street lights on Lane Two are off.", "The water pump is broken.", "The fence is too low."],
        answer: 0,
      },
      {
        prompt: { en: "How do they decide?", te: "వాళ్ళు ఎలా నిర్ణయిస్తారు?" },
        options: ["By a vote", "By asking the corporator", "At the next meeting"],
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
        en: "At the meeting, you want to know when the lift will be repaired. Ask the secretary politely.",
        te: "లిఫ్ట్ ఎప్పుడు రిపేర్ చేస్తారో మీకు తెలుసుకోవాలని ఉంది. మీటింగ్‌లో సెక్రటరీ గారిని మర్యాదగా అడగండి.",
      },
      expected: ["Could you tell us when the lift will be repaired?", "When will the lift be repaired?", "May I ask when the lift will be fixed?"],
      options: ["Could you tell us when the lift will be repaired?", "Could you tell us when will the lift be repaired?", "When the lift will be repaired?"],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "duration",
      situation: {
        en: "A new resident asks how long you have lived in the colony. You moved here in two thousand eight.",
        te: "ఈ కాలనీలో ఎప్పటి నుంచి ఉంటున్నారని కొత్తగా వచ్చినవాళ్ళు అడుగుతున్నారు. మీరు 2008 లో ఇక్కడికి వచ్చారు.",
      },
      expected: ["I've lived here since two thousand eight.", "I have lived in this colony since two thousand eight.", "Since two thousand eight."],
      options: ["I've lived here since two thousand eight.", "I am living here since two thousand eight.", "I live here since two thousand eight."],
      answer: 0,
    },
    {
      id: "s3",
      type: "situation",
      fixIt: "plural",
      situation: {
        en: "The caterer asks how many food packets you need for the volunteers. You need two hundred.",
        te: "వాలంటీర్ల కోసం ఎన్ని ఫుడ్ ప్యాకెట్లు కావాలని క్యాటరర్ గారు అడుగుతున్నారు. మీకు రెండు వందలు కావాలి.",
      },
      expected: ["We need two hundred packets.", "Two hundred packets, please.", "We need two hundred food packets."],
      options: ["We need two hundred packets.", "We need two hundred packet.", "We need two hundreds packets."],
      answer: 0,
    },
  ],
  roleplays: [
    {
      id: "r1",
      type: "roleplay",
      title: { en: "Speaking up about the budget", te: "బడ్జెట్ గురించి ధైర్యంగా మాట్లాడటం" },
      scene: {
        en: "At the colony AGM, the treasurer, Padma, has just read out the new budget. You feel the maintenance increase is too big.",
        te: "కాలనీ వార్షిక సమావేశంలో కోశాధికారి పద్మ గారు కొత్త బడ్జెట్ చదివి వినిపించారు. మెయింటెనెన్స్ పెంపు మరీ ఎక్కువని మీకు అనిపిస్తోంది.",
      },
      partner: { en: "Padma (the treasurer)", te: "పద్మ (కోశాధికారి)" },
      skills: [
        { id: "speak", label: { en: "Speaking up", te: "ధైర్యంగా మాట్లాడటం" } },
        { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
      ],
      turns: [
        {
          partner: "So, that's the budget. Maintenance will go up to 2,000 a month. Any questions?",
          te: "ఇదీ బడ్జెట్. మెయింటెనెన్స్ నెలకి 2,000 అవుతుంది. ఏమైనా ప్రశ్నలు ఉన్నాయా?",
          hint: { en: "Ask politely if you may say something about the increase.", te: "పెంపు గురించి ఒక మాట చెప్పొచ్చా అని మర్యాదగా అడగండి." },
          replies: [
            { say: "May I say something about the increase, please?", good: true, skill: "speak" },
            { say: "Excuse me, I have a question about the increase.", good: true, skill: "speak" },
            {
              say: "Wait, wait. This is too much. Who decided this?",
              good: false,
              skill: "polite",
              react: { en: "Please, let's discuss it calmly. Go ahead.", te: "ప్లీజ్, ప్రశాంతంగా మాట్లాడుకుందాం. చెప్పండి." },
            },
          ],
        },
        {
          partner: "Of course. Please go ahead.",
          te: "తప్పకుండా. చెప్పండి.",
          hint: { en: "Give your view: the jump is too big. Add a reason.", te: "మీ అభిప్రాయం చెప్పండి: పెంపు మరీ ఎక్కువ. కారణం కూడా చెప్పండి." },
          replies: [
            { say: "In my view, it's too big a jump, because many members live on a pension.", good: true, skill: "speak" },
            { say: "In my view, it too big a jump, because many members live on a pension.", good: false, skill: "speak", fixIt: "be" },
          ],
        },
        {
          partner: "But costs have gone up. The watchman's pay and the electricity bill are higher.",
          te: "కానీ ఖర్చులు పెరిగాయి. వాచ్‌మన్ జీతం, కరెంట్ బిల్లు రెండూ ఎక్కువయ్యాయి.",
          hint: { en: "Accept her point, and suggest a smaller increase.", te: "ఆవిడ మాట ఒప్పుకుని, ఇంకా తక్కువ పెంపు సూచించండి." },
          replies: [
            { say: "I understand. However, could we agree on 1,700 for now?", good: true, skill: "speak" },
            { say: "That's true. What if we raise it to 1,700 this year and review it later?", good: true, skill: "speak" },
            { say: "I am understanding. However, could we agree on 1,700 for now?", good: false, skill: "speak", fixIt: "state-ing" },
          ],
        },
        {
          partner: "That's reasonable. Let's put it to a vote.",
          te: "అది సమంజసంగానే ఉంది. ఓటింగ్ పెడదాం.",
          hint: { en: "Thank her for listening.", te: "విన్నందుకు ఆవిడకి థాంక్స్ చెప్పండి." },
          replies: [
            { say: "Thank you for listening, Padma. That's fair to everyone.", good: true, skill: "polite" },
            {
              say: "Finally! You should have listened earlier.",
              good: false,
              skill: "polite",
              react: { en: "We're all trying our best. Let's vote now.", te: "మనందరం మనకి చేతనైనంత చేస్తున్నాం. ఇప్పుడు ఓటింగ్ పెడదాం." },
            },
          ],
        },
      ],
    },
    {
      id: "r2",
      type: "roleplay",
      title: { en: "Bargaining with the caterer", te: "క్యాటరర్‌తో బేరం" },
      scene: {
        en: "The colony's annual day is next month, with lunch for two hundred people. You meet the caterer, Narayana, to agree a price.",
        te: "వచ్చే నెల కాలనీ వార్షికోత్సవం, రెండు వందల మందికి భోజనం. ధర మాట్లాడటానికి క్యాటరర్ నారాయణ గారిని కలిశారు.",
      },
      partner: { en: "Narayana (a caterer)", te: "నారాయణ (క్యాటరర్)" },
      voice: "b",
      skills: [
        { id: "price", label: { en: "Agreeing a price", te: "ధర కుదుర్చుకోవడం" } },
        { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
      ],
      turns: [
        {
          partner: "Namaskaram! For two hundred people, my price is 250 rupees a plate.",
          te: "నమస్కారం! రెండు వందల మందికి, ప్లేట్‌కి 250 రూపాయలు.",
          hint: { en: "Thank him, and say it's more than you expected.", te: "థాంక్స్ చెప్పి, మీరు అనుకున్నదానికంటే ఎక్కువని చెప్పండి." },
          replies: [
            { say: "Thank you. That's more than we expected for a simple lunch.", good: true, skill: "price" },
            { say: "Thank you. That's more than we expected for simple lunch.", good: false, skill: "price", fixIt: "article" },
          ],
        },
        {
          partner: "It's a full meal, with two sweets. What's your budget?",
          te: "పూర్తి భోజనం, రెండు స్వీట్లతో. మీ బడ్జెట్ ఎంత?",
          hint: { en: "Make a counter-offer: 200 a plate, if he includes both sweets.", te: "మీ ధర చెప్పండి: రెండు స్వీట్లు కలిపితే ప్లేట్‌కి 200." },
          replies: [
            { say: "We could pay 200 a plate if you include both sweets.", good: true, skill: "price" },
            { say: "We could pay 200 a plate if you will include both sweets.", good: false, skill: "price" },
          ],
        },
        {
          partner: "200 is too low. I can't budge from 230.",
          te: "200 మరీ తక్కువ. 230 కంటే ఒక్క రూపాయి కూడా తగ్గించలేను.",
          hint: { en: "Suggest meeting in the middle at 215, and offer to pay half in advance.", te: "215 దగ్గర మధ్యలో కుదుర్చుకుందామని, సగం ముందే ఇస్తామని చెప్పండి." },
          replies: [
            { say: "Let's meet in the middle at 215. We'll pay half in advance.", good: true, skill: "price" },
            {
              say: "230? That's daylight robbery!",
              good: false,
              skill: "polite",
              react: { en: "Robbery? Please, my cooks need fair pay too.", te: "దోపిడీనా? అలా అనకండి, నా దగ్గర వంటవాళ్ళకి కూడా న్యాయమైన జీతం ఇవ్వాలి కదా." },
            },
          ],
        },
        {
          partner: "All right, 215. I'll need the final number of guests by Friday.",
          te: "సరే, 215. శుక్రవారం లోగా ఎంత మంది వస్తారో కచ్చితంగా చెప్పాలి.",
          hint: { en: "Agree, and promise to send the number by Friday.", te: "ఒప్పుకుని, శుక్రవారం లోగా సంఖ్య పంపిస్తానని మాట ఇవ్వండి." },
          replies: [
            { say: "Done. I'll send you the final number by Friday.", good: true, skill: "price" },
            { say: "Done. I'll revert back with the final number by Friday.", good: false, skill: "price", fixIt: "indian-english" },
          ],
        },
        {
          partner: "Very good. Thank you for the order!",
          te: "చాలా మంచిది. ఆర్డర్ ఇచ్చినందుకు థాంక్స్!",
          hint: { en: "Thank him, and say goodbye politely.", te: "థాంక్స్ చెప్పి, మర్యాదగా బై చెప్పండి." },
          replies: [
            { say: "Thank you. We're all looking forward to your food!", good: true, skill: "polite" },
            { say: "Thanks you. We're all looking forward to your food!", good: false, skill: "polite" },
          ],
        },
      ],
    },
  ],
};
