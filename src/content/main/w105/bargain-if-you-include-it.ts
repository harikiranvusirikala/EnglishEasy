import type { Lesson } from "../../types";

/** Week 105, Day 2 (CURRICULUM §6): conditional offers — If you include the installation, I'll take it today. I can pay 45,000 if you deliver it free. */
export const day: Lesson = {
  id: "bargain-if-you-include-it",
  kind: "lesson",
  title: { en: "If You Include It, I'll Take It", te: "ఇది కలిపితే తీసుకుంటాను" },
  subtitle: "offers with if: something for something",
  summary: {
    en: "Make offers with if: If you include the installation, I'll take it today. I can pay 45,000 if you deliver it free.",
    te: "if తో బేరం పెట్టండి: If you include the installation, I'll take it today. I can pay 45,000 if you deliver it free.",
  },
  seo: {
    title: "Making Offers With If in English for Telugu Speakers",
    description:
      "Bargain with if: If you include the installation, I'll take it today. Buy an AC with a fair deal. Simple lessons for Telugu speakers.",
  },
  pattern: [
    { text: "If you include", role: "action" },
    { text: "the installation,", role: "what" },
    { text: "I'll take it", role: "action" },
    { text: "today.", role: "when" },
  ],
  core: [
    { en: "If you include the stand, I'll take it.", te: "stand కూడా కలిపితే తీసుకుంటాను.", extra: ["will"] },
    { en: "If you include the installation, I'll take it today.", te: "installation కూడా కలిపితే ఈ రోజే తీసుకుంటాను.", extra: ["installing"] },
    { en: "I can pay 45,000 if you deliver it free.", te: "ఫ్రీగా ఇంటికి పంపిస్తే 45,000 ఇవ్వగలను.", extra: ["will"] },
    { en: "Will you add a stabilizer if I buy it today?", te: "ఈ రోజే కొంటే stabilizer కూడా ఇస్తారా?", extra: ["bought"] },
    { en: "If you add free delivery, we have a deal.", te: "ఫ్రీ డెలివరీ కలిపితే, బేరం కుదిరినట్టే.", extra: ["having"] },
    { en: "I'll pay the full amount today if you install it by Friday.", te: "శుక్రవారం లోపు బిగిస్తే, మొత్తం డబ్బు ఈ రోజే కట్టేస్తాను.", extra: ["will"] },
    { en: "If the price comes down a little, I'll buy two.", te: "ధర కొంచెం తగ్గితే, రెండు తీసుకుంటాను.", extra: ["come"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Think of one thing you want to buy. Say your offer aloud once: If you include …, I'll take it.",
    te: "మీరు కొనాలనుకుంటున్న ఒక వస్తువు గురించి ఆలోచించండి. If you include …, I'll take it అని మీ offer ఒకసారి గట్టిగా చెప్పి చూడండి.",
  },
  words: [
    { en: "installation", te: "బిగించడం, installation" },
    { en: "stabilizer", te: "stabilizer, వోల్టేజ్ కాపాడే పరికరం" },
    { en: "free delivery", te: "ఫ్రీగా ఇంటికి పంపడం" },
    { en: "include", te: "కలిపి ఇవ్వడం, అందులోనే చేర్చడం" },
    { en: "it's a deal", te: "బేరం కుదిరింది, సరే" },
  ],
  grammar: ["conditionals", "will", "can-could"],
  topics: ["shopping", "money", "technology"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "Something for something", te: "ఒకటి ఇస్తే, ఒకటి" },
      body: {
        en: "Make your offer with if: they give a little more, and you agree to buy. After if, use the present. In the other half, use I'll.",
        te: "if తో బేరం పెట్టండి: వాళ్ళు కొంచెం ఎక్కువ ఇస్తే, మీరు కొంటారు. if తర్వాత present; రెండో భాగంలో I'll.",
      },
      bridge: {
        te: ["installation కూడా", "కలిపితే", "ఈ రోజే", "తీసుకుంటాను"],
        en: [
          { text: "If you include", role: "action" },
          { text: "the installation,", role: "what" },
          { text: "I'll take it", role: "action" },
          { text: "today.", role: "when" },
        ],
      },
      examples: [
        { en: "If you include the stand, I'll take it.", te: "stand కూడా కలిపితే తీసుకుంటాను." },
        { en: "If you include the installation, I'll take it today.", te: "installation కూడా కలిపితే ఈ రోజే తీసుకుంటాను." },
        { en: "I can pay 45,000 if you deliver it free.", te: "ఫ్రీగా ఇంటికి పంపిస్తే 45,000 ఇవ్వగలను." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "Four ways to make an offer", te: "offer పెట్టడానికి నాలుగు మార్గాలు" },
      items: [
        {
          form: "If you …, I'll …",
          useFor: { en: "You agree to buy when they give something more.", te: "వాళ్ళు ఇంకొకటి ఇస్తే మీరు కొంటారు." },
          example: { en: "If you include the installation, I'll take it today.", te: "installation కూడా కలిపితే ఈ రోజే తీసుకుంటాను." },
        },
        {
          form: "I can pay … if you …",
          useFor: { en: "Name your amount, with a condition.", te: "మీరు ఇవ్వగలిగే డబ్బు చెప్పి, ఒక షరతు పెట్టండి." },
          example: { en: "I can pay 45,000 if you deliver it free.", te: "ఫ్రీగా ఇంటికి పంపిస్తే 45,000 ఇవ్వగలను." },
        },
        {
          form: "Will you … if I …?",
          useFor: { en: "Ask what they can add if you buy.", te: "మీరు కొంటే వాళ్ళు ఏం కలుపుతారో అడగండి." },
          example: { en: "Will you add a stabilizer if I buy it today?", te: "ఈ రోజే కొంటే stabilizer కూడా ఇస్తారా?" },
        },
        {
          form: "It's a deal.",
          useFor: { en: "Say yes to the final offer.", te: "చివరి offer కి సరే అనండి." },
          example: { en: "If you add free delivery, we have a deal.", te: "ఫ్రీ డెలివరీ కలిపితే, బేరం కుదిరినట్టే." },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "state-ing",
      wrong: "I am wanting the one and a half ton AC.",
      right: "I want the one and a half ton AC.",
      why: {
        en: "Want is a wish, not an action going on, so it never takes -ing; Telugu కావాలనుకుంటున్నాను pulls people towards it.",
        te: "want అనేది కోరిక, జరుగుతున్న పని కాదు, అందుకే -ing రాదు; తెలుగులో 'కావాలనుకుంటున్నాను' వల్ల -ing పెట్టేస్తాం.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      wrong: "If you will include the stand, I'll take it.",
      right: "If you include the stand, I'll take it.",
      why: {
        en: "After if, English uses the present even for the future; will comes only in the other half.",
        te: "if తర్వాత రాబోయే పనికి కూడా present వాడాలి; will రెండో భాగంలో మాత్రమే వస్తుంది.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "The seller won't reduce the price. You will buy today if the installation is free. What do you say?",
        te: "షాపువాళ్ళు ధర తగ్గించట్లేదు. installation ఫ్రీ అయితే మీరు ఈ రోజే కొంటారు. ఏం అంటారు?",
      },
      options: [
        "If you include the installation, I'll buy it today.",
        "Include the installation, otherwise I'm going.",
        "If you include the installation, I buy it tomorrow only.",
      ],
      answer: 0,
      why: {
        en: "An offer with if and I'll sounds fair; a threat sounds rude, and a future plan needs I'll.",
        te: "if, I'll తో పెట్టే offer న్యాయంగా అనిపిస్తుంది; బెదిరిస్తే మొరటుగా ఉంటుంది, రాబోయే పనికి I'll కావాలి.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "I can pay 45,000 if you ___ it free.",
      te: "ఫ్రీగా ఇంటికి పంపిస్తే 45,000 ఇవ్వగలను.",
      options: ["deliver", "will deliver", "delivering"],
      answer: 0,
      why: {
        en: "After if, use the present even for a future plan; Telugu పంపిస్తే has no will in it either.",
        te: "if తర్వాత రాబోయే పనికి కూడా present వాడాలి; తెలుగు 'పంపిస్తే' లో కూడా will లేదు.",
      },
    },
    {
      id: "p3",
      type: "choose",
      fixIt: "state-ing",
      prompt: {
        en: "The seller agrees to free delivery and installation. Say yes to the offer.",
        te: "ఫ్రీ డెలివరీకి, installation కి షాపువాళ్ళు ఒప్పుకున్నారు. ఆ offer కి సరే అనండి.",
      },
      options: ["Great, then we have a deal.", "Great, then we are having a deal.", "Great, then deal is done."],
      answer: 0,
      why: {
        en: "Have here means you hold an agreement, a state, so no -ing; deal also needs a or the.",
        te: "ఇక్కడ have అంటే ఒప్పందం ఉంది అని, అది ఒక స్థితి, అందుకే -ing రాదు; deal ముందు a లేదా the కూడా కావాలి.",
      },
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "article",
      sentence: "If you add free stand, I'll take it today.",
      wrongIndex: 3,
      fix: "If you add a free stand, I'll take it today.",
      why: {
        en: "One stand is one thing you can count, so it needs a; Telugu has no word like a.",
        te: "stand ఒకటి, లెక్కపెట్టగలిగే వస్తువు, అందుకే ముందు a కావాలి; తెలుగులో a లాంటి పదం లేదు.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      situation: {
        en: "The AC is 42,000. You will pay that if they install it free. Make your offer.",
        te: "ఏసీ 42,000. ఫ్రీగా బిగిస్తే మీరు అంత ఇస్తారు. మీ offer చెప్పండి.",
      },
      expected: ["If you install it free, I'll pay 42,000.", "I'll pay 42,000 if you install it free.", "If you include the installation, I'll take it."],
      options: ["If you install it free, I'll pay 42,000.", "If you will install it free, I'll pay 42,000.", "Install it free, or I won't pay 42,000."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "article",
      situation: {
        en: "Ask the seller if they will add a stand when you buy today.",
        te: "ఈ రోజే కొంటే stand కూడా ఇస్తారా అని షాపువాళ్ళని అడగండి.",
      },
      expected: ["Will you add a stand if I buy it today?", "Will you include a stand if I buy it today?", "Can you add a stand if I buy it today?"],
      options: ["Will you add a stand if I buy it today?", "Will you add stand if I buy it today?", "Will you add a stand if I will buy it today?"],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "An AC for the summer", te: "ఎండాకాలానికి ఏసీ" },
    scene: {
      en: "Summer is coming, and you want an air conditioner. Kavitha works at Vijaya Electronics in Guntur.",
      te: "ఎండాకాలం వస్తోంది, మీకు ఏసీ కావాలి. గుంటూరులో విజయ ఎలక్ట్రానిక్స్‌లో కవిత గారు పనిచేస్తారు.",
    },
    partner: { en: "Kavitha (at an electronics shop)", te: "కవిత (ఎలక్ట్రానిక్స్ షాపులో)" },
    skills: [
      { id: "offer", label: { en: "Offers with if", te: "if తో offer పెట్టడం" } },
      { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Good afternoon! This one and a half ton AC is 42,000 rupees, with a five-year warranty.",
        te: "గుడ్ ఆఫ్టర్‌నూన్! ఈ ఒకటిన్నర టన్ ఏసీ 42,000 రూపాయలు, ఐదేళ్ళ warranty తో.",
        hint: { en: "Say you like it, and ask if the price covers installation.", te: "నచ్చిందని చెప్పి, ధరలో installation కలిసి ఉందా అని అడగండి." },
        replies: [
          { say: "I like it. Does the price include installation?", good: true, skill: "offer" },
          { say: "I like it. The price is including installation?", good: false, skill: "offer", fixIt: "state-ing" },
        ],
      },
      {
        partner: "No, installation is 1,500 extra. The stand is 800.",
        te: "లేదండీ, installation కి 1,500 వేరే. stand కి 800.",
        hint: { en: "Offer to buy today if she adds the installation for free.", te: "installation ఫ్రీగా కలిపితే ఈ రోజే కొంటానని offer పెట్టండి." },
        replies: [
          { say: "If you include the installation, I'll buy it today.", good: true, skill: "offer" },
          { say: "If you will include the installation, I'll buy it today.", good: false, skill: "offer" },
        ],
      },
      {
        partner: "I can include the installation. But the stand is still 800.",
        te: "installation కలపగలను. కానీ stand కి మాత్రం 800.",
        hint: { en: "Offer the full price if she also adds the stand and delivery.", te: "stand, డెలివరీ కూడా కలిపితే పూర్తి ధర ఇస్తానని చెప్పండి." },
        replies: [
          { say: "I can pay 42,000 if you add the stand and free delivery.", good: true, skill: "offer" },
          {
            say: "Come on, a stand is nothing. Just give it free.",
            good: false,
            skill: "polite",
            react: { en: "It's not nothing; it costs us money. But let me ask my manager.", te: "ఊరికే కాదండీ, దానికి మాకు ఖర్చవుతుంది. సరే, మా manager ని అడుగుతాను." },
          },
        ],
      },
      {
        partner: "My manager agrees: the stand, delivery and installation, all free.",
        te: "మా manager ఒప్పుకున్నారు: stand, డెలివరీ, installation అన్నీ ఫ్రీ.",
        hint: { en: "Accept the offer, thank her, and ask when they can fit it.", te: "offer కి ఒప్పుకుని, థాంక్స్ చెప్పి, ఎప్పుడు బిగిస్తారో అడగండి." },
        replies: [
          { say: "Great, it's a deal. Thank you! When can you install it?", good: true, skill: "polite" },
          { say: "Great, it's a deal. Thank you! When you can install it?", good: false, skill: "polite", fixIt: "question" },
        ],
      },
    ],
  },
};
