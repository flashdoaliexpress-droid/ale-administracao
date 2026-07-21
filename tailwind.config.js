// Tokens da marca Alessandra Aguiar. Espelham ../site/tailwind.config.js — o site é a
// fonte de verdade da paleta; aqui ficam inlinados porque este projeto tem repo próprio.
// Ao mudar accent/radius no site, replicar aqui.

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Paleta da marca (site)
        accent: '#F8A71A',
        'accent-soft': '#fcab1f',
        'accent-dark': '#835500',
        'on-surface': '#1a1c1c',
        'on-surface-variant': '#44474a',
        outline: '#75777a',
        'outline-variant': '#c5c6ca',
        error: '#ba1a1a',

        // Escala dark, exclusiva do painel
        'dark-950': '#0A0C10',
        'dark-900': '#0E1116',
        'dark-800': '#161A20',
        'dark-700': '#1E232B',
        'dark-600': '#252B35',
        'dark-border': '#2A303A',
        'dark-text': '#FAFAF7',
        'dark-text-dim': '#8A8E93',
        'dark-text-mute': '#5E6268',
      },
      spacing: {
        unit: '8px',
        gutter: '32px',
        'container-max': '1440px',
      },
      maxWidth: {
        'container-max': '1440px',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        editorial: ['Italiana', 'serif'],
        body: ['Manrope', 'sans-serif'],
      },
      fontSize: {
        'label-caps': ['12px', { lineHeight: '1.4', letterSpacing: '0.2em', fontWeight: '600' }],
        button: ['14px', { lineHeight: '1', letterSpacing: '0.1em', fontWeight: '500' }],
      },
      borderRadius: {
        DEFAULT: '0px',
        sm: '2px',
        card: '16px',
        pill: '999px',
      },
      boxShadow: {
        'accent-glow': '0 0 0 1px rgba(248, 167, 26, 0.35), 0 8px 32px -12px rgba(248, 167, 26, 0.25)',
        'card-dark': '0 1px 0 0 rgba(255,255,255,0.03) inset, 0 8px 24px -12px rgba(0,0,0,0.6)',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(6px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 300ms ease-out both',
      },
    },
  },
  plugins: [],
};
