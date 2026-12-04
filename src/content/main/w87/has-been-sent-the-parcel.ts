import type { Lesson } from "../../types";

/** Week 87, Day 1 (CURRICULUM §6): the present perfect passive — Your parcel has been sent, but it hasn't been delivered yet. Has my complaint been registered? */
export const day: Lesson = {
  id: "has-been-sent-the-parcel",
  kind: "lesson",
  title: { en: "It Has Been Sent", te: "పంపించేశారు" },
  subtitle: "has been sent, hasn't been delivered",
  summary: {
    en: "Give and ask for news about a parcel or a complaint: Your parcel has been sent, but it hasn't been delivered yet.",
    te: "పార్సెల్, కంప్లైంట్ గురించి వార్త చెప్పడం, అడగడం నేర్చుకుందాం: Your parcel has been sent, but it hasn't been delivered yet.",
  },
  seo: {
    title: "Has Been Sent in English for Telugu Speakers",
    description:
      "Say Your parcel has been sent and Has my complaint been registered? Simple lessons for Telugu speakers on news with has been.",
  },
  pattern: [
    { text: "Your parcel", role: "who" },
    { text: "has been sent", role: "action" },
    { text: "from Hyderabad", role: "what" },
  ],
  core: [
    { en: "Has my complaint been registered?", te: "నా కంప్లైంట్ రిజిస్టర్ అయిందా?", extra: ["is"] },
    { en: "Your parcel has been sent, but it hasn't been delivered yet.", te: "మీ పార్సెల్ పంపించేశారు, కానీ ఇంకా డెలివరీ కాలేదు.", extra: ["didn't"] },
    { en: "The parcel has been dispatched from Hyderabad.", te: "పార్సెల్ హైదరాబాద్ నుంచి dispatch అయింది.", extra: ["was"] },
    { en: "The tracking page hasn't been updated since Monday.", te: "సోమవారం నుంచి tracking page అప్‌డేట్ కాలేదు.", extra: ["for"] },
    { en: "Two of my parcels haven't been delivered yet.", te: "నా పార్సెల్స్‌లో రెండు ఇంకా డెలివరీ కాలేదు.", extra: ["parcel"] },
    { en: "Has the delivery date been changed?", te: "డెలివరీ తేదీ మార్చారా?", extra: ["did"] },
    { en: "One delivery attempt has been made, but the house was locked.", te: "ఒకసారి డెలివరీకి వచ్చారు, కానీ ఇంటికి తాళం వేసి ఉంది.", extra: ["did"] },
  ],
  key: [0, 1, 2, 3],
  tryToday: {
    en: "Look at a recent order, bill or form. Say one thing that has been done, and one that hasn't been done yet.",
    te: "ఈ మధ్య చేసిన ఒక ఆర్డర్, బిల్లు లేదా ఫారం చూడండి. అయిపోయిన ఒక పని, ఇంకా కాని ఒక పని has been తో గట్టిగా చెప్పండి.",
  },
  words: [
    { en: "dispatched", te: "పంపించేశారు (షాప్ నుంచి బయలుదేరింది)" },
    { en: "tracking number", te: "పార్సెల్ ఎక్కడుందో చూసే నంబర్" },
    { en: "in transit", te: "దారిలో ఉంది" },
    { en: "consignment", te: "పంపిన సరుకు, పార్సెల్" },
    { en: "delivery attempt", te: "డెలివరీ చేయడానికి ఒకసారి రావడం" },
  ],
  grammar: ["passive-voice", "present-perfect"],
  topics: ["shopping", "phone", "offices"],
  learn: [
    {
      id: "l1",
      type: "explain",
      heading: { en: "has been + a done word", te: "has been + done word: పని అయిపోయింది" },
      body: {
        en: "For news that something is done, when who did it doesn't matter, say has been and a done word: The parcel has been sent.",
        te: "పని అయిపోయిందనే వార్తకి, ఎవరు చేశారో ముఖ్యం కానప్పుడు, has been తో పాటు sent లాంటి done word వాడండి: The parcel has been sent.",
      },
      bridge: {
        te: ["మీ పార్సెల్", "హైదరాబాద్ నుంచి", "పంపించేశారు"],
        en: [
          { text: "Your parcel", role: "who" },
          { text: "has been sent", role: "action" },
          { text: "from Hyderabad", role: "what" },
        ],
      },
      examples: [
        { en: "Your parcel has been sent, but it hasn't been delivered yet.", te: "మీ పార్సెల్ పంపించేశారు, కానీ ఇంకా డెలివరీ కాలేదు." },
        { en: "Has my complaint been registered?", te: "నా కంప్లైంట్ రిజిస్టర్ అయిందా?" },
        { en: "The parcel has been dispatched from Hyderabad.", te: "పార్సెల్ హైదరాబాద్ నుంచి dispatch అయింది." },
      ],
    },
    {
      id: "l2",
      type: "whenToUse",
      heading: { en: "has been, have been, hasn't been", te: "has been, have been, hasn't been: ఏది?" },
      items: [
        {
          form: "It has been sent.",
          useFor: { en: "One thing: the work is done now.", te: "ఒక వస్తువు: పని ఇప్పటికి అయిపోయింది." },
          example: { en: "The parcel has been dispatched from Hyderabad.", te: "పార్సెల్ హైదరాబాద్ నుంచి dispatch అయింది." },
        },
        {
          form: "They have been sent.",
          useFor: { en: "More than one thing: use have.", te: "ఒకటి కంటే ఎక్కువ వస్తువులు: have వాడండి." },
          example: { en: "Both the parcels have been sent today.", te: "రెండు పార్సెల్స్ ఈ రోజే పంపించేశారు." },
        },
        {
          form: "It hasn't been delivered yet.",
          useFor: { en: "Not done till now.", te: "ఇప్పటివరకు కాలేదు." },
          example: { en: "Two of my parcels haven't been delivered yet.", te: "నా పార్సెల్స్‌లో రెండు ఇంకా డెలివరీ కాలేదు." },
        },
        {
          form: "Has it been …?",
          useFor: { en: "To ask if the work is done.", te: "పని అయిందా అని అడగడానికి." },
          example: { en: "Has the delivery date been changed?", te: "డెలివరీ తేదీ మార్చారా?" },
        },
      ],
    },
    {
      id: "l3",
      type: "dontSay",
      fixIt: "be",
      wrong: "The parcel has sent already.",
      right: "The parcel has been sent already.",
      why: {
        en: "A parcel can't send anything; someone sends it. So add been. Telugu పంపించేశారు hides who did it.",
        te: "పార్సెల్ ఏదీ పంపదు; దాన్ని ఎవరో పంపుతారు. అందుకే been చేర్చాలి. తెలుగులో 'పంపించేశారు' అంటే ఎవరో చెప్పక్కర్లేదు.",
      },
    },
    {
      id: "l4",
      type: "dontSay",
      fixIt: "duration",
      wrong: "The tracking page is not updated since Monday.",
      right: "The tracking page hasn't been updated since Monday.",
      why: {
        en: "With since or for, English needs hasn't been, not is not. Telugu అప్‌డేట్ కాలేదు fits both.",
        te: "since, for ఉంటే is not కాదు, hasn't been కావాలి. తెలుగులో 'అప్‌డేట్ కాలేదు' రెండింటికీ సరిపోతుంది.",
      },
    },
  ],
  practice: [
    {
      id: "p1",
      type: "choose",
      prompt: {
        en: "You ordered a mixer a week ago. Ask the courier if it has left the shop.",
        te: "వారం క్రితం ఒక mixer ఆర్డర్ చేశారు. అది షాప్ నుంచి బయలుదేరిందా అని courier వాళ్ళని అడగండి.",
      },
      options: ["Has my mixer been sent?", "Has my mixer sent?", "Is my mixer been sent?"],
      answer: 0,
      why: {
        en: "Someone sends the mixer, so ask with has and been; is and been never go together.",
        te: "mixer ని ఎవరో పంపుతారు, అందుకే has, been తో అడగాలి; is, been కలిసి రావు.",
      },
    },
    {
      id: "p2",
      type: "fillBlank",
      sentence: "The documents ___ been sent to your email.",
      te: "డాక్యుమెంట్లు మీ email కి పంపించేశారు.",
      options: ["have", "has", "are"],
      answer: 0,
      why: {
        en: "Documents are more than one, so use have been; has is for one thing.",
        te: "డాక్యుమెంట్లు ఒకటి కంటే ఎక్కువ, అందుకే have been; has ఒక్క వస్తువుకే.",
      },
    },
    {
      id: "p3",
      type: "readIt",
      kind: "message",
      heading: "Swift Courier: Track your parcel",
      lines: [
        "Tracking number: 4729 1835",
        "2 Dec: Dispatched from Hyderabad",
        "3 Dec: Reached Vijayawada office",
        "4 Dec: Out for delivery",
        "Expected today by 7 pm",
      ],
      prompt: { en: "You check your parcel on the courier's page. Where is it now?", te: "courier పేజీలో మీ పార్సెల్ చూస్తున్నారు. అది ఇప్పుడు ఎక్కడుంది?" },
      options: ["On its way to you today", "Still at the Hyderabad office", "Already delivered to you"],
      answer: 0,
      why: {
        en: "Out for delivery means it has left the local office and comes to you today.",
        te: "Out for delivery అంటే లోకల్ ఆఫీస్ నుంచి బయలుదేరింది, ఈ రోజే మీ దగ్గరికి వస్తుంది.",
      },
      say: "Out for delivery. Expected today by 7 pm.",
    },
    {
      id: "p4",
      type: "findMistake",
      fixIt: "article",
      sentence: "Your parcel has been given to delivery person.",
      wrongIndex: 6,
      fix: "Your parcel has been given to the delivery person.",
      why: {
        en: "One known person needs the in front; Telugu has no word like the, so we drop it.",
        te: "తెలిసిన ఒక మనిషి ముందు the కావాలి; తెలుగులో the లాంటి పదం లేదు, అందుకే వదిలేస్తాం.",
      },
    },
  ],
  speak: [
    {
      id: "s1",
      type: "situation",
      situation: {
        en: "The courier says your parcel has left Hyderabad but hasn't reached you. Tell your friend Rani.",
        te: "మీ పార్సెల్ హైదరాబాద్ నుంచి బయలుదేరింది కానీ ఇంకా రాలేదని courier వాళ్ళు చెప్పారు. మీ స్నేహితురాలు రాణి గారికి చెప్పండి.",
      },
      expected: [
        "My parcel has been sent, but it hasn't been delivered yet.",
        "It has been sent, but it hasn't been delivered.",
        "It has been sent, but it hasn't come yet.",
      ],
      options: [
        "My parcel has been sent, but it hasn't been delivered yet.",
        "My parcel has sent, but it hasn't delivered yet.",
        "My parcel has been sent, but it didn't delivered yet.",
      ],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "state-ing",
      situation: {
        en: "The courier agent asks: Do you know your tracking number? You have it with you.",
        te: "courier ఏజెంట్ Do you know your tracking number? అని అడిగారు. అది మీ దగ్గరే ఉంది.",
      },
      expected: ["Yes, I do. It's four seven two nine.", "Yes. It's four seven two nine.", "Yes, it's four seven two nine."],
      options: ["Yes, I do. It's four seven two nine.", "Yes, I am knowing. It's four seven two nine.", "Yes, I am. It's four seven two nine."],
      answer: 0,
    },
  ],
  roleplay: {
    id: "r1",
    type: "roleplay",
    title: { en: "A late parcel", te: "ఆలస్యమైన పార్సెల్" },
    scene: {
      en: "Your parcel from Hyderabad was due on Monday. It is Wednesday now, so you call the courier's helpline.",
      te: "హైదరాబాద్ నుంచి రావాల్సిన పార్సెల్ సోమవారమే రావాలి. ఈ రోజు బుధవారం, అందుకే courier helpline కి ఫోన్ చేశారు.",
    },
    partner: { en: "Anitha (courier customer care)", te: "అనిత (courier కస్టమర్ కేర్)" },
    skills: [
      { id: "passive", label: { en: "has been sent", te: "has been తో వార్త" } },
      { id: "polite", label: { en: "Speaking politely", te: "మర్యాదగా మాట్లాడటం" } },
    ],
    turns: [
      {
        partner: "Good morning, Swift Courier. This is Anitha. How can I help you?",
        te: "గుడ్ మార్నింగ్, Swift Courier. నేను అనిత. చెప్పండి, మీకేం సహాయం కావాలి?",
        hint: { en: "Greet her, and say since when your parcel has not come.", te: "పలకరించి, మీ పార్సెల్ ఎప్పటి నుంచి రాలేదో చెప్పండి." },
        replies: [
          { say: "Good morning. My parcel hasn't been delivered since Monday.", good: true, skill: "passive" },
          { say: "Good morning. My parcel is not delivered since Monday.", good: false, skill: "passive", fixIt: "duration" },
        ],
      },
      {
        partner: "I'm sorry about that. Could you give me the tracking number, please?",
        te: "సారీ అండీ. tracking number చెప్తారా?",
        hint: { en: "Give the number, one digit at a time.", te: "నంబర్‌ని ఒక్కో అంకె చెప్పండి." },
        replies: [
          { say: "Yes, it's four seven two nine, one eight three five.", good: true, skill: "polite" },
          {
            say: "Why should I? Finding it is your job.",
            good: false,
            skill: "polite",
            react: { en: "I only need it to find your parcel quickly.", te: "మీ పార్సెల్‌ని త్వరగా వెతకడానికే అడుగుతున్నాను అండీ." },
          },
        ],
      },
      {
        partner: "Thank you. Your consignment has been dispatched. It's in transit now.",
        te: "థాంక్యూ. మీ పార్సెల్ dispatch అయింది. ఇప్పుడు దారిలో ఉంది.",
        hint: { en: "Ask whether the day it will come is still the same.", te: "అది వచ్చే రోజు ఇంకా అదేనా అని అడగండి." },
        replies: [
          { say: "Has the delivery date been changed?", good: true, skill: "passive" },
          { say: "Is the delivery date been changed?", good: false, skill: "passive" },
          {
            say: "Okay. Please do the needful and deliver it soon.",
            good: false,
            skill: "polite",
            fixIt: "indian-english",
            react: { en: "Sorry, could you tell me exactly what you need?", te: "సారీ అండీ, మీకు సరిగ్గా ఏం కావాలో చెప్తారా?" },
          },
        ],
      },
      {
        partner: "No, it hasn't. It will reach you by Thursday evening. Anything else?",
        te: "లేదండీ, మారలేదు. గురువారం సాయంత్రానికి మీ దగ్గరికి వస్తుంది. ఇంకా ఏమైనా?",
        hint: { en: "Say that's all, and thank her for her help.", te: "అంతే అని చెప్పి, సహాయం చేసినందుకు థాంక్స్ చెప్పండి." },
        replies: [
          { say: "No, that's all. Thank you for your help.", good: true, skill: "polite" },
          { say: "No, that's all. Thanks you for your help.", good: false, skill: "polite" },
        ],
      },
    ],
  },
};
