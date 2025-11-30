export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'rustic-brown': '#a67c52',
        'rustic-dark': '#8c5a2b',
        'rustic-beige': '#f5e6c5',
        'card-bg': '#f7e9d3',
        'card-shadow': '#8c5a2b',
        'card-border': '#d2b48c',
        'card-text': '#5b3a1e',
      },
      fontFamily: {
        'serif': ['Merriweather', 'serif'],
      },
      backgroundImage: {
        'cookbook-bg': "url('/cookBook_bg.jpg')",
      },
    },
  },
  plugins: [],
}
