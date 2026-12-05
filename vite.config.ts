import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { aiPlugin } from "./server/ai/plugin.ts";

// https://vite.dev/config/
export default defineConfig({
	plugins: [react(), aiPlugin()],
});
