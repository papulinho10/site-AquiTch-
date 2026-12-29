/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './App.tsx', './components/**/*.tsx', './pages/**/*.tsx'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Montserrat Variable"', 'Montserrat', 'system-ui', 'sans-serif'],
        display: ['"Noto Serif Display"', 'Georgia', 'serif'],
      },
      // Cores tiradas da logo: preto do fundo, creme do "AQUI", laranja do "tchê", cobre do anel.
      colors: {
        ground: '#100f0e',
        panel: '#191715',
        raised: '#24211e',
        line: '#38332e',
        ink: '#f4efe7',
        muted: '#c4bbb0',
        paper: '#f1eae0',
        copper: { DEFAULT: '#c98d58', light: '#e6b98a', dark: '#7a4e2b' },
        ember: { DEFAULT: '#e86f1c', light: '#f7913d', dark: '#cf4f12' },
        whats: '#25d366',
      },
      maxWidth: { shell: '1328px' },
      transitionTimingFunction: { glide: 'cubic-bezier(.2,.8,.2,1)' },
    },
  },
  plugins: [],
};
