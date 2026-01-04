/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                'royal-gold': '#D4AF37',
                'cream-beige': '#F9F5E7',
                'pearl-white': '#FFFFFF',
                'charcoal-gray': '#333333',
                'deep-gold': '#B88900',
                'midnight-navy': '#181C24',
                'soft-white': '#EAEAEA',
                'dark-bg': '#121212',
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                serif: ['Playfair Display', 'serif'],
            },
            animation: {
                'fade-in-up': 'fadeInUp 0.8s ease-out',
            },
            keyframes: {
                fadeInUp: {
                    '0%': { opacity: '0', transform: 'translateY(20px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                }
            }
        },
    },
    plugins: [],
}
