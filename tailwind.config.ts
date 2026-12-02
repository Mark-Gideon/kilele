import type { Config } from "tailwindcss";

// Colours point at CSS variables in src/theme/theme.css,
// so the designer's palette is changed in one place only.
const v = (name: string) => `rgb(var(--color-${name}) / <alpha-value>)`;

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    container: { center: true, padding: "1.25rem", screens: { "2xl": "1200px" } },
    extend: {
      colors: {
        primary: { DEFAULT: v("primary"), dark: v("primary-dark") },
        secondary: v("secondary"),
        accent: v("accent"),
        cream: v("cream"),
        sand: v("sand"),
        ink: v("ink"),
        muted: v("muted"),
        farms: v("farms"),
        gardens: v("gardens"),
        systems: v("systems"),
        success: v("success"),
        danger: v("danger"),
      },
      fontFamily: {
        heading: ["var(--font-heading)"],
        body: ["var(--font-body)"],
      },
      borderRadius: {
        card: "var(--radius-card)",
        button: "var(--radius-button)",
      },
    },
  },
  plugins: [],
};

export default config;
