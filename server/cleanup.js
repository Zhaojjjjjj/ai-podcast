// 临时脚本：删除卡住的 podcast
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function cleanup() {
	// 删除所有非 COMPLETED 状态的 podcast
	const result = await prisma.podcast.deleteMany({
		where: {
			status: {
				not: "COMPLETED",
			},
		},
	});
	console.log(`Deleted ${result.count} stuck podcasts`);
	process.exit(0);
}

cleanup();
