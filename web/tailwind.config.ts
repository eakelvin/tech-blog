import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: { ground: "#F6F5F1", ink: "#16181D", soft: "#3A3F4B", mute: "#555B68", line: "#E2DFD5", live: "#B8400A", ok: "#1E7A4C" },
      fontFamily: { head: ["var(--font-head)", "sans-serif"], body: ["var(--font-body)", "sans-serif"] },
    },
  },
  plugins: [],
};
export default config;
