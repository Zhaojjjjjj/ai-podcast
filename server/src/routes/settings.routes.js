const express = require("express");
const router = express.Router();
const { PrismaClient } = require("@prisma/client");
const aiService = require("../services/ai.service");

const prisma = new PrismaClient();

router.get("/", async (req, res) => {
	let settings = await prisma.settings.findUnique({ where: { id: "default" } });
	if (!settings) {
		settings = await prisma.settings.create({ data: { id: "default" } });
	}
	res.json(settings);
});

router.post("/", async (req, res) => {
	const data = req.body;
	const settings = await prisma.settings.upsert({
		where: { id: "default" },
		update: data,
		create: { id: "default", ...data },
	});

	// Clear AI Service cache to pick up new settings
	aiService.clearCache();

	res.json(settings);
});

module.exports = router;
