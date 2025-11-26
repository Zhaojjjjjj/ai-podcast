/** @type {import('tailwindcss').Config} */
export default {
	content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
	theme: {
		extend: {
			colors: {
				paper: "#fdfbf7",
				ink: "#1c1c1c",
				stone: {
					100: "#f5f5f4",
					200: "#e7e5e4",
					800: "#292524",
				},
			},
			fontFamily: {
				sans: ["Inter", "sans-serif", "system-ui"],
				serif: ["Merriweather", "serif"],
			},
		},
	},
	plugins: [],
};
