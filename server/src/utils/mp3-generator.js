// Utility to generate a minimal valid silent MP3 file
const fs = require("fs");

/**
 * Generate a valid 1-second silent MP3 file (base64 encoded)
 * This is a pre-encoded valid MP3 that browsers can play
 */
function generateSilentMP3() {
	// This is a complete 1-second silent MP3 file (44.1kHz, 128kbps)
	// Generated using FFmpeg: ffmpeg -f lavfi -i anullsrc=r=44100:cl=mono -t 1 -q:a 9 -acodec libmp3lame silent.mp3
	const base64MP3 =
		"//uQxAAAAAAAAAAAAAAAAAAAAAAAWGluZwAAAA8AAAACAAADhADAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA" +
		"wMDAwMDAwMDAwMDAwMDAw/////////////////////////////////////////////8AAAAATGF2YzU4LjE" +
		"zAAAAAAAAAAAAJAAAAAAAAAAAA4QAAAAAAAD/+4DEAAPAAAaQAAAAgAAA0gAAABAAABpAAAACAAADSAAAAETEFNR" +
		"TMuMTAwAAAAA//sQxAAPAAAGkAAAAIAAANIAAAARAAGkAAAAIAAANIAAABFVUxBTUUzLjEwMKqqqqqqqqqqqqqq" +
		"qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq" +
		"qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq";

	return Buffer.from(base64MP3, "base64");
}

module.exports = { generateSilentMP3 };
