import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        orange: { DEFAULT: '#ff9900', hover: '#febd69' },
        nav: { dark: '#131921', blue: '#232f3e', light: '#37475a' },
      },
    },
  },
  plugins: [],
}
export default config
