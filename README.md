# 🛡️ Lurk — AI-Powered Website Security Analyzer

<p align="center">
  <img src="./welcome.gif" alt="Lurk Welcome Animation" width="420" />
</p>

<p align="center">
  <strong>Stay Safe. Detect Threats. Browse Smarter.</strong>
</p>

<p align="center">
  An AI-powered Telegram bot that analyzes suspicious URLs and helps identify phishing websites, malware threats, and potential online security risks.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Runtime-Cloudflare%20Workers-F38020?style=for-the-badge&logo=cloudflare&logoColor=white" />
  <img src="https://img.shields.io/badge/AI-Llama%203.1-blue?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Platform-Telegram-26A5E4?style=for-the-badge&logo=telegram&logoColor=white" />
  <img src="https://img.shields.io/badge/Language-JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" />
</p>

---

## 📌 Overview

**Lurk** is a Telegram-based website security analysis bot designed to help users identify potentially dangerous websites before interacting with them.

By combining Google Safe Browsing, Cloudflare Workers AI, and automated website inspection, Lurk evaluates suspicious URLs and generates AI-assisted security reports.

Simply send a website URL to the bot, and Lurk will analyze available security signals and provide a risk assessment with practical recommendations.

## ✨ Features

- 🔍 **URL Analysis** — Analyze submitted website URLs for potential security risks.
- 🛡️ **Google Safe Browsing** — Check URLs against known malware, social engineering, and unwanted software threats.
- 🤖 **AI-Powered Analysis** — Generate security assessments using Cloudflare Workers AI and Llama 3.1.
- 🌐 **Website Inspection** — Examine retrieved HTML for potentially suspicious elements.
- ⚠️ **Risk Assessment** — Receive an AI-generated risk verdict and score from 0 to 10.
- 📊 **Security Indicators** — Detect password fields, login forms, external form actions, suspicious iframes, and URL patterns.
- 📬 **Telegram Integration** — Receive analysis reports directly through an interactive Telegram bot.
- ⚡ **Asynchronous Processing** — Process website analysis jobs through Cloudflare Durable Objects.
- 🚦 **Rate Limiting** — Limit each user to 5 website checks per minute.
- 🔐 **Webhook Verification** — Verify incoming Telegram webhook requests using a secret token.
- 📏 **Output Management** — Keep responses within Telegram's message length limits.

## ⚙️ Tech Stack

| Technology | Purpose |
|---|---|
| JavaScript (ES Modules) | Core application logic |
| Cloudflare Workers | Serverless execution environment |
| Cloudflare Workers AI | AI-powered website analysis |
| Llama 3.1 8B Instruct | Language model for security reports |
| Google Safe Browsing API | Known threat detection |
| Cloudflare Durable Objects | Job queue and rate limiting |
| Telegram Bot API | User interaction and notifications |
| Wrangler CLI | Development and deployment |

## 🏗️ Architecture

Lurk uses a serverless architecture powered by Cloudflare Workers.

```text
                  ┌──────────────────┐
                  │   Telegram User  │
                  └────────┬─────────┘
                           │
                           ▼
                  ┌──────────────────┐
                  │  Telegram Bot   │
                  └────────┬─────────┘
                           │
                           ▼
                  ┌──────────────────┐
                  │ Cloudflare Worker│
                  └────────┬─────────┘
                           │
                           ▼
                  ┌──────────────────┐
                  │  Website Queue   │
                  │  Durable Object  │
                  └────────┬─────────┘
                           │
                ┌──────────┼──────────┐
                ▼          ▼          ▼
          ┌──────────┐ ┌────────┐ ┌──────────┐
          │ Safe URL │ │ Google │ │Cloudflare│
          │ Fetching │ │  Safe  │ │ Workers  │
          │ & HTML   │ │Browsing│ │    AI    │
          │ Analysis │ │  API   │ │          │
          └────┬─────┘ └───┬────┘ └────┬─────┘
               │           │           │
               └───────────┼───────────┘
                           ▼
                  ┌──────────────────┐
                  │ Security Report  │
                  └────────┬─────────┘
                           │
                           ▼
                  ┌──────────────────┐
                  │ Telegram Results │
                  └──────────────────┘
```

## 🔄 How It Works

1. A user sends a website URL to the Lurk Telegram bot.
2. The Cloudflare Worker receives and validates the Telegram webhook request.
3. The URL is added to the processing queue.
4. Lurk retrieves available website HTML content and extracts basic security indicators.
5. Google Safe Browsing checks the submitted URL against known threat categories.
6. Cloudflare Workers AI analyzes the collected information using Llama 3.1.
7. Lurk generates a security report and sends it back to the user through Telegram.

