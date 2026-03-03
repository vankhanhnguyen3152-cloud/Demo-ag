"use client";

import { useState } from "react";
import { CopilotKit } from "@copilotkit/react-core";
import { CopilotChat } from "@copilotkit/react-ui";
import "@copilotkit/react-ui/styles.css";
import ChatConfig, { ChatSettings } from "./ChatConfig";

const DEFAULT_SETTINGS: ChatSettings = {
  model: "gpt-4o-mini",
  systemPrompt: "You are a helpful, friendly AI assistant. Answer questions clearly and concisely.",
  temperature: 0.7,
  maxTokens: 2048,
};

export default function ChatInterface() {
  const [settings, setSettings] = useState<ChatSettings>(DEFAULT_SETTINGS);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const runtimeUrl = `/api/copilotkit?model=${encodeURIComponent(settings.model)}`;

  return (
    <div className="flex h-screen bg-gray-950 text-white">
      {/* Sidebar toggle for mobile */}
      <button
        onClick={() => setSidebarOpen((v) => !v)}
        className="absolute top-4 left-4 z-10 md:hidden bg-gray-800 hover:bg-gray-700 text-white p-2 rounded-lg"
        aria-label="Toggle settings"
      >
        ⚙️
      </button>

      {/* Config Panel */}
      <div className={`${sidebarOpen ? "flex" : "hidden"} md:flex flex-shrink-0`}>
        <ChatConfig settings={settings} onChange={setSettings} />
      </div>

      {/* Chat Area */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="flex items-center justify-between px-6 py-4 border-b border-gray-800 bg-gray-900">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen((v) => !v)}
              className="hidden md:flex items-center justify-center w-8 h-8 rounded-lg hover:bg-gray-700 text-gray-400 hover:text-white transition-colors"
              aria-label="Toggle sidebar"
            >
              ☰
            </button>
            <div>
              <h1 className="font-semibold text-white">CopilotKit Chat</h1>
              <p className="text-gray-400 text-xs">
                {settings.model} · temp {settings.temperature} · {settings.maxTokens} tokens
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-green-400 text-xs">Connected</span>
          </div>
        </header>

        {/* CopilotKit wraps the chat so changing key resets chat on config change */}
        <div className="flex-1 overflow-hidden">
          <CopilotKit
            key={runtimeUrl}
            runtimeUrl={runtimeUrl}
            forwardedParameters={{ temperature: settings.temperature }}
          >
            <CopilotChat
              instructions={settings.systemPrompt}
              labels={{
                title: "AI Assistant",
                initial: "Hello! I'm your AI assistant. How can I help you today?",
                placeholder: "Type a message...",
              }}
              className="h-full copilot-chat-custom"
            />
          </CopilotKit>
        </div>
      </main>
    </div>
  );
}
