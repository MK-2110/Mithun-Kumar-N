/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'dev-dark': '#050505',
                'dev-panel': '#0a0a0a',
                'dev-border': '#1f1f1f',
                'dev-purple': '#9333ea',
                'dev-blue': '#3b82f6',
                'dev-cyan': '#06b6d4',
                'dev-text': '#e5e5e5',
                'dev-muted': '#a3a3a3',
            },
            fontFamily: {
                'sans': ['Inter', 'sans-serif'],
                'display': ['Clash Display', 'Inter', 'sans-serif'], // Fallback to Inter if Clash isn't loaded
                'mono': ['JetBrains Mono', 'Fira Code', 'monospace'],
            },
            backgroundImage: {
                'grid-pattern': "url(\"data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32' width='32' height='32' fill='none' stroke='rgb(255 255 255 / 0.05)'%3e%3cpath d='M0 .5H31.5V32'/%3e%3c/svg%3e\")",
            },
            animation: {
                'slow-spin': 'spin 20s linear infinite',
                'pulse-glow': 'pulse-glow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
            },
            keyframes: {
                'pulse-glow': {
                    '0%, 100%': { opacity: 1, boxShadow: '0 0 20px rgba(147, 51, 234, 0.5)' },
                    '50%': { opacity: .5, boxShadow: '0 0 10px rgba(147, 51, 234, 0.2)' },
                }
            }
        },
    },
    plugins: [],
}
