import type { ConversationDay } from "../../types";

/** Week 101, Day 6 (CURRICULUM §6): Conversation Day — a day of announcements: a delayed train and a platform change with a fellow traveller, and a volunteer's instructions at a health camp. */
export const day: ConversationDay = {
  id: "w101-conversation",
  kind: "conversation",
  title: { en: "A Day of Announcements", te: "అనౌన్స్‌మెంట్ల రోజు" },
  summary: {
    en: "Use the whole week: follow a delayed train and a platform change with a fellow traveller, and a volunteer's instructions at a health camp.",
    te: "ఈ వారం నేర్చుకున్నదంతా వాడండి: తోటి ప్రయాణికుడితో కలిసి రైలు ఆలస్యం, ప్లాట్‌ఫాం మార్పు అర్థం చేసుకోండి; హెల్త్ క్యాంప్‌లో volunteer చెప్పినట్టు చేయండి.",
  },
  topics: ["travel", "transport", "health"],
  dialogue: {
    id: "d1",
    type: "dialogue",
    title: { en: "Waiting at Rajahmundry station", te: "రాజమండ్రి స్టేషన్‌లో ఎదురుచూపు" },
    lines: [
      {
        speaker: { en: "Geetha", te: "గీత" },
        voice: "a",
        en: "Excuse me, I didn't catch that. Was it about the Godavari Express?",
        te: "ఎక్స్‌క్యూజ్ మీ, నాకు సరిగ్గా వినపడలేదు. అది గోదావరి ఎక్స్‌ప్రెస్ గురించేనా?",
      },
      {
        speaker: { en: "Imran", te: "ఇమ్రాన్" },
        voice: "b",
        en: "Yes. I'm afraid it's running about an hour late.",
        te: "అవునండీ. దాదాపు గంట ఆలస్యంగా నడుస్తోంది.",
      },
      {
        speaker: { en: "Geetha", te: "గీత" },
        voice: "a",
        en: "An hour! Did they say which platform it will come on?",
        te: "గంటా! ఏ ప్లాట్‌ఫాం మీదకి వస్తుందో చెప్పారా?",
      },
      {
        speaker: { en: "Imran", te: "ఇమ్రాన్" },
        voice: "b",
        en: "Platform three instead of platform one. We have to cross the foot overbridge.",
        te: "ఒకటో ప్లాట్‌ఫాం కాకుండా మూడో ప్లాట్‌ఫాం. foot overbridge దాటాలి.",
      },
      {
        speaker: { en: "Geetha", te: "గీత" },
        voice: "a",
        en: "Oh no. My knees hurt on the stairs. Is there a lift?",
        te: "అయ్యో. మెట్లు ఎక్కితే నా మోకాళ్ళు నొప్పి పెడతాయి. లిఫ్ట్ ఉందా?",
      },
      {
        speaker: { en: "Imran", te: "ఇమ్రాన్" },
        voice: "b",
        en: "Yes, there's one near the waiting room. I'll show you.",
        te: "ఉంది, waiting room దగ్గర. నేను చూపిస్తాను.",
      },
      {
        speaker: { en: "Geetha", te: "గీత" },
        voice: "a",
        en: "Thank you. Are you also going to Hyderabad?",
        te: "థాంక్స్ అండీ. మీరు కూడా హైదరాబాద్ వెళ్తున్నారా?",
      },
      {
        speaker: { en: "Imran", te: "ఇమ్రాన్" },
        voice: "b",
        en: "Yes. My cousin is a doctor there, and he's giving a health talk on Sunday.",
        te: "అవును. మా కజిన్ అక్కడ డాక్టర్, ఆదివారం ఆరోగ్యం మీద ఒక ప్రసంగం ఇస్తున్నారు.",
      },
      {
        speaker: { en: "Geetha", te: "గీత" },
        voice: "a",
        en: "How nice! Listen, there's another announcement. Is it about our train?",
        te: "ఎంత బాగుంది! వినండి, ఇంకో అనౌన్స్‌మెంట్. మన రైలు గురించేనా?",
      },
      {
        speaker: { en: "Imran", te: "ఇమ్రాన్" },
        voice: "b",
        en: "Yes. It's now expected at 7:40. So we have time for a cup of tea!",
        te: "అవును. ఇప్పుడు 7:40 కి వస్తుందని అంచనా. అంటే టీ తాగడానికి టైమ్ ఉంది!",
      },
    ],
    questions: [
      {
        prompt: { en: "Where are they?", te: "వీళ్ళు ఎక్కడ ఉన్నారు?" },
        options: ["At a railway station", "At an airport", "At a hospital"],
        answer: 0,
      },
      {
        prompt: { en: "How late is the train?", te: "రైలు ఎంత ఆలస్యం?" },
        options: ["About an hour", "About forty minutes", "About ten minutes"],
        answer: 0,
      },
      {
        prompt: { en: "Why does Geetha ask about a lift?", te: "గీత గారు లిఫ్ట్ గురించి ఎందుకు అడిగారు?" },
        options: ["Her knees hurt on the stairs.", "She has heavy luggage.", "The bridge is closed."],
        answer: 0,
      },
      {
        prompt: { en: "Which platform will the train come on?", te: "రైలు ఏ ప్లాట్‌ఫాం మీదకి వస్తుంది?" },
        options: ["Platform three", "Platform one", "Platform five"],
        answer: 0,
      },
    ],
  },
  situations: [
    {
      id: "s1",
      type: "situation",
      fixIt: "state-ing",
      situation: {
        en: "At the health camp, a man asks you where the eye section is. You don't know.",
        te: "హెల్త్ క్యాంప్‌లో ఒకాయన కళ్ళ విభాగం ఎక్కడ అని మిమ్మల్ని అడిగారు. మీకు తెలీదు.",
      },
      expected: ["Sorry, I don't know.", "Sorry, I don't know. Please ask at the desk.", "I'm sorry, I don't know where it is."],
      options: ["Sorry, I don't know.", "Sorry, I am not knowing.", "Sorry, I not know."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "article",
      situation: {
        en: "The volunteer says everyone needs a token. Ask her where you can get one.",
        te: "అందరికీ టోకెన్ కావాలని volunteer చెప్పారు. అది ఎక్కడ దొరుకుతుందో ఆవిడని అడగండి.",
      },
      expected: ["Where can I get a token, please?", "Excuse me, where do I get a token?", "Where can I get a token?"],
      options: ["Where can I get a token, please?", "Where can I get token, please?", "Where I can get a token, please?"],
      answer: 0,
    },
    {
      id: "s3",
      type: "situation",
      fixIt: "duration",
      situation: {
        en: "The camp doctor asks how long you have had knee pain. It started three months ago.",
        te: "మోకాలి నొప్పి ఎన్నాళ్ళుగా ఉందని క్యాంప్ డాక్టర్ అడిగారు. మూడు నెలల క్రితం మొదలైంది.",
      },
      expected: ["I've had it for three months.", "I have had knee pain for three months.", "For three months, doctor."],
      options: ["I've had it for three months.", "I am having it since three months.", "I had it for three months."],
      answer: 0,
    },
  ],
  roleplays: [
    {
      id: "r1",
      type: "roleplay",
      title: { en: "A late train at Warangal", te: "వరంగల్‌లో ఆలస్యమైన రైలు" },
      scene: {
        en: "You are waiting for the train to Secunderabad at Warangal station. Krishna, a fellow traveller, sits down next to you.",
        te: "వరంగల్ స్టేషన్‌లో మీరు సికింద్రాబాద్ రైలు కోసం ఎదురుచూస్తున్నారు. తోటి ప్రయాణికుడు కృష్ణ గారు మీ పక్కన కూర్చున్నారు.",
      },
      partner: { en: "Krishna (a fellow traveller)", te: "కృష్ణ (తోటి ప్రయాణికుడు)" },
      voice: "b",
      skills: [
        { id: "pass", label: { en: "Passing on announcements", te: "అనౌన్స్‌మెంట్లు చెప్పడం" } },
        { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
      ],
      turns: [
        {
          partner: "Excuse me. Are you also waiting for the train to Secunderabad?",
          te: "ఎక్స్‌క్యూజ్ మీ. మీరు కూడా సికింద్రాబాద్ రైలు కోసం ఎదురుచూస్తున్నారా?",
          hint: { en: "Say yes, and tell him what the last announcement said about the delay.", te: "అవును అని చెప్పి, ఆలస్యం గురించి చివరి అనౌన్స్‌మెంట్ ఏం చెప్పిందో చెప్పండి." },
          replies: [
            { say: "Yes. They said it's running about thirty minutes late.", good: true, skill: "pass" },
            { say: "Yes. They said it's running about thirty minute late.", good: false, skill: "pass", fixIt: "plural" },
          ],
        },
        {
          partner: "Thirty minutes. Did they say anything about the platform?",
          te: "ముప్పై నిమిషాలా. ప్లాట్‌ఫాం గురించి ఏమైనా చెప్పారా?",
          hint: { en: "Say you didn't catch that part, and offer to ask at the enquiry counter.", te: "ఆ భాగం వినపడలేదని చెప్పి, enquiry counter దగ్గర అడుగుతానని చెప్పండి." },
          replies: [
            { say: "Sorry, I didn't catch that part. I'll ask at the enquiry counter.", good: true, skill: "pass" },
            { say: "Sorry, I didn't catch that part. I'll ask in the enquiry counter.", good: false, skill: "pass", fixIt: "preposition" },
          ],
        },
        {
          partner: "Wait, here's another announcement. Listen!",
          te: "ఆగండి, ఇంకో అనౌన్స్‌మెంట్. వినండి!",
          hint: { en: "Tell him the new platform that was just announced: four, not two.", te: "ఇప్పుడే చెప్పిన కొత్త ప్లాట్‌ఫాం చెప్పండి: రెండు కాదు, నాలుగు." },
          replies: [
            { say: "They've changed it. It will come on platform four instead of two.", good: true, skill: "pass" },
            { say: "Has been changed. It will come on platform four instead of two.", good: false, skill: "pass" },
          ],
        },
        {
          partner: "Platform four! I have a heavy suitcase. Is there a lift?",
          te: "నాలుగో ప్లాట్‌ఫామా! నా దగ్గర బరువైన సూట్‌కేస్ ఉంది. లిఫ్ట్ ఉందా?",
          hint: { en: "Say you're not sure, and offer to help him carry it.", te: "మీకు సరిగ్గా తెలీదని చెప్పి, మోయడానికి సాయం చేస్తానని చెప్పండి." },
          replies: [
            { say: "I'm not sure. But I can help you carry it over the bridge.", good: true, skill: "polite" },
            {
              say: "Not my problem. You should travel light.",
              good: false,
              skill: "polite",
              react: { en: "Oh. I only asked about the lift.", te: "ఓ. లిఫ్ట్ గురించి మాత్రమే అడిగానండీ." },
            },
          ],
        },
        {
          partner: "That's very kind of you. Let's go together, then.",
          te: "మీరు చాలా మంచివారు. అయితే కలిసి వెళ్దాం.",
          hint: { en: "Agree, and tell him to take his time, because the train is late.", te: "ఒప్పుకుని, రైలు ఆలస్యం కాబట్టి నెమ్మదిగా రమ్మని చెప్పండి." },
          replies: [
            { say: "Sure. Take your time; the train is late anyway.", good: true, skill: "polite" },
            { say: "Sure. Take your time; the train late anyway.", good: false, skill: "polite", fixIt: "be" },
          ],
        },
      ],
    },
    {
      id: "r2",
      type: "roleplay",
      title: { en: "At the health camp", te: "హెల్త్ క్యాంప్‌లో" },
      scene: {
        en: "You have come to a free health camp at the community hall. Salma, a volunteer, meets you at the entrance.",
        te: "కమ్యూనిటీ హాల్‌లో ఉచిత హెల్త్ క్యాంప్‌కి వచ్చారు. volunteer సల్మా గారు మిమ్మల్ని ద్వారం దగ్గర కలిశారు.",
      },
      partner: { en: "Salma (a volunteer)", te: "సల్మా (volunteer)" },
      skills: [
        { id: "follow", label: { en: "Following instructions", te: "సూచనలు పాటించడం" } },
        { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
      ],
      turns: [
        {
          partner: "Good morning! Welcome to the health camp. Is this your first time here?",
          te: "గుడ్ మార్నింగ్! హెల్త్ క్యాంప్‌కి స్వాగతం. ఇక్కడికి రావడం ఇదే మొదటిసారా?",
          hint: { en: "Say yes, and ask what you have to do first.", te: "అవును అని చెప్పి, ముందు ఏం చేయాలో అడగండి." },
          replies: [
            { say: "Yes, it is. What do I have to do first?", good: true, skill: "follow" },
            { say: "Yes, it is. What I have to do first?", good: false, skill: "follow", fixIt: "question" },
          ],
        },
        {
          partner: "First, take a token at that desk. Then wait for your number to be called.",
          te: "ముందు ఆ desk దగ్గర టోకెన్ తీసుకోండి. తర్వాత మీ నంబర్ పిలిచేదాకా ఆగండి.",
          hint: { en: "Say the two steps back to her, to check you understood.", te: "అర్థమైందో లేదో చూసుకోవడానికి, ఆ రెండు పనులు మళ్ళీ చెప్పండి." },
          replies: [
            { say: "So first I take a token, and then I wait for my number?", good: true, skill: "follow" },
            { say: "So first I take token, and then I wait for my number?", good: false, skill: "follow", fixIt: "article" },
          ],
        },
        {
          partner: "That's right. The sugar test is done before breakfast, so please don't eat anything yet.",
          te: "అంతే. షుగర్ టెస్ట్ టిఫిన్‌కి ముందే చేస్తారు, కాబట్టి ఇంకా ఏమీ తినకండి.",
          hint: { en: "Say you haven't eaten, and ask if you can drink water.", te: "మీరు ఏమీ తినలేదని చెప్పి, నీళ్ళు తాగొచ్చా అని అడగండి." },
          replies: [
            { say: "I haven't eaten anything. Can I drink some water?", good: true, skill: "follow" },
            {
              say: "I'm very hungry. Can't you do my test first?",
              good: false,
              skill: "polite",
              react: { en: "Sorry, everyone is waiting. Please wait for your number.", te: "సారీ అండీ, అందరూ ఎదురుచూస్తున్నారు. మీ నంబర్ వచ్చేదాకా ఆగండి." },
            },
          ],
        },
        {
          partner: "Yes, plain water is fine. Your number will be called in about twenty minutes.",
          te: "అవును, మామూలు నీళ్ళు పర్వాలేదు. దాదాపు ఇరవై నిమిషాల్లో మీ నంబర్ పిలుస్తారు.",
          hint: { en: "Ask where you will get the results.", te: "రిపోర్ట్‌లు ఎక్కడ ఇస్తారో అడగండి." },
          replies: [
            { say: "Thank you. Where will the results be given?", good: true, skill: "follow" },
            { say: "Thank you. Where will I get the results?", good: true, skill: "follow" },
            { say: "Thank you. Where will the results given?", good: false, skill: "follow", fixIt: "be" },
          ],
        },
        {
          partner: "At the same desk, after 11 o'clock. Is everything clear?",
          te: "అదే desk దగ్గర, 11 తర్వాత. అంతా అర్థమైందా?",
          hint: { en: "Say yes, and thank her for explaining so patiently.", te: "అవును అని చెప్పి, ఓపికగా చెప్పినందుకు థాంక్స్ చెప్పండి." },
          replies: [
            { say: "Yes, very clear. Thank you for your help.", good: true, skill: "polite" },
            { say: "Yes, very clear. Thanks you for your help.", good: false, skill: "polite" },
          ],
        },
      ],
    },
  ],
};