## 📁 Project Structure

```text
Lurk/
│
├── bot.js              # Telegram bot interaction and commands
├── worker.js           # Main Cloudflare Worker entry point
├── WebsiteQueue.js     # Website analysis queue and AI processing
├── safeFetch.js        # Website fetching and URL validation
│
├── wrangler.toml       # Cloudflare Workers configuration
├── package.json        # Project dependencies and scripts
├── package-lock.json   # Dependency lock file
├── .gitignore          # Ignored files and environment variables
│
├── welcome.gif         # Telegram welcome animation
└── README.md           # Project documentation
```

## 🚀 Getting Started

### Prerequisites

Before deploying Lurk, make sure you have:

- [Node.js](https://nodejs.org/) installed.
- A [Cloudflare](https://dash.cloudflare.com/) account.
- A Telegram bot token from [@BotFather](https://t.me/BotFather).
- A Google Safe Browsing API key.
- Cloudflare Workers AI access.

### 1. Clone the Repository

```bash
git clone https://github.com/N0CTURNEE/Lurk.git
```

```bash
cd Lurk
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Authenticate with Cloudflare

```bash
npx wrangler login
```

Follow the browser instructions to authorize Wrangler.

### 4. Configure Environment Secrets

Lurk requires three secrets:

| Secret | Description |
|---|---|
| `TELEGRAM_BOT_TOKEN` | Telegram bot authentication token |
| `SAFE_BROWSING_KEY` | Google Safe Browsing API key |
| `WEBHOOK_SECRET` | Secret token used to verify Telegram webhook requests |

Add each secret using Wrangler:

```bash
npx wrangler secret put TELEGRAM_BOT_TOKEN
```

```bash
npx wrangler secret put SAFE_BROWSING_KEY
```

```bash
npx wrangler secret put WEBHOOK_SECRET
```

Enter the corresponding value when prompted.

**Important:** Never commit API keys, bot tokens, or private environment variables to GitHub.

### 5. Deploy to Cloudflare Workers

```bash
npm run deploy
```

After deployment, Wrangler will provide your Worker URL.

It should look similar to:

```text
https://lurk.YOUR_SUBDOMAIN.workers.dev
```

### 6. Configure the Telegram Webhook

Replace the placeholders with your actual Telegram bot token, Worker URL, and webhook secret:

```bash
curl -X POST "https://api.telegram.org/bot<TELEGRAM_BOT_TOKEN>/setWebhook" \
-d "url=<YOUR_WORKER_URL>" \
-d "secret_token=<WEBHOOK_SECRET>"
```

The webhook secret must match the `WEBHOOK_SECRET` configured in Cloudflare.

Your Lurk bot is now ready to receive messages.

## 🧪 Local Development

To run the project locally:

```bash
npm run dev
```

For local development, create a `.dev.vars` file in the project root:

```env
TELEGRAM_BOT_TOKEN=your_telegram_bot_token
SAFE_BROWSING_KEY=your_google_safe_browsing_key
WEBHOOK_SECRET=your_webhook_secret
```

Keep this file private. It is excluded from Git through `.gitignore`.

## 📊 Analysis Report

Lurk generates structured security reports containing:

- **Verdict:** Safe, Medium Risk, High Risk, or Suspicious.
- **Risk Score:** AI-generated score from 0 to 10.
- **Minor Issues:** Potentially concerning website characteristics.
- **Technical Analysis:** Findings based on available website information.
- **Recommendations:** Practical security guidance for end-users and website administrators.

## ⚠️ Security Disclaimer

Lurk is an educational and informational security analysis tool.

- An unlisted URL does not necessarily mean that a website is safe.
- AI-generated assessments may contain inaccuracies.
- Website inspection is based on limited HTML content and observable indicators.
- Google Safe Browsing results depend on the availability and coverage of its threat database.
- A risk score is an automated assessment, not a definitive security certification.

**Always exercise caution when visiting unfamiliar websites or entering sensitive information online.**


<p align="left">
  <a href="https://github.com/N0CTURNEE">
    <img src="https://img.shields.io/badge/GitHub-N0CTURNEE-181717?style=for-the-badge&logo=github" />
  </a>
  <a href="https://t.me/Matineai">
    <img src="https://img.shields.io/badge/Telegram-Matineai-26A5E4?style=for-the-badge&logo=telegram" />
  </a>
</p>

---

<p align="center">
  <strong>🛡️ Lurk — Stay Aware. Stay Secure.</strong>
</p>
