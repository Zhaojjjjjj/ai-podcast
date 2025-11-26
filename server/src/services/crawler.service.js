const axios = require("axios");
const { JSDOM } = require("jsdom");
const { Readability } = require("@mozilla/readability");
const TurndownService = require("turndown");
const Parser = require("rss-parser");

const turndownService = new TurndownService();
const parser = new Parser();

class CrawlerService {
	/**
	 * Main entry point to crawl a URL (Article or RSS)
	 */
	async crawl(url) {
		// 1. Try to detect if it's RSS
		if (url.endsWith(".xml") || url.includes("rss") || url.includes("feed")) {
			return this.crawlRSS(url);
		}

		// 2. Default to Article
		return this.crawlArticle(url);
	}

	async crawlRSS(url) {
		try {
			const feed = await parser.parseURL(url);
			// Return the latest item for demo purposes, or all items
			// For this MVP, we extract the latest 3 items
			return {
				type: "rss",
				title: feed.title,
				items: feed.items.slice(0, 3).map((item) => ({
					title: item.title,
					link: item.link,
					content: item.contentSnippet || item.content,
				})),
			};
		} catch (error) {
			console.error("RSS Crawl Error:", error);
			throw new Error("Failed to parse RSS feed");
		}
	}

	async crawlArticle(url) {
		try {
			const { data } = await axios.get(url, {
				headers: {
					"User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
				},
			});

			const dom = new JSDOM(data, { url });
			const reader = new Readability(dom.window.document);
			const article = reader.parse();

			if (!article) {
				throw new Error("Could not parse article content");
			}

			const markdown = turndownService.turndown(article.content);

			return {
				type: "article",
				title: article.title,
				byline: article.byline,
				content: markdown,
				siteName: article.siteName,
				url: url,
			};
		} catch (error) {
			console.error("Article Crawl Error:", error);
			throw new Error(`Failed to crawl article: ${error.message}`);
		}
	}
}

module.exports = new CrawlerService();
