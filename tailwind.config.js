/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary:        "#4E2FD2",
        "primary-hover":"#4338CA",
        "primary-light":"#EEF2FF",
        success:        "#16A34A",
        "success-light":"#DCFCE7",
        danger:         "#DC2626",
        "danger-light": "#FEF2F2",
        selected:       "#4E2FD2",
        "step-inactive":"#6B7280",
      },
      borderColor: {
        selected: "#4E2FD2",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      fontSize: {
        "2xs": ["11px", "16px"],
      },
      borderRadius: {
        card: "12px",
        chip: "6px",
      },
      boxShadow: {
        card:         "0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)",
        "card-selected": "0 0 0 2px #4E2FD2",
        panel:        "0 4px 24px rgba(0,0,0,0.08)",
      },
      transitionDuration: {
        base: "200ms",
      },
      screens: {
        xs: "480px",
      },
    },
  },
  plugins: [],
}
