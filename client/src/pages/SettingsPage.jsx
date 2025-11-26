import { useEffect, useState } from "react";
import axios from "axios";
import { Save, CheckCircle2 } from "lucide-react";

export default function SettingsPage() {
	const [settings, setSettings] = useState(null);
	const [saving, setSaving] = useState(false);
	const [saved, setSaved] = useState(false);

	useEffect(() => {
		fetchSettings();
	}, []);

	const fetchSettings = async () => {
		try {
			const { data } = await axios.get("/api/settings");
			setSettings(data);
		} catch (error) {
			console.error("Failed to fetch settings", error);
		}
	};

	const handleSave = async () => {
		setSaving(true);
		try {
			await axios.post("/api/settings", settings);
			setSaved(true);
			setTimeout(() => setSaved(false), 2000);
		} catch (error) {
			alert("Failed to save settings");
		} finally {
			setSaving(false);
		}
	};

	const updateSetting = (key, value) => {
		setSettings({ ...settings, [key]: value });
	};

	if (!settings) return <div className="text-center py-20">Loading...</div>;

	return (
		<div className="max-w-3xl mx-auto">
			<header className="mb-8 flex justify-between items-center">
				<div>
					<h2 className="text-3xl font-serif font-bold mb-2">设置</h2>
					<p className="text-stone-500">配置你的 AI 服务和偏好设置</p>
				</div>

				<button onClick={handleSave} disabled={saving} className="flex items-center gap-2 bg-ink text-white px-6 py-3 rounded-xl font-medium hover:bg-stone-800 transition-all disabled:opacity-50">
					{saved ? <CheckCircle2 size={18} /> : <Save size={18} />}
					{saved ? "已保存" : "保存设置"}
				</button>
			</header>

			<div className="space-y-6">
				{/* AI Provider Section */}
				<div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100">
					<h3 className="text-xl font-bold mb-4">AI 模型配置</h3>

					<div className="mb-6">
						<label className="block text-sm font-bold text-stone-700 mb-2">AI 提供商</label>
						<select value={settings.aiProvider} onChange={(e) => updateSetting("aiProvider", e.target.value)} className="w-full p-3 bg-stone-50 rounded-xl border-transparent focus:bg-white focus:border-ink focus:ring-0">
							<option value="ollama">Ollama (本地)</option>
							<option value="openai">OpenAI</option>
							<option value="gemini">Google Gemini</option>
						</select>
					</div>

					{/* OpenAI Settings */}
					{settings.aiProvider === "openai" && (
						<div className="space-y-4 p-4 bg-stone-50 rounded-xl">
							<h4 className="font-bold text-stone-700">OpenAI 配置</h4>
							<div>
								<label className="block text-sm font-medium text-stone-600 mb-1">API Key</label>
								<input type="password" value={settings.openaiApiKey || ""} onChange={(e) => updateSetting("openaiApiKey", e.target.value)} placeholder="sk-..." className="w-full p-3 bg-white rounded-lg border border-stone-200 font-mono text-sm" />
							</div>
							<div>
								<label className="block text-sm font-medium text-stone-600 mb-1">Base URL</label>
								<input type="text" value={settings.openaiBaseUrl || ""} onChange={(e) => updateSetting("openaiBaseUrl", e.target.value)} placeholder="https://api.openai.com/v1" className="w-full p-3 bg-white rounded-lg border border-stone-200 font-mono text-sm" />
							</div>
							<div>
								<label className="block text-sm font-medium text-stone-600 mb-1">模型</label>
								<input type="text" value={settings.openaiModel || ""} onChange={(e) => updateSetting("openaiModel", e.target.value)} placeholder="gpt-4-turbo-preview" className="w-full p-3 bg-white rounded-lg border border-stone-200 font-mono text-sm" />
							</div>
						</div>
					)}

					{/* Gemini Settings */}
					{settings.aiProvider === "gemini" && (
						<div className="space-y-4 p-4 bg-stone-50 rounded-xl">
							<h4 className="font-bold text-stone-700">Gemini 配置</h4>
							<div>
								<label className="block text-sm font-medium text-stone-600 mb-1">API Key</label>
								<input type="password" value={settings.geminiApiKey || ""} onChange={(e) => updateSetting("geminiApiKey", e.target.value)} placeholder="AIza..." className="w-full p-3 bg-white rounded-lg border border-stone-200 font-mono text-sm" />
							</div>
							<div>
								<label className="block text-sm font-medium text-stone-600 mb-1">模型</label>
								<input type="text" value={settings.geminiModel || ""} onChange={(e) => updateSetting("geminiModel", e.target.value)} placeholder="gemini-pro" className="w-full p-3 bg-white rounded-lg border border-stone-200 font-mono text-sm" />
							</div>
						</div>
					)}

					{/* Ollama Settings */}
					{settings.aiProvider === "ollama" && (
						<div className="space-y-4 p-4 bg-green-50 rounded-xl border border-green-200">
							<h4 className="font-bold text-green-800">Ollama 配置 (本地)</h4>
							<div>
								<label className="block text-sm font-medium text-green-700 mb-1">Base URL</label>
								<input type="text" value={settings.ollamaBaseUrl || ""} onChange={(e) => updateSetting("ollamaBaseUrl", e.target.value)} placeholder="http://localhost:11434" className="w-full p-3 bg-white rounded-lg border border-green-200 font-mono text-sm" />
							</div>
							<div>
								<label className="block text-sm font-medium text-green-700 mb-1">模型名称</label>
								<input type="text" value={settings.ollamaModel || ""} onChange={(e) => updateSetting("ollamaModel", e.target.value)} placeholder="llama2, mistral, qwen, etc." className="w-full p-3 bg-white rounded-lg border border-green-200 font-mono text-sm" />
								<p className="text-xs text-green-600 mt-1">
									💡 确保 Ollama 正在运行：<code className="bg-white px-1 rounded">ollama serve</code>
								</p>
							</div>
						</div>
					)}
				</div>

				{/* TTS Section */}
				<div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100">
					<h3 className="text-xl font-bold mb-4">语音合成 (TTS)</h3>

					<div className="mb-4">
						<label className="block text-sm font-bold text-stone-700 mb-2">TTS 提供商</label>
						<select value={settings.ttsProvider} onChange={(e) => updateSetting("ttsProvider", e.target.value)} className="w-full p-3 bg-stone-50 rounded-xl border-transparent focus:bg-white focus:border-ink">
							<option value="openai">OpenAI TTS</option>
							<option value="mock">模拟模式 (无音频)</option>
						</select>
					</div>

					{settings.ttsProvider === "openai" && (
						<div>
							<label className="block text-sm font-bold text-stone-700 mb-2">语音角色</label>
							<select value={settings.voiceId} onChange={(e) => updateSetting("voiceId", e.target.value)} className="w-full p-3 bg-stone-50 rounded-xl border-transparent focus:bg-white focus:border-ink">
								<option value="alloy">Alloy (中性)</option>
								<option value="echo">Echo (男声)</option>
								<option value="fable">Fable (英式)</option>
								<option value="onyx">Onyx (低沉)</option>
								<option value="nova">Nova (女声)</option>
								<option value="shimmer">Shimmer (清晰)</option>
							</select>
						</div>
					)}
				</div>

				{/* General Settings */}
				<div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100">
					<h3 className="text-xl font-bold mb-4">通用设置</h3>

					<div className="space-y-4">
						<div>
							<label className="block text-sm font-bold text-stone-700 mb-2">总结风格</label>
							<select value={settings.summaryStyle} onChange={(e) => updateSetting("summaryStyle", e.target.value)} className="w-full p-3 bg-stone-50 rounded-xl border-transparent focus:bg-white focus:border-ink">
								<option value="bullet">要点总结</option>
								<option value="simple">简单解释 (ELI5)</option>
								<option value="tech">技术深度分析</option>
								<option value="detailed">详细总结</option>
							</select>
						</div>

						<div>
							<label className="block text-sm font-bold text-stone-700 mb-2">总结长度</label>
							<select value={settings.summaryLength} onChange={(e) => updateSetting("summaryLength", e.target.value)} className="w-full p-3 bg-stone-50 rounded-xl border-transparent focus:bg-white focus:border-ink">
								<option value="short">简短</option>
								<option value="medium">中等</option>
								<option value="long">详细</option>
							</select>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
