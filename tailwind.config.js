/** @type {import('tailwindcss').Config} */
export const content = [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
];
export const theme = {
    extend: {
        colors: {
            // Corporate colors - centralized for easy maintenance
            'leaf-green': '#73CC4A', // Fresh, nature, healthy food
            'water-cyan': '#4ECDC4', // Technology, cleanliness, API connection
            'dark-gray': '#333333', // Modern neutral text color


            // Application color roles
            'primary': '#4ECDC4', // For titles and buttons (water-cyan)
            'secondary': '#333333', // For subtitles (dark-gray)
            'accent': '#73CC4A', // For highlights and details (leaf-green)
        },
    },
};
export const plugins = [];
