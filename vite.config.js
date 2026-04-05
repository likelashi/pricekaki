import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// ⚠️ IMPORTANT: Replace "pricekaki" with your actual GitHub repo name.
// If your repo URL is https://github.com/yourname/pricekaki
// then base should be "/pricekaki/"
//
// If you're using a custom domain, set base to "/"

export default defineConfig({
  plugins: [react()],
  base: "/pricekaki/",
});
