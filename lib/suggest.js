const TONES = ['Flirty', 'Funny', 'Romantic', 'Friendly', 'Savage', 'Confident', 'Professional', 'Caring'];
const LANGUAGES = ['English', 'Hindi', 'Hinglish'];

async function suggestReplies({ chat, tone, language }) {
  if (!chat || typeof chat !== 'string' || !chat.trim()) {
    const err = new Error('Paste the chat first.');
    err.status = 400;
    throw err;
  }
  const safeTone = TONES.includes(tone) ? tone : 'Friendly';
  const safeLanguage = LANGUAGES.includes(language) ? language : 'English';
  const trimmedChat = chat.trim().slice(0, 3000);

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return { replies: demoReplies(trimmedChat, safeTone, safeLanguage), source: 'demo' };
  }

  try {
    const replies = await geminiReplies(trimmedChat, safeTone, safeLanguage, apiKey);
    return { replies, source: 'gemini' };
  } catch (err) {
    return {
      replies: demoReplies(trimmedChat, safeTone, safeLanguage),
      source: 'demo',
      note: 'The AI call failed, so demo replies are shown instead.',
    };
  }
}

async function geminiReplies(chat, tone, language, apiKey) {
  const model = process.env.GEMINI_MODEL || 'gemini-2.0-flash';
  const prompt = [
    'You are RizzTap, an assistant that suggests short replies for personal chats.',
    '',
    'Here is the chat the user received (most recent message last):',
    '"""',
    chat,
    '"""',
    '',
    'Write exactly 3 replies the user could send next.',
    `Tone: ${tone}.`,
    `Language: ${language}. Hinglish means casual Hindi written in Roman script mixed with English.`,
    'Rules: each reply under 40 words, one reply per line, no numbering, no quotes, no explanations,',
    'keep it respectful, never mean-spirited or explicit.',
  ].join('\n');

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.9, maxOutputTokens: 300 },
      }),
    }
  );

  if (!response.ok) {
    throw new Error(`Gemini API returned ${response.status}`);
  }

  const data = await response.json();
  const text = (data.candidates?.[0]?.content?.parts || []).map((p) => p.text || '').join('\n');
  const replies = text
    .split('\n')
    .map((line) => line.replace(/^[-*\d.)\s]+/, '').trim())
    .filter(Boolean)
    .slice(0, 3);

  if (!replies.length) {
    throw new Error('Empty AI response');
  }
  return replies;
}

