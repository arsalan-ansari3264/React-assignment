// tailwind.config.js
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx,html}"],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#1DA1F2",   // main brand color
          dark: "#1A91DA",      // darker shade
          light: "#A5D8F3",     // lighter shade
        },
        neutral: {
          DEFAULT: "#333333",   // text color
          light: "#f5f5f5",     // backgrounds
          dark: "#111111",      // dark mode base
        },
        success: "#16a34a",
        danger: "#dc2626",
        warning: "#f59e0b",
      },

      fontFamily: {
        heading: ["Poppins", "sans-serif"],
        body: ["Inter", "sans-serif"],
        mono: ["Fira Code", "monospace"],
      },

      fontSize: {
        heading1: ["2.25rem", { lineHeight: "2.5rem", fontWeight: "700" }], // ~ text-4xl
        heading2: ["1.875rem", { lineHeight: "2.25rem", fontWeight: "600" }], // ~ text-3xl
        body: ["1rem", { lineHeight: "1.5rem" }],   // ~ text-base
        caption: ["0.875rem", { lineHeight: "1.25rem" }], // ~ text-sm
      },

      spacing: {
        xs: "0.5rem",  // 8px
        sm: "1rem",    // 16px
        md: "1.5rem",  // 24px
        lg: "2rem",    // 32px
        xl: "3rem",    // 48px
      },

      borderRadius: {
        DEFAULT: "0.5rem", // 8px
        lg: "1rem",        // 16px
        xl: "1.5rem",      // 24px
        full: "9999px",
      },
    },
  },
  plugins: [
    require("@tailwindcss/forms"),
    require("@tailwindcss/typography"),
    require("@tailwindcss/aspect-ratio"),
  ],
};
