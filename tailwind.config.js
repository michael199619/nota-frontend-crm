/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'nota-dark': '#000000',
                'nota-gray': '#1a1a1a',
                'nota-light-gray': '#2d2d2d',
                'nota-border': '#333333',
                'nota-blue': '#4A9EFF',
            },
            fontFamily: {
                sans: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', 'sans-serif'],
            },
        },
    },
    plugins: [],
}

