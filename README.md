# CopilotKit Chat App

A customizable AI chat web application built with [CopilotKit](https://copilotkit.ai) and Next.js.

## Features

- 💬 **Real-time AI chat** powered by CopilotKit and OpenAI
- ⚙️ **Live customization panel** — adjust settings without reloading:
  - **Model selection**: GPT-4o Mini, GPT-4o, GPT-4 Turbo, GPT-3.5 Turbo
  - **Temperature**: 0.0 (precise) → 2.0 (creative)
  - **Max tokens**: 256 – 4096
  - **System prompt**: fully editable AI instructions
- 🎯 **Quick presets**: Precise, Balanced, Creative, Coder
- 🌙 **Dark mode** UI built with Tailwind CSS

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Set up your API key

```bash
cp .env.local.example .env.local
```

Edit `.env.local` and add your OpenAI API key:

```
OPENAI_API_KEY=sk-your-key-here
```

### 3. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
app/
  api/copilotkit/route.ts   # CopilotKit backend (model selection via query param)
  page.tsx                  # Entry point
  layout.tsx                # Root layout
  globals.css               # Global styles + CopilotKit theme overrides
components/
  ChatInterface.tsx         # Main UI — wraps CopilotKit + config panel
  ChatConfig.tsx            # Sidebar config panel (model, temp, system prompt)
```

## How Customization Works

| Feature | Mechanism |
|---|---|
| Model | Query param on runtime URL (`/api/copilotkit?model=gpt-4o`) |
| Temperature | `forwardedParameters` prop on `<CopilotKit>` |
| System prompt | `instructions` prop on `<CopilotChat>` |
| Preset | Updates temperature + system prompt together |

## Tech Stack

- [Next.js 16](https://nextjs.org) (App Router)
- [CopilotKit](https://copilotkit.ai) v1.52
- [OpenAI](https://platform.openai.com) API
- [Tailwind CSS](https://tailwindcss.com) v4
