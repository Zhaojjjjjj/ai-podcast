const express = require("express");
const router = express.Router();
const { PrismaClient } = require("@prisma/client");
const crawlerService = require("../services/crawler.service");
const aiService = require("../services/ai.service");

const prisma = new PrismaClient();

// In-memory queue for demo purposes (Production should use Redis/BullMQ)
const jobQueue = [];
let isProcessing = false;

const processQueue = async () => {
	if (isProcessing || jobQueue.length === 0) return;
	isProcessing = true;

	const { podcastId, url, options } = jobQueue.shift();

	try {
		// 1. Update Status
		await prisma.podcast.update({
			where: { id: podcastId },
			data: { status: "CRAWLING" },
		});

		// 2. Crawl
		const article = await crawlerService.crawl(url);

		// 3. Summarize
		await prisma.podcast.update({
			where: { id: podcastId },
			data: {
				status: "SUMMARIZING",
				title: article.title,
				content: article.content,
				sourceUrl: url,
			},
		});

		const summary = await aiService.generateSummary(article.content, options.style, options.length);

		// 4. Audio Gen
		await prisma.podcast.update({
			where: { id: podcastId },
			data: { status: "GENERATING_AUDIO", summary },
		});

		const audioUrl = await aiService.generateAudio(summary, options.voice);

		// 5. Complete
		await prisma.podcast.update({
			where: { id: podcastId },
			data: {
				status: "COMPLETED",
				audioUrl,
			},
		});

		console.log(`Job finished for podcast ${podcastId}`);
	} catch (error) {
		console.error(`Job failed for podcast ${podcastId}`, error);
		await prisma.podcast.update({
			where: { id: podcastId },
			data: { status: "FAILED", description: error.message },
		});
	} finally {
		isProcessing = false;
		processQueue(); // Process next
	}
};

// GET all podcasts
router.get("/", async (req, res) => {
	const podcasts = await prisma.podcast.findMany({
		orderBy: { createdAt: "desc" },
	});
	res.json(podcasts);
});

// GET single podcast
router.get("/:id", async (req, res) => {
	const podcast = await prisma.podcast.findUnique({
		where: { id: req.params.id },
	});
	res.json(podcast);
});

// POST create new podcast (start job)
router.post("/", async (req, res) => {
	const { url, style = "bullet", length = "medium", voice = "alloy" } = req.body;

	if (!url) return res.status(400).json({ error: "URL is required" });

	try {
		// Create placeholder entry
		const podcast = await prisma.podcast.create({
			data: {
				title: "Pending...",
				sourceUrl: url,
				content: "",
				summary: "",
				status: "PENDING",
			},
		});

		// Add to Queue
		jobQueue.push({ podcastId: podcast.id, url, options: { style, length, voice } });
		processQueue(); // Trigger processor

		res.json(podcast);
	} catch (error) {
		res.status(500).json({ error: error.message });
	}
});

// DELETE podcast
router.delete("/:id", async (req, res) => {
	try {
		await prisma.podcast.delete({ where: { id: req.params.id } });
		res.json({ success: true });
	} catch (error) {
		res.status(500).json({ error: error.message });
	}
});

module.exports = router;
