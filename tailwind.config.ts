const defaultTheme = require('tailwindcss/defaultTheme');

module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    // --- Custom Breakpoints ---
    screens: {
      'xs': '400px',
      'xlg': '1135px',
      'sm': '640px',
      'md': '868px',
      'lg': '1024px',
      'xl': '1280px',
      '2xl': '1536px',
    },
    extend: {
      // --- Custom Font Family ---
      fontFamily: {
        sans: ['"Public Sans Web"', ...defaultTheme.fontFamily.sans],
      },

      // --- Custom Text Colors ---
      textColor: {
        'second-text': 'var(--second-text, #374754)',
        'custom-text-color': 'var(--text, #252B42)',
        'primary2': '#3a37eb',
      },

      // --- Custom Colors ---
      colors: {
        hoverColor: "#ffaa17",
        darkRed: "#ea0638",
        Gray4: '#535052',
        Gray5: '#323031',
        blue: {
          custom: '#084C61',
        },
      },
    },
  },
};