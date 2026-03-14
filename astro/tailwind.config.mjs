/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	theme: {
		extend: {
			colors: {
				kbmBlue: '#1a365d',
				kbmGreen: '#289548',
				kbmGray: '#4a5568',
				kbmAccent: '#289548',
				kbmSuccess: '#289548',
				kbmWarning: '#f59e0b',
			},
			fontFamily: {
				sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
			}
		},
	},
	plugins: [],
}
