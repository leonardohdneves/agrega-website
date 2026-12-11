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
          'blue-soft': '#E8EFF8',
          'blue-light': '#6FA3E6',
          graphite: '#1F2328',
          orange: '#C2410C',
          // Base da interface
          ink: '#111418',
          muted: '#4B5563',
          subtle: '#6B7280',
          line: '#EEF0F3',
          'line-strong': '#E3E7EC',
          surface: '#F7F8FA',
          // Agrega Hub
          hub: '#2FA36B',
          'hub-dark': '#15803D',
          'hub-soft': '#E7F6EE',
          'hub-light': '#5FD39A',
          // Agrega Incorporadoras
          roxo: '#7C5CFF',
          'roxo-dark': '#5B3FD6',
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
