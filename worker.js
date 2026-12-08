import { handleMessage, sendMessage, sendGif } from "./bot.js";
import { WebsiteQueue } from "./WebsiteQueue.js";

export default {
  async fetch(request, env) {
    if (request.method !== "POST") return new Response("OK");

    if (!env.WEBHOOK_SECRET || request.headers.get("X-Telegram-Bot-Api-Secret-Token") !== env.WEBHOOK_SECRET) {
      return new Response("Forbidden", { status: 403 });
    }

    let body;
    try {
      body = await request.json();
    } catch {
      return new Response("OK");
    }

    if (!body?.message) return new Response("OK");

    const data = handleMessage(body);
    if (!data) return new Response("OK");

    // اگر GIF خوشامدگویی دارد
    if (data.gif) {
      await sendGif(data.chat_id, data.gif, env.TELEGRAM_BOT_TOKEN, data.caption, data.showKeyboard);
      return new Response("OK");
    }

    // اگر پیام متنی جواب مستقیم دارد
    if (data.reply) {
      await sendMessage(data.chat_id, data.reply, env.TELEGRAM_BOT_TOKEN, data.showCancel);
      return new Response("OK");
    }

    // اگر URL ارسال شد
    if (!data.url) return new Response("OK");

    // گرفتن instance از WebsiteQueue
    const id = env.WEBSITE_QUEUE.idFromName("MAIN_QUEUE");
    const obj = env.WEBSITE_QUEUE.get(id);

    // ارسال درخواست به WebsiteQueue
    const queued = await obj.fetch(new Request("https://queue", {
      method: "POST",
      body: JSON.stringify({ chat_id: data.chat_id, url: data.url })
    }));

    if (queued.status === 429) {
      await sendMessage(data.chat_id, "⚠️ Too many requests. Please wait a minute.", env.TELEGRAM_BOT_TOKEN);
      return new Response("OK");
    }

    // پیام اولیه به کاربر
    await sendMessage(
      data.chat_id,
      "🔍 The website is currently being scanned.\nPlease wait...\n\n👇🏼",
      env.TELEGRAM_BOT_TOKEN
    );

    return new Response("OK");
  }
};

export { WebsiteQueue };
