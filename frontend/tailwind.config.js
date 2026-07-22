/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // Paleta "ferro fundido": grafite profundo (não preto puro) como
        // base, com camadas de superfície para dar profundidade a cards
        // empilhados. Acento em "ember" (brasa) — laranja avermelhado que
        // remete a esforço/energia, usado com moderação. Azul aço como
        // acento secundário para dados/gráficos e estados de "força".
        graphite: {
          950: "#0E1013",
          900: "#15181C",
          800: "#1D2126",
          700: "#282D33",
          600: "#3A4048",
          500: "#565E68",
          400: "#7A828C",
          300: "#A3AAB2",
          200: "#CBD0D5",
          100: "#EDEFF1",
        },
        ember: {
          600: "#C7431F",
          500: "#E85A2A",
          400: "#F2793F",
          300: "#F79D6B",
        },
        steel: {
          600: "#2B5A78",
          500: "#3B7CA6",
          400: "#5FA0C9",
          300: "#8FC0DE",
        },
      },
      fontFamily: {
        // Display condensada e em caps, como placas de anilhas/sinalização
        // de academia — usada com moderação em títulos, nunca em corpo.
        display: ["'Oswald'", "sans-serif"],
        sans: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      borderRadius: {
        sheet: "10px",
      },
      boxShadow: {
        card: "0 1px 0 0 rgba(255,255,255,0.04) inset, 0 8px 24px -12px rgba(0,0,0,0.6)",
      },
    },
  },
  plugins: [],
};
