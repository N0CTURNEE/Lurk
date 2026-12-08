# Lurk

ربات تلگرام برای بررسی سایت‌های مشکوک و فیشینگ، روی Cloudflare Workers، با Google Safe Browsing و Workers AI.

## راه‌اندازی

```bash
npm install
npx wrangler login
npx wrangler secret put TELEGRAM_BOT_TOKEN
npx wrangler secret put SAFE_BROWSING_KEY
npx wrangler secret put WEBHOOK_SECRET
npm run deploy
curl "https://api.telegram.org/bot<TOKEN>/setWebhook" -d "url=<WORKER_URL>" -d "secret_token=<WEBHOOK_SECRET>"
```

`WEBHOOK_SECRET` الزامی است. هر کاربر حداکثر ۵ بررسی در دقیقه دارد.

## توجه

نتیجه قطعی نیست. «تهدیدی ثبت نشده» به معنی امن بودن سایت نیست و گزارش هوش مصنوعی ممکن است اشتباه باشد.
