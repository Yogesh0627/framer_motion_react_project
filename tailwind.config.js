/** @type {import('tailwindcss').Config} */
export default {
    darkMode: "class", // 👈 enables manual dark mode toggle
    content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
    theme: {
        extend: {
            fontFamily: {
                inter: ["Inter", "sans-serif"],
            },
            fontWeight: {
                medium: 500,
                semibold: 600,
                bold: 700,
                extrabold: 800,
                black: 900,
            },
            colors: {
                bg: "var(--bg)",
                text: {
                    primary: "var(--text-primary)",
                    secondary: "var(--text-secondary)",
                    muted: "var(--text-muted)",
                },
                primary: "var(--primary)",
                accent: "var(--accent)",
            },
        },
    },
    plugins: [],
};
