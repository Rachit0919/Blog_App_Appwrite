
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // adjust to your project structure
  ],
  theme: {
    extend: {
      fontFamily: {
        montserrat: ["Montserrat", "sans-serif"],
      },
      colors: {
        'google-blue': '#4285F4',
        'google-purple': '#7B42F6',
      },
    },
  },
  plugins: [],
}
