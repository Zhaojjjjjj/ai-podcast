const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const dotenv = require("dotenv");
const { PrismaClient } = require("@prisma/client");
const path = require("path");
const fs = require("fs");

dotenv.config();

const app = express();
const prisma = new PrismaClient();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// Static files for audio
const audioDir = path.join(__dirname, "../public/audio");
if (!fs.existsSync(audioDir)) {
	fs.mkdirSync(audioDir, { recursive: true });
}
app.use("/audio", express.static(audioDir));

// Routes
app.get("/health", (req, res) => {
	res.json({ status: "ok", timestamp: new Date() });
});

// Import Routes
const podcastRoutes = require("./routes/podcast.routes");
const settingsRoutes = require("./routes/settings.routes");
const sourceRoutes = require("./routes/source.routes");

app.use("/api/podcasts", podcastRoutes);
app.use("/api/settings", settingsRoutes);
app.use("/api/sources", sourceRoutes);

// Global Error Handler
app.use((err, req, res, next) => {
	console.error(err.stack);
	res.status(500).json({ error: "Something went wrong!", details: err.message });
});

app.listen(port, () => {
	console.log(`Server running on http://localhost:${port}`);
});
