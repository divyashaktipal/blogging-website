/** @type {import('tailwindcss').Config} */
export default {
    content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
    theme: {
        
        colors: {
            'white': '#FFFFFF',
            'black': '#242424',
            'grey': '#F3F3F3',
            'dark-grey': '#6B6B6B',
            'red': '#FF4E4E',
            'transparent': 'transparent',
            'twitter': '#1DA1F2',
            'purple': '#8B46FF',
            'green': { 50: '#f0fdf4', 100: '#dcfce7', 200: '#bbf7d0', 700: '#15803d' },
            'yellow': { 100: '#fef3c7', 700: '#b45309' }
        },

        fontSize: {
            'sm': '12px',
            'base': '14px',
            'xl': '16px',
            '2xl': '20px',
            '3xl': '28px',
            '4xl': '38px',
            '5xl': '50px',
        },

        extend: {
            fontFamily: {
              inter: ["'Inter'", "sans-serif"],
              gelasio: ["'Gelasio'", "serif"]
            },
            animation: {
                bounce: 'bounce 1s infinite',
                spin: 'spin 1s linear infinite'
            },
            transitionDelay: {
                '100': '100ms',
                '200': '200ms'
            }
        },

    },
    plugins: [],
};