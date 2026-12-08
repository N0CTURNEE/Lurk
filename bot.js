export function handleMessage(update) {
  const message = update.message;
  if (!message || !message.text) return null;

  const chatId = message.chat.id;
  const firstName = message.from?.first_name || "there";
  const text = message.text.trim();

  // START
  if (text === "/start") {

    return {
      chat_id: chatId,
      gif: "https://raw.githubusercontent.com/matinebadi/LurkGIF/main/welcome.gif",
      caption: `👋 Hi, ${firstName}!\n\n
๛ I'm Lurk\n\n
‼️ I can help you detect suspicious websites and analyze potential threats quickly and safely.\n\n
⚠️ Simply send me a URL, and I will scan it for phishing, malware, and other online risks.\n\n
💡 Stay safe online with my guidance and instant website checks!`,
      showKeyboard: true 
    };
  }

  if (text === "🔎 Check Website") {

    return {
      chat_id: chatId,
      reply: "Please send the website URL you want to analyze.",
      showCancel: true 
    };
  }

  if (text === "👨‍💻 About Dev") {
    return {
      chat_id: chatId,
      reply: `💡 Hey ${firstName}!\n\n
I'm the developer of Lurk. You can check out my projects on GitHub or contact me on Telegram for any questions or suggestions.\n\n
GitHub: https://github.com/N0CTURNEE\n
Telegram: https://t.me/Matineai\n\n
‼️ Feel free to reach out anytime!`
    };
  }

  if (text === "❌ Cancel") {

    return {
      chat_id: chatId,
      reply: "Operation canceled. Back to the main menu.",
      showKeyboard: true 
    };
  }

  if (/^https?:\/\//i.test(text)) {
    return { chat_id: chatId, url: text };
  }

  return { chat_id: chatId, reply: "Unknown input. Please use the menu commands." };
}


export async function sendMessage(chatId, text, token, showCancel = false) {
  let keyboard;

  if (showCancel) {
    keyboard = [[{ text: "❌ Cancel" }]];
  } else {
    keyboard = [[{ text: "🔎 Check Website" }, { text: "👨‍💻 About Dev" }]];
  }

  await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      text,
      reply_markup: { keyboard, resize_keyboard: true, one_time_keyboard: true }
    })
  });
}

export async function sendGif(chatId, gifUrl, token, caption = "", showKeyboard = false) {
  const payload = { chat_id: chatId, animation: gifUrl };
  if (caption) payload.caption = caption;

  if (showKeyboard) {
    payload.reply_markup = {
      keyboard: [[{ text: "🔎 Check Website" }, { text: "👨‍💻 About Dev" }]],
      resize_keyboard: true,
      one_time_keyboard: true
    };
  }

  await fetch(`https://api.telegram.org/bot${token}/sendAnimation`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
}

export async function sendPhoto(chatId, buffer, token, caption = "Website screenshot is received, analysis in progress...") {
  const form = new FormData();
  form.append("chat_id", chatId);
  form.append("photo", new Blob([buffer], { type: "image/png" }), "screenshot.png");
  if (caption) form.append("caption", caption);
  await fetch(`https://api.telegram.org/bot${token}/sendPhoto`, { method: "POST", body: form });
}
