/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#09090f', // Deep void
        text: '#e2e2ef',       // Cool white
        primary: '#a78bfa',    // Electric violet — chrome highlight
        secondary: '#c4c3de',  // Metallic silver
        accent: '#7c3aed',     // Deep violet
        surface: '#14141e',    // Dark surface
        chrome: '#d4d3f0',     // Chrome sheen
      },
      fontFamily: {
        heading: ['Space Grotesk', 'system-ui', 'sans-serif'],
        body: ['Lexend', 'sans-serif'],
      },
      fontSize: {
        'h1': '4rem',
        'h2': '3rem',
        'h3': '2rem',
        'body': '1.125rem',
        'small': '0.875rem',
      },
      lineHeight: {
        'heading': '1.1',
        'body': '1.6',
      },
      borderRadius: {
        'card': '12px',
        'large': '16px',
      },
    },
  },
  plugins: [],
}
