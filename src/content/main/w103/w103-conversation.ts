import type { ConversationDay } from "../../types";

/** Week 103, Day 6 (CURRICULUM §6): Conversation Day — messages for every occasion: inviting a friend and the MRO, a formal call from the bank and a friend's voice message. */
export const day: ConversationDay = {
  id: "w103-conversation",
  kind: "conversation",
  title: { en: "Messages for Every Occasion", te: "సందర్భానికి తగ్గ మెసేజ్‌లు" },
  summary: {
    en: "Use the whole week: invite a friend and an officer to the same event, take a formal call from the bank, and answer a friend's voice message.",
    te: "ఈ వారం నేర్చుకున్నదంతా వాడండి: ఒకే కార్యక్రమానికి స్నేహితులని, ఆఫీసర్‌ని పిలవండి, బ్యాంక్ నుంచి వచ్చిన ఫార్మల్ కాల్‌కి, స్నేహితుల voice message కి జవాబు చెప్పండి.",
  },
  topics: ["offices", "phone", "people", "bank"],
  dialogue: {
    id: "d1",
    type: "dialogue",
    title: { en: "Two invitations, one event", te: "ఒకే కార్యక్రమం, రెండు ఆహ్వానాలు" },
    lines: [
      { speaker: { en: "Geetha", te: "గీత" }, voice: "a", en: "Satish, can you help me? I'm writing to the MRO about our library event.", te: "సతీష్ గారూ, కొంచెం సాయం చేస్తారా? మన లైబ్రరీ కార్యక్రమం గురించి MRO గారికి రాస్తున్నాను." },
      { speaker: { en: "Satish", te: "సతీష్" }, voice: "b", en: "Of course. Is it a WhatsApp message or a letter?", te: "తప్పకుండా. WhatsApp మెసేజా, లెటరా?" },
      { speaker: { en: "Geetha", te: "గీత" }, voice: "a", en: "A letter. But I don't know the new MRO's name.", te: "లెటర్. కానీ కొత్త MRO గారి పేరు నాకు తెలీదు." },
      { speaker: { en: "Satish", te: "సతీష్" }, voice: "b", en: "Then start with Dear Sir or Madam, and end with Yours faithfully.", te: "అయితే Dear Sir or Madam తో మొదలుపెట్టి, Yours faithfully తో ముగించండి." },
      { speaker: { en: "Geetha", te: "గీత" }, voice: "a", en: "Okay. Can I write, Please come to our event on Sunday?", te: "సరే. Please come to our event on Sunday అని రాయొచ్చా?" },
      { speaker: { en: "Satish", te: "సతీష్" }, voice: "b", en: "That's a bit too direct. Write, We would be very happy if you could join us.", te: "అది కొంచెం మరీ నేరుగా ఉంది. We would be very happy if you could join us అని రాయండి." },
      { speaker: { en: "Geetha", te: "గీత" }, voice: "a", en: "That sounds much better. And what about my friend Rani?", te: "ఇది చాలా బాగుంది. మరి నా స్నేహితురాలు రాణి సంగతి?" },
      { speaker: { en: "Satish", te: "సతీష్" }, voice: "b", en: "Just send her a WhatsApp. Hi Rani, library event on Sunday. Do come!", te: "ఆవిడకి WhatsApp పంపండి చాలు. హాయ్ రాణి, ఆదివారం లైబ్రరీ కార్యక్రమం. తప్పకుండా రండి!" },
      { speaker: { en: "Geetha", te: "గీత" }, voice: "a", en: "Two very different messages for one event!", te: "ఒకే కార్యక్రమానికి రెండు వేర్వేరు మెసేజ్‌లు!" },
      { speaker: { en: "Satish", te: "సతీష్" }, voice: "b", en: "That's right. The same news, but a different tone for each person.", te: "అంతే. విషయం ఒకటే, కానీ మనిషిని బట్టి మాట తీరు మారుతుంది." },
    ],
    questions: [
      {
        prompt: { en: "What are they talking about?", te: "వీళ్ళు దేని గురించి మాట్లాడుకుంటున్నారు?" },
        options: ["How to write invitations for an event", "Where to buy books for the library", "A problem at the MRO's office"],
        answer: 0,
      },
      {
        prompt: { en: "Why will Geetha start with Dear Sir or Madam?", te: "గీత గారు Dear Sir or Madam తో ఎందుకు మొదలుపెడతారు?" },
        options: ["She doesn't know the MRO's name.", "The MRO is her old friend.", "Rani told her to."],
        answer: 0,
      },
      {
        prompt: { en: "Why does Satish change Geetha's line?", te: "సతీష్ గారు గీత గారి లైన్ ఎందుకు మార్చారు?" },
        options: ["It sounds too direct.", "It has a spelling mistake.", "It is far too long."],
        answer: 0,
      },
      {
        prompt: { en: "How will Geetha invite Rani?", te: "గీత గారు రాణి గారిని ఎలా పిలుస్తారు?" },
        options: ["With a WhatsApp message", "With a formal letter", "In person at the library"],
        answer: 0,
      },
    ],
  },
  situations: [
    {
      id: "s1",
      type: "situation",
      fixIt: "indian-english",
      situation: {
        en: "A bank officer asks you to reply about your fixed deposit. Promise to reply by Monday.",
        te: "మీ fixed deposit గురించి జవాబు చెప్పమని బ్యాంక్ ఆఫీసర్ అడిగారు. సోమవారం లోపు చెప్తానని మాట ఇవ్వండి.",
      },
      expected: ["I'll get back to you by Monday.", "I will reply by Monday.", "I'll let you know by Monday."],
      options: ["I'll get back to you by Monday.", "I'll revert back to you by Monday.", "I'll reply you back by Monday."],
      answer: 0,
    },
    {
      id: "s2",
      type: "situation",
      fixIt: "preposition",
      situation: {
        en: "Your friend Grace sends a voice message inviting you to a film. Reply casually that you'd love to come.",
        te: "మీ స్నేహితురాలు గ్రేస్ గారు సినిమాకి రమ్మని voice message పంపారు. వస్తానని చనువుగా జవాబు ఇవ్వండి.",
      },
      expected: ["Hi Grace, I'd love to come! See you there.", "I'd love to come, Grace! See you there.", "Sounds great, Grace! I'd love to come."],
      options: [
        "Hi Grace, I'd love to come! See you there.",
        "Hi Grace, I'd love to come! See you at there.",
        "Dear Madam, I would be grateful to attend the film.",
      ],
      answer: 0,
    },
    {
      id: "s3",
      type: "situation",
      fixIt: "duration",
      situation: {
        en: "At the electricity office, the clerk asks how long you have had this connection. It has been twenty years.",
        te: "కరెంట్ ఆఫీసులో ఈ కనెక్షన్ ఎంత కాలంగా ఉందని clerk గారు అడిగారు. ఇరవై ఏళ్ళుగా ఉంది.",
      },
      expected: ["I have had this connection for twenty years.", "I've had it for twenty years.", "For twenty years."],
      options: [
        "I have had this connection for twenty years.",
        "I am having this connection for twenty years.",
        "I have this connection since twenty years.",
      ],
      answer: 0,
    },
  ],
  roleplays: [
    {
      id: "r1",
      type: "roleplay",
      title: { en: "Inviting a friend and the MRO", te: "స్నేహితురాలిని, MRO గారిని పిలవడం" },
      scene: {
        en: "Your colony library has an event on Sunday. You call your friend Kavitha first, and then the MRO, Mrs Radha.",
        te: "ఆదివారం మీ కాలనీ లైబ్రరీలో ఒక కార్యక్రమం ఉంది. ముందు మీ స్నేహితురాలు కవిత గారికి, తర్వాత MRO రాధ గారికి ఫోన్ చేశారు.",
      },
      partner: { en: "Kavitha (your friend), then Mrs Radha (the MRO)", te: "కవిత (మీ స్నేహితురాలు), తర్వాత రాధ గారు (MRO)" },
      skills: [
        { id: "tone", label: { en: "The right tone", te: "సరైన మాట తీరు" } },
        { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
      ],
      turns: [
        {
          partner: "Hello! Oh, it's you! How are you?",
          te: "హలో! ఓ, మీరా! ఎలా ఉన్నారు?",
          hint: { en: "Greet your friend casually, and invite her to the library event on Sunday.", te: "మీ స్నేహితురాలిని చనువుగా పలకరించి, ఆదివారం లైబ్రరీ కార్యక్రమానికి పిలవండి." },
          replies: [
            { say: "Hi Kavitha! I'm good. Come to our library event on Sunday!", good: true, skill: "tone" },
            { say: "Hi Kavitha! We have a library event on Sunday. Do come!", good: true, skill: "tone" },
            {
              say: "Dear Kavitha, I would be grateful if you could attend our event.",
              good: false,
              skill: "tone",
              react: { en: "Ha! Why so formal? Of course I'll come!", te: "హహ! ఇంత ఫార్మల్‌గా ఎందుకండీ? తప్పకుండా వస్తాను!" },
            },
          ],
        },
        {
          partner: "Sure! What time does it start?",
          te: "తప్పకుండా! ఎన్నింటికి మొదలవుతుంది?",
          hint: { en: "Say it starts at ten, and that the MRO is the chief guest.", te: "పదింటికి మొదలవుతుందని, MRO గారు ముఖ్య అతిథి అని చెప్పండి." },
          replies: [
            { say: "It starts at ten. The MRO is the chief guest.", good: true, skill: "tone" },
            { say: "It start at ten. The MRO is the chief guest.", good: false, skill: "tone", fixIt: "he-she-s" },
          ],
        },
        {
          partner: "Good morning, MRO's office. Radha speaking.",
          te: "గుడ్ మార్నింగ్, MRO ఆఫీసు. రాధ మాట్లాడుతున్నాను.",
          hint: { en: "Greet her formally, and say why you are calling.", te: "ఆవిడని ఫార్మల్‌గా పలకరించి, ఎందుకు ఫోన్ చేశారో చెప్పండి." },
          replies: [
            { say: "Good morning, ma'am. I'm calling regarding our colony library event.", good: true, skill: "tone" },
            {
              say: "Hi! Are you free on Sunday?",
              good: false,
              skill: "tone",
              react: { en: "Sorry, who is this, please?", te: "సారీ, ఎవరండీ మాట్లాడేది?" },
            },
          ],
        },
        {
          partner: "Yes. How can I help you?",
          te: "చెప్పండి. ఏం కావాలి?",
          hint: { en: "Invite her very politely to be the chief guest on Sunday at ten.", te: "ఆదివారం పదింటికి ముఖ్య అతిథిగా రమ్మని చాలా మర్యాదగా పిలవండి." },
          replies: [
            { say: "We would be very happy if you could be our chief guest on Sunday at ten.", good: true, skill: "polite" },
            { say: "Would you be able to be our chief guest on Sunday at ten?", good: true, skill: "polite" },
            { say: "Please come on Sunday at ten. Kindly do the needful.", good: false, skill: "polite", fixIt: "indian-english" },
          ],
        },
        {
          partner: "Thank you. I'll check my diary and confirm by Friday.",
          te: "థాంక్స్. నా diary చూసి శుక్రవారం లోపు చెప్తాను.",
          hint: { en: "Thank her for her time, and end the call formally.", te: "టైమ్ ఇచ్చినందుకు ఆవిడకి థాంక్స్ చెప్పి, ఫార్మల్‌గా కాల్ ముగించండి." },
          replies: [
            { say: "Thank you for your time, ma'am. Have a good day.", good: true, skill: "polite" },
            { say: "Okay, okay. Bye.", good: false, skill: "polite" },
          ],
        },
      ],
    },
    {
      id: "r2",
      type: "roleplay",
      title: { en: "A call from the bank, a message from a friend", te: "బ్యాంక్ నుంచి కాల్, స్నేహితుడి నుంచి మెసేజ్" },
      scene: {
        en: "Your phone rings. It is David from your bank's Kurnool branch. Later, your friend Imran sends a voice message.",
        te: "మీ ఫోన్ మోగింది. మీ బ్యాంక్ కర్నూలు బ్రాంచ్ నుంచి డేవిడ్ గారు. తర్వాత మీ స్నేహితుడు ఇమ్రాన్ గారు voice message పంపారు.",
      },
      partner: { en: "David (a bank officer), then Imran (your friend)", te: "డేవిడ్ (బ్యాంక్ ఆఫీసర్), తర్వాత ఇమ్రాన్ (మీ స్నేహితుడు)" },
      voice: "b",
      skills: [
        { id: "tone", label: { en: "The right tone", te: "సరైన మాట తీరు" } },
        { id: "polite", label: { en: "Speaking kindly", te: "మర్యాదగా మాట్లాడటం" } },
      ],
      turns: [
        {
          partner: "Good afternoon. This is David from your bank, the Kurnool branch. Am I speaking to the account holder?",
          te: "గుడ్ ఆఫ్టర్‌నూన్. నేను మీ బ్యాంక్ కర్నూలు బ్రాంచ్ నుంచి డేవిడ్‌ని. అకౌంట్ ఉన్నవారితోనేనా మాట్లాడుతున్నాను?",
          hint: { en: "Say yes, it is you, and greet him politely.", te: "అవును, మీరే అని చెప్పి, ఆయనని మర్యాదగా పలకరించండి." },
          replies: [
            { say: "Yes, speaking. Good afternoon.", good: true, skill: "polite" },
            {
              say: "Yes. Who is this? What do you want?",
              good: false,
              skill: "polite",
              react: { en: "Sorry to disturb you. It's about your fixed deposit.", te: "ఇబ్బంది పెట్టినందుకు sorry అండీ. మీ fixed deposit గురించి." },
            },
          ],
        },
        {
          partner: "Your fixed deposit matures next week. Would you like to renew it?",
          te: "మీ fixed deposit వచ్చే వారం mature అవుతుంది. renew చేయాలనుకుంటున్నారా?",
          hint: { en: "Thank him for telling you, and say you will come to the branch to discuss it.", te: "చెప్పినందుకు థాంక్స్ చెప్పి, దాని గురించి మాట్లాడటానికి బ్రాంచ్‌కి వస్తానని చెప్పండి." },
          replies: [
            { say: "Thank you for letting me know. I'll visit the branch to discuss it.", good: true, skill: "polite" },
            { say: "Thank you. I am wanting to discuss it at the branch.", good: false, skill: "polite", fixIt: "state-ing" },
          ],
        },
        {
          partner: "That's fine. Please bring your passbook. We will never ask for your OTP on the phone.",
          te: "సరే. మీ passbook తీసుకురండి. మేము ఫోన్‌లో ఎప్పుడూ OTP అడగం.",
          hint: { en: "Thank him for his time, and end the call formally.", te: "టైమ్ ఇచ్చినందుకు ఆయనకి థాంక్స్ చెప్పి, ఫార్మల్‌గా కాల్ ముగించండి." },
          replies: [
            { say: "Thank you for your time. Have a good day.", good: true, skill: "tone" },
            { say: "Okay, I come Monday. Bye.", good: false, skill: "tone" },
          ],
        },
        {
          partner: "Hey, it's Imran! Cricket match on TV at my place on Saturday. Coming?",
          te: "హేయ్, నేను ఇమ్రాన్‌ని! శనివారం మా ఇంట్లో TV లో cricket match. వస్తున్నారా?",
          hint: { en: "Reply casually that you'd love to come, and ask what time it starts.", te: "వస్తానని చనువుగా చెప్పి, ఎన్నింటికి మొదలవుతుందో అడగండి." },
          replies: [
            { say: "Hi Imran! Of course I'm coming. What time does it start?", good: true, skill: "tone" },
            { say: "Hi Imran! Of course I'm coming. What time it starts?", good: false, skill: "tone", fixIt: "question" },
          ],
        },
        {
          partner: "Four o'clock. Bring some snacks!",
          te: "నాలుగింటికి. కొంచెం snacks తీసుకురండి!",
          hint: { en: "Agree warmly, and say goodbye casually.", te: "ఆప్యాయంగా ఒప్పుకుని, చనువుగా బై చెప్పండి." },
          replies: [
            { say: "Sure! See you on Saturday. Bye!", good: true, skill: "tone" },
            {
              say: "Noted. Regards.",
              good: false,
              skill: "tone",
              react: { en: "Regards? Ha! Okay, see you, my formal friend!", te: "Regards ఆ? హహ! సరే, కలుద్దాం, ఫార్మల్ గారూ!" },
            },
          ],
        },
      ],
    },
  ],
};
