/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        agrega: {
          // Cores da marca
          blue: '#1F5FAD',
          'blue-dark': '#174A87',
          'blue-soft': '#13233A',
          'blue-light': '#6FA3E6',
          graphite: '#1F2328',
          orange: '#C2410C',
          // Base da interface
          // Base da interface (tema escuro)
          night: '#05070B',
          panel: '#0C1017',
          ink: '#F2F4F7',
          muted: '#A6AEBB',
          subtle: '#7D8696',
          line: '#1A2029',
          'line-strong': '#29303B',
          surface: '#0C1017',
          // Agrega Hub
          hub: '#2FA36B',
          'hub-dark': '#15803D',
          'hub-soft': '#0E2A1C',
          'hub-light': '#5FD39A',
          // Agrega Incorporadoras
          roxo: '#7C5CFF',
          'roxo-light': '#A897FF',
          'orange-light': '#F59A5B',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-montserrat)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-plex-mono)', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        janela: '0 -2px 60px rgba(17, 20, 24, 0.10)',
        azul: '0 8px 24px rgba(31, 95, 173, 0.28)',
      },
    },
  },
  plugins: [],
};
