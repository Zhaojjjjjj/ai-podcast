const express = require("express");
const router = express.Router();
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

router.get("/", async (req, res) => {
	const sources = await prisma.source.findMany();
	res.json(sources);
});

router.post("/", async (req, res) => {
	try {
		const source = await prisma.source.create({ data: req.body });
		res.json(source);
	} catch (error) {
		res.status(400).json({ error: error.message });
	}
});

router.delete("/:id", async (req, res) => {
	await prisma.source.delete({ where: { id: req.params.id } });
	res.json({ success: true });
});

module.exports = router;