const DEMO_BANK = {
  English: {
    Flirty: [
      'Okay, that was smooth. Say one more thing like that.',
      'Are you always this charming, or am I just lucky today?',
      'Careful, I might actually start looking forward to your messages.',
    ],
    Funny: [
      'I read that twice and laughed both times.',
      'This chat is now the best part of my day, no contest.',
      'Hold on, I need to screenshot this for science.',
    ],
    Romantic: [
      'Somehow your messages always find me at the right moment.',
      'Talking to you is honestly my favorite part of the day.',
      'Every chat with you feels a little like a good movie scene.',
    ],
    Friendly: [
      'Haha, that is so true. Anyway, how is your day going?',
      'Good point! What are you up to this weekend?',
      'Totally agree. By the way, we should catch up soon.',
    ],
    Savage: [
      'Wow, you really typed that and hit send. Brave.',
      'I would argue, but I do not want to ruin your confidence.',
      'That was cute. Try again with feeling.',
    ],
    Confident: [
      'I like where this is going. Here is what I think we should do next.',
      'Fair enough. My answer is yes, and I mean it.',
      'I know exactly what I want to say: let us make this happen.',
    ],
    Professional: [
      'Thank you for sharing this. I will review it and get back to you by tomorrow.',
      'Noted. Could you also send the details so I can confirm?',
      'Understood. Let us set a time to discuss this properly.',
    ],
    Caring: [
      'That sounds like a lot. Are you doing okay?',
      'I am really glad you told me. I am here if you want to talk.',
      'Take your time. No pressure at all, okay?',
    ],
  },
  Hinglish: {
    Flirty: [
      'Acha, itni sweet baatein aur kahan se seekhi?',
      'Tum hamesha aise charming ho ya aaj kuch khaas hai?',
      'Sambhal ke, warna main tumhare messages ki wait karne lagunga.',
    ],
    Funny: [
      'Haha, yeh toh main do baar padha aur dono baar hasa.',
      'Yaar tumhari baatein meri day ka best part ban gayi hain.',
      'Ruko, iska screenshot lena hai, history mein save karna hai.',
    ],
    Romantic: [
      'Tumhare messages hamesha sahi time pe aa jaate hain.',
      'Sach kahun, tumse baat karna din ka best hissa hai.',
      'Tumse har baat ek acchi movie scene jaisi lagti hai.',
    ],
    Friendly: [
      'Haha bilkul sahi bola. Waise tumhara din kaisa ja raha hai?',
      'Sahi point hai! Weekend pe kya plan hai?',
      'Bilkul agree. Waise milna chahiye jaldi, bahut time ho gaya.',
    ],
    Savage: [
      'Wow, tumne sach mein yeh type karke send bhi kar diya. Brave.',
      'Argument karta, par tumhara confidence todna nahi chahta.',
      'Cute try. Ab thoda feeling ke saath bolo.',
    ],
    Confident: [
      'Mujhe yeh direction pasand hai. Ab hum aage kya karein, main batata hoon.',
      'Theek hai. Mera answer haan hai, aur main sure hoon.',
      'Main jaanta hoon mujhe kya karna hai. Chalo isse karte hain.',
    ],
    Professional: [
      'Thank you, main kal tak review karke revert karta hoon.',
      'Noted. Details bhi bhej dijiye taaki main confirm kar sakun.',
      'Understood. Ek time fix kar lete hain discuss karne ke liye.',
    ],
    Caring: [
      'Yeh toh kaafi heavy hai. Tum theek ho na?',
      'Achha hua tumne bataya. Baat karni ho toh main yahin hoon.',
      'Koi jaldi nahi hai, aaram se. Theek hai?',
    ],
  },
  Hindi: {
    Flirty: [
      'अच्छा, इतनी प्यारी बातें कहाँ से सीखीं?',
      'क्या आप हमेशा इतने charming हैं या आज कुछ खास है?',
      'संभलिए, वरना मुझे आपके messages की आदत हो जाएगी।',
    ],
    Funny: [
      'हाहा, ये मैंने दो बार पढ़ा और दोनों बार हँसा।',
      'आपकी बातें मेरे दिन का सबसे अच्छा हिस्सा बन गई हैं।',
      'रुकिए, इसका screenshot लेना पड़ेगा।',
    ],
    Romantic: [
      'आपके messages हमेशा सही समय पर आ जाते हैं।',
      'सच कहूँ, आपसे बात करना दिन का सबसे अच्छा हिस्सा है।',
      'आपसे हर बात एक अच्छी movie scene जैसी लगती है।',
    ],
    Friendly: [
      'हाहा, बिल्कुल सही कहा। वैसे आपका दिन कैसा जा रहा है?',
      'सही point है! Weekend का क्या plan है?',
      'पूरी तरह agree. जल्दी मिलना चाहिए, बहुत समय हो गया।',
    ],
    Savage: [
      'Wow, आपने सच में ये type करके भेज भी दिया। बहादुरी है।',
      'Argument करता, पर आपका confidence तोड़ना नहीं चाहता।',
      'Cute try. अब थोड़ा feeling के साथ कहिए।',
    ],
    Confident: [
      'मुझे ये direction पसंद है। अब आगे क्या करें, मैं बताता हूँ।',
      'ठीक है। मेरा जवाब हाँ है, और मैं sure हूँ।',
      'मुझे पता है क्या करना है। चलिए इसे करते हैं।',
    ],
    Professional: [
      'धन्यवाद, मैं कल तक review करके जवाब दे दूँगा।',
      'Noted. कृपया details भी भेज दीजिए ताकि मैं confirm कर सकूँ।',
      'समझ गया। चलिए discuss करने के लिए समय तय करते हैं।',
    ],
    Caring: [
      'ये तो काफी heavy लग रहा है। आप ठीक हैं ना?',
      'अच्छा हुआ आपने बताया। बात करनी हो तो मैं यहीं हूँ।',
      'कोई जल्दी नहीं है, आराम से। ठीक है?',
    ],
  },
};

function demoReplies(chat, tone, language) {
  const bank = (DEMO_BANK[language] || DEMO_BANK.English)[tone] || DEMO_BANK.English.Friendly;
  return bank.slice(0, 3);
}

module.exports = { suggestReplies, TONES, LANGUAGES };
