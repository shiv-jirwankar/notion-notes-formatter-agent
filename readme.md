# Notion AI Notes Formatter Agent

An AI-powered automation tool that converts **raw study notes into structured, beautifully formatted Notion pages**.

This project uses **TypeScript, OpenAI, and the Notion API** to automatically analyze notes, detect structure, and push formatted content into a Notion page.

---

# 🚀 Features

* Automatically formats raw notes
* Detects headings, lists, and sections
* Adds structured Notion blocks
* Applies consistent formatting rules
* Sends formatted notes directly to a Notion page
* Fully automated workflow

Example workflow:

```
Raw Notes
   ↓
AI Formatter
   ↓
Structured JSON
   ↓
Notion Block Builder
   ↓
Notion Page
```

---

# 🧠 How It Works

1. Raw notes are provided to the AI.
2. The AI analyzes and converts them into structured JSON blocks.
3. The application converts those blocks into official Notion block objects.
4. The Notion API appends the formatted blocks to a Notion page.

Pipeline:

```
Raw Notes
   ↓
OpenAI Formatter
   ↓
JSON Structure
   ↓
Notion Block Builder
   ↓
Notion API
```

---

# 📦 Tech Stack

* TypeScript
* Node.js
* OpenAI API
* Notion API
* dotenv

---

# 📁 Project Structure

```
notion-notes-agent
│
├── src
│   ├── index.ts
│
│   ├── prompts
│   │   └── notionFormatterPrompt.ts
│
│   ├── services
│   │   ├── openaiService.ts
│   │   └── notionService.ts
│
│   └── utils
│       └── notionBlockBuilder.ts
│
├── .env
├── .gitignore
├── package.json
└── tsconfig.json
```

---

# ⚙️ Installation

Clone or create the project:

```
mkdir notion-notes-agent
cd notion-notes-agent
npm init -y
```

Install dependencies:

```
npm install @notionhq/client openai dotenv
npm install -D typescript ts-node @types/node
```

Initialize TypeScript:

```
npx tsc --init
```

---

# 🔐 Environment Variables

Create a `.env` file in the root folder.

Example:

```
OPENAI_API_KEY=your_openai_api_key
NOTION_API_KEY=your_notion_integration_token
NOTION_PAGE_ID=your_notion_page_id
```

---

# 🧾 Getting Your Notion Credentials

## Create Notion Integration

Go to:

https://www.notion.so/my-integrations

Create a new integration and copy the **Internal Integration Token**.

Add this token as:

```
NOTION_API_KEY
```

---

## Get the Notion Page ID

Open your Notion page in a browser.

Example URL:

```
https://www.notion.so/My-Notes-3223ab52a9cc80bc8145d17d029d7512
```

The **last 32 characters** are the page ID.

```
3223ab52a9cc80bc8145d17d029d7512
```

---

## Give Integration Access

Inside your Notion page:

```
Top Right → ••• → Connections → Add Integration
```

Without this step the API will fail.

---

# ▶️ Running the Project

Add a start script in `package.json`:

```
"scripts": {
  "start": "ts-node src/index.ts"
}
```

Run the agent:

```
npm run start
```

Expected console output:

```
Formatting notes with AI...
AI produced structured blocks
Converted to Notion blocks
Notes successfully added to Notion
```

Your Notion page will be updated automatically.

---

# ✏️ Example Input

```
model context protocol

definition
protocol connecting ai models with tools

benefits
standard interface
tool reuse
simpler agents
```

---

# 🧾 Example Output in Notion

```
# Model Context Protocol

## Definition
Protocol connecting AI models with external tools.

## Benefits
• Standard interface  
• Reusable tools  
• Simpler agents
```

---

# 🔒 Security Notes

Never commit your `.env` file to Git.

Add this to `.gitignore`:

```
node_modules
.env
dist
```

If you accidentally expose your API key, rotate it immediately.

---

# 💡 Future Improvements

This project can easily evolve into a **full AI knowledge assistant**.

Possible improvements:

* Automatically read existing Notion pages
* Auto-reformat messy notes
* Generate tables automatically
* Highlight key concepts
* Generate summaries and flashcards
* Create revision sheets

Future pipeline:

```
Notion Page
   ↓
AI Structure Analyzer
   ↓
AI Formatter
   ↓
Updated Notion Page
```

---

# 📜 License

MIT License

---

# 🙌 Author

Built as an AI automation project for structured note-taking using Notion and LLMs.
