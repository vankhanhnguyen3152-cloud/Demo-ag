"use client";

export interface ChatSettings {
  model: string;
  systemPrompt: string;
  temperature: number;
  maxTokens: number;
}

interface ChatConfigProps {
  settings: ChatSettings;
  onChange: (settings: ChatSettings) => void;
}

const MODELS = [
  { value: "gpt-4o-mini", label: "GPT-4o Mini", desc: "Fast & cost-effective" },
  { value: "gpt-4o", label: "GPT-4o", desc: "Most capable" },
  { value: "gpt-4-turbo", label: "GPT-4 Turbo", desc: "Balanced performance" },
  { value: "gpt-3.5-turbo", label: "GPT-3.5 Turbo", desc: "Legacy fast model" },
];

const PRESETS = [
  {
    label: "Precise",
    icon: "🎯",
    settings: { temperature: 0.2, systemPrompt: "You are a precise assistant. Provide accurate, concise, and factual answers. Avoid speculation." },
  },
  {
    label: "Balanced",
    icon: "⚖️",
    settings: { temperature: 0.7, systemPrompt: "You are a helpful, friendly assistant. Provide clear and informative responses." },
  },
  {
    label: "Creative",
    icon: "🎨",
    settings: { temperature: 1.2, systemPrompt: "You are a creative assistant. Think outside the box, use analogies, and explore imaginative ideas." },
  },
  {
    label: "Coder",
    icon: "💻",
    settings: { temperature: 0.3, systemPrompt: "You are an expert software engineer. Provide clean, well-commented code with explanations. Focus on best practices." },
  },
];

export default function ChatConfig({ settings, onChange }: ChatConfigProps) {
  const update = (partial: Partial<ChatSettings>) =>
    onChange({ ...settings, ...partial });

  return (
    <aside className="w-80 min-w-72 bg-gray-900 border-r border-gray-700 flex flex-col overflow-y-auto">
      {/* Header */}
      <div className="p-5 border-b border-gray-700">
        <h2 className="text-white font-semibold text-lg flex items-center gap-2">
          <span>⚙️</span> Chat Settings
        </h2>
        <p className="text-gray-400 text-xs mt-1">Customize your AI interaction</p>
      </div>

      <div className="p-5 space-y-6">
        {/* Presets */}
        <section>
          <label className="text-gray-300 text-sm font-medium block mb-3">
            Quick Presets
          </label>
          <div className="grid grid-cols-2 gap-2">
            {PRESETS.map((preset) => (
              <button
                key={preset.label}
                onClick={() =>
                  update({
                    temperature: preset.settings.temperature,
                    systemPrompt: preset.settings.systemPrompt,
                  })
                }
                className="flex flex-col items-center gap-1 p-3 rounded-lg bg-gray-800 hover:bg-indigo-600 text-gray-300 hover:text-white transition-all border border-gray-700 hover:border-indigo-500 text-xs font-medium"
              >
                <span className="text-lg">{preset.icon}</span>
                {preset.label}
              </button>
            ))}
          </div>
        </section>

        {/* Model Selection */}
        <section>
          <label className="text-gray-300 text-sm font-medium block mb-2">
            Model
          </label>
          <div className="space-y-2">
            {MODELS.map((m) => (
              <button
                key={m.value}
                onClick={() => update({ model: m.value })}
                className={`w-full flex items-center justify-between p-3 rounded-lg border text-sm transition-all ${
                  settings.model === m.value
                    ? "bg-indigo-600 border-indigo-500 text-white"
                    : "bg-gray-800 border-gray-700 text-gray-300 hover:border-indigo-500 hover:text-white"
                }`}
              >
                <span className="font-medium">{m.label}</span>
                <span className="text-xs opacity-70">{m.desc}</span>
              </button>
            ))}
          </div>
        </section>

        {/* Temperature */}
        <section>
          <label className="text-gray-300 text-sm font-medium flex justify-between mb-2">
            Temperature
            <span className="text-indigo-400 font-mono">{settings.temperature.toFixed(1)}</span>
          </label>
          <input
            type="range"
            min="0"
            max="2"
            step="0.1"
            value={settings.temperature}
            onChange={(e) => update({ temperature: parseFloat(e.target.value) })}
            className="w-full accent-indigo-500"
          />
          <div className="flex justify-between text-gray-500 text-xs mt-1">
            <span>0.0 Precise</span>
            <span>1.0 Balanced</span>
            <span>2.0 Creative</span>
          </div>
        </section>

        {/* Max Tokens */}
        <section>
          <label className="text-gray-300 text-sm font-medium flex justify-between mb-2">
            Max Tokens
            <span className="text-indigo-400 font-mono">{settings.maxTokens}</span>
          </label>
          <input
            type="range"
            min="256"
            max="4096"
            step="256"
            value={settings.maxTokens}
            onChange={(e) => update({ maxTokens: parseInt(e.target.value) })}
            className="w-full accent-indigo-500"
          />
          <div className="flex justify-between text-gray-500 text-xs mt-1">
            <span>256</span>
            <span>2048</span>
            <span>4096</span>
          </div>
        </section>

        {/* System Prompt */}
        <section>
          <label className="text-gray-300 text-sm font-medium block mb-2">
            System Prompt
          </label>
          <textarea
            value={settings.systemPrompt}
            onChange={(e) => update({ systemPrompt: e.target.value })}
            rows={6}
            placeholder="Describe the AI's role, persona, or instructions..."
            className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-gray-200 text-sm placeholder-gray-500 focus:outline-none focus:border-indigo-500 resize-none leading-relaxed"
          />
        </section>

        {/* Active config summary */}
        <section className="bg-gray-800 rounded-lg p-3 border border-gray-700">
          <p className="text-gray-400 text-xs font-medium mb-2">Active Config</p>
          <div className="space-y-1 text-xs">
            <div className="flex justify-between">
              <span className="text-gray-500">Model</span>
              <span className="text-gray-200 font-mono">{settings.model}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Temp</span>
              <span className="text-gray-200 font-mono">{settings.temperature}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Tokens</span>
              <span className="text-gray-200 font-mono">{settings.maxTokens}</span>
            </div>
          </div>
        </section>
      </div>
    </aside>
  );
}
