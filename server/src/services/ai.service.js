const OpenAI = require("openai");
const axios = require("axios");
const fs = require("fs");
const path = require("path");
const { v4: uuidv4 } = require("uuid");
const { PrismaClient } = require("@prisma/client");
const { generateSilentMP3 } = require("../utils/mp3-generator");

const prisma = new PrismaClient();

class AIService {
	constructor() {
		this.settings = null;
	}

	async loadSettings(forceRefresh = false) {
		if (!this.settings || forceRefresh) {
			this.settings = await prisma.settings.findUnique({ where: { id: "default" } });
			if (!this.settings) {
				this.settings = await prisma.settings.create({ data: { id: "default" } });
			}
		}
		return this.settings;
	}

	// Clear cache when settings are updated
	clearCache() {
		this.settings = null;
	}

	async generateSummary(text, style = "bullet", length = "medium") {
		const settings = await this.loadSettings();
		const provider = settings.aiProvider;

		const prompts = {
			bullet: "Summarize the following text into bullet points.",
			simple: "Explain this to a middle school student.",
			tech: "Analyze this from a technical perspective.",
			detailed: "Provide a detailed summary.",
		};

		const lengthMaxTokens = {
			short: 150,
			medium: 300,
			long: 600,
		};

		const systemPrompt = "You are a helpful podcast script writer. " + prompts[style];
		const userPrompt = text.substring(0, 12000);
		const maxTokens = lengthMaxTokens[length] || 300;

		try {
			switch (provider) {
				case "openai":
					return await this.summarizeWithOpenAI(settings, systemPrompt, userPrompt, maxTokens);
				case "gemini":
					return await this.summarizeWithGemini(settings, systemPrompt, userPrompt, maxTokens);
				case "ollama":
					return await this.summarizeWithOllama(settings, systemPrompt, userPrompt, maxTokens);
				default:
					return this.mockSummary(text);
			}
		} catch (error) {
			console.error(`${provider} Summary Error:`, error);
			return this.mockSummary(text);
		}
	}

	async summarizeWithOpenAI(settings, systemPrompt, userPrompt, maxTokens) {
		if (!settings.openaiApiKey) {
			throw new Error("OpenAI API Key not configured");
		}

		const openai = new OpenAI({
			apiKey: settings.openaiApiKey,
			baseURL: settings.openaiBaseUrl,
		});

		const response = await openai.chat.completions.create({
			model: settings.openaiModel,
			messages: [
				{ role: "system", content: systemPrompt },
				{ role: "user", content: userPrompt },
			],
			max_tokens: maxTokens,
		});

		return response.choices[0].message.content;
	}

	async summarizeWithGemini(settings, systemPrompt, userPrompt, maxTokens) {
		if (!settings.geminiApiKey) {
			throw new Error("Gemini API Key not configured");
		}

		const url = `https://generativelanguage.googleapis.com/v1beta/models/${settings.geminiModel}:generateContent?key=${settings.geminiApiKey}`;

		const response = await axios.post(url, {
			contents: [
				{
					parts: [{ text: `${systemPrompt}\n\n${userPrompt}` }],
				},
			],
			generationConfig: {
				maxOutputTokens: maxTokens,
			},
		});

		return response.data.candidates[0].content.parts[0].text;
	}

	async summarizeWithOllama(settings, systemPrompt, userPrompt, maxTokens) {
		const url = `${settings.ollamaBaseUrl}/api/generate`;

		const response = await axios.post(url, {
			model: settings.ollamaModel,
			prompt: `${systemPrompt}\n\n${userPrompt}`,
			stream: false,
			options: {
				num_predict: maxTokens,
			},
		});

		return response.data.response;
	}

	async generateAudio(text, voice = "alloy") {
		const settings = await this.loadSettings();
		const fileName = `${uuidv4()}.mp3`;
		const outputDir = path.join(__dirname, "../../public/audio");
		const outputPath = path.join(outputDir, fileName);

		try {
			if (settings.ttsProvider === "openai" && settings.openaiApiKey) {
				const openai = new OpenAI({
					apiKey: settings.openaiApiKey,
					baseURL: settings.openaiBaseUrl,
				});

				const mp3 = await openai.audio.speech.create({
					model: "tts-1",
					voice: voice,
					input: text.substring(0, 4096),
				});

				const buffer = Buffer.from(await mp3.arrayBuffer());
				await fs.promises.writeFile(outputPath, buffer);
			} else {
				console.log("⚠️ No TTS configured. Using Mock Audio.");
				await this.mockAudio(outputPath);
			}

			return `/audio/${fileName}`;
		} catch (error) {
			console.error("TTS Error:", error);
			await this.mockAudio(outputPath);
			return `/audio/${fileName}`;
		}
	}

	mockSummary(text) {
		return `[MOCK SUMMARY] This is a simulated summary because no valid AI provider was configured. 
    
    Original text excerpt: ${text.substring(0, 200)}...`;
	}

	async mockAudio(outputPath) {
		// Generate a valid silent MP3 file instead of fake content
		const silentMP3 = generateSilentMP3();
		await fs.promises.writeFile(outputPath, silentMP3);
		console.log("✅ Generated mock audio file (silent MP3)");
	}
}

module.exports = new AIService();
