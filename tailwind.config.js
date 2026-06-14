/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    
    extend: {
      screens: {
        'md2': '872px'
      },
      fontSize: {
        'title': ['clamp(3rem, 14vw, 9rem)'],
        'heading-1': ['clamp(2.5rem, 6.5vw, 10rem)'],
        'heading-2': ['clamp(2.4rem, 8vw, 10rem)'],
        'heading-3': ['clamp(2rem, 5vw, 2.75rem)'], 
        'special': ['clamp(2rem, 4vw, 3.25rem)'],
        'works-title': ['clamp(1.25rem, 2vw, 1.5rem)'],
        'body-1': ['clamp(1.1rem, 2vw, 1.3rem)'], 
        'body-2': ['clamp(1rem, 1.5vw, 1.5rem)'],
        'body-3': '1.1rem',
        'body-4': ['clamp(0.75rem, 3vw, 1rem)'],
      },
      letterSpacing: {
        'headings': '-0.03em'
      },
      fontFamily: {
        'general': ['GeneralSans-Variable', 'sans-serif'],
        'grotesk': ['CabinetGrotesk-Variable', 'sans-serif'],
      },
      colors: {
        'transparent': 'transparent',
        'primary-200': '#1A1A24',
        'primary-300': '#252530',
        'primary-400': '#3A3A4A',
        'secondary-100': '#05050A',
        'secondary-200': '#0A0A10',
        'secondary-300': '#12121A',
        'secondary-400': '#1F1F2E',
        'secondary-500': '#2D2D3D',
        'secondary-600': '#3E3E52',
        'secondary-700': '#54546B',
        'accent-400': '#E5E5E5',
        'accent-300': '#CCCCCC',
        'accent-200': '#999999',
        'accent-100': '#666666',
        'neon-cyan': '#00f0ff',
        'neon-purple': '#7000ff',
        'neon-green': '#00ff66',
      },
    }
  },
  plugins: [],
}