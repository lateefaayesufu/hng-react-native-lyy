/** @type {import('tailwindcss').Config} */
module.exports = {
	content: [
		"./App.tsx",
		"./app/**/*.{js,jsx,ts,tsx}",
		"./components/**/*.{js,jsx,ts,tsx}",
	],
	presets: [require("nativewind/preset")],
	theme: {
		extend: {
			colors: {
				background: "#0F212D",
				foreground: "#FFFFFF",
				primary: "#FECD4C",
				primaryForeground: "#0F212D",
			},
			fontFamily: {
				'sans': ['Inter-Regular'],
				'inter': {
					100: ['Inter-Thin'],
					200: ['Inter-ExtraLight'],
					300: ['Inter-Light'],
					400: ['Inter-Regular'],
					500: ['Inter-Medium'],
					600: ['Inter-SemiBold'],
					700: ['Inter-Bold'],
					800: ['Inter-ExtraBold'],
					900: ['Inter-Black'],
				}
			},
		},
	},
	plugins: [],
};

